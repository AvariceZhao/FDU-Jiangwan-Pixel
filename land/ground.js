// Jiangwan lies in the same east / south grid as the source survey. Positive
// plan angles are clockwise on a map, opposite to paper.js scene rotations.
const jwDegree=Math.PI/180,jwLotusY=-.923
const jwRim=[[129,895],[143,786],[193,713],[250,643],[311,651],[392,685],[492,745],[546,642],[599,525],[689,382],[791,219],[869,105],[929,56],[987,37],[1033,52],[1197,131],[1378,209],[1505,250],[1531,284],[1524,352],[1495,377],[1421,389],[1376,522],[1272,681],[1269,705],[1349,754],[1358,801],[1336,837],[1291,840],[1192,787],[1105,887],[1018,987],[994,1059],[1045,1071],[1065,1107],[1048,1133],[973,1148],[953,1225],[922,1259],[862,1259],[735,1182],[536,1169],[469,1186],[420,1281],[385,1301],[340,1287],[291,1253],[270,1210],[370,1015],[350,986],[284,950],[219,934],[154,945],[129,925]]
// The numbered bridges belong to campus. These four spans are the road
// crossings where the perimeter arterials meet the extended river mouths.
const jwRingCrossings=[
 [962.32,152.28,29.84,58,21.74],
 [935.45,1082.36,-77.91,19.74,21.74],
 [1196.48,707.47,-48.58,67.88,21.74],
 [1399.97,294.07,-72.35,53.16,21.74]
]
let jwAtlas=null,jwSpans=[]
function jwLocal(x,z,cx,cz,a){
 const c=Math.cos(a*jwDegree),s=Math.sin(a*jwDegree)
 return [(x-cx)*c+(z-cz)*s,(z-cz)*c-(x-cx)*s]
}
function jwWorld(cx,cz,a,u,v){
 const c=Math.cos(a*jwDegree),s=Math.sin(a*jwDegree)
 return [cx+u*c-v*s,cz+u*s+v*c]
}
function jwInside(poly,x,z){
 let on=false,prev=poly[poly.length-1]
 for(let i=0;i<poly.length;i++){
  const p=poly[i]
  if((p[1]>z)!==(prev[1]>z)&&x<(prev[0]-p[0])*(z-p[1])/(prev[1]-p[1])+p[0])on=!on
  prev=p
 }
 return on
}
// Avoid testing every span at every footstep. Buckets cover the same
// 56 m search radius as the narrow-phase test and retain survey order.
const jwSpanCells=new Map(),jwSpanKey=(x,z)=>x+z*65536
function jwIndexSpans(){
 jwSpanCells.clear()
 jwSpans.forEach(([x,z,t,w,d],i)=>{
  const span={x,z,i,c:Math.cos(t*jwDegree),s:Math.sin(t*jwDegree),hw:w/2+jwApproach(i),hd:d/2-.37}
  for(let u=Math.floor((x-56)/64);u<=Math.floor((x+56)/64);u++)
   for(let v=Math.floor((z-56)/64);v<=Math.floor((z+56)/64);v++){
    const key=jwSpanKey(u,v)
    if(!jwSpanCells.has(key))jwSpanCells.set(key,[])
    jwSpanCells.get(key).push(span)
   }
 })
}
function jwDeck(x,z,pad=0){
 const list=jwSpanCells.get(jwSpanKey(Math.floor(x/64),Math.floor(z/64)))
 if(!list)return -1
 for(let j=0;j<list.length;j++){
  const p=list[j],dx=x-p.x,dz=z-p.z
  if(Math.abs(dx)+Math.abs(dz)>56)continue
  if(Math.abs(dx*p.c+dz*p.s)<=p.hw&&Math.abs(dz*p.c-dx*p.s)<p.hd-pad)return p.i
 }
 return -1
}
// The Moon Lake pier crosses an existing raised path. Rise before its
// curb and continue level across the stone paving to the first landing.
function jwMoonRamp(v){
 return .004+.123*Math.min(1,(v+10.173)/2.37)
}
function jwPier(x,z,pad=0){
 if(Math.abs(x-765)+Math.abs(z-976)>23)return null
 const [u,v]=jwLocal(x,z,765.0192,975.6927,39.198)
 if(v< -10.173||v>2.48-pad||Math.abs(u)>(v< -2.274?.985:5.57)-pad)return null
 if(v< -2.273)return jwMoonRamp(v)
 for(let k=0;k<3;k++)if(Math.abs(u)<=3.548+.468*k&&v<=-.226+.0283*u*u+.438*k)return .127-.14*k
 return -.293
}
function jwBridge(x,z,pad=0){
 return jwMainLanding(x,z)||jwDeck(x,z,pad)>=0||jwPier(x,z,pad)!==null||jwSunLevel(x,z,pad)!==null||jwLeeLevel(x,z,pad)!==null
}
// The pool service entrance goes below datum. Its plan is also the hole
// in the land mesh and the boundary for the walkable descending slab.
const jwPoolDrive=[715.015,897.617,-1.524]
const jwPoolMouth=[[-10.3,-50.68],[-6.98,-50.68],[-6.98,-36.15],[-10.3,-36.15]]
 .map(([u,v])=>jwWorld(...jwPoolDrive,u,v))
// Underground parking beside No. 15. Keep the trench clear of the
// neighbouring road and off the curved path into the residential garden.
const jwVillageAxis=[445.583,912.679,-60.634]
const jwVillageMouth=[[-3.115,0],[3.115,0],[3.115,20.66],[-3.115,20.66]]
 .map(([x,t])=>jwWorld(...jwVillageAxis,x+7.441,t-168.12))
// Short easing slopes at both ends of the long run. The mesh and the
// walk surface share all four break points, including the level threshold.
function jwVillageGrade(t){
 return .003-.073*min(2.14,max(0,t-1.16))-.151*min(14.05,max(0,t-3.30))-.067*min(2.23,max(0,t-17.35))
}
function jwGroundHeight(x,z){
 if(x>300&&x<323&&z>820&&z<837){
  const [u,v]=jwLocal(x,z,...jwVillageAxis)
  if(u>=4.326&&u<=10.556&&v>=-168.12&&v<=-147.46)return jwVillageGrade(v+168.12)
 }
 if(x>703&&x<708&&z>847&&z<862){
  const [u,v]=jwLocal(x,z,...jwPoolDrive)
  if(u>=-10.3&&u<=-6.98&&v>=-50.68&&v<=-36.15)return .058-.154*(min(v,-36.4)+50.68)
 }
 if(jwMainLanding(x,z))return .078
 const lee=jwLeeLevel(x,z);if(lee!==null)return lee
 if(x>941&&x<1032&&z>553&&z<683&&current.jwLeeLayers){
  for(let [p,h] of current.jwLeeLayers)if(jwInside(p,x,z))return h
 }
 const sun=jwSunLevel(x,z);if(sun!==null)return sun
 if(x>932&&x<1092&&z>640&&z<756&&current.jwAvenuePlate&&jwInside(current.jwAvenuePlate,x,z))return .074
 const pier=jwPier(x,z)
 if(pier!==null)return pier
 const i=jwDeck(x,z,-.24)
 if(i>=0){
  const [a,b,t,w,d]=jwSpans[i],[u,v]=jwLocal(x,z,a,b,t)
  const off=Math.max(0,Math.abs(u)-w/2),q=Math.max(0,1-off/jwApproach(i))
  if(i<8&&off>0&&current.reliefLevel)return current.reliefLevel(x,z)
  if(i===0||i===1||i===5)return (.138+.146*(Math.abs(v)>d*.258))*q
  if(i===4)return (.158+.143*(Math.abs(v)>4.106))*q
  if(i<8)return .132*q
  if(off>0&&current.reliefLevel)return current.reliefLevel(x,z)
  return (.155+.101*(Math.abs(v)>d*.389))*q
 }
 const r=Math.hypot(x-918,z-642)
 if(r>25&&r<56){
  const path=jwLawFloor(...jwLocal(x,z,918,642,-57.892))
  if(path!==null)return path
 }
 if(r<9){
  if(r<5.97)return -.385
  return .087-.118*Math.max(0,Math.min(4,(8.38-r)/.548))
 }
 if(r<jwPlazaOuter)return jwPlazaGrade(r)
 if(r<46){
  const [u,v]=jwLocal(x,z,918,642,71.824)
  if(v< -34.36&&v> -43.46&&Math.abs(u)<4.75)return .182
 }
 if(current.reliefLevel)return current.reliefLevel(x,z)
 return current.kerbIndex?jwKerbLevel(x,z):0
}
function jwIndex(x,z){
 const m=jwAtlas
 if(!m)return -1
 let i=Math.floor((x-m.ox)*m.k),j=Math.floor((z-m.oz)*m.k)
 if(i<0||j<0||i>=m.n||j>=m.n)return -1
 return i+m.n*j
}
function jwWet(x,z){
 const m=jwAtlas
 if(m)return m.wet[jwIndex(x,z)]===1
 return current.jwBanks.some(p=>jwInside(p,x,z))&&!jwInside(jwSurvey.isle,x,z)
}
const jwProbeX=Array.from({length:8},(_,j)=>Math.sin(j*Math.PI/4))
const jwProbeZ=Array.from({length:8},(_,j)=>Math.cos(j*Math.PI/4))
function jwWater(x,z,pad=0){
 if(jwBridge(x,z,pad))return false
 if(Math.hypot(x-918,z-642)<2.82+pad||jwWet(x,z))return true
 if(pad>0){
  for(let j=0;j<8;j++)if(jwWet(x+pad*jwProbeX[j],z+pad*jwProbeZ[j]))return true
 }
 return false
}
function jwGrass(x,z,pad=0){
 const m=jwAtlas
 if(!m||m.grass[jwIndex(x,z)]!==1||jwBridge(x,z))return false
 if(pad>0){
  for(let j=0;j<8;j++)if(m.grass[jwIndex(x+pad*jwProbeX[j],z+pad*jwProbeZ[j])]!==1)return false
 }
 return true
}
// Beyond the river bend the measured path turns up to the bridge.
// The obsolete diagonal hit the railing and reappeared at the court fence.
// Keep the original survey intact for placement, but grow turf here again.
function jwOldPaving(){
 const lanes=jwSurvey.old.slice(),[kind,width,line]=lanes[21]
 lanes[21]=[kind,width,line.slice(0,-3)]
 return lanes
}
// Use a dedicated plan mask for grass and water. This avoids a synchronous
// readback of the large colour texture and keeps the soccer pitch clear.
function jwClassify(extraPools){
 const {cx,cz,texSize}=current
 const n=Math.round(texSize*2),k=n/texSize,ox=cx-texSize/2,oz=cz-texSize/2
 const c=canvas(n),g=c.getContext('2d',{willReadFrequently:true})
 const wet=new Uint8Array(n*n),grass=new Uint8Array(n*n)
 g.setTransform(k,0,0,k,-ox*k,-oz*k)
 function poly(ps,c){
  g.fillStyle=c;g.beginPath()
  for(let [x,z] of ps)g.lineTo(x,z)
  g.closePath();g.fill()
 }
 g.fillStyle='#000';g.fillRect(ox,oz,texSize,texSize)
 poly(jwRim,'#00ff00');g.clip()
 const lanes=rows=>{
  g.strokeStyle='#000';g.lineCap=g.lineJoin='round'
  for(const [type,w,p] of rows){
   g.lineWidth=w+[1.12,2.15,5.5][type]
   g.beginPath()
   for(let [x,z] of p)g.lineTo(x,z)
   g.stroke()
  }
 }
 lanes(jwOldPaving())
 for(let p of jwSurvey.clearings)poly(p,'#00ff00')
 lanes(jwSurvey.old.filter(p=>p[0]===2))
 for(let [kind,p] of jwSurvey.pads)poly(p,kind===3?'#00ff00':'#000')
 lanes(jwSurvey.paths)
 lanes(current.jwPortalPaths)
 for(let [i,[x,z,a]] of jwSurvey.sports.entries()){
  let [w,d]=[[75.72,135.24],[45.21,50.52],[24.12,53.63],[31.85,28.64]][i]
  g.save();g.translate(x,z);g.rotate(a*jwDegree);g.fillStyle='#000'
  g.fillRect(-w/2,-d/2,w,d);g.restore()
 }
 g.fillStyle='#000';g.beginPath();g.arc(918,642,30.17,0,TAU);g.fill()
 g.save();g.translate(1081.9656,744.8873);g.rotate(-57.892*jwDegree)
 g.fillRect(-12.18,-165.2,24.36,158.1);g.restore()
 for(let p of [...current.jwBanks,...extraPools])poly(p,'#ff0000')
 poly(jwSurvey.isle,'#00ff00')
 const data=g.getImageData(0,0,n,n).data
 for(let i=0,p=0;i<wet.length;i++,p+=4){
  wet[i]=+(data[p]>116)
  grass[i]=+(data[p+1]>230)
 }
 c.width=c.height=1
 jwAtlas={n,k,ox,oz,wet,grass}
}
function jwClosed(p){return [...p,p[0]]}
function jwArea(p){
 let sum=0
 for(let i=0;i<p.length;i++){
  let [x,z]=p[i],[u,v]=p[(i+1)%p.length];sum+=x*v-z*u
 }
 return sum*.5
}
// A cutout through the same terrain mesh creates actual banks with continuous
// texture coordinates. The levels give the moon pier and bridges clearance.
// Lift the plaza where its paving, steps, lettering and embedded lights
// meet. The outward fall runs out before the granite approach to Shaohua.
const jwPlazaCrown=.087,jwPlazaFlat=23.76,jwPlazaOuter=29.356
function jwPlazaGrade(r){
 return jwPlazaCrown*clamp((jwPlazaOuter-r)/(jwPlazaOuter-jwPlazaFlat),0,1)
}
function jwPlazaPaving(basin,outer){
 // A shared edge at every change in grade, including the outer boundary
 // used by the campus terrain. No ground triangle below the annulus.
 const {p,i,n,c,uv,code}=facets
 const count=outer.length
 const loop=(r,h,ring,k)=>{
  const start=p.length/3
  for(let j=0;j<count;j++){
   const t=j*TAU/count,x=ring?ring[j][0]:918+r*cos(t),z=ring?ring[j][1]:642+r*sin(t)
   const m=hypot(1,k)
   p.push(x,h,z);n.push(-k*cos(t)/m,1/m,-k*sin(t)/m)
   c.push(1,1,1,20);code.push(0,.25)
   uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
  }
  return start
 }
 function band(r,h,r2,h2,a=null,b=null){
  const fall=(h2-h)/(r2-r)
  const u=loop(r,h,a,fall),v=loop(r2,h2,b,fall)
  for(let j=0;j<count;j++){
   const t=(j+1)%count
   i.push(u+j,u+t,v+j,v+j,u+t,v+t)
  }
 }
 band(8.696,.085,8.992,jwPlazaCrown,basin)
 band(8.992,jwPlazaCrown,jwPlazaFlat,jwPlazaCrown)
 band(jwPlazaFlat,jwPlazaCrown,jwPlazaOuter,0,null,outer)
}

// North residence court. The stair linings and the two openings in
// the ground share the same footprint in the local garden frame.
const jwDormWells=[[-37.622,-4.993,-90,3.173,1.923,.83],[-4.105,-5.792,0,2.672,1.466,.951]]
function jwLandform(){
 const circle=r=>Array.from({length:144},(_,i)=>[918+r*cos(i*PI/72),642+r*sin(i*PI/72)])
 const basin=circle(8.696),outer=circle(jwPlazaOuter)
 const rings=[...current.jwBanks,outer,jwPoolMouth,jwVillageMouth]
 for(const [x,z,rot,w,d] of jwDormWells){
  const centre=jwWorld(945,300,-49,x,z),u=w*.5-.063,v=d*.5-.066
  rings.push([[-u,-v],[u,-v],[u,v],[-u,v]].map(p=>jwWorld(...centre,-49-rot,...p)))
 }
 const {p,i,uv,n,c,code}=facets
 const rim=jwArea(jwRim)>0?jwRim:[...jwRim].reverse()
 const start=i.length,base=p.length/3
 island(rim)
 const side=5*rim.length*6
 i.splice(start,i.length-start-side)
 const lookup=rim.map((_,j)=>base+j)
 for(const loop of rings)for(const [x,z] of loop){
  lookup.push(p.length/3)
  p.push(x,0,z);n.push(0,1,0);c.push(1,1,1,20);code.push(0,site)
  uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
 }
 const vectors=a=>a.map(([x,z])=>new T.Vector2(x,z))
 const triangles=T.ShapeUtils.triangulateShape(vectors(rim),rings.map(vectors))
 for(const [a,b,d] of triangles)i.push(lookup[a],lookup[d],lookup[b])
 function course(poly,high,low,col){
  const loop=jwArea(poly)<0?poly:[...poly].reverse()
  for(let j=0;j<loop.length;j++){
   let [x,z]=loop[j],[u,v]=loop[(j+1)%loop.length],d=hypot(x-u,z-v)
   if(d<.001)continue
   face([[x,high,z],[u,high,v],[u,low,v],[x,low,z]],[(v-z)/d,0,(x-u)/d],col)
  }
 }
 jwPlazaPaving(basin,outer)
 for(const [j,loop] of [...current.jwBanks,basin].entries()){
  const bottom=[-1.32,jwLotusY,-.84,-.385][j]
  face(loop.map(([x,z])=>[x,bottom,z]),[0,1,0],0xffffff,20)
  if(j===3){course(loop,.085,bottom,0xbb9b80);continue}
  course(loop,0,-.17,0xd2bc94)
  course(loop,-.17,bottom+.173,j===1?0x828e6e:0x908573)
  course(loop,bottom+.173,bottom-.012,0x635d51)
 }
 const islandPts=jwSurvey.isle
 face(islandPts.map(([x,z])=>[x,.027,z]),[0,1,0],0xffffff,20)
 for(let j=0;j<islandPts.length;j++){
  let [x,z]=islandPts[j],[u,v]=islandPts[(j+1)%islandPts.length]
  stroke(x,z,u,v,jwLotusY-.018,.24,.068-jwLotusY,0x847452,0,.12)
 }
}

function jwPlace(id,fn){
 if(by&&by[id])own(id,fn)
 else fn()
}
function jwClip(p){
 pen.beginPath()
 for(let [x,z] of p)pen.lineTo(x,z)
 pen.closePath();pen.clip()
}
function jwPathSample(ps,step,cb){
 let next=step/2,walked=0
 for(let j=1;j<ps.length;j++){
  let [x,z]=ps[j-1],[u,v]=ps[j],dx=u-x,dz=v-z,d=hypot(dx,dz)
  if(!d)continue
  while(next<=walked+d){
   let k=(next-walked)/d
   cb(x+dx*k,z+dz*k,dx/d,dz/d,next)
   next+=step
  }
  walked+=d
 }
}
function jwRoadPaint(rows,old=false){
 const pass=(type,layers)=>{
  for(let [pad,c] of layers)for(let [t,w,p] of rows)if(t===type)track(p,w+pad,c)
 }
 // Keep the low-resolution underpaint strictly inside the measured slab.
 pass(0,[[-.85,'#b8b1a4']])
 pass(1,[[.18,'#898787'],[0,old?'#9b9990':'#95938c']])
 // Perimeter sidewalks cover the old ochre shoulders. Keep a grey bed at driveways.
 pass(2,[[.13,'#77736d'],[0,'#838682']])
 for(let [t,w,p,dash] of rows){
  if(old&&t===2)continue // Survey dashes and white edges are raised strips.
  if(t===2||old&&dash&&w>=5.5){
   track(p,t===2?.47:.285,t===2?'#ffd36c':'#f4cf78',t===2?[5.3,4.25]:[2.86,3.82],true)
  }
  if(t===2){
   for(let s of [-1,1]){
    const shift=p.map(([x,z],i)=>{
     let [a,b]=p[max(0,i-1)],[u,v]=p[min(i+1,p.length-1)],k=s*w*.431/(hypot(u-a,v-b)||1)
     return [x-(v-b)*k,z+(u-a)*k]
    })
    track(shift,.32,'#e5e0cc',null,true)
   }
  }
  if(old&&t===0&&w>2.82){
   jwPathSample(p,2.31,(x,z,c,s)=>rect(x,z,.076,w*.89,'#bfa98090',-atan2(s,c)))
  }
 }
}
// Each gate has its own approach angle. Lay the transition over both paint
// layers, then stop the yellow divider before the pedestrian crossing.
function jwStreetDetails(){
 // Reopen the through lanes underneath the gate aprons before joining
 // them. Otherwise a short piece of the plaza kerb cuts across Songhu Road.
 jwRoadPaint(jwSurvey.old.filter(r=>r[0]===2),true)
 const eastCorner=[[1299.25,478.28],[1306.34,480.03],[1315.6,483.18],[1324.71,486.71]]
 track(eastCorner,8.073,'#99978f')
 const entries=[
  [1331,489,70,-17.3,13.13,8.39],
  [1005,207,162,-31.79,27.6,8.34],
  [604,694,-90,-4.08,19,8.31],
  [477.131,929.028,-119.366,-13.65,17.86,7.79],
  [445.583,912.679,60.634,-8.9,17.67,7.55],
  [364.246,931.69,-29.366,-9.05,17.5,6.63],
  [871.446,1016.815,1.55,-9.82,9.25,7.68]
 ]
 current.jwPortalPaths=[];current.kerbCuts=[]
 for(let [j,[x,z,a,inner,outer,w]] of entries.entries()){
  const loc=(u,v)=>jwWorld(x,z,-a,u,v)
  current.jwPortalPaths.push([1,w,[loc(0,inner),[x,z],loc(0,outer)]])
  const lip=j===6?outer:outer-8.1
  pen.save();pen.translate(x,z);pen.rotate(-a*jwDegree)
  for(let s of [-1,1]){
   pen.fillStyle='#eee6d4';pen.fillRect(s*(w/2-.051)-.044,inner,.088,lip-inner)
  }
  pen.fillStyle='#99978f';pen.fillRect(-w/2,inner,w,lip-inner+.74)
  if(j!==6){
   pen.fillStyle='#8e9089';pen.fillRect(-w/2,lip,w,max(1,outer-lip-2.36))
  }
  for(let s of [-1,1]){
   pen.fillStyle='#f8ecd2'
   pen.fillRect(s*(w/2-.347)-.068,inner,.136,lip-inner)
   pen.fillStyle='#817c6f';pen.fillRect(s*(w/2+.32)-.18,-4.75,.36,.942)
  }
  if(j!==3&&j!==6)for(let v=inner+.82;v< -4.86;v+=4.74)rect(0,v,.206,2.15,'#f6ce73')
  rect(w*.247,-4.01,w*.441,.245,'#fff7e0')
  if(j===0)for(let s of [-1,1]){
   const u=s*2.04
   rect(u,-7.61,.247,2.23,'#fff2d2')
   fill([[u,-7.61+s*1.69],[u-.659,-7.61+s*.218],[u+.659,-7.61+s*.218]],'#fff3d0')
  }
  pen.restore()
 }
 function zebra(x,z,a,w,n=0,outside=false){
  // Align each stripe to the local road tangent, including the oblique
  // approaches by the swimming pool and the old dining hall.
  if(!outside&&x<1299&&x>514&&abs(z-694)>1.25&&z<999){
   let best=4.77,hit=null
   for(let [k,d,p] of [...jwSurvey.paths,...jwSurvey.old]){
    if(k!==1||d<4.56)continue
    for(let j=1;j<p.length;j++){
     const [u,v]=p[j-1],[r,t]=p[j],dx=r-u,dz=t-v,len=hypot(dx,dz)
     if(len<.003)continue
     let v1=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(len*len)))
     let b=u+dx*v1,c=v+dz*v1,gap=hypot(x-b,z-c)
     const bearing=atan2(dz,dx)
     if(gap<best&&abs(sin(bearing-a*jwDegree))<.633){best=gap;hit=[b,c,bearing/jwDegree,d]}
    }
   }
   if(hit)[x,z,a,w]=hit
  }
  pen.save();pen.translate(x,z);pen.rotate(a*jwDegree)
  current.kerbCuts.push([x,z,a,w])
  const width=outside?4.436:3.346,length=outside?w-1.277:w-.594
  const count=n||max(6,round(length/(outside?.905:.792)))
  rect(0,0,width+1.053,length+.086,outside?'#858883':'#99978f')
  // The crossing on the bridge ramp follows the actual deck grade.
  if(jwDeck(x,z)===4){pen.restore();return}
  for(let j=0;j<count;j++){
   const dz=(j+.5-count/2)*length/count
   B(...jwWorld(x,z,a,0,dz),.006,width,.542*length/count,.011,j%2?0xf3efdd:0xf7f1d6,6,-48,-a*jwDegree)
  }
  for(let s of [-1,1]){
   const t=width*.5+1.29
   B(...jwWorld(x,z,a,t*s,-s*length*.25),.005,.237,length*.48,.012,0xf4f0db,6,-48,-a*jwDegree)
  }
  pen.restore()
 }
 for(let [x,z,a] of [[1131.15,775.76,-45.14],[1343.32,493.48,-68.01],[1013.53,180.74,28.32],[585.18,694.14,-62.83],[461.53,920.41,-60.55],[355.68,946.89,27.58]])zebra(x,z,a,17,17,true)
 for(let [x,z,a,w] of [
  [1318.38,484.38,20,7.94],[1305.31,479.7,14.22,7.39],
  [871.539,1022.61,88.45,7.62],[869.11,1043.35,109.071,7.23],
  [1000.47,220.94,-72,8.06],[597.35,694,0,7.79],
  [482.35,931.97,29.366,7.33],[438.35,908.64,29.366,7.23],[368.22,924.63,-60.634,6.47],
  [1073.82,398.45,71.74,6.3],[1086.42,405.18,-9.1,7.51],
  [1110.34,481.91,-10.45,7.63],[1213.27,480.67,-87.23,7.67],
  [1231.94,388.47,15.83,5.83],[1217.96,394.56,-86.75,7.32],
  [693.71,731.42,-82.36,6.24],
  [788.83,696.45,1.46,6.11],[685.372,846.092,-75.997,7.337],
  [715.83,694.1,.42,6.19],[652.419,892.77,-27.6,6.1],
  [866.84,711.96,-77,6.21],
  [1214.32,461.61,-87.15,7.34],
  [1102.48,493.966,76.15,6.18],
  [1227.46,472.06,3.37,7.19],
  [694.11,693.94,-.62,6.23],
  [771.742,695.965,1.721,7.657],
  [1220.23,374.93,-86.53,7.42],
  [1097.02,474.23,74.15,6.11],
  [782.41,835.38,-1.1,6.07],[848.199,825.663,-88.77,7.493]
 ])zebra(x,z,a,w)
 for(const j of [0,1,3,5]){
  const [x,z,a,w,d]=jwSurvey.bridges[j]
  const [u,v]=jwWorld(x,z,a,(w*.5+5.91)*(j===3?1:-1),0)
  zebra(u,v,a,d*.602,10)
 }
}
const jwAvenueRim=[[-12.286,-10.596],[-12.286,-155.485],[-8.548,-164.159],[8.548,-164.159],[12.24,-155.485],[12.24,-10.596]]
function jwShaohua(){
 current.jwAvenuePlate=jwAvenueRim.map(([u,v])=>dot(u,v))
 face(current.jwAvenuePlate.map(([x,z])=>[x,.074,z]),[0,1,0],0xffffff,20)
 current.jwAvenueTrees=[]
 const tree=(u,v,h)=>current.jwAvenueTrees.push([...dot(u,v),h])
 const chalk=0xbab5a2,pebble=0x938675,steel=0x8c999d
 const crossing=[-9.985,-24.891,-42.912,-60.933,-78.954,-96.975,-114.996,-133.017,-152.126]
 function flagLight(x,z,s,flags){
  B(x,z,.082,.093,.099,4.081,steel)
  for(let [h,w,d,c] of [[.112,.233,.623,0x757b78],[.701,.266,.091,steel],[.741,.156,.757,0x747e82],[4.117,.454,.071,0xdcdbcf],[4.186,.423,.052,0xfff4c6],[4.228,.538,.116,0x424945]])B(x,z,h,w,w,d,c,c===0xfff4c6?4:6)
  for(let e of [-1,1])overheadBar(x,z,3.872,x+e*.157,z,4.134,.021,steel)
  const [a,b]=dot(x,z)
  lamps.push([a,4.21,b,5.376])
  if(!flags)return
  B(x,z,3.444,1.208,.027,.029,steel)
  for(let e of [-1,1]){
   for(let i=0;i<6;i++){
    const c=e*s<0?0xb5302b:0x273d62
    B(x+e*(.106+.081*i),z+.021*cos(i*1.142),2.726,.086,.027,.721,i%2?c:tint(c,.912),6,0,e*sin(i*1.142)*.259)
   }
   for(let d of [-1,1])for(let i=0;i<4;i++)B(x+e*.313,z+.038*d,3.28-i*.102,.048,.012,.029,i===0?0xecd5ab:0xdfdbcc,6)
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<8;j++){
   const a=crossing[j]-(j===0?1.067:2.127),b=crossing[j+1]+(j===7?2.473:2.051)
   const u=s*7.199,v=(a+b)*.5,d=a-b,w=3.967,n=d>12?3:2
   B(u,v,.069,w,d,.051,[0x88a54f,0x879b49,0x7e9840,0x8eac53][j%4],10)
   for(let e of [-1,1]){
    let x=u+e*w*.5
    B(x,v,.052,.159,d+.083,.143,chalk)
    B(x+.169*e,v,.073,.184,d+.311,.032,pebble,6)
    B(u,v+e*d*.5,.053,w,.156,.132,chalk)
    B(u,v+e*(d*.5+.178),.072,w+.507,.207,.028,pebble,6)
    for(let t=b+.855;t<a;t+=.855)B(x,t,.193,.152,.014,.012,0x95887d,6)
    for(let t=b+.092,k=0;t<a;t+=.232,k++)B(x+.169*e+.036*cos(k*1.379),t,.105,.091,.104,.012,k%2?0xb4ab93:0x726754,6)
    if(d>11.908||e>0)flagLight(s*5.863,v+e*(d*.5-1.212),s,e>0&&j>0)
   }
   for(let i=0;i<n;i++){
    const q=i*10.341+j*5.693+s*81.112,h=8.194+.815*cos(q)+.467*sin(8.231*q)
    const z=v+(i-(n-1)*.5)*d/n+.154*sin(q),x=u+.252*s+.137*cos(q*1.084)
    tree(x,z,h)
    B(x,z,.119,1.022,1.082,.017,0x60523f,6)
    for(let k=0;k<9;k++){
     const t=q*6.71+k*5.117,r=.617+k*.057
     B(x+r*cos(t),z+.907*r*sin(t),.122,.074,.074,.014,k%3?0x8a873d:0xac9254,6)
    }
   }
  }
  for(let v of [-16.782,-33.876,-50.419,-70.05,-91.455,-102.717,-120.208,-138.759]){
   let u=11.767*s
   for(let e of [-1,1]){
    B(u,v+.846*e,.071,.511,.211,.471,0xb3ac9e)
    B(u,v+.959*e,.14,.384,.019,.337,0x8f897e)
   }
   for(let k=-1;k<=1;k++){
    B(u+k*.145,v,.474,.121,1.556,.071,0x74513b)
    for(let e of [-1,1])B(u+k*.145,v+.681*e,.544,.025,.023,.015,0xa69e8e,6)
   }
  }
 }
 for(let v of jwSunTrees){
  tree(12.953,v,8.981+.736*cos(2.881*v))
 }
 for(let v of [-16.283,-20.934,-31.87,-37.884,-48.323,-54.994,-61.917,-119.592,-125.197,-134.856,-143.116])tree(-13.763,v,9.106+1.313*sin(v))
 for(let z of [-18.051,-36.136,-54.157,-72.178,-89.631,-119.921,-139.166]){
  let u=12.521
  B(u,z,.113,.21,.21,1.19,0xa9aeab)
  B(u,z,1.263,.128,.122,2.943,steel)
  B(u-.206,z,4.124,.423,.157,.085,0x545d5a)
  B(u-.243,z,4.086,.194,.13,.041,0xfff4c6,4)
  overheadBar(u,z,3.754,u-.28,z,3.484,.021,0x313b41)
  B(u-.172,z,3.372,.375,.052,.054,steel)
  B(u-.346,z,3.226,.14,.175,.469,0xd5d4bd)
 }
}
// The small semicircular garden beside Shaohua Avenue. The surveyed
// scalloped canal is shared by the water mask and the raised stone rim.
function jwShaohuaGarden(){
 const z0=-86.963,x0=-31.674,turf=0x759546,chalk=0xe0cfab
 reserve(...dot(-28,z0),33,44,57.892*jwDegree)
 function topiary(x,z,h,r){
  B(x,z,h,r*1.404,r*1.516,.782*r,0x455f32,2)
  B(x,z,h+.325*r,r*1.74,r*1.572,.62*r,0x557d37,2)
  B(x,z,h+.791*r,r*1.284,r*1.275,.39*r,0x799b44,2)
 }
 function hedge(a,b){
  stroke(...a,...b,.042,.54,.271,0xa89c89,0,.215)
  stroke(...a,...b,.309,.61,.055,chalk,6,.231)
  stroke(...a,...b,.349,.484,.509,0x40612a,2,.156)
  const [x,z]=a,[u,v]=b,n=ceil(hypot(x-u,z-v)/.406)
  for(let i=0;i<n;i++){
   let t=(i+.5)/n
   B(x+t*(u-x),z+t*(v-z),.764,.521,.517,.217+.061*cos(5.86*i),i%3?turf:0x688640,2)
  }
 }
 const beds=[
  [[-21.124,4.106],[-25.81,4.106],[-29.972,7.621],[-29.972,10.972],[-21.124,10.972]],
  [[-21.192,11.671],[-29.972,11.671],[-29.972,14.113],[-26.829,15.375],[-23.932,16.132],[-21.192,16.39]],
  [[-33.652,7.873],[-37.525,5.196],[-38.882,3.052],[-39.441,2.781],[-38.783,5.932],[-37.412,8.632],[-33.641,11.826]]
 ]
 for(let s of [-1,1]){
  for(let row of beds){
   let pts=row.map(([u,v])=>[u,z0+s*v])
   for(let j=0;j<pts.length;j++)hedge(pts[j],pts[(j+1)%pts.length])
  }
  for(let [u,v,r] of [[-23.217,6.879,1.142],[-27.662,8.459,1.014],[-26.909,13.169,.954],[-36.455,6.153,1.057]])topiary(u,z0+s*v,.237,r)
  current.jwPlanters.push([...dot(-24.832,z0+s*8.319),6.348+1.212*s],[...dot(-35.791,z0+s*6.013),7.473])
  for(let v of [6.289,10.377,15.266]){
   let z=z0+s*v,x=-14.438,h=3.515+cos(z)*.496
   B(x,z,.012,3.718,4.539,.341,0xab9f8c)
   B(x,z,.353,3.365,4.226,.068,0x576e32,10)
   for(let a of [-1,1]){
    B(x+1.786*a,z,.337,.159,4.586,.095,chalk)
    B(x,z+2.209*a,.337,3.54,.151,.094,chalk)
   }
   B(x,z,.396,.191,.165,1.271,0x594231)
   for(let [w,y,k,c] of [[.47,.313,.322,0x643335],[.636,.476,.333,0x853948],[.514,.736,.194,0xa44742],[.338,.871,.129,0xaa5543]]){
    B(x,z,y*h,w*h,.73*w*h,k*h,c,2)
    B(x,z,y*h,.77*w*h,w*h,k*h,c,2)
   }
  }
  for(let i=0;i<9;i++){
   const a=s*(6.513+9.935*i)*jwDegree,x=-18.271-25.592*cos(a),z=z0+20.207*sin(a)
   disc(x,z,.003,.541,.31,0x918876,0,7)
   disc(x,z,.312,.579,.076,chalk,6,8)
   disc(x,z,.381,.477,.119,0x514337,6,6)
   topiary(x,z,.416,.537)
  }
 }
 for(let i=0;i<5;i++){
  let x=-16.476-i*2.497
  B(x,z0,.204,.312,1.469,.126,0x67635a)
  for(let s of [-1,1])B(x+s*.114,z0,.33,.089,1.449,.025,0xa69679,6)
 }
 for(let i=0;i<8;i++){
  let x=x0+2.39*cos(i*PI/4),z=z0+2.268*sin(i*PI/4)
  B(x,z,.211,.196,.199,.087,0x8a8d83)
  B(x,z,.296,.061,.063,.083,0x917a4b)
 }
 for(let [r,y,h,c] of [[1.014,.274,.09,0x726559],[.945,.336,.086,0xb9b4a2],[.583,.397,.119,0x9d9580],[.412,.467,.066,chalk],[.129,.491,.159,0x625748]])disc(x0,z0,y-h*.5,r,h,c,6,11)
}
function jwSurfacing(){
 const {old,paths,pads,clearings}=jwSurvey
 const colors=['','#e1d1b0','#98968d','#8bb959','#d9a486','#956542','#d8b28d','#b4a58e','#4ba9a9','#eee0bc','#84ae43']
 const pools=[]
 // Retain the small, earlier paths only where the photographic survey did
 // not replace them. The clipping masks are the ones from the source canvas.
 pen.save()
 for(let polygon of clearings){
  pen.beginPath();pen.rect(60,-90,1540,1510)
  polygon.forEach(([x,z],j)=>j?pen.lineTo(x,z):pen.moveTo(x,z))
  pen.closePath();pen.clip('evenodd')
 }
 jwRoadPaint(jwOldPaving().filter(r=>r[0]!==2),true)
 pen.restore()
 // A light stipple of chipped corners and changes in tile colour. Clipping
 // in each yard keeps it off lawns, paths and adjoining darker surfaces.
 for(const [i,[k,pad]] of pads.entries()){
  // The three rose-brick strips use their own faces and tree verge.
  if(i===278||i===279||i===283||i===284)continue
  // The side court, covered passage and parking returns are modelled together.
  if(i===484||i===433||i===464||i===465||i===480)continue
  // The inset bays have asphalt footprints and a continuous sidewalk.
  if(i===286||i===287||i>=311&&i<=313||i===326||i===331||i===332||i===351)continue
  // A single paved walk now fronts the north dining hall. The old
  // strips crossed both lawns and ended in the grass by the ramp.
  if(i>=229&&i<=232)continue
  // The rectangular trace under the housing loop crossed the sloping
  // lawn at both bends. The paved shoulder already follows the street.
  if(i===593)continue
  // The SCMS apron meets the actual sill.
  if(i===303)continue
  // The greenhouse wings now carry their own stone foundations.
  if(i===352||i===353)continue
  // The Dorm 18 and 19 ramps replace their old flat underpaint aprons.
  if(i===576||i===580)continue
  let p=pad
  // Stop the old court at the rounded building line behind the mirror.
  if(i===12)p=[...pad.slice(0,3),
   ...[[-11.41,16.74],[-11.41,12.64],[-16.77,12.64],[-16.77,16.74]]
    .map(([u,v])=>jwWorld(793.194,662.402,21.099,u,v)),pad[3]]
  // The six old ochre junction disks leave wedges outside the asphalt.
  // Both the new road lips and the passing footways have their own surface.
  if(i>=128&&i<=133||i>=87&&i<=98)continue
  if(k===3||k===8||k===10||i===236||i===238)continue
  // The hard returns now meet the entrance levels in the terrain mesh.
  // Do not bleed their old soft-edged underpaint over the planted verge.
  if(i>=413&&i<=419||i>=532&&i<=540||i===552||i===553||
     i>=440&&i<=443||i===447||i===448||i===251||i===252||i===267||
     i===361||i===362||i>=455&&i<=460)continue
  // The three hall approaches are now continuous stone. The scalloped
  // Zhihua return meets the arch on the slab axis, clear of the lawn.
  if(i===285||i===583||i===584||i>=594&&i<=596||i>=629&&i<=634)continue
  const area=Math.abs(jwArea(p))
  if(area>13&&k!==2)track(jwClosed(p),.58,'#ab9779')
  fill(p,colors[k])
  if(area<40||k===2)continue
  let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
  for(let [x,z] of p){l=min(l,x);r=max(r,x);t=min(t,z);b=max(b,z)}
  let s=197*i+331
  const roll=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)
  pen.save();jwClip(p)
  for(let j=0,n=min(350,(r-l)*(b-t)/14);j<n;j++){
   const x=l+roll()*(r-l),z=t+roll()*(b-t)
   pen.fillStyle=j%3?'#fff1d024':'#82614225'
   pen.fillRect(round(x),round(z),1.1+roll()*2.13,.54+roll()*1.03)
  }
  pen.restore()
 }
 track(paths[229][2],paths[229][1],'#89898b')
 // The two approaches to the village median and the sports complex
 // are cut from surveyed stone. Old round caps crossed the grass and
 // showed through the gaps at the relocated gates.
 jwRoadPaint(paths.filter((p,i)=>i!==74&&i!==75&&i!==229&&i!==200&&i!==201&&
   !(p[0]===0&&i>=212&&i<=223)))
 // The three raised beds here have moved clear of the bend and crossing.
 for(const [i,[k,p]] of pads.entries())if((k===3||k===10)&&(i<154||i>156)){
  track(jwClosed(p),k===10?.66:.44,k===10?'#ddc29c':'#809953')
  fill(p,colors[k])
 }
 // Pavement checks at the bridge approaches and the principal intersections.
 for(let [j,[x,z,a,w,d]] of jwSurvey.bridges.entries()){
  for(let s of [-1,1]){
   let [u,v]=jwWorld(x,z,a,s*(w*.5+1.39),0)
   rect(u,v,4.25,d+.19,'#d6c6a6',-a*jwDegree,.49)
   rect(u,v,4.31,d*(j===7?.79:.59),'#939287',-a*jwDegree)
  }
 }
 // Shaohua Avenue is surveyed along the arch-to-plaza line. Its warm
 // granite bands, side drains and planting strips continue through the arch.
 jwStreetDetails()
 const gate=[1081.9656,744.8873,-57.892]
 pen.save();pen.translate(gate[0],gate[1]);pen.rotate(gate[2]*jwDegree)
 // Clip the painted courses to the same chamfers as the raised slab.
 jwClip(jwAvenueRim)
 rect(0,-88.38,21.54,152.33,'#dbb090')
 for(let s of [-1,1]){
  for(let [u,w,c] of [[10.36,.43,'#99785f'],[9.93,.24,'#fcdfb3'],[7.92,.42,'#c0947c'],[7.45,.16,'#f6d3aa'],[3.39,.19,'#a98272']])rect(s*u,-88.38,w,152.34,c)
  rect(s*11.37,-88.42,1.43,151.18,'#eed7b1')
 }
 for(let j=0;j<33;j++){
  const v=-162.365+4.66*j
  rect(0,v,20.35,.225,'#b78d78');rect(0,v+.235,20.35,.124,'#f6d1a5')
  if(j%4===1)rect(0,v+2.31,2.63,2.63,'#d39d84',PI/4)
 }
 pen.restore()
 jwPlace('avenue',()=>at(gate[0],gate[1],57.892*jwDegree,jwShaohua))
 jwPlace('avenue',()=>at(gate[0],gate[1],57.892*jwDegree,jwShaohuaGarden))
 for(const [k,p] of pads)if(k===8){
  track(jwClosed(p),1.08,'#a38365');track(jwClosed(p),.72,'#f1d8aa');fill(p,colors[k]);pools.push(p)
  face(p.map(([x,z])=>[x,.24,z]),[0,1,0],0x4cadac,7)
  for(let j=0;j<p.length;j++){
   const a=p[j],b=p[(j+1)%p.length]
   stroke(...a,...b,.012,.269,.315,0x887967,6,.096)
   stroke(...a,...b,.313,.303,.037,0x635849,6,.112)
   stroke(...a,...b,.349,.352,.05,0xe0d2b7,6,.153)
  }
 }
 // Narrow curved pools flank the little entrance bridge. The four planters
 // and the connecting path remain on land.
 for(let s of [-1,1]){
  const fan=(r,a,b)=>Array.from({length:14},(_,i)=>{
   const t=(a+(b-a)*i/13)*jwDegree
   return jwWorld(918,642,71.824,r*sin(t)*s,-r*cos(t))
  })
  const loop=[...fan(37.84,7.16,28.18),...fan(41.46,28.18,6.53)]
  track(jwClosed(loop),.84,'#a38869');track(jwClosed(loop),.53,'#fbddad')
  fill(loop,'#63bbbd')
  for(const r of [38.38,40.93])track(fan(r,7.16,28.18),.258,'#8bd6cd')
  for(let j=0;j<loop.length;j++){
   stroke(...loop[j],...loop[(j+1)%loop.length],0,.23,.168,0xbba186,6,.067)
  }
  pools.push(loop)
 }
 return pools
}
function jwWaterPaint(){
 const rings=current.jwBanks,isle=jwSurvey.isle
 for(let j=0;j<rings.length;j++){
  const p=rings[j],e=jwClosed(p)
  track(e,3.8,'#7b9d5c94');track(e,1.84,'#d3bc96');track(e,.73,'#887c6a')
  fill(p,j===1?'#47aeb0':'#3daabb')
  pen.save();jwClip(p)
  const shore=[[13.4,'#51b7c0'],[7.3,'#61c6c4'],[4.66,'#85d8ca'],[2.61,'#72beba'],[1.18,'#478d91']]
  for(let [w,c] of shore)track(e,w*(j===1?.71:1),c)
  // Ripples have short orthogonal ends and a second, broken crest. The
  // fragment shader adds the moving glints in the same teal range.
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(let [x,z] of p){x0=min(x,x0);x1=max(x,x1);z0=min(z,z0);z1=max(z,z1)}
  let state=4703+j
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
  for(let i=0,n=(x1-x0)*(z1-z0)/42;i<n;i++){
   const x=floor(x0+rand()*(x1-x0)),z=floor(z0+rand()*(z1-z0)*2)/2,d=.88+floor(rand()*7)*.72
   if(!j&&(x<700&&z<422||x>1090&&z>860||x<710&&z>535&&z<813&&Math.abs(x+z*.526-990)>65))continue
   pen.fillStyle=rand()>.31?'#c6f8e947':'#2b7f9b51'
   pen.fillRect(x,z,d,.42)
   if(i%4===1)pen.fillRect(x+d-.26,z-.41,d*.43,.45)
  }
  pen.restore()
 }
 track(jwClosed(isle),2.26,'#8ddace');track(jwClosed(isle),1.17,'#aa9064');fill(isle,'#8fba58')
}
function jwRoutes(){
 const add=(t,w,p,extra={})=>{if(p.length>=2)road(p,w,t,extra)}
 for(let [t,w,p] of current.jwPortalPaths)add(t,w,p)
 // Clip the obsolete plan at the grass clearings, and remove links that
 // now end at a bank. Keep the route order identical to the paint order.
 for(let row of [...jwSurvey.old,...jwSurvey.paths]){
  const [type,w,p]=row
  let section=[]
  function push(){
   if(section.length>1)add(type,w,section)
   section=[]
  }
  const old=jwSurvey.old.includes(row)
  for(let j=0;j<p.length;j++){
   let [x,z]=p[j],end=j===p.length-1,[u,v]=end?p[j]:p[j+1]
   let n=end?1:Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/3.51))
   for(let m=0;m<n;m++){
    const a=x+(u-x)*m/n,b=z+(v-z)*m/n
    if(!jwInside(jwRim,a,b)||jwWater(a,b)||old&&type!==2&&jwSurvey.clearings.some(poly=>jwInside(poly,a,b))){push();continue}
    if(m===0||section.length===0||m===n-1)section.push([a,b])
   }
  }
  push()
 }
 for(const [j,[x,z,a,w,d]] of jwSpans.entries()){
  const loc=u=>jwWorld(x,z,a,u,0)
  add(j===7?0:j>=8?2:1,d*.79,[-w*.5-2.9,-w*.5,0,w*.5,w*.5+2.9].map(loc),{deck:true,bridge:j})
 }
 add(0,11.78,[[-156.33,0],[-120,0],[-75,0],[-25,0],[2,0],[32,0]].map(([v,u])=>jwWorld(1081.9656,744.8873,-57.892,u,v)))
 add(0,4.72,oval(918,642,19.65,19.65,40))
 add(0,2.36,[-86,-81,-70,-54,-40,-24,-12,-8,-5].map(v=>jwWorld(1081.9656,744.8873,-57.892,17.43,v)),{deck:true})
 add(0,1.74,[-13.1,-9,-5,-2.27,.6].map(v=>jwWorld(765.0192,975.6927,39.198,0,v)),{deck:true})
 add(0,3.38,jwLeeFan(6.517,28.32,109.628,16).map(([u,v])=>jwWorld(918,642,71.824,u,v)),{deck:true})
 add(0,3.18,[99.17,102.548,105.951,109.628].map(r=>jwWorld(918,642,71.824,...jwLeePoint(16.3,r))),{deck:true})
}

function jwLeePoint(a,r){return [r*sin(a*jwDegree),-r*cos(a*jwDegree)]}
function jwLeeFan(a,b,r,n){return Array.from({length:n+1},(_,i)=>jwLeePoint(a+(b-a)*i/n,r))}
function jwLeeLevel(x,z,pad=0){
 if(x<1007||x>1034||z<589||z>666)return null
 const [u,v]=jwLocal(x,z,918,642,71.824),a=atan2(u,-v)/jwDegree,r=hypot(u,v)
 if(a>=5.688&&a<=29.325&&r>101.9&&r<112.39-pad)return .069-.149*clamp((r-102.565)/.39-.5,0,8)
 if(a>=-.343&&a<5.688&&r>107.21&&r<111.08-pad)return .072-.133*clamp((r-107.734)/.325-.5,0,7)
 const [p,q]=jwLeePoint(-6.113,107.946)
 if(hypot(u-p,v-q)<2.99-pad)return .091
 return null
}

const jwBays=[[-75.503,-62.775],[-58.947,-44.797],[-40.999,-26.857],[-22.974,-12.898]]
const jwSunSteps=[-77.411,-60.876,-42.912,-24.891,-10.972]
// Limits of the six planted ramps between the stone stairs on Shaohua.
const jwSunEdges=[-81.291,...jwSunSteps.flatMap(v=>[v-1.749,v+1.749]),-8.458]
const jwSunTrees=[-15.943,-20.327,-29.25,-34.179,-39.122,-47.291,-52.28,-57.137,-65.051,-70.427,-74.125]
function jwSunSlope(u){
 return .123-.666*clamp((u-13.035)/1.81,0,1)
}
// The root collars follow eight planar faces, including on the downhill side.
function jwSunCollar(d){return .15-.779*max(0,d-.471)}
function jwSunGrassGrade(u,v){
 const y=jwSunSlope(u),a=abs(u-12.953)
 if(a>.968)return y
 for(const t of jwSunTrees){
  const b=abs(v-t)
  if(b>.968)continue
  const d=max(a,b,(a+b)*Math.SQRT1_2)
  return max(y,jwSunCollar(d))
 }
 return y
}
function jwSunLevel(x,z,pad=0){
 if(x<1009||x>1094||z<652||z>746)return null
 const [u,v]=jwLocal(x,z,1081.9656,744.8873,-57.892)
 // Most of the jetty lies above the lake cutout. The granite steps
 // continue below the water, stopping the walk at the last dry tread.
 if(u>30.83+pad&&u<35.502-pad&&v> -98.141&&v< -78.691-pad)return .079
 if(u>=18.856&&u<=30.934&&v>= -89.327&&v< -86.041-pad)return .074-.149*min(9,max(0,(v+89.32)/.351-.5))
 if(u<12.067||u>18.69-pad||v< -84.412||v> -4.15)return null
 if(u>12.207&&u<14.812&&v>jwSunEdges[0]&&v<jwSunEdges[jwSunEdges.length-1]&&!jwSunSteps.some(t=>abs(v-t)<=1.749))return jwSunGrassGrade(u,v)
 const rise=t=>max(0,min(6,t)),a=rise((u-13.033)/.305),b=rise(min(-6.046-v,v+83.703)/.402)
 const stair=jwSunSteps.some(t=>abs(v-t)<=1.785)
 const grass=max(0,min(1,(u-13.039)/1.872))
 let y=.079-.151*min(stair?a:grass*6,b)
 for(let [lo,hi] of jwBays){
  if(v<lo||v>hi)continue
  y-=.138*min(3,max(0,min(u-15.51,v-lo,hi-v)/.303+.17))
  if(!stair)y+=.216*grass*clamp((14.971-u)*2.812,0,1)
 }
 return y*clamp((u-12.12)*2.715,0,1)
}
function jwApproach(id){return id===4?2.819:id===0||id===1||id===5?2.13:id<8?1.8:2.15}
// The library spans, west gate crossing, three sports-side spans and the
// Xuedelu span each have different sections, railings, abutments and lamps.
function jwBridgeSurface(j,w,d,stone,white){
 const half=w/2,side=stone?d*.242:white?d*.5-4.156:0,edge=d*.5-side
 const y=stone?.138:white?.158:.132,top=stone?.284:.301
 const road=stone?0x66686c:white?0x727477:0x908d83
 // jwSpanAprons provides the asphalt face and load-bearing approach.
 B(0,0,-.23,w,d,.21+y,road,6)
 for(let s of [-1,1]){
  if(side){
   const v=s*(edge+side/2),count=round(w/.802)
   B(0,v,y-.013,w,side,top-y+.013,0xbcb4a4,6)
   for(let i=0;i<count;i++){
    const x=w*((i+.5)/count-.5)
    B(x,s*(edge+.062),y-.024,w/count-.007,.152,top-y+.049,stone?(i%3?0x646059:0x78716b):(i%6?0xa7a395:0x767369),6)
    B(x+(w/count)*.493,v,top,.026,side-.12,.008,0x9d9285,6)
   }
   B(0,v,top+.001,w,.024,.007,0x9d9285,6)
   if(white)B(0,s*3.847,y,w,.096,.011,0xe5e4cf,6)
   for(let k of [-1,1]){
    const x=k*(half-1.59),z=s*(stone?edge+.516:3.941),h=stone?top:y
    B(x,z,h,.617,stone?.389:.202,.016,0x494947,6)
    for(let t=-5;t<=5;t++)B(x+.051*t,z,h+.014,.022,stone?.36:.194,.014,0x8e897b,6)
   }
  }else{
   B(0,s*d*.404,y,w,.082,.017,0xe2dfc7,6)
   B(0,s*d*.386,y,w,.033,.01,0x766f60,6)
   let n=round(w/2.53)
   for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5)
    B(x,s*d*.431,y,.37,.178,.008,0x524c45,6)
    for(let k=-2;k<=2;k++)B(x+k*.063,s*d*.431,y+.005,.025,.173,.012,0x7e7a70,6)
   }
  }
 }
 if(white)for(let i=-1;i<=2;i++)B(i*4.51,0,y,2.303,.119,.014,0xd2b074,6)
 if(!white)for(let i of stone?[-1,1]:[-1,-.4,.4,1])B((half-.675)*i,0,y+.001,.073,edge*2,.011,0x554e46,6)
}
function jwMasonrySpan(j,w,d){
 const t=(w-4.427)/36,open=9.623*t,side=8.19*t,pillar=1.361*t
 const p=(open+pillar)*.5,l=p+side+pillar,shift=j===1?-.042:0
 // The bridge surface owns the whole traffic deck. The masonry below it
 // stops at its underside, leaving a continuous soffit over each opening.
 const cap=0xdbcab7,ashlar=0xb7a58c
 B(0,0,-.283,w-.13,d-.38,.306,0x665749)
 for(const [centre,width] of [[0,open],[p+(side+pillar)*.5,side],[-p-(side+pillar)*.5,side]]){
  // Chords of a shallow segmental arch. Each stone spans the full deck
  // from one reveal to the other and shares a tangent with its soffit.
  const n=17,step=width/n,drop=.321*width
  for(let i=0;i<n;i++){
   const q=(i+.5)/n-.5,x=centre+shift+width*q,k=-.642*q
   const y=-.419-drop*(q*q+.25/(n*n)),h=i===8?.163:.146
   B(x,0,y+.013,step+.003,d-.072,-.281-y,0x92745b,fired)
   B(x,0,y-h*.5,step*hypot(1,k)+.016,d+(i===8?.132:i%2?.087:.089),h,
     i%2?0xd6c3a9:cap,overheadSteel,atan2(k,1))
  }
 }
 for(const s of [-1,1]){
  const v=s*(d/2-.138)
  B(0,v,-.247,w,.31,.354,ashlar)
  B(0,v,-.302,w,.422,.066,cap,6)
  B(0,v,-.334,w,.282,.041,0x574d44)
  B(0,v,-.078,w,.481,.058,0xe0d3c0,6)
  B(0,v,.084,w,.442,.115,cap,6)
  const end=shift+s*(l+pillar*.5-.028),remaining=w/2-abs(end)
  if(remaining>0)B(end+s*remaining/2,0,-1.39,remaining,d-.163,1.27,0x8f725c,fired)
  for(const off of [p,l]){
   const x=shift+s*off
   B(x,0,-1.49,pillar,d-.247,1.36,0x6f6258)
   for(const side of [-1,1]){
    const z=(d/2-.113)*side
    B(x,z,-1.482,pillar-.016,.416,1.277,ashlar)
    for(let k=0;k<4;k++)B(x,z+.183*side,-.495-.246*k,pillar-.034,.111,.236,k%2?0xc7b8a5:cap)
    // Framed pier panel and the small carved drop below the projecting cap.
    B(x,z+side*.244,-1.182,pillar*.623,.096,.684,cap)
    B(x,z+side*.262,-1.137,pillar*.517,.084,.598,0xbfae97)
    B(x,z+side*.318,-.715,.178,.126,.386,ashlar)
    B(x,z+side*.374,-.664,.106,.084,.292,cap)
    B(x,z+side*.409,-.635,.094,.071,.094,0xe7d7bb,overheadSteel,PI/4)
    B(x,z,-1.389,pillar+.114,.682,.131,ashlar)
    B(x,z,-1.258,pillar+.079,.637,.068,cap)
    B(x,z,-.378,pillar+.109,.716,.109,cap)
    B(x,z,-.273,pillar+.183,.776,.127,ashlar)
    B(x,z,-.147,pillar+.241,.829,.081,cap)
   }
  }
  jwStoneRail(w,(d/2-.267)*s,p,l,shift)
 }
}
function jwStoneRail(w,z,innerPier,outerPier,shift){
 const h=.284,l=w/2-1.892,xs=[-l]
 // The lamp bases sit on the main piers. Keep the centre post at x=0
 // for the two clips, even where the arch centreline is offset 42 mm.
 for(const s of [-1,1]){
  const a=s*innerPier+shift,b=s*outerPier+shift
  const anchors=[a*.5,a,(a*2+b)/3,(a+b*2)/3,b]
  if(s<0)xs.push(...anchors.reverse())
  else xs.push(0,...anchors)
 }
 xs.push(l)
 const count=xs.length-1,mid=count/2
 const section=i=>abs(i-mid)===2?.537:abs(i-mid)===5?.427:.339
 const face=0xb7a58f,body=0xd0c1aa,cap=0xe1d4be,iron=0x434346
 for(let [y,b,d,c] of [[.057,.15,.386,face],[.143,.045,.354,body],[.854,.046,.233,face],[.904,.073,.281,body],[.958,.047,.292,face],[1.015,.074,.351,cap]])B(0,z,h+y-b/2,l*2+.356,d,b,c,6)
 for(let i=0;i<=count;i++){
  const x=xs[i],wide=abs(i-mid)===2,width=section(i)
  B(x,z,h,width,.36,.994,face)
  B(x,z,h+.163,width-.057,.385,.724,cap,6)
  if(wide)for(const s of [-1,1])B(x+s*.116,z,h+.208,.187,.402,.628,0xc2b098,6)
  else B(x,z,h+.208,width-.136,.402,.628,0xc2b098,6)
  B(x,z,h+.935,width+.033,.409,.12,body,6)
  B(x,z,h+1.05,width+.046,.425,.05,cap,6)
  // Only the broad intermediate tablets carry lamps.
  if(wide){
   B(x,z,h+.029,width+.093,.449,.113,cap,6)
   B(x,z,h+1.095,.258,.232,.066,iron,6)
   B(x,z,h+1.151,.124,.124,.521,iron,6)
   for(let r of [1.217,1.52,1.69])B(x,z,h+r,.162,.159,.049,iron,6)
   B(x,z,h+1.703,.145,.146,.342,0xffefbe,4)
   B(x,z,h+1.742,.239,.237,.264,0xffefbe,4)
   for(const a of [0,H])B(x,z,h+1.766,.316,.167,.216,0xffefbe,4,0,a)
   const [u,v]=dot(x,z)
   lamps.push([u,h+1.874,v,3.85])
  }
  if(i===count)continue
  const start=x+width*.5,run=xs[i+1]-section(i+1)*.5-start
  const posts=round(run/.274)
  for(let k=0;k<posts;k++){
   const u=start+(k+.5)*run/posts,c=k%3===1?face:body
   B(u,z,h+.16,.199,.204,.108,body)
   B(u,z,h+.241,.101,.111,.55,c)
   B(u,z,h+.319,.154,.159,.168,c)
   B(u,z,h+.331,.143,.192,.143,c,overheadSteel,PI/4)
   B(u,z,h+.728,.186,.199,.112,body)
  }
 }
 // Scroll ends and the short rising handrails beside the main abutments.
 for(let s of [-1,1]){
  const x=s*(w/2-.652)
  B(x,z,h,1.247,.657,1.558,body)
  for(let [a,b,d,y,c] of [[1.329,.713,.197,.57,face],[1.337,.736,.056,.76,cap],[1.282,.758,.199,1.214,face],[1.394,.815,.103,1.405,cap]])B(x,z,h+y,a,b,d,c,6)
  B(x+s*.337,z,h+1.509,.496,.433,.37,body)
  B(x+s*.337,z,h+1.873,.532,.474,.057,cap,6)
  B(x-s*.249,z,h+1.509,.709,.429,.093,face)
  for(let k=0;k<4;k++)B(x+s*(.025-.129*k),z,h+1.597,.135,.313,.255-.046*k,body)
  let r=l+.118,len=abs(x)-.61-r
  B(s*(r+len/2),z,h,len+.079,.272,.956,face)
  for(let k=0;k<5;k++){
   const q=(k+.5)/5,top=h+1+.312*q*q,u=s*(r+len*q)
   B(u,z,top-.316,len/5+.012,.294,.311,body)
   B(u,z,top-.037,len/5+.015,.376,.097,cap,6)
  }
 }
}
function jwBeamSpan(j,w,d){
 for(let s of [-1,1]){
  const x=(w>31?.211:.325)*w*s,z=(d/2-.267)*s
  B(0,s*(d/2-.334),-.522,w-.142,.41,.552,0xaaa291)
  B(0,s*(d/2-.452),-.592,w-.441,.319,.106,0x726b61)
  B(s*(w/2-.98),0,-1.48,1.839,d-.37,1.389,0x787467)
  B(x,0,-.934,1.481,d-.478,.629,0xa69f90)
  for(let k of [-1,0,1])B(x,k*d*.317,-1.46,1.024,1.024,.615,0x908d79)
  B(0,s*d*.219,-.505,w-.37,.291,.434,0x5c5147)
  if(j===2){
   // The west span has silver rails rising on swept-back ribs.
   B(0,z,.14,w,.38,.229,0x9e9c94)
   for(let i=0;i<=25;i++){
    const u=(i/25-.5)*(w-.26)
    B(u,z,.343,.182,.342,.102,0x86857b)
    // Keep the curved water-side edge. The inner face stays in line
    // with the cap and carries all five rails, including at the bend.
    for(let k=0;k<5;k++){
     const outer=.182*k*k/16+.023,inner=-.116
     B(u,z+s*(outer+inner)/2,.389+.19*k,.126,outer-inner,.227,0xb8bcbb,6)
    }
    B(u,z+s*.079,1.268,.149,.391,.119,0xb3b6b5,6)
   }
   for(let i=0;i<5;i++)B(0,z-s*.131,.484+i*.169,w,.048,.046,0xa6acad,6)
   B(0,z-s*.02,1.339,w,.124,.118,0xd7d9cf,6)
  }else if(j===4)jwXueRail(w,s*(d/2-.225))
  else{
   // The pair at gate six and the smaller span by the pitches.
   const n=round((w-.721)/2.438),pitch=(w-.721)/n,cap=0xcec6b6,iron=0x514940
   B(0,z,.132,w,.451,.154,0x92887d)
   B(0,z,.277,w,.466,.057,0xafa596,6)
   for(let k=0;k<3;k++)B(0,z,.427+k*.219,w-.362,.074,.074,iron)
   B(0,z,1.106,w-.231,.161,.096,0x705945)
   B(0,z,1.199,w-.257,.153,.051,iron,6)
   for(let i=0;i<=n;i++){
    const u=pitch*(i-n*.5),end=i===0||i===n
    if(end||i%3===0){
     let b=end?.603:.356
     B(u,z,.159,b,b,1.193,0xb3aea2)
     B(u,z,.221,b+.106,b+.105,.246,0x908777)
     B(u,z,.446,b+.109,b+.101,.046,cap)
     B(u,z,1.255,b+.055,b+.064,.067,0x716755)
     B(u,z,1.319,b+.143,b+.142,.145,cap,6)
     if(end){
      B(u,z,1.459,.531,.536,.096,0xa29886,6)
      B(u,z-s*.321,.573,.349,.039,.641,0xa69b87)
     }
    }else{
     B(u,z,.226,.159,.153,.991,0x716755)
     B(u,z,.281,.237,.226,.164,iron)
     B(u,z,.994,.236,.237,.142,iron)
    }
    if(i<n)for(let k=1;k<4;k++)B(u+pitch*k/4,z,.32,.044,.047,.821,iron)
   }
  }
 }
 if(j===6)for(let v of [-3.505,1.522,3.418]){
  let x=w/2+1.11
  B(x,v,.059,.624,.631,.192,0x928b80)
  B(x,v,.209,.581,.591,.554,0xb4aea0)
  B(x,v,.323,.698,.694,.318,0xb9b6a8)
  B(x,v,.716,.374,.374,.096,0xcfc7b3,6)
 }
}
function jwXueRail(w,z){
 const edge=w/2,white=0xe9eae0,milk=0xc9cfc8,span=(edge-.207-.905)/4
 B(0,z,.184,w,.41,.199,0xbfb9ac)
 // A shallow ellipse interrupts the white open rail at mid-span.
 for(let k=-8;k<=8;k++){
  const t=k/8,h=.638*Math.sqrt(1-t*t)
  B(0,z,.981+t*.62-.044,max(.342,1.69*h/.638),.095,.092,milk)
 }
 for(let k=0;k<24;k++){
  let a=k*PI/12,b=a+PI/12
  overheadBar(.856*cos(a),z,.981+.643*sin(a),.856*cos(b),z,.981+.643*sin(b),.103,white)
 }
 for(let s of [-1,1])for(let j=0;j<=4;j++){
  const u=(.905+span*j)*s,r=j===4?.146:.107
  B(u,z,.358,r,r,1.218,white,6)
  B(u,z,.36,r*1.645,r*1.645,.117,0x8b867f)
  B(u,z,1.524,r*1.35,r*1.35,.058,white,6)
  if(j===4)continue
  for(let [h,b] of [[.47,.047],[.716,.042],[1.294,.061],[1.493,.091]])B(u+s*span/2,z,h-b/2,span+.01,b,b,white,6)
  for(let k=1;k<18;k++)B(u+span*k*s/18,z,.469,.031,.034,.826,white)
  for(let k=1;k<=9;k++){
   const x=u+s*span*(k-.5)/9
   for(let q of [-1,1])overheadBar(x+.064*q,z,.472,x-.064*q,z,.71,.03,milk)
  }
 }
}
function jwBridges(){
 for(const [j,[x,z,a,w,d]] of jwSpans.entries()){
  if(j>=8){
   at(x,z,-a*jwDegree,()=>{
    // Variant -48 carries the arterial road and its paint across the river.
    B(0,0,-.528,w,d,.668,0x838682,6,-48)
    for(let s of [-1,1]){
     const edge=s*(d/2-.224)
     B(0,s*(d/2-1.193),.139,w,2.384,.103,0xc5bdaa,6)
     B(0,s*7.347,.156,w,.255,.015,0xffedcb,6,-48)
     B(0,edge,-.52,w,.326,.984,0xc7b9a3)
     B(0,edge,.579,w,.132,.091,0x968474,6)
     B(0,edge,1.09,w,.194,.145,0xe8dbbc,6)
     const n=ceil(w/3.08)
     for(let i=0;i<=n;i++)B((i/n-.5)*w,edge,.452,.187,.227,.716,0xb1a795,6)
     for(let i of [-1,0,1])B(i*w*.312,s*8.87,-1.41,1.336,1.347,.898,0x9a8f77)
    }
    let count=round(w/9.51)
    for(let i=0;i<count;i++)B(((i+.5)/count-.5)*w,0,.159,4.87,.448,.012,0xf4c76c,6,-48)
   })
   continue
  }
  const stone=j===0||j===1||j===5
  reserve(x,z,w+6.12,d+1.99,-a*jwDegree)
  at(x,z,-a*jwDegree,()=>{
   jwBridgeSurface(j,w,d,stone,j===4)
   if(stone)jwMasonrySpan(j,w,d)
   else jwBeamSpan(j,w,d)
  })
 }
}
// Close-range detailing stays in the existing opaque instance pass. The
// moon pier and day quay have different board axes and pitches. Only reuse
// the lower lake image when the ray clears the underside of the pier.
// Variants: -40 ramp, -41 moon steps, -42 sun timber, -44 granite,
// -45 picket, -46 stool end grain, -47 grass. The collision kinds stay put.
function jwDeckGL(){return `
#ifndef LANDING
 if(k==78.){
   // In profile a link is a chamfered ring. In the other two planes its
   // return edges are only 11 mm wide. Fade the holes below a screen pixel.
   bool vertical=panelSize.y>.035;
   bool hoop=vertical?abs(n.y)<.6&&panelSize.x>.075:abs(n.y)>.6;
   vec2 q=abs(st-.5)*2.;
   if(hoop){
     float clear=1.-smoothstep(.146,.742,max(fwidth(st.x),fwidth(st.y)));
     float rim=.704*(q.x+q.y);
     float hole=max(max(1.203*q.x,1.58*q.y),.878*q.x+1.129*q.y);
     if(rim>1.39-.39*clear||hole<clear)discard;
     base+=vec3(.048,.058,.064)*clear*step(.82,st.y);
   }else{
     bool cap=vertical?abs(n.y)<.6:panelSize.x<.075;
     if((cap&&vertical?q.y:q.x)>(cap?.428:.57))discard;
   }
 }else if(v<=-40.&&v>=-47.&&ice<.99){
   vec3 original=base;
   if(v==-45.){
     vec2 p=vec2(st.x*7.,st.y*11.);
     float grain=hash(floor(p*vec2(1.,.237)))-.5;
     float ends=smoothstep(.0,.106,min(st.x,1.-st.x));
     base*=.736+.234*ends+.162*grain*(1.-smoothstep(.32,1.,fwidth(p.x)));
   }else if(v==-46.&&top>.9){
     float r=length(st-.5);
     base*=.943+.052*step(.46,fract(r*16.))-.132*step(.452,r);
   }else if(v==-47.||v==-44.){
     vec2 p=wp.xz*(v==-47.?17.:21.);
     float close=1.-smoothstep(.415,1.81,max(fwidth(p.x),fwidth(p.y)));
     float grain=hash(floor(p))+.65*hash(floor(.282*p))-.825;
     if(v==-47.)base*=.94+.184*grain*close+.026*(1.-top);
     else base*=.988+.069*grain*close;
   }else if(v>=-42.&&top>.87){
     bool day=v==-42.;
     mat2 toDeck=day?mat2(.53151685,.84704772,-.84704772,.53151685):mat2(.77496655,-.63200225,.63200225,.77496655);
     vec2 pos=toDeck*(wp.xz-(day?vec2(1081.9656,744.8873):vec2(765.0192,975.6927)));
     vec2 wood=v==-40.?pos.yx:pos;
     float row=wood.y/(day?.122:.114),i=floor(row),t=fract(row),pw=fwidth(row);
     float age=hash(vec2(i,4.37)),fine=1.-smoothstep(.063,day?.46:.71,pw);
     float seam=min(t,1.-t),pitch=day?2.121:.847;
     float jointX=abs(fract((wood.x-(day?16.427:0.))/pitch+.5)-.5);
     float studs=length(vec2(day?jointX-.043:jointX,(abs(t-.5)-.284)*.116));
     float nail=(1.-smoothstep(.005,.011,studs))*(1.-smoothstep(.036,.175,pw));
     float groove=1.-smoothstep(.008,.038+min(.138,.416*pw),seam);
     float grain=hash(floor(vec2(wood.x*2.97+i*25.1,row*7.)))-.5;
     float streak=hash(floor(vec2(wood.x*.651,row*3.)))-.5;
     float piece=.912+.117*age+(.139*grain+.137*streak)*fine;
     float lines=fine*max((day?.543:.607)*groove,.658*nail);
     float varnish=day?.9:1.;
     if(!day){
       float u=clamp(floor(pos.x/1.668+.5),-2.,2.)*1.668;
       float stool=length(vec2(pos.x-u,pos.y+.014-.0283*u*u));
       stool=min(stool,length(vec2(abs(pos.x)-3.782,min(abs(pos.y+.432),abs(pos.y+1.927)))));
       float rail=v==-40.?.975-abs(pos.x):min(5.594-abs(pos.x),min(2.477-pos.y,length(vec2(max(.975-abs(pos.x),0.),pos.y+2.273))));
       varnish*=(.37+.63*smoothstep(.122,.27,stool))*(.54+.46*smoothstep(.019,.219,rail));
     }
     if(roaming>.5&&cameraPosition.y>wp.y){
       vec3 delta=wp-cameraPosition;
       float close=1.-smoothstep(15.,27.,length(delta));
       if(close>.001){
         vec3 ray=normalize(delta)*vec3(1.,-1.,1.);
         float glancing=(1.-ray.y)*(1.-ray.y);
         vec3 sheen=hazeCol*vec3(.62,.74,.918);
         float shine=dot(ray,${typeof jwWaterGL==='function'?'skyDir':'sunDir'});
         float gleam=.51*smoothstep(.812,.994,shine)+.969*smoothstep(.987,.9996,shine);
         if(v==-41.){
           // Trace the polished wood to the actual picket run. Its image
           // follows the steps, admission gap and camera at any viewing angle.
           vec2 dir=toDeck*ray.xz;
           vec2 ends=vec2(dir.x<0.?-5.594:5.594,dir.y<0.?-2.273:2.477);
           vec2 dist=abs(ends-pos)/max(abs(dir),vec2(.0001));
           vec2 hit=pos+dir*min(dist.x,dist.y);
           float side=step(dist.x,dist.y);
           float rise=ray.y*min(dist.x,dist.y);
           float height=wp.y+.293+rise+grain*.017;
           ${typeof jwWaterGL==='function'?`
           // Reflect the sample height about the lake plane to get the
           // same direction from its virtual camera. Keep the intersection
           // safely inside the surveyed bank and the rendered scissor area.
           if(jwSurface.y>0.&&abs(jwSurface.x+1.32)<.005){
             vec2 shore=pos+dir*((wp.y-jwSurface.x)/max(.034,ray.y));
             float safe=1.-smoothstep(8.,10.,max(abs(shore.x),abs(shore.y)));
             safe*=smoothstep(-1.89,-.74,shore.y);
             safe*=1.-smoothstep(1.62+wp.y,2.077+wp.y,rise);
             if(safe>.001){
               vec4 samplePos=jwProjection*vec4(wp.x,2.*jwSurface.x-wp.y,wp.z,1.);
               vec2 uv=samplePos.xy/max(.001,samplePos.w)*.5+.5;
               float edge=max(abs(uv.x-.5),abs(uv.y-.5));
               uv+=vec2(.0031*streak,.009*grain);
               vec4 scene=textureLod(tWaterScene,uv,0.);
               float weight=safe*scene.a*jwSurface.y*(1.-smoothstep(.401,.491,edge));
               sheen=mix(sheen,scene.rgb,weight*.858);
             }
           }
           `:''}
           float cap=side>.5?.809:dir.y>0.?.789:abs(hit.x)<.975?0.:1.382;
           float u=mix(hit.x+5.594,hit.y+2.273,side);
           float slat=step(.108,fract(u/.124+grain*.048));
           float kick=1.-smoothstep(.058,.092,height);
           float mask=step(0.,height)*(1.-smoothstep(cap-.101,cap+.005,height));
           sheen=mix(sheen,vec3(.321,.19,.098)*light,mask*(.22+.78*max(slat,kick)));
           gleam*=1.-mask;
         }
         sheen+=sunColor*gleam*(1.88+.47*grain)*sh;
         float weight=(day?.019:.175)+(day?.052:.467)*glancing+wet*.105;
         base=mix(base,sheen,weight*close*(.967+.206*grain+.107*streak));
       }
     }
     base*=varnish*piece*(1.-lines);
   }
   base=mix(base,original,ice);
 }
#endif
`}
function jwLakeWays(){
 jwPlace('moonLake',()=>at(765.0192,975.6927,-39.198*jwDegree,()=>{
  const oak=[0xb17c3b,0xb37d3e,0xaf7839,0xb4803d,0xae7738,0xb47d3b,0xb27b39]
  const front=x=>-.226+.0283*x*x,low=-.293,rise=.14,reach=5.594,lip=2.477,back=-2.273
  // End the timber at the south lip of the curved road, then rise
  // gradually to the deck. Keep jwPier in phase with the board tops.
  // A dark bearer closes the visible board joints over the water.
  B(0,-5.038,.013,1.939,5.53,.094,0x63432c,6)
  const pitchY=7.9/35
  for(let i=0;i<35;i++){
   const z=-10.173+(i+.5)*pitchY,y=jwMoonRamp(z)
   B(0,z,y-.204,1.95,pitchY-.002,.204,oak[i%7],6,-40)
  }
  for(let s of [-1,1]){
   B(s*.975,-5.881,-.085,.094,7.216,.203,0x87502f)
   B(s*.975,-5.881,.097,.091,7.216,.055,0xad7944)
   B(s*.975,-5.881,.15,.056,7.216,.017,0xadbbc0)
   for(let j=0;j<3;j++)B(s*.69,back-1.645*j,-1.412,.183,.179,1.486,0x675444)
  }
  for(let z of [back+.182,.074,lip-.164]){
   B(0,z,low-.411,11.01,.208,.303,0x553a29)
   for(let k=-3;k<=3;k++){
    const x=1.716*k
    B(x,z,-1.51,.233,.234,1.039,0x664532)
    B(x,z,-.766,.302,.29,.119,0x655d54)
    if(k!==0)overheadBar(x,z,-1.003,x-.591*Math.sign(k),z,low-.278,.092,0x5b4536)
   }
  }
  B(0,.101,low-.268,11.16,4.72,.209,0x623f2b)
  const pitch=reach/24
  for(let i=-24;i<24;i++){
   let x=(i+.5)*pitch,r=front(x)
   B(x,.102,low-.096,pitch-.003,4.75,.096,oak[(i+28)%7],6,-41)
   let rear=back
   for(let k=0;k<3;k++){
    if(abs(x)>3.548+.468*k)continue
    let edge=r+.438*k,y=.127-rise*k
    B(x,(rear+edge)/2,low-.013,pitch-.002,edge-rear,y-low+.013,oak[(i+k+28)%7],6,-41)
    B(x,edge-.021,y-.034,pitch+.001,.069,.051,0x9fabae,6)
    B(x,edge-.021,y+.014,pitch+.001,.052,.009,0xb7c9ce,6)
    overheadBar(x-pitch*.5,edge-.045,y+.019,x+pitch*.5,edge-.045,y+.019,.012,0xd8e9ec)
    overheadBar(x-pitch*.5,edge+.002,y-.098,x+pitch*.5,edge+.002,y-.098,.013,0x744422)
    B(x,rear+.026,y+.001,pitch-.028,.011,.005,0x815a36,6)
    rear=edge
   }
  }
  for(let s of [-1,1])for(let k=0;k<3;k++){
   let x=s*(15+2*k)*pitch,edge=front(x)+.438*k,h=.127-rise*k
   B(x,(edge+back)/2,h-.039,.052,edge-back,.049,0x9fabae,6)
   B(x,(edge+back)/2,h+.012,.047,edge-back,.011,0xb7c9ce,6)
  }
  const mitres=new Set(),stains=[0xbd8534,0xc09751,0xb67d3a,0xc59751,0xc89755,0xa67032]
  function barrier(x,z,u,v,y,h,b=.045,span=1.776){
   const l=hypot(u-x,v-z),n=round(l/.124),k=ceil(l/span),w=l/n
   at(x,z,atan2(z-v,u-x),()=>{
    // Close the strip under the waterside pickets. The entrance stays open.
    if(y===low)B(l/2,0,y-.034,l,.066,.113,0x754629,6)
    for(let t of [.173,h-.186])B(l/2,b,y+t-.033,l,.054,.066,0x86522a)
    for(let i=0;i<=k;i++){
     let q=l*i/k,key=dot(q,0).map(t=>round(t*100)).join()
     if(mitres.has(key))continue
     mitres.add(key)
     B(q,0,y,.112,.123,h,0x9b6130,0,-45)
     B(q,0,y,.131,.137,.125,0x87532e)
     B(q,0,y+h-.012,.153,.144,.041,0xd3a566,6)
     B(q,0,y+h+.028,.112,.108,.027,0xbf8f55,6)
     for(let s of [-1,1]){
      B(q,s*.071,y+.039,.043,.012,.103,0x574537,6)
      B(q,s*.078,y+.091,.021,.009,.021,0xa59a87,6)
     }
    }
    for(let i=0;i<n;i++){
     let q=(i+.5)*w
     if(abs(q-l/k*round(q*k/l))<.074)continue
     const c=stains[(i*5+floor(i*i*.636)+k)%6],hi=y+h-.082+.004*(i%3)
     B(q,0,y+.064,w*.787,.044,hi-y-.064,c,0,-45)
     B(q,0,hi,w*.527,.044,.032,c,6)
     for(let t of [.177,h-.168])B(q,-.024*Math.sign(b),y+t,.021,.012,.024,0x574633,6)
    }
   })
  }
  for(let s of [-1,1]){
   barrier(s*.975,back,s*.975,-6.72,.109,.951,.046*s)
   barrier(s*.975,back,s*reach,back,low,1.382,-.045*s)
   barrier(s*reach,back,s*reach,lip,low,.809,-.045*s)
  }
  barrier(-reach,lip,reach,lip,low,.789,.045,1.614)
  function life(x,z,a){
   at(x,z,a,()=>{
    function arc(t,r){return [cos(t)*r,.051,.128+r*sin(t)]}
    for(let j=0;j<20;j++){
     let t=PI*j/10,u=t+PI/10
     overheadBar(...arc(t,.298),...arc(u,.298),.13,j%5===0?0xffe3b1:0xf27d24)
     overheadBar(...arc(t,.411),...arc(u,.411),.025,0xbe8c4c)
     if(j%5===0)overheadBar(...arc(t,.298),...arc(t,.411),.027,0xf3dab0)
    }
    for(let s of [-1,1])overheadBar(.178*s,-.041,.374,.178*s,.137,.423,.036,0x79746c)
   })
  }
  life(-reach-.054,1.653,-PI/2)
  life(4.37,lip+.075,0)
  // The pale seats stand on the second tread. There are four more behind
  // the outer pair on either side, leaving a clear diagonal descent.
  function seat(x,z){
   const y=.127-rise
   B(x,z,y,.225,.231,.044,0x735531)
   B(x,z,y+.037,.286,.193,.491,0xd6c6a6)
   for(let s of [-1,1])B(x,z+s*.1195,y+.037,.198,.046,.491,0xddcca9)
   B(x,z,y+.526,.254,.251,.029,0xefe0b8,6,-46)
  }
  for(let i=-2;i<=2;i++)seat(1.668*i,front(1.668*i)+.212)
  for(let s of [-1,1])for(let z of [-.432,-1.927])seat(3.782*s,z)
 }))
 jwPlace('sunLake',()=>at(1081.9656,744.8873,57.892*jwDegree,jwSunQuay))
}
// The library and both arms of its shore use one centre of curvature.
// The broad steps lead to the lower terrace and a second smaller landing.
function jwLeeDeck(){
 const cp=jwLeePoint,fan=jwLeeFan,phi=-6.113,[x,z]=cp(phi,107.946)
 const low=.069-.149*8,drop=.072-7*.133
 reserve(...dot(0,-97),106,21,-71.824*jwDegree)
 function crescent(a,b,r,y,m,h,p,n,end,col){
  const arc=(s,v,w,d,c)=>ring(0,0,v-d,s,w,d,c,6,n,PI-b*jwDegree,PI-a*jwDegree)
  arc(r-.74625,y,1.4925,.497,0xd5b59c)
  arc(r-1.466,y+.005,.107,.033,0xc0a18a)
  arc(r-.036,y+.005,.075,.037,0xbc9881)
  for(let j=0;j<m;j++){
   const s=r+(j+.5)*p,v=y-j*h
   arc(s,v,p,.754,j%2?0xc8a98e:0xd1b195)
   arc(s+p*.403,v+.006,.033,.029,0x92745e)
  }
  const start=r+m*p,floor=y-m*h
  arc((start+end)*.5,floor,end-start+.019,.628,col)
  arc(end-.119,floor+.014,.266,.72,0xb19986)
  const rows=round((end-start)/.819)
  for(let i=1;i<rows;i++)arc(start+i*(end-start)/rows,floor+.004,.018,.017,0xb89680)
  for(let i=1;i<n;i++){
   let t=a+(b-a)*i/n
   stroke(...cp(t,r-1.411),...cp(t,r),y+.003,.016,.004,0xae8e76,6)
   stroke(...cp(t,start),...cp(t,end),floor+.001,.018,.004,0xaf8e79,6)
   for(let j=0;j<m;j++){
    const [u,v]=cp(t,r+(j+.5)*p)
    B(u,v,y-j*h+.001,.018,p-.018,.006,0x987d68,6,0,-t*jwDegree)
   }
  }
 }
 crescent(5.688,29.325,102.565,.069,8,.149,.39,57,112.647,0xd9b59c)
 crescent(-.343,5.687,107.734,.072,7,.133,.325,19,111.402,0xd1a88f)
 disc(x,z,-1.411,3.04,1.502,0xd5ad90,6,27)
 for(let [h,w,d,c] of [[-.613,.238,.71,0xab8972],[.091,.296,.551,0xae8b74],[.642,.308,.217,0xbd9e86],[.859,.369,.122,0xe3cfb1]]){
  ring(x,z,h,2.949,w,d,c,6,24,PI-(phi+94)*jwDegree,PI-(phi-94)*jwDegree)
 }
 const rail=(a,b,n,y,lights=[])=>jwWaterRail(...a,...b,n,y,i=>lights.includes(i))
 function arcRail(a,b,r,n,y,lights=[],corner){
  const pts=fan(a,b,r,n)
  if(corner)pts[0]=corner
  for(let i=0;i<n;i++)jwWaterRail(...pts[i],...pts[i+1],1,y,k=>lights.includes(i+k),i<n-1)
 }
 arcRail(5.688,29.325,112.398,18,low)
 for(let t of [5.688,29.325])rail(cp(t,112.398),cp(t,105.551),3,low)
 arcRail(20.611,29.971,102.299,7,.071,[0,3,6])
 arcRail(5.61,10.726,102.299,4,.071,[0,4])
 for(let j=0;j<5;j++){
  const [u,v]=cp(22.183+j*1.211,111.52)
  B(u,v,low,.116,.094,1.134,0x263837)
  B(u,v,low+1.061,.158,.158,.151,0xc9b39d)
 }
 arcRail(-.343,5.687,111.07,5,drop,[1])
 rail(cp(-.343,107.568),cp(-.343,111.076),2,drop)
 rail(cp(5.687,102.376),cp(5.687,107.678),2,.071)
 arcRail(phi+1.61,-.343,107.439,4,.076,[1])
 // Turn on one shared stone post. The short globes run up the
 // straight bank, ending beside the blue davit below the clock tower.
 const corner=[-33.218,-102.37],tail=[-53.884,-95.712]
 arcRail(-17.989,phi-1.593,107.404,8,.076,[1,6],corner)
 jwWaterRail(...tail,...corner,9,.076,()=>false,true)
 const dx=tail[0]-corner[0],dz=tail[1]-corner[1]
 at(...corner,atan2(-dz,dx),()=>jwLibraryDavit(hypot(dx,dz)/9))
 jwLeeGarden()
}
function jwLibraryDavit(span){
 const iron=0x293632,blue=0x4c8cb0,edge=0x84b4cd,shade=0x386981
 for(let j=1;j<=9;j+=2){
  const x=j*span
  B(x,0,1.086,.177,.177,.045,iron,6)
  B(x,0,1.124,.073,.073,.289,iron,6)
  B(x,0,1.363,.104,.104,.051,0x414442,6)
  B(x,0,1.406,.152,.152,.029,iron,6)
  for(const [h,w,d] of [[1.426,.126,.276],[1.447,.199,.235],[1.484,.252,.159],[1.514,.286,.099]])
   B(x,0,h,w,w,d,0xfff5d5,4)
  const [u,v]=dot(x,0)
  lamps.push([u,1.563,v,3.168])
 }
 // Low ballast tray on the brick paving. Leave the clear walking lane
 // behind the stand and carry the short arm beyond the line of chains.
 at(7.19*span,-.972,0,()=>{
  B(0,0,0,1.417,.868,.079,0x455153)
  for(const s of [-1,1]){
   B(0,s*.422,.032,1.438,.054,.133,iron,6)
   B(s*.695,0,.033,.048,.815,.139,iron,6)
   for(let i=-1;i<=1;i++){
    B(s*.479,i*.258,.078,.354,.239,.188,i===s?0xad9b7d:0x9d9481,6)
    B(s*.479,i*.258,.265,.341,.223,.013,0xc0b396,6)
   }
  }
  B(0,0,.076,.503,.521,.099,shade,6)
  B(0,0,.174,.262,.258,.271,blue)
  for(const s of [-1,1])for(const t of [-1,1])B(s*.188,t*.195,.169,.054,.054,.063,0x555f5c,6)
  at(0,0,.417,()=>{
   B(0,0,.43,.152,.159,2.411,blue)
   for(const s of [-1,1]){
    B(0,s*.085,.43,.19,.033,2.388,s===1?shade:edge,6)
    overheadBar(s*.266,0,.184,s*.091,0,.541,.044,shade)
    B(s*.114,-.036,.863,.056,.387,.258,shade,6)
   }
   B(0,-.211,.969,.289,.139,.156,0x515861,6)
   B(.195,-.216,.941,.114,.041,.043,iron,6)
   B(.241,-.156,.94,.035,.164,.046,iron,6)
   B(0,0,2.791,.211,.221,.082,shade,6)
   B(0,1.045,2.593,.118,2.394,.151,blue,6)
   for(const y of [2.569,2.741])B(0,1.048,y,.181,2.421,.028,y<2.7?shade:edge,6)
   overheadBar(0,.068,1.478,0,1.203,2.585,.083,blue)
   B(0,.037,1.403,.178,.225,.127,edge,6)
   B(0,1.19,2.528,.171,.226,.052,shade,6)
   // Feed the winch cable over the mast and the outer sheave. The
   // lower block hangs free on the water side, above the coping.
   for(const s of [-1,1])B(s*.061,2.225,2.546,.043,.213,.235,shade,6)
   overheadBar(0,-.206,1.012,0,-.142,2.816,.014,iron)
   overheadBar(0,-.151,2.828,0,2.294,2.814,.014,iron)
   B(0,2.293,1.885,.018,.017,.94,iron,6)
   B(0,2.293,1.727,.097,.104,.166,0x534d43,6)
   B(0,2.293,1.764,.106,.112,.045,0xc49342,6)
   overheadBar(0,2.293,1.748,0,2.293,1.642,.025,iron)
   overheadBar(0,2.293,1.642,.058,2.293,1.621,.025,iron)
   overheadBar(.058,2.293,1.621,.091,2.293,1.674,.025,iron)
  })
 },.056)
}

function jwLeeGarden(){
 const cp=jwLeePoint,fan=jwLeeFan
 // Actual outlines of the raised esplanade and its short bridge approach.
 // The colour pass uses their height to keep the paving off adjacent paths.
 const apron=[...fan(29.998,5.651,102.574,40),...fan(5.292,-17.982,107.744,37),[-40.116,-99.57],[-46.226,-97.891],[-53.962,-96.066],[-54.248,-86.721],[-43.52,-73.361],[-39.461,-62.714],[-37.514,-62.331],[-25.744,-71.551],[-17.704,-77.538],[-6.785,-82.067],[6.556,-81.546],...fan(4.974,35.798,83.037,26),[52.779,-69.427],[55.08,-76.577],[53.116,-80.336]]
 const approach=[[-55.491,-95.911],[-47.902,-92.874],[-43.712,-75.924],[-34.354,-60.814],[-26.227,-42.919],[-31.815,-42.126],[-41.319,-61.584],[-55.812,-82.17]]
 const greens=[
  [...fan(6.817,34.916,84.908,30),[51.363,-74.413],...fan(34.751,7.965,90.685,31),[11.276,-89.661]],
  [...fan(-14.673,-6.182,87.842,11),[-8.754,-90.282],[-20.964,-89.256],[-22.847,-85.223]],
  [[-39.282,-90.275],[-25.617,-88.339],[-24.158,-90.867],[-39.648,-92.579]]
 ]
 current.jwLeeLayers=[]
 function layer(p,h){
  const line=p.map(([x,z])=>dot(x,z))
  current.jwLeeLayers.unshift([line,h])
  face(line.map(([x,z])=>[x,h,z]),[0,1,0],0xffffff,20)
 }
 layer(approach,.042)
 layer(apron,.056)
 for(const p of greens){
  layer(p,.134)
  for(let j=0;j<p.length;j++)stroke(...p[j],...p[(j+1)%p.length],.006,.151,.158,0xc7b49a,6,.027)
 }
 function globe(u,v,y,r){
  B(u,v,y-.62*r,1.29*r,1.13*r,1.338*r,0x3a672f,2)
  B(u,v,y-.41*r,1.75*r,1.49*r,.872*r,0x508839,2)
  B(u,v,y-.22*r,1.35*r,1.74*r,.813*r,0x659746,2)
  B(u,v,y+.49*r,1.11*r,1.07*r,.381*r,0x82ac4e,2)
 }
 for(let row=0;row<2;row++)for(let i=0;i<6;i++){
  let a=-14.867-i*1.674,[u,v]=cp(a,94.516+row*2.651)
  disc(u,v,.008,.677,.207,0xad9680,0,7)
  disc(u,v,.215,.704,.091,0xd7c2a7,6,8)
  disc(u,v,.306,.624,.031,0x72513c,6,7)
  B(u,v,.304,.122,.121,.539,0x56422e)
  globe(u,v,.538,.594)
  globe(u,v,1.038,.421)
 }
 for(let i=0;i<10;i++){
  const [u,v]=cp(-15.075-i*1.027,90.872)
  globe(u,v,.326,.763)
 }
 // Tree pits and timber slats follow the same arc. One bay is left
 // unobstructed at the newly opened east door of the library.
 for(let [a,b] of [[-22.178,-8.987],[-4.25,4.313]]){
  let n=ceil((b-a)*.484)
  for(let i=0;i<=n;i++){
   let t=a+(b-a)*i/n,[u,v]=cp(t,104.654)
   at(u,v,-t*jwDegree,()=>{
    B(0,0,.004,1.674,1.552,.178,0xb19b83)
    B(0,0,.182,1.421,1.334,.037,0x745c42)
    B(0,0,.18,.218,.219,.211,0x74543c)
    for(let j of [-1,1]){
     B(j*.758,0,.148,.091,1.39,.083,0xd4bda0,6)
     B(0,j*.72,.148,1.599,.091,.083,0xd4bda0,6)
    }
    current.jwPlanters.push([...dot(0,0),5.771+.673*sin(i*1.1)+.612*cos(i)])
   })
   let tt=t+(b-a)*.5/n
   if(i===n||abs(tt)<.36)continue
   at(...cp(tt,104.731),-tt*jwDegree,()=>{
    B(0,0,.006,1.476,.751,.467,0xb19680)
    B(0,0,.465,1.573,.721,.033,0x62513f)
    for(let j=-2;j<=2;j++)B(0,j*.131,.491,1.593,.119,.067,j%2?0x805a43:0x8d6246,6)
   })
  }
 }
 for(let i=0;i<3;i++){
  let a=8.131+i*.56,[u,v]=cp(a,99.687+.937*i)
  at(u,v,-a*jwDegree,()=>{
   B(0,0,.019,1.497,1.533,.742,0xa7866e)
   B(0,0,.761,1.587,1.686,.086,0xdac1a4)
   globe(0,0,.92,.876)
  })
 }
 for(let u of [-47.875,-44.833,-31.365,-26.518]){
  const v=u< -39?-91.243:-92.671
  B(u,v,.004,.146,.148,3.01,0x374140)
  for(let [y,w,h] of [[.009,.29,.263],[.208,.198,.412],[2.781,.185,.321],[3.061,.302,.084]])B(u,v,y,w,w,h,0x34413f,6)
  B(u,v,3.143,.241,.243,.343,0xffefbd,4)
  B(u,v,3.2,.372,.374,.229,0xffefbd,4)
  const [x,z]=dot(u,v)
  lamps.push([x,3.312,z,5.112])
 }
}
function jwWaterRail(x,z,u,v,n,h,lit,openEnd=false,links=false,joint=null){
 const t=atan2(z-v,u-x),span=hypot(u-x,v-z)/n,dark=0x293836
 at(x,z,t,()=>{
  // The short end of the pier carries both corner posts. Fit the
  // two returns against its courses, including the wider coping.
  const head=joint==='head',leg=joint==='leg'
  function baseCourse(y,d,r,c,k){
   const inset=leg?d*.5:0
   B((n*span+inset)*.5,0,y,n*span+(head?d:0)-inset,d,r,c,k)
  }
  baseCourse(h-.687,.347,.691,0xa19081,0)
  baseCourse(h-.015,.397,.133,0xc7b9a1,6)
  baseCourse(h+.113,.407,.033,0xe2d4b9,6)
  for(let i=0;i<=(openEnd?n-1:n);i++){
   const a=i*span,base=h+.144
   const turn=leg&&i===0
   if(!turn)for(let [y,w,r,c] of [[.036,.372,.092,0x968673],[.099,.343,.058,0xc9b9a3],[.417,.269,.631,0xc9b098],[.726,.311,.062,0xa8a392],[.788,.377,.087,0xcdbaa8],[.851,.329,.042,0xd4c6ac]])B(a,0,base+y-r*.5,w,w,r,c,6)
   for(let s of [-1,1]){
    // Keep an eyelet only where a chain actually lands on this corner.
    if(!turn)B(a,s*.138,base+.481,.089,.021,.134,0x886650,6)
    if(turn&&s<0||head&&(i===0&&s<0||i===n&&s>0))continue
    for(let q of [.402,.568]){
     B(a+s*.167,0,base+q-.035,.113,.091,.077,dark)
     if(links)B(a+s*.221,0,base+q-.024,.021,.055,.063,0x1f2a2b,6)
    }
   }
   if(lit(i)){
    B(a,0,base+.856,.093,.095,1.678,dark)
    for(let [b,r,k] of [[.905,.191,.074],[1.021,.144,.212],[1.145,.17,.047],[2.45,.164,.153],[2.542,.237,.073],[2.582,.288,.035]])B(a,0,base+b-k*.5,r,r,k,dark,6)
    B(a,0,base+2.55,.216,.212,.334,0xfff5c3,4)
    B(a,0,base+2.615,.336,.342,.209,0xfff5c3,4)
    const [p,q]=dot(a,0)
    lamps.push([p,base+2.711,q,4.975])
   }
   if(i===n)continue
   for(let h0 of [.586,.419]){
    if(links){
     // The paired iron chains on the long promenade have 31 links between
     // each pair of mortises. Incline each one to the tangent of the sag.
     const pitch=(span-.362)/31
     for(let j=0;j<31;j++){
      const f=(j+.5)/31,theta=atan2(.772*(2*f-1),span-.362)
      const y=base+h0-.193*(1-(2*f-1)**2),flat=j%2===0
      const d=flat?.047:.011,r=flat?.011:.047
      B(a+.181+(j+.5)*pitch,0,y-r*.5,pitch*1.537/cos(theta),d,r,flat?0x1d2828:0x202b2b,78,theta)
     }
     continue
    }
    const point=k=>[a+.174+(span-.348)*k,0,base+h0-.193*(1-(2*k-1)**2)]
    for(let k=0;k<8;k++)overheadBar(...point(k/8),...point((k+1)/8),.037,dark)
   }
  }
 })
}
function jwLifeRing(x,z,y,t=0){
 at(x,z,t,()=>{
  const p=a=>[.317*cos(a),0,y+.317*sin(a)]
  for(let k=0;k<20;k++)overheadBar(...p(k*PI/10),...p((k+1)*PI/10),.111,k%5===2?0xf9e4c7:0xe76227)
  for(let s of [-1,1])overheadBar(s*.221,-.035,y+.188,s*.218,-.331,y+.491,.037,0x8c7252)
 })
}
function jwSunQuay(){
 const lo=-81.291,hi=-8.458,h=-.827,span=hi-lo,mid=(hi+lo)/2
 const ash=0xb3a994,tray=0xc7bcab,lip=0xded2ba,mortar=0x8b8070
 const oak=[0x71645a,0x78695d,0x6c6056,0x776858,0x6e6155,0x706255,0x766659]
 reserve(...dot(15.43,-44.1),7.62,82.31,57.892*jwDegree)
 function ledge(a,b,c,d,y,stone=tray){
  if(d-c<.005)return
  B((a+b)/2,(c+d)/2,y-.833,b-a,d-c,.833,stone,6,-44)
  B(b-.024,(c+d)/2,y-.031,.054,d-c,.042,lip,6)
  overheadBar(b+.003,c,y-.045,b+.003,d,y-.045,.014,0x867966)
  for(let v=c+.891;v<d;v+=.891)B((a+b)*.5,v,y+.001,b-a,.019,.007,mortar,6)
 }
 function timber(a,b,y){
  let count=round((b-a)/.228),pitch=(b-a)/count
  for(let j=0;j<count;j++){
   const z=a+(j+.5)*pitch
   B(17.493,z,y-.186,2.158,pitch-.004,.196,oak[(j*3+count)%7],6,-42)
   if(j%4===1)B(17.493,z+.041,y+.011,2.123,.01,.005,0x66584e,6)
  }
  // Recess this backing under the individual oak courses. At the
  // lowest landing the lake is less than ten centimetres below them.
  B(17.493,(a+b)/2,y-.146,2.128,b-a,.126,0x4f3e32,6)
  for(let v of [a,b])B(17.493,v,y+.01,2.135,.077,.018,0xbbab91,6)
 }
 B(15.137,mid,h-.727,.753,span+.024,.727,0xbfb7a6,6,-44)
 let last=lo
 for(let [a,b] of jwBays){
  ledge(15.51,16.424,last,a,h,ash)
  timber(last,a,h)
  for(let i=0;i<3;i++){
   const shift=i*.303,x=15.51+shift,y=h-i*.138
   ledge(x,x+.303,a+shift,b-shift,y,i===1?ash:tray)
   for(let s of [-1,1]){
    const z=(s<0?a:b)-s*(shift+.1515),width=18.576-x-.303,u=x+.303+width*.5
    B(u,z,y-.576,width,.304,.576,tray,6,-44)
    B(u,z-.121*s,y-.032,width,.077,.041,lip,6)
    for(let j=0;j<4;j++)B(18.372-j*.736,z,y+.001,.013,.296,.007,mortar,6)
   }
  }
  timber(a+.909,b-.909,h-.414)
  last=b
 }
 ledge(15.51,16.424,last,hi,h,ash)
 timber(last,hi,h)
 for(let i=0;i<151;i++)B(15.182,lo+i*span/151,h+.003,.657,.016,.007,0x948b77,6)
 for(let i=0;i<67;i++){
  const v=lo+i*span/67
  overheadBar(18.492,v,h+.144,18.882,v,h+.144,.014,0x837563)
  B(18.853,v,h-.367,.015,.019,.456,0x817669,6)
  B(15.388,v,h+.002,.103,.017,.008,0x877867,6)
 }
 B(15.533,-4.868,-1.419,6.937,2.452,1.497,0xada593,6)
 B(15.89,-3.704,-.124,6.246,.389,.61,ash)
 B(15.89,-3.704,.453,6.249,.408,.071,lip,6)
 B(18.78,-4.925,-.166,.304,2.665,.633,ash)
 B(18.78,-4.925,.45,.339,2.665,.082,lip,6)
 B(15.815,-84.047,-.091,7.444,.921,.168,ash,6)
 for(let s of [-1,1])for(let i=0;i<6;i++){
  let v=(s<0?-83.703:-6.046)-s*(i+.5)*.402,y=.079-.151*i
  B(15.612,v,y-.951,6.244,.404,.951,tray,6,-44)
  B(15.617,v-.198*s,y-.042,6.238,.061,.046,0x989186,6)
  B(15.617,v-.138*s,y+.002,6.19,.032,.008,0x766b5d,6)
  B(18.798,v,y-.761,.258,.417,.911,ash)
  B(18.798,v,y+.156,.263,.419,.063,lip,6)
  for(let k=0;k<7;k++)B(13.106+k*.859,v,y+.003,.017,.398,.008,0x8b8779,6)
 }
 const intervals=jwSunEdges
 for(let v of jwSunSteps){
  B(12.59,v,-.085,.906,3.49,.167,ash,6)
  for(let j=0;j<6;j++){
   const u=13.033+(j+.5)*.305,y=.079-.151*j
   B(u,v,y-.879,.309,3.503,.879,j%2===1?tray:0xcfc5b0,6,-44)
   B(u+.145,v,y-.035,.046,3.455,.049,0x847d70,6)
   B(u+.108,v,y+.002,.026,3.407,.011,0x746c61,6)
   for(let k=-1;k<=1;k++)B(u,v+k*.943,y+.004,.299,.015,.009,0x8b8779,6)
   for(let s of [-1,1])B(u,v+s*1.686,y,.29,.121,.041,ash,6)
  }
  B(17.474,v,h+.009,2.146,.219,.019,0xbaab93,6)
 }
 for(let i=0;i<intervals.length;i+=2){
  const a=intervals[i],b=intervals[i+1]
  if(b-a<.06)continue
  for(let k=0;k<7;k++){
   const x=13.042+(k+.5)*1.789/7
   // Staggered tufts follow the slope drawn by jwQuayLawns.
   // Leave the full width of every paved descent free.
   for(let t=a+.371+.118*k;t<b-.227;t+=1.471){
    let v=t+.165*sin(13.437*t),u=x+.071*cos(v*27),y=jwSunGrassGrade(u,v),r=.033+.021*sin(5*v)
    if(y>.149)continue
    B(u,v,y-.012,.076,.065,r+.018,0x627c36,77,.81,v)
    B(u+.021,v+.052,y-.012,.035,.037,r*1.37+.014,0x819d47,77,.94,v+.71)
   }
  }
  for(let t of [a,b]){
   overheadBar(12.073,t,.126,13.035,t,.159,.098,0xc3bca7)
   overheadBar(13.035,t,.157,14.87,t,h+.314,.104,0xafa795)
  }
  B(12.13,(a+b)/2,-.031,.166,b-a,.172,tray,6)
  B(14.879,(a+b)/2,h-.693,.191,b-a,.951,ash,6)
  B(14.891,(a+b)/2,h+.233,.244,b-a,.082,lip,6)
  for(let z=a+.927;z<b;z+=.923)B(14.887,z,h+.313,.257,.015,.009,mortar,6)
 }
 jwWaterRail(18.679,lo-.021,18.679,hi+.021,30,h,i=>i%5===1,false,true)
 for(let [v,drop] of [[-14.521,0],[-70.958,.052]])jwLifeRing(18.338,v,h+.312+drop,-PI/2)
 jwJetty()
}
function jwJetty(){
 const face=18.855,end=30.934,d=(end-face)/4,x=(end+face)*.5
 reserve(...dot(23.1,-90.083),24.78,22.76,57.892*jwDegree)
 for(let j=0;j<15;j++){
  let v=-89.32+.351*(j+.5),h=.074-.149*j
  B(x,v,h-.783,end-face,.354,.783,j>=10?0x857862:0xbbae94,6)
  B(x,v+.171,h-.062,end-face,.042,.035,0x756953,6)
  for(let i=1;i<13;i++)B(face+(end-face)*i/13,v,h+.003,.018,.346,.009,0x8c806e,6)
 }
 for(let j=0;j<4;j++){
  const u=face+d*(j+.5),v=-86.904
  disc(u,v,-1.61,1.117,1.297,0x977f68,6,12)
  ring(u,v,-.381,1.068,.136,.139,0xc0a989,6,20)
  disc(u,v,-.32,1.018,.077,0x67503e,6,12)
  B(u,v,-.261,.215,.216,.379,0x734e35)
  current.jwPlanters.push([...dot(u,v),3.713+.24*cos(j*2.147)])
  for(let k=0;k<2;k++){
   const a=u+.039*cos(k+3*j),b=-90.974-3.476*k
   B(a,b,.012,1.321,1.347,.111,0x796954)
   for(let t of [-1,1]){
    B(a+t*.684,b,.051,.123,1.462,.157,0xafa18b)
    B(a,b+t*.679,.051,1.465,.115,.152,0xafa18b)
   }
   current.jwPlanters.push([...dot(a,b),4.783+.389*sin(j*2.171+k)])
  }
 }
 B(33.234,-88.271,-1.357,4.597,19.196,1.435,0xd1a68b,6)
 for(let i=0;i<4;i++)B(33.238,-80.538-i*3.024,-1.51,3.602,1.433,1.403,0x806e5c)
 jwWaterRail(31.13,-78.919,35.267,-78.919,2,.083,()=>false,false,false,'head')
 jwWaterRail(35.267,-78.919,35.267,-97.691,8,.083,i=>i===1||i===5,false,false,'leg')
 jwWaterRail(31.13,-78.919,31.13,-89.282,5,.083,i=>i===4,false,false,'leg')
 jwLifeRing(32.625,-78.46,.162)
 for(let i=0;i<5;i++){
  const v=-119.839-5.614*i,u=13.992
  B(u,v,.031,2.111,2.796,.102,0x78904d,10)
  for(let s of [-1,1]){
   B(u+1.076*s,v,.059,.157,2.979,.121,0xb2a590)
   B(u,v+1.415*s,.059,2.243,.146,.121,0xb2a590)
  }
  current.jwPlanters.push([...dot(u,v),5.661+sin(i*.953)])
 }
}
// The surface spans just 59.9 m of a much larger ground map. Rebuilding
// the joints in metres keeps 6 cm details visible when walking, without
// thousands of overlapping slivers or another texture for the square.
function jwPlazaShader(){return `
// The main pitch carries two transverse small pitches. Distance-filtered
// paint also preserves the ten sprint lanes outside the eight-lane oval.
float jwCircleStroke(vec2 delta,vec2 px,float r,float w){
 float t=length(delta);
 return sportStroke(t-r,w,dot(abs(delta),px)/max(.002,t));
}
// Paint sprint numbers in the same antialiased pass as their lines.
// Glyphs face a runner on the northern starting apron.
float jwSprintStencil(int lane,vec2 pos,vec2 pixel){
 int id=lane;
 vec2 p=pos,px=pixel;
 float stencil=0.;
 if(lane==10){
  bool one=p.x<-.036;
  p.x=(p.x+(one?.187:-.107))/.668;
  px.x/=.668;
  id=one?1:0;
 }
 if(id==1){
  float stem=sportStroke(p.x,.051,px.x)*sportStroke(p.y,.342,px.y);
  float foot=sportStroke(p.x,.173,px.x)*sportStroke(p.y+.301,.046,px.y);
  float flag=sportStroke(p.x+.087,.076,px.x)*sportStroke(p.y-.215,.052,px.y);
  stencil=max(stem,max(flag,foot));
 }else{
  // Seven segment masks, clockwise from the top with the centre last.
  int code=id==0?63:id==2?91:id==3?79:id==4?102:id==5?109:
           id==6?125:id==7?7:id==8?127:111;
  int h=p.y>.153?0:p.y<-.153?3:6;
  int v=p.y>0.?(p.x>0.?1:5):(p.x>0.?2:4);
  vec2 q=abs(p);
  float across=sportStroke(p.x,.222,px.x)*sportStroke(h==6?q.y:q.y-.301,.046,px.y);
  float side=sportStroke(q.x-.171,.051,px.x)*sportStroke(q.y-.151,.19,px.y);
  stencil=max((code&(1<<h))==0?0.:across,(code&(1<<v))==0?0.:side);
 }
 return stencil;
}
void jwPitchSurface(inout vec3 base,vec2 dx,vec2 dy){
 const mat2 turn=mat2(.96867858,-.24831796,.24831796,.96867858);
 vec2 p=turn*(wp.xz-vec2(632.228,825.462));
 vec2 q=abs(p);
 if(any(greaterThan(q,vec2(36.15,65.2))))return;
 vec2 px=abs(turn*dx)+abs(turn*dy);
 float spread=max(px.x,px.y);
 if(spread>.92)return;
 px*=1.-.227*smoothstep(.047,.282,spread);
 float ink=0.;
 vec3 chalk=vec3(.979,.953,.842),col=vec3(.693,.286,.238);
 vec2 curve=vec2(p.x,p.y-clamp(p.y,-31.226,31.226));
 float r=length(curve);
 if(r<25.331&&q.y<40.182){
  float strip=mod(floor((p.y+2.055)/4.11),2.);
  col=mix(vec3(.172,.425,.255),vec3(.195,.474,.281),strip);
  if(r>25.127||q.y>39.06)col=vec3(.143,.383,.232);
  vec2 frame=vec2(23.356,38.233);
  ink=sportBox(q,frame,.057,px);
  if(all(lessThan(q,frame+vec2(.095)))){
   ink=max(ink,sportStroke(q.y,.048,px.y));
   ink=max(ink,jwCircleStroke(q,px,6.991,.056));
   ink=max(ink,sportStroke(length(q),.143,spread));
   vec2 atEnd=vec2(q.x,abs(38.233-q.y));
   ink=max(ink,sportBox(atEnd,vec2(13.5335,11.486),.053,px));
   ink=max(ink,sportBox(atEnd,vec2(6.3665,3.91),.053,px));
   vec2 mark=atEnd-vec2(0.,7.989);
   ink=max(ink,sportStroke(length(mark),.119,spread));
   ink=max(ink,jwCircleStroke(mark,px,6.476,.045)*step(11.465,atEnd.y));
   ink=max(ink,jwCircleStroke(frame-q,px,.766,.047));
   vec2 small=vec2(abs(q.y-19.1165),q.x);
   float transverse=max(sportStroke(small.y,.036,px.x),jwCircleStroke(small,px.yx,5.9,.037));
   vec2 corner=vec2(small.x,abs(23.356-small.y));
   transverse=max(transverse,sportBox(corner,vec2(8.0765,7.318),.036,px.yx));
   vec2 foul=small-vec2(0.,18.669);
   transverse=max(transverse,sportStroke(length(foul),.095,spread));
   transverse=max(transverse,jwCircleStroke(foul,px.yx,3.994,.035)*step(7.305,corner.y));
   ink=max(ink,transverse*.852);
  }
 }else{
  bool straight=p.x< -25.331&&p.x> -35.951&&q.y<49.182;
  if(!straight&&r>33.762)return;
  // Keep the surveyed width of the track and scale the paint with it:
  // .946 drawing units per 1.22 m lane, about .039 per 50 mm stripe.
  const float laneWidth=.946,paint=.020;
  const float inner=25.681,tangent=31.226;
  float label=p.y+47.28;
  float sx=q.x-inner;
  bool pen=straight&&sx>-.01&&sx<9.47&&abs(label)<=.769;
  if(!pen&&r>=25.577&&r<=33.389){
   float lane=(r-inner)/laneWidth;
   float radial=max(.001,dot(abs(curve),px)/r);
   float line=clamp(floor(lane+.5),0.,8.);
   ink=max(ink,sportStroke(r-inner-laneWidth*line,line==8.?.024:paint,radial));
   if(q.y>tangent&&lane>=0.&&lane<8.){
    // Measure each stagger on its own arc. The marks stay radial
    // at the bends instead of lengthening down the outer lanes.
    float i=floor(lane),edge=inner+laneWidth*i;
    float angular=atan(abs(curve.y),curve.x*sign(p.y));
    float lead=2.88+6.2831853*(i*laneWidth-(i>0.?.078:0.));
    float dist=(angular-lead/(edge+(i>0.?.155:.233)))*r;
    float tangentPx=dot(abs(curve.yx),px)/r;
    ink=max(ink,sportStroke(dist,.024,tangentPx));
   }
  }
  if(straight){
   float stripe=clamp(floor(sx/laneWidth+.5),0.,10.);
   if(q.y>=tangent||stripe>8.)ink=max(ink,sportStroke(sx-stripe*laneWidth,paint,px.x)*step(q.y,48.049));
   if(sx>=0.&&sx<9.46){
    float line=min(abs(q.y-48.049),min(abs(q.y-46.511),abs(q.y-32.481)));
    ink=max(ink,sportStroke(line,.026,px.y));
    if(pen){
     int id=clamp(int(sx/laneWidth)+1,1,10);
     float x=sx-(float(id)-.5)*laneWidth;
     ink=max(ink,jwSprintStencil(id,vec2(x,label),px)*(1.-smoothstep(.14,.441,spread)));
    }
   }
   if(q.x<25.673&&q.y<=44.03)ink=max(ink,sportStroke(abs(fract(q.y*.5+.5)-.5)*2.,.024,px.y));
  }
  if(p.y>40.4&&p.y<42.84){
   vec2 pit=abs(p-vec2(-2.754,41.6155));
   ink=max(ink,sportBox(pit,vec2(16.135,1.039),.04,px));
   if(pit.x<16.135&&pit.y<1.039){
    ink=max(ink,sportStroke(pit.y,.035,px.y));
    float d=min(abs(p.x-3.4),min(abs(p.x-5.587),abs(p.x-10.341)));
    ink=max(ink,sportStroke(d,.053,px.x));
   }
  }
 }
 float grain=hash(floor(p*16.5))-.5;
 col*=1.+grain*.085*(1.-smoothstep(.031,.195,spread));
 ink=min(1.,ink*(1.+.607*smoothstep(.062,.241,spread)));
 base=mix(mix(col,chalk,ink),base,smoothstep(.574,.916,spread));
}
// Running bond, paired granite stripes and the three lawn beds behind Lee.
void jwLeeStone(inout vec3 base,vec2 p,vec2 px){
 if(wp.y>.12){
  base=vec3(.537,.713,.341)*(.957+.086*hash(floor(p*3.9)));
  return;
 }
 bool side=wp.y<.047;
 vec2 t=mat2(.311937,-.9501028,.9501028,.311937)*p-vec2(0.,side?37.:90.);
 float x=abs(t.x);
 float w=clamp(max(px.x,px.y),.001,2.);
 float aa=clamp(w*.52,.001,.246);
 float cut=min(abs(x-3.6288)-.342,abs(x-16.128)-.441);
 if(x>3.79)cut=min(cut,min(abs(mod(t.y-6.491,8.064)-4.032)-.397,abs(mod(x+1.454,5.645)-2.822)-.303));
 float strip=side?1.:1.-smoothstep(-aa,aa,cut);
 vec2 size=vec2(.8064,.4032);
 vec2 tile=t/size;
 if(strip<.5)tile.x+=.5*mod(floor(tile.y),2.);
 vec2 edge=abs(fract(tile+.5)-.5)*size;
 float seam=min(edge.x,edge.y);
 float line=(1.-smoothstep(.005,.011+aa,seam))*(1.-smoothstep(.014,.169,w));
 vec3 rose=vec3(.807,.632,.549),grey=vec3(.777,.746,.679);
 float variation=.094*(hash(floor(tile))-.5)*(1.-smoothstep(.134,.51,w));
 float grain=.056*(hash(floor(t*12.742))-.5)*(1.-smoothstep(.021,.146,w));
 base=mix(rose,grey,strip)*(1.+grain+variation-.29*line);
}
// The darker side walks and 9.0105 m square motifs follow the avenue.
void jwAvenueStone(inout vec3 base,vec2 px){
 vec2 p=mat2(.531517,.847048,-.847048,.531517)*(wp.xz-vec2(1081.9656,744.8873));
 p.y+=.012;
 float x=abs(p.x),y=abs(mod(p.y+24.891+4.50525,9.0105)-4.50525);
 float w=clamp(max(px.x,px.y),.001,2.);
 float aa=clamp(w*.52,.001,.194);
 float band=abs(max(x*.953,y)-1.468);
 float grey=max(1.-smoothstep(.12-aa,.196+aa,band),smoothstep(4.566,4.759,x));
 bool gate=wp.y>.076;
 vec2 crest=abs(p-vec2(0.,24.705));
 if(gate){
  float main=1.-smoothstep(3.79-aa,3.79+aa,x);
  grey=1.-smoothstep(.34-aa,.34+aa,abs(x-3.629));
  grey=max(grey,1.-smoothstep(.441-aa,.441+aa,abs(x-16.128)));
  grey=max(grey,(1.-main)*(1.-smoothstep(.397-aa,.397+aa,abs(mod(p.y-6.491,8.064)-4.032))));
  grey=max(grey,(1.-main)*(1.-smoothstep(.303-aa,.303+aa,abs(mod(x+1.454,5.645)-2.822))));
  if(p.y<20.514){
   float span=abs(mod(p.y+3.811,6.611)-3.305);
   if(span<1.677)grey=max(grey,1.-smoothstep(.242-aa,.275+aa,abs(x-1.737)));
   if(abs(span-1.263)<.246&&x<1.909)grey=.97;
   if(p.y<6.72)grey=0.;
  }
 }
 vec2 size=x>5.51&&!gate?vec2(.755,.376):vec2(.8064,.4032);
 vec2 tile=p/size;
 if(grey<.51)tile.x+=.5*mod(floor(tile.y),2.);
 vec2 delta=abs(fract(tile+.5)-.5)*size;
 float seam=min(delta.x,delta.y);
 float line=(1.-smoothstep(.005,.011+aa,seam))*(1.-smoothstep(.014,.169,w));
 vec3 shade=mix(vec3(.764,.745,.684),vec3(.592,.567,.518),smoothstep(4.614,5.291,x));
 float variance=.11*(hash(floor(tile))-.5)*(1.-smoothstep(.134,.51,w));
 float grain=.063*(hash(floor(p*12.5))-.5)*(1.-smoothstep(.021,.146,w));
 if(gate)shade=vec3(.713,.703,.675);
 base=mix(vec3(.816,.624,.537),shade,grey)*(1.+grain+variance-.336*line);
 // Curbs catch most of the little fans. Fragments are anchored to paving
 // metres and subpixel ones fade into the amber cast of the leaf litter.
 if(!gate&&quarter>1.5&&quarter<2.5&&w<.164){
  float gap=min(abs(x-4.886),abs(x-9.59));
  vec2 cell=p*vec2(5.74,5.936);
  vec2 block=floor(cell);
  float r=hash(block),swirl=hash(floor(cell*vec2(.217,.081)));
  float density=.017+.65*exp(-3.34*gap)+.125*(1.-smoothstep(.3,2.04,gap));
  if(r<density*(.3+swirl*1.34)){
   float phase=hash(block.yx*.255+7.64),a=phase*6.2832;
   vec2 local=fract(cell)-.5+(vec2(hash(block.yx),phase)-.5)*.229;
   vec2 uv=mat2(cos(a),sin(a),-sin(a),cos(a))*local;
   vec2 chip=floor(uv*12.+.5);
   bool fan=chip.y<2.1&&chip.y>=-1.5&&abs(chip.x)<=chip.y+2.2&&length(chip)<3.5&&!(chip.y>=2.&&abs(chip.x)<.99);
   bool stem=chip.y<0.&&chip.y>=-3.&&abs(chip.x)<.75;
   if(fan||stem){
    vec3 leaf=mix(vec3(.686,.343,.087),vec3(1.,.782,.142),.014+phase*.86);
    base=mix(base,leaf*(1.+chip.y*.046),.97*(1.-smoothstep(.031,.136,w)));
   }
  }
 }
 if(gate&&crest.x<3.508&&crest.y<3.091){
  float margin=max(crest.x-2.968,crest.y-2.505);
  if(margin>0.)base=vec3(.784,.77,.743)*(1.+grain+variance-.3*line);
  else{
   vec2 stone=(p-vec2(0.,24.705))/vec2(5.935,5.009)+.5;
   base=texture2D(tMainStone,stone).rgb*(.954+grain+variance*.7);
  }
 }
}
void jwPlazaStone(inout vec3 base){
 vec2 p=wp.xz-vec2(918.,642.);
 vec2 dx=dFdx(p),dy=dFdy(p),px=abs(dx)+abs(dy);
 if(abs(id.y-.25)>.01){
  if(abs(wp.y-.074)<.001||(abs(wp.y-.078)<.001&&p.x>131.&&p.y>63.)){jwAvenueStone(base,px);return;}
  if(wp.y>.035&&wp.y<.14&&p.x>23.&&p.x<114.&&p.y> -89.&&p.y<41.){jwLeeStone(base,p,px);return;}
 }
 if(wp.x>577.&&wp.x<685.&&wp.z>748.&&wp.z<902.)jwPitchSurface(base,dx,dy);
 float width=max(.002,max(px.x,px.y));
 if(any(greaterThan(abs(p),vec2(30.)))||width>.83)return;
 float r=length(p);
 if(r>29.95||r<2.48)return;
 vec2 q=mat2(.531517,.847048,-.847048,.531517)*p;
 float a=atan(q.x,-q.y)*.159154943+.5;
 float n=18.*(3.+step(11.,r)+step(13.39,r)+step(15.79,r)+step(18.19,r)+step(20.59,r));
 vec2 tile=vec2((r-10.996)/.59925,(a+.027777778)*n);
 vec2 scale=vec2(.59925,6.283185*r/n);
 float spoke=abs(fract(a*18.)-.5)*r*.34906585;
 float band=abs(fract(.5+(r-10.996)/2.397)-.5)*2.397;
 float aa=clamp(width*.46,.002,.114);
 float line=1.-smoothstep(.098-aa,.098+aa,min(spoke,band));
 if(r<8.14){
  tile=vec2((r-2.852)/.503,(a+.027777778)*48.);
  scale=vec2(.503,6.283185*r/48.);
  line=0.;
 }else if(r>23.49){
  scale=vec2(.721,.513);
  tile=q/scale;
  line=1.;
 }
 vec2 edge=abs(fract(tile+.5)-.5)*scale;
 float seam=min(edge.x,edge.y);
 if(r>8.14&&r<23.49&&line>.5)seam=min(abs(.098-min(spoke,band)),spoke<.098?edge.x:edge.y);
 float groove=(1.-smoothstep(.006,.012+aa,seam))*(1.-smoothstep(.014,.167,width));
 float grain=hash(floor(tile));
 float speck=hash(floor(p*7.34));
 vec3 stone=mix(vec3(.746,.579,.491),vec3(.727,.584,.522),smoothstep(21.4,23.65,r));
 vec3 cut=mix(vec3(.898,.861,.775),vec3(.786,.748,.69),smoothstep(22.4,24.15,r));
 vec3 c=mix(stone,cut,line);
 // Neighbouring granite courses vary in warmth and wear. Keep the
 // sand-coloured dividers independent of the rose-coloured setts.
 c+=vec3(.065,.019,-.012)*(grain-.5)*(1.-line);
 c*=1.+.142*(grain-.5)+.060*(speck-.5)*(1.-smoothstep(.041,.18,width))-.319*groove;
 if(r<5.98)c*=.724+.232*smoothstep(.0,.63,min(r-2.52,5.99-r));
 if(r>8.65&&r<9.3)c*=.831+.169*smoothstep(8.65,9.3,r);
 // Retain the cast shadows of the planter trees at the outside edge.
 float contact=mix(1.,clamp(base.g/.774,.63,1.11),smoothstep(20.2,22.3,r));
 if(r>12.8&&r<16.){
  vec2 m=vec2(dot(p,vec2(.531517,-.847048)),dot(p,vec2(.847048,.531517))-14.4);
  contact*=.64+.36*smoothstep(.0,.38,length(max(abs(m)-vec2(2.74,.30),vec2(0.))));
 }
 base=mix(c*contact,base,max(smoothstep(.228,.83,width),smoothstep(29.025,29.95,r)));
}
`}

function jwPlaza(){
 const atCenter=f=>at(918,642,57.892*jwDegree,f)
 const ann=(r,w,c)=>track(oval(918,642,r,r,132),w,c)
 const rose=['#d19d87','#cf9c89','#cf9b82','#d09e87','#d49e87','#cc9986']
 fill(oval(918,642,30,30,120),'#d5cab6')
 ann(29.69,.54,'#afa497');ann(28.21,.39,'#e9dcc4')
 fill(oval(918,642,23.49,23.49,120),'#ce9e8b')
 for(let j=0;j<6;j++){
  const r=9.797+j*2.397
  for(let k=0;k<18;k++){
   let t=k*PI/9+57.892*jwDegree
   track(oval(918,642,r,r,10,t-PI/18,t+PI/18),2.4,rose[(j*7+k)%6])
  }
 }
 for(let i=0;i<18;i++){
  const t=PI*(i+.5)/9+57.892*jwDegree
  track([[918+8.69*sin(t),642+8.69*cos(t)],[918+23.49*sin(t),642+23.49*cos(t)]],.296,'#e2d5c3')
 }
 for(let i=0;i<6;i++)ann(10.996+2.397*i,.314,'#e7d7c1')
 ann(23.69,.58,'#dec7ad');ann(8.765,.461,'#b18c79')
 jwPlace('plaza',()=>atCenter(()=>{
  // Dark inner drum, granite treads and four interruptions in the coping.
  ring(0,0,-.407,6.229,.568,.026,0xc3b59e,6,64)
  for(let k=0;k<4;k++){
   const r=8.427-k*.548,h=.088-.11925*k
   ring(0,0,h-.158,r,.556,.155,k%2?0xbeb7ab:0xcbc2b2,6,64)
   ring(0,0,h-.058,r-.267,.052,.04,0x817568,6,64)
   ring(0,0,h-.019,r-.228,.079,.024,0xd8d0bd,6,64)
   // Continue the basin's 48 radial joints up the exposed granite treads.
   for(let i=0;i<48;i++){
    const angle=10+i*7.5,t=angle*jwDegree
    if(!k&&Math.abs((angle+45)%90-45)<=36)continue
    B(r*sin(t),r*cos(t),h-.005,.016,.538,.014,0x948a7c,6,0,t)
   }
  }
  for(let k=0;k<4;k++){
   const a=(k*90-36)*jwDegree,b=(k*90+36)*jwDegree
   ring(0,0,.08,8.439,.535,.027,0x786f64,6,18,a,b)
   // Two arc chords per capstone. The joints wrap the outer face as well
   // as the top, with a narrow shadow line under the split stone edge.
   for(let i=0;i<9;i++){
    const t=a+(b-a)*i/9,u=a+(b-a)*(i+1)/9
    const stone=[0xbcb4a8,0xc5bcae,0xb7b0a4,0xc2b9a9][(i+3*k)%4]
    // Shared radial edges keep neighbouring, differently coloured tops apart.
    const p=(r,t,y)=>{const [x,z]=dot(r*sin(t),r*cos(t));return [x,y,z]}
    const cap=[0xd0c9b9,0xccc5b8,0xd6cdbe][(i+k)%3]
    for(const s of [-1,1]){
     const q=s<0?t:u,w=q+A
     const ends=[p(8.162,q,.104),p(8.162,q,.255),p(8.716,q,.255),p(8.716,q,.104)]
     if(s<0)ends.reverse()
     face(ends,[s*cos(w),0,-s*sin(w)],stone,6)
    }
    for(let j=0;j<2;j++){
     const a=t+(u-t)*j/2,b=t+(u-t)*(j+1)/2,m=(a+b)*.5+A
     face([p(8.162,a,.255),p(8.716,a,.255),p(8.716,b,.255),p(8.162,b,.255)],[0,1,0],cap,6)
     for(let s of [-1,1]){
      const r=s>0?8.716:8.162,l=s>0?a:b,h=s>0?b:a
      const n=[s*sin(m),0,s*cos(m)]
      face([p(r,l,.104),p(r,h,.104),p(r,h,.236),p(r,l,.236)],n,stone,6)
      face([p(r,l,.236),p(r,h,.236),p(r,h,.255),p(r,l,.255)],n,cap,6)
     }
    }
    if(i)B(8.439*sin(t),8.439*cos(t),.099,.019,.582,.16,0x7a7269,6,0,t)
   }
  }
  ring(0,0,-.397,2.632,.355,.042,0x423f3d,6,48)
  disc(0,0,-.359,2.377,.652,0x39363c,6,36)
  ring(0,0,-.359,2.42,.146,.667,0x39393f,6,48)
  ring(0,0,-.297,2.491,.081,.034,0x5f5959,6,48)
  for(let i=0;i<24;i++){
   const t=i*PI/12
   B(2.497*sin(t),2.497*cos(t),-.358,.014,.022,.649,0x67666a,6,0,t)
   B(2.377*sin(t),2.377*cos(t),.349,.014,.217,.007,0x716f70,6,0,t)
  }
  ring(0,0,.289,2.377,.262,.063,0x484648,6,48)
  ring(0,0,.335,2.478,.032,.024,0x968d77,6,48)
  disc(0,0,.281,2.262,.041,0x458d95,7,32)
  for(let j=0;j<48;j++){
   const a=j*PI/24,x=1.811*sin(a),z=1.811*cos(a)
   B(x,z,.322,.078,.077,.035,0xb59456,6)
   B(x,z,.35,.043,.041,.084,0xe9ca8d,6)
   B(x,z,.429,.031,.032,.015,0x352e2e,6)
   B(x,z,.434,.062,.064,.181+.114*(1+cos(3*a)),0xb7f1ed,24,j/48)
  }
  for(let j=0;j<8;j++){
   const x=.881*sin(j*PI/4),z=.881*cos(j*PI/4)
   B(x,z,.32,.091,.087,.066,0xa0855e,6)
   B(x,z,.378,.081,.084,.647,0x96dfed,24,j/8)
  }
  B(0,0,.323,.186,.182,.057,0xa28864,6)
  B(0,0,.371,.143,.147,1.086,0xc2f9fb,24,.09)
  const station=(t,r,fn)=>at(r*sin(t*jwDegree),-r*cos(t*jwDegree),-t*jwDegree,fn,jwPlazaGrade(r))
  // Four overlapping bars give a true octagonal silhouette without a new
  // mesh or material. Stagger the tops very slightly to avoid coplanar faces.
  function oct(x,z,y,d,h,color,kind=6){
   for(let i=0;i<4;i++)B(x,z,y,d,d*.414214,h+i*.0006,color,kind,0,i*PI/4)
  }
  function well(x,z){
   oct(x,z,.001,.234,.012,0x99958d)
   oct(x,z,.012,.168,.005,0xdce9dc,4)
  }
  for(let j=0;j<36;j++)station(j*10,9.928,()=>well(0,0))
  function seat(a,r,stripes){
   station(a,r,()=>{
    B(0,0,-.007,1.335,.48,.161,0x696860)
    B(0,0,.154,1.393,.529,.34,0xb6b2a8)
    B(0,0,.494,1.378,.514,.018,0xccc4b5,6)
    if(stripes)for(let s of [-1,1])for(let b of [-1,1]){
     B(.577*s,.268*b,.301,.238,.015,.152,0xeee8dc,6)
     B(.703*s,.151*b,.301,.012,.218,.152,0xeee8dc,6)
     for(let h of [.307,.396]){
      B(.577*s,.279*b,h,.241,.009,.052,0xb23838,6)
      B(.711*s,.151*b,h,.008,.219,.052,0xb23838,6)
     }
    }
   })
  }
  for(let s of [-1,1]){
   for(let a of [74.2,82.9,91.7,100.3,109.1,118.1,141.3,150.3,159.1,168.1]){
    station(a*s,23.286,()=>{
     B(0,0,0,1.65,1.604,.164,0x958b7f,6)
     B(0,0,.155,1.49,1.432,.032,0x524336,12,-25)
     for(let t of [-1,1]){
      B(0,t*.783,.155,1.653,.072,.041,0xb4a594,12,-25)
      B(t*.787,0,.155,.078,1.49,.041,0xb4a594,12,-25)
     }
     current.jwPlanters.push([...dot(0,0),3.8])
    })
    if([74.2,91.7,109.1,150.3].includes(a))seat((a+4.293)*s,23.286,true)
   }
   for(let a of [83.1,92.1,101.3,109.9,118.9,141.1,150.1,159.4])station(a*s,28.118,()=>{
    disc(0,0,-.022,1.154,.153,0x9d9a8d,6,9)
    disc(0,0,.128,1.063,.019,0x524732,6,9)
    current.jwPlanters.push([...dot(0,0),1.75])
   })
   for(let a of [37.779,45.902])seat(a*s,26.057,false)
   for(let a of [70.53,96.7,116.08,145.9,164.2])station(a*s,a<80?27.201:28.144,()=>{
    B(0,0,-.007,.113,.112,3.93,0x838884)
    B(0,0,.047,.248,.245,.589,0x7c7f78)
    B(0,0,3.868,.561,.563,.061,0xf5eacb,4)
    B(0,0,3.929,.654,.644,.087,0x747c79,6)
    for(let k=0;k<3;k++)overheadBar(0,0,3.609,cos(k*2.0944)*.228,sin(k*2.0944)*.228,3.856,.033,0x434b48)
    const [u,v]=dot(0,0);lamps.push([u,3.907,v,5.1])
   })
   // Side lanes use low round posts with two narrow recessed bands.
   for(let j=0;j<6;j++){
    const z=-21.075+j*2.877,x=(s>0?35.548:37.741)*s+.071*sin(j*4)
    oct(x,z,0,.419,.065,0x8b8981)
    oct(x,z,.06,.325,.452,0x8a8c88)
    oct(x,z,.062,.361,.289,0xbcbcb7)
    oct(x,z,.371,.361,.061,0xc1c0bb)
    oct(x,z,.452,.361,.092,0xc6c4be)
    for(let k of [-1,1])B(x+k*.181,z,.376,.012,.043,.051,0xad524c,6)
   }
   const x=s*38.672,z=-23.666
   B(x,z,.026,.14,.136,3.351,0xa19f92)
   B(x,z,.024,.318,.321,.248,0xbcb9a9)
   for(let k of [-1,1])overheadBar(x,z,3.303,x+.226*k,z,3.7,.046,0xa9a496)
   B(x,z,3.659,.589,.149,.073,0x666966)
   B(x,z,3.633,.463,.13,.029,0xf9ecd1,4)
   const [u,v]=dot(x,z);lamps.push([u,3.663,v,4.38])
  }
  function squarePost(x,z){
   B(x,z,0,.57,.568,.027,0x797569,6)
   B(x,z,.026,.594,.588,.646,0xbcb9af,6)
   B(x,z,.67,.584,.58,.014,0xd0cbbf,12,-25)
   oct(x,z,.682,.285,.041,0xc8c2b6)
  }
  // Five flat-faced granite blocks with paired recessed lights along the
  // avenue. The library has only two, clear of the centre of its approach.
  at(0,0,0,()=>{for(let i=-2;i<=2;i++){
   const x=i*1.631
   squarePost(x,23.27)
   if(i<2)for(let j of [.487,1.144])well(x+j,23.27)
  }},jwPlazaCrown)
  station(129.716,23.27,()=>{
   for(let s of [-1,1])squarePost(s*1.957,0)
  })
  for(let z of [-1.124,-2.743,-4.367,-5.933]){
   B(35.54,z,0,.234,.236,.362,0x967f73)
   B(35.54,z,.357,.25,.248,.044,0xcda87c,6)
  }
 }))
}
// The ramp from each tower bends toward the middle landing, between
// the second and third flights of the Law School's principal stairs.
const jwLawAxes=[[5.931,-38.162,0],[10.544,-38.162,0],[14.853,-37.327,.343],[24.537,-32.314,.736],[30.743,-27.374,.517],[33.856,-26.405,0],[46.346,-26.405,0]]
function jwLawAxis(u){
 let k=1
 while(k<jwLawAxes.length-1&&u>jwLawAxes[k][0])k++
 const [a,p,t0]=jwLawAxes[k-1],[b,q,t1]=jwLawAxes[k]
 const d=b-a,s=Math.max(0,Math.min(1,(u-a)/d))
 return p+(q-p)*s*s*(3-2*s)+d*(t0*s*(1-s)*(1-s)-t1*s*s*(1-s))
}
function jwLawSection(u){
 let v=jwLawAxis(u),w=1.134*Math.hypot(1,(jwLawAxis(u+.014)-jwLawAxis(u-.014))/.028)
 const y=.066+2.53*Math.max(0,Math.min(1,(31.982-u)/21.316))
 let front=Math.min(-Math.sqrt(Math.max(0,31.053**2-u*u)),-22.419)
 let rear=Math.min(-Math.sqrt(Math.max(0,46.931**2-u*u)),-30.467)
 if(u>38.504)front=v+w+.061
 if(u>41.512)rear=v-w-.036
 return [v,y,w,front,rear]
}
// The last two east slabs are mitred to the library road in jwLibraryWalk.
const jwLawJoin=46.346-2*(46.346-5.931)/74
function jwLawFloor(u,z){
 if(u>jwLawJoin)return null
 u=Math.abs(u)
 if(u<5.931||u>46.346||z> -22||z< -47)return null
 const [v,y,w,front,rear]=jwLawSection(u)
 if(Math.abs(z-v)<=w+.036)return y
 if(u<10.79||z>front||z<rear)return null
 const step=z>v?1:-1,low=step>0?front:rear
 const factor=(low-z)/(low-v-step*w)
 return .08+Math.max(0,y-.227)*Math.min(1,Math.max(0,factor))
}
function jwLawGarden(){
 const sidePath=[],wings=[-1,1],sand=0xbe9b7b,rust=0x945e47,green=0x6b9c4b
 const total=74,step=(46.346-5.931)/total
 const crown=(x,z,y,w,h,c)=>{
  B(x,z,y,w*1.342,w*1.3,h*.746,tint(c,.82),2)
  B(x,z,y+h*.384,w*1.72,w*1.571,h*.361,c,2)
  B(x,z,y+h*.719,w*1.151,w*1.243,h*.279,tint(c,1.134),2)
 }
 for(let j=0;j<=total;j++){
  const u=5.931+j*step
  sidePath.push([u,jwLawAxis(u)])
 }
 for(let s of wings){
  const ps=sidePath.map(([u,v])=>jwWorld(918,642,-57.892,u*s,v))
  ps.unshift(jwWorld(918,642,-57.892,3.983*s,-38.162))
  road(ps,2.268,0,{deck:true})
 }
 jwPlace('law',()=>at(918,642,57.892*jwDegree,()=>{
  reserve(...dot(0,-33.61),94.2,24.13,57.892*jwDegree)
  for(let s of wings){
   for(let j=0;j<total;j++){
    const u=5.931+(j+.5)*step,x=s*u
    if(x>jwLawJoin)break
    const [v,y,w,front,rear]=jwLawSection(u),high=u>10.54&&u<31.73
    B(x,v,-.023,step+.004,2*w,y+.023,j%4===0?0xc4a68c:0xd1b499,6)
    for(let q of wings){
     const z=v+w*q
     B(x,z,.001,step+.006,.194,y+.028,sand,6)
     if(high){
      B(x,z,y+.02,step+.016,.217,.122,0x99785d)
      B(x,z,y+.118,step+.017,.253,.053,0xc3ad90,6)
      if(q<0){
       B(x,z,y+.123,step+.016,.215,.343,rust)
       B(x,z,y+.441,step+.013,.266,.096,0xb29378,6)
       if(j%5===0){
        B(x,z,y,.263,.276,.772,0x775342)
        B(x,z+.144,y+.377,.176,.025,.352,0xffefbd,4)
        B(x,z,y+.754,.334,.328,.119,0x99735b,6)
       }
      }else{
       B(x,z+.311,y-.158,step+.019,.474,.338,0x3b652f,2)
       B(x,z+.301,y+.141,step+.018,.433,.142+.047*cos(4.61*j),j%3===0?0x67984a:0x4f843a,2)
      }
     }
     if(u<10.79)continue
     let dist=abs((q>0?front:rear)-z)
     if(dist<.16)continue
     let count=max(1,ceil(dist/.713)),h1=max(0,y-.227)
     for(let k=0;k<count;k++){
      const t=(k+.5)/count,h=.081+h1*(1-t)
      B(x,z+q*dist*t,-.018,step+.002,dist/count+.002,h+.018,q>0?(k%4===3?0x8fb459:0x88ae52):0x689347,10)
     }
     B(x,z+q*dist,.019,step+.007,.133,.108,q>0?0xc2b7a3:0x988464,6)
     if(q>0&&j%6===0&&u<35.9){
      B(x,front-.202,.091,.062,.065,.339,0x746654)
      B(x,front-.202,.382,.151,.147,.14,0xf8e5b8,4)
     }
    }
   }
   const tiers=[[-29.372,-32.644,1.009],[-32.644,-36.962,1.838],[-39.316,-41.42,3.138]]
   for(let i=0;i<tiers.length;i++){
    const [a,b,h]=tiers[i],x=8.594*s,z=(a+b)*.5,d=a-b
    B(x,z,-.012,4.447,d,h+.021,rust)
    B(x,z,h,4.241,d-.131,.058,green,10)
    B(x,a-.04,h-.259,4.659,.177,.331,rust)
    B(x,a-.053,h+.053,4.74,.282,.084,0xaa7b69,6)
    for(let k=0;k<3;k++)B(x,a+.064,h-.213-k*.369,4.661,.024,.024,0x714833)
    B(10.852*s,z,.006,.241,d,h+.093,rust)
    B(10.852*s,z,h+.083,.293,d,.09,0x9c7763,6)
    if(i){
     B(x,b+.052,.001,4.521,.284,h+.09,0x9c7763)
     B(x,b+.053,h+.075,4.578,.326,.143,0xb29472,6)
    }
    const end=10.815*s
    B(end,a-.142,h-.139,.448,.445,.294,rust)
    B(end,a-.142,h+.135,.514,.521,.094,0xb29472,6)
    B(end,a-.142,h+.198,.244,.243,.188,0x9d7f69,6)
    for(let j=0;j<13;j++)crown(x+1.847*sin(j*1.645),z+.354*d*cos(j*5.675),h+.046,.274,.317+.089*cos(j*2.631),j%3===1?0x67843d:0x517739)
    B(x,z,h+.036,.307,.303,1.605,0x615335)
    if(i<2){
     crown(x-.118*s,z,h+.746,i?1.84:1.698,i?3.45:3.159,0x456e39)
     for(let k=0;k<6;k++)crown(x+.964*cos(k*PI/3),z+.947*sin(k*PI/3),h+1.23+.213*k,.839,1.327+.233*sin(3.512*k),k%3===0?0x4f7e35:0x56833e)
    }else for(let j=0;j<8;j++){
     let a=j*PI/4
     B(x+cos(a)*.627,z+sin(a)*.627,h+.849,1.199,.286,.293,j%2===1?0x588438:0x507334,2,0,-a)
     B(x+cos(a)*.899,z+sin(a)*.899,h+.537,.543,.257,.323,0x6a9338,2,0,-a)
    }
   }
   for(let i=0;i<2;i++){
    const [a,b,h]=tiers[i]
    overheadBar(10.814*s,a,h+.194,10.814*s,b,h+.494,.232,0x996d52)
   }
   for(let i=0;i<=44;i++){
    const f=i/44,t=(16.713+29.257*f)*jwDegree
    let x=43.716*s*sin(t),z=-43.716*cos(t),h=.713+.907*(1-f)
    B(x,z,0,.653,.49,h,0x4f702f,2,0,-s*t)
    B(x,z,h-.157,.651,.517,.213+.101*cos(i*5.315),0x6f953b,2,0,-s*t)
   }
   const gap=s<0?3:0
   for(let j=gap;j<14-gap;j++)crown((35.781+j*.416)*s,-28.61,.013,s<0?.355:.408,.673+.126*sin(2.93*j),0x62863b)
  }
 }))
}

// The short goals have triangular braces. On the main pitch the net
// hangs from a cord between a second pair of dark uprights (b818–833).
function jwGoal(small){
 const w=small?1.926:3.186,d=small?1.21:1.698,top=small?.544:d
 const y=.024,H=y+(small?1.727:2.216),r=small?.089:.123,white=0xfaf8ee
 const lip=y+.034,front=H-r*.5,back=small?H-.103:H+.084
 B(0,0,H-r,2*w+r,r,r,white,6)
 B(0,d,y,2*w,.068,.068,white,6)
 for(let s of [-1,1]){
  const x=s*w
  B(x,0,y,r,r,H-r-y,white,6)
  B(x,d/2,y,.069,d,.068,white,6)
  B(x,d,y,.108,.179,.126,0x484947)
  if(small)overheadBar(x,top,back,x,d,lip,.057,white)
  else B(x,d,y,.082,.082,2.412,0x303832)
  overheadBar(x,0,front,x,top,back,small?.059:.025,white)
 }
 // Keep this in the existing terrain mesh. Each panel shares its seams
 // with the adjacent panel; UV coordinates count knots, including the sag.
 const nx=small?26:42,ny=small?12:15,nz=small?4:11
 function net(cols,rows,normal,pos){
  const f=facets,stride=cols+1
  const [x,y,z]=normal,n=[aa*x+bb*z,y,aa*z-bb*x]
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
   const [u,v,h,a,b]=pos(j/cols,i/rows)
   const [px,pz]=dot(u,v),e=f.p.length/3
   f.p.push(px,Y+h,pz);f.c.push(.953,.948,.868,35)
   f.n.push(...n);f.code.push(part,0);f.uv.push(a,b)
   if(i&&j){
    const a=e-stride-1,b=a+1,c=e-1
    f.i.push(a,b,e,e,c,a,a,e,b,e,a,c)
   }
  }
 }
 const cord=t=>back-(small?.087:.437)*sin(PI*t)
 const count=small?6:10
 for(let k=0;k<count;k++)overheadBar(w*(2*k/count-1),top,cord(k/count),w*(2*(k+1)/count-1),top,cord((k+1)/count),.025,white)
 net(count,3,[0,1,0],(t,s)=>[
  w*(2*t-1),top*s,front+s*(cord(t)-front)-(small?.035:.146)*sin(PI*t)*sin(PI*s),nx*t,nz*s
 ])
 net(count,3,[0,0,1],(t,s)=>[
  w*(2*t-1),d+s*(top-d)+(small?.081:.105)*sin(PI*t)*sin(PI*s),lip+s*(cord(t)-lip),nx*t,ny*s
 ])
 for(let side of [-1,1])net(3,3,[side,0,0],(t,s)=>{
  const z=t*(d+s*(top-d))
  return [w*side,z,lip+s*(front+t*(back-front)-lip),nz*z/top,ny*s]
 })
}
// Paint dimensions, outer fence, opening centre and clear span in survey metres.
const jwBallFields=[null,
 {paint:[44.48,49.32],frame:[45.12,49.889,3.992],color:0xd45f50,inlay:'#36a186',gaps:{0:[[-3.348,3.568]],2:[[6.34,3.534]],3:[[-2.817,3.662]]}},
 {paint:[23.02,52.224],frame:[23.432,52.593,3.955],color:0xb63b3e,inlay:'#378d72',gaps:{3:[[-1.923,3.846]]}},
 {paint:[30.68,27.12],frame:[31.533,27.922,3.755],color:0xc5564c,inlay:'#359688',gaps:{2:[[0,3.572]],3:[[0,2.606]]}}
]
// Slatted timber seating inside the two riverside fences.
function jwCourtBench(u,v,a,seat=0xa05b35){
 const iron=0x344944
 at(u,v,a,()=>{
  for(let k=0;k<5;k++)B(0,(k-2)*.092,.466,1.862,.081,.045,k%2?0x925033:seat,6)
  for(let k=0;k<4;k++)B(0,.227+.018*k,.567+.095*k,1.861,.045,.077,k%2?seat:0x914f34,6)
  for(let s of [-1,1]){
   const x=s*.79
   for(let side of [-1,1]){
    B(x,.181*side,.052,.107,.148,.045,iron,6)
    overheadBar(x,.198*side,.096,x,.128*side,.435,.048,iron)
   }
   B(x,0,.414,.064,.456,.055,iron,6)
   overheadBar(x,.153,.297,x,.321,.934,.043,iron)
   overheadBar(x,-.168,.428,x,-.174,.628,.038,iron)
   overheadBar(x,-.181,.627,x,-.122,.679,.038,iron)
   overheadBar(x,-.121,.679,x,.202,.679,.038,iron)
  }
 })
}
function jwVolleySeat(){
 jwCourtBench(11.26,-1.73,Math.PI/2)
 bush(12.471,-1.347,.908,0x699534)
 // Low leaves behind the west mesh stand in front of the riverside trees.
 for(let j=0;j<53;j++)bush(-12.462+.04*cos(7*j),-24.69+.946*j,1.048+.087*sin(4.71*j),j%4===1?0x48763b:0x527e43)
}
function jwCourtNet(tennis){
 const w=tennis?4.973:4.194,y=tennis?1.143:2.376,low=tennis?.102:y-.89
 const hue=tennis?0x40524f:0x205299
 for(let s of [-1,1]){
  B(w*s,0,.01,.114,.11,y+.16,hue)
  B(w*s,0,.009,.178,.169,.251,0x37444a)
  B(w*s,0,y+.132,.119,.115,.056,0x949798,6)
  for(let h of [low,y])B(w*s,0,h-.047,.139,.133,.109,hue)
  B(w*s,0,.945,.16,.12,.124,0x83817c)
  B(s*(w-.194),0,low-.021,.048,.035,y-low,0xf0eee2)
 }
 // A single panel follows the top and bottom tapes. The lower tennis tape
 // stays just clear of the rubber, even where the centre strap pulls down.
 const dip=tennis?.157:.064
 const x=k=>w*(k/7-1),sag=k=>dip*sin(PI*k/14)
 for(let i=0;i<14;i++){
  const u=x(i),v=x(i+1),a=sag(i),b=sag(i+1)
  overheadBar(u,0,y-a,v,0,y-b,.064,0xfff7df)
  if(!tennis)overheadBar(u,0,low-a,v,0,low-b,.034,0xfff7df)
 }
 if(tennis){
  B(0,0,low-.021,w*2,.041,.04,0xdddacb,6)
  B(0,0,.069,.051,.044,y-dip-.069,0xf0e5cc,6)
 }
 const base=tennis?low:low-dip
 B(0,0,base,w*2,.02,y-base,0x2e3534,35,tennis?-2:-1.64)
}
function jwHoop(){
 const dark=0x1c5146,white=0xf4f2df,red=0xe05830
 B(0,.688,0,.51,.559,.341,0x466752)
 B(0,.698,.164,.174,.198,2.452,dark)
 B(0,.689,.211,.251,.242,1.719,0x255745)
 overheadBar(0,.695,2.241,0,-.819,3.191,.228,dark)
 overheadBar(0,.695,2.629,0,-.512,3.258,.143,dark)
 B(0,-.975,2.731,1.67,.055,1.052,0x94b5b2,3)
 B(0,-.989,2.706,1.715,.072,.056,dark)
 for(let s of [-1,1]){
  overheadBar(0,.546,2.519,.636*s,-.933,3.055,.077,dark)
  B(s*.823,-.989,2.724,.052,.081,1.078,white,6)
  B(0,-.989,3.239+s*.526,1.667,.078,.042,white,6)
  B(.291*s,-1.018,2.918,.049,.02,.456,white,6)
  B(0,-1.018,3.127+s*.227,.62,.021,.037,white,6)
 }
 B(0,-1.049,2.848,.142,.177,.095,red)
 ring(0,-1.316,2.909,.218,.042,.046,red,6,12)
 for(let k=0;k<10;k++){
  const a=k*PI/5
  for(let s of [-1,1]){
   const b=a+.396*s
   overheadBar(.216*cos(a),-1.316+.216*sin(a),2.917,.136*cos(b),-1.316+.136*sin(b),2.683,.014,white)
   overheadBar(.136*cos(b),-1.316+.136*sin(b),2.683,.139*cos(a),-1.316+.139*sin(a),2.55,.014,white)
  }
 }
}
function jwStadiumMast(x,z,r,road){
 const h=24.813,pole=0xdde0db,band=0xaaa999
 reserve(x,z,r*2+.894,r*2+.894)
 at(x,z,22.87*jwDegree,()=>{
  disc(0,0,0,r+.074,.309,0x99978b,6,21)
  ring(0,0,.308,r-.077,.212,.068,0xc7bfb1,6,32)
  disc(0,0,.305,r-.171,.057,0x514b42,6,21)
  for(let j=0;j<28;j++)at(0,0,j*PI/14,()=>{
   const u=r-(road?.471:.623)
   B(u,0,.354,.751,.796,.397+.051*cos(j*15),j%3===0?0x729448:0x5b813e,2)
   B(u*.65,0,.349,.774,.782,.362,0x507332,2)
  })
  B(0,0,.351,.515,.515,h*.83,pole)
  B(0,0,.136,.663,.661,4.165,pole)
  B(0,0,.44,.974,.979,.442,0xb1b4af)
  for(let y of [1.186,4.081,4.135,4.932,h*.711,h*.729,h*.752])B(0,0,y,.698,.699,.055,band)
  B(0,0,h*.707,1.12,1.14,h*.162,0xb5b6ac)
  B(0,0,h*.864,.873,.879,h*.119,0xc4c6bd)
  B(0,0,h*.941,.373,.369,h*.085,band)
  B(0,0,h*1.015,.069,.067,1.183,0x6a706a)
  for(let j=0;j<8;j++){
   const a=(45*j+12)*jwDegree,u=1.846*cos(a),v=1.846*sin(a)
   overheadBar(0,0,h*.863,u,v,h*.873,.102,band)
   B(u,v,h*.871,.388,.479,.209,0x464948,6,0,-a)
   B(u,v,h*.868,.342,.412,.061,0xfff2c3,4,0,-a)
  }
  lamps.push([x,h*.87,z,11.84])
 })
}
// Use the same fence line for the planted margin and the fence itself.
const jwTrackBoundary=[
    [[7.377,-67.181],[18.831,-63.685],[30.522,-55.128],[35.978,-42.245],[36.337,2.748]],
    [[36.337,6.451],[36.35,33.148],[33.171,48.069],[22.171,60.166],[11.844,65.017],[1.741,66.568]],
    [[-12.221,64.7],[-24.077,59.153],[-32.794,51.061],[-37.246,50.942],[-37.246,-50.974],[-30.765,-51.551],[-25.698,-56],[-19.65,-60.914],[-12.18,-64.525],[-6.918,-65.941],[1.308,-66.805],[4.039,-67.174]]
 ]
const jwSandFan=[[4.49,-42.241],[19.697,-42.233],[19.57,-43.299],[11.511,-50.224],[10.056,-50.051],[8.256,-48.884],[6.62,-47.183],[5.367,-45.123],[4.736,-43.744]]
function jwFields(){
 const inside=(idx,id,build)=>{
  let [x,z,a]=jwSurvey.sports[idx]
  pen.save();pen.translate(x,z);pen.rotate(a*jwDegree)
  jwPlace(id,()=>at(x,z,-a*jwDegree,build))
  pen.restore()
 }
 const chalk='#ffeed5'
 const line=(p,w=.32,c=chalk)=>track(p,w,c,null,true)
 function box(x,z,w,d,t=.31,c=chalk){
  pen.lineWidth=t;pen.strokeStyle=c;pen.strokeRect(x-w/2,z-d/2,w,d)
 }
 inside(0,'track',()=>{
  const course=(r,c,w=0)=>{
   pen.beginPath();pen.roundRect(-r,-31.226-r,2*r,62.452+2*r,r)
   if(!c)pen.clip()
   else if(w){pen.lineWidth=w;pen.strokeStyle=c;pen.stroke()}
   else {pen.fillStyle=c;pen.fill()}
  }
  fill(jwTrackBoundary.flat(),'#6c9f65')
  course(34.375,'#9d5140')
  course(33.762,'#bc5147')
  rect(-30.641,0,10.62,98.364,'#bc5147')
  for(let k=0;k<=8;k++)course(25.681+k*.946,k===0||k===8?'#fff3d4':'#ffb59a',k===0||k===8?.396:.284)
  for(let k=0;k<=10;k++){
   let x=-25.681-.946*k
   if(k>8)line([[x,-48.049],[x,48.049]],.284,'#ffbd9b')
   else for(let s of [-1,1])line([[x,s*31.226],[x,s*48.049]],.264,'#ffbd9b')
  }
  for(let z of [-48.049,-46.511,-32.481,32.481,46.511,48.049])line([[-35.141,z],[-25.681,z]],.316)
  // Sprint numbers are painted directly on the rubber by jwSprintStencil.
  const turf=['#346e43','#3c824c','#377849']
  pen.save();course(25.331)
  rect(0,0,50.72,80.364,turf[0])
  for(let i=-9;i<=9;i++)rect(0,i*4.11,50.4,4.11,turf[1+abs(i%2)])
  box(0,0,46.712,76.466,.468);line([[-23.356,0],[23.356,0]],.466)
  const hx=23.356,hz=38.233,r0=6.991
  line(oval(0,0,r0,r0,40),.473);rect(0,0,.69,.69,chalk)
  for(let s of [-1,1]){
   box(0,(hz-5.743)*s,27.067,11.486,.395);box(0,(hz-1.955)*s,12.733,3.91,.396)
   rect(0,(hz-7.989)*s,.556,.556,chalk)
   let theta=Math.acos(3.497/6.476),t=s>0?PI:0
   line(oval(0,(hz-7.989)*s,6.476,6.476,26,t-theta,t+theta),.347)
   line(oval(0,s*19.1165,5.9,5.9,36),.282)
   line([[0,0],[0,s*38.233]],.273)
   for(let m of [-1,1])box(m*19.693,s*19.1165,7.318,16.153,.232)
   at(0,s*38.233,s===1?0:PI,()=>jwGoal(false))
  }
  pen.restore()
  rect(16.57,41.716,6.485,2.155,'#edce95')
  box(-2.754,41.616,32.27,2.078,.238)
  for(let s of [-1,1]){
   const poly=jwSandFan.map(([x,z])=>[s*x,z])
   fill(poly,'#dca36e');line(jwClosed(poly),.241)
  }
  const ratio=28/31.226
  current.courts.push([...dot(0,0),A,23.356/.896,38.233/.878,5,turf])
  runningTrack(0,0,80/ratio,136/ratio,{radius:33.249*ratio,pitch:.946*ratio,lanes:8,base:'#ca5343',ink:'#fff4df',marks:true,runOut:[.01,.01]})
  reserve(X,Z,74.785,134.724,A)
 })
 for(let idx of [1,2,3])inside(idx,['','basket','volley','tennis'][idx],()=>{
  const basketball=idx===1,volley=idx===2
  const {paint:[w,d],color,inlay}=jwBallFields[idx]
  const colors=['#'+color.toString(16),inlay,'#d45949']
  rect(0,0,w,d,colors[0]);reserve(X,Z,w,d,A)
  for(let j=0;j<(basketball?6:volley?5:2);j++){
   const u=basketball?(j%3-1)*14.221:volley?0:(j-.5)*14.873
   const v=basketball?(j<3?-1:1)*12.017:volley?(j-2)*10.121:0,rotation=volley?-PI/2:0
   const a=basketball?11.896:volley?7.514:9.061,b=basketball?21.313:volley?15.028:19.588
   pen.save();pen.translate(u,v);pen.rotate(-rotation)
   rect(0,0,a,b,colors[1]);box(0,0,a,b)
   line([[-a/2,0],[a/2,0]],.284)
   at(u,v,rotation,()=>{
    current.courts.push([...dot(0,0),A,a*.5/(basketball?.848:volley?.626:.704),b*.5/.822,basketball?1:volley?3:2,colors])
    if(basketball){
     fill(oval(0,0,1.57,1.57,20),colors[2]);line(oval(0,0,1.57,1.57,20),.251)
     for(let s of [-1,1]){
      rect(0,s*8.347,3.947,4.618,colors[2]);box(0,s*8.347,3.947,4.618,.241)
      line(oval(0,s*6.043,1.45,1.45,16),.242)
      line(oval(0,s*9.31,5.33,5.33,30,s<0?-PI/2:PI/2,s<0?PI/2:1.5*PI),.255)
      at(0,s*10.656,s===1?0:PI,jwHoop)
     }
    }else{
     if(volley)for(let s of [-1,1])line([[-a/2,s*2.353],[a/2,s*2.353]],.235)
     else {
      box(0,0,6.877,b,.225);box(0,0,6.877,b*.59,.225);line([[0,-b*.29],[0,b*.29]],.228)
     }
     jwCourtNet(!volley)
    }
   })
   pen.restore()
  }
 })
}
// The pitch has three breaks in the fence. The separate basketball,
// volleyball and tennis courts use the opening widths of the campus survey.
function jwSportTrim(){
 jwStadiumMast(674.316,700.967,1.996,false)
 jwStadiumMast(526.385,963.871,3.388,true)
 const steel=0x285b50,mesh=0x2b6f62,rim=0x3a574c,cap=0x25453c
 function net(x,z,u,v,y,thick,h,pitch=false){
  B((x+u)*.5,(z+v)*.5,y,hypot(u-x,v-z),thick,h,pitch?0x496455:mesh,35,pitch?1.21:.79,atan2(z-v,u-x))
 }
 function upright(x,z,h,id,jamb=false){
  const w=jamb?.163:id?.112:.083
  B(x,z,-.009,w,w,h+.052,id?steel:rim,6)
  B(x,z,-.011,w+.071,w+.067,id?.319:.184,id?0x5c6357:0x526259,6)
  B(x,z,h+.024,w+.027,w+.029,id?.125:.081,id?0x2f4f47:cap,6)
 }
 // Each bend shares one post and foundation. The ball courts close on
 // themselves, while the three separate stretches of the track do not.
 function span([x,z],[u,v],h,id=0,{first=!id,last=true,retaining=false}={}){
  const len=hypot(u-x,v-z)
  if(len<.12)return
  const n=ceil(len/3.527)
  for(let k=first?0:1;k<=(last?n:n-1);k++){
   const t=k/n
   upright(x+(u-x)*t,z+(v-z)*t,h,id)
  }
  if(!id){
   // The stadium has a finer dark mesh between just two tubular rails.
   stroke(x,z,u,v,.132,.054,.063,rim,6,-.047)
   stroke(x,z,u,v,h,.064,.064,rim,6,-.047)
   net(x,z,u,v,.174,.012,h-.171,true)
   return
  }
  if(retaining){
   stroke(x,z,u,v,.076,.157,.629,0x467662,6)
   stroke(x,z,u,v,.703,.166,.049,0x305341,6)
  }else stroke(x,z,u,v,.153,.087,.088,steel,6)
  stroke(x,z,u,v,1.314,.048,.051,steel,6)
  stroke(x,z,u,v,h,.089,.083,steel,6)
  const y=retaining?.751:.195
  net(x,z,u,v,y,.021,h-y-.004)
 }
 // North entrance towards the basketball courts. The mesh leaves fold
 // back on the outside, keeping the full width of the tiled walk clear.
 function trackDoors(){
  for(const s of [-1,1]){
   const [x,z]=s<0?jwTrackBoundary[2].at(-1):jwTrackBoundary[0][0]
   const a=x+s*.027,b=z-.137,u=a+s*.352,v=b-1.487
   B(x,z,.126,.133,.134,2.314,cap,6)
   B(x,z,2.359,.158,.159,.075,rim,6)
   for(const y of [.343,2.057]){
    B(x,z-.092,y-.049,.082,.151,.099,0x8e9184,6)
    B(a,b,y-.086,.085,.083,.181,0x6a786e,6)
   }
   for(const [p,q] of [[a,b],[u,v]])B(p,q,.152,.062,.06,2.123,cap,6)
   for(const y of [.151,2.217])stroke(a,b,u,v,y,.059,.059,rim,6)
   net(a,b,u,v,.201,.011,2.026,true)
   const c=u-.28*(u-a),d=v-.28*(v-b)
   stroke(c,d,u,v,1.042,.093,.073,0x4f6257,6)
   B(u,v,.987,.115,.101,.178,0x263931,6)
   if(s<0){
    overheadBar(c,d,1.074,c-s*.127,d,1.048,.039,0xa1a294)
    B(c-s*.127,d,1.017,.037,.147,.039,0xa1a294,6)
   }
  }
 }
 // The slim unflagged pole at the halfway line sits on a round pad just
 // inside the gym-side fence. Its base and collar are visible from lane 8.
 function halfwayPole(){
  at(35.347,.051,0,()=>{
   const plate=0x686f65,zinc=0xc2c2b8
   disc(0,0,-.011,.619,.14,0x8e8679,6,9)
   disc(0,0,.122,.568,.027,0xbab2a2,6,9)
   B(0,0,.148,.414,.413,.041,plate,6)
   for(const s of [-1,1])for(const t of [-1,1]){
    B(.164*s,.164*t,.189,.047,.046,.038,zinc,6)
    overheadBar(.142*s,.142*t,.194,.067*s,.067*t,.412,.031,0x8f9285)
   }
   B(0,0,.18,.201,.201,.349,plate,6)
   for(const [y,d,h,c] of [[.519,.162,2.427,0xaaa99e],[2.937,.129,6.168,zinc],[9.097,.093,5.037,0xd4d3c7]]){
    B(0,0,y,d,d,h,c,6)
    B(0,0,y+.005,d+.03,d+.03,.067,0x8b928b,6)
   }
   B(0,0,14.103,.181,.176,.101,0x81877d,6)
   B(0,0,14.201,.113,.114,.054,zinc,6)
   B(-.117,0,1.003,.113,.042,.05,plate,6)
   B(-.168,0,.959,.032,.029,.152,zinc,6)
  })
 }
 // The clipped canal-side shrubs stand outside the wire, not on the
 // narrow inner gutter. Pin their spacing to the long row of posts.
 function trackGreen(){
  const [x,z]=jwTrackBoundary[2][3],end=jwTrackBoundary[2][4][1],n=ceil((z-end)/3.527)
  for(let i=0;i<=n;i++){
   const v=lerp(z,end,i/n),u=x-.567+.041*cos(i*3.17),w=.804+.084*cos(i*1.783),color=i%3?0x52793d:0x668b43
   B(u,v,-.024,.104,.11,.351,0x5f4b31,6)
   B(u,v,.139,w*.682,w*.756,.621,tint(color,.84),2)
   B(u,v,.222,w,w*.67,.424,color,2)
   B(u,v,.204,w*.708,w,.456,tint(color,.96),2)
   B(u,v,.63,w*.548,w*.614,.226+.073*sin(i*2.87),tint(color,1.13),2)
   soft(u,v,w,w,0,.62)
  }
  for(let i=0;i<14;i++){
   const v=i===7?-1.883:-37+5.38*i
   if(abs(v-4.59)<3.07)continue
   const u=35.324+.083*sin(i*7.39),w=.919+.133*cos(i*3.23)
   if(i%3===1){bush(u,v,w,0x769339);continue}
   B(u,v,-.012,.107,.102,1.078,0x6f533b,6)
   B(u,v,.597,w*.71,w*.705,.895,0x426630,2)
   B(u,v,.746,w,w*.809,.623,0x5e8337,2)
   B(u,v,.831,w*.783,w,.557,0x53813a,2)
   B(u,v,1.415,w*.483,w*.564,.201+.079*cos(i*3.113),0x6b8c43,2)
   soft(u,v,w,w,0,.58)
  }
 }
 function fence(id){
  const {frame:[w,d,h],gaps}=jwBallFields[id]
  for(let j=0;j<4;j++)at(0,0,-j*PI/2,()=>{
   const half=(j%2?d:w)*.5,z=(j%2?w:d)*.5
   let a=-half
   for(let [x,l] of gaps[j]||[]){
    span([a,z],[x-l/2,z],h,id,{last:false})
    const A=x-l/2,C=x+l/2
    for(let u of [A,C]){
     upright(u,z,h,id,true)
     B(u,z,.85,.189,.183,.091,0xebc474,6)
    }
    B(x,z,2.359,l,.106,.097,steel,6)
    B(x,z,h,l,.125,.105,steel,6)
    net(x-l/2,z,x+l/2,z,2.427,.036,h-2.427)
    if(l>=3.27)for(let s of [-1,1]){
     // Keep both leaves clear of the entrance and angle the south latch inward.
     // Hinged frames hang from the jambs, without a footing at the free end.
     const angled=id===2&&s<0,u=x+s*(l/2-.068)
     const t=angled?u+l*.17:u+s*.174,v=z-l*(angled?.439:.471)
     for(const [a,b] of [[u,z],[t,v]])B(a,b,.131,.058,.058,2.064,steel,6)
     for(const h of [.129,2.151])stroke(u,z,t,v,h,.065,.064,steel,6)
     net(u,z,t,v,.192,.021,1.963)
     for(let y of [.362,1.903])B(u,z-.045,y-.097,.101,.143,.139,0x687675,6)
     if(s<0){
      const a=(u-t)*.168,b=(z-v)*.168
      stroke(t,v,t+a,v+b,1.049,.094,.056,0x475953,6)
      B(t+a*.5,v+b*.5,1.01,.064,.067,.127,0x353938,6)
     }
    }
    a=C
   }
   span([a,z],[half,z],h,id,{retaining:id===2&&j===0})
  })
 }
 function flood(u,v,t){
  at(u,v,t,()=>{
   B(0,0,0,.428,.414,.265,0xa6a7a1)
   B(0,0,.236,.231,.229,.671,0xcfd2d1)
   B(0,0,.511,.158,.156,8.103,0xcfd2d1)
   B(0,0,8.398,1.061,.079,.076,0xcfd2d1,6)
   for(let s of [-1,1]){
    B(.32*s,.019,8.481,.446,.129,.344,0x775e57,6)
    B(.32*s,.089,8.465,.382,.045,.295,0xf8efdf,4)
    B(.32*s,0,8.396,.064,.068,.286,0xcfd2d1,6)
   }
   const [x,z]=dot(0,.17);lamps.push([x,8.637,z,6.51])
  })
 }
 jwSurvey.sports.forEach(([x,z,a],j)=>jwPlace(['track','basket','volley','tennis'][j],()=>at(x,z,-a*jwDegree,()=>{
  if(j===0){
   for(const p of jwTrackBoundary)for(let i=1;i<p.length;i++)span(p[i-1],p[i],3.271,0,{first:i===1})
   trackDoors()
   halfwayPole()
   trackGreen()
   for(let t of [13,24,37,46,128,139,146])bush(35.129*cos(t*jwDegree),31.226+35.129*sin(t*jwDegree),.738+.074*cos(t),0x729933)
   // Lockable equipment hut. The sandpit sheets follow the finished surface.
   at(-33.237,49.824,0,()=>{
    B(0,0,.014,4.075,1.916,.214,0xb9b5aa)
    B(0,0,.182,3.287,1.552,2.253,0xabb5b8)
    for(let s of [-1,0,1]){
     B(s*1.036,-.792,.221,.952,.042,1.945,0x4e5b5f)
     B(s*1.036,-.826,.257,.873,.024,.845,0xb6bfc4)
     B(s*1.036,-.826,1.149,.878,.031,.954,0x5c747b,3)
     B(s*1.036,-.851,1.153,.039,.036,.978,0xa8b3b9,6)
     B(s*1.036-.367,-.859,1.054,.058,.043,.139,0xe1daba,6)
    }
    for(let s of [-1,1]){
     for(let i=0;i<4;i++)B(0,s*(i+.5)*.242,2.514-.046*i,3.641,.248,.102,0x5c7075,6)
     B(0,.936*s,2.332,3.726,.067,.127,0x454f51,6)
    }
   })

   // Smaller cross-field goals share the touchline.
   for(let s of [-1,1])for(let t of [-1,1])at(s*23.356,t*19.1165,s*PI/2,()=>jwGoal(true))
  }else if(j===1){
   fence(1)
   // Backrests towards the canal. Leave both end lines and the lights clear.
   for(const z of [-11.965,12.188])jwCourtBench(-21.773,z,-PI/2,0xb56c3c)
   for(let s of [-1,1])for(let k of [-1,0,1])flood(s*21.701,k*20.973,-s*PI/2)
  }else if(j===2){
   fence(2)
   jwVolleySeat()
   for(let s of [-1,1])for(let k of [-2,-.5,.5,2])flood(s*11.075,k*10.124,-s*PI/2)
  }else{
   fence(3)
   for(let s of [-1,1])for(let k of [-1,1])flood(s*15.066,k*9.055,-s*PI/2)
  }
 })))
 // South warm-up area. The gap between the fences stays open beside
 // the clipped red hedge. A separate walk leads past the equipment hut.
 reserve(606.873,898.424,21,14.92,23.672*jwDegree)
 at(606.873,898.424,23.672*jwDegree,()=>{
  const outline=[[-9.967,-7.93],[-2.791,-7.94],[2.384,-5.673],[6.186,-4.226],
   [10.094,-2.3],[10.11,6.852],[-9.914,6.852]]
  const y=.069,ivory=0xeeeadd,marine=0x335859,shoe=0x355364
  const edge=outline.map(p=>dot(...p))
  const inner=outline.map(([u,v])=>dot(u*.989,v*.984))
  // Cast the sloped perimeter in a single loop with the top. The lip
  // runs down to grade between the southern gate and the parallel bars.
  ;(current.jwLateGround??=[]).push(site=>{
   site.fill(inner,y,0x3c9d84,91,1)
   for(let i=0;i<edge.length;i++){
    const j=(i+1)%edge.length,a=edge[i],b=edge[j]
    site.quad([...a,-.016],[...a,.027],[...b,.027],[...b,-.016],0x29594d,91,1,false)
    site.quad([...a,.027],[...inner[i],y],[...inner[j],y],[...b,.027],0x458b73,91,1)
   }
  })
  // Low clipped hedge on the track side, with three pale wall bars.
  at(-7.521,-6.046,-atan2(.321,.807),()=>{
   const step=hypot(.807,.321),mid=6.5*step
   B(mid,0,y,(step*14)+.039,.787,.127,0x4d4737,6)
   B(mid,0,y+.123,step*14,.827,.743,0x72362c,2)
   for(let i=0;i<14;i++){
    const u=i*step
    B(u,.009*sin(i*2.84),y+.63,step-.006,.887+.033*sin(i*4.78),.303+.045*cos(i*2.816),i%3?0x964335:0xa85441,2)
   }
   for(const i of [-1,0,1])at(mid+i*2.97,1.157,0,()=>{
    for(const s of [-1,1]){
     const x=s*.794
     B(x,0,y,.156,.167,.186,shoe,6)
     B(x,0,y+.152,.086,.089,1.947,ivory,6)
     B(x,0,y+2.061,.104,.103,.101,0xc5c6b6,6)
    }
    for(let j=0;j<9;j++)B(0,0,y+.236+j*.227,1.563,.057,.049,0xd8daca,6)
    B(0,0,y+2.071,1.878,.114,.099,0xf7f4df,6)
   })
  })
  for(const [u,v,w,d] of [[.243,6.725,19.773,.831],[9.863,2.073,.774,8.431],[-9.511,1.922,.712,8.774]]){
   B(u,v,-.019,w,d,.527,0x517934,2)
   B(u,v,.441,w*.991,d*.961,.137,0x83a644,2)
  }
  // Height-adjusted high bars. Collars and end caps meet the uprights.
  for(let i=0;i<8;i++){
   const u=-7.837+2.189*i
   B(u,4.85,y,.19,.193,.146,0x686f66,6)
   B(u,4.85,y+.13,.103,.104,2.338,marine,6)
   B(u,4.85,y+2.453,.137,.138,.057,0xd2c7a9,6)
   if(i===7)continue
   const h=y+2.324-.176*(i%3)
   B(u+1.0945,4.85,h,2.181,.052,.053,0xd8d1bb,6)
   for(const dx of [0,2.189])B(u+dx,4.85,h-.036,.135,.136,.116,0x547574,6)
  }
  for(let i=-2;i<=2;i++)for(const s of [-1,1]){
   const v=.718+s*.384,u=i*3.789
   for(const dx of [-.874,.874]){
    B(u+dx,v,y,.148,.151,.178,shoe,6)
    B(u+dx,v,y+.164,.092,.092,1.086,marine,6)
    B(u+dx,v,y+1.218,.125,.121,.079,0x879690,6)
   }
   B(u,v,y+1.282,2.21,.073,.068,ivory,6)
  }
 })
}
// The coarse canal outline ran across the northern carriageway at Gate 4
// and over the western pavement. Keep both banks behind the kerb, leaving
// a planted strip. The bridge mouth bends back under its existing deck.
// Only the corrected contours feed terrain, water tests and navigation.
function jwRoadBanks(){
 const [canal,...others]=jwSurvey.rings
 const [west,north]=jwSurvey.old.filter(row=>row[0]===2)
 const bank=[]
 function verge(x,z,[,w,line],side){
  const offset=w/2+7.5
  let best=offset,near=[x,z]
  for(let i=1;i<line.length;i++){
   const [u,v]=line[i-1],[a,b]=line[i],dx=a-u,dz=b-v,len=hypot(dx,dz)
   if(!len)continue
   const k=clamp(((x-u)*dx+(z-v)*dz)/(len*len),0,1)
   const px=u+dx*k,pz=v+dz*k,d=hypot(x-px,z-pz)
   if(d>=best||side*((z-pz)*dx-(x-px)*dz)<0)continue
   near=[px-side*dz/len*offset,pz+side*dx/len*offset]
   best=d
  }
  bank.push(near)
 }
 for(const p of canal){
  const [x,z]=p
  if(x>1000&&x<1325&&z<310)verge(x,z,north,-1)
  else if(x>712&&x<894&&z>186&&z<464)verge(x,z,west,1)
  else{
   if(x===980.54&&z===162.46){
    const [u,v,a]=jwRingCrossings[0]
    for(const [s,t] of [[38,-16.4],[31,-16.5],[27.5,-15.9],[24.4,-14.2],[22.3,-11.3],[21.2,-6.9]])
     bank.push(jwWorld(u,v,a,s,t))
   }
   bank.push(p)
  }
 }
 return [bank,...others]
}
function jiangwanGround(){
 jwAtlas=null
 current.jwPlanters=[]
 current.jwBanks=jwRoadBanks()
 current.jwBridges=jwSpans=[...jwSurvey.bridges,...jwRingCrossings]
 jwIndexSpans()
 jwLandform()
 const extra=jwSurfacing()
 jwWaterPaint()
 jwFields()
 jwSportTrim()
 jwPlaza()
 jwLawGarden()
 jwBridges()
 jwLakeWays()
 jwPlace('sunLake',()=>at(918,642,-71.824*jwDegree,jwLeeDeck))
 jwClassify(extra)
 jwRoutes()
}

// AUTO-GENERATED SURVEY PLAN — see survey.cjs
const jwSurvey={
rings: [
 [[950.55,137.82],[946,131],[947.54,122.28],[953.26,112.78],[962,103.5],[972.64,95.44],[984.02,89.6],[995,87],[1012.04,90.95],[1031.1,102.94],[1051.9,120.15],[1074.18,139.77],[1097.64,158.99],[1122,175],[1154.14,191.62],[1189.31,208.21],[1226.25,224.21],[1263.7,239.05],[1300.37,252.16],[1335,263],[1364.69,269.15],[1396.9,272.79],[1428.59,275.26],[1456.7,277.89],[1478.19,282.03],[1490,289],[1491.85,293.17],[1492.44,298],[1491.87,303.1],[1490.22,308.06],[1487.56,312.5],[1484,316],[1468.36,320.81],[1443.42,321.33],[1412.25,318.55],[1377.92,313.42],[1343.48,306.91],[1312,300],[1280.09,291.35],[1247.78,280.56],[1215.35,268.13],[1183.06,254.56],[1151.19,240.35],[1120,226],[1086.37,211.18],[1048.77,195.1],[1011.57,178.41],[980.54,162.46],[977.55,170.78],[955.91,200.4],[925.31,235.94],[890.97,274.49],[858.12,313.15],[834.59,345.45],[840.57,349.97],[849.16,357.37],[858.93,366.25],[868.88,375.49],[888.89,394.2],[900.41,405.21],[912.21,416.79],[923.93,428.72],[935.2,440.76],[945.67,452.67],[954.8,463.87],[963.67,475.45],[972.15,487.13],[980.14,498.61],[987.52,509.62],[994.17,519.87],[998.52,526.96],[1002.52,533.95],[1006.2,540.68],[1012.71,552.82],[1015.62,557.93],[1018.58,562.93],[1021.17,567.14],[1022.54,569.24],[1024.1,571.48],[1026.22,574.38],[1028.56,577.43],[1033.5,583.56],[1041.36,592.78],[1044.38,596.1],[1045.94,597.63],[1047.58,599.07],[1049.2,600.35],[1050.88,601.57],[1052.59,602.71],[1054.33,603.76],[1056.09,604.7],[1057.85,605.53],[1059.49,606.19],[1061.14,606.76],[1062.81,607.23],[1064.49,607.63],[1066.16,607.94],[1067.83,608.17],[1071,608.41],[1072.57,608.42],[1074.17,608.34],[1075.81,608.17],[1077.52,607.88],[1079.8,607.31],[1082.17,606.52],[1084.62,605.57],[1087.12,604.51],[1092.19,602.3],[1095.12,600.97],[1104.22,596.39],[1107.21,594.98],[1110.1,593.79],[1114.6,592.19],[1116.76,591.53],[1118.94,590.94],[1121.2,590.42],[1123.6,589.97],[1126.69,589.51],[1129.97,589.13],[1133.37,588.85],[1136.81,588.69],[1140.23,588.67],[1143.56,588.8],[1146.75,589.06],[1149.94,589.45],[1153.11,589.97],[1156.25,590.62],[1159.33,591.4],[1162.34,592.32],[1165.31,593.36],[1168.29,594.52],[1171.22,595.82],[1174.03,597.25],[1176.67,598.82],[1179.08,600.54],[1181.01,602.12],[1182.75,603.71],[1184.35,605.41],[1185.85,607.34],[1187.31,609.59],[1188.76,612.28],[1191.17,619.39],[1192.88,628.52],[1194.4,638.95],[1196.25,649.98],[1198.94,660.9],[1203,671],[1209.8,682.41],[1218.2,693.88],[1227.8,705.19],[1238.23,716.13],[1249.09,726.47],[1260,736],[1272.38,744.33],[1287.07,751.77],[1302.19,758.64],[1315.81,765.26],[1326.05,771.94],[1331,779],[1331.08,784.27],[1329.39,790.18],[1326.29,796.11],[1322.12,801.46],[1317.24,805.62],[1312,808],[1299.36,806.53],[1282.29,798.85],[1262.8,787.17],[1242.92,773.67],[1163.63,716.6],[1149.61,718.52],[1131.13,721.8],[1123.71,724.87],[1118.71,727.29],[1115.63,729.09],[1113.98,730.31],[1113.2,731.65],[1111.85,731.05],[1110.44,730.59],[1108.99,730.28],[1107.51,730.13],[1106.03,730.14],[1104.55,730.3],[1103.1,730.62],[1101.7,731.09],[1100.35,731.7],[1099.07,732.45],[1097.88,733.34],[1096.79,734.35],[1095.81,735.46],[1094.96,736.67],[1093.6,737.11],[1091.94,736.42],[1090.28,735.55],[1085.59,732.67],[1085.9,731.62],[1018.06,689.08],[1021.01,684.37],[1016.33,681.43],[1022.74,671.21],[1031.77,676.87],[1034.21,672.97],[1018.33,663],[1018.79,660.81],[1019.34,657.6],[1019.65,655.45],[1020.02,652.22],[1020.3,648.97],[1020.42,646.8],[1020.5,644.64],[1020.53,641.38],[1020.46,638.12],[1020.36,635.95],[1020.21,633.79],[1019.89,630.55],[1019.63,628.39],[1019.14,625.17],[1018.77,623.03],[1018.11,619.84],[1023.01,617.96],[1022.16,614.51],[1021.2,611.1],[1020.12,607.72],[1018.94,604.38],[1017.65,601.08],[1016.25,597.82],[1014.74,594.61],[1012.57,590.41],[1010.21,586.31],[1008.97,584.3],[1007.02,581.34],[1004.98,578.44],[1000.06,572.83],[996.56,567.55],[992.4,560.81],[991.23,552.27],[985.31,541.33],[979.21,530.79],[973,521],[967.48,513.14],[961.93,505.91],[956.23,498.99],[950.26,492.08],[937,477],[926.01,464.96],[913.42,451.89],[900.08,438.23],[886.83,424.41],[874.52,410.85],[864,398],[856.41,387.57],[848.52,376.05],[841.18,364.7],[835.25,354.74],[832.22,348.7],[832,349],[814.23,379.49],[798.41,410.31],[783.81,441.22],[769.69,471.97],[755.33,502.31],[740,532],[723.04,561.99],[704.13,594.14],[684.99,625.91],[667.36,654.78],[652.97,678.22],[639.52,700.4],[637.73,703.54],[636.12,706.62],[630.85,717.47],[628.85,721.28],[626.67,725.02],[623.78,729.32],[620.54,733.66],[613.64,742.47],[610.28,746.92],[607.19,751.4],[604.49,755.68],[601.93,759.93],[599.48,764.2],[597.1,768.57],[594.76,773.08],[592.42,777.8],[589.81,783.53],[587.31,789.57],[582.4,802.1],[579.87,808.37],[577.22,814.48],[574.37,820.57],[571.32,826.78],[553.89,861.09],[552.66,863.62],[550.68,867.92],[548.98,871.27],[548.31,872.92],[547.86,874.63],[547.73,876.46],[548.13,878.92],[549.07,881.52],[550.38,884.21],[553.35,889.72],[555.94,895.37],[558.87,901.54],[560.16,904.51],[561.11,907.23],[561.54,909.55],[561.48,910.59],[561.19,911.48],[560.42,913.09],[560.15,913.97],[560.09,915],[560.58,917.33],[561.6,920.12],[562.97,923.16],[564.48,926.19],[567.18,931.36],[568.82,934.76],[569.37,935.73],[570.01,936.65],[570.82,937.55],[572.1,938.51],[573.64,939.31],[577.06,940.8],[578.68,941.69],[580.09,942.82],[581.37,944.41],[582.49,946.29],[583.5,948.33],[585.34,952.36],[586.27,954.09],[586.98,955.18],[588.96,957.93],[590.39,960.17],[591.65,963],[594.18,970.46],[595.69,974.29],[597.52,977.64],[599.8,980.12],[602.52,981.61],[605.7,982.54],[609.18,983.04],[612.8,983.23],[616.39,983.25],[622.86,983.18],[625.89,983.02],[628.89,982.7],[631.89,982.19],[634.9,981.46],[637.94,980.45],[641.74,978.67],[645.67,976.27],[649.61,973.55],[657.11,968.2],[660.43,966.15],[664.31,964.08],[666.08,963.2],[667.81,962.42],[669.54,961.7],[671.34,961.04],[673.11,960.47],[674.88,959.97],[678.45,959.16],[682.05,958.58],[683.84,958.38],[687.4,958.16],[689.21,958.13],[692.97,958.21],[697.72,958.49],[700.21,958.72],[702.68,959.02],[705.07,959.42],[707.3,959.91],[709.08,960.44],[710.78,961.07],[715.58,963.2],[721.52,965.73],[724.39,966.83],[725.86,967.25],[727.31,967.59],[730.21,968.07],[731.71,968.21],[733.25,968.29],[734.88,968.3],[737.09,968.13],[739.47,967.76],[744.42,966.79],[746.81,966.4],[749.05,966.2],[752.38,966.19],[753.95,966.27],[755.5,966.42],[757.01,966.66],[758.51,967.01],[759.99,967.44],[761.47,967.96],[762.91,968.57],[764.32,969.26],[765.67,970.04],[766.94,970.91],[768.18,971.89],[769.37,973],[770.5,974.19],[771.55,975.44],[772.52,976.72],[773.38,977.99],[774.05,979.13],[774.6,980.24],[775.51,982.58],[776.45,985.33],[777.27,988],[780.7,1001.21],[781.67,1004.38],[784.46,1013.02],[785.51,1015.77],[786.71,1018.34],[788.13,1020.67],[789.59,1022.55],[791.22,1024.29],[792.96,1025.89],[794.8,1027.36],[796.68,1028.69],[798.58,1029.89],[800.38,1030.87],[802.24,1031.7],[804.15,1032.41],[806.08,1033.05],[811.81,1034.72],[815.55,1035.64],[817.44,1036.03],[821.32,1036.65],[823.45,1036.85],[825.63,1036.92],[830.07,1036.96],[832.31,1037.05],[834.53,1037.26],[839.18,1037.96],[841.53,1038.4],[843.86,1038.93],[846.14,1039.57],[848.36,1040.34],[850.39,1041.25],[852.25,1042.29],[855.96,1044.69],[858.11,1046.02],[860.65,1047.41],[867.12,1050.62],[875.24,1054.52],[884.28,1058.72],[893.5,1062.83],[902.15,1066.46],[909.51,1069.22],[913.23,1070.39],[916.47,1071.21],[925.91,1073.17],[929.79,1074.14],[937.99,1076.47],[947.64,1079.36],[968.84,1085.87],[979.17,1088.97],[988.49,1091.66],[995.5,1093.24],[1002.81,1094.46],[1009.87,1095.58],[1016.18,1096.84],[1021.21,1098.52],[1024.44,1100.88],[1025.47,1102.67],[1026.13,1104.82],[1026.38,1107.09],[1026.2,1109.28],[1025.56,1111.17],[1024.44,1112.55],[1016.96,1113.24],[1003.67,1110.37],[986.9,1105.25],[952.24,1093.51],[939.01,1089.5],[933.08,1088.11],[923.1,1086.12],[918.45,1085.12],[913.6,1083.86],[908.28,1082.13],[900.13,1078.74],[891.27,1074.39],[872.93,1064.71],[864.23,1060.34],[856.35,1056.93],[851.42,1055.13],[846.78,1053.57],[842.35,1052.24],[838.06,1051.13],[833.84,1050.24],[829.61,1049.56],[825.89,1049.13],[822.21,1048.87],[818.58,1048.77],[815.02,1048.85],[811.52,1049.11],[808.1,1049.56],[804.95,1050.18],[801.81,1051],[798.73,1051.98],[795.76,1053.07],[792.93,1054.22],[790.28,1055.39],[788.28,1056.45],[786.41,1057.64],[782.93,1060.04],[781.24,1061.07],[779.52,1061.85],[778.14,1062.3],[776.8,1062.64],[775.47,1062.87],[774.13,1063.02],[772.72,1063.08],[771.23,1063.08],[769.14,1062.94],[766.94,1062.64],[764.64,1062.21],[762.27,1061.66],[757.4,1060.31],[754.35,1059.24],[751.16,1057.88],[744.64,1054.92],[741.43,1053.62],[738.34,1052.63],[735.9,1052.05],[733.58,1051.61],[731.29,1051.28],[728.97,1051.05],[726.53,1050.89],[723.9,1050.79],[719.96,1050.88],[715.59,1051.28],[706.47,1052.29],[702.19,1052.52],[698.4,1052.32],[696.02,1051.92],[693.86,1051.4],[691.84,1050.76],[689.87,1049.98],[687.89,1049.07],[685.8,1048.02],[683.05,1046.46],[680.24,1044.62],[677.4,1042.57],[674.55,1040.37],[671.71,1038.07],[668.9,1035.73],[665.81,1032.95],[662.69,1029.87],[656.53,1023.55],[653.57,1020.66],[650.76,1018.21],[647.13,1015.36],[645.42,1014.12],[643.7,1013.01],[641.92,1012.02],[640.01,1011.14],[637.96,1010.37],[635.91,1009.74],[633.79,1009.24],[631.52,1008.85],[629.01,1008.57],[626.18,1008.38],[619.37,1008.92],[610.77,1010.6],[601.35,1012.64],[592.09,1014.23],[583.95,1014.59],[577.89,1012.94],[574.88,1010.14],[572.73,1006.37],[571.23,1001.89],[570.13,997],[569.19,991.97],[566.97,981.47],[565.92,975.36],[565.09,969.08],[564.5,962.95],[564.22,957.3],[564.27,952.46],[564.64,949.93],[565.3,947.62],[566.77,943.5],[567.21,941.59],[567.18,939.73],[566.73,938.18],[565.99,936.78],[565.04,935.44],[562.86,932.69],[561.81,931.12],[560.39,928.47],[557.24,921.9],[555.64,918.83],[554.08,916.45],[552.64,915.18],[552.04,915.11],[551.45,915.31],[550.31,915.98],[549.75,916.17],[549.18,916.09],[548.01,914.76],[546.89,912.26],[544.64,905.87],[543.43,903.05],[542.09,901.18],[541.23,900.54],[540.32,900.03],[539.39,899.66],[538.45,899.45],[537.53,899.41],[536.64,899.55],[535.61,899.98],[534.65,900.69],[533.71,901.66],[532.75,902.84],[530.64,905.73],[527.79,910.03],[524.52,915.66],[520.98,922.19],[517.32,929.2],[510.27,943],[506.88,949.83],[503.52,956.92],[496.92,971.11],[493.73,977.85],[490.64,984.09],[488.29,988.35],[483.79,995.57],[481.58,999.26],[479.39,1003.5],[477.18,1008.64],[473.03,1021.55],[469.14,1037.34],[465.28,1055.21],[461.22,1074.39],[456.72,1094.11],[444.26,1140.96],[436.26,1173.19],[427.58,1206.23],[418.28,1236.07],[408.41,1258.66],[398,1270],[392.48,1270.99],[386.22,1270.1],[379.84,1267.65],[373.94,1263.94],[369.13,1259.29],[366,1254],[366.09,1238.98],[373.21,1217.88],[384.88,1192.82],[398.59,1165.91],[411.87,1139.27],[422.22,1115.03],[429.13,1094.53],[435.4,1073.82],[441.31,1053.34],[447.13,1033.51],[453.13,1014.77],[459.56,997.53],[464.87,985.53],[470.43,974.28],[476.1,963.66],[487.09,943.78],[492.09,934.27],[495.82,926.82],[512.46,893.18],[521.27,876.16],[526.27,866.27],[531.72,855],[551.79,812.12],[559.1,796.74],[566.42,781.77],[574.39,766],[582.52,750.3],[590.86,734.4],[631.22,657.99],[660.26,603.65],[675.37,575.08],[690.4,546.07],[705,517],[719.47,485.32],[732.93,452.63],[746.31,419.44],[760.51,386.26],[776.43,353.62],[795,322],[820.73,284.56],[851.74,242.89],[884.81,201.85],[916.7,166.28],[944.18,141.04]],
 [[873.25,771.39],[873.33,770.32],[873.49,769.26],[873.75,768.18],[874.11,767.1],[874.57,766.01],[875.14,764.89],[876.28,763.27],[877.79,761.61],[881.28,758.22],[882.95,756.54],[884.34,754.89],[885.23,753.54],[885.96,752.17],[887.3,749.48],[888.04,748.22],[888.94,747.04],[890.05,745.89],[891.31,744.76],[892.65,743.69],[894.01,742.73],[895.31,741.94],[896.51,741.36],[897.93,740.91],[898.61,740.78],[899.92,740.74],[900.57,740.82],[901.21,740.98],[901.82,741.21],[902.43,741.52],[905.43,743.41],[907.8,745.11],[910.24,747.08],[912.63,749.31],[915.15,751.89],[916.32,753.24],[917.34,754.61],[918.15,755.97],[918.69,757.08],[919.15,758.21],[919.51,759.36],[919.75,760.49],[919.85,761.62],[919.77,762.73],[919.43,763.87],[918.84,764.97],[916.43,768.3],[915.72,769.49],[914.27,772.33],[913.56,773.81],[912.9,775.33],[912.35,776.87],[911.93,778.42],[911.66,780.02],[911.51,781.68],[911.46,783.36],[911.56,786.64],[911.79,789.3],[912.64,793.52],[912.74,794.65],[912.82,797.75],[912.79,799.42],[912.66,801.02],[912.38,802.44],[911.93,803.57],[911.51,804.17],[911.01,804.65],[910.44,805.06],[909.82,805.4],[908.41,806.01],[907.27,806.35],[905.97,806.59],[901.66,807.09],[900.3,807.36],[897.8,808.11],[894.17,809.41],[889.95,810.84],[888.96,811.14],[888,811.34],[887.05,811.42],[886.2,811.38],[885.36,811.27],[884.53,811.09],[883.72,810.83],[882.94,810.49],[882.18,810.06],[881.27,809.39],[880.37,808.54],[879.5,807.58],[878.69,806.53],[877.95,805.45],[877.31,804.38],[876.77,803.33],[876.31,802.22],[875.91,801.09],[875.59,799.93],[875.33,798.77],[875.14,797.62],[875.04,796.51],[875.02,795.4],[875.16,793.17],[875.42,790.86],[875.66,789.48],[876.82,785.13],[877.05,783.75],[877.04,782.47],[876.82,781.54],[876.44,780.67],[874.98,778.21],[874.6,777.34],[873.66,774.41],[873.43,773.41],[873.29,772.4]],
 [[1072.48,753.43],[1078.51,757.16],[1080.11,758.89],[1080.22,760.16],[1079.5,761.46],[1078.92,762.82],[1078.49,764.24],[1078.21,765.7],[1078.09,767.18],[1078.12,768.66],[1078.31,770.13],[1078.65,771.57],[1079.15,772.97],[1079.79,774.31],[1080.57,775.57],[1081.47,776.74],[1082.5,777.82],[1083.64,778.77],[1083.05,780.31],[1082.49,782.11],[1082.98,789.03],[1084.24,797.29],[1086.45,804.29],[1083.25,805.74],[1079.54,806.17],[1074.45,804.49],[1072.12,802.74],[1069.1,798.81],[1067.17,793.93],[1067.08,787.93],[1067.76,780.63],[1068,772.85],[1068.26,768.5],[1067.24,763.34],[1066.81,760.61],[1066.46,756.47],[1067.86,754.11],[1070.24,753.46]]
],
isle: [
 [896.24,774.63],
 [896.12,773.88],
 [896.25,773.04],
 [896.55,772.15],
 [896.96,771.23],
 [897.86,769.49],
 [898.9,767.8],
 [899.51,766.98],
 [900.78,765.49],
 [902.19,764.16],
 [902.99,763.57],
 [903.4,763.38],
 [903.81,763.27],
 [904.22,763.25],
 [904.64,763.3],
 [905.49,763.58],
 [906.25,764.08],
 [906.73,764.59],
 [907.2,765.24],
 [907.64,766],
 [908,766.81],
 [908.27,767.63],
 [908.41,768.41],
 [908.4,769.16],
 [908.25,769.93],
 [908,770.7],
 [907.06,773.01],
 [906.16,775.61],
 [905.8,776.43],
 [905.39,777.12],
 [904.9,777.61],
 [904.44,777.85],
 [903.93,778],
 [903.39,778.07],
 [902.82,778.06],
 [901.65,777.88],
 [900.72,777.61],
 [899.65,777.2],
 [898.55,776.67],
 [897.53,776.05],
 [896.72,775.36]
],
bridges: [
 [942.056,467.965,-36,28.51,9.8],
 [995.843,540.474,-36,26.06,11,"日湖北桥"],
 [631,694,0,46,12,"西桥"],
 [565.525,939.406,-26.236,20.624,8.376,null,3],
 [865.668,1054.084,109.071,21.914,12.873,"学德路桥"],
 [888.7,408.6,-40.5,33,9],
 [500.907,942.406,29.366,27.777,8.984,null,1],
 [494.879,953.118,29.366,27.704,5.592,null,2]
],
sports: [
 [632.228,825.462,14.378],
 [661.41,729.402,4.858],
 [576.18,894.766,-23.792],
 [615.39,945.174,-23.123]
],
old: [
 [2,17,[[306,1210],[440.34,959.69],[508.71,832.66],[527,799],[535.53,783.64],[560.61,739.74],[568.82,725.02],[576.94,709.86],[585,694],[593.58,675.49],[601.52,656.63],[617.09,617.51],[625.57,597.08],[635.06,575.94],[646,554],[663.95,521.65],[684.57,487.1],[707.14,451.03],[730.91,414.11],[779.08,340.42],[823.22,272.06],[844.4,239.52],[950,79]],1],
 [2,17,[[844,82],[866.32,95.16],[932.87,135.05],[955.19,148.2],[977.7,161.15],[1000.48,173.81],[1023.86,186.26],[1047.8,198.7],[1071.99,210.98],[1096.38,223.04],[1120.93,234.83],[1145.59,246.28],[1170.29,257.36],[1195,268],[1219.48,278.22],[1244.3,288.34],[1269.28,298.2],[1294.25,307.64],[1319.03,316.49],[1343.45,324.59],[1367.32,331.79],[1388.84,337.49],[1408.16,341.76],[1427.11,345.27],[1445.79,348.24],[1501.32,356.04],[1520,359]],1],
 [2,17,[[907,1241],[914.29,1204.48],[920.64,1167.07],[926.75,1129.44],[933.34,1092.25],[941.1,1056.17],[950.75,1021.86],[963,990],[975.91,964.62],[990.51,940.96],[1006.47,918.6],[1023.45,897.14],[1041.09,876.16],[1059.05,855.25],[1077,834],[1095.99,812.21],[1115.95,791.06],[1157.28,749.43],[1177.88,728.32],[1197.91,706.62],[1217,684],[1236.2,659.8],[1255.47,634.96],[1274.41,609.57],[1292.63,583.71],[1309.73,557.44],[1325.32,530.84],[1339,504],[1349.78,477.96],[1358.74,450.88],[1366.31,423.32],[1372.98,395.8],[1379.17,368.88],[1385.36,343.1],[1392,319],[1402.63,284.91],[1428,207]],1],
 [2,17,[[161,913],[182.76,906.34],[191.41,904.19],[204.17,901.73],[212.58,900.58],[216.69,900.21],[220.46,900],[227.76,899.97],[234.87,900.29],[244.6,901.07],[253.14,902.16],[258.75,903.15],[264.51,904.4],[270.33,905.89],[278.67,908.43],[285.04,910.77],[291.58,913.62],[299.71,917.54],[328.43,932.73],[364.19,951.33],[377.95,958.66],[389.88,965.24],[429.15,987.31]],1],
 [1,6.5,[[850.23,834.48],[857.49,773.19],[859.32,758.87],[861.15,745.86],[862.59,736.88],[865.03,723.51],[869.89,700.23],[870.63,695.28],[871.75,685.72],[872.64,681.12],[874.08,676.66],[876.33,672.35],[880.63,667.31],[886.36,662.81],[893.06,658.61],[900.36,654.37],[907.85,649.76],[915.15,644.46],[923.59,636.72],[933.82,626.32],[944.49,614.74],[955.04,602.63],[964.92,590.67],[973.57,579.54],[979.9,570.66],[983.24,564.99],[985.97,559.42],[990.56,549.14],[992.87,544.69],[995.5,540.88],[997.7,538.57],[999.96,536.69],[1002.29,535.06],[1009.88,530.27],[1014.25,527.1],[1022.43,520.82],[1027.99,516.83],[1032.05,514.17],[1036.78,511.52],[1056.66,501.27],[1064.11,497.7],[1069.76,495.17],[1081.35,490.59],[1099.73,484.17]],0],
 [1,6.5,[[576,694],[646.32,694.04],[664.03,693.8],[686.84,693.2],[701.82,693.13],[717.2,693.63],[753.03,695.52],[778.64,696.2],[806.69,696.57],[817.88,697.14],[823.23,697.66],[844.16,700.41],[848.88,700.91],[852.45,701.12],[860.7,700.85],[863.52,700.88],[866.66,701.17],[881.05,704.06],[893.35,706.82],[906.72,710.48],[919.9,715.23],[931.62,721.29],[940.64,728.84],[946.23,739.42],[947.87,753.74],[946.51,770.4],[943.5,788.41],[940.2,806.75],[937.96,824.4],[938.13,840.19],[940.73,853.24],[944.85,866.12],[954.02,890.86],[957.26,902.44],[958.41,913.32],[957,922.35],[953.94,929.8],[949.66,936.74],[944.6,943.34],[933.83,956.29],[929,963]],0],
 [1,6.5,[[477.13,929.03],[500.91,942.41]],0],
 [1,6.5,[[778.18,836.07],[853,835],[943,834]],0],
 [1,6.5,[[690.38,773.24],[693.95,740.96],[695.91,725.9],[696.86,719.94],[698.51,710.88],[700.31,702.39],[702.52,693.14],[706.16,679.02],[710.45,663.69],[712.74,656.11],[715.08,648.86],[717.3,642.49],[719.56,636.68],[728.78,615.1],[730.58,610.42],[731.54,607.49],[733.52,599.91],[734.3,597.35],[735.34,594.54],[737.34,590.21],[740.8,583.91],[744.99,576.95],[758.58,555.59],[762.29,549.47],[771.73,532.11],[776.67,524.2],[784.46,512.96],[788.74,507.1],[797.26,496.12],[801.18,491.48],[806.17,486.23],[816.14,477],[820.04,473.14],[843.58,448.98],[855.71,437.11],[866.46,427.47],[901.25,397.9]],0],
 [1,6.5,[[730.58,610.42],[777.28,631.8],[800.99,642.2],[825.91,652.37],[876.49,672.1]],0],
 [1,6.5,[[780,959],[776.51,941.27],[768.39,905.3],[764.67,887.47],[761.78,870.02],[760.18,853.15],[760.28,838.16],[762.02,824.53],[764.86,811.1],[771.5,785.56],[774.18,773.82],[775.65,763],[775.79,756.23],[775.43,749.9],[773.54,732.61],[773.37,727.15],[773.7,722.11],[774.25,717.63],[774.99,713.31],[775.9,709.08],[778.15,700.61],[781.21,691.06],[785.54,680.27],[792.25,664.73],[793.85,660.72],[797.97,649.16],[799.29,645.94],[800.99,642.2],[806.22,631.93],[813.33,618.93],[821.56,604.44],[838.27,575.98],[851.17,554.95],[854.57,549.74],[858.15,544.74],[868.82,531.18],[878.84,519.37],[884.04,513.64],[889.15,508.35],[893.72,504.03],[897.94,500.41],[906.47,493.85],[956.61,457.39]],0],
 [1,6.5,[[801.18,491.48],[828.67,514.5],[845.76,529.76],[855.23,537.76],[860.38,541.8],[875.55,552.94],[892.55,564.67],[901.25,570.38],[909.82,575.79],[918.06,580.74],[925.14,584.73],[931.31,587.93],[937.36,590.85],[967,604]],0],
 [1,6.5,[[1009.44,530.59],[1017.95,541.45],[1023.82,549.34],[1037.1,568.06],[1045.25,579.83],[1047.2,582.27],[1051.34,586.52],[1053.75,588.49],[1054.95,589.27],[1057.17,590.25],[1059.06,590.6],[1061.01,590.64],[1063.26,590.53],[1066.71,590.08],[1070.45,589.3],[1073.99,588.39],[1076.68,587.57],[1080.31,586.21],[1086.61,583.42],[1090.62,581.21],[1094.55,578.35],[1103.39,570.96],[1107.29,568.35],[1109.19,567.33],[1112.19,566.05],[1119.1,564.23]],0],
 [1,6.5,[[585,694],[507,659]],0],
 [1,6.5,[[951,737],[955.29,732.71],[959.5,728.16],[972.07,714.25],[976.35,709.96],[980.74,706.07],[985.28,702.71],[990,700],[994.36,698.22],[998.87,696.97],[1003.49,696.13],[1008.19,695.6],[1012.95,695.28],[1027.3,694.53],[1032,694]],0],
 [0,2.1,[[876,674],[886.23,676.2],[907.79,679.5],[918.39,681.34],[928.37,683.79],[937.36,687.22],[945,692],[950.38,698],[954.4,705.46],[957.54,713.83],[963.13,731],[966.54,738.68],[971,745],[976.01,749.1],[981.83,752.17],[988.09,754.64],[994.41,756.94],[1000.42,759.48],[1005.74,762.69],[1010,767],[1013.84,773.42],[1017.12,781.09],[1019.72,789.59],[1021.53,798.46],[1022.43,807.28],[1022.29,815.61],[1021,823],[1018.43,829.23],[1014.54,835.18],[1009.67,840.82],[1004.14,846.15],[998.29,851.13],[987,860],[982.46,863.25],[977.81,866.09],[973.09,868.62],[958.74,875.54],[954,878]],0],
 [0,2.1,[[1048,720],[1047.36,727.36],[1045.97,749.32],[1045.39,756.67],[1044.6,764.05],[1043.5,771.49],[1042,779],[1039.98,787.49],[1037.73,796.13],[1035.21,804.86],[1032.37,813.63],[1029.17,822.38],[1025.58,831.06],[1021.53,839.62],[1017,848],[1011.12,857.21],[1004.37,866.25],[996.97,875.14],[989.11,883.94],[964.73,910.17],[957,919]],0],
 [0,2.1,[[814,985],[817,922],[818.56,885.75],[819.66,856.55],[820.83,815.55],[823,714]],0],
 [0,2.1,[[892,726],[888.52,732.94],[876.83,753.76],[873.46,760.7],[870.82,767.65],[869.18,774.61],[868.57,781.49],[868.49,788.94],[868.96,796.64],[870.04,804.18],[871.78,811.15],[874.24,817.11],[877.48,821.67],[881.7,824.55],[887.53,826.33],[894.53,827.14],[902.1,826.99],[909.65,825.92],[916.61,823.95],[922.36,821.11],[926.73,816.96],[930.35,809.96],[932.97,800.89],[934.57,790.56],[935.14,779.77],[934.64,769.34],[933.06,760.05],[930.45,752.89],[926.86,747.85],[922.09,743.56],[916.46,739.8],[910.31,736.37],[897.76,729.68],[892,726]],0],
 [0,2.1,[[976,539],[980.88,545.04],[996.15,562.73],[1001.1,568.72],[1005.79,574.89],[1010.13,581.29],[1014,588],[1017.73,595.51],[1021.34,603.58],[1024.71,611.99],[1027.74,620.54],[1030.3,629.02],[1032.28,637.23],[1033.55,644.96],[1034,652],[1033.71,656.53],[1032.91,660.77],[1031.71,664.8],[1030.25,668.69],[1025.39,680.08],[1024,684]],0],
 [0,2.1,[[787,562],[793.95,565.49],[801.16,568.72],[815.84,574.9],[823.05,578.13],[830,581.62],[836.56,585.51],[842.6,589.92],[848,595],[852.81,601.04],[856.93,607.8],[860.5,615.12],[863.65,622.86],[866.52,630.89],[871.98,647.23],[874.85,655.26],[878,663]],0],
 [0,2.1,[[779.8,466.47],[776.42,473.71],[766.72,496.29],[763.39,503.62],[759.87,510.62],[756.1,517.12],[752,523],[748.34,527.08],[744.49,530.39],[740.48,533.23],[732.1,538.71],[727.78,541.96],[723.4,545.96],[719,551],[709.45,565.16],[699.39,583.22],[688.95,604.27],[678.24,627.42],[656.46,676.41],[645.64,700.45],[635,723]],0],
 [1,8.3,[[1325.36,486.95],[1316.57,483.53],[1308.6,480.77],[1303.38,479.21],[1299.25,478.28],[1295.31,477.63],[1286.03,476.59],[1260.14,474.5]],0],
 [1,8.3,[[1004.07,209.85],[995,238]],0],
 [1,8.3,[[576,694],[664,694]],0],
 [1,8.3,[[459.7,919.22],[500.91,942.41]],0]
],
paths: [
 [0,6.34,[[957.06,457.99],[949.95,449.07],[945.92,442.99],[941.13,436.41],[936.99,430.37],[933.55,424.84],[923.39,407.21],[917.09,397.72],[912.66,389.94],[910.68,387.36],[910.29,386.65],[910.15,385.85],[910.23,385.04],[910.48,384.27],[911.34,382.9],[915.36,378.85],[919.22,374.67]],0],
 [1,7.83,[[1077.58,406.77],[1085.47,401.02],[1089.01,398.82],[1094,396.32],[1100.44,393.67],[1107.03,391.39],[1115.09,389.16],[1125.96,386.67],[1134.2,385.22],[1146.63,383.54],[1163.27,381.86],[1173,381.19],[1186.94,380.74],[1193.91,380.83],[1200.85,381.43],[1209.11,382.71],[1218.66,384.71]],1],
 [1,6.67,[[1043.75,315.44],[1056.39,349.55],[1066.49,378.62],[1074.64,400.97],[1077.3,408.93],[1079.8,416.94],[1090.42,453.2],[1098.14,478.63],[1103.01,496.15],[1106.86,511.06],[1110.17,524.65],[1119.1,564.23]],1],
 [1,7.716,[[1221.55,318.06],[1220.58,345.92],[1219.61,366.8],[1215.79,436.37],[1213.81,468.36],[1213.56,480.9],[1213.71,510.17],[1213.39,522.7],[1212.38,535.2],[1209.55,558.72]],1],
 [1,5.716,[[1043.75,315.44],[1068.96,307.03],[1075.48,304.51],[1086.95,299.33],[1092.11,297.16],[1098.72,294.88],[1106.77,292.51],[1113.55,290.78],[1119,289.55],[1128.64,287.85],[1132.81,287.36],[1138.39,286.99],[1149.58,286.86],[1157.96,287.15],[1166.33,287.77],[1173.28,288.58],[1182.96,290],[1189.85,291.23],[1196.68,292.76],[1202.04,294.33],[1205.95,295.86],[1209.72,297.7],[1213.32,299.85],[1216.58,302.48],[1218.41,304.6],[1219.16,305.77],[1220.16,308.38],[1220.67,311.13],[1221.55,318.06]],0],
 [1,5.729,[[1221.55,318.06],[1232.47,320.45],[1237.96,321.49],[1260.07,324.85],[1286.27,329.18],[1298.6,331.63],[1313.63,334.89],[1327.2,338.25],[1345.99,343.68],[1348.58,344.73],[1349.81,345.4],[1350.95,346.2],[1351.98,347.15],[1352.83,348.25],[1353.48,349.49],[1353.92,350.81],[1354.2,352.18],[1354.35,353.57],[1354.39,356.36],[1353.76,364.73],[1353.2,375.89],[1351.96,388.41],[1350.15,400.82],[1347.33,415.96],[1344.36,429.63],[1341.21,441.81],[1339.54,447.14],[1337.52,452.35],[1335.71,456.13],[1333.5,459.69],[1331.82,461.91],[1329.95,463.99],[1327.84,465.83],[1321.18,470.93],[1319.14,472.84],[1318.24,473.91],[1316.7,476.23],[1313.52,482.45]],0],
 [1,5.917,[[1218.66,384.71],[1225.39,386.44],[1250.73,393.92],[1262.85,397],[1285.93,402.14],[1325.51,409.82],[1333.62,411.76],[1347.06,415.34]],0],
 [1,6.783,[[1043.74,315.61],[1043.77,311.45],[1043.49,310.09],[1042.96,308.8],[1041.52,306.44],[1038.82,303.27],[1036.7,301.47],[1034.38,299.96],[1030.65,298.1],[1024.21,295.51],[1020.2,294.36],[1016.14,293.46],[1012.02,292.83],[1009.25,292.61],[1000.92,292.85],[996.76,292.66],[992.68,291.82],[986.02,289.87]],1],
 [1,7.937,[[1099.73,484.17],[1116.17,480.85],[1129.93,478.44],[1149.24,475.34],[1163.09,473.45],[1172.81,472.46],[1183.96,471.71],[1197.92,471.12],[1209.09,470.99],[1218.87,471.27],[1231.42,472.08],[1277.38,475.68],[1287.12,476.6],[1294.06,477.44],[1300.93,478.62],[1306.34,480.03],[1315.6,483.18],[1324.71,486.71]],1],
 [1,5.612,[[953.13,459.92],[956.5,457.46],[960.07,455.3],[978.28,445.06],[986.62,440.04],[991.61,437.58],[996.78,435.5],[1011.12,430.15],[1025.11,423.93],[1032.9,420.91],[1054.04,413.89],[1076.62,406.84]],0],
 [1,6.681,[[820.88,604.03],[805.83,632.37],[802.68,638.61],[800.34,643.67],[786.37,680.15],[780.23,694.21],[778.36,699.47],[776.71,704.8],[775.3,710.2],[774.24,715.68],[773.75,719.83],[773.46,725.41],[773.53,732.38],[774.08,743.53],[775.65,763]],0],
 [1,7.11,[[730.58,610.42],[753.7,620.02],[765.18,625],[773.99,629.15],[791.43,637.8],[800.27,641.89],[809.27,645.58],[830.13,653.33],[839.17,656.94],[851.94,662.45],[879.85,674.98]],1],
 [1,7.657,[[666.44,693.74],[691.62,693.16],[705.6,693.19],[715.39,693.52],[740.54,694.75],[769.9,695.91],[783.88,696.33],[807.66,696.69],[818.84,697.18],[827.21,697.85],[845.31,699.63],[862.06,700.7],[867.61,701.36],[871.74,702.13],[877.16,703.51],[894.52,708.94]],1],
 [1,6.491,[[690.38,773.24],[694.75,734.38],[696.09,724.7],[697.71,715.06],[699.63,705.47],[702.49,693.23],[706.33,678.36],[710.1,664.91],[713.76,652.88],[717.34,642.3],[721.77,630.54],[726.07,620.22],[730.14,611.33],[733.29,605.1],[736.69,599],[745.13,584.53]],0],
 [1,7.542,[[861.8,741.67],[866.84,714.31],[869.16,703.43],[870.61,698.06],[871.86,694.08],[873.74,688.84],[875.79,683.67],[878.05,678.59],[880.59,673.64],[882.82,670.12],[886.81,664.42],[888.61,662.3],[890.66,660.42],[897.46,655.59]],0],
 [0,3.827,[[838.13,655.92],[848.31,659.61],[852,661.31],[853.71,662.41],[855.83,664.1],[857.25,665.54],[858.41,667.21],[858.9,668.47],[859,669.14],[858.91,670.49],[858.59,671.8],[856.84,676.92],[853.2,684.94]],0],
 [0,3.338,[[853.2,684.94],[850.33,691.1],[849.29,693.62],[848.69,695.56],[847.82,699.55]],0],
 [0,5.789,[[752.55,696.57],[763.64,667.83]],0],
 [0,4.314,[[708.61,672.22],[721.03,671.53],[732.47,673.04],[734.89,674]],0],
 [0,2.671,[[742.98,676.95],[757.9,682.7]],0],
 [0,2.762,[[731.69,694.32],[736.12,681.18],[736.97,678.97]],0],
 [0,2.723,[[761.89,672.37],[785.79,681.6]],0],
 [0,5.643,[[719.04,636.83],[732.58,642.05]],0],
 [0,5.732,[[807.68,646.8],[803.38,657.94]],0],
 [0,5.732,[[792.95,641.11],[788.65,652.26]],0],
 [0,5.732,[[778.71,678.01],[783.01,666.86]],0],
 [0,5.732,[[793.44,683.69],[797.74,672.55]],0],
 [0,6.838,[[691.53,757.66],[700.49,758.98],[702.75,759.01],[704.99,758.64],[707.65,757.69],[711.16,755.86],[714.52,753.75],[717.56,751.2]],0],
 [0,3.752,[[694.86,730.06],[697.45,732.3],[698.22,733.14],[699.04,734.64],[699.5,736.28],[699.57,737.42],[699.33,738.53],[697.34,741.31],[697.08,741.81],[696.81,742.92],[696.69,744.63],[696.79,745.77],[697.05,746.87],[697.6,747.87],[698.42,748.66],[703.11,751.91],[705.07,753.08],[706.64,753.76],[708.31,754.15],[710.59,754.32],[715.14,753.97]],0],
 [0,4.094,[[713.13,757.86],[712.99,762.4],[713.43,764.04],[714.08,764.97],[715.8,766.45],[718.74,768.18],[721.88,769.52],[725.14,770.52],[727.94,771],[730.21,770.9],[732.97,770.24],[738.9,768.24],[740.56,767.87],[742.26,767.73],[743.96,767.82],[746.21,768.18],[759.5,771.24],[760.64,771.31],[761.76,771.18],[763.26,770.38],[764.05,769.57],[765,768.16],[765.75,766.62],[766.76,763.97],[767.54,760.65],[768.07,756.13],[768.73,744.78],[768.78,736.82],[768.54,731.14],[767.4,723.26],[767.34,721.56],[767.49,719.86],[767.9,718.21],[768.8,716.12],[772.97,709.34]],0],
 [0,3.627,[[748.82,707.45],[743.17,706.88],[738.06,706.6],[727.84,706.41],[722.16,706.47],[718.19,706.73],[709.21,708.15],[700.16,709.01]],0],
 [0,3.365,[[1229.47,523.25],[1223.83,522.02],[1219.52,521.63],[1218.09,521.75],[1216.69,522.09],[1212.72,523.81]],0],
 [0,3.445,[[1301.43,539.95],[1302.84,540.38],[1303.58,540.46],[1304.25,540.18],[1307.37,537.02],[1308.27,535.85],[1309.03,534.58],[1309.56,533.2],[1311.6,526.09],[1314.22,515.3],[1316.95,505.31],[1317.41,502.39],[1317.51,500.17],[1317.25,498.72],[1316.69,497.35],[1315.76,496.22],[1315.14,495.81],[1313.76,495.29],[1310.16,494.42]],0],
 [0,2.924,[[1245.33,481.98],[1240.88,482.1],[1239.43,482.39],[1238.02,482.86],[1236.06,483.91],[1234.87,484.79],[1234.35,485.32],[1233.59,486.59],[1232.75,489.43],[1231.69,496.78],[1229.96,503.99],[1226.32,522.18]],0],
 [1,4.073,[[1302.14,463.23],[1306.15,464.37],[1311.57,465.63],[1314.32,466.03],[1317.09,466.15],[1318.48,466.06],[1319.84,465.79],[1321.16,465.33],[1322.38,464.68],[1323.49,463.84],[1324.43,462.82],[1325.97,460.51],[1327.27,458.05],[1328.33,455.48],[1330.17,450.23],[1338.21,423.61],[1340.84,414.23]],0],
 [1,4.13,[[1265.5,454.68],[1242.95,449.31],[1236.35,447.57],[1232.44,446.37],[1228.73,444.66],[1216.87,437.93]],0],
 [0,3.817,[[1254.43,424.79],[1245.12,422.19],[1242.91,421.96],[1242.17,422.06],[1241.53,422.42],[1240.68,423.63],[1239.2,427.04],[1236.49,435.54],[1232.91,446.11]],0],
 [0,3.286,[[1325.6,439.02],[1333,440.87]],0],
 [0,2.014,[[1345.6,451.19],[1345.12,452.45],[1344.63,452.93],[1344.05,453.26],[1343.38,453.38],[1342.04,453.22],[1340.15,452.46]],0],
 [0,2.071,[[1347.91,427.12],[1354.57,428.55]],0],
 [0,2.329,[[1353.07,400.85],[1355.85,401.36],[1357.01,402.14],[1357.42,402.71],[1357.62,403.38],[1357.62,404.09],[1357.03,406.85]],0],
 [0,2.86,[[1143.17,776.88],[1175.86,743.96],[1184.18,735.34],[1195.45,723.34],[1203.5,714.48],[1210.88,706.02],[1220.02,695.13],[1229.47,683.52],[1249.37,658.23],[1262.19,641.65],[1276.14,623.12],[1288.01,606.77],[1298.73,591.44],[1309.54,575.26],[1318.36,561.35],[1327.21,546.59],[1332.75,536.83],[1338.43,526.29],[1343.21,516.96],[1347.42,508.17],[1351.66,498.61],[1355.64,488.92],[1359.36,479.13],[1362.56,469.94],[1366,459.25],[1369.24,448.51],[1372.45,436.97],[1375.67,424.66],[1379.6,408.67],[1388.39,370.76],[1394.5,345.3]],0],
 [0,2.128,[[1327.23,493.78],[1314.16,488.98],[1314.42,489.39],[1313.82,489.8],[1311.17,491.06],[1310.08,492.01],[1308.67,491.68]],0],
 [0,2.846,[[1222.47,378.33],[1226.51,380.3],[1228.64,381],[1235.3,382.05],[1246.28,384.38],[1258.81,386.63]],0],
 [1,4.827,[[1229.86,389.11],[1230.73,391.74],[1231.04,393.09],[1231.15,395.85],[1230.23,405.5],[1229.11,420.7],[1228.35,427.58],[1227.67,431.68],[1227.06,434.38],[1225.23,441.06]],0],
 [1,8.412,[[901.13,397.94],[909.69,390.79],[921.14,380.52],[935.45,367.19],[945.41,357.42],[968.64,333.25],[972.81,327.66],[977.32,320.59],[979.36,316.93],[981.16,313.15],[982.17,310.55],[983.26,306.5],[984,302.38],[984.96,295.46],[986.01,289.99],[986.19,287.2],[986.42,274.62],[986.81,270.46],[987.4,266.31],[988.56,260.85],[991.08,252.86],[995,238]],1],
 [1,6.577,[[890.96,383.53],[920.28,349.9],[921.77,347.55],[922.32,346.27],[922.58,344.9],[922.6,343.51],[922.39,342.13],[921.93,340.81],[921.21,339.63],[919.4,337.52],[917.38,335.58],[904.59,324.75],[876.19,300.07]],0],
 [1,7.274,[[905.06,367.31],[920.65,380.87]],1],
 [1,4.778,[[904.72,324.87],[932.86,292.49],[935.43,289.24],[936.68,288.76],[937.97,289.22],[939.13,289.98],[948.47,298.22],[962.53,309.44],[966.99,312.71],[973.94,317.26]],0],
 [1,4.494,[[876.19,300.07],[920.26,249.37],[932.93,234.41],[935.82,231.36],[938.88,228.49],[941.07,226.76],[942.3,226.09],[943.63,225.68],[945.02,225.54],[946.42,225.66],[947.76,226.02],[949.01,226.65],[950.13,227.5],[955.24,232.26],[966.79,244.47],[971.79,249.39],[977.09,253.92],[988.14,262.52]],0],
 [1,4.342,[[988.14,262.52],[984.3,260.83],[975.52,256.51],[972.96,255.39],[970.34,254.44],[967.61,253.85],[966.19,253.8],[964.83,254.01],[963.52,254.47],[961.14,255.92],[955.78,260.4],[943.94,272.28],[938.18,278.36],[935.41,281.51],[934.58,282.63],[933.92,283.86],[933.73,285.22],[934.5,286.36],[936.69,288.09]],0],
 [0,3.018,[[1072.66,347.38],[1068.27,348.32],[1056.7,351.45]],0],
 [0,3.018,[[1076.8,362.79],[1072.66,364.14],[1062.83,366.75]],0],
 [0,2.511,[[1191.86,320.72],[1195.54,321.14],[1197.02,321.09],[1197.68,320.76],[1198.1,320.16],[1198.32,319.46],[1198.85,314.29],[1198.78,310.59],[1198.32,308.42],[1196.41,303.6]],0],
 [0,3.201,[[1196.54,356.41],[1220.09,356.83]],0],
 [0,2.922,[[1162.33,329.9],[1182.47,330.2],[1184.71,330.38],[1187.63,331],[1189.02,331.51],[1190.3,332.28],[1191.42,333.26],[1192.4,334.39],[1193.2,335.65],[1193.48,336.34],[1193.64,337.07],[1193.71,338.56],[1193.59,340.04],[1193.4,340.77],[1193.1,341.45],[1192.25,342.68],[1191.24,343.77],[1190.08,344.71],[1188.78,345.43],[1187.36,345.9],[1184.42,346.41],[1182.19,346.51],[1162.04,346.1]],0],
 [0,3.799,[[1162.35,328.57],[1162.01,347.41]],0],
 [0,3.119,[[1193.71,338.56],[1221.15,339.05]],0],
 [0,1.676,[[1190.81,344.12],[1192.64,347.32],[1193.7,348.34],[1194.35,348.69],[1196.48,349.26],[1200.88,349.76],[1206.05,349.63],[1206.77,349.79],[1207.4,350.15],[1207.78,350.77],[1207.91,352.24],[1207.35,356.63]],0],
 [0,4.107,[[1047.61,326.42],[1076.14,315.2],[1086.72,311.5],[1090.32,310.48],[1093.97,309.68],[1099.89,308.82],[1106.6,308.44],[1111.08,308.64],[1123.74,309.87],[1126.72,309.89],[1129.71,309.7],[1133.41,309.21],[1139.29,308.11],[1150.15,305.31],[1154.54,304.35],[1162.66,303.14],[1170.12,302.59],[1176.84,302.71],[1183.54,303.39],[1191.63,304.86],[1194.53,305.59],[1197.37,306.52],[1199.43,307.4],[1201.38,308.5],[1203.22,309.79],[1205.49,311.73],[1207.07,313.33],[1207.97,314.51],[1210.47,319.11],[1211.46,320.22],[1212.08,320.64],[1213.47,321.18],[1214.95,321.41],[1221.67,321.48]],0],
 [0,5.299,[[1137.03,314.24],[1136.35,308.71]],0],
 [1,4.62,[[1052.45,323.91],[1057.31,326.33],[1058.6,326.74],[1059.95,326.87],[1061.29,326.68],[1062.58,326.27],[1066.37,324.79],[1069.03,324.25],[1071.72,324.04],[1073.05,324.29],[1074.21,324.98],[1076.93,328.01]],0],
 [1,4.61,[[1219.97,322.19],[1215.34,325.23],[1214.06,325.76],[1212.71,326.07],[1211.33,326.21],[1208.56,326.19],[1200.28,325.5]],0],
 [1,2.215,[[1101.14,474.13],[1108.06,473.12],[1146.61,466],[1153.53,464.93],[1160.5,464.3],[1173.07,463.56],[1182.87,463.73],[1194.07,463.69]],0],
 [1,5.245,[[1119.1,564.23],[1124.62,563.32],[1127.41,563.16],[1130.19,563.4],[1132.94,563.82],[1141.18,565.42],[1145.33,566.01],[1149.51,566.31],[1160.68,566.75],[1166.26,566.65],[1170.44,566.27],[1173.18,565.8],[1177.23,564.72],[1186.58,561.8],[1192,560.47],[1196.11,559.63],[1198.88,559.2],[1203.04,558.8],[1210.02,558.74],[1216.99,559.25],[1233.65,561.14],[1241.96,562.27],[1251.61,563.85],[1257.1,564.91],[1262.54,566.13],[1277.26,570.62],[1279.97,571.32],[1282.77,571.79],[1285.5,571.91],[1289.66,571.43],[1292.39,570.83],[1297.71,569.14]],0],
 [1,2.384,[[1138.06,485.92],[1128.56,487.07],[1123.15,487.88],[1115.08,489.36],[1107.05,491.05]],0],
 [1,2.432,[[1107.17,491.02],[1106.24,491.76],[1106.06,492.97],[1106.61,495.37]],0],
 [1,2.384,[[1165.97,481.35],[1178.42,479.84],[1206.2,477.65]],0],
 [1,2.316,[[1205.1,477.8],[1207.77,477.88],[1209,478.41],[1209.98,479.3],[1211.11,481.73]],0],
 [0,3.496,[[1108.73,521.06],[1119.27,518.5],[1124.11,517.04]],0],
 [0,2.892,[[1192.48,522.84],[1202.06,523.45],[1213.13,523.85]],0],
 [1,6.331,[[1213.44,494.27],[1209.55,494.12],[1205.66,494.17],[1204.39,494.4],[1203.21,494.94],[1202.19,495.73],[1201.37,496.74],[1200.86,497.92],[1200.54,499.18],[1200.49,500.48]],0],
 [1,6.948,[[1004.2,534.32],[1014.37,527.01],[1023.22,520.26],[1031.22,514.69],[1039.73,509.96],[1059.57,499.84],[1070.98,494.66],[1083.96,489.64],[1099.73,484.17]],1],
 [1,6.724,[[1009.44,530.59],[998.75,516.05],[967.85,473.26],[956.61,457.39]],1],
 [0,2.777,[[1034.8,500.15],[1032.58,500.19],[1031.85,500.34],[1029.85,501.28],[1017.7,509.78],[1014.49,511.63],[1013.08,512.08],[1012.34,512.11],[1010.88,511.91],[1009.47,511.45],[1008.17,510.75],[1007.03,509.8],[1005.56,508.14],[1004.73,506.9],[1002.22,502.36],[998.08,497.13],[994.26,491.66]],0],
 [0,2.777,[[1051.84,491.91],[1053.24,490.2],[1053.81,489.73],[1055.79,488.74],[1069.95,484.51],[1073.4,483.18],[1075.28,482.03],[1076.6,480.26],[1077.15,478.89],[1077.3,478.16],[1077.19,476.7],[1073.88,467.68],[1072.36,461.2],[1070.45,454.83]],0],
 [0,0.546,[[1008.2,476.28],[1000.51,481.82],[998.55,482.78],[997.16,483.22],[994.99,483.45],[993.55,483.26],[992.89,482.96],[991.14,481.65],[987.89,480]],0],
 [0,0.546,[[1052.69,455.38],[1061.86,452.78],[1063.83,451.82],[1065.05,451],[1066.55,449.4],[1067.3,448.15],[1068.56,441.68]],0],
 [0,2.741,[[1012.27,436.89],[1008.92,438.55],[1006.97,439.66],[1000.09,444.18],[995.87,447.28],[987.11,454.29],[977.34,461.22]],0],
 [0,2.741,[[1016.25,434.96],[1019.63,433.36],[1021.72,432.53],[1029.53,429.94],[1034.59,428.56],[1045.53,426.05],[1057.02,422.71]],0],
 [1,5.581,[[1009.44,530.59],[1018.01,541.53],[1023,548.2],[1035.88,566.31],[1043.73,577.77],[1046.24,581.1],[1048.99,584.22],[1052,587.11],[1054.2,588.8],[1056.66,590.08],[1057.99,590.45],[1060.76,590.65],[1063.53,590.51],[1066.28,590.15],[1070.37,589.32],[1074.4,588.27],[1077.05,587.45],[1080.94,585.95],[1087.27,583.09],[1090.89,581.04],[1094.25,578.59],[1102.77,571.44],[1105.05,569.76],[1107.36,568.32],[1109.82,567.03],[1112.39,565.98],[1119.1,564.23]],0],
 [1,4.856,[[1033.82,512.07],[1034.37,516.22],[1035.03,518.94],[1036.7,524.28],[1038.09,529.69],[1038.54,531.01],[1039.82,533.49],[1041.44,535.77],[1043.21,537.93],[1047.14,541.91],[1049.01,543.99],[1052.3,548.51],[1054.08,550.66],[1055.09,551.62],[1056.25,552.4],[1057.56,552.88],[1075.55,555.43],[1079.73,555.75],[1081.12,555.7],[1082.46,555.33],[1083.69,554.66],[1087.07,552.18],[1091.38,548.61],[1094.76,546.14],[1097.08,544.58],[1099.56,543.3],[1102.25,542.55],[1107.81,541.93],[1114.64,540.47]],0],
 [1,4.63,[[1036.74,524.41],[1034.93,527.82],[1032.94,531.14],[1032.1,533.56],[1031.96,534.84],[1032.04,536.13],[1032.36,537.37],[1032.88,538.55]],0],
 [0,2.377,[[1007.06,377.27],[1007.52,378.69],[1007.6,379.43],[1007.5,380.91],[1006.8,383.03],[1005.24,385.56],[1003.24,387.76],[1000.96,389.67],[998.47,391.31],[995.17,393.01],[991.68,394.33],[988.8,395.08],[985.12,395.59],[982.14,395.57],[979.21,395.04],[977.16,394.18],[975.41,392.8],[974.58,391.58],[974.12,390.16],[974.04,389.43],[974.14,387.94],[974.83,385.82],[976.39,383.29],[978.4,381.09],[980.68,379.18],[983.16,377.54],[986.47,375.84],[989.95,374.52],[992.83,373.77],[996.52,373.26],[999.49,373.28],[1002.42,373.81],[1004.48,374.67],[1005.7,375.52],[1006.22,376.05],[1007.06,377.27]],0],
 [0,2.384,[[974.59,391.61],[1007.01,377.28]],0],
 [0,2.741,[[986.32,374.27],[990.83,384.44],[993.92,392.78],[994.88,394.79],[997.08,398.65]],0],
 [0,2.217,[[991.4,366.66],[998.11,366.23],[1000.34,366.43],[1002.55,366.82],[1004.72,367.4],[1006.79,368.25],[1008.05,369.05],[1009.69,370.57],[1011.46,372.97],[1012.48,374.97],[1013.19,377.09],[1013.53,379.3],[1013.38,381.54],[1012.57,384.41],[1011.91,385.74],[1010.2,388.2]],0],
 [0,2.331,[[1005.42,384.49],[1010.11,386.77],[1016.35,389.24],[1018.54,389.66],[1021.49,389.25]],0],
 [0,2.243,[[1018.99,389.36],[1025.59,389.07],[1029.22,388.54],[1043.96,384],[1049.48,382.01]],0],
 [0,2.657,[[965.73,400.27],[968.82,397.12],[971.02,394.18],[972.12,393.21],[974.59,391.61]],0],
 [0,3.163,[[938.06,418.55],[947.85,413.15],[954.82,408.82],[956.65,407.54],[958.38,406.12],[959.36,405],[960.64,403.17],[961.66,402.09],[962.95,401.34],[965.73,400.27]],0],
 [0,4.751,[[933.25,424.13],[935.02,422.76],[936.1,421.73],[938.06,418.55]],0],
 [0,4.236,[[926.99,413.53],[930.31,412.07],[931.73,411.88],[932.43,412.07],[933.65,412.85],[935.21,414.36],[938.06,418.55]],0],
 [0,2.771,[[944.8,441.29],[950.48,437.78]],0],
 [0,3.82,[[971.33,344.23],[974.85,351.8]],0],
 [1,5.016,[[988.13,262.51],[995.83,265.45],[1020.89,276.68],[1024.54,278.58],[1030.37,282.21]],0],
 [1,6.378,[[1022.45,294.96],[1026.6,286.13],[1029.37,281.3]],0],
 [1,4.329,[[997.73,228.97],[1006.53,232.88],[1023.99,241.46],[1058.02,257.02],[1061.68,258.97],[1062.68,259.9],[1063.14,261.2],[1063.07,262.58],[1062.59,263.87],[1042.62,308.06]],0],
 [1,8.319,[[995,238],[1002.91,213.3]],1],
 [0,2.523,[[1010.71,236.21],[1009.97,238.38]],0],
 [0,2.277,[[1018.89,239.28],[1016.67,244.22]],0],
 [0,2.136,[[1048.52,252.45],[1046.26,257.54]],0],
 [1,4.008,[[1063.64,261.17],[1066.37,261.57],[1067.57,262.2],[1068.11,263.45],[1068.16,264.83],[1067.93,266.18],[1066.98,268.78],[1063.51,276.3],[1058.2,289.05],[1057.04,291.55],[1055.7,293.96],[1054.93,295.11],[1053.13,297.21],[1051.96,297.88],[1050.64,297.54],[1048.17,296.3]],0],
 [1,7.583,[[801.18,491.48],[817.23,475.95],[831.45,460.59],[837.29,454.58],[843.25,448.7],[856.55,436.36],[876.61,419.02]],1],
 [1,6.833,[[860.38,541.8],[871.94,527.79],[877.38,521.41],[885.79,512.06],[892.58,505.03],[902.06,496.76],[904.41,495.26],[906.91,494.01],[909.23,492.47],[913.69,489.1],[919.1,484.68],[931.58,475.7]],1],
 [1,5.952,[[801.18,491.48],[814.89,503.21],[828.92,514.54],[844.46,528.39],[860.38,541.8]],0],
 [1,5.226,[[842.74,449.33],[849.82,457.86],[857.38,465.97],[877.42,488.94],[891.63,505.95]],0],
 [1,2.78,[[846.63,453.08],[850.3,451.1],[853.65,448.62],[879.95,425.95],[881.06,425.12],[882.33,424.57],[883.7,424.63],[884.85,425.38],[885.81,426.39],[922.83,467.83],[924.5,470.04],[925.11,471.28],[925.21,472.66],[924.81,473.98],[923.9,475.02],[918.67,479.58],[908.99,487.49],[890.29,504.09]],0],
 [1,3.639,[[851.87,440.91],[848.88,438.01],[848.25,436.78],[848.25,435.41],[849.03,434.28],[860.94,422.56],[862.85,420.56],[863.59,419.39],[863.91,418.04],[863.82,416.66],[863.25,415.39],[861.57,413.19],[858.73,410.12],[853.72,405.3],[852.63,404.44],[851.36,403.89],[849.98,403.8],[848.72,404.35],[845.5,407.01],[833.46,418.57]],0],
 [0,2.196,[[822.93,454.85],[820.56,456.61],[819.86,456.82],[819.13,456.72],[818.47,456.4],[816.73,455.03],[814.23,452.32],[810.98,448.3],[810.21,447.04],[809.97,446.35],[809.98,445.61],[810.3,444.95],[812.16,442.66],[821.73,433.44]],0],
 [0,1.168,[[790.79,438.76],[796.67,438.98],[798.13,438.88],[799.56,438.52],[800.78,437.71],[803.18,434.93],[803.75,434.46],[804.43,434.21],[805.15,434.31],[806.39,435.09],[807.45,436.11],[810.84,439.99],[813.3,441.59]],0],
 [0,1.272,[[801.85,490.94],[797.61,486.73],[787.03,477.25],[783.41,473.48],[781.59,471.09],[780.5,469.14],[779.85,466.95],[779.85,465.53],[780.27,464.11],[781.43,462.19],[782.9,460.5],[788.24,455.26],[789.18,454.1],[789.97,452.83],[790.49,451.44],[790.84,449.23],[790.83,446.99],[790.49,442.52],[790.55,440.28],[791.13,437.35],[792.25,433.8],[796.83,421.95],[800.41,413.73],[802.46,409.75],[807.5,400.6],[808.77,398.75],[809.79,397.66],[810.94,396.72],[812.87,395.58],[814.9,394.63],[821.84,391.84],[828.95,387.75],[831.74,386.68],[833.18,386.29],[834.66,386.2],[836.11,386.52],[837.43,387.21],[838.65,388.09],[844.7,393.66],[846.51,395.07],[848.39,396.17],[853.09,398.46],[855.02,399.59],[857.53,401.21],[859.26,402.62],[864.71,408.79],[865.82,409.76],[868.84,411.97],[869.94,412.98],[870.37,413.59],[870.63,414.28],[870.93,415.74],[871.22,416.41],[872.06,417.67],[874.88,421.15]],0],
 [0,3.098,[[986.15,698.86],[982.24,704.33],[980.2,708.3],[979.16,711.1],[978.57,713.25],[978.05,716.19],[977.88,718.42],[977.97,721.4],[978.29,723.62],[978.84,725.78],[979.63,727.87],[980.68,729.85],[981.98,731.67],[983.53,733.28],[985.29,734.65],[987.25,735.74],[989.34,736.53],[991.52,737.01],[993.75,737.19],[995.98,737.09],[998.19,736.72],[1000.34,736.11],[1003.1,734.98],[1005.06,733.91],[1007.53,732.23],[1009.25,730.8],[1011.37,728.7],[1012.82,727],[1014.55,724.58],[1017.73,718.66]],0],
 [0,1.113,[[978.86,727.08],[976.16,728.34],[975.44,728.54],[973.96,728.46],[972.57,727.93],[966.03,724.34],[964.19,723.06],[963.22,721.95],[962.3,719.11],[961.95,718.46],[961.28,718.2],[959.91,718.75],[956.99,721.07],[955.93,722.12],[954.09,724.46],[952.95,725.42],[951.55,725.9],[947.83,726.17],[946.4,726.56],[945.12,727.32],[943.98,728.28],[940.28,731.97]],0],
 [0,1.113,[[961.47,718.54],[963.13,726.53],[964.61,731.51],[965.76,734.24],[966.56,735.49],[968.12,737.07],[971.7,739.72],[973.59,740.89],[974.13,741.4],[974.48,742.05],[974.57,742.78],[974.45,745],[974.61,745.72],[975.33,747.02],[976.79,748.7],[978.46,750.17],[980.26,751.47],[982.83,752.95],[985.51,754.23],[988.97,755.56],[995.52,756.89],[998.27,757.98],[1000.82,759.49],[1012.52,767.36]],0],
 [0,1.113,[[1004.01,735.37],[1005.69,740.22],[1006.59,742.23],[1007.42,743.44],[1009.42,745.59],[1010.07,746.9],[1010.23,748.35],[1010.11,749.81],[1008.93,753.28],[1008.77,754.73],[1009.18,756.14],[1010.58,758.72],[1011.12,760.08],[1013.11,767.9]],0],
 [0,1.113,[[1012.59,767.4],[1015.46,766.54],[1016.94,766.36],[1019.18,766.52],[1022.12,767.09],[1024.25,767.77],[1026.25,768.79],[1027.42,769.71],[1028.91,771.39],[1030.42,773.97],[1031.41,776.79],[1031.95,779.73],[1033.04,788.65],[1034.26,795.27],[1035.28,798.86],[1036.57,801.56],[1038.22,804.06],[1041.39,808.23],[1045.81,813.31]],0],
 [0,1.113,[[1012.59,767.41],[1012.67,768.89],[1012.36,770.34],[1009.65,774.78],[1008.71,776.8],[1008.44,778.26],[1008.11,781.97],[1007.09,784.76],[1004.44,790.09],[1000.36,798.86],[998.85,801.43],[995.11,806.99]],0],
 [0,1.113,[[1012.55,769.81],[1015.49,774.08],[1016.15,775.4],[1016.58,776.81],[1017.16,783.44],[1018.57,789.94],[1018.65,791.42],[1018.49,793.63],[1017.79,797.26],[1016.58,801.54],[1015.15,805.74],[1013.71,809.14],[1012.35,811.77],[1011.16,813.64],[1006.19,820.09]],0],
 [1,6.381,[[820.88,604.29],[832.4,585.17],[844.82,564.97],[850.91,555.61],[860.38,541.8]],0],
 [1,6.279,[[860.38,541.8],[879.52,555.87],[888.62,562.35],[894.44,566.2],[906.26,573.64],[911.98,577.64],[916.36,581.12],[920.5,584.86],[923.3,587.98],[926.56,592.52]],0],
 [0,1.483,[[874.25,700.94],[878.22,697.61],[884.78,690.49],[889.02,686.34],[892.57,683.66],[895.89,682],[898.74,681.2],[902.44,680.92],[906.89,681.11],[914.24,682.21],[918.68,682.59],[924.61,682.43],[927.57,682.11],[929.76,681.71],[932.63,680.94],[936.82,679.44],[939.56,678.3],[942.2,676.93],[944.05,675.68],[945.74,674.24],[946.77,673.17],[949.09,670.27]],0],
 [0,1.483,[[909.06,681.33],[905.62,678.53],[904.77,677.32],[904.29,675.93],[904.2,674.46],[904.34,673.74],[906.1,668.88]],0],
 [1,6.595,[[745.13,584.53],[754.63,567.47],[764.4,548.98],[769.29,540.52],[779.29,523.76],[785.11,514.25],[791.93,503.71],[795.17,499.17],[801.18,491.48]],0],
 [0,1.367,[[657.38,694.05],[657.58,688.07],[657.82,685.84],[658.28,684.42],[659.18,682.37],[659.58,680.93],[659.87,676.46],[660.13,674.98],[660.87,672.88],[661.87,670.86],[683.55,635.91],[686.84,630.92],[693.73,621.13],[696.61,616.76],[698.8,612.85],[702.3,605.41],[704.9,600.87],[716.64,581.75],[719.13,578.02],[723.5,571.96],[726.33,567.55],[740.75,543.07],[744.79,535.9],[748.28,529.29],[755.97,513.86],[768.61,489.29],[779.8,466.47]],0],
 [0,1.367,[[730.58,610.41],[724.86,607.19],[718.35,603.89],[711.73,600.82],[706.32,598.65]],0],
 [1,5.778,[[775.64,763],[774.6,772.72],[773.82,778.25],[771.1,791.92],[765.35,819.27],[764.72,823.41],[764.27,828.97],[764.23,831.77],[764.67,837.32],[765.12,847.09],[765.41,862.45],[765.65,868.03],[766.11,874.99],[766.95,881.92],[767.75,886.03],[769.04,890.01],[771.35,895.09],[774.66,901.23],[776.84,906.37],[777.85,910.43],[778.25,913.2],[778.45,915.98],[778.35,920.17],[778,922.93],[777.41,925.66],[775.45,932.36],[770.09,946.76],[769.21,949.41],[768.62,952.13],[768.39,954.91],[768.67,957.68],[769.46,960.36],[770.71,962.85],[772.52,964.97],[774.62,966.81],[776.99,968.27],[778.29,968.79],[780.99,969.5],[782.38,969.61],[783.77,969.55]],0],
 [0,1.422,[[758.31,862.04],[758.81,881.19],[759.08,882.63],[760.52,886.02],[760.67,886.74],[760.73,888.95]],0],
 [1,4.852,[[664.01,881.35],[661.74,884.87],[661.11,886.11],[660.18,888.74],[659.36,892.84],[659.1,897.02],[659.51,908.18],[660.17,934.68],[660.69,938.84],[661.12,940.16],[661.83,941.36],[662.73,942.42],[663.8,943.32],[665.02,943.99],[666.35,944.42],[671.78,945.7],[677.28,946.64],[681.45,946.97],[688.43,946.94],[695.4,946.64],[702.33,945.83],[707.82,944.78],[711.83,943.58],[715.66,941.92],[719.24,939.75],[721.28,937.86],[722.89,935.58],[724.05,933.05],[724.38,931.69],[724.43,927.51]],0],
 [0,3.166,[[669.6,944.92],[675.65,946.27]],0],
 [0,1.652,[[670.2,952.04],[676.16,951.55],[681.38,951.58],[688.09,952.16],[701.45,953.74],[706.58,954.73],[710.2,955.71],[712.28,956.52],[716.33,958.44],[721.83,960.79],[723.97,961.45],[726.18,961.77],[732.16,961.77],[738.13,961.53],[745.61,961.63],[750.03,960.9],[752.26,960.78],[755.24,961.06],[760.31,962.32],[762.52,962.71],[764.01,962.8],[765.49,962.59],[766.92,962.17],[770.32,960.61]],0],
 [0,1.698,[[688.91,946.98],[689.11,952.27]],0],
 [0,1.83,[[681.79,942.78],[689.67,942.76],[696.83,942.5]],0],
 [0,2.048,[[689.26,942.69],[688.91,946.24]],0],
 [0,1.732,[[718.71,853.12],[719.13,837.47]],0],
 [0,1.848,[[718.71,853.14],[748.34,852.42]],0],
 [0,1.829,[[670.85,903.67],[668.75,903.22],[666.63,903.04],[659.5,903.29]],0],
 [0,1.651,[[671.57,933.27],[669.95,931.74],[669.3,931.39],[668.58,931.22],[665.61,931.09],[660.42,931.2]],0],
 [0,1.66,[[670.39,891.18],[671.92,945.69]],0],
 [0,1.492,[[736.47,920.83],[742.33,925.48],[743.36,926.57],[743.78,927.19],[744.03,927.89],[743.99,928.63],[743.67,929.3],[741.07,931.99],[740.16,933.17],[738.81,935.84],[737.8,938.66],[737.16,941.58],[736.87,944.56],[736.96,947.55],[737.45,950.5],[737.91,951.93],[738.83,953.98],[739.96,955.91],[740.84,957.12],[741.84,958.24],[743.52,959.72],[744.77,960.53],[746.78,961.55]],0],
 [0,1.466,[[744.05,928.05],[749.13,924.89],[751.84,923.62],[756.1,922.23],[759.78,921.6],[763.52,921.52],[767.98,921.98],[772.31,923.11],[777.18,925.03]],0],
 [1,5.851,[[745.89,901.51],[756.84,900.66],[762.29,900.02],[766.4,899.77],[770.51,899.83],[774.54,900.68]],0],
 [1,3.538,[[781.38,969.56],[784.15,969.56],[786.9,969.34],[804.73,966.86],[807.44,966.32],[810.11,965.59],[812.69,964.59],[813.92,963.95],[815.09,963.21],[817.25,961.48],[819.19,959.52],[820.96,957.39],[825.14,951.87],[827.52,948.47],[829.01,946.14],[832.4,940.1],[833.91,937.79],[836.45,934.5],[838.4,932.54],[839.5,931.7],[846.46,927.16],[848.88,925.82],[850.15,925.28],[851.46,924.85],[855.5,923.9],[862.33,922.74]],0],
 [1,7.424,[[848.02,834],[850.64,859.05],[852.51,872.92],[857.75,900.41],[865.51,938.81],[867.04,948.49],[869.22,965.14],[870.29,974.87],[871.1,987.44],[871.34,995.83],[871.44,1016.82]],0],
 [1,5.877,[[764.61,836.33],[843.98,834.13],[874.6,833.01]],0],
 [0,2.215,[[764.61,836.33],[849.23,925.66]],0],
 [0,1.83,[[782.06,980.2],[789.66,983.31],[811.25,991.62],[820.39,994.88],[827.52,997.06],[835.49,999.02],[843.57,1000.46],[848.77,1001.01],[859.2,1001.69]],0],
 [0,1.493,[[781.38,969.56],[782.09,973.99],[782,979.97],[782.09,982.96],[782.41,986.68],[782.95,990.38],[783.58,993.31],[785.14,998.3],[786.5,1003.36],[788.02,1007.58],[789.59,1010.97],[791.42,1014.22],[794.85,1019.13],[797.18,1022.05],[798.8,1023.6],[800.62,1024.91],[803.22,1026.38],[805.94,1027.63],[808.79,1028.54],[811.74,1029.01],[815.48,1029.15],[819.21,1028.98],[822.17,1028.57],[825.06,1027.81],[827.87,1026.78],[831.26,1025.21],[834.5,1023.35],[837.6,1021.26],[840.01,1019.48],[842.28,1017.53],[843.32,1016.42],[844.15,1015.21],[847.94,1007.91],[849.17,1006.04],[850.2,1004.96],[851.37,1004.02],[852.64,1003.25],[854.01,1002.64],[856.18,1002.08],[858.4,1001.77],[862.13,1001.47],[864.37,1001.53],[865.84,1001.77],[867.27,1002.22],[871.41,1003.96]],0],
 [0,1.542,[[562.85,1009.18],[568.17,1013.31],[571.34,1015.31],[573.97,1016.75],[576.69,1017.99],[579.51,1019.01],[581.67,1019.55],[584.66,1019.95],[589.15,1020.05],[592.87,1019.67],[606.15,1017.32],[609.07,1016.66],[614.84,1015.06],[620.02,1014.3],[624.51,1014.04],[628.25,1014.07],[631.21,1014.48],[634.08,1015.35],[638.91,1017.41],[644.96,1020.37],[648.14,1022.34],[651.12,1024.6],[653.27,1026.56],[654.86,1028.23],[661.45,1036.44],[665.47,1040.87],[669.19,1044.56],[672.67,1047.4],[677.01,1050.33],[681.54,1052.98],[686.3,1055.17],[689.88,1056.25],[692.83,1056.72],[696.57,1056.94],[703.28,1056.35],[707.75,1056.45],[715.97,1057.4],[727.05,1059.15],[733.61,1060.72],[739.34,1062.47],[742.14,1063.55],[749.63,1066.97],[756,1069.18],[761.11,1070.52],[763.28,1070.9],[765.51,1071.1],[768.5,1070.99],[777.38,1069.57],[781.04,1068.8],[782.47,1068.35],[783.78,1067.65],[785.54,1066.23],[787.68,1064.13],[789.05,1062.36],[789.6,1061.89],[790.96,1061.22],[792.4,1060.79],[796.08,1060.15],[799.83,1060.02],[800.56,1060.13],[801.26,1060.41],[802.54,1061.19]],0],
 [1,8.173,[[474.82,1108.62],[474.53,1109.99],[474.44,1111.38],[474.65,1112.76],[475.1,1114.09],[475.83,1115.27],[477.82,1117.23],[478.98,1118],[480.22,1118.58],[481.59,1119],[484.34,1119.49],[488.51,1119.81],[618.54,1121.71],[664.68,1122.72],[682.84,1122.9],[770.95,1121.83],[775.13,1121.64],[779.31,1121.24],[783.45,1120.61],[787.57,1119.8],[795.72,1117.83],[803.72,1115.3],[810.24,1112.77],[812.75,1111.56],[815.19,1110.2],[826.92,1102.58],[831.49,1099.35],[835.95,1095.98],[840.31,1092.47],[843.46,1089.68],[846.44,1086.75],[849.29,1083.67],[853.76,1078.3],[857.84,1072.62],[860.57,1067.75],[862.78,1062.62],[868.74,1045.44],[870.21,1040.04],[871.19,1034.54],[871.6,1024.76]],0],
 [1,7.965,[[871.53,1026.31],[945.55,1051.32]],0],
 [0,2.103,[[469.7,1107.64],[469.23,1110.41],[469.43,1113.23],[470.17,1115.82],[470.59,1116.74],[471.65,1118.39],[473.84,1120.69],[475.05,1121.67],[476.47,1122.57],[479.44,1123.81],[482.8,1124.54],[485.81,1124.89],[489.3,1125.04],[603.01,1126.73]],0],
 [0,1.831,[[480.84,1113.18],[481.89,1113.81],[483.48,1114.25],[486.16,1114.62],[489,1114.77],[619.65,1116.67],[671.95,1117.79],[692.61,1117.79],[730.81,1117.19],[770.45,1116.78],[776.01,1116.51],[780.93,1115.91],[786.43,1114.88],[793.45,1113.22],[799.28,1111.47],[806.05,1109.06],[810.03,1107.28],[813.8,1105.13]],0],
 [0,1.831,[[822.61,1099.42],[828.56,1095.26],[834.75,1090.52],[839.02,1086.93],[842.97,1083.1],[847.7,1077.79],[851.76,1072.61],[854.68,1068.14],[856.84,1063.83]],0],
 [0,2.169,[[618.44,1126.95],[662.7,1127.93],[680.91,1128.14],[769.59,1127.1],[775.15,1126.9],[780.28,1126.41],[785.86,1125.5],[792.86,1123.98],[798.8,1122.41],[805.12,1120.36],[810.39,1118.4],[814.67,1116.47],[818.76,1114.17],[826.06,1109.45],[831.5,1105.79],[836.4,1102.23],[841.59,1098.2],[845.88,1094.57],[849.58,1091.03],[853.41,1086.91],[857.7,1081.78],[861.08,1077.21],[863.59,1073.24],[865.75,1069.05]],0],
 [1,10.434,[[610.33,1122.01],[610.31,1128.98],[610.14,1133.16],[609.47,1140.1],[598.39,1201.85]],0],
 [0,1.94,[[873.95,1045.35],[874.79,1042.87],[874.83,1039.18],[875.1,1038.17],[875.4,1037.74],[876.68,1036.84],[879.13,1035.89],[880.7,1035.74],[883.83,1036.15]],0],
 [0,1.793,[[864.55,1042.1],[865.39,1039.65],[865.56,1036.55],[866.39,1030.9],[866.44,1026.23],[866.12,1022.61]],0],
 [0,1.834,[[881.02,1034.79],[934.37,1052.81]],0],
 [0,1.882,[[880.18,1023.99],[938.09,1043.56]],0],
 [1,3.069,[[806.97,1059.48],[835,1059.44],[837.69,1059.72],[838.99,1060.23],[840.15,1061.01],[841.12,1062.01],[841.86,1063.19],[842.33,1064.5],[842.56,1067.24],[842.57,1072.91],[842.4,1075.66],[841.99,1076.99],[841.3,1078.21],[840.38,1079.25],[839.26,1080.08],[837.99,1080.66],[836.63,1080.94],[826.89,1081.13],[811.35,1081.09],[805.89,1080.9],[804.55,1080.53],[803.31,1079.88],[802.24,1078.99],[801.38,1077.89],[800.77,1076.63],[800.44,1075.28],[800.35,1073.89],[800.41,1065.5],[800.67,1064.13],[801.22,1062.85],[802.02,1061.71],[803.05,1060.77],[804.25,1060.06],[805.58,1059.63],[806.97,1059.48]],0],
 [1,6.348,[[870.26,974.37],[888.86,968.43],[890.18,967.95],[891.41,967.3],[892.52,966.47],[893.43,965.41],[894.05,964.16],[894.45,962.83],[894.72,960.05],[894.34,955.89],[894.53,951.71],[895.01,948.96],[896.27,944.98],[898.14,941.23],[900.57,937.83],[902.47,935.79],[905.69,933.13],[909.29,931],[911.86,929.91],[935.75,922.1],[951.55,916.6]],0],
 [1,4.472,[[934.13,922.61],[937.95,934.43],[940.23,940.94],[943.03,947.24],[945.06,952.37],[945.84,953.5],[946.84,954.43],[948.18,954.69],[949.53,954.42],[950.82,953.93],[951.99,953.21],[955.19,950.59],[956.12,949.57],[956.9,948.43],[958.14,945.97],[958.56,944.66],[958.77,943.3],[958.65,939.17],[958.09,935.07]],0],
 [1,5.878,[[934.1,829.99],[934.28,838.33],[934.66,845.27],[935.2,852.2],[935.83,857.72],[936.68,863.22],[937.94,870.05],[939.94,879.58],[941.81,887.7],[943.23,893.08],[944.46,897.07],[949.24,910.11],[956.58,931.11],[959.15,937.57],[963.28,946.38]],0],
 [1,5.85,[[874.6,833.01],[909.18,831.05],[934.1,829.99]],0],
 [0,2.785,[[947.04,954.1],[947.78,958.52],[947.97,961.51],[947.84,962.99],[947.31,964.38],[944.09,968.49],[930.24,987.98],[929.27,990],[928.77,992.94],[928.09,995.07],[927.58,995.6],[926.15,996],[923.92,996.22],[920.93,996.26]],0],
 [0,2.944,[[924.44,995.91],[925.9,996.18],[927.14,996.99],[927.94,998.23],[928.09,998.95],[928.12,1016.98],[927.89,1018.3],[927.05,1019.52],[925.77,1020.27],[924.5,1020.49],[907.89,1020.57],[898.97,1020.43],[897.59,1019.89],[897.01,1019.42],[896.22,1018.18],[896.06,1017.46],[895.98,1004.77],[896.07,998.82],[896.26,998.1],[897.11,996.89],[898.38,996.14],[899.66,995.91],[924.44,995.91]],0],
 [1,7.493,[[861.8,741.67],[858.71,752.41],[855.62,764.63],[853.28,775.57],[851.66,785.22],[850.09,797.71],[848.84,811.64],[848.29,821.42],[848.02,834]],0],
 [1,7.659,[[894.52,708.94],[902.27,711.95],[907.34,714.19],[930.74,726.27],[944.39,733.08]],0],
 [1,5.899,[[944.39,733.08],[938.58,761.83],[934.67,790.91],[934.14,797.87],[933.84,807.64],[933.8,818.82],[934.1,829.99]],0],
 [0,7.58,[[853.93,771.63],[843.65,769.39]],0],
 [0,1.795,[[942.66,828.18],[942.81,825.19],[943.27,822.24],[944.02,819.34],[945.07,816.53],[946.4,813.85],[947.99,811.32],[949.84,808.96],[951.38,807.32],[953.61,805.33],[956.04,803.58],[958.63,802.08],[960.67,801.13],[963.49,800.12],[966.39,799.4],[968.61,799.06],[971.6,798.87],[974.59,798.98],[977.56,799.4],[980.46,800.12],[983.28,801.13],[985.98,802.43],[988.53,803.99],[990.34,805.33],[992.57,807.32],[994.59,809.53],[996.38,811.94],[997.91,814.51],[999.17,817.22],[1000.14,820.06],[1000.83,822.97],[1001.21,825.94],[1001.29,828.18],[1001.21,830.43],[1000.83,833.4],[1000.14,836.31],[999.17,839.14],[997.91,841.86],[996.38,844.43],[994.59,846.84],[992.57,849.05],[990.34,851.04],[988.53,852.38],[985.98,853.94],[983.28,855.23],[980.46,856.25],[977.56,856.97],[975.34,857.31],[972.35,857.5],[969.36,857.39],[966.39,856.97],[963.49,856.25],[960.67,855.23],[958.63,854.29],[956.04,852.79],[953.61,851.04],[951.38,849.05],[949.84,847.41],[947.99,845.05],[946.4,842.52],[945.07,839.84],[944.02,837.03],[943.27,834.13],[942.81,831.17],[942.66,828.18]],0],
 [0,1.947,[[934.1,829.99],[942.81,829.4]],0],
 [0,1.424,[[936.27,783.02],[946.72,786.76],[948.05,787.39],[948.65,787.83],[949.16,788.37],[949.84,789.67],[951.3,795.4],[951.9,796.74],[953.07,797.63],[957.13,799.43],[958.21,800.42],[958.99,801.68]],0],
 [0,1.424,[[961.43,855.5],[960.74,859.16],[960.26,860.57],[959.49,861.84],[957.72,864.23],[956.77,866.25],[956.53,868.46],[956.72,872.93],[956.65,874.41],[956.05,876.56],[954.52,879.95],[954.03,882.13],[953.71,884.34],[953.56,886.57],[953.62,888.05],[954.41,890.91],[954.1,892.36],[953.08,894.35],[951.83,896.2],[949.34,898.96],[947.63,900.4]],0],
 [0,1.193,[[1000.38,821.44],[1006.19,820.09]],0],
 [0,1.135,[[994.38,809.21],[995.11,806.99]],0],
 [0,1.117,[[1045.81,813.31],[1047.85,818.9],[1048.46,821.05],[1048.57,823.27],[1048.16,824.7],[1046.97,826.58],[1042.44,831.51],[1037.4,838.89],[1035.18,841.88],[1032.15,845.16],[1028.84,848.17],[1025.8,850.31],[1023.12,851.59],[1020.25,852.4],[1009.3,854.6],[1006.43,855.37],[1004.37,856.24],[999.18,859.17],[997.16,860.11],[995.72,860.48],[994.98,860.52],[992.75,860.33],[991.27,860.4],[989.82,860.76],[986.31,861.99]],0],
 [0,1.424,[[983.06,855.23],[985.45,859.86],[986.01,861.24],[986.3,862.69],[986.31,863.43],[985.91,865.62],[985.13,867.72],[983.85,870.4],[981.3,874.06],[979.86,876.66],[975.7,885.39],[971.24,895.62],[968.64,900.97],[967.56,903.74],[966.24,908.01],[965.07,913.07],[964.25,914.3],[963.68,914.77],[962.39,915.51],[958.97,916.97],[952.57,918.94]],0],
 [1,7.432,[[454.47,917.68],[416.88,896.5],[393.92,883.38],[313.75,838.52],[301.67,831.61],[299.31,830.14],[297.14,828.4],[295.29,826.32],[292.76,823]],1],
 [1,5.552,[[359.73,939.69],[363.77,932.52],[367.56,925.21],[369.95,920.27],[375.53,907.73],[378.65,901.62],[384.75,890.88],[386.92,887.38],[390.73,881.68]],0],
 [1,4.684,[[386.8,887.74],[381.71,885.41],[378.01,883.44],[340.32,862.04]],0],
 [1,5.391,[[373.65,911.56],[346.99,896.28],[323.68,883.59],[281.2,859.39]],0],
 [1,5.048,[[327.29,885.49],[343.93,855.45]],0],
 [1,6.62,[[391.68,880.91],[392.91,875.5],[393.16,872.74],[393.02,871.36],[392.42,868.65],[391.48,866.04],[390.87,864.8],[390.14,863.62],[389.24,862.56],[388.13,861.74],[384.42,859.85],[383.29,859.05],[382.36,858.02],[381.59,856.87],[380.37,854.37],[378.43,849.18],[375.84,839.81],[374.54,835.85],[373.02,831.98],[371.06,828.33],[367.8,823.82],[365.06,820.69],[362,817.87],[358.53,815.57],[354.77,813.78],[350.84,812.44],[348.14,811.77],[344.02,811.22],[338.47,810.97],[328.76,810.82],[321.82,811.09],[313.52,811.71],[309.4,812.31],[305.37,813.35],[301.47,814.79],[298.99,816.05],[296.74,817.66],[295.78,818.66],[292.54,823.16]],0],
 [1,6.829,[[392.4,870.57],[395.42,867.72],[397.61,866.04],[400.13,864.9],[401.45,864.5],[404.16,863.96],[406.92,863.79],[463.63,863.83]],1],
 [1,6.352,[[417.91,863.83],[415.51,860.44],[414.87,859.22],[414.04,856.58],[413.41,852.48],[413.21,848.34],[413.34,841.42],[412.71,835.93],[412.68,834.54],[412.93,833.19],[413.6,831.99],[414.57,831.01],[415.73,830.25],[418.27,829.21],[419.63,828.88],[422.38,828.58],[426.53,828.55],[440.35,829.18],[463.87,829.18]],0],
 [1,6.335,[[375.08,832.55],[378.57,830.43],[381.02,829.25],[382.33,828.87],[385.02,828.5],[389.1,828.44],[397.27,828.7],[410.89,828.63],[413.61,828.74],[417.67,829.18]],0],
 [1,4.48,[[414.06,850.83],[422.26,850.23],[427.74,850.05],[463.39,850.11]],0],
 [1,6.176,[[462.43,829.66],[467.89,830.59],[469.22,830.97],[470.43,831.65],[471.26,832.75],[471.69,834.06],[472.08,838.2],[472.17,840.97],[472.06,845.13],[471.71,849.27],[471,853.37],[470.21,856.02],[468.98,858.5],[468.15,859.62],[466.07,861.44],[462.67,863.83]],0],
 [1,5.978,[[292.54,823.16],[290.61,828.4],[288.83,832.19],[277.03,851.13],[275.01,854.8],[272.68,859.87],[271.37,862.33],[268.88,865.69],[264.14,870.81]],0],
 [1,6.463,[[321.17,810.65],[321.85,800.99],[322.1,794.09],[322.07,791.32],[321.72,788.58],[320.4,784.65],[320.08,783.31],[319.73,780.57]],0],
 [1,5.893,[[279.3,781.05],[293.18,781.54],[312.59,782.87],[325.08,783.42],[334.81,783.48],[369.54,783.21]],0],
 [1,4.886,[[293.26,821.72],[290.85,818.3],[289.93,817.26],[288.8,816.44],[287.54,815.87],[286.2,815.5],[283.45,815.05],[280.67,814.82],[270.93,814.97],[259.81,814.26]],0],
 [1,4.734,[[279.06,846.02],[269.38,846.96],[259.66,847.16],[249.94,846.86],[238.87,845.78]],0],
 [1,5.323,[[275.77,857.42],[277.75,858.94],[278.89,859.44],[283.71,860.78]],0],
 [0,1.741,[[321.41,811.13],[322.94,818.36],[323.62,820.48],[324.47,822.53],[326.06,825.86],[327.52,828.43],[329.23,830.85],[330.74,832.47],[331.9,833.39],[333.82,834.49],[340.7,837.21],[344.23,838.31],[347.81,839.22],[352.21,839.77]],0],
 [0,1.48,[[331.28,833.51],[332.83,839.21],[333.01,840.67],[332.88,842.14],[332.38,843.53],[331.26,845.44],[329.12,848.44],[326.23,851.8]],0],
 [0,1.317,[[330.8,846.5],[338.23,841.85],[340.19,840.88],[344.27,839.28]],0],
 [0,1.537,[[360.88,838.56],[364.42,837.64],[366.42,836.73],[368.86,835.1],[374.11,831.1]],0],
 [0,1.663,[[357.51,843.13],[358.2,846.75],[358.3,848.22],[357.86,850.38],[356.63,853.05],[354.9,855.42],[353.78,856.38],[350.75,858.48],[349.63,859.43],[345.72,863.83]],0],
 [0,1.215,[[356.55,852.76],[355.75,857.77],[355.06,859.82],[353.52,862.27],[349.81,866.72]],0],
 [0,1.631,[[364.25,816.18],[366.66,813.33],[367.83,811.42],[368.62,809.33],[370.53,802.88],[374.07,795.47],[374.61,794.08],[374.99,792.63],[375.08,791.14],[374.78,788.93],[374.31,787.51],[373.61,786.19],[372.57,785.13],[371.91,784.79],[368.34,783.7]],0],
 [0,1.61,[[367.37,814.98],[369.62,813.14],[370.28,812.86],[371.71,812.57]],0],
 [0,2.102,[[400.82,882.6],[404.43,877.91],[405.42,876.81],[406.58,875.89],[407.23,875.56],[408.68,875.26],[413.1,875.62]],0],
 [1,8.889,[[512.27,948.8],[524.17,955.48],[526.8,956.18],[528.16,956.28],[529.53,956.19],[532.16,955.5],[537.22,953.44],[548.16,947.85],[556.77,943.71]],0],
 [1,5.272,[[457.52,932.09],[494.88,953.12]],0],
 [1,5.511,[[506.48,959.65],[513.72,963.7],[516.19,964.95],[517.34,965.71],[520.8,970.02],[521.93,970.81],[523.22,971.29],[525.95,971.71],[527.33,971.67],[528.69,971.41],[529.96,970.87],[531.1,970.1],[532.13,969.17],[533.82,966.99],[534.43,965.75],[534.77,964.41],[535.24,960.29],[535.47,958.93],[535.87,957.61],[538.28,952.63]],0],
 [1,7.824,[[524.22,971.16],[523.67,972.45],[522.88,973.6],[516.86,981.3],[516.16,982.5],[515.06,985.07],[511.63,997.17],[504.83,1016.97],[493.4,1052.95],[474.82,1108.62]],0],
 [0,1.847,[[521.86,977.78],[530.82,982.39],[533.72,983.6],[537.28,984.85],[543.37,986.44],[551.48,987.56],[557.67,988.71],[559.47,989.28],[560.57,989.88],[561.92,991.19],[562.61,992.24],[563.47,993.92],[564.95,997.4],[566.08,1001.66],[567.01,1003.99],[568.93,1007.25],[571.13,1010.32],[574.06,1013.6],[576.94,1016.04],[580.66,1018.4],[584.61,1020.35],[588.14,1021.71],[591.76,1022.78],[595.46,1023.52],[599.22,1023.91],[601.73,1023.94],[604.23,1023.64],[611.5,1021.6],[614.61,1021.09],[616.49,1021.09],[618.37,1021.28],[626.41,1022.8]],0],
 [1,7.337,[[574.77,934.85],[584.86,930.15],[589.81,927.61],[601.7,920.38],[605.34,918.37],[610.39,915.99],[623.16,910.49],[634.39,904.94],[640.48,901.58],[647.56,897.16],[653.2,893.09],[655.34,891.28],[657.29,889.32],[668.87,875.43],[673.09,869.91],[677.06,864.19],[679.29,860.67],[681.31,857.01],[682.49,854.49],[684,850.6],[685.24,846.62],[686.25,842.57],[687.07,838.48],[687.8,832.96],[688.26,824.63],[688.46,816.28],[688.19,803.76],[688.32,798.2],[688.89,789.87],[690.38,773.24]],0],
 [1,6.17,[[687.11,838.25],[708.04,837.62],[779.24,835.99]],1],
 [0,2.956,[[690.94,758.71],[683.37,758.43],[675.19,757.93],[628.58,754.5],[624.79,754.33],[622.27,754.36],[619.76,754.61],[617.27,755.05],[615.47,755.63],[614.34,756.18],[612.78,757.26],[611.41,758.57],[609.83,760.52],[608.8,762.12],[607.44,764.97],[605.43,770.28],[601.62,783.61],[593.52,814.81],[586.15,844.22],[581.97,858.11],[581.46,860.58],[581.17,863.72],[581.21,865.61],[581.44,867.49],[581.84,869.33],[582.44,871.14],[585.86,878.6],[589.42,888.05],[591.35,892.72],[603.3,919.19]],0],
 [0,3.191,[[657.18,752.37],[656.73,754.13],[656.26,757.11],[654.51,761.61],[654.12,763.38]],0],
 [0,3.232,[[695.14,732.59],[685.45,733.32],[682.43,733.13]],0],
 [1,7.959,[[652.59,694.07],[666.86,693.66]],0],
 [0,3.318,[[656.09,693.78],[655.92,698.08],[655.98,700.54],[656.3,703.6],[656.75,705.39]],0],
 [0,3.661,[[590.27,889.7],[585.02,891.96]],0],
 [0,2.483,[[585.61,878.03],[590.6,878.24],[592.45,877.96],[593.07,878.05],[593.62,878.34],[594.51,879.21],[597.55,883.17],[600.84,886.05],[602.85,887.52],[605.52,889.15],[608.28,890.59],[610.04,891.24]],0],
 [0,3.065,[[664.86,838.58],[667.28,839.07],[671,839.18],[687.11,838.25]],0],
 [0,2.825,[[612.82,880.67],[612.35,883.14],[611.97,884.33],[610.31,887.7],[608.81,891.16]],0],
 [0,3.063,[[609.59,916.01],[607.55,919.84],[607.21,921.03],[607.14,922.26],[607.75,926.56],[608.49,930.2],[609.14,932.59],[609.99,934.24]],0],
 [0,3.377,[[623.64,910.46],[625.6,913.69],[627.03,916.49],[638.42,941.06],[640.39,945.7],[641.04,946.78],[641.9,947.69],[642.98,948.32],[644.81,948.78],[646.7,948.87],[649.21,948.79],[652.93,948.13],[662.72,945.71],[669.59,944.93]],0],
 [0,2.349,[[636.91,937.93],[630.7,938.78],[629.49,939.12],[627.78,939.89]],0],
 [1,4.388,[[587.78,929.28],[590.08,933.62]],0],
 [0,1.831,[[588.64,932.82],[587.8,939.07],[587.86,940.96],[588.19,942.82],[588.89,945.25],[589.78,947.61],[594.93,959.82],[596.37,962.63],[597.68,964.79],[599.5,967.37],[601.12,969.3],[602.96,971.02],[604.53,972.09],[606.21,972.94],[608.02,973.49],[610.53,973.67],[613.03,973.3],[619.08,971.6],[622.7,970.41],[656.26,957.43],[670.18,951.47]],0],
 [0,2.704,[[1219.82,496.08],[1219.97,480.03],[1220.14,478.97],[1220.5,477.97],[1220.89,477.61],[1221.37,477.39],[1222.95,477.14],[1224.56,477.12],[1227.23,477.28],[1229.88,477.64],[1231.43,478.05],[1234.3,479.49],[1235.3,479.87],[1236.86,480.25],[1239.5,480.65],[1245.35,481.29],[1261.89,482.61],[1271.48,483.54]],0],
 [0,2.316,[[1207.28,441.35],[1208.81,455.64],[1208.99,458.82],[1208.95,460.95],[1208.72,461.99],[1208.47,462.45],[1207.63,463.09],[1206.07,463.4],[1202.36,463.67],[1183.73,463.93],[1178.95,464.11],[1173.64,464.51],[1161.99,465.65]],0],
 [0,3.243,[[1222.17,477.13],[1234.55,478.2]],0],
 [0,8.87,[[922,617],[931.63,600.06],[940.53,585.42],[943.85,580.86],[947.72,576.52],[951.06,573.48],[958.43,567.66],[1011.27,529.27]],0],
 [0,5.907,[[1009.44,530.59],[998.83,516.17],[967.87,473.28],[957.54,458.65],[949.95,449.07],[945.92,442.99],[938.81,433.07],[933.96,425.54],[923.39,407.21],[917.09,397.72],[912.66,389.94],[910.68,387.36],[910.29,386.65],[910.15,385.85],[910.23,385.04],[910.85,383.55],[911.87,382.29],[915.36,378.85],[919.22,374.67]],0],
 [1,8.302,[[901.13,397.94],[909.95,390.56],[925.45,376.55],[942.54,360.31],[961.23,340.91],[970.42,331],[981.87,311.38],[986.02,289.87],[986.5,273.56],[988.14,262.52],[990.74,254.09],[995,238]],0],
 [1,6.342,[[890.96,383.53],[920.67,349.36],[922.48,345.64],[922.2,341.5],[919.89,338.05],[876.19,300.07]],0],
 [1,4.494,[[904.72,324.87],[936.02,288.85],[937.82,289.14],[947.68,297.57],[954.48,303.07],[965.48,311.64],[973.94,317.26]],0],
 [1,7.111,[[905.06,367.31],[920.65,380.87]],0],
 [1,4.494,[[876.19,300.07],[936.41,230.79],[942.83,225.89],[947.66,225.99],[952.58,229.72],[972.04,249.62],[988.14,262.52]],0],
 [1,4.494,[[988.14,262.52],[966.03,253.81],[957.8,258.66],[952.61,263.65],[942.65,273.65],[934.06,283.53],[933.8,285.45],[936.69,288.09]],0]
],
pads: [
 [1,[[948.85,606.09],[951.29,608.34],[953.57,610.76],[955.67,613.33],[957.59,616.04],[959.31,618.88],[960.83,621.84],[962.14,624.89],[962.98,627.23],[963.69,629.62],[964.45,632.85],[964.97,636.13],[965.27,639.44],[965.33,642.76],[965.16,646.08],[964.76,649.38],[964.13,652.64],[967.6,653.23],[992.07,669.86],[997.34,666],[998.2,666.02],[999.25,662.19],[999.85,659.61],[1000.37,657.01],[1000.99,653.09],[1001.42,649.14],[1001.6,646.5],[1001.7,643.85],[1001.7,639.88],[1001.5,635.91],[1001.12,631.96],[1000.76,629.33],[1000.32,626.72],[999.79,624.13],[999.19,621.55],[998.5,618.99],[997.73,616.46],[996.43,612.7],[994.95,609.02],[993.87,606.6],[992.71,604.22],[991.48,601.87],[990.17,599.57],[988.08,596.19],[989.5,594.02],[981.47,593.83],[972.61,592.13],[953.46,608.68],[951.35,605.76]]],
 [1,[[996.66,664.84],[1000.29,668.61],[999.65,671.66],[995.51,673.38],[991.04,669.33],[991.97,662.54]]],
 [1,[[993.67,609.36],[997.61,607.62],[995.76,603.09],[993.59,598.35],[990.96,593.9],[984.89,594.35]]],
 [1,[[989.72,592.47],[988.19,592.76],[986.64,592.95],[985.08,593.04],[983.51,593.03],[981.96,592.92],[980.41,592.71],[978.88,592.39],[977.37,591.98],[975.9,591.47],[974.46,590.86],[973.06,590.16],[971.71,589.38],[970.41,588.5],[969.18,587.55],[968.01,586.51],[966.91,585.41],[966.13,586.99],[967.9,590.76],[977.58,596.57],[989.81,594.82]]],
 [1,[[966.69,581.45],[977.81,571.5],[977.09,571.92],[977.44,572.73],[977.88,573.5],[978.4,574.21],[979,574.86],[979.68,575.45],[980.41,575.95],[981.19,576.37],[982.02,576.71],[982.89,576.95],[983.77,577.09],[984.67,577.13],[985.57,577.07],[986.46,576.91],[987.32,576.65],[988.16,576.3],[988.95,575.86],[990.53,575.19],[993.03,588.89],[989.93,590.75],[988.34,591.1],[986.72,591.32],[985.09,591.43],[983.46,591.42],[981.84,591.29],[980.22,591.05],[978.63,590.68],[977.07,590.21],[975.55,589.62],[974.07,588.91],[972.65,588.11],[971.29,587.2],[970,586.2],[968.79,585.1],[967.66,583.92],[966.62,582.66]]],
 [1,[[968.45,588.79],[953.43,602.98],[952.07,608.27],[959.04,610.09],[976,592.17]]],
 [1,[[874.32,625.5],[873.37,628.27],[872.49,631.58],[871.85,634.94],[871.46,638.33],[871.32,641.26],[871.36,644.19],[871.5,646.14],[871.71,648.08],[872,650.01],[872.38,651.93],[872.12,653.46],[869.9,656.75],[868.28,655.71],[864.52,661.27],[844.74,648.88],[845.38,647.85],[831.06,638.89],[837.56,628.53],[864.03,645.13],[863.88,644.54],[863.85,643.78],[863.86,640.02],[864.13,636.26],[864.53,633.27],[865.27,629.57],[866.04,626.66],[866.98,623.79],[868.07,620.98],[874.23,624.77]]],
 [1,[[884.15,609.85],[886.59,607.46],[888.82,605.55],[891.56,603.52],[894.45,601.68],[897.03,600.29],[899.69,599.05],[901.5,598.32],[903.34,597.67],[905.21,597.1],[907.1,596.6],[908.36,595.7],[910.36,592.28],[908.72,591.27],[912.09,585.47],[892.32,573.04],[891.68,574.06],[877.39,565.07],[870.88,575.43],[897.34,592.04],[896.75,592.17],[896.05,592.47],[892.66,594.12],[890.04,595.6],[886.88,597.65],[884.46,599.45],[882.15,601.39],[879.41,603.98],[877.36,606.18],[883.45,610.09]]],
 [1,[[841.95,628.07],[843.14,632.49],[839.65,638.04],[835.24,638.75],[829.88,635.39],[828.99,631.09],[832.43,625.62],[836.62,624.72]]],
 [1,[[872.38,579.58],[876.87,578.73],[880.36,573.17],[879.07,568.9],[873.72,565.53],[869.46,566.6],[866.03,572.07],[867.04,576.24]]],
 [1,[[841.91,594.26],[842.93,592.84],[843.51,592.18],[844.12,591.56],[845.46,590.44],[846.93,589.5],[847.7,589.1],[849.32,588.45],[851.01,588.01],[851.87,587.87],[853.61,587.75],[854.48,587.77],[856.22,587.98],[857.91,588.41],[858.73,588.7],[859.53,589.04],[861.07,589.87],[862.48,590.89],[863.14,591.46],[863.76,592.08],[864.88,593.42],[865.82,594.89],[866.22,595.66],[866.57,596.46],[867.12,598.12],[867.46,599.83],[867.58,601.57],[867.55,602.44],[867.34,604.17],[866.92,605.87],[866.63,606.69],[866.28,607.49],[865.45,609.03],[864.43,610.44],[863.86,611.1],[863.25,611.72],[861.91,612.84],[860.44,613.78],[859.66,614.18],[858.04,614.83],[857.21,615.08],[855.49,615.42],[853.75,615.54],[852.88,615.51],[851.15,615.3],[849.46,614.88],[848.63,614.59],[847.83,614.24],[846.3,613.41],[845.57,612.92],[844.22,611.82],[843.6,611.2],[842.48,609.87],[841.54,608.4],[841.14,607.62],[840.49,606],[840.24,605.17],[839.91,603.45],[839.79,601.71],[839.81,600.84],[840.02,599.11],[840.45,597.42],[840.74,596.59],[841.08,595.79]]],
 [1,[[790.59,678.2],[801.84,649.04],[845.41,665.85],[834.16,695.01]]],
 [1,[[767.39,635.57],[792.8,645.38],[781.11,675.68],[755.7,665.87]]],
 [1,[[737.26,623.97],[774.01,638.14],[769.25,650.48],[732.5,636.3]]],
 [1,[[735.04,629.71],[753.85,636.97],[744.92,660.1],[726.11,652.84]]],
 [1,[[729.03,645.24],[765.8,659.43],[760.57,672.97],[723.8,658.78]]],
 [1,[[759.29,639.13],[772.17,644.1],[763.64,666.2],[750.76,661.23]]],
 [7,[[748.57,639.16],[761.47,644.14],[755.65,659.22],[742.75,654.25]]],
 [1,[[746.06,744.53],[744.39,746.6],[742.45,748.43],[740.28,749.97],[737.92,751.21],[735.41,752.11],[732.8,752.66],[730.14,752.85],[727.49,752.68],[724.88,752.15],[722.36,751.26],[719.99,750.05],[717.81,748.52],[715.85,746.71],[714.17,744.65],[712.77,742.38],[711.7,739.94],[710.97,737.37],[710.6,734.74],[710.59,732.07],[710.94,729.43],[711.65,726.86],[712.7,724.42],[714.08,722.13],[715.75,720.06],[717.69,718.23],[719.86,716.69],[722.23,715.46],[724.73,714.55],[727.34,714],[730,713.81],[732.66,713.98],[735.27,714.51],[737.78,715.4],[740.15,716.61],[742.33,718.14],[744.29,719.95],[745.98,722.01],[747.37,724.28],[748.44,726.72],[749.17,729.29],[749.54,731.92],[749.55,734.59],[749.2,737.23],[748.49,739.8],[747.44,742.25]]],
 [1,[[713.61,740.65],[728.82,751.3],[724.56,757.39],[709.35,746.74]]],
 [1,[[748.95,755.97],[736.46,752.16],[747.72,715.32],[760.21,719.14]]],
 [7,[[1051.32,564.44],[1082.2,568.6],[1081.03,577.29],[1050.15,573.13]]],
 [7,[[1082.03,569.85],[1070.1,568.24],[1070.69,563.88],[1082.62,565.49]]],
 [7,[[1063.08,567.29],[1051.15,565.68],[1051.74,561.32],[1063.67,562.93]]],
 [7,[[1050.32,571.88],[1058.57,573],[1057.98,577.36],[1049.73,576.24]]],
 [7,[[1072.94,574.93],[1081.2,576.04],[1080.61,580.41],[1072.35,579.29]]],
 [7,[[1043.06,544],[1061.48,568.01],[1050.31,576.58],[1031.89,552.56]]],
 [7,[[1071.46,569.36],[1095.58,551.08],[1104.08,562.3],[1079.96,580.58]]],
 [7,[[1113.54,497.17],[1141.8,489.04],[1147.53,508.97],[1119.27,517.09]]],
 [7,[[1127.43,513.38],[1144.84,508.37],[1150.27,527.28],[1132.86,532.28]]],
 [7,[[1123.97,533.46],[1147.86,526.59],[1152.83,543.87],[1128.94,550.74]]],
 [7,[[1146.53,526.76],[1149.85,525.8],[1150.68,528.69],[1147.36,529.64]]],
 [7,[[1125.02,516.97],[1129.82,515.59],[1133.68,529.02],[1128.88,530.4]]],
 [7,[[1163.25,486.38],[1192.64,487.35],[1191.95,508.07],[1162.57,507.1]]],
 [7,[[1165.03,505.87],[1183.13,506.46],[1182.48,526.12],[1164.38,525.52]]],
 [7,[[1166.55,524.28],[1191.39,525.1],[1190.8,543.06],[1165.95,542.24]]],
 [7,[[1164.43,523.99],[1167.88,524.11],[1167.78,527.11],[1164.33,527]]],
 [7,[[1181.35,509.2],[1186.35,509.36],[1185.89,523.33],[1180.89,523.16]]],
 [1,[[1234.93,482.43],[1315.8,501.11],[1311.07,521.57],[1230.2,502.9]]],
 [1,[[1252.68,488.2],[1244.81,522.3],[1225.32,517.8],[1233.19,483.7]]],
 [1,[[1317.46,503.17],[1310.03,535.33],[1290.55,530.83],[1297.97,498.67]]],
 [1,[[1000.09,494.85],[1028.4,474.42],[1038.86,488.92],[1010.55,509.35]]],
 [1,[[978.04,461.1],[1012.16,436.48],[1022.62,450.98],[988.51,475.6]]],
 [1,[[1015.61,453.43],[1028.37,479.82],[1014.92,486.33],[1002.16,459.93]]],
 [1,[[1035.65,470.91],[1069.25,461.42],[1074.11,478.63],[1040.51,488.12]]],
 [1,[[1016,434.62],[1056.49,423.18],[1061.35,440.39],[1020.86,451.83]]],
 [1,[[1039.9,474.25],[1027.14,447.86],[1040.59,441.36],[1053.35,467.75]]],
 [1,[[1008.33,450.65],[1029.48,440.43],[1037.16,456.31],[1016.01,466.53]]],
 [1,[[1005.59,440.29],[1023.07,431.84],[1031.33,448.92],[1013.85,457.37]]],
 [1,[[1014.91,460.12],[1032.82,451.46],[1044.74,476.12],[1026.83,484.78]]],
 [1,[[1020.65,474.1],[1040.21,464.64],[1048.43,481.65],[1028.87,491.1]]],
 [1,[[1086.45,360.55],[1125.87,349.98],[1131.32,370.29],[1091.9,380.87]]],
 [1,[[1156.5,346.22],[1197.3,346.94],[1196.93,367.97],[1156.13,367.24]]],
 [1,[[1192.29,330.21],[1151.49,329.49],[1151.86,308.46],[1192.67,309.19]]],
 [1,[[1126.68,332.53],[1087.27,343.11],[1081.82,322.8],[1121.23,312.22]]],
 [1,[[1117.37,326.06],[1135.22,323.87],[1139.31,357.14],[1121.46,359.33]]],
 [1,[[1141.11,323.15],[1158.96,320.96],[1163.04,354.23],[1145.19,356.42]]],
 [1,[[1119.93,350.6],[1162.41,345.38],[1164.97,366.22],[1122.49,371.44]]],
 [1,[[1160.46,329.76],[1118.05,334.97],[1115.52,314.41],[1157.94,309.2]]],
 [1,[[1123.97,309.95],[1148.66,306.92],[1149.69,315.33],[1125,318.36]]],
 [1,[[1132.62,306.26],[1139.37,305.43],[1140.16,311.88],[1133.42,312.7]]],
 [1,[[1134.62,367.7],[1152.29,365.53],[1152.74,369.15],[1135.07,371.32]]],
 [1,[[1139.87,369],[1147.51,368.07],[1148.2,373.62],[1140.55,374.56]]],
 [1,[[1233.02,357.78],[1336.33,380.02],[1332.11,399.6],[1228.8,377.36]]],
 [1,[[1239.42,328.04],[1342.73,350.28],[1338.51,369.87],[1235.21,347.62]]],
 [1,[[1236.67,340.79],[1256.85,345.13],[1251.72,368.95],[1231.54,364.61]]],
 [1,[[1265.85,347.07],[1283.9,350.96],[1278.78,374.78],[1260.72,370.89]]],
 [1,[[1296.37,353.64],[1314.42,357.53],[1309.3,381.35],[1291.24,377.46]]],
 [1,[[1323.05,359.39],[1342.03,363.47],[1336.9,387.29],[1317.92,383.21]]],
 [1,[[1334.93,352.33],[1345.57,354.62],[1336.49,396.81],[1325.85,394.52]]],
 [1,[[1227.39,342.93],[1242.72,346.23],[1236.12,376.9],[1220.79,373.6]]],
 [1,[[1254.44,410.45],[1331.41,428.22],[1325.56,453.55],[1248.59,435.78]]],
 [1,[[850.66,359.11],[889.37,314.59],[923.33,344.11],[884.62,388.64]]],
 [1,[[858.24,358.93],[892.23,319.83],[920.32,344.24],[886.33,383.34]]],
 [1,[[858.83,358.86],[892.03,320.66],[919.46,344.5],[886.26,382.7]]],
 [9,[[896.87,359.52],[913.81,340.04],[919.25,344.77],[902.31,364.25]]],
 [1,[[890.79,328.47],[894.27,324.46],[914.35,341.91],[910.86,345.92]]],
 [7,[[862.05,359.74],[894.02,322.97],[916.04,342.12],[884.08,378.89]]],
 [1,[[884.56,379.52],[917.32,341.84],[920.7,344.78],[887.94,382.46]]],
 [1,[[884.07,378.82],[885.74,376.89],[890.43,380.97],[888.76,382.89]]],
 [7,[[885.59,376.93],[915.99,341.97],[916.12,342.08],[885.73,377.05]]],
 [7,[[885.95,377.24],[916.34,342.28],[916.48,342.39],[886.08,377.36]]],
 [7,[[886.31,377.55],[916.7,342.59],[916.83,342.7],[886.44,377.67]]],
 [1,[[910.61,263.02],[941.52,227.46],[960.47,243.93],[929.56,279.49]]],
 [1,[[877.65,300.36],[900.38,274.22],[925.67,296.21],[902.95,322.35]]],
 [1,[[960.15,256.33],[985.98,278.79],[963.48,304.68],[937.65,282.22]]],
 [1,[[969.41,320.15],[939.08,355.05],[919.87,338.35],[950.21,303.45]]],
 [1,[[271.51,752.81],[309.26,771.22],[300.49,789.19],[262.74,770.78]]],
 [1,[[254.51,787.81],[292.26,806.22],[283.49,824.19],[245.74,805.78]]],
 [1,[[237.51,822.81],[275.26,841.22],[266.49,859.19],[228.74,840.78]]],
 [1,[[317.51,773.81],[355.26,792.22],[346.49,810.19],[308.74,791.78]]],
 [1,[[300.51,808.81],[338.26,827.22],[329.49,845.19],[291.74,826.78]]],
 [1,[[283.51,843.81],[321.26,862.22],[312.49,880.19],[274.74,861.78]]],
 [1,[[363.51,794.81],[401.26,813.22],[392.49,831.19],[354.74,812.78]]],
 [1,[[346.51,829.81],[384.26,848.22],[375.49,866.19],[337.74,847.78]]],
 [1,[[329.51,864.81],[367.26,883.22],[358.49,901.19],[320.74,882.78]]],
 [1,[[409.51,815.81],[447.26,834.22],[438.49,852.19],[400.74,833.78]]],
 [1,[[392.51,850.81],[430.26,869.22],[421.49,887.19],[383.74,868.78]]],
 [1,[[375.51,885.81],[413.26,904.22],[404.49,922.19],[366.74,903.78]]],
 [1,[[1321.62,499.42],[1332.41,469.77],[1342.28,473.36],[1331.49,503.01]]],
 [1,[[1317.69,490.49],[1321.76,479.31],[1346.19,488.2],[1342.12,499.38]]],
 [2,[[1318.13,489.27],[1321.31,480.53],[1345.75,489.42],[1342.57,498.16]]],
 [1,[[1016.12,216.13],[991.68,208.19],[994.92,198.21],[1019.37,206.15]]],
 [1,[[1005.72,224.06],[994.4,220.38],[1007.38,180.43],[1018.69,184.11]]],
 [2,[[1004.48,223.65],[995.63,220.78],[1008.61,180.84],[1017.46,183.71]]],
 [1,[[609.25,684.1],[609.25,705.8],[598.75,705.8],[598.75,684.1]]],
 [1,[[608,688.05],[608,699.95],[577,699.95],[577,688.05]]],
 [2,[[608,689.35],[608,698.65],[577,698.65],[577,689.35]]],
 [1,[[488.57,919.4],[477.96,938.27],[468.8,933.12],[479.42,914.25]]],
 [1,[[493.99,931.69],[488.16,942.06],[459.4,925.88],[465.23,915.51]]],
 [2,[[493.36,932.82],[488.8,940.93],[460.04,924.74],[464.6,916.64]]],
 [2,[[1221.25,479.02],[1221.25,495.33],[1217.06,495.33],[1217.06,479.02]]],
 [5,[[1183.19,448.71],[1204.18,448.41],[1204.36,461.65],[1183.37,461.94]]],
 [2,[[1183.41,463],[1204.49,462.7],[1204.51,464.49],[1183.44,464.79]]],
 [7,[[1183.35,461.83],[1204.39,461.54],[1204.4,462.76],[1183.36,463.06]]],
 [7,[[1131.13,368.42],[1155.86,365.39],[1157.47,378.53],[1132.74,381.57]]],
 [1,[[1125.79,368.84],[1161.14,364.49],[1161.4,366.61],[1126.05,370.95]]],
 [2,[[1081.44,406.84],[1081.26,408.14],[1080.74,409.34],[1079.91,410.36],[1078.84,411.11],[1077.6,411.55],[1076.3,411.64],[1075.01,411.37],[1073.85,410.77],[1072.89,409.88],[1072.21,408.76],[1071.85,407.49],[1071.85,406.18],[1072.21,404.92],[1072.89,403.8],[1073.85,402.9],[1075.01,402.3],[1076.3,402.03],[1077.6,402.12],[1078.84,402.56],[1079.91,403.32],[1080.74,404.34],[1081.26,405.54]]],
 [2,[[1223.47,384.71],[1223.3,386.01],[1222.77,387.22],[1221.95,388.23],[1220.87,388.99],[1219.64,389.43],[1218.33,389.52],[1217.05,389.25],[1215.88,388.65],[1214.92,387.75],[1214.24,386.63],[1213.89,385.37],[1213.89,384.06],[1214.24,382.8],[1214.92,381.67],[1215.88,380.78],[1217.05,380.18],[1218.33,379.91],[1219.64,380],[1220.87,380.44],[1221.95,381.19],[1222.77,382.21],[1223.3,383.41]]],
 [2,[[1218.52,471.08],[1218.34,472.38],[1217.82,473.58],[1216.99,474.6],[1215.92,475.35],[1214.68,475.79],[1213.38,475.88],[1212.09,475.62],[1210.93,475.01],[1209.97,474.12],[1209.29,473],[1208.93,471.73],[1208.93,470.42],[1209.29,469.16],[1209.97,468.04],[1210.93,467.14],[1212.09,466.54],[1213.38,466.27],[1214.68,466.36],[1215.92,466.8],[1216.99,467.56],[1217.82,468.58],[1218.34,469.78]]],
 [2,[[1104.55,484.17],[1104.37,485.47],[1103.85,486.67],[1103.02,487.69],[1101.95,488.44],[1100.71,488.88],[1099.41,488.97],[1098.12,488.7],[1096.96,488.1],[1096,487.21],[1095.32,486.08],[1094.96,484.82],[1094.96,483.51],[1095.32,482.25],[1096,481.13],[1096.96,480.23],[1098.12,479.63],[1099.41,479.36],[1100.71,479.45],[1101.95,479.89],[1103.02,480.65],[1103.85,481.66],[1104.37,482.87]]],
 [2,[[1047.08,315.44],[1046.9,316.52],[1046.37,317.48],[1045.57,318.22],[1044.57,318.66],[1043.47,318.75],[1042.41,318.48],[1041.5,317.88],[1040.83,317.02],[1040.47,315.99],[1040.47,314.89],[1040.83,313.86],[1041.5,312.99],[1042.41,312.39],[1043.47,312.12],[1044.57,312.21],[1045.57,312.65],[1046.37,313.4],[1046.9,314.36]]],
 [2,[[1224.87,318.06],[1224.69,319.14],[1224.17,320.1],[1223.37,320.85],[1222.36,321.28],[1221.27,321.38],[1220.21,321.11],[1219.3,320.51],[1218.62,319.64],[1218.27,318.61],[1218.27,317.51],[1218.62,316.48],[1219.3,315.62],[1220.21,315.02],[1221.27,314.75],[1222.36,314.84],[1223.37,315.28],[1224.17,316.02],[1224.69,316.98]]],
 [2,[[1216.67,523.55],[1216.49,524.63],[1215.97,525.59],[1215.16,526.33],[1214.16,526.77],[1213.07,526.86],[1212.01,526.59],[1211.09,526],[1210.42,525.13],[1210.06,524.1],[1210.06,523],[1210.42,521.97],[1211.09,521.1],[1212.01,520.5],[1213.07,520.24],[1214.16,520.33],[1215.16,520.77],[1215.97,521.51],[1216.49,522.47]]],
 [2,[[1122.43,564.23],[1122.25,565.31],[1121.73,566.27],[1120.92,567.01],[1119.92,567.45],[1118.83,567.54],[1117.77,567.27],[1116.85,566.67],[1116.18,565.81],[1115.82,564.77],[1115.82,563.68],[1116.18,562.64],[1116.85,561.78],[1117.77,561.18],[1118.83,560.91],[1119.92,561],[1120.92,561.44],[1121.73,562.18],[1122.25,563.15]]],
 [2,[[1212.87,558.72],[1212.69,559.8],[1212.17,560.76],[1211.37,561.51],[1210.36,561.95],[1209.27,562.04],[1208.21,561.77],[1207.3,561.17],[1206.62,560.3],[1206.27,559.27],[1206.27,558.17],[1206.62,557.14],[1207.3,556.28],[1208.21,555.68],[1209.27,555.41],[1210.36,555.5],[1211.37,555.94],[1212.17,556.68],[1212.69,557.64]]],
 [2,[[1316.84,482.45],[1316.66,483.53],[1316.14,484.49],[1315.33,485.23],[1314.33,485.67],[1313.24,485.76],[1312.18,485.49],[1311.26,484.9],[1310.59,484.03],[1310.23,483],[1310.23,481.9],[1310.59,480.87],[1311.26,480],[1312.18,479.4],[1313.24,479.14],[1314.33,479.23],[1315.33,479.67],[1316.14,480.41],[1316.66,481.37]]],
 [7,[[1232.7,479.4],[1232.91,476.68],[1257.22,478.57],[1257.01,481.3]]],
 [7,[[805.79,642.2],[805.61,643.5],[805.09,644.7],[804.26,645.71],[803.2,646.47],[801.97,646.9],[800.66,646.99],[799.38,646.73],[798.22,646.12],[797.27,645.23],[796.59,644.12],[796.23,642.86],[796.23,641.55],[796.59,640.29],[797.27,639.17],[798.22,638.28],[799.38,637.68],[800.66,637.41],[801.97,637.5],[803.2,637.94],[804.26,638.7],[805.09,639.71],[805.61,640.91]]],
 [7,[[784.27,696.22],[784.09,697.52],[783.57,698.72],[782.74,699.73],[781.68,700.49],[780.45,700.92],[779.14,701.01],[777.86,700.75],[776.7,700.14],[775.75,699.25],[775.07,698.14],[774.71,696.88],[774.71,695.57],[775.07,694.31],[775.75,693.19],[776.7,692.3],[777.86,691.7],[779.14,691.43],[780.45,691.52],[781.68,691.96],[782.74,692.72],[783.57,693.73],[784.09,694.93]]],
 [7,[[707.32,693.14],[707.14,694.43],[706.62,695.63],[705.79,696.65],[704.73,697.4],[703.49,697.84],[702.19,697.93],[700.91,697.66],[699.75,697.06],[698.79,696.17],[698.11,695.05],[697.76,693.79],[697.76,692.48],[698.11,691.23],[698.79,690.11],[699.75,689.22],[700.91,688.62],[702.19,688.35],[703.49,688.44],[704.73,688.88],[705.79,689.63],[706.62,690.64],[707.14,691.84]]],
 [7,[[735.38,610.42],[735.2,611.71],[734.68,612.91],[733.86,613.92],[732.79,614.68],[731.56,615.12],[730.25,615.21],[728.97,614.94],[727.81,614.34],[726.86,613.45],[726.18,612.33],[725.83,611.07],[725.83,609.76],[726.18,608.51],[726.86,607.39],[727.81,606.5],[728.97,605.89],[730.25,605.63],[731.56,605.72],[732.79,606.16],[733.86,606.91],[734.68,607.92],[735.2,609.12]]],
 [7,[[884.65,674.98],[884.48,676.28],[883.96,677.48],[883.13,678.49],[882.06,679.24],[880.83,679.68],[879.53,679.77],[878.25,679.5],[877.09,678.9],[876.13,678.01],[875.45,676.89],[875.1,675.64],[875.1,674.33],[875.45,673.07],[876.13,671.95],[877.09,671.06],[878.25,670.46],[879.53,670.19],[880.83,670.28],[882.06,670.72],[883.13,671.47],[883.96,672.49],[884.48,673.69]]],
 [7,[[874.4,701.7],[874.22,703],[873.7,704.19],[872.88,705.21],[871.81,705.96],[870.58,706.4],[869.27,706.49],[867.99,706.22],[866.83,705.62],[865.88,704.73],[865.2,703.61],[864.85,702.35],[864.85,701.05],[865.2,699.79],[865.88,698.67],[866.83,697.78],[867.99,697.18],[869.27,696.91],[870.58,697],[871.81,697.44],[872.88,698.19],[873.7,699.21],[874.22,700.41]]],
 [7,[[841.15,685.75],[844.37,677.4],[848.67,679.06],[849.99,679.79],[850.95,680.17],[851.55,680.08],[852.79,679.41],[853.66,678.65],[854.16,677.7],[857.48,678.98],[857.28,679.93],[857.4,681.39],[858.02,682.5],[858.81,683.17],[868.5,686.9],[869.37,686.8],[867.18,696.21],[866.44,695.51],[855.92,691.45],[854.53,691.39],[852.79,692.23],[851.82,693.24],[851.54,693.65],[848.18,692.36],[848.36,691.48],[848.11,689.22],[847.34,688.08]]],
 [1,[[745.21,675.51],[745.04,677.04],[744.53,678.49],[743.71,679.79],[742.63,680.87],[741.33,681.69],[739.88,682.19],[738.35,682.37],[736.83,682.19],[735.38,681.69],[734.08,680.87],[732.99,679.79],[732.18,678.49],[731.67,677.04],[731.5,675.51],[731.67,673.99],[732.18,672.54],[732.99,671.24],[734.08,670.15],[735.38,669.34],[736.83,668.83],[738.35,668.66],[739.88,668.83],[741.33,669.34],[742.63,670.15],[743.71,671.24],[744.53,672.54],[745.04,673.99]]],
 [6,[[754.43,721.41],[738.37,713.58],[744.34,701.33],[760.4,709.16]]],
 [6,[[753.91,713.27],[745.23,709.04],[752.46,694.23],[761.14,698.46]]],
 [6,[[762.59,720.11],[753.66,715.76],[759.11,704.59],[768.04,708.95]]],
 [1,[[710.25,742.66],[728.09,755.15],[724.33,760.51],[706.49,748.02]]],
 [1,[[1270.36,437.98],[1305.03,445.99],[1301.09,463.06],[1302.92,463.76],[1300.51,474.18],[1260.65,470.79],[1264.11,455.79],[1266.2,456.03]]],
 [1,[[1263.48,453.18],[1268.54,454.35],[1267.96,456.87],[1262.9,455.7]]],
 [3,[[1273.31,446.4],[1277.22,447.31],[1275.41,455.15],[1271.5,454.25]]],
 [3,[[1270.17,459.99],[1274.08,460.89],[1272.89,466.07],[1268.98,465.17]]],
 [1,[[1299.49,461.5],[1304.55,462.66],[1303.97,465.18],[1298.91,464.01]]],
 [3,[[1294.78,451.36],[1298.69,452.26],[1296.88,460.11],[1292.96,459.2]]],
 [3,[[1292.28,462.17],[1296.19,463.08],[1294.99,468.26],[1291.09,467.35]]],
 [1,[[1313.35,503.8],[1236.7,486.11],[1237.95,480.73],[1263.41,486.3],[1264.29,482.47],[1267.54,482.86],[1268.39,479.17],[1287.41,481.09],[1286.43,485.31],[1316.04,492.15]]],
 [1,[[1293.37,490.04],[1283.51,487.76],[1285.1,480.86],[1295.29,481.73]]],
 [7,[[1283.82,496.79],[1283.2,496.64],[1286.83,480.93],[1287.45,481.08]]],
 [7,[[1276.35,491.58],[1275.65,491.42],[1278.52,478.99],[1279.22,479.15]]],
 [7,[[1284.81,489.54],[1284.95,488.91],[1314.53,495.73],[1314.38,496.37]]],
 [7,[[1266.18,492.71],[1265.56,492.57],[1268.64,479.23],[1269.26,479.37]]],
 [7,[[1275.25,491.33],[1274.56,491.17],[1276.88,481.11],[1277.58,481.27]]],
 [3,[[1293.68,484.44],[1286.94,483.83],[1287.16,481.31],[1293.91,481.91]]],
 [3,[[1300.86,484.9],[1294.12,484.29],[1294.34,481.77],[1301.09,482.37]]],
 [3,[[1308.11,485.06],[1301.36,484.46],[1301.59,481.94],[1308.33,482.54]]],
 [1,[[1313.06,491.78],[1289.6,486.36],[1290.11,484.18],[1314.03,487.59]]],
 [9,[[1245.38,502.76],[1297.49,514.79],[1296.01,521.24],[1243.89,509.21]]],
 [9,[[1267.41,512.89],[1273.25,514.24],[1271.33,522.57],[1265.48,521.22]]],
 [9,[[1248.27,514.71],[1289.65,524.26],[1288.97,527.23],[1247.59,517.67]]],
 [9,[[1241.98,535.17],[1286.35,545.41],[1285.61,548.58],[1241.24,538.34]]],
 [9,[[1257.39,518.38],[1259.39,518.84],[1254.57,539.74],[1252.56,539.28]]],
 [9,[[1265.94,520.35],[1267.95,520.81],[1263.12,541.72],[1261.12,541.25]]],
 [9,[[1247.54,506.34],[1250.93,507.12],[1243.6,538.86],[1240.21,538.08]]],
 [9,[[1227.79,521.12],[1246.36,525.4],[1245.57,528.82],[1227,524.53]]],
 [9,[[1290.59,516.28],[1293.98,517.06],[1286.65,548.8],[1283.26,548.02]]],
 [9,[[1286.69,534.72],[1305.26,539],[1304.47,542.42],[1285.9,538.13]]],
 [1,[[1232.81,517.7],[1238.11,518.92],[1236.51,525.86],[1231.21,524.64]]],
 [1,[[1297.28,531.05],[1302.57,532.27],[1300.63,540.67],[1295.34,539.45]]],
 [1,[[1254.77,448.46],[1263.64,450.51],[1263.13,452.73],[1254.26,450.68]]],
 [1,[[1306.44,460.39],[1315.32,462.44],[1314.81,464.66],[1305.93,462.61]]],
 [7,[[1342.1,450.96],[1348.46,428.27],[1354.9,430.08],[1348.54,452.77]]],
 [7,[[1349.02,425.9],[1353.56,404.77],[1360.1,406.18],[1355.56,427.3]]],
 [7,[[1289.17,401.26],[1288.98,403.13],[1288.44,404.92],[1287.56,406.58],[1286.37,408.03],[1284.92,409.22],[1283.26,410.11],[1281.46,410.65],[1279.6,410.83],[1277.73,410.65],[1275.93,410.11],[1274.28,409.22],[1272.83,408.03],[1271.64,406.58],[1270.75,404.92],[1270.21,403.13],[1270.02,401.26],[1270.21,399.39],[1270.75,397.6],[1271.64,395.94],[1272.83,394.49],[1274.28,393.3],[1275.93,392.42],[1277.73,391.87],[1279.6,391.69],[1281.46,391.87],[1283.26,392.42],[1284.92,393.3],[1286.37,394.49],[1287.56,395.94],[1288.44,397.6],[1288.98,399.39]]],
 [7,[[1259.31,384.27],[1277.74,388.24],[1277.11,391.17],[1258.68,387.2]]],
 [7,[[1234.81,379],[1252.53,382.81],[1251.9,385.74],[1234.18,381.92]]],
 [1,[[1255.82,379.51],[1260.7,380.56],[1257.78,394.13],[1252.9,393.08]]],
 [1,[[1255.62,386.62],[1281.52,392.2],[1280.97,394.75],[1255.07,389.17]]],
 [7,[[1286.65,390.16],[1305.08,394.13],[1304.45,397.05],[1286.02,393.09]]],
 [7,[[1311.86,395.59],[1329.58,399.4],[1328.95,402.33],[1311.23,398.51]]],
 [1,[[1305.34,390.18],[1310.22,391.23],[1307.3,404.79],[1302.42,403.74]]],
 [1,[[1281.57,392.21],[1307.47,397.78],[1306.92,400.34],[1281.02,394.76]]],
 [2,[[1215.38,380.51],[1211.4,379.3],[1212.24,379.41],[1212.98,379.37],[1213.61,379.19],[1214.14,378.86],[1214.55,378.39],[1214.86,377.78],[1215.07,377.02],[1215.17,376.12]]],
 [2,[[1215.02,387.55],[1211,387.19],[1211.84,387.42],[1212.56,387.75],[1213.16,388.18],[1213.64,388.72],[1214,389.35],[1214.24,390.09],[1214.37,390.93],[1214.37,391.88]]],
 [2,[[1222.22,382.98],[1226.05,383.53],[1225.25,383.27],[1224.57,382.91],[1223.99,382.46],[1223.54,381.91],[1223.19,381.27],[1222.95,380.53],[1222.83,379.7],[1222.82,378.77]]],
 [2,[[1221.95,388.2],[1225.73,389.59],[1224.93,389.45],[1224.22,389.46],[1223.62,389.62],[1223.12,389.94],[1222.71,390.4],[1222.41,391.02],[1222.21,391.78],[1222.1,392.7]]],
 [1,[[1226.41,361.98],[1230.19,362.73],[1226.94,379.17],[1223.17,378.43]]],
 [7,[[1227.07,373.99],[1244.91,377.81],[1243.95,382.26],[1226.12,378.44]]],
 [1,[[1223.02,403.73],[1228.22,404.27],[1225.32,432.33],[1220.11,431.79]]],
 [1,[[1232.85,404.74],[1238.06,405.28],[1235.15,433.34],[1229.95,432.81]]],
 [2,[[909.33,366.76],[912.06,364.27],[911.6,364.87],[911.27,365.47],[911.08,366.04],[911.02,366.6],[911.11,367.15],[911.33,367.68],[911.69,368.2],[912.19,368.7]]],
 [2,[[920.13,376.14],[922.78,373.01],[922.11,373.57],[921.44,373.98],[920.76,374.24],[920.08,374.33],[919.4,374.27],[918.71,374.06],[918.02,373.69],[917.33,373.16]]],
 [2,[[908.09,324],[910.83,325.82],[910.36,325.35],[910,324.88],[909.76,324.41],[909.63,323.94],[909.63,323.47],[909.75,323],[909.98,322.52],[910.34,322.05]]],
 [2,[[905.1,371.63],[903.01,374.68],[903.55,374.13],[904.09,373.72],[904.63,373.45],[905.18,373.32],[905.74,373.33],[906.29,373.48],[906.85,373.76],[907.42,374.19]]],
 [2,[[915.46,380.63],[912.16,383.21],[912.75,382.57],[913.16,381.93],[913.4,381.3],[913.47,380.68],[913.38,380.05],[913.11,379.44],[912.67,378.83],[912.06,378.22]]],
 [2,[[905.11,321.41],[902.93,318.95],[903.46,319.35],[903.97,319.65],[904.47,319.82],[904.95,319.87],[905.42,319.81],[905.87,319.63],[906.31,319.33],[906.73,318.91]]],
 [2,[[878.28,297.67],[878.66,298.07],[878.97,298.52],[879.2,299.03],[879.33,299.57],[879.37,300.12],[879.31,300.67],[879.16,301.2],[878.92,301.7],[878.59,302.15],[878.19,302.53],[877.73,302.84],[877.23,303.07],[876.69,303.2],[876.14,303.24],[875.59,303.18],[875.05,303.03],[874.56,302.79],[874.11,302.46],[873.72,302.06],[873.41,301.61],[873.19,301.1],[873.05,300.56],[873.02,300.01],[873.07,299.46],[873.23,298.93],[873.47,298.43],[873.79,297.98],[874.19,297.6],[874.65,297.29],[875.16,297.06],[875.7,296.93],[876.25,296.89],[876.8,296.95],[877.33,297.1],[877.83,297.34]]],
 [2,[[990.72,259.48],[991.21,259.99],[991.61,260.58],[991.9,261.23],[992.07,261.92],[992.12,262.63],[992.05,263.34],[991.85,264.02],[991.54,264.66],[991.12,265.24],[990.61,265.73],[990.02,266.13],[989.37,266.42],[988.68,266.59],[987.97,266.64],[987.26,266.57],[986.58,266.37],[985.94,266.06],[985.36,265.64],[984.87,265.13],[984.47,264.54],[984.18,263.89],[984.01,263.2],[983.96,262.49],[984.03,261.78],[984.23,261.1],[984.54,260.46],[984.96,259.88],[985.47,259.39],[986.06,258.99],[986.71,258.7],[987.4,258.53],[988.11,258.48],[988.82,258.56],[989.5,258.75],[990.14,259.06]]],
 [2,[[988.5,287.02],[988.96,287.49],[989.33,288.04],[989.6,288.64],[989.76,289.28],[989.8,289.94],[989.73,290.59],[989.55,291.23],[989.26,291.82],[988.88,292.35],[988.4,292.81],[987.85,293.18],[987.25,293.45],[986.61,293.61],[985.95,293.65],[985.3,293.59],[984.66,293.4],[984.07,293.12],[983.54,292.73],[983.08,292.25],[982.71,291.71],[982.44,291.1],[982.28,290.46],[982.24,289.81],[982.31,289.15],[982.49,288.52],[982.78,287.92],[983.16,287.39],[983.64,286.93],[984.19,286.56],[984.79,286.29],[985.43,286.13],[986.09,286.09],[986.74,286.16],[987.38,286.34],[987.97,286.63]]],
 [2,[[886.62,379.84],[918.3,343.39],[919.45,343.27],[921.06,344.73],[920.15,348.46],[889.63,382.44]]],
 [2,[[917.12,345.64],[916.42,341.12],[894.53,322.01],[896.32,319.11],[920.96,340.54],[920.24,346.06]]],
 [9,[[915.13,330.58],[945.03,296.19],[950.01,300.52],[920.12,334.92]]],
 [9,[[908.05,324.43],[910.38,321.75],[925,334.45],[922.66,337.13]]],
 [9,[[944.97,298.87],[952.84,289.82],[956.24,292.76],[948.36,301.82]]],
 [9,[[931.41,321.14],[936.53,315.24],[941.88,319.9],[936.76,325.79]]],
 [9,[[924.34,335.27],[948.48,307.5],[951.04,309.72],[926.89,337.49]]],
 [9,[[927.64,325.65],[928.39,324.78],[932.26,328.14],[931.5,329.01]]],
 [9,[[939.18,312.4],[940.03,311.42],[943.97,314.84],[943.12,315.82]]],
 [9,[[909.24,306.68],[912.48,302.94],[918.67,308.33],[915.43,312.06]]],
 [9,[[901.86,316.18],[919.7,295.65],[921.57,297.28],[903.73,317.8]]],
 [9,[[908.08,324.13],[935.08,293.07],[937.49,295.16],[910.49,326.22]]],
 [9,[[927.46,301.67],[928.26,300.75],[936.12,307.59],[935.32,308.5]]],
 [9,[[913.07,318.22],[913.84,317.34],[921.7,324.17],[920.93,325.06]]],
 [9,[[931.65,298.39],[932.43,297.49],[939.32,303.47],[938.54,304.37]]],
 [9,[[900.46,275.35],[902.85,272.6],[932.06,297.99],[929.67,300.74]]],
 [9,[[918.99,295.89],[921.41,293.11],[923.44,294.88],[921.03,297.66]]],
 [9,[[905.45,269.6],[907.36,267.4],[936.08,292.36],[934.17,294.56]]],
 [9,[[925.18,284.98],[932.1,277.01],[934.84,279.39],[927.91,287.36]]],
 [9,[[911.37,262.77],[913.8,259.97],[936.95,280.1],[934.52,282.89]]],
 [9,[[928.1,273.18],[954.07,243.31],[956.41,245.34],[930.44,275.21]]],
 [9,[[941.42,260.72],[946.12,255.31],[953.11,261.38],[948.41,266.8]]],
 [9,[[936.75,267.16],[937.15,266.7],[943.52,272.23],[943.11,272.69]]],
 [9,[[935.72,284.42],[961.66,254.57],[964.27,256.83],[938.32,286.68]]],
 [9,[[937.36,282.96],[958.54,258.58],[962.09,261.67],[940.9,286.04]]],
 [9,[[943.19,283.22],[944.77,281.4],[964.12,298.23],[962.54,300.04]]],
 [9,[[937.89,234.18],[940.63,231.02],[962.68,250.19],[959.93,253.35]]],
 [9,[[899.69,275.02],[929.28,240.98],[930.66,242.19],[901.07,276.22]]],
 [9,[[951.77,333.58],[953.75,331.3],[956.67,333.83],[954.69,336.11]]],
 [2,[[914.27,375.21],[929.68,360.23],[931.5,362.1],[916.09,377.08]]],
 [2,[[929.64,360.27],[936.89,352.98],[938.74,354.82],[931.48,362.11]]],
 [2,[[936.85,353.02],[937.97,351.88],[939.83,353.7],[938.71,354.84]]],
 [2,[[920.11,341.18],[922.89,337.97],[944.11,356.42],[941.32,359.62]]],
 [2,[[914.05,361.6],[922.27,352.14],[922.65,352.47],[923.75,354.24],[923.94,355.08],[917.16,362.88],[916.4,362.95],[914.43,361.93]]],
 [2,[[1119.56,331.35],[1087.53,339.7],[1086.31,339.65],[1085.27,339.35],[1084.28,338.63],[1083.26,337.72],[1082.12,336.55],[1080.97,334.84],[1080.19,333.11],[1075.64,334.33],[1075.2,334.7],[1074.69,335.64],[1074.54,337.03],[1075.95,342.56],[1075.7,343.31],[1075.08,343.76],[1071.97,344.6],[1071.37,345.44],[1071.26,346.57],[1075.99,364.2],[1076.55,365.4],[1078.06,365.43],[1080.8,364.69],[1081.51,364.91],[1082.14,365.64],[1083.51,370.76],[1084.14,371.87],[1084.98,372.48],[1086.16,372.62],[1090.97,371.32],[1090.14,368.15],[1090.27,366.35],[1090.83,363.93],[1091.73,363.08],[1093.51,362],[1125.42,353.2]]],
 [1,[[1078.67,333.01],[1086.03,331.04],[1087.33,335.86],[1079.96,337.84]]],
 [1,[[1067.33,350.73],[1071.79,349.53],[1073.09,354.38],[1068.63,355.57]]],
 [1,[[1087.89,367.4],[1090.13,366.8],[1091.42,371.62],[1089.19,372.22]]],
 [1,[[1069.2,357.71],[1073.66,356.52],[1074.96,361.37],[1070.51,362.56]]],
 [3,[[1116.66,340.83],[1116.55,340.47],[1116.17,340.02],[1115.6,339.63],[1113.59,339.24],[1106.01,341.28],[1109.43,354.03],[1109.74,354.25],[1110.99,353.93],[1113.98,352.8],[1114.23,352.67],[1114.27,352.59],[1114.06,351.83],[1114.48,351.59],[1114.1,350.17],[1114.31,349.91],[1114.61,349.78],[1112.58,342.2],[1112.62,342.02],[1112.78,341.88]]],
 [3,[[1101,348.3],[1097.45,349.25],[1096.11,344.26],[1087.81,346.49],[1090.37,356.04],[1102.22,352.86]]],
 [3,[[1079.54,348.35],[1074.57,349.68],[1077.27,359.71],[1080.96,358.72],[1081.38,358.51],[1081.76,358.19],[1081.97,357.77],[1081.92,357.21]]],
 [3,[[1120.23,350.1],[1120.19,348.86],[1119.41,346.03],[1119.13,345.53],[1118.57,345.11],[1117.92,344.96],[1117.54,344.94],[1117.43,345.04],[1117.42,345.2],[1118.79,349.94],[1118.85,350.01],[1118.97,350.03],[1120.1,350.17]]],
 [3,[[1121.14,354.82],[1120.58,352.72],[1120.45,352.48],[1120.15,352.34],[1118.93,352.77],[1117.44,353.58],[1116.28,353.84],[1115.8,353.86],[1115.37,354.04],[1115.62,355],[1114.09,355.41],[1113.84,354.45],[1112.96,354.69],[1113.22,355.65],[1110.06,356.49],[1109.8,355.53],[1108.82,355.79],[1109.08,356.76],[1106.77,357.38],[1106.51,356.41],[1106.31,356.31],[1105.8,356.5],[1105.62,356.82],[1106.12,358.88]]],
 [3,[[1121.81,333.31],[1119.4,333.95],[1120.78,345.2],[1120.83,345.82],[1120.8,346.13],[1120.89,346.7],[1121.21,348.6],[1121.88,349.78],[1122.06,349.96],[1123.93,349.48]]],
 [9,[[1188.97,318.23],[1199.12,318.41],[1199.03,323.29],[1188.88,323.11]]],
 [9,[[1193.64,353.92],[1201.16,354.05],[1201.08,358.93],[1193.56,358.8]]],
 [1,[[1173.9,331.06],[1182.95,331.22],[1182.89,334.85],[1173.84,334.69]]],
 [1,[[1173.71,341.72],[1182.77,341.88],[1182.7,345.51],[1173.65,345.35]]],
 [9,[[1201.33,346.39],[1212.81,346.59],[1212.69,353.87],[1201.2,353.66]]],
 [1,[[1128.14,308.2],[1144.19,306.23],[1145.32,315.44],[1129.27,317.42]]],
 [2,[[1139.03,292.25],[1166.13,292.67],[1165.99,302],[1138.88,301.58]]],
 [2,[[1146.87,297.94],[1158.08,298.11],[1157.97,305.27],[1146.76,305.1]]],
 [1,[[1106.65,297.82],[1127.66,292.59],[1130.14,302.55],[1109.12,307.78]]],
 [9,[[1214.26,399.93],[1214.16,404.16],[1207.15,404.12],[1206.78,403.92],[1206.93,400.06],[1207.24,399.81]]],
 [2,[[1214.12,403.59],[1213.6,405.32],[1213.59,405.01],[1213.52,404.73],[1213.39,404.5],[1213.2,404.31],[1212.63,404.04],[1211.83,403.94]]],
 [2,[[1214.31,400.24],[1213.98,398.48],[1213.84,399.06],[1213.68,399.28],[1213.47,399.47],[1212.88,399.7],[1212.06,399.76]]],
 [2,[[1210.46,467.56],[1207.2,467.18],[1207.88,467.12],[1208.47,466.98],[1208.98,466.75],[1209.4,466.44],[1209.74,466.03],[1210,465.54],[1210.17,464.95],[1210.26,464.28]]],
 [2,[[1210.23,474.67],[1206.95,475.13],[1207.62,475.17],[1208.2,475.3],[1208.69,475.52],[1209.1,475.83],[1209.41,476.22],[1209.63,476.72],[1209.76,477.3],[1209.8,477.97]]],
 [2,[[1217.36,467.8],[1220.67,467.63],[1220,467.53],[1219.43,467.35],[1218.95,467.09],[1218.56,466.75],[1218.28,466.32],[1218.08,465.81],[1217.98,465.22],[1217.98,464.54]]],
 [2,[[1217.13,474.91],[1220.41,475.58],[1219.74,475.58],[1219.16,475.67],[1218.66,475.85],[1218.26,476.13],[1217.94,476.51],[1217.71,476.99],[1217.58,477.56],[1217.53,478.23]]],
 [1,[[1195.48,463.65],[1200.55,463.65],[1200.55,467.66],[1195.48,467.66]]],
 [2,[[1198.59,464.06],[1202.07,463.65],[1202.22,464.89],[1198.73,465.3]]],
 [2,[[1219.26,475.61],[1230.84,476.43],[1230.65,479.24],[1219.06,478.43]]],
 [2,[[1220.69,480.91],[1222.6,480.91],[1222.6,483.97],[1220.69,483.97]]],
 [2,[[1171.41,459.59],[1179.54,459.25],[1179.64,461.68],[1171.51,462.02]]],
 [9,[[1148.14,472.28],[1149.51,471.06],[1150.05,469.46],[1149.33,464.49],[1157.88,463.24],[1158.61,468.22],[1159.59,469.59],[1161.25,470.38]]],
 [2,[[1161.23,494.41],[1161.39,491.66],[1161.79,490.35],[1162.38,485.15],[1163.84,481.74],[1166.28,477.83],[1168.43,476.3],[1169.3,475.52],[1169.51,474.03],[1132.71,478.59],[1133.28,479.98],[1134.32,480.54],[1136.77,481.49],[1140.09,484.69],[1142.34,487.64],[1144.18,492.53],[1144.9,493.71],[1145.72,496.33]]],
 [1,[[1145.34,493.31],[1160.86,491.39],[1162.58,505.26],[1147.06,507.19]]],
 [9,[[1143.02,505.51],[1166.09,502.65],[1166.77,508.12],[1143.7,510.98]]],
 [1,[[1153.38,508.93],[1156.88,508.49],[1160.01,533.74],[1156.51,534.17]]],
 [1,[[1149.93,533.4],[1166.21,531.38],[1166.96,537.41],[1150.68,539.43]]],
 [2,[[1158.54,536.15],[1150.29,537.89],[1151.06,543.77],[1152.28,544.92],[1154.32,560.8],[1154.07,563.36],[1151.75,566.53],[1162.27,566.24],[1161.64,561.21],[1161.14,561.23],[1160.64,561.17],[1160.16,561.04],[1159.7,560.83],[1159.28,560.55],[1158.91,560.22],[1158.6,559.82],[1158.35,559.39],[1158.17,558.91],[1158.07,558.42],[1156.75,547.77],[1156.73,547.27],[1156.78,546.77],[1156.92,546.29],[1157.12,545.83],[1157.4,545.41],[1157.74,545.04],[1158.13,544.73],[1158.57,544.48],[1159.04,544.3],[1159.53,544.2]]],
 [2,[[1158.54,536.15],[1166.95,535.82],[1167.65,541.71],[1166.79,543.22],[1168.81,560.01],[1170.01,562.15],[1172.9,564.24],[1162.27,566.24],[1161.64,561.21],[1162.14,561.11],[1162.61,560.93],[1163.05,560.68],[1163.44,560.37],[1163.78,560],[1164.05,559.58],[1164.26,559.12],[1164.4,558.63],[1164.45,558.14],[1164.43,557.63],[1163.11,546.99],[1163.01,546.49],[1162.83,546.02],[1162.58,545.59],[1162.27,545.19],[1161.9,544.85],[1161.48,544.58],[1161.02,544.37],[1160.54,544.23],[1160.04,544.18],[1159.53,544.2]]],
 [3,[[1156.75,547.77],[1156.73,547.27],[1156.78,546.77],[1156.92,546.29],[1157.12,545.83],[1157.4,545.41],[1157.74,545.04],[1158.13,544.73],[1158.57,544.48],[1159.04,544.3],[1159.53,544.2],[1160.04,544.18],[1160.54,544.23],[1161.02,544.37],[1161.48,544.58],[1161.9,544.85],[1162.27,545.19],[1162.58,545.59],[1162.83,546.02],[1163.01,546.49],[1163.11,546.99],[1164.43,557.63],[1164.45,558.14],[1164.4,558.63],[1164.26,559.12],[1164.05,559.58],[1163.78,560],[1163.44,560.37],[1163.05,560.68],[1162.61,560.93],[1162.14,561.11],[1161.64,561.21],[1161.14,561.23],[1160.64,561.17],[1160.16,561.04],[1159.7,560.83],[1159.28,560.55],[1158.91,560.22],[1158.6,559.82],[1158.35,559.39],[1158.17,558.91],[1158.07,558.42]]],
 [1,[[1123.86,515.03],[1128.31,513.75],[1129.12,516.57],[1124.67,517.85]]],
 [1,[[1128.12,529.83],[1132.56,528.55],[1133.38,531.37],[1128.93,532.65]]],
 [1,[[1122.54,515.1],[1125.12,514.36],[1130.29,532.34],[1127.71,533.09]]],
 [1,[[1114.72,525.24],[1126.35,521.9],[1127.36,525.41],[1115.73,528.75]]],
 [4,[[1106.15,502.14],[1110.88,500.78],[1123.87,545.94],[1119.13,547.3]]],
 [1,[[1182.37,507.04],[1186.99,507.2],[1186.9,510.13],[1182.27,509.98]]],
 [1,[[1181.86,522.43],[1186.49,522.59],[1186.39,525.52],[1181.77,525.37]]],
 [1,[[1185.61,506.86],[1188.29,506.94],[1187.67,525.65],[1184.99,525.56]]],
 [1,[[1185.62,522.76],[1207.54,523.49],[1207.45,526.14],[1185.53,525.41]]],
 [6,[[1202.37,524.59],[1207.34,524.75],[1206.61,546.87],[1201.64,546.71]]],
 [5,[[1030.64,489.61],[1046.16,482.11],[1049.17,487.72],[1051.69,490.12],[1055.32,489.82],[1060.56,487.68],[1063.26,493.27],[1056.85,497.18],[1052.67,499.64],[1037.55,507.15],[1030.58,510.96],[1027.32,504.23],[1031.66,501.77],[1033.22,498.44],[1033.4,495.65]]],
 [2,[[1023.25,523.16],[1045.99,509.36],[1047.62,512.05],[1024.88,525.85]]],
 [2,[[1052.03,506.62],[1076.3,495.74],[1077.59,498.61],[1053.32,509.49]]],
 [1,[[995.93,497.89],[1015.86,483.5],[1017.82,486.21],[997.88,500.6]]],
 [1,[[979.22,479.02],[1000.92,463.36],[1003.07,466.34],[981.37,482]]],
 [1,[[1000.82,466.04],[1002.98,464.47],[1017.46,484.52],[1015.29,486.09]]],
 [1,[[982.36,477.22],[984.7,475.52],[1000.85,497.89],[998.5,499.59]]],
 [3,[[986.62,478.23],[1001.83,467.26],[1014.44,484.73],[999.23,495.71]]],
 [5,[[981.29,486.77],[987.4,482.36],[995.02,492.93],[988.91,497.34]]],
 [9,[[984.92,491.84],[991.06,487.41],[991.39,487.86],[985.25,492.29]]],
 [1,[[1050.55,466.73],[1074.21,460.05],[1075.12,463.26],[1051.46,469.94]]],
 [1,[[1044.05,442.51],[1069.8,435.23],[1070.8,438.77],[1045.05,446.05]]],
 [1,[[1045.07,444.41],[1050.86,442.78],[1057.58,466.58],[1051.79,468.21]]],
 [1,[[1067.04,436.4],[1069.82,435.61],[1077.32,462.16],[1074.54,462.95]]],
 [3,[[1049.58,444.78],[1067.97,439.58],[1073.83,460.33],[1055.44,465.52]]],
 [5,[[1070.72,442.76],[1083.35,439.19],[1086.89,451.73],[1074.26,455.3]]],
 [9,[[1072.4,448.76],[1085.06,445.19],[1085.21,445.73],[1072.55,449.3]]],
 [1,[[1008.43,434.04],[1016.43,430.16],[1019.28,436.04],[1011.27,439.92]]],
 [2,[[1050.48,581.75],[1051.88,582.46],[1053.26,582.73],[1055.6,582.73],[1056.16,582.43],[1072.72,584.73],[1072.95,585.46],[1074.25,585.36],[1076.05,586.86],[1072.23,588.78],[1065.72,590.8],[1060.33,591.54],[1054.42,588.97],[1049.35,582.76]]],
 [1,[[1061.43,555.71],[1074.76,557.51],[1074.59,558.76],[1061.26,556.96]]],
 [1,[[1062.75,559.47],[1057.46,558.77],[1055.7,556.53],[1055.99,553.71],[1063.34,555.14]]],
 [1,[[1062.5,556.31],[1065.89,556.77],[1064.95,563.71],[1061.56,563.25]]],
 [1,[[1056.59,556.75],[1056.15,559.97],[1043.73,543.64],[1042.84,539.23],[1052.4,551.2],[1054.89,553.13]]],
 [1,[[1072.49,560.78],[1077.78,561.51],[1080.07,559.81],[1080.54,557.02],[1073.08,556.45]]],
 [1,[[1070.18,557.35],[1073.57,557.8],[1072.64,564.75],[1069.25,564.29]]],
 [1,[[1079.15,559.79],[1078.73,563.01],[1095.03,550.55],[1097.06,546.54],[1084.67,555.55],[1081.75,556.75]]],
 [2,[[1056.14,547.67],[1062.27,548.75],[1061.8,551.4],[1055.68,550.32]]],
 [2,[[1080.3,553.62],[1074.12,552.89],[1074.44,550.22],[1080.61,550.94]]],
 [2,[[1092.89,545.39],[1087.95,549.16],[1086.31,547.02],[1091.26,543.25]]],
 [5,[[992.84,417.37],[1013.5,407.07],[1018.56,407.05],[1024.24,409.78],[1027.01,413.39],[1030.15,419.04],[1023.46,421.97],[1016.46,424.81],[1010.16,427.55],[992.76,434.4],[990.56,430],[989.66,426.41],[990.94,421.06]]],
 [7,[[1028.09,414.09],[1050.34,406.54],[1052.03,411.53],[1029.79,419.08]]],
 [7,[[962.75,444.85],[987.6,430.59],[990.22,435.16],[965.36,449.41]]],
 [7,[[967.2,454.57],[987.57,442.88],[990.19,447.45],[969.82,459.14]]],
 [7,[[1029.6,425.12],[1056.76,415.96],[1058.44,420.95],[1031.29,430.11]]],
 [5,[[1042.53,355.71],[1041.67,356.01],[1040.83,356.37],[1040.03,356.79],[1039.26,357.28],[1038.53,357.82],[1037.85,358.42],[1037.21,359.07],[1036.62,359.76],[1036.09,360.5],[1035.62,361.28],[1035.2,362.1],[1034.85,362.94],[1034.57,363.81],[1034.35,364.7],[1034.2,365.6],[1034.12,366.51],[1034.11,367.43],[1034.17,368.34],[1034.3,369.25],[1034.49,370.14],[1034.76,371.02],[1035.09,371.88],[1035.48,372.71],[1035.94,373.5],[1036.45,374.26],[1037.02,374.97],[1037.64,375.65],[1038.32,376.27],[1039.03,376.83],[1039.79,377.34],[1040.58,377.8],[1041.41,378.18],[1042.26,378.51],[1043.13,378.77],[1044.02,378.95],[1044.93,379.08],[1045.83,379.13],[1046.74,379.11],[1047.65,379.02],[1048.54,378.86],[1049.42,378.63]]],
 [1,[[1046.26,372.93],[1043.03,362.21],[1057.26,357.94],[1060.48,368.65]]],
 [1,[[1035.48,376.12],[1032.29,365.49],[1040.61,362.99],[1043.81,373.62]]],
 [1,[[994.82,384.42],[994.64,385.6],[994.13,386.68],[993.31,387.55],[992.28,388.15],[991.12,388.41],[989.93,388.32],[988.82,387.89],[987.89,387.15],[987.22,386.16],[986.87,385.02],[986.87,383.83],[987.22,382.69],[987.89,381.7],[988.82,380.96],[989.93,380.53],[991.12,380.44],[992.28,380.7],[993.31,381.3],[994.13,382.17],[994.64,383.25]]],
 [1,[[928.83,409.08],[940.49,400.89],[953.26,392.17],[961.24,405.39],[948.38,415.36],[938.7,423.18]]],
 [1,[[968.97,347.84],[975.22,344.76],[979.1,352.63],[972.85,355.71]]],
 [7,[[934.99,414.22],[946.05,406.59],[950.27,412.7],[939.21,420.34]]],
 [2,[[1017.08,272.37],[1018.68,271.88],[1027.85,275.98],[1028.81,275.54],[1032.49,277.19],[1030.92,280.71],[1034.39,282.28],[1032.37,287.13],[1031.09,287.05],[1028.87,287.77],[1027.61,290.21],[1022.95,288.01],[1023.34,284.12],[1022.58,281.69],[1021.3,280.23],[1018.39,278.39],[1015.02,276.83]]],
 [1,[[997.29,255.79],[996.27,258.07],[1019.85,268.64],[1018.4,271.87],[1028.12,276.23],[1028.89,276.09],[1032.86,277.87],[1031.48,280.95],[1035.12,282.58],[1037.65,276.91],[1030.5,273.71],[1031.63,271.18]]],
 [1,[[1027.54,273.5],[1034.36,276.55],[1033.36,278.77],[1026.55,275.72]]],
 [9,[[1032.82,277.32],[1034.04,277.86],[1032.35,281.63],[1031.14,281.08]]],
 [1,[[1002.12,238.72],[1004.51,239.79],[996.36,257.98],[993.97,256.9]]],
 [2,[[1001.39,260.03],[1019.24,268.03],[1017.26,272.44],[999.41,264.44]]],
 [2,[[999.52,269.7],[1017,277.54],[1015.02,281.95],[997.54,274.12]]],
 [1,[[1009.87,230.19],[1028.92,238.73],[1027.23,242.51],[1008.18,233.97]]],
 [1,[[851.07,450.09],[881.88,423.24],[885.52,427.41],[854.7,454.26]]],
 [1,[[868.49,474.88],[872.72,471.19],[877.48,476.66],[873.26,480.34]]],
 [1,[[871.33,472.77],[872.07,472.13],[876.47,477.18],[875.73,477.82]]],
 [1,[[854.12,453.8],[855.34,452.74],[872.06,471.94],[870.85,473]]],
 [1,[[852.6,452.93],[853.6,452.06],[857.57,456.62],[856.57,457.49]]],
 [1,[[875.44,478.27],[876.65,477.21],[893.38,496.41],[892.17,497.47]]],
 [1,[[888.84,494.53],[889.84,493.66],[893.81,498.22],[892.82,499.09]]],
 [1,[[857.39,439.8],[870.83,428.09],[876.08,434.11],[862.63,445.82]]],
 [1,[[891.79,496.83],[922.61,469.98],[926.24,474.15],[895.43,501]]],
 [1,[[900.47,447.02],[903.41,444.46],[908.17,449.93],[905.23,452.48]]],
 [1,[[900.84,447.06],[901.58,446.42],[905.97,451.47],[905.24,452.11]]],
 [1,[[883.93,427.83],[885.14,426.77],[901.87,445.97],[900.66,447.03]]],
 [1,[[883.49,426.02],[884.49,425.15],[888.46,429.71],[887.47,430.58]]],
 [1,[[905.25,452.3],[906.46,451.24],[923.19,470.44],[921.97,471.5]]],
 [1,[[919.74,467.62],[920.74,466.75],[924.71,471.31],[923.71,472.18]]],
 [1,[[903.48,492.7],[916.92,480.99],[917.68,481.86],[904.24,493.57]]],
 [2,[[844.1,448.68],[876.68,420.33],[877.96,420.6],[882.04,425.25],[849.77,453.76]]],
 [2,[[844.42,462.94],[848.23,459.62],[861.05,474.33],[857.24,477.65]]],
 [1,[[828.64,426.46],[849.56,406.16],[860.43,417.37],[839.52,437.67]]],
 [1,[[819.33,427.58],[824.71,422.37],[837.57,435.62],[832.19,440.83]]],
 [2,[[844.37,437.82],[850.71,431.67],[853.76,434.81],[847.42,440.97]]],
 [1,[[848.36,429.02],[851.5,425.97],[854.41,428.97],[851.27,432.02]]],
 [1,[[819.4,453.08],[839.76,433.32],[844.16,437.85],[823.8,457.61]]],
 [1,[[820.74,455.73],[833.49,443.36],[834.83,444.74],[822.09,457.12]]],
 [1,[[827.9,449.99],[829.71,448.24],[835.76,454.47],[833.95,456.23]]],
 [1,[[826.68,452.62],[845.43,434.42],[847.45,436.51],[828.7,454.7]]],
 [1,[[834.12,440.49],[837.4,437.31],[840.52,440.52],[837.24,443.7]]],
 [2,[[825.87,422.65],[835.12,413.67],[838.49,417.15],[829.24,426.13]]],
 [2,[[835.82,407.3],[846.35,397.07],[849.79,400.62],[839.26,410.84]]],
 [1,[[817.07,430.81],[819.71,428.24],[827.29,436.05],[824.64,438.62]]],
 [1,[[798.62,438.68],[800.15,437.19],[801.36,438.44],[799.82,439.93]]],
 [4,[[1066.36,749.65],[1079.5,728.72],[1092.02,736.56],[1093.07,735.6],[1095.19,736.82],[1095.87,735.83],[1096.63,734.91],[1097.47,734.05],[1098.38,733.28],[1099.36,732.58],[1100.4,731.98],[1101.48,731.46],[1102.6,731.04],[1103.76,730.73],[1104.94,730.51],[1106.13,730.4],[1107.33,730.39],[1108.52,730.49],[1109.7,730.69],[1110.86,730.99],[1111.99,731.39],[1113.08,731.89],[1116.12,733.66],[1119.06,732.25],[1121.28,733.37],[1120.45,736],[1120.72,743.85],[1125.52,752.77],[1135.77,762.86],[1116.72,783.42],[1097.4,780.64],[1090.52,783.27],[1088.38,785.37],[1086.64,783.01],[1087.25,781.04],[1083.8,778.56],[1082.87,777.8],[1082.02,776.95],[1081.24,776.04],[1080.55,775.06],[1079.94,774.03],[1079.43,772.95],[1079.01,771.82],[1078.69,770.67],[1078.48,769.49],[1078.36,768.3],[1078.36,767.1],[1078.45,765.9],[1078.65,764.72],[1078.95,763.56],[1079.36,762.43],[1079.86,761.34],[1080.45,760.3],[1078.43,758.93],[1078.84,757.57]]],
 [5,[[1021.6,688.14],[1023.15,685.67],[1084.85,724.39],[1083.3,726.86]]],
 [1,[[1022.94,686.02],[1023.16,685.67],[1084.85,724.38],[1084.63,724.73]]],
 [3,[[1019.66,691.24],[1021.56,688.21],[1083.26,726.92],[1081.35,729.95]]],
 [1,[[1077.72,727.73],[1079.69,724.58],[1082.65,726.44],[1080.68,729.58]]],
 [1,[[1065.93,720.33],[1067.9,717.18],[1070.86,719.04],[1068.89,722.19]]],
 [1,[[1050.66,710.75],[1052.64,707.6],[1055.6,709.46],[1053.62,712.61]]],
 [1,[[1035.45,701.2],[1037.42,698.06],[1040.38,699.91],[1038.41,703.06]]],
 [1,[[1021.44,692.41],[1023.42,689.27],[1026.38,691.12],[1024.4,694.27]]],
 [4,[[1066.46,749.66],[943.73,672.65],[938.37,664.88],[947.46,650.39],[956.77,651.88],[1079.5,728.89]]],
 [10,[[1057.74,740.53],[1059.85,737.17],[1069.83,743.43],[1067.72,746.79]]],
 [10,[[1042.47,730.95],[1044.58,727.59],[1056.31,734.95],[1054.2,738.31]]],
 [10,[[1027.21,721.37],[1029.32,718.01],[1041.04,725.37],[1038.94,728.73]]],
 [10,[[1011.94,711.79],[1014.05,708.43],[1025.78,715.79],[1023.67,719.15]]],
 [10,[[996.68,702.21],[998.79,698.85],[1010.51,706.21],[1008.41,709.57]]],
 [10,[[981.42,692.63],[983.52,689.27],[995.25,696.63],[993.14,699.99]]],
 [10,[[966.15,683.06],[968.26,679.69],[979.99,687.05],[977.88,690.41]]],
 [10,[[950.32,673.12],[952.43,669.76],[964.72,677.47],[962.61,680.83]]],
 [10,[[1065.39,728.33],[1067.5,724.97],[1077.48,731.24],[1075.38,734.6]]],
 [10,[[1050.13,718.75],[1052.23,715.39],[1063.96,722.75],[1061.85,726.11]]],
 [10,[[1034.86,709.17],[1036.97,705.81],[1048.7,713.17],[1046.59,716.53]]],
 [10,[[1019.6,699.59],[1021.71,696.23],[1033.43,703.59],[1031.32,706.95]]],
 [10,[[1004.33,690.02],[1006.44,686.66],[1018.17,694.01],[1016.06,697.37]]],
 [10,[[989.07,680.44],[991.18,677.08],[1002.9,684.44],[1000.79,687.8]]],
 [10,[[973.8,670.86],[975.91,667.5],[987.64,674.86],[985.53,678.22]]],
 [10,[[957.97,660.93],[960.08,657.57],[972.37,665.28],[970.26,668.64]]],
 [1,[[980.71,705.37],[982.53,702.48],[1016.08,723.53],[1014.27,726.43]]],
 [1,[[986.6,726.56],[998.99,706.82],[1005.01,710.59],[992.62,730.34]]],
 [1,[[977.31,718.02],[978.64,715.89],[1005.7,732.86],[1004.36,735]]],
 [1,[[984.64,733.92],[990.43,724.68],[992.65,726.07],[986.86,735.31]]],
 [1,[[982.77,704.47],[985.86,699.55],[998.22,707.31],[995.13,712.23]]],
 [1,[[1001.82,716.43],[1004.91,711.51],[1017.27,719.26],[1014.18,724.18]]],
 [1,[[995.16,719.62],[995.79,720.07],[996.37,720.59],[996.89,721.17],[997.34,721.8],[997.72,722.48],[998.01,723.19],[998.23,723.94],[998.36,724.71],[998.41,725.48],[998.36,726.26],[998.23,727.02],[998.02,727.77],[997.72,728.48],[997.35,729.16],[996.9,729.8],[996.38,730.37],[995.81,730.89],[995.17,731.34],[994.49,731.71],[993.78,732.01],[993.03,732.23],[992.26,732.36],[991.49,732.4],[990.71,732.36],[989.95,732.23],[989.2,732.01],[988.48,731.71],[987.8,731.34],[987.17,730.89],[986.59,730.37],[986.07,729.79],[985.62,729.16],[985.24,728.48],[984.94,727.76],[984.73,727.02],[984.6,726.25],[984.55,725.48],[984.6,724.7],[984.72,723.94],[984.94,723.19],[985.23,722.47],[985.61,721.8],[986.06,721.16],[986.57,720.58],[987.15,720.07],[987.79,719.62],[988.46,719.24],[989.18,718.95],[989.93,718.73],[990.69,718.6],[991.47,718.56],[992.24,718.6],[993.01,718.73],[993.76,718.95],[994.48,719.24]]],
 [8,[[999.05,711.21],[997.43,713.8],[997.75,714],[996.91,715.32],[996.68,715.18],[995.87,716.46],[996.13,716.63],[993.93,720.14],[993.43,719.83],[992.72,720.96],[992.07,720.73],[991.06,720.73],[990.52,721.06],[990.06,721.78],[989.68,722.08],[988.98,722.12],[988.3,722.64],[987.83,723.38],[987.62,724.25],[987.74,724.97],[987.73,725.44],[987.37,726.23],[987.44,726.91],[987.82,727.61],[988.37,728.13],[988.41,728.76],[988.79,729.35],[989.16,729.58],[989.86,729.67],[990.44,729.43],[991.15,729.7],[991.95,729.73],[992.59,729.51],[993.14,728.83],[993.56,728.62],[994.26,728.42],[994.96,727.85],[995.41,727.11],[995.6,726.27],[995.33,725.62],[995.43,725.14],[995.88,724.42],[995.94,723.79],[995.5,722.88],[995.01,722.39],[995.72,721.27],[995.22,720.95],[997.43,717.44],[997.69,717.6],[998.49,716.31],[998.26,716.17],[999.09,714.84],[999.41,715.04],[1001.03,712.45]]],
 [4,[[946.44,604.89],[948.95,606.96],[950.15,608.05],[951.87,609.78],[954.03,612.21],[956.01,614.78],[957.81,617.49],[959.03,619.6],[959.79,621.04],[961.14,623.99],[962.29,627.03],[963.01,629.36],[963.42,630.93],[964.08,634.12],[964.52,637.34],[964.7,639.77],[964.75,641.39],[964.74,643.02],[964.62,645.45],[964.27,648.68],[963.69,651.88],[962.9,655.03],[944.39,649.66],[944.88,647.7],[945.23,645.72],[945.43,643.71],[945.48,641.69],[945.38,639.67],[945.14,637.67],[944.75,635.69],[944.21,633.75],[943.54,631.85],[942.72,630],[941.77,628.22],[940.7,626.51],[939.5,624.89],[938.19,623.36],[936.77,621.93],[934.71,620.19]]],
 [4,[[949.52,626.51],[952.58,635.83],[944.36,638.53],[941.3,629.19]]],
 [4,[[957.72,623.77],[960.8,633.14],[952.19,635.97],[949.11,626.6]]],
 [4,[[1018.4,663.02],[1019.02,659.81],[1019.37,657.66],[1019.82,654.42],[1020.06,652.25],[1020.26,650.08],[1020.46,646.82],[1020.54,644.64],[1020.57,641.37],[1020.54,639.19],[1020.39,635.93],[1020.24,633.75],[1019.93,630.5],[1019.66,628.34],[1019.17,625.1],[1018.79,622.96],[1018.13,619.76],[1023.03,617.98],[1022.48,615.67],[1021.56,612.25],[1020.88,609.98],[1019.77,606.61],[1018.55,603.28],[1017.67,601.08],[1015.78,596.75],[1014.24,593.55],[1013.15,591.45],[1012.02,589.37],[1010.23,586.3],[1007.7,582.31],[1004.99,578.43],[1000.09,572.83],[996.59,567.54],[992.44,560.76],[983.47,563.41],[974.13,577.77],[965.28,584.95],[965.52,586.92],[977.95,595.22],[986.15,600.99],[993.86,609.95],[997.52,622.79],[998.84,623.04],[999.56,626.4],[1000.13,629.78],[1000.57,633.19],[1000.86,636.62],[1001.01,640.05],[1001.02,643.49],[1000.89,646.92],[1000.77,648.63],[1000.43,652.05],[999.94,655.45],[999.64,657.15],[998.95,660.51],[998.11,663.84],[997.14,667.14],[1000.43,670.49],[1007.94,670.44],[1010.9,667.41]]],
 [3,[[1001.25,625.28],[1001.75,628.01],[1002.16,630.75],[1002.48,633.51],[1002.72,636.28],[1002.89,640.43],[1002.9,643.21],[1002.81,645.99],[1002.64,648.76],[1002.37,651.52],[1001.81,655.64],[1001.31,658.38],[1000.73,661.09],[1000.07,663.79],[999.31,666.46],[1004.72,667.59],[1004.92,667.87],[1006,663.91],[1006.9,659.91],[1007.62,655.87],[1008.15,651.8],[1008.51,647.72],[1008.67,643.62],[1008.65,639.52],[1008.54,636.78],[1008.34,634.05],[1007.88,629.98],[1007.25,625.92],[1006.71,624.75]]],
 [3,[[991.8,594.35],[993.66,597.37],[995.4,600.47],[996.49,602.57],[998.02,605.77],[1001.05,605.52],[996.26,594.24],[991.84,593.71]]],
 [3,[[991.52,576.52],[993.94,590.11],[996.8,590.7],[993.59,575.45]]],
 [4,[[1021.14,619.16],[1021.83,622.53],[1022.22,624.79],[1022.57,627.05],[1023.01,630.47],[1023.23,632.75],[1023.48,636.18],[1023.63,640.77],[1023.63,643.06],[1023.54,646.5],[1023.42,648.79],[1023.14,652.22],[1022.6,656.77],[1022.25,659.04],[1021.64,662.43],[1028.52,663.78],[1029.4,658.69],[1030.05,653.57],[1030.46,648.43],[1030.62,644.3],[1030.61,639.14],[1030.36,633.98],[1029.88,628.84],[1029.16,623.73],[1028.61,620.67],[1027.98,617.64]]],
 [4,[[1014.95,594.92],[1015.73,594.63],[1016.55,594.56],[1017.37,594.72],[1018.11,595.09],[1018.72,595.64],[1019.16,596.35],[1019.4,597.14],[1019.43,597.56],[1019.33,598.38],[1019.01,599.14],[1018.5,599.79],[1018.18,600.06],[1017.45,600.45],[1014.75,601.23],[1013.36,595.61]]],
 [4,[[1022.28,607.07],[1023.35,610.47],[1024.09,613.03],[1025.37,618.22],[1026.77,617.91],[1026.06,614.91],[1025.27,611.92],[1024.57,609.55],[1023.63,606.62]]],
 [4,[[991.82,559.36],[991.3,567.52],[976.5,576.79],[965.06,590.39],[950.6,603.69],[948.1,598.63],[963.62,583.53],[978.66,563.34]]],
 [4,[[1016.96,690.09],[1020.68,684.17],[1016.32,681.44],[1022.74,671.21],[1015.41,666.61],[1017.77,662.67],[1012.06,662.72],[1004.42,667.66],[998.12,669.73],[992.87,674.97]]],
 [4,[[1015.27,666.52],[1017.71,662.63],[1034.19,672.97],[1031.75,676.86]]],
 [4,[[965.36,657.61],[966.58,651.99],[996.64,667.45],[1000.72,670.68],[995.41,676.48]]],
 [4,[[811.94,631.33],[821.12,615.37],[833.63,596.64],[855.8,562.21],[862.85,551.54],[870.75,556.67],[860.04,574.72],[854.01,585.05],[853.93,587.23],[848.85,598.61],[845.56,603.6],[840.39,608.19],[838.31,609.96],[831.22,619.93],[820.32,637.06]]],
 [4,[[848.96,612.07],[840.51,625.55],[826.17,618.18],[835.13,603.9]]],
 [4,[[870.32,578.04],[861.86,591.52],[847.52,584.16],[856.49,569.87]]],
 [4,[[892.05,661.02],[877.77,671.98],[866.09,662.18],[868.4,658.89],[872.6,661.63],[879.29,653.87],[882.08,658.11],[884.27,654.47],[890.41,653.54]]],
 [4,[[871.45,661.22],[869.74,663.57],[856.95,660.66],[841.24,651.25],[828.68,642.78],[819.45,636.74],[821.92,632.81],[833.23,640.63],[851.26,651.83],[864.77,660.54],[866.6,658.19]]],
 [4,[[923.84,610.36],[927.5,592.74],[913.59,586.48],[911.63,589.99],[915.93,592.58],[911.85,601.98],[916.89,602.65],[914.56,606.21],[916.39,612.13]]],
 [4,[[915.05,591.72],[916.43,589.16],[908.25,578.91],[892.94,568.86],[879.85,561.23],[870.39,555.55],[867.93,559.49],[879.89,566.27],[897.82,577.63],[911.54,586.01],[910.22,588.68]]],
 [1,[[888.25,646.74],[878.02,663.04],[876,667.09],[877.45,669.78],[885.61,674.29],[891.34,672.79],[898.69,663.49],[899.98,656.82],[897.6,652.37]]],
 [1,[[894.15,649.44],[880.61,671.02],[885.73,674.03],[891.28,672.87],[898.93,662.82],[901.5,656.65]]],
 [1,[[876.93,661.05],[874.91,661.29],[871.6,666.55],[876.04,669.62],[880.33,663.93]]],
 [1,[[909.33,613.15],[919.56,596.85],[922.69,592.68],[925.75,592.82],[933.35,598.2],[934.13,604.6],[928.95,615.27],[923.5,619.32],[918.46,619.12]]],
 [1,[[914.33,617.29],[928.23,595.12],[933.17,598.42],[934.18,604.52],[928.45,615.77],[924.02,620.77]]],
 [1,[[917.29,596.73],[916.62,594.81],[919.92,589.54],[924.62,592.2],[921.36,598.54]]],
 [1,[[875.71,667.98],[882.5,659.29],[889.35,668.25],[885.54,674.12]]],
 [1,[[927.15,607.82],[932.34,593.38],[939.36,596.07],[946.89,602.04],[935.93,615.08],[933.32,616.99],[932.26,618.87],[927.44,615.75]]],
 [1,[[826.07,589.52],[825.67,588.6],[824.79,587.2],[821.76,585.27],[825.06,580.01],[828.15,581.92],[830.79,582.01]]],
 [1,[[756.78,854.02],[759.13,853.96],[759.96,885.02],[757.61,885.08]]],
 [1,[[757.23,860.98],[760.13,860.91],[760.18,863.07],[757.29,863.15]]],
 [1,[[757.63,876.03],[760.53,875.95],[760.58,878.12],[757.69,878.2]]],
 [1,[[753.82,886.75],[767.1,886.4],[767.23,891.16],[753.94,891.52]]],
 [2,[[661.34,898.29],[669.11,898.09],[670.19,938.84],[662.42,939.05]]],
 [1,[[680.21,941.81],[698.37,941.32],[698.43,943.61],[680.27,944.1]]],
 [1,[[715.21,852.17],[750.23,851.24],[750.29,853.7],[715.28,854.63]]],
 [1,[[668.92,897.81],[671.84,897.73],[672.88,936.86],[669.96,936.93]]],
 [1,[[736.63,923.87],[739.43,920.92],[745.35,926.52],[742.54,929.48]]],
 [2,[[745.36,898.51],[763.16,897.1],[768.49,896.33],[771.69,895.13],[774.32,899.99],[777.4,904.74],[771.06,903.03],[748.18,904.94],[743.94,909.07]]],
 [1,[[697.58,871.44],[696.89,872.85],[695.83,874.61],[694.95,875.83],[693.64,877.35],[692.57,878.4],[691.02,879.69],[689.32,880.83],[687.94,881.6],[685.21,879.05],[685.58,877.52],[677.12,869.56],[679.81,865.92],[685.11,861.55],[693.24,869.04],[694.69,868.61]]],
 [7,[[703.48,840.7],[707.03,840.61],[707.6,862.01],[704.05,862.1]]],
 [7,[[673.44,884.55],[678.68,884.41],[678.86,891.13],[673.62,891.27]]],
 [7,[[665.89,886.54],[674.21,886.32],[674.29,889.59],[665.98,889.81]]],
 [2,[[660.46,887.96],[673.34,887.62],[673.42,890.43],[660.53,890.78]]],
 [1,[[716.49,927.58],[716.51,925.86],[716.61,924.23],[716.8,922.67],[717.05,921.19],[717.38,919.76],[717.76,918.39],[718.19,917.07],[718.94,915.18],[720.09,912.82],[720.74,911.7],[721.78,910.09],[722.92,908.57],[723.72,907.6],[725,906.22],[725.91,905.35],[727.34,904.11],[728.85,902.95],[729.92,902.23],[731.59,901.22],[732.76,900.6],[734.61,899.75],[736.57,899.02],[737.95,898.59],[740.13,898.06],[741.67,897.8],[743.3,897.6],[745.01,897.5],[747.13,899.2],[747.09,900.76],[747.85,902.14],[748.07,903],[748.17,904.39],[748.08,905.6],[747.88,906.71],[747.46,908.26],[746.93,909.7],[746.32,911.07],[745.41,912.81],[744.42,914.46],[743.07,916.43],[741.63,918.31],[740.4,919.74],[739.12,921.12],[737.44,922.77],[735.66,924.33],[734.17,925.52],[732.61,926.63],[730.97,927.67],[729.23,928.62],[727.85,929.25],[726.37,929.8],[725.31,930.09],[724.16,930.31],[723.54,930.37],[722.14,930.34],[721.28,930.17],[719.86,929.47],[718.43,929.58]]],
 [1,[[745.67,886.56],[762.14,886.12],[762.19,887.86],[745.72,888.3]]],
 [1,[[763.7,971.69],[769.21,976.18],[767.75,977.97],[762.24,973.48]]],
 [7,[[801.48,974.67],[791.24,976.31],[790.32,970.55],[800.56,968.92]]],
 [7,[[791.25,962.12],[799.83,960.7],[800.62,965.47],[792.03,966.88]]],
 [1,[[794.8,968.93],[797.01,968.58],[797.18,969.64],[794.96,969.99]]],
 [1,[[794.76,966.36],[796.97,966.01],[797.14,967.06],[794.93,967.41]]],
 [2,[[874.34,1030.51],[878.83,1033.08],[883.71,1034.74],[880.88,1034.63],[878.42,1034.86],[876.45,1035.62],[874.92,1037.24],[873.97,1039.12],[873.07,1042.55],[871.48,1043.67]]],
 [2,[[874.16,1021.68],[875.9,1021.68],[876.29,1022.62],[877.42,1023.34],[881.51,1025.38],[877.57,1027.59],[874.79,1027.22]]],
 [2,[[600.75,1124.63],[603.08,1126.71],[604.61,1129.08],[605.43,1131.74],[614.71,1132.04],[617.49,1126.93],[620.26,1124.79]]],
 [1,[[874.32,1020.47],[880.22,1022.47],[879.54,1024.48],[873.64,1022.48]]],
 [1,[[818.56,1076.37],[824.34,1076.37],[824.34,1079.74],[818.56,1079.74]]],
 [1,[[818.95,1060.39],[823.95,1060.39],[823.95,1063.18],[818.95,1063.18]]],
 [2,[[830.1,1081.89],[812.79,1081.89],[812.89,1082.33],[814.06,1082.45],[815.19,1082.79],[816.23,1083.35],[817.14,1084.1],[817.89,1085.01],[818.44,1086.05],[818.79,1087.17],[818.9,1088.35],[823.99,1088.35],[824.11,1087.17],[824.45,1086.05],[825.01,1085.01],[825.76,1084.1],[826.67,1083.35],[827.71,1082.79],[828.83,1082.45],[830.01,1082.33]]],
 [2,[[818.88,1087.28],[824.02,1087.28],[824.02,1096.03],[825.24,1097.24],[827.33,1098.44],[824.04,1103.69],[817.81,1106.96],[817.17,1103.7],[818.88,1101.21]]],
 [2,[[813.88,1089.71],[819.01,1089.71],[819.01,1097.95],[813.88,1097.95]]],
 [2,[[823.89,1088.53],[829.01,1088.53],[829.01,1094.02],[823.89,1094.02]]],
 [1,[[795.61,1072.8],[800.35,1072.8],[800.35,1074.27],[795.61,1074.27]]],
 [1,[[796.06,1070.85],[797.32,1070.85],[797.32,1074.09],[796.06,1074.09]]],
 [1,[[792.46,1071.68],[796.76,1071.68],[796.76,1073.17],[792.46,1073.17]]],
 [2,[[877.24,968.72],[875.45,963.09],[887.1,960.57],[886.12,956.28],[889.82,954.9],[889.7,952.54],[891.8,952],[897.33,955.49],[900.12,961.71],[902.68,961.03],[905.03,968.42],[898.1,970.61],[896.26,969.46],[879.19,974.87]]],
 [2,[[897.99,962.08],[903.03,960.49],[905.62,968.67],[900.58,970.27]]],
 [1,[[900.39,961.54],[899.9,959.72],[899.66,958.48],[899.5,957.23],[899.4,955.97],[899.38,954.71],[899.49,952.83],[899.76,950.96],[900.03,949.73],[900.37,948.51],[901.02,946.74],[901.81,945.02],[902.43,943.92],[903.1,942.86],[904.23,941.34],[905.48,939.93],[906.39,939.05],[907.34,938.22],[908.85,937.09],[910.46,936.1],[912.15,935.25],[913.31,934.76],[914.5,934.35],[916.01,939.1],[914.64,939.6],[913.76,940],[912.48,940.69],[911.26,941.49],[910.12,942.4],[909.41,943.05],[908.41,944.11],[907.51,945.26],[906.47,946.89],[905.63,948.64],[905,950.47],[904.58,952.37],[904.38,954.29],[904.42,956.23],[904.67,958.16],[905.15,960.04]]],
 [7,[[900.18,961.61],[899.82,960.36],[899.54,959.1],[899.26,957.17],[899.16,955.23],[899.22,953.28],[899.36,951.99],[899.58,950.71],[900.04,948.83],[900.68,946.99],[901.47,945.21],[902.08,944.07],[902.76,942.96],[903.9,941.39],[905.18,939.92],[906.58,938.57],[908.1,937.35],[909.17,936.61],[910.28,935.94],[911.43,935.34],[912.61,934.8],[914.43,934.13],[914.5,934.35],[913.29,934.77],[912.11,935.27],[910.39,936.14],[908.76,937.16],[907.22,938.32],[905.8,939.62],[904.91,940.55],[904.08,941.53],[902.95,943.09],[901.97,944.74],[901.13,946.47],[900.45,948.28],[899.94,950.13],[899.69,951.39],[899.51,952.66],[899.39,954.58],[899.44,956.51],[899.56,957.79],[899.77,959.05],[900.04,960.31],[900.4,961.54]]],
 [1,[[899.78,961.74],[899.27,959.86],[898.93,957.94],[898.8,956.65],[898.74,955.35],[898.79,953.41],[898.92,952.12],[899.13,950.84],[899.57,948.94],[900.18,947.09],[900.68,945.89],[901.24,944.72],[901.87,943.59],[902.57,942.5],[903.73,940.93],[905.02,939.48],[906.43,938.14],[907.44,937.32],[908.49,936.56],[910.14,935.53],[911.3,934.93],[912.48,934.4],[914.31,933.73],[914.44,934.16],[913.24,934.58],[912.07,935.07],[910.36,935.92],[908.74,936.93],[907.71,937.67],[906.73,938.48],[905.79,939.34],[904.91,940.25],[903.68,941.71],[902.59,943.28],[901.64,944.93],[900.83,946.66],[900.38,947.85],[900,949.06],[899.57,950.92],[899.29,952.81],[899.18,954.71],[899.2,955.98],[899.3,957.25],[899.47,958.51],[899.71,959.76],[900.2,961.6]]],
 [1,[[901.19,960.31],[904.83,959.16],[907.41,967.31],[903.78,968.46]]],
 [1,[[901.54,959.82],[907.44,957.96],[907.87,959.33],[901.98,961.19]]],
 [1,[[914,934.47],[922.51,931.77],[923.04,933.43],[914.52,936.12]]],
 [1,[[919.24,933.78],[922.32,932.8],[927.37,948.74],[924.29,949.72]]],
 [1,[[921.56,943.45],[927.76,941.49],[931.2,952.36],[925.01,954.32]]],
 [1,[[923.26,954.18],[927.73,952.77],[928.92,956.53],[924.45,957.94]]],
 [1,[[900.74,961.21],[903.22,960.41],[905.7,968.07],[901.34,969.72],[900.82,967.86],[902.34,966.52]]],
 [1,[[909.06,931.61],[911.82,930.76],[913.76,936.1],[911.16,937.01]]],
 [1,[[914.05,934.66],[922.53,932.02],[923.18,933.97],[914.66,936.61]]],
 [1,[[921.9,930.48],[926.15,928.74],[930.4,941.54],[925.84,942.93]]],
 [1,[[934.04,939.88],[937.26,938.62],[939.41,944.4],[941.35,948.94],[941.11,951.23],[941.18,952.51],[938.2,953.52]]],
 [2,[[890.12,970.47],[896.37,968.36],[897.17,971.71],[894.58,972.88],[893.97,971.16]]],
 [1,[[901.09,968.97],[906.5,967.26],[906.8,968.23],[901.39,969.94]]],
 [1,[[901.35,969.29],[903.1,968.74],[903.23,969.16],[901.48,969.71]]],
 [1,[[911.1,958.15],[910.77,956.83],[910.65,955.92],[910.62,954.56],[910.77,953.2],[910.96,952.31],[911.4,951.02],[912,949.79],[912.76,948.66],[913.66,947.63],[914.33,947.02],[915.43,946.21],[916.21,945.75],[917.46,945.2],[922.55,943.55],[926.01,954.8],[924.27,955.91],[924.75,957.9],[911.93,961.91],[910.76,958.06]]],
 [2,[[913.14,955.66],[913.12,954.79],[913.19,953.92],[913.36,953.07],[913.61,952.24],[913.96,951.44],[914.39,950.68],[914.91,949.98],[915.5,949.34],[916.5,948.5],[917.24,948.05],[919.88,947.49],[920.83,947.81],[922.62,953.23],[922.02,954.5],[914.9,956.89],[913.87,956.63]]],
 [1,[[922.67,932.37],[926.18,931.26],[926.97,933.76],[923.46,934.87]]],
 [1,[[927.19,928.83],[930.38,927.82],[931.17,930.32],[927.98,931.33]]],
 [1,[[924.16,934.54],[927.67,933.43],[928.47,935.93],[924.96,937.04]]],
 [1,[[928.69,931],[931.88,929.99],[932.67,932.49],[929.48,933.5]]],
 [1,[[925.66,936.71],[929.17,935.59],[929.96,938.09],[926.45,939.21]]],
 [1,[[930.18,933.17],[933.37,932.16],[934.16,934.66],[930.97,935.67]]],
 [1,[[927.15,938.87],[930.66,937.76],[931.45,940.26],[927.94,941.38]]],
 [1,[[931.67,935.34],[934.87,934.33],[935.66,936.83],[932.47,937.84]]],
 [1,[[928.65,941.04],[932.16,939.93],[932.95,942.43],[929.44,943.54]]],
 [1,[[933.17,937.51],[936.36,936.5],[937.15,939],[933.96,940.01]]],
 [1,[[922.47,929.29],[927.72,927.63],[928.16,929.02],[922.91,930.68]]],
 [1,[[921.9,941.04],[926.6,939.55],[927.65,942.87],[922.95,944.35]]],
 [1,[[930.6,939.67],[937.29,937.55],[938.09,940.1],[931.41,942.22]]],
 [1,[[933.65,939.03],[937.31,937.87],[940.09,946.68],[936.44,947.83]]],
 [1,[[936.54,947.97],[939.66,946.98],[941.36,952.34],[938.24,953.33]]],
 [1,[[926.01,967.63],[945.82,961.36],[946.42,963.24],[926.61,969.52]]],
 [1,[[898.43,977.05],[935.78,965.22],[936.36,967.04],[899,978.87]]],
 [1,[[895.48,971.08],[897.93,970.31],[900.48,978.35],[898.03,979.12]]],
 [1,[[923.48,970.01],[928.48,968.43],[929.33,971.12],[924.33,972.71]]],
 [1,[[942.81,953.23],[944.35,952.74],[947.43,962.49],[945.9,962.98]]],
 [1,[[892.64,966.99],[894.95,966.26],[898.88,978.66],[896.57,979.39]]],
 [1,[[896.31,977.49],[900.04,976.31],[900.69,978.37],[896.96,979.55]]],
 [1,[[944.66,962.77],[947.97,961.72],[948.52,963.46],[945.22,964.51]]],
 [1,[[927.16,968.44],[941.28,963.97],[941.77,965.51],[927.65,969.98]]],
 [1,[[425.8,867.69],[419.85,867.69],[419.85,866.04],[425.8,866.04]]],
 [1,[[427.67,848.18],[433.62,848.18],[433.62,849.83],[427.67,849.83]]],
 [1,[[403.16,821.47],[409.11,821.47],[409.11,823.12],[403.16,823.12]]],
 [1,[[386.57,851.91],[411.6,851.91],[411.6,860.77],[386.57,860.77]]],
 [1,[[386.13,848.38],[396.72,848.38],[396.72,852.4],[386.13,852.4]]],
 [1,[[345.24,788.2],[340.9,788.2],[340.9,786.55],[345.24,786.55]]],
 [1,[[362.33,788.2],[357.98,788.2],[357.98,786.55],[362.33,786.55]]],
 [1,[[316.87,767.97],[321.22,767.97],[321.22,769.63],[316.87,769.63]]],
 [1,[[302.11,767.97],[306.46,767.97],[306.46,769.63],[302.11,769.63]]],
 [1,[[283.6,786.69],[279.25,786.69],[279.25,785.03],[283.6,785.03]]],
 [1,[[298.36,786.69],[294.01,786.69],[294.01,785.03],[298.36,785.03]]],
 [1,[[261.94,817.56],[257.59,817.56],[257.59,815.91],[261.94,815.91]]],
 [1,[[276.7,817.56],[272.35,817.56],[272.35,815.91],[276.7,815.91]]],
 [1,[[243.92,849.57],[239.57,849.57],[239.57,847.91],[243.92,847.91]]],
 [1,[[258.68,849.57],[254.33,849.57],[254.33,847.91],[258.68,847.91]]],
 [1,[[328.06,857.21],[322.88,854.3],[323.69,852.86],[328.87,855.77]]],
 [1,[[365.85,879.86],[360.67,876.94],[361.48,875.5],[366.66,878.41]]],
 [1,[[408.44,904.4],[403.26,901.48],[404.07,900.04],[409.25,902.96]]],
 [1,[[308.82,886.11],[303.63,883.2],[304.45,881.75],[309.63,884.67]]],
 [1,[[351.17,909.69],[345.99,906.78],[346.8,905.34],[351.98,908.25]]],
 [1,[[373.69,926.83],[376.04,922.67],[403.12,937.91],[400.78,942.07]]],
 [1,[[410.62,938.76],[421.71,919.05],[425.31,921.07],[414.22,940.78]]],
 [1,[[366.47,939.99],[368.66,936.1],[408.04,958.26],[405.85,962.15]]],
 [7,[[276.89,773.95],[287.48,773.95],[287.48,784.3],[276.89,784.3]]],
 [7,[[292.17,770.82],[302.52,770.82],[302.52,784.54],[292.17,784.54]]],
 [7,[[310.82,770.34],[314.19,770.34],[314.19,783.09],[310.82,783.09]]],
 [7,[[325.86,769.86],[334.29,769.86],[334.29,782.13],[325.86,782.13]]],
 [7,[[282.43,769.74],[329.59,769.74],[329.59,772.14],[282.43,772.14]]],
 [7,[[254.39,805.83],[264.74,805.83],[264.74,817.39],[254.39,817.39]]],
 [7,[[262.58,810.89],[274.85,810.89],[274.85,816.66],[262.58,816.66]]],
 [7,[[235.02,837.96],[243.68,837.96],[243.68,848.31],[235.02,848.31]]],
 [7,[[249.7,842.29],[270.4,842.29],[270.4,847.83],[249.7,847.83]]],
 [7,[[274.25,859.14],[278.58,859.14],[278.58,863.23],[274.25,863.23]]],
 [1,[[412.29,868.53],[456.5,868.53],[456.5,882.77],[412.29,882.77]]],
 [7,[[420.8,863.65],[424.85,863.65],[424.85,868.48],[420.8,868.48]]],
 [1,[[464.32,847.33],[420.11,847.33],[420.11,833.1],[464.32,833.1]]],
 [7,[[432.67,850.58],[428.62,850.58],[428.62,847.38],[432.67,847.38]]],
 [1,[[416.67,820.62],[372.46,820.62],[372.46,806.39],[416.67,806.39]]],
 [7,[[408.16,829.01],[404.11,829.01],[404.11,820.67],[408.16,820.67]]],
 [1,[[333.04,788.92],[370.19,788.92],[370.19,801.16],[333.04,801.16]]],
 [7,[[341.5,783.22],[344.64,783.22],[344.64,789.24],[341.5,789.24]]],
 [7,[[358.58,783.22],[361.73,783.22],[361.73,789.24],[358.58,789.24]]],
 [1,[[327.92,767.26],[295.42,767.26],[295.42,755.02],[327.92,755.02]]],
 [7,[[320.62,781.55],[317.47,781.55],[317.47,766.94],[320.62,766.94]]],
 [7,[[305.86,781.55],[302.71,781.55],[302.71,766.94],[305.86,766.94]]],
 [1,[[272.56,787.4],[305.05,787.4],[305.05,799.64],[272.56,799.64]]],
 [7,[[279.85,783.94],[283,783.94],[283,787.72],[279.85,787.72]]],
 [7,[[294.61,783.94],[297.76,783.94],[297.76,787.72],[294.61,787.72]]],
 [1,[[250.9,818.27],[283.4,818.27],[283.4,830.52],[250.9,830.52]]],
 [7,[[258.19,814.96],[261.34,814.96],[261.34,818.6],[258.19,818.6]]],
 [7,[[272.95,814.96],[276.1,814.96],[276.1,818.6],[272.95,818.6]]],
 [1,[[232.88,850.28],[265.37,850.28],[265.37,862.52],[232.88,862.52]]],
 [7,[[240.17,846.75],[243.32,846.75],[243.32,850.6],[240.17,850.6]]],
 [7,[[254.93,846.75],[258.08,846.75],[258.08,850.6],[254.93,850.6]]],
 [1,[[296.69,839.98],[333.73,860.82],[326.77,873.19],[289.73,852.35]]],
 [7,[[328.3,846.61],[331.83,848.6],[327.08,857.03],[323.55,855.04]]],
 [1,[[302.14,841.91],[305.41,843.76],[304.23,845.85],[300.96,844.01]]],
 [1,[[325.97,855.33],[329.25,857.17],[328.07,859.27],[324.79,857.42]]],
 [1,[[345.89,869.05],[380.27,888.39],[373.43,900.54],[339.05,881.2]]],
 [7,[[365.79,867.8],[371,870.74],[365.71,880.14],[360.5,877.21]]],
 [1,[[350.93,870.75],[354.2,872.59],[353.02,874.69],[349.75,872.84]]],
 [1,[[372.92,883.12],[376.2,884.97],[375.02,887.06],[371.74,885.22]]],
 [1,[[388.48,893.59],[422.86,912.93],[416.02,925.08],[381.64,905.74]]],
 [7,[[408.61,891.95],[413.82,894.88],[408.3,904.69],[403.09,901.75]]],
 [1,[[393.52,895.29],[396.8,897.13],[395.61,899.23],[392.34,897.39]]],
 [1,[[415.52,907.67],[418.79,909.51],[417.61,911.61],[414.34,909.77]]],
 [1,[[288.86,875.3],[323.23,894.65],[316.4,906.8],[282.02,887.45]]],
 [7,[[308.46,874.59],[313.67,877.52],[308.68,886.4],[303.46,883.46]]],
 [1,[[293.9,877],[297.17,878.85],[295.99,880.94],[292.71,879.1]]],
 [1,[[315.89,889.38],[319.16,891.22],[317.98,893.32],[314.71,891.48]]],
 [1,[[331.21,898.88],[365.59,918.23],[358.75,930.38],[324.37,911.03]]],
 [7,[[350.59,898.57],[355.8,901.5],[351.03,909.98],[345.82,907.05]]],
 [1,[[336.25,900.59],[339.52,902.43],[338.34,904.53],[335.07,902.68]]],
 [1,[[358.24,912.96],[361.52,914.8],[360.34,916.9],[357.06,915.06]]],
 [1,[[283.52,864.77],[288.96,867.83],[280.37,883.1],[274.93,880.04]]],
 [1,[[286.11,865.41],[290.3,867.76],[285,877.17],[280.82,874.82]]],
 [1,[[261.86,870.03],[276.09,878.03],[272.67,884.1],[258.45,876.1]]],
 [1,[[269.64,861.42],[275.7,864.84],[269.23,876.34],[263.16,872.93]]],
 [1,[[274.06,857.11],[282.21,861.7],[280.21,865.25],[272.06,860.67]]],
 [7,[[388.55,858.54],[393.12,854.44],[407.32,853.24],[410.21,855.89],[411.89,862.63],[406.12,865.03],[393.85,865.27],[386.63,862.63]]],
 [1,[[385.88,830.32],[388.34,830.32],[388.34,837.66],[385.88,837.66]]],
 [1,[[390.93,830.32],[393.39,830.32],[393.39,837.66],[390.93,837.66]]],
 [1,[[396.95,830.32],[399.41,830.32],[399.41,837.66],[396.95,837.66]]],
 [1,[[403.68,830.32],[406.14,830.32],[406.14,837.66],[403.68,837.66]]],
 [7,[[470.84,833.45],[479.04,833.45],[479.04,869.18],[470.84,869.18]]],
 [7,[[425.37,849.45],[427.3,849.45],[427.3,864.73],[425.37,864.73]]],
 [7,[[441.97,849.45],[443.9,849.45],[443.9,864.73],[441.97,864.73]]],
 [7,[[454.49,849.45],[456.41,849.45],[456.41,864.73],[454.49,864.73]]],
 [1,[[425.66,912.94],[428.79,907.37],[452.46,920.69],[449.32,926.25]]],
 [1,[[393.09,891.93],[395.11,888.34],[435.95,911.32],[433.93,914.91]]],
 [1,[[432.33,901.08],[435.46,895.51],[459.13,908.83],[455.99,914.4]]],
 [1,[[398.63,882.08],[400.37,878.99],[441.21,901.96],[439.47,905.06]]],
 [1,[[429.59,915.08],[439.16,898.07],[452.96,905.83],[443.39,922.84]]],
 [1,[[418.54,952.86],[434.81,923.94],[443.38,928.76],[427.11,957.68]]],
 [1,[[427.73,956.57],[446.21,923.73],[449.42,925.54],[430.94,958.38]]],
 [1,[[410.85,952.59],[419.29,951.21],[420.23,949.44],[428.95,954.24],[421.45,967.56],[418.41,968.22],[405.08,960.51]]],
 [1,[[362.74,940.16],[365.01,936.14],[415.28,964.43],[413.01,968.45]]],
 [1,[[404.32,964.47],[408.15,957.32],[422.55,965.42],[427.52,956.55],[431,958.5],[426.45,966.48],[423.39,969.88],[419.68,971.32],[415.31,970.79]]],
 [1,[[451.67,906.37],[485.8,843.11],[491.33,846.1],[457.21,909.35]]],
 [1,[[449.13,904.97],[455.4,893.83],[458.04,895.32],[451.77,906.46]]],
 [1,[[408.21,938.66],[419.54,918.54],[424.74,921.47],[413.42,941.59]]],
 [1,[[419.46,918.96],[424.17,910.61],[428.11,912.83],[423.41,921.18]]],
 [1,[[377.49,928.27],[383.8,917.06],[407.38,930.33],[401.07,941.54]]],
 [1,[[367.45,922.08],[372.05,913.91],[386.96,922.3],[382.36,930.47]]],
 [1,[[378.9,916.96],[384.34,907.3],[387.11,908.86],[381.67,918.53]]],
 [1,[[407.75,930.6],[421.59,905.99],[425.68,908.29],[411.83,932.9]]],
 [1,[[361.67,927.46],[369.22,931.71],[364.16,940.72],[356.6,936.47]]],
 [1,[[352.65,928.94],[359.76,932.94],[357.8,936.42],[350.69,932.42]]],
 [1,[[365.51,936.17],[372.62,940.17],[370.66,943.65],[363.55,939.66]]],
 [1,[[417.39,962.49],[421.28,955.56],[425.4,957.88],[421.51,964.8]]],
 [7,[[347.05,871.81],[349.49,867.47],[379.94,884.61],[377.5,888.94]]],
 [7,[[373.03,899.63],[379.07,888.92],[382.89,891.07],[376.86,901.79]]],
 [7,[[364.47,837.67],[364.58,838.31],[364.58,838.96],[364.48,839.63],[364.27,840.31],[363.95,840.97],[363.53,841.62],[363.02,842.24],[362.42,842.83],[361.74,843.38],[360.99,843.88],[360.18,844.32],[359.33,844.7],[358.43,845.02],[357.51,845.26],[356.58,845.43],[355.64,845.53],[354.72,845.54],[353.82,845.48],[352.96,845.34],[352.15,845.12],[351.39,844.83],[350.71,844.48],[350.11,844.06],[349.59,843.58],[349.17,843.05],[348.84,842.48],[348.62,841.86],[348.51,841.23],[348.51,840.57],[348.61,839.9],[348.83,839.22],[349.14,838.56],[349.56,837.91],[350.07,837.29],[350.67,836.7],[351.35,836.15],[352.1,835.65],[352.91,835.21],[353.77,834.83],[354.66,834.51],[355.58,834.27],[356.52,834.1],[357.45,834.01],[358.37,833.99],[359.27,834.05],[360.13,834.19],[360.94,834.41],[361.7,834.7],[362.38,835.05],[362.98,835.47],[363.5,835.95],[363.92,836.48],[364.25,837.05]]],
 [7,[[363.71,837.87],[363.82,838.46],[363.83,839.08],[363.74,839.71],[363.55,840.33],[363.27,840.95],[362.9,841.56],[362.44,842.13],[361.9,842.68],[361.29,843.19],[360.61,843.65],[359.88,844.06],[359.11,844.41],[358.3,844.69],[357.47,844.92],[356.62,845.07],[355.77,845.15],[354.94,845.15],[354.12,845.09],[353.34,844.95],[352.6,844.74],[351.92,844.47],[351.29,844.13],[350.74,843.73],[350.27,843.28],[349.88,842.78],[349.58,842.24],[349.38,841.66],[349.27,841.07],[349.26,840.45],[349.35,839.82],[349.54,839.2],[349.82,838.58],[350.2,837.98],[350.65,837.4],[351.19,836.85],[351.8,836.34],[352.48,835.88],[353.21,835.47],[353.98,835.12],[354.79,834.84],[355.63,834.61],[356.47,834.46],[357.32,834.38],[358.16,834.38],[358.97,834.44],[359.75,834.58],[360.49,834.79],[361.18,835.06],[361.8,835.4],[362.35,835.8],[362.82,836.25],[363.21,836.75],[363.51,837.29]]],
 [7,[[360.04,838.84],[360.1,839.22],[360.08,839.62],[359.98,840.02],[359.81,840.42],[359.56,840.8],[358.87,841.48],[357.97,842.02],[357.47,842.21],[356.42,842.43],[355.89,842.45],[354.89,842.31],[354.44,842.16],[354.03,841.95],[353.69,841.69],[353.4,841.39],[353.19,841.06],[353.05,840.69],[352.99,840.31],[353.01,839.91],[353.11,839.51],[353.28,839.11],[353.53,838.73],[354.22,838.05],[354.65,837.76],[355.62,837.32],[356.67,837.1],[357.2,837.08],[357.71,837.12],[358.65,837.37],[359.06,837.58],[359.4,837.84],[359.69,838.14],[359.9,838.47]]],
 [2,[[300.34,826.33],[303.73,820.3],[322.68,830.97],[319.29,836.99]]],
 [1,[[164,920.51],[182.32,914.84],[187.08,913.51],[191.12,912.51],[198.82,910.87],[205.81,909.62],[212.07,908.74],[217.57,908.22],[220.28,908.07],[223.02,907.99],[226.47,907.99],[229.26,908.06],[236.34,908.45],[244.18,909.12],[249.75,909.79],[255.27,910.68],[260.74,911.79],[266.88,913.29],[270.93,914.43],[274.28,915.46],[278.23,916.8],[281.43,918],[284.6,919.32],[288.48,921.05],[292.33,922.87],[296.17,924.78],[303.92,928.8],[324.81,939.92],[355.61,955.92],[369.9,963.47],[376.98,967.3],[384.68,971.56],[408.48,984.94],[406.31,988.82],[381.88,975.08],[367.81,967.38],[353.56,959.86],[322.74,943.85],[301.84,932.73],[294.17,928.74],[290.39,926.86],[286.63,925.09],[282.22,923.13],[279.19,921.89],[276.12,920.76],[272.28,919.48],[268.37,918.31],[265.07,917.41],[259.78,916.12],[255.14,915.17],[250.47,914.39],[245.09,913.68],[238.15,913.04],[231.16,912.59],[225.73,912.42],[221.12,912.48],[217.88,912.65],[215.25,912.87],[212.59,913.15],[209.23,913.59],[205.83,914.12],[202.42,914.71],[198.3,915.51],[194.16,916.38],[189.53,917.46],[184.24,918.91],[179.5,920.33],[165.26,924.77]]],
 [7,[[218.02,892.07],[221.99,891.91],[225.15,891.89],[229.05,891.96],[233.68,892.16],[238.25,892.46],[244.3,892.96],[248.91,893.46],[253.53,894.09],[257.37,894.71],[261.96,895.59],[266.51,896.61],[270.27,897.55],[274.75,898.78],[278.46,899.91],[282.16,901.13],[285.87,902.46],[291,904.55],[296.58,907.07],[302.1,909.74],[308.79,913.19],[332.28,925.67],[363.06,941.66],[377.5,949.29],[391.86,957.14],[411.22,968.02],[412.7,965.39],[392.03,953.77],[378.93,946.62],[364.46,938.98],[333.03,922.65],[309.53,910.16],[303.45,907.04],[297.85,904.33],[292.2,901.78],[286.94,899.64],[282.39,898.01],[277.86,896.55],[272.56,895.03],[267.21,893.67],[262.57,892.63],[257.12,891.6],[251.63,890.76],[246.93,890.19],[243.03,889.81],[238.47,889.45],[234.63,889.19],[230.72,888.99],[224.35,888.87],[221.12,888.91],[217.85,889.05]]],
 [3,[[594.53,895.18],[601.13,892.27],[612,892.07],[615.19,892.27],[618.88,900.64],[600.47,908.71]]],
 [2,[[515.55,950.97],[530.3,954.81],[542.4,950.97],[539.61,955.76],[532.64,968.58],[520.15,977.08],[517.77,968.39],[505.64,959.17],[509.48,952.5]]],
 [4,[[760.46,667.99],[771.5,672.25],[762.3,696.09],[751.26,691.83]]],
 [4,[[761.47,664.36],[769.47,667.44],[767.26,673.17],[759.26,670.09]]],
 [4,[[762.34,670.28],[772.43,674.17],[770.41,679.43],[760.31,675.53]]],
 [4,[[752.12,689.08],[757.62,691.2],[755.99,695.43],[750.48,693.31]]],
 [4,[[742.93,675.49],[759.29,681.8],[758.33,684.3],[741.97,677.99]]],
 [4,[[766.61,672.74],[781.66,678.55],[780.69,681.08],[765.63,675.27]]],
 [4,[[728.16,635.18],[735.54,638.03],[732.08,647.02],[724.7,644.17]]],
 [3,[[765.08,676.7],[764.92,677.24],[764.49,677.62],[763.92,677.7],[763.4,677.46],[763.09,676.98],[763.09,676.41],[763.4,675.93],[763.92,675.69],[764.49,675.77],[764.92,676.15]]],
 [3,[[762.82,682.56],[762.66,683.11],[762.23,683.48],[761.66,683.56],[761.14,683.33],[760.83,682.84],[760.83,682.27],[761.14,681.79],[761.66,681.55],[762.23,681.64],[762.66,682.01]]],
 [3,[[760.34,688.99],[760.17,689.54],[759.74,689.92],[759.18,690],[758.66,689.76],[758.35,689.28],[758.35,688.71],[758.66,688.23],[759.18,687.99],[759.74,688.07],[760.17,688.45]]],
 [4,[[779.78,664.34],[787.55,667.34],[782.65,680.04],[774.88,677.04]]],
 [4,[[776.54,673.39],[784.31,676.38],[782.85,680.18],[775.08,677.19]]],
 [4,[[794.06,669.85],[801.83,672.85],[796.93,685.55],[789.16,682.55]]],
 [4,[[790.38,678.73],[798.15,681.72],[796.69,685.52],[788.92,682.53]]],
 [4,[[806.61,660.47],[798.84,657.47],[803.74,644.77],[811.51,647.77]]],
 [4,[[809.84,651.42],[802.08,648.42],[803.54,644.62],[811.31,647.62]]],
 [4,[[792.32,654.95],[784.56,651.96],[789.46,639.25],[797.22,642.25]]],
 [4,[[796.01,646.08],[788.24,643.08],[789.7,639.28],[797.47,642.28]]]
],
clearings: [
 [[945.55,673.45],[936.27,682.38],[937.34,705.18],[935.15,734.36],[954.14,751.37],[972.38,755.01],[982.14,766.32],[995.48,779.27],[1010.4,790.72],[1006.59,802.86],[1006.03,818.26],[987.51,848.99],[981.95,868.27],[989.87,873.38],[1018.05,835.62],[1027.81,823.26],[1030.81,818.28],[1048.44,814.01],[1055.87,799.09],[1054.22,788.14],[1059.62,767.55],[1071.05,752.64],[1076.73,735.49],[1073.32,724.63],[967.55,658.25]],
 [[882.6,701.81],[873.99,687.28],[871.92,681.72],[865.21,672.58],[881.87,660.79],[891.52,656.62],[908.58,667.75],[935.68,665.07],[940.72,662.97],[964.04,677.62],[962.53,697.53],[952.48,718.47],[933.65,717.79]],
 [[801.62,642.31],[732.39,612.01],[722.84,614.36],[699.74,603.13],[720.07,568.76],[741.11,530.76],[755.93,503.08],[772.31,471.15],[778.35,461.67],[785.49,463.95],[800.13,487.83],[802.35,492.37],[860.43,541.72],[856.49,548.3],[822.11,603.55]],
 [[753,766],[792,766],[793,815],[815,845],[805,960],[767,972],[719,951],[679,933],[673,858],[682,839],[726,825],[754,814]],
 [[780,831],[877,829],[891,993],[861,1008],[793,996],[774,948]],
 [[609,968],[650,956],[697,951],[730,957],[771,959],[817,1006],[846,1023],[868,1033],[931,1054],[1056,1090],[1062,1125],[977,1123],[872,1087],[859,1075],[768,1091],[679,1068],[599,1026]],
 [[672,1102],[749,1093],[788,1081],[835,1044],[851,996],[849,885],[837,835],[965,827],[1001,842],[987,992],[931,1081],[833,1168],[676,1141]],
 [[782,706],[846,705],[869,692],[909,699],[943,713],[978,713],[998,724],[1037,759],[1052,800],[1057,825],[1036,855],[989,896],[971,941],[957,954],[937,890],[924,841],[826,841],[791,828]],
 [[192,805],[265,712],[325,714],[499,817],[468,888],[431,957],[328,921],[291,900],[267,893],[232,889],[191,879]]
]
}
