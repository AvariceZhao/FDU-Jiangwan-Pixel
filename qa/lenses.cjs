// Exercise every lens transition. A valid saved image alone does not test F,
 // walking away from a railing, or the height behind an upper-floor landing.
const {run,fs,path}=require('./launch.cjs')
run(async p=>{
 const report=await p.evaluate(async()=>{
  const j=window.__jw
  j.freeze()
  const keys=Object.keys(j.viewsJW).concat(Object.keys(j.jwPlates).map(s=>'plate/'+s))
  const all=[],bad=[]
  for(const key of keys){
   if(key.startsWith('plate/'))j.usePlate(key)
   else j.viewShot(key,null,false)
   let o=j.walk
   const pose=[o.station.x,o.station.z,o.station.y,o.yaw,o.pitch,o.fov,o.station.roll||0]
   const record={key,pose,aim:o.shot,room:o.idx,station:j.viewsJW[key][0],name:document.querySelector('#walkWhere span').textContent,valid:j.walkCam.projectionMatrix.elements.every(Number.isFinite)}
   j.releaseShot()
   const {x,z,y,yaw,pitch}=o,land=j.landAt(x,z,y)
   const gap=Math.hypot(x-pose[0],z-pose[1])
   const reachable=[]
   for(let k=0;k<16;k++){
    let agent={...o},a=k*Math.PI/8
    j.walkDistance(agent,Math.sin(a)*.51,-Math.cos(a)*.51)
    reachable.push(+Math.hypot(x-agent.x,z-agent.z).toFixed(3))
   }
   const walkPose=[x,z,y,yaw,pitch,...j.walkCam.matrixWorld.elements]
   let fail=record.aim!==key||!record.valid||!pose.every(Number.isFinite)||!walkPose.every(Number.isFinite)||land==null||Math.abs(land-y)>.366||j.cameraBlock(x,z,y+1.59,.18)||Math.max(...reachable)<.254
   Object.assign(record,{x,z,y,yaw,pitch,gap,land,free:Math.max(...reachable)})
   all.push(record)
   if(fail)bad.push(record)
   if(all.length%55===0)await new Promise(r=>setTimeout(r,1))
  }
  return {all,bad}
 })
 fs.writeFileSync(path.join(__dirname,'lenses.json'),JSON.stringify(report,null,1))
 console.log('Checked',report.all.length,'camera releases,',report.bad.length,'failures')
 for(let r of report.bad.slice(0,10))console.log(JSON.stringify([r.key,r.name,r.pose,r.x,r.z,r.y,r.land,r.yaw,r.pitch,r.free]))
 console.log('Biggest offsets on the ground',report.all.filter(r=>r.pose[2]<6&&r.gap>5).map(r=>[r.key,r.gap.toFixed(1)]))
 if(report.bad.length)process.exitCode=1
}).catch(e=>{console.error(e);process.exitCode=1})
