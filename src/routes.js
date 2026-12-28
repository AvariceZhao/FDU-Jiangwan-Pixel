// A meter-sized cost field follows paved paths, water cutouts and the building meshes.
// Build the grid cooperatively only after the first frame. An early request
// completes any unfinished pass synchronously, with no duplicate work.
let journey=null,routeGrid=null,routeDraft={from:'gate1',to:'library',choosing:'to'},trailMesh=null
const routeLength=path=>path.slice(1).reduce((s,[x,z],i)=>s+hypot(x-path[i][0],z-path[i][1]),0)
const distanceStr=n=>n>=1000?(n/1000).toFixed(2)+' 公里':round(n)+' 米'
let routeIterator=null
function routeCanvas(){
 routeIterator??=routeBatches()
 while(!routeGrid&&!routeIterator.next().done){}
 routeIterator=null
 return routeGrid
}
function warmRoutes(){
 if(!visible||routeGrid)return
 const start=performance.now()
 routeIterator??=routeBatches()
 while(performance.now()-start<3.25){
  if(routeIterator.next().done){routeIterator=null;return}
 }
}
function* routeBatches(){
 const dim=1570,dh=1340,N=dim*dh,m=canvas(dim,dh),g=m.getContext('2d',{willReadFrequently:true})
 const line=(ps,w,c,fill=false)=>{
  g.beginPath();for(let [x,z] of ps)g.lineTo(x,z)
  if(fill){g.fillStyle=c;g.fill();return}
  g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 g.translate(.5,.5)
 line(current.border,0,'#666',true)
 for(let r of roads)if(!r.deck)line(r.ps,max(1.25,r.w*.89),'#bcbcbc')
 for(let r of roads)if(!r.deck)line(r.ps,max(1.15,r.w*.44),'#fff')
 for(let r of current.jwBanks)line(r,0,'#000',true)
 line(jwSurvey.isle,0,'#999',true)
 for(let r of roads)if(r.deck)line(r.ps,max(1.65,r.w*.75),'#fff')
 yield
 const stamp=g.getImageData(0,0,dim,dh).data,cost=new Uint8Array(N)
 yield
 for(let i=0;i<N;i++){
  if(!(i&8191))yield
  let x=i%dim,z=~~(i/dim),v=stamp[i*4]
  if(v<42)continue
  cost[i]=jwGrass(x,z)?93:(v>=246?10:v>=159?13:21)
 }
 const obstacles=new Set()
 // Rasterise in model space, including oblique walls. Sub-metre gaps are not through routes.
 for(let list of current.walkCells.values())for(let o of list)if(!obstacles.has(o)){
  if(!(obstacles.size&4095))yield
  obstacles.add(o)
  if(o.base>=1.93||o.top<.355||o.kind===1||o.kind===2&&o.base>1.79)continue
  let {x,z,w,d,c,s}=o
  w+=.56;d+=.56
  let sx=abs(w*c)+abs(d*s),sz=abs(w*s)+abs(d*c)
  let i0=max(2,ceil(x-sx)),i1=min(dim-2,floor(x+sx)),j0=max(2,ceil(z-sz)),j1=min(dh-1,floor(z+sz))
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)
   if(abs((i-x)*c-(j-z)*s)<w&&abs((j-z)*c+(i-x)*s)<d)cost[j*dim+i]=0
 }
 for(let r of roads)if(r.deck&&r.bridge!=null){
  jwPathSample(r.ps,.39,(x,z)=>{const i=round(z)*dim+round(x);if(landAt(x,z,null,.32)!=null)cost[i]=10})
 }
 for(let i=dim+1;i<N-dim;i++){
  if(!(i&131071))yield
  if(cost[i]&&(!cost[i-1]||!cost[i+1]||!cost[i-dim]||!cost[i+dim]))cost[i]+=19
 }
 // Exclude isolated courtyards from endpoint snapping. Use the continuous main walk network.
 const connected=new Uint8Array(N),queue=new Int32Array(N)
 const offsets=[-1,1,-dim,dim]
 let fill=0,tail=0
 const seedPt=by.gate1.start
 let first=round(seedPt[1])*dim+round(seedPt[0])
 while(first<N&&!cost[first])first++
 if(first<N)queue[tail++]=first
 connected[first]=1
 while(fill<tail){
  if(!(fill&16383))yield
  let i=queue[fill++]
  for(let m=0;m<4;m++){
   let j=i+offsets[m]
   if(cost[j]&&!connected[j]){connected[j]=1;queue[tail++]=j}
  }
 }
 for(let i=0;i<N;i++){
  if(!(i&131071))yield
  if(!connected[i])cost[i]=0
 }
 // The flood fill is complete. Reuse its two arrays as A* scratch space.
 routeGrid={dim,cost,score:new Float32Array(queue.buffer),trace:connected}
 return routeGrid
}
function gridRoute(A,B){
 const {dim,cost,score,trace}=routeGrid||routeCanvas()
 function snap(point){
  let [x,z]=point,sel=-1,d=Infinity
  for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){
   let u=round(x)+i,v=round(z)+j,k=v*dim+u
   if(!cost[k])continue
   let val=(x-u)**2+(z-v)**2+(cost[k]>57?19:cost[k]*.068)
   if(val>=d||landAt(u,v,null,.288)==null)continue
   d=val;sel=k
  }
  return sel
 }
 // A metre grid cannot fit between the sloping railings of the Moon Lake pontoon.
 // Carry its centre line out to the landward end before joining the street network.
 function approach(p){
  let [x,z]=p,[u,v]=jwLocal(x,z,765.0192,975.6927,39.198)
  if(v< -11.81||v>2.43||abs(u)>(v< -2.27?.986:5.572))return [p]
  let arr=[p]
  for(let k of [-1.48,-2.274,-7.7,-12.868,-13.8])if(v>k+.041)arr.push(jwWorld(765.0192,975.6927,39.198,0,k))
  return arr
 }
 const begin=approach(A),end=approach(B)
 let start=snap(begin[begin.length-1]),goal=snap(end[end.length-1])
 if(start<0||goal<0)return []
 const tx=goal%dim,tz=floor(goal/dim),nodes=[],prio=[]
 const push=(v,key)=>{
  let i=nodes.length
  while(i>0){let p=(i-1)>>1;if(prio[p]<=key)break;nodes[i]=nodes[p];prio[i]=prio[p];i=p}
  nodes[i]=v;prio[i]=key
 }
 function pop(){
  const r=nodes[0],v=nodes.pop(),key=prio.pop()
  if(!nodes.length)return r
  let i=0
  while(true){
   let l=i*2+1;if(l>=nodes.length)break
   if(l+1<nodes.length&&prio[l+1]<prio[l])l++
   if(prio[l]>=key)break
   nodes[i]=nodes[l];prio[i]=prio[l];i=l
  }
  nodes[i]=v;prio[i]=key;return r
 }
 // Zero means unseen (ignore stale score). The low nibble stores the
 // inbound step plus one. Bit 4 marks a node already removed from the heap.
 const delta=[-1,1,-dim,dim,1-dim,1+dim,-1-dim,-1+dim],CLOSED=16
 trace.fill(0);score[start]=0;push(start,0)
 let found=false
 while(nodes.length){
  let i=pop()
  if(trace[i]&CLOSED)continue
  trace[i]|=CLOSED
  if(i===goal){found=true;break}
  for(let m=0;m<8;m++){
   let j=i+delta[m],price=cost[j],mark=trace[j]
   if(!price||(mark&CLOSED))continue
   if(m>3&&(!cost[i+(m<6?1:-1)]||!cost[i+((m&1)?dim:-dim)]))continue
   let val=score[i]+price*(m>3?1.4142136:1)
   if(mark&&val+.0005>=score[j])continue
   score[j]=val;trace[j]=m+1
   let dx=abs(j%dim-tx),dz=abs(floor(j/dim)-tz)
   push(j,val+10.61*(max(dx,dz)+.41421*min(dx,dz)))
  }
 }
 if(!found)return []
 let raw=[]
 for(let i=goal;;){
  raw.push([i%dim,floor(i/dim)])
  if(i===start)break
  i-=delta[(trace[i]&15)-1]
 }
 raw.reverse()
 // Keep both approaches to every bridge, and tangent changes on sweeping paths.
 const segmentFree=([x,z],[u,v],limit)=>{
  const n=ceil(hypot(u-x,v-z)*4.67)
  let total=0
  for(let k=1;k<=n;k++){
   let a=lerp(x,u,k/n),b=lerp(z,v,k/n),c=cost[round(b)*dim+round(a)]
   if(!c||landAt(a,b,null,.298)==null)return false
   total+=c
  }
  return total<=limit*n
 }
 let ans=[raw[0]]
 for(let i=0;i<raw.length-1;){
  let j=min(i+23,raw.length-1)
  while(j>i+1){
   let prev=(score[raw[j][1]*dim+raw[j][0]]-score[raw[i][1]*dim+raw[i][0]])/hypot(raw[j][0]-raw[i][0],raw[j][1]-raw[i][1])
   if(segmentFree(raw[i],raw[j],prev*1.115+.635))break
   j--
  }
  ans.push(raw[j]);i=j
 }
 const bind=(p,atStart)=>{
  const [x,z,y]=p,[u,v]=ans[atStart?0:ans.length-1],d=hypot(x-u,z-v)
  if(d>23||d<.125)return
  let h=y??jwGroundHeight(x,z)
  for(let j=0;j<d*5;j++){
   let t=j/(d*5)
   h=landAt(lerp(x,u,t),lerp(z,v,t),h,.249)
   if(h==null)return
  }
  if(atStart)ans.unshift([x,z]);else ans.push([x,z])
 }
 bind(begin.pop(),true);bind(end.pop(),false)
 return [...begin.map(([x,z])=>[x,z]),...ans,...end.reverse().map(([x,z])=>[x,z])]
}
function routeRoomExit(){
 const o=walkState
 if(!o)return ''
 if(o.idx>=0&&o.moved<3||o.y>jwGroundHeight(o.x,o.z)+1.4||jwInterior(o.x,o.z,o.y+1.6))return o.here||o.id
 return ''
}
function routeEndpoint(id){
 return id==='here'&&walkState?[walkState.x,walkState.z,walkState.y]:by[id]?.start
}
function startJourney(from,to,display=true){
 let origin=from==='here'?routeRoomExit():''
 if(origin)from=origin
 let a=routeEndpoint(from),b=routeEndpoint(to)
 if(!a||!b||from===to){notice('请选择不同的起点和终点');return false}
 let ps=gridRoute(a,b)
 if(from==='here'&&(!ps.length||hypot(a[0]-ps[0][0],a[1]-ps[0][1])>.5)){
  origin=walkState.here||walkState.id
  if(origin===to){notice('已经在'+by[to].short+'附近');return false}
  from=origin
  a=by[from].start;ps=gridRoute(a,b)
 }
 if(ps.length<2){notice('这两个落脚点之间暂未找到连续步道');return false}
 clearRoute()
 let d=routeLength(ps)
 journey={from,to,points:ps,active:true,length:d,remain:d}
 routeDraft={from,to,choosing:'to'}
 if(display){
  closePopups();closePlace()
  if(walkState){
   if(walkState.skyLook)closeSkyLook()
   if(walkState.shot)releaseShot()
   if(origin){
    beginRoute();notice('室外路线从'+by[origin].short+'入口开始')
   }else{showTrail();walkState.follow=0}
  }else{
   let frame=[W<800?30:72,D<590?95:149,W-(W<800?31:97),D-(W<800?101:136)]
   let pose=anchors({angle:-.21,elev:1.15},ps,frame,1.29)
   if(pose.span<89)pose.span=89
   zone='';syncControls();jump(pose)
   routeBar()
  }
 }
 dirty=true;return true
}
// The map overlay is not repainted by the walk loop. Erase it once
// when handing navigation over to the 3D arrows, even during a flight.
let mapPathDrawn=false
function eraseMapPath(){
 if(!mapPathDrawn)return
 pathCtx.clearRect(0,0,W+1,D+1)
 mapPathDrawn=false
}
function clearRoute(){
 if(trailMesh){
  world.remove(trailMesh);trailMesh.geometry.dispose();trailMesh.material.dispose();trailMesh.dispose()
  trailMesh=null
 }
 if(walkState)walkState.follow=null
 journey=null;eraseMapPath()
 $('routeBadge').hidden=true;$('pathPrompt').hidden=true
 dirty=true
}
function showTrail(){
 eraseMapPath()
 if(!journey||trailMesh)return
 let tiles=[]
 jwPathSample(journey.points,2.75,(x,z,dx,dz)=>{
  let y=landAt(x,z,null,.163)??jwGroundHeight(x,z)
  for(let s of duo)tiles.push([x+s*dz*.153,y+.102,z-s*dx*.153,atan2(dx,dz)-s*.73])
 })
 if(!tiles.length)return
 trailMesh=new T.InstancedMesh(new T.BoxGeometry(.153,.032,.517),new T.MeshBasicMaterial({color:0x0adcf0}),tiles.length)
 for(let i=0;i<tiles.length;i++){
  let [x,y,z,a]=tiles[i];trailMesh.setMatrixAt(i,mat4.makeRotationY(a).setPosition(x,y,z))
 }
 trailMesh.visible=!hiddenUI;trailMesh.layers.set(1);world.add(trailMesh)
}
function drawPath(){
 eraseMapPath()
 if(!journey||walkState||hiddenUI)return
 mapPathDrawn=true
 const ctx=pathCtx
 let pts=journey.points.map(([x,z])=>sxy(x,z,.391))
 ctx.save()
 ctx.beginPath();ctx.lineJoin='round';ctx.lineCap='round'
 for(let [x,z] of pts)ctx.lineTo(x,z)
 for(let [c,w] of [['#13294463',10],['#fffdf4',8],['#087bef',4.6]]){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
 }
 ctx.strokeStyle='#90edff';ctx.setLineDash([2,17]);ctx.lineWidth=2.7;ctx.stroke();ctx.setLineDash([])
 for(let s=0;s<2;s++){
  let [x,y]=pts[s?pts.length-1:0]
  ctx.fillStyle=s?'#ce3f32':'#137362';ctx.beginPath();ctx.arc(x,y,11.6,0,TAU);ctx.fill();ctx.lineWidth=2.21;ctx.strokeStyle='#fffdf4';ctx.stroke()
  ctx.font='bold 12px "Microsoft YaHei UI",sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(s?'终':'起',x,y)
 }
 ctx.restore()
}

