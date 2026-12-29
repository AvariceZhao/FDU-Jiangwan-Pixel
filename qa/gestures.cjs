const {run}=require('./launch.cjs')
const assert=require('node:assert/strict')
const drag=async(p,x,y,u,v,button='left')=>{
 await p.mouse.move(x,y)
 await p.mouse.down({button})
 await p.mouse.move(u,v,{steps:9})
 await p.mouse.up({button})
 await p.waitForTimeout(145)
}
const getState=p=>p.evaluate(()=>{
 const j=window.__jw
 if(j.walk)return {yaw:j.walk.yaw,pitch:j.walk.pitch,fov:j.walkCam.fov}
 const {x,z,angle,elev,span}=j.view
 return {x,z,angle,elev,span}
})
const zoom=async (p,x,y,d=-160)=>{
 await p.mouse.move(x,y)
 await p.mouse.wheel(0,d)
 await p.waitForTimeout(230)
 return getState(p)
}
const label=async p=>p.evaluate(()=>{
 const el=[...document.querySelectorAll('#labels button')].find(x=>x.offsetWidth>0)
 const b=el.getBoundingClientRect()
 return {x:b.x+b.width/2,y:b.y+b.height/2,id:el.dataset.poi}
})
run(async p=>{
 await p.waitForSelector('#cover',{state:'hidden'})
 const [x,y]=[762,426]
 assert.equal(await p.evaluate(([x,y])=>document.elementFromPoint(x,y).id,[x,y]),'gl')
 let a=await getState(p),b=await zoom(p,x,y)
 assert(b.span<a.span*.83,JSON.stringify(b))
 let c=await zoom(p,x,y,160)
 assert(Math.abs(c.span-a.span)<.03)
 await drag(p,x,y,x+113,y+66)
 let d=await getState(p)
 console.log('Zoom and orbit',a,b,c,d)
 assert(Math.abs(d.angle-c.angle)>.55&&d.elev>c.elev+.22)
 await drag(p,x,y,x-117,y+91,'right')
 let e=await getState(p)
 assert(Math.hypot(e.x-d.x,e.z-d.z)>30&&Math.abs(e.angle-d.angle)<.003)
 const pin=await label(p)
 let f=await zoom(p,pin.x,pin.y)
 assert(f.span<e.span*.83)
 const g=await label(p)
 await drag(p,g.x,g.y,g.x-107,g.y-40)
 let h=await getState(p)
 assert(Math.abs(h.angle-f.angle)>.5)
 assert.equal(await p.locator('#placeCard').isVisible(),false)
 const l=await label(p)
 await p.mouse.click(l.x,l.y)
 await p.waitForSelector('#placeCard:visible',{timeout:3000})
 assert.equal(await p.evaluate(()=>location.hash),'#place/'+l.id)
 console.log('Pan and label interactions OK',e.x,e.z,l.id)
 for(const way of ['walk/cross2/4','walk/cross2/4/third','13-atrium']){
  await p.evaluate(id=>location.hash=id,way)
  await p.waitForTimeout(330)
  let start=await getState(p)
  await drag(p,x,y,x+145,y+63)
  let end=await zoom(p,x,y)
  assert(Math.abs(end.yaw-start.yaw)>.45&&Math.abs(end.pitch-start.pitch)>.18,JSON.stringify({start,end}))
  assert(end.fov<start.fov*.85,JSON.stringify({start,end}))
  console.log(way,start,end)
 }
 // Walking before a flight finishes must still return to the selected place.
 const [early,settled]=await p.evaluate(()=>{
  const j=window.__jw
  return [true,false].map(early=>{
   if(j.walk)j.leaveWalk(false)
   j.focusAt('gate1',false);j.focusAt('library')
   if(!early)j.refresh()
   j.enterWalk();j.leaveWalk()
   return {...j.view}
  })
 })
 assert.deepEqual(early,settled)
 console.log('Immediate and delayed walking return to the same place')
 // A near-vertical aerial station looks beyond the usual walking limit.
 // The first horizontal drag must not snap it to a shallower pitch.
 await p.evaluate(()=>window.__jw.shot('5-2',true))
 const above=await getState(p)
 await drag(p,x,y,x+50,y)
 const turned=await getState(p)
 assert(above.pitch<-1.5&&Math.abs(turned.yaw-above.yaw)>.16)
 assert.equal(turned.pitch,above.pitch)
 console.log('Overhead framing retained during horizontal drag')
 // Check the small courtyard aperture as well as the marker position.
 // Rotate while walking so the restored map cannot reuse the old aspect ratio.
 await p.evaluate(()=>{const j=window.__jw;j.leaveWalk(false);j.reset();j.focusAt('cats',false)})
 for(const [width,height] of [[393,852],[844,390],[320,568],[1366,768]]){
  await p.evaluate(()=>window.__jw.enterWalk('cats',false))
  await p.setViewportSize({width,height})
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  const report=await p.evaluate(()=>{
   const j=window.__jw
   j.leaveWalk();j.refresh()
   const {camera,by}=j,pt=camera.position.clone().set(by.cats.x,.526,by.cats.z).project(camera)
   const x=(pt.x+1)*innerWidth/2,y=(1-pt.y)*innerHeight/2
   const card=document.querySelector('#placeCard').getBoundingClientRect()
   const clear=x>card.right+20||y<card.top-20
   const depth=camera.position.distanceTo(camera.position.clone().set(j.view.x,j.view.y,j.view.z))-camera.near
   const missing=[]
   for(const id of ['cats','shops','kfc','gate2']){
    if(id!=='cats'){j.focusAt(id,false);j.refresh()}
    if(!by[id].el.offsetWidth)missing.push(id)
   }
   j.focusAt('cats',false)
   return {depth,clear,x,y,missing,card:card.width,dock:!!document.querySelector('#dock').offsetWidth}
  })
  assert(report.depth>=4&&report.depth<10&&report.clear&&report.card>0,JSON.stringify(report))
  assert.deepEqual(report.missing,[])
  if(width<900)assert.equal(report.dock,false)
  console.log('Landmark placement verified at',width,height)
 }
 // A hidden browser may suspend its outstanding animation callback. Three
 // rapid visibility changes must still leave one render per moving frame.
 const updates=await p.evaluate(async()=>{
  const j=window.__jw,tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  j.enterWalk('gate1',false)
  for(let i=0;i<3;i++)for(const hidden of [true,false]){
   Object.defineProperty(document,'hidden',{value:hidden,configurable:true})
   document.dispatchEvent(new Event('visibilitychange'))
  }
  delete document.hidden
  const key={key:'ArrowRight',code:'ArrowRight',bubbles:true}
  document.dispatchEvent(new KeyboardEvent('keydown',key))
  const deltas=[]
  try{
   await tick()
   for(let i=0;i<8;i++){
    const n=j.frames
    await tick()
    deltas.push(j.frames-n)
   }
  }finally{document.dispatchEvent(new KeyboardEvent('keyup',key))}
  return deltas
 })
 assert(updates.every(count=>count===1),JSON.stringify(updates))
 console.log('One scene update per active frame after visibility changes')
 // If available, exercise the browser's real context restore path while
 // walking. Idle and camera motion stay suspended until the scene is back.
 const snapshot=async()=>p.evaluate(()=>{
  const j=window.__jw,o=j.walk
  return [location.hash,j.clock,o.x,o.z,o.y,o.yaw,o.pitch]
 })
 const canLose=await p.evaluate(()=>{
  const j=window.__jw
  j.freeze();j.refresh()
  window.gpuTest=j.renderer.getContext().getExtension('WEBGL_lose_context')
  return !!window.gpuTest
 })
 if(canLose){
  const before=await snapshot()
  await p.evaluate(()=>window.gpuTest.loseContext())
  await p.waitForSelector('#retry:visible')
  await p.evaluate(()=>window.gpuTest.restoreContext())
  await p.waitForSelector('#cover',{state:'hidden'})
  assert.deepEqual(await snapshot(),before)
  assert.equal(await p.evaluate(()=>{
   const j=window.__jw
   j.refresh()
   return j.renderer.getContext().getError()
  }),0)
  console.log('Walking pose and weather survived GPU context loss')
 }
 // Resize after the weather pool has been populated at a lower density.
 await p.setViewportSize({width:1920,height:1080})
 await p.waitForFunction(()=>document.getElementById('weather').width===1920)
 const drops=await p.evaluate(()=>{
  const j=window.__jw,ctx=document.getElementById('weather').getContext('2d')
  j.freeze();j.leaveWalk(false);j.reset()
  const fill=ctx.fillRect
  let n=0
  ctx.fillRect=function(...args){n++;fill.apply(this,args)}
  try{return [.98,.99,1,.5].map(power=>{
   n=0;j.sky(1,735,2,power);return n
  })}finally{ctx.fillRect=fill}
 })
 assert(drops[2]>drops[1]&&drops[1]>drops[0]&&drops[0]>drops[3]&&drops[3]>0)
 assert.equal(await p.evaluate(()=>window.__jw.renderer.getContext().getError()),0)
 console.log('Full rain range after desktop resize',drops)
 // At dawn and sunset the focus lens used to jump between two different
 // camera heights while the button, backdrop and clock disagreed.
 const twilight=await p.evaluate(()=>{
  const j=window.__jw,cam=j.walkCam
  j.see('library',false)
  const label=()=>document.querySelector('[data-act=celestial]').textContent
  for(const [s,up,down] of [[0,327,1113],[1,283,1157],[2,386,1054],[3,395,1045]]){
   for(const t of [up,down]){
    j.sky(s,t-1,0)
    const dawn=t===up
    if(document.body.classList.contains('night')!==dawn||!label().includes(dawn?'月亮':'太阳'))return 'before '+t
    j.action('celestial')
    const pos=cam.position.clone(),dir=cam.quaternion.clone()
    j.sky(s,t,0)
    if(pos.distanceTo(cam.position)>.5||dir.angleTo(cam.quaternion)>.018)return 'jump '+t
    j.action('celestial')
    if(document.body.classList.contains('night')===dawn||!label().includes(dawn?'太阳':'月亮'))return 'after '+t
   }
  }
  j.sky(1,716,2,.88)
  const sky=j.clock.join('-'),pos=cam.position.clone(),dir=cam.quaternion.clone()
  j.action('celestial');j.action('celestial')
  if(sky!==j.clock.join('-')||pos.distanceTo(cam.position)>.001||dir.angleTo(cam.quaternion)>.001)return 'restore'
  return j.renderer.getContext().getError()
 })
 assert.equal(twilight,0)
 console.log('All eight twilight transitions and rainy lens restoration passed')

 // Beginning a zoom half-way to another destination must not combine its
 // final scale with the intermediate centre. Compare actual view matrices.
 const zoomError=await p.evaluate(()=>{
  const j=window.__jw
  j.leaveWalk(false);j.ui(true)
  let worst=0
  for(const [from,to] of [['gate1','library'],['lotusPond','cross2'],['teachA','gate1']]){
   for(const operation of ['zoomIn','zoomOut']){
    const finish=early=>{
     j.focusAt(from,false);j.focusAt(to,true)
     if(!early)j.refresh()
     j.action(operation)
     return [...j.camera.matrixWorld.elements,...j.camera.projectionMatrix.elements]
    }
    const a=finish(true),b=finish(false)
    worst=Math.max(worst,...a.map((x,i)=>Math.abs(x-b[i])))
   }
  }
  j.reset();j.ui(false);j.refresh()
  return worst
 })
 assert(zoomError<1e-6,'Interrupted flight lost its destination: '+zoomError)
 const touch=await p.context().newCDPSession(p)
 const send=(type,points)=>touch.send('Input.dispatchTouchEvent',{type,
  touchPoints:points.map(([id,x,y])=>({id,x,y}))})
 const one=[1,782,564],two=[2,985,564],three=[3,817,379]
 try{
  await send('touchStart',[one]);await send('touchStart',[one,two])
  await send('touchStart',[one,two,three]);await send('touchEnd',[two])
  const a=await getState(p)
  await send('touchMove',[one,[3,818,379]])
  await p.waitForTimeout(75)
  const b=await getState(p)
  const turn=Math.abs(a.angle-b.angle)
  assert(turn>.001&&turn<.01&&Math.abs(b.span/a.span-1)<.01,'Pinch changed fingers: '+turn)
 }finally{
  await send('touchEnd',[]);await touch.detach()
 }
 console.log('Zoom during flight and pinch handoff passed')
 const motion=await p.evaluate(()=>{
  const j=window.__jw
  const paths=[['library',0,'KeyD'],['library',3,'ArrowLeft'],['teachA',1,'KeyS'],
   ['teachA',2,'ArrowLeft'],['cross2',3,'KeyS']]
  let peak=0,changes=0
  for(const [id,level,code] of paths){
   j.room(id,level);j.changePerson(true)
   const pos=j.walkCam.position,prev=pos.clone(),{model,shadow}=j.current.student
   let visible=model.visible,flips=0
   document.dispatchEvent(new KeyboardEvent('keydown',{code}))
   try{
    for(let f=0;f<120;f++){
     if(f===60)document.dispatchEvent(new KeyboardEvent('keyup',{code}))
     j.stepWalk(1/60)
     peak=Math.max(peak,prev.distanceTo(pos))
     if(j.cameraBlock(pos.x,pos.z,pos.y,.188))throw Error('Camera inside wall '+id)
     if(visible!==model.visible)flips++
     if(model.visible!==shadow.visible)throw Error('Detached shadow '+id)
     visible=model.visible;prev.copy(pos)
    }
    if(flips>1||j.walk.boomReturning)throw Error('Camera did not settle '+id+' '+level)
    changes+=flips
   }finally{document.dispatchEvent(new KeyboardEvent('keyup',{code}))}
  }
  return {peak,changes}
 })
 assert(motion.peak<.5&&motion.changes===5,JSON.stringify(motion))
 console.log('Third-person clearance and release',motion)
},{width:1390,height:856}).catch(e=>{console.error(e);process.exitCode=1})
