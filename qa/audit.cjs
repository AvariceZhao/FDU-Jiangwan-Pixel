// Exercise the road network and the exact collision mesh with no network access.
const {run,fs,path}=require('./launch.cjs')
const full=process.argv.includes('--all')
async function examine(page){
 await page.evaluate(()=>window.__jw.freeze())
 let result=await page.evaluate(async full=>{
  const j=window.__jw,drift=[],bad=[],rooms=[],stats=j.stats,examined={pairs:0,points:0,samples:0,dist:0,time:0},exits=[],badInteriors=[],spots=[],saves=[]
  // Traverse the actual stair treads and a full loop of each upper gallery.
  // Checking floor heights alone misses jumps across the rail or a blocked turn.
  function interiorWalk(id,locate,points,base,goal){
   const path=points.map(([u,v])=>locate(u,v))
   for(const stride of [.118,.439]){
    const agent={x:path[0][0],z:path[0][1],y:base}
    for(const [steps,target] of [[path,goal],[path.slice().reverse(),base]]){
     for(let i=1;i<steps.length;i++){
      const [x,z]=steps[i-1],[u,v]=steps[i],n=Math.ceil(Math.hypot(u-x,v-z)/stride)
      const dx=(u-x)/n,dz=(v-z)/n
      for(let k=1;k<=n;k++){
       j.walkDistance(agent,dx,dz)
       if(Math.hypot(agent.x-x-k*dx,agent.z-z-k*dz)>.012||j.cameraBlock(agent.x,agent.z,agent.y+1.621))
        throw Error(id+' blocked at '+[agent.x,agent.z,agent.y])
      }
     }
     if(!(Math.abs(agent.y-target)<.04))throw Error(id+' wrong level '+agent.y)
    }
   }
  }
  // The west bike aisle of Cross II is paved all the way to the corner.
  const aisle=(t,v)=>j.jwWorld(1122.89418,342.16265,-15.018,-t,v)
  for(const t of [4.65,5,5.295,5.52]){
   for(let k=0;k<=36;k++){
    const [x,z]=aisle(t,2.7+k*.1),y=j.landAt(x,z,.066)
    if(y===null||Math.abs(y-.066)>.005)throw Error('Raised bike aisle '+[x,z,y])
   }
   interiorWalk('West bike aisle',aisle,[[t,2.7],[t,6.3]],.066,.066)
  }
  const court=(u,v)=>j.jwWorld(1142.45,358.41,-7,u,v)
  interiorWalk('Atrium stairs',court,[[0,4.94],[0,-5.35],[5.068,-5.35],[5.068,-26.79],[-11.33,-26.79],[-11.33,-14.679]],.138,12.957)
  for(const [floor,right,y] of [[3,3.131,8.987],[4,5.017,12.957]]){
   for(const d of [-.29,0,.29]){
    const l=-9.7+d,r=right+d
    interiorWalk('Atrium '+floor+'F',court,[[l,-26.524],[l,-13.973],[r,-13.973],[r,-26.524],[l,-26.524]],y,y)
   }
  }
  // A has one recessed stairwell. Both flights turn inside the same bay.
  {
   const teach=(u,v)=>j.jwWorld(793.194,662.402,21.099,u,v)
   const flight=(d=0,t=0)=>[[12.414+d,-5.96692],[12.414+d,-10.862+t],[14.026+d,-10.862+t],[14.026+d,-6.02]]
   const gallery=d=>[[12.006,-6.04+d],[12.006,6.04+d],[35.32,6.04+d],[35.32,-6.04+d],[12.006,-6.04+d]]
   // Enter JA105, return through the atrium, climb to 2F, then continue to the 3F bridge.
   interiorWalk('A JA105 to 3F',teach,[
    [35.214,-5.636],[37.117,-5.636],[37.1169384,-7.5709316],[37.117,-5.636],[34.773,-5.636],
    [20.154,-6.039],[20.154,-.001],[22.5198479,.0003144],[12.017,0],[12.017,-5.96],
    ...flight(),[14.0506651,-6.020587],...gallery(0),[12.4142797,-5.9669225],...flight(),
    [20.770492,-6.000229],[20.77,6.018]
   ],1.742,10.75)
   for(const [floor,base,goal] of [[2,1.742,6.246],[3,6.246,10.75]]){
    for(const [d,t] of [[-.41,0],[.41,0],[0,-.25],[0,.25]])
     interiorWalk('A stairs to '+floor+'F '+[d,t],teach,flight(d,t),base,goal)
    for(const d of [-.53,0,.53])
     interiorWalk('A gallery '+floor+'F '+d,teach,gallery(d),goal,goal)
    for(const x of [12.036,20.77,35.08])
     interiorWalk('A bridge '+floor+'F '+x,teach,[[x,-6.018],[x,6.018]],goal,goal)
   }
   // Push toward the inner railing from the fifth step of each flight.
   for(const base of [1.742,6.246])for(const [u,v,dir,n] of [[12.414,-8.3585,1,5],[14.026,-9.2985,-1,19]]){
    const [x,z]=teach(u,v),[a,b]=teach(u+dir,v),y=j.landAt(x,z,base+n*4.504/28)
    if(y==null)throw Error('A missing tread at '+[x,z,base])
    for(const step of [.067,.438]){
     const o={x,z,y}
     for(let k=0;k<Math.ceil(1.53/step);k++){
      j.walkDistance(o,step*(a-x),step*(b-z))
      if((o.x-x)*(a-x)+(o.z-z)*(b-z)>.65)throw Error('A inner railing crossed at '+[x,z,base,step])
     }
    }
   }
  }
  // From the library bridge through the lobby and reading room to the 2F gallery.
  {
   const library=(u,v)=>j.jwWorld(918,642,71.824,u,v)
   const south=(u,v)=>library(16.77-v,u-64.158)
   interiorWalk('Library doors',library,[[0,-37],[0,-87.11]],.182,.634)
   for(const d of [-.48,0,.48]){
    interiorWalk('Library stairs '+d,south,[
     [27.158,16.77],[11.371502,16.569958],[-1.026548,16.77],[-1.026548,22.889895],
     [-1.026548,16.77],[-.271773,10.560116],[-1.056,9.8],[-1.056,4.568],
     [-9.6,4.568],[-9.6,5.4],[-11.731+d,5.4],[-11.731+d,-4.08],
     [-9.461,-4.08],[-9.461,4.56],[-7.925116,4.560386]
    ],.182,4.903)
   }
   // The low end of the stair must not allow a shortcut through the handrail.
   const [x,z]=south(-11.731,4.671),[a,b]=south(-10.731,4.671)
   for(const step of [.118,.438]){
    const o={x,z,y:1.013125}
    for(let k=0;k<Math.ceil(1.65/step);k++){
     j.walkDistance(o,step*(a-x),step*(b-z))
     if((o.x-x)*(a-x)+(o.z-z)*(b-z)>.8)throw Error('Library stair rail crossed')
    }
   }
  }
  {
   const north=(u,v)=>j.jwWorld(886.992,351.611,-49,u,v)
   // The sliding entrance stays open between the two fixed window banks.
   for(const [u,h] of [[-2.77,2.65],[2.71,2.65],[-11.5,6.327]]){
    const [x,z]=north(u,12.847)
    if(!j.cameraBlock(x,z,h,.188))throw Error('North dining window missed at '+[u,h])
   }
   interiorWalk('North dining 1F to 3F',north,[
    [-21.1745,21.68],[-21.1745,15.167],[0,15.167],[0,7.37],[-1.322922,4.341954],
    [.450962,-4.776483],[0,7.37],[13.1545,7.37],[13.1545,-5.5],[0,-5.5],
    [0,-.44835],[-2.377264,-.44835],[0,-.44835],[0,-5.5],[15.8735,-5.5],
    [15.8735,7.37],[-7.435191,8.052004]
   ],.032,8.936)
   for(const u of [20.555,21.817,23.933])
    interiorWalk('North dining terrace '+u,north,[[u,14.241],[u,2],[17.964,2]],.476,4.706)
   for(const side of [-1,1]){
    const [x,z]=north(-21.1745,18.87),[a,b]=north(-21.1745+side,18.87)
    const o={x,z,y:j.landAt(x,z,.24)}
    if(o.y==null)throw Error('North dining ramp blocked')
    for(let k=0;k<5;k++)j.walkDistance(o,.438*(a-x),.438*(b-z))
    if((o.x-x)*(a-x)+(o.z-z)*(b-z)>1.22)throw Error('North dining ramp rail crossed')
   }
  }
  {
   const gym=(u,v)=>j.jwWorld(715.015,897.617,-1.524,u,v)
   const stair=(u,v)=>[-3.721+(u-v)*Math.SQRT1_2,-3.721+(u+v)*Math.SQRT1_2]
   const hall=[5.799789,5.800301],foot=stair(0,5.85),top=stair(0,-5.4)
   const left=stair(-2.287,-5.4),right=stair(-2.287,5.85)
   interiorWalk('Gym entrances',gym,[[-22.5,-22.5],hall,[11.5,11.5]],.153,.153)
   interiorWalk('Gym pools',gym,[[5.837324,-15.388196],hall,[-16.385043,5.837293]],.153,.153)
   interiorWalk('Gym stairs',gym,[hall,[-8.5,5.8],[-8.5,.415],foot,top,left,right,foot,top],.171,7.913)
   interiorWalk('Gym 2F',gym,[top,left,[-10.73,-9.45],[-10.73,-12.266],[-10.679495,-29.000287]],4.033,4.056)
   // Cross the gallery at both courts, just outside the angled stair guards.
   for(const d of [9.1,9.43,9.72]){
    interiorWalk('Gym 3F '+d,gym,[
     [5.837396,-13.999703],[5.837,-d],[1.135,-d],stair(0,-6.88),top,left,right,
     [-d,-1.2],[-d,5.837],[-14.000184,5.83672]
    ],7.913,7.945)
   }
  }
  // Sample the entire painted crossing, including both ends of each stripe.
  const crossings=[[1131.15,775.76,-45.14],[1343.32,493.48,-68.01],[1013.53,180.74,28.32],
   [585.18,694.14,-62.83],[461.53,920.41,-60.55],[355.68,946.89,27.58]]
  for(const [x,z,a] of crossings)for(let i=-2;i<=2;i+=.25)for(let k=-8;k<=8;k+=.25){
   const [u,v]=j.jwWorld(x,z,a,i,k)
   if(j.jwWater(u,v))throw Error('Zebra crossing in water at '+[u,v])
  }
  // The main forecourt meets a 17 m road at an angle. Keep the whole
  // polygon out of the lanes, including the two corners away from the stripes.
  const [gx,gz,ga]=crossings[0]
  if(j.current.jwMainDeck.some(([x,z])=>j.jwLocal(x,z,gx,gz,ga)[1]>-8.5))
   throw Error('Main forecourt extends into a lane')
  for(let u=-2;u<=2;u+=.25){
   let y=0
   for(let v=10;v>=-12;v-=.065){
    const [x,z]=j.jwWorld(gx,gz,ga,u,v),h=j.landAt(x,z,y)
    if(h==null||Math.abs(h-y)>.04||j.cameraBlock(x,z,h+1.62))throw Error('Main crossing blocked at '+[x,z])
    y=h
   }
  }
  // Check bridge interiors across bucket boundaries, including the river mouths.
  for(const [x,z,a,w,d] of j.current.jwBridges){
   for(let k=0;k<=Math.ceil(w*2);k++)for(let v of [0,d/2-1,1-d/2]){
    const [px,pz]=j.jwWorld(x,z,a,w*(k/Math.ceil(w*2)-.5),v)
    if(!j.jwBridge(px,pz,.298)||j.jwWater(px,pz,.298))throw Error('Broken deck at '+[px,pz])
   }
  }
  // Repeated A* calls share scratch memory. Neither a reverse search nor
  // a one-cell walk may affect the next search, even for the same endpoints.
  const a0=j.by.gate1.start,b0=j.by.library.start
  const expected=JSON.stringify(j.gridRoute(a0,b0))
  if(!j.gridRoute(b0,a0).length||!j.gridRoute(a0,a0).length||
     expected!==JSON.stringify(j.gridRoute(a0,b0)))throw Error('Route changed on reuse')
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
  const checkRun=(path,y,label)=>{
   let samples=0
   for(let i=1;i<path.length;i++){
    let [x,z]=path[i-1],[u,v]=path[i],count=Math.max(1,Math.ceil(dist(path[i-1],path[i])/.145))
    for(let k=0;k<=count;k++){
     let a=x+(u-x)*k/count,b=z+(v-z)*k/count,h=j.landAt(a,b,y)
     samples++
     if(h==null)return {label,i,samples,x:a,z:b,y,from:[x,z],to:[u,v],water:j.jwWater(a,b,.245)}
     y=h
    }
   }
   return {samples,y}
  }
  for(const p of j.spots){
   spots.push(p.id)
   if(dist(p.start,p.view)>.3)exits.push([p.id,p.start,p.view])
  }
  for(const [id,list] of Object.entries(j.rooms))for(const [i,r] of list.entries()){
   const q=j.roomLocate(r)
   rooms.push([id,i,r[0],r.slice(1,4),q])
   if(!q||dist(q,r.slice(1,3))>.32)badInteriors.push([id,r[0],q])
  }
  const cats=checkRun([[1120.951,351.423],[1122.993,352.406],[1124.72,352.438],[1124.87,352.44]],.066,'cats')
  const rides=Array.from(j.current.rideBounds.values()).map(b=>b.o)
  const clippings=[]
  const axes=o=>[[o.c,-o.s],[o.s,o.c]]
  function intersect(a,b){
   const radius=(o,x,z)=>Math.abs(x*o.c-z*o.s)*o.w+Math.abs(x*o.s+z*o.c)*o.d
   for(let [x,z] of [...axes(a),...axes(b)])if(Math.abs((b.x-a.x)*x+(b.z-a.z)*z)>.015+radius(a,x,z)+radius(b,x,z))return false
   return true
  }
  for(let [i,o] of rides.entries()){
   let others=(j.boxesFor(o.x,o.z)||[]).filter(v=>v!==o&&v.base<o.top-.05&&v.top>o.base+.126&&!rides.includes(v)&&intersect(o,v))
   if(others.length)clippings.push({i,x:o.x,z:o.z,o,first:others[0],more:others.length-1})
  }
  const overlaps=[]
  for(let [i,a] of rides.entries())for(let k=0;k<i;k++){
   const b=rides[k]
   if(Math.hypot(a.x-b.x,a.z-b.z)>1.92)continue
   if(intersect(a,b))overlaps.push([k,i])
  }
  for(let [i,p] of j.spots.entries()){
   if(!full&&!['gate1','plaza','cross2'].includes(p.id))continue
   let clock=performance.now()
   for(let [k,q] of j.spots.entries()){
    if(p===q||full&&k<i)continue
    let name=p.id+'→'+q.id,ps=j.gridRoute(p.start,q.start)
    examined.pairs++;examined.points+=ps.length
    if(!ps.length){bad.push({label:name,reason:'no path'});continue}
    let a=dist(ps[0],p.start),b=dist(ps.at(-1),q.start)
    if(a>.15||b>.15)drift.push([name,a,b,ps[0],ps.at(-1)])
    let h=checkRun(ps,p.start[2],name)
    examined.samples+=h.samples;examined.dist+=j.routeLength(ps)
    if(h.label)bad.push(h)
    if(p.id==='gate1')saves.push([q.id,ps])
   }
   examined.time+=performance.now()-clock
   if(full&&i%5===4)console.log('Processed',i+1,'of',j.spots.length,Math.round(examined.time),'ms')
   await new Promise(r=>setTimeout(r,0))
  }
  return {stats,examined,drift,bad,cats,badInteriors,exits,rooms,spots,shots:Object.keys(j.viewsJW),rides:rides.length,clippings,overlaps,vehicles:rides.map(({x,z,c,s,w,d})=>[x,z,c,s,w,d]),saves}
 },full)
 fs.writeFileSync(path.resolve(__dirname,full?'audit-full.json':'audit.json'),JSON.stringify(result,null,1))
 for(let [k,v] of Object.entries(result)){
  if(['saves','stats','vehicles'].includes(k))continue
  if(Array.isArray(v)){
   console.log(k,v.length,['rooms','shots','spots'].includes(k)?'':JSON.stringify(v.slice(0,3)).slice(0,980))
  }else console.log(k,v)
 }
 if(result.exits.length||result.overlaps.length||result.clippings.length||result.bad.length||result.drift.length||result.badInteriors.length||result.cats.label)process.exitCode=1
}
run(examine).catch(e=>{console.error(e);process.exitCode=1})
