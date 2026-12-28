// Run after "node build.cjs". Check real WebGL instances and their draw
// ranges, not just the seasonal button state or the colour of the image.
const assert=require('node:assert/strict')
const {run}=require('./launch.cjs')
run(async p=>{
 const result=await p.evaluate(()=>{
  const j=window.__jw,{batches,treeSeasons}=j.current
  j.freeze()
  j.look(916.69,805.44,859,845,1.69,.027,75)
  const leaves=batches.filter(m=>m.userData.deciduous)
  const stems=batches.filter(m=>m.userData.grove&&!m.userData.deciduous)
  const saved=stems.map(m=>m.instanceMatrix.version)
  const outside=m=>m.userData.grove&&m.geometry.attributes.code.getX(0)<0
  const townWood=stems.filter(outside),townLeaves=leaves.filter(outside)
  if(!townWood.length||!townLeaves.length)throw Error('Missing seasonal trees outside the campus')
  const tips=leaves.reduce((n,m)=>n+(m.userData.twigY?.filter(Boolean).length||0),0)
  if(!tips)throw Error('Missing hanging willow tips')
  const report=[]
  for(const season of [1,0,2,3,0,3,1]){
   j.sky(season,761,0)
   const {quarter}=j.uni
   let surface=0,n=0,seen=0
   for(const m of leaves){
    if(m.visible)seen+=m.count
    const a=m.instanceMatrix.array,base=m.userData.summer
    for(let k=0;k<a.length;k+=16){
     if(a[k+12]!==base[k+12]||a[k+14]!==base[k+14])throw Error('Tree moved')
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
  return {report,treeSeasons,tips,seams,underTrees:avenue.filter(v=>v>50).length,open:density(1166.8,423.6),gl:j.renderer.getContext().getError()}
 })
 const {report:r,treeSeasons:t}=result
 console.log(result)
 assert(t.bare>0&&t.bare<t.broadleaf&&t.branches>t.broadleaf&&t.leafSites>0)
 assert(r.every(([s,n,wood])=>wood>0&&(s===3?n===0:n>0)))
 assert(r[1][3]>0&&r[1][3]<r[2][3]&&r[2][3]<r[0][3]&&r[0][3]===1)
 assert.deepEqual(r[0],r[6])
 assert.deepEqual(r[1],r[4])
 assert(result.seams.every(d=>d<22))
 assert(result.underTrees>0&&result.open===0&&result.gl===0)
},{width:1180,height:706}).catch(err=>{console.error(err);process.exitCode=1})
