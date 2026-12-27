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
     surface+=(a[k]**2+a[k+2]**2)/(base[k]**2+base[k+2]**2)
     n++
    }
    if(season===1&&!base.every((v,i)=>v===a[i]))throw Error('Summer shape drift')
   }
   if(!stems.every((m,i)=>m.instanceMatrix.version===saved[i]))throw Error('Woody structure changed')
   report.push([quarter.value,seen,stems.filter(m=>m.visible).length,+(surface/n).toFixed(4)])
   // Exercise the full map and a close view in the same order a visitor uses.
   j.pose({x:835,z:701,y:0,elev:.74,angle:.13,span:1142})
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
  return {report,treeSeasons,underTrees:avenue.filter(v=>v>50).length,open:density(1166.8,423.6),gl:j.renderer.getContext().getError()}
 })
 const {report:r,treeSeasons:t}=result
 console.log(result)
 assert(t.bare>0&&t.bare<t.broadleaf&&t.branches>t.broadleaf&&t.leafSites>0)
 assert(r.every(([s,n,wood])=>wood>0&&(s===3?n===0:n>0)))
 assert(r[1][3]>0&&r[1][3]<r[2][3]&&r[2][3]<r[0][3]&&r[0][3]===1)
 assert.deepEqual(r[0],r[6])
 assert.deepEqual(r[1],r[4])
 assert(result.underTrees>0&&result.open===0&&result.gl===0)
},{width:1180,height:706}).catch(err=>{console.error(err);process.exitCode=1})
