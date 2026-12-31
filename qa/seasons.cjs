// Run after "node build.cjs". Check real WebGL instances and their draw
// ranges, not just the seasonal button state or the colour of the image.
const assert=require('node:assert/strict')
const {run}=require('./launch.cjs')
run(async p=>{
 const result=await p.evaluate(()=>{
  const j=window.__jw,{batches,treeSeasons}=j.current
  j.freeze()
  // A turn under the same trees reuses the close shadow. A change of
  // foliage at the same position has to replace it, even without motion.
  {
   const r=j.renderer,{tWalkShadow,shadowPatch}=j.uni
   const draw=r.render
   let updates=0
   r.render=function(...args){
    if(r.getRenderTarget()?.depthTexture===tWalkShadow.value)updates++
    return draw.apply(this,args)
   }
   try{
    if(shadowPatch.value.z||tWalkShadow.value.image.width!==1)throw Error('Detail pass ran on the map')
    j.sky(0,530,0)
    j.look(982.2,311,986,285,1.61,-.082,57)
    if(updates!==1||!(shadowPatch.value.z>1))throw Error('No local sun at the avenue')
    j.walk.yaw+=.5;j.refresh()
    if(updates!==1)throw Error('Turn re-rendered the shadow tile')
    j.sky(3,530,0)
    if(updates!==2)throw Error('Stale leaf shadows')
    j.sky(3,1210,0)
    if(shadowPatch.value.z||updates!==2)throw Error('Close sun at night')
    j.sky(0,530,0)
    if(updates!==3||r.getContext().getError())throw Error('Sun did not recover')
   }finally{r.render=draw}
  }
  j.look(916.69,805.44,859,845,1.69,.027,75)
  const leaves=batches.filter(m=>m.userData.deciduous)
  const stems=batches.filter(m=>m.userData.grove&&!m.userData.deciduous)
  const saved=stems.map(m=>m.instanceMatrix.version)
  const outside=m=>m.userData.grove&&m.geometry.attributes.code.getX(0)<0
  const townWood=stems.filter(outside),townLeaves=leaves.filter(outside)
  if(!townWood.length||!townLeaves.length)throw Error('Missing seasonal trees outside the campus')
  // Read the unlit ground atlas once. Canopies, winter snow and ripples
  // otherwise obscure roads, trees planted in the lake and broken paths.
  const {cx,cz,texSize}=j.current,land=j.uni.tLand.value.image,scale=land.width/texSize
  const u=x=>Math.floor((x-cx+texSize/2)*scale),v=z=>Math.floor((z-cz+texSize/2)*scale)
  const left=u(1220),top=v(690),stride=u(1548)-left
  const pixels=land.getContext('2d').getImageData(left,top,stride,v(974)-top).data
  const surface=(x,z)=>{
   const i=4*(u(x)-left+stride*(v(z)-top)),r=pixels[i],g=pixels[i+1],b=pixels[i+2]
   if(b>r*1.28&&b>g*.93&&g>r*1.28&&Math.abs(b-g)<32)return 'water'
   return (g>r*1.075&&g>b*1.1)||(g>r*1.019&&g>b*1.25)?'grass':'paving'
  }
  const park={trunks:0,walk:0}
  for(const m of townWood){
   const mat=m.instanceMatrix.array,tone=m.geometry.attributes.tone
   for(let i=0;i<mat.length/16;i++){
    if(tone.getW(i)!==87)continue
    const x=mat[i*16+12],z=mat[i*16+14]
    if(x<1221||x>1547||z<691||z>973)continue
    if(surface(x,z)!=='grass')throw Error('Obstructed park tree at '+[x,z])
    park.trunks++
   }
  }
  for(const [x,z,kind] of [[1386,820,'grass'],[1367,814,'water'],[1415,820,'water'],[1386,862,'water'],[1324,855,'grass']]){
   if(surface(x,z)!==kind)throw Error('Incorrect island outline at '+[x,z])
  }
  const walk=[[1236,924],[1244,916],[1254,908],[1263,905],[1274,906],[1290,911],[1304,910],[1318,902],[1329,893],[1340,889]]
  for(let a=116;a>=2;a-=3)walk.push([1376+61.4*Math.cos(a*Math.PI/180),835+61.4*Math.sin(a*Math.PI/180)])
  walk.push([1443,833],[1455,829],[1477,826],[1497,828],[1503,837],[1505,851],[1518,854],[1523,857])
  for(let i=1;i<walk.length;i++){
   const [x,z]=walk[i-1],[dx,dz]=[walk[i][0]-x,walk[i][1]-z],n=Math.ceil(Math.hypot(dx,dz)*2)
   for(let k=0;k<=n;k++){
    const a=x+k*dx/n,b=z+k*dz/n
    if(surface(a,b)!=='paving')throw Error('Broken park path at '+[a,b])
    park.walk++
   }
  }
  const tips=leaves.reduce((n,m)=>n+(m.userData.twigY?.filter(Boolean).length||0),0)
  if(!tips)throw Error('Missing hanging willow tips')
  // Every redwood has a stack of seven seasonal sprays on the same axis.
  // At campus scale all four trunk sections must remain, even in winter.
  // The upper face is what a walker sees. Check the actual slabs beneath
  // room entrances, including raised lobbies and two open-air courtyards.
  const floors=[]
  for(const [site,indices] of Object.entries({
   library:[0,1,2,3],teachA:[0,1,2,3],zhihua:[0,1,2,3,5],teachArch:[0],village:[1,2],
   cross2:[0,1,2,3,4],cross1:[0],gym:[0,3,4,5],northDine:[0,1,2,3],law:[0,1],
   dorm1:[0,1,2],kfc:[0],family:[0]
  })){
   for(const index of indices){
    const [name,x,z,y]=j.rooms[site][index]
    floors.push({site,name,x,z,y,indoor:site!=='cross1'&&!(site==='zhihua'&&index===5)})
   }
  }
  const spires=new Map(),leaders=new Map(),trunks=new Set()
  for(const m of batches){
   if(!m.instanceMatrix||!m.geometry.attributes.tone)continue
   const a=m.instanceMatrix.array,{tone,code}=m.geometry.attributes
   for(let i=0;i<m.instanceMatrix.count;i++){
    const k=tone.getW(i)
    if(k===12&&code.getY(i)<-.1){
     const t=i*16,y=a[t+13]+.5*a[t+5]
     for(const f of floors){
      if(Math.abs(f.y-y)>.02)continue
      const dx=f.x-a[t+12],dz=f.z-a[t+14]
      const on=axis=>2*Math.abs(dx*a[axis]+dz*a[axis+2])<=a[axis]**2+a[axis+2]**2
      if(on(t)&&on(t+8)&&(!f.hit||y>f.hit.y))f.hit={y,lit:code.getZ(i)>0,slice:Math.floor(code.getZ(i))}
     }
    }
    if(k===0&&m.userData.level===0&&a[16*i+5]>1.8)
     trunks.add(a[16*i+12]+','+a[16*i+14])
    const table=k===65&&code.getY(i)>.775&&code.getY(i)<.84?spires:
     k===87&&m.userData.level===0&&!m.userData.deciduous?leaders:null
    if(!table)continue
    const axis=a[16*i+12]+','+a[16*i+14]
    table.set(axis,(table.get(axis)||0)+1)
   }
  }
  // An open courtyard is continuous weathered paving, not an instanced
  // room slab. Verify the actual indexed surface, its outdoor material
  // and its contact height at the same point as the camera and walker.
  function courtStone(f){
   for(const mesh of j.world.children){
    const g=mesh.geometry
    if(!mesh.isMesh||mesh.isInstancedMesh||!g?.index)continue
    const {tone,position:p,code}=g.attributes
    if(!tone||!code||code.itemSize!==2)continue
    const idx=g.index.array
    for(let n=0;n<idx.length;n+=3){
     const a=idx[n],b=idx[n+1],c=idx[n+2]
     if(tone.getW(a)!==91||code.getY(a)!==0)continue
     const x=p.getX(a),z=p.getZ(a),dx=f.x-x,dz=f.z-z
     const u=p.getX(b)-x,v=p.getZ(b)-z,s=p.getX(c)-x,t=p.getZ(c)-z
     const det=u*t-v*s
     if(Math.abs(det)<1e-6)continue
     const P=(dx*t-dz*s)/det,Q=(u*dz-v*dx)/det
     if(P<0||Q<0||P+Q>1)continue
     const h=p.getY(a)*(1-P-Q)+p.getY(b)*P+p.getY(c)*Q
     if(Math.abs(h-f.y)<.001&&Math.abs(j.jwGroundHeight(f.x,f.z)-h)<.001)return h
    }
   }
   throw Error('Missing weathered courtyard surface at '+f.name)
  }
  const {width,height,data}=j.uni.tFloor.value.image
  for(const f of floors){
   const label=f.site+' '+f.name
   if(f.site==='cross1'){
    const y=courtStone(f),floor=j.landAt(f.x,f.z,f.y)
    if(f.hit||f.indoor)throw Error('Old room slab overlaps the court at '+label)
    if(floor==null||Math.abs(y-floor)>.001)throw Error('Courtyard level mismatch at '+label)
    continue
   }
   if(f.hit?.lit!==f.indoor)throw Error('Floor weather mismatch at '+label)
   if(!f.indoor)continue
   const offset=j.uni.floorXY.value[f.hit.slice-1]
   if(!offset)throw Error('Missing floor shade at '+label)
   const u=(f.x-offset.x)*offset.z,v=(f.z-offset.y)*offset.z
   if(!(u>0&&u<1&&v>0&&v<1))throw Error('Outside shade texture at '+label)
  }
  if(data.length!==width*height||!data.some(x=>x>120))throw Error('Invalid floor shade texture')
  const trees=[...spires].filter(([,n])=>n===7)
  if(trees.length<53||trees.some(([axis])=>leaders.get(axis)!==4))throw Error('Disconnected redwood canopy')
  for(const [x,z] of j.current.jwAvenueTrees)if(!trunks.has(Math.fround(x)+','+Math.fround(z)))
   throw Error('Avenue trunk culled at full map scale')
  if(!leaves.some(m=>m.userData.fans&&!m.userData.grove&&m.userData.level===0))throw Error('Missing ginkgo leaders')
  let sprays=0
  for(const m of leaves){
   const {grove,fans,summer,flush}=m.userData
   if(!grove||!fans)continue
   const key=(x,z,y)=>x+","+z+","+y,parents=new Map()
   for(let i=0;i<grove[3];i++){
    const b=16*i
    parents.set(key(summer[b+12],summer[b+14],summer[b+13]),flush[i])
   }
   for(let i=grove[3];i<grove[4];i++){
    const j=3*i,phase=parents.get(key(fans[j],fans[j+1],fans[j+2]))
    if(phase!==flush[i])throw Error('Canopy fringe lost its seasonal phase')
    sprays++
   }
  }
  if(!sprays)throw Error('Missing close-up sprays')
  const report=[]
  for(const season of [1,0,2,3,0,3,1]){
   j.sky(season,761,0)
   const {quarter}=j.uni
   let surface=0,n=0,seen=0
   for(const m of leaves){
    if(m.visible)seen+=m.count
    const a=m.instanceMatrix.array,base=m.userData.summer
    for(let k=0;k<a.length;k+=16){
     // Ginkgo fans and the outer sprays of a broadleaf tree fold
     // around a fixed tip. Other clusters keep their horizontal centre.
     const tips=m.userData.fans,i=3*k/16
     if(tips?.[i+2]){
      const r=a[k+5]/base[k+5]
      for(const [axis,b] of [[12,0],[13,2],[14,1]]){
       const tip=tips[i+b]
       if(Math.abs(a[k+axis]-tip-r*(base[k+axis]-tip))>.00014)
        throw Error('Leaf cluster lost its branch')
      }
     }else if(a[k+12]!==base[k+12]||a[k+14]!==base[k+14])throw Error('Tree moved')
     const root=m.userData.twigY?.[k/16]
     if(root&&Math.abs(a[k+13]-root-(base[k+13]-root)*a[k+5]/base[k+5])>.00002)
      throw Error('Willow tip moved away from its attachment')
     surface+=(a[k]**2+a[k+2]**2)/(base[k]**2+base[k+2]**2)
     n++
    }
    if(season===1&&!base.every((v,i)=>v===a[i]))throw Error('Summer shape drift')
   }
   if(!stems.every((m,i)=>m.instanceMatrix.version===saved[i]))throw Error('Woody structure changed')
   report.push([quarter.value,seen,stems.filter(m=>m.visible).length,+(surface/n).toFixed(4)])
   // Exercise the full map and a close view in the same order a visitor uses.
   j.pose({x:835,z:701,y:0,elev:.74,angle:.13,span:1142})
   const shown=m=>m.visible&&m.count>0
   if(!townWood.some(shown)||townLeaves.some(shown)!==(season!==3))throw Error('Invalid off-campus canopy')
   if(season===3&&leaves.some(m=>m.visible))throw Error('Winter canopy visible on map')
   j.look(916.69,805.44,859,845,1.69,.027,75)
  }
  // Wet-road reflections read batch counts even if the ordinary view
  // hides them. Changing seasons must remove old pond geometry from both.
  j.pose({x:887,z:805.66,span:4.1,elev:.415,angle:-.189,y:-.5})
  const pond=j.current.pondBlocks
  if(pond?.length!==4)throw Error('Incomplete pond season set')
  for(const s of [1,3,2,0,1]){
   j.sky(s,735,s===0||s===2?2:0)
   for(const [q,group] of pond.entries()){
    if(!group.length||group.some(m=>m.count!==(q===s?m.instanceMatrix.count:0)))
     throw Error('Pond geometry out of season: '+s)
    if(group.some(m=>m.visible)!==(q===s))throw Error('Pond visibility: '+s)
   }
  }
  // The bare branches must grow from the same points as the green stems.
  // Matrix column zero includes the quarter-gauge overlap at each joint.
  j.shot('10-peony')
  const peonies=j.current.peonyBlocks
  if(peonies?.length!==3)throw Error('Missing peony groups')
  const green=peonies[1].instanceMatrix.array,wood=peonies[2].instanceMatrix.array
  const roots=[]
  for(let i=0;i<green.length;i+=16){
   if(Math.abs(green[i]-.018)<.0001&&green[i+5]>.2)roots.push([green[i+12],green[i+14]])
  }
  if(roots.length<150)throw Error('Missing green stems')
  for(let i=0;i<wood.length;i+=16){
   if(Math.abs(Math.hypot(wood[i+8],wood[i+9],wood[i+10])-.026)>.0001)continue
   const shift=.5-.0065/Math.hypot(wood[i],wood[i+1],wood[i+2])
   const x=wood[i+12]-wood[i]*shift,z=wood[i+14]-wood[i+2]*shift
   const root=roots.findIndex(([a,b])=>Math.hypot(a-x,b-z)<.001)
   if(root<0||Math.abs(wood[i+13]-wood[i+1]*shift-.024)>.0001)throw Error('Detached winter peony')
   roots.splice(root,1)
  }
  if(roots.length)throw Error('Missing winter shoots')
  for(const s of [0,3,1,2,0]){
   j.sky(s,774,s===3?3:2)
   const draw=[s===0,s!==3,s===3]
   for(const [k,mesh] of peonies.entries()){
    if(mesh.visible!==draw[k]||mesh.count!==(draw[k]?mesh.instanceMatrix.count:0))
     throw Error('Peony visibility: '+[s,k,mesh.count,mesh.visible])
   }
  }
  j.shot('13-yard1')
  for(const [s,w] of [[2,2],[3,2],[3,3],[1,0]]){
   j.sky(s,874,w)
   if(s===3&&leaves.some(m=>m.visible))throw Error('Winter canopy visible in bad weather')
  }
  const field=j.uni.tLeafFall.value.image
  const density=(x,z)=>field.data[2*(Math.floor((x-96)*field.width/1536)+field.width*Math.floor((z+96)*field.height/1536))]
  const avenue=j.current.jwAvenueTrees.map(([x,z])=>density(x,z))
  // Trees and shadows can hide a seam or look like one. Isolate the two
  // ground meshes in this disposable test page, then compare adjacent
  // samples across the east park edge at the four seasonal settings.
  j.pose({x:1243,z:779,y:0,span:172,elev:Math.PI*.4998,angle:0})
  j.uni.preview.value=1
  for(const obj of j.world.children)if(!obj.material?.defines?.LANDING)obj.layers.disableAll()
  const gl=j.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
  const image=new Uint8Array(w*h*4),seams=[]
  const at=(x,z)=>4*(Math.floor(w/2+(x-1243)*h/172)+w*Math.floor(h/2-(z-779)*h/172))
  for(let s=0;s<4;s++){
   j.sky(s,770,0)
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,image)
   const diffs=[]
   for(let x=1208;x<1284;x+=.5){
    const z=787+(x-1192)*53/99,a=at(x+.34,z-.61),b=at(x-.34,z+.61)
    if(image[a+3]<250||image[b+3]<250)throw Error('Empty ground at the east boundary')
    diffs.push(Math.hypot(image[a]-image[b],image[a+1]-image[b+1],image[a+2]-image[b+2]))
   }
   seams.push(Math.round(diffs.sort((a,b)=>a-b)[diffs.length>>1]))
  }
  return {report,treeSeasons,tips,seams,park,underTrees:avenue.filter(v=>v>50).length,open:density(1166.8,423.6),gl:j.renderer.getContext().getError()}
 })
 const {report:r,treeSeasons:t}=result
 console.log(result)
 assert(t.bare>0&&t.bare<t.broadleaf&&t.branches>t.broadleaf&&t.leafSites>0)
 assert(r.every(([s,n,wood])=>wood>0&&(s===3?n===0:n>0)))
 assert(r[1][3]>0&&r[1][3]<r[2][3]&&r[2][3]<r[0][3]&&r[0][3]===1)
 assert.deepEqual(r[0],r[6])
 assert.deepEqual(r[1],r[4])
 assert(result.park.trunks>150&&result.park.walk>600)
 assert(result.seams.every(d=>d<22))
 assert(result.underTrees>0&&result.open===0&&result.gl===0)
},{width:1180,height:706}).catch(err=>{console.error(err);process.exitCode=1})
