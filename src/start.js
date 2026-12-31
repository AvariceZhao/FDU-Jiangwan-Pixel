// Standalone entry point. No network, geolocation, external fonts or cookies.
let bootHash=true,pauseLoop=false,lastBeat=0,lastFrame=0,needsLayout=true,slowPaint=0
const params=new URLSearchParams(location.search)
function saveHash(){
 if(!appReady||bootHash)return
 const o=walkState
 let hash=o?.shot||(o?'walk/'+o.id+(o.idx>=0?'/'+o.idx:'')+(o.third?'/third':''):focusId?'place/'+focusId:zone&&zone!=='all'?'zone/'+zone:'')
 try{
  const uri=new URL(location.href)
  uri.hash=hash
  if([...uri.searchParams.keys()].some(k=>['season','sky','time','intensity'].includes(k))){
   for(let [key,val] of Object.entries({season:seasonIds[season],time:hhmm(minutes),sky:weatherIds[skyType],intensity:round(wxPower*100)}))uri.searchParams.set(key,val)
  }
  if(uri.href!==location.href)history.replaceState(null,'',uri)
 }catch{}
}
function initTime(){
 const s=seasonIds.indexOf(params.get('season')),w=weatherIds.indexOf(params.get('sky'))
 userSky=w>=0;season=s<0?0:s;skyType=w<0?season===3?3:0:w
 autoTime=params.get('clock')==='auto';synced=params.get('clock')==='real'
 autoWx=params.get('sky')==='auto'
 if(params.has('intensity')&&isFinite(+params.get('intensity')))wxPower=clamp(+params.get('intensity')*.01,0,1)
 let time=params.get('time')||''
 if(/^\d{1,2}:\d\d$/.test(time)){let [h,m]=time.split(':').map(Number);minutes=clamp(h*60+m,0,1439)}
 if(synced){autoTime=false;systemTime()}
 climateChange(false)
}
const legacyRooms={'13-atrium':['cross2',4],'13-pingpong':['cross2',3],'13-platform':['cross2',1],'13-hall':['cross2',0],
 '6-hall':['teachA',0],'6-stairs':['teachA',1],'45-hall':['teachArch',0],'1-hall':['library',0],'20-hall':['zhihua',0]}
function readHash(){
 let hash=location.hash.slice(1).toLowerCase()
 try{hash=decodeURIComponent(hash)}catch{}
 const resolve=id=>by[id]?id:spots.find(p=>p.id.toLowerCase()===id||p.name===id)?.id||jwLegacy[+id]
 bootHash=true
 try{
  let [op,arg,number]=hash.split('/')
  let id=resolve(arg)
  if(op==='plate'&&Array.isArray(jwPlates[arg]))usePlate('plate/'+arg)
  else if(viewsJW[hash])viewShot(hash,null,!params.has('season'))
  else if(legacyRooms[hash]){let [id,i]=legacyRooms[hash];jumpRoom(i,id)}
  else if(op==='walk'&&id){
   if(rooms[id]?.[+number])jumpRoom(+number,id,hash.endsWith('/third'))
   else enterWalk(id,hash.endsWith('/third'))
  }else if(op==='zone'&&zones.some(p=>p.id===arg))selectZone(arg,false)
  else if(op==='place'&&id){if(walkState)leaveWalk(false);focusAt(id,false)}
  else if(resolve(hash.split('-')[0]))focusAt(resolve(hash.split('-')[0]),false)
  else selectZone('all',false)
 }finally{bootHash=false}
}
// A hidden tab can suspend its pending callback until the next visible frame.
let loopRequest=null
function syncLoop(){
 if(visible&&appReady&&!pauseLoop){
  if(loopRequest===null)loopRequest=requestAnimationFrame(loop)
 }else if(loopRequest!==null){
  cancelAnimationFrame(loopRequest);loopRequest=null
 }
}
function loop(t){
 loopRequest=null
 syncLoop()
 if(loopRequest===null)return
 const dt=lastBeat?clamp((t-lastBeat)*.001,0,.112):0
 lastBeat=t;appClock+=dt;stepTime=appClock;now=t
 if(lightDirty&&t>lightDirty){relight(true);lightDirty=0}
 flowTime(dt)
 if(walkState)stepWalk(dt)
 else{keyMap(dt);glide(t)}
 const update=dirty||!!fly||climateDirty,interval=reduce?800:walkState?105:view.span>530?280:163
 if(!update&&t-lastFrame<interval){
  if(!routeGrid)warmRoutes()
  if(!reduce&&t-slowPaint>(skyType===2?32:43)){
   if(weatherOnCanvas)drawWeather()
   slowPaint=t
  }
  return
 }
 lastFrame=t;dirty=false
 if(typeof life==='function')life(stepTime)
 drawFrame();climateDirty=false
 if(walkState){miniMap(t)}
 else if(update){layoutLabels();scaleBar();drawPath()}
}
// Each full frame rechecks the camera and climate. Between frames only
// an active overlay needs animation. Clear it once when the effect ends.
let weatherOnCanvas=false
function drawWeather(){
 if(weatherOnCanvas)front.clearRect(0,0,W,D)
 weatherOnCanvas=(!walkState||!isUnderRoof())&&particles(front,stepTime)
}
function isUnderRoof(){
 const {x,z,y}=walkCam.position
 if(jwInterior(x,z,y))return true
 const cells=current.walkCells.get(walkKey(x,z))
 if(cells)for(let a of cells)if(a.kind!==1&&a.kind!==2&&a.base>y&&a.w*a.d>1.78&&inTile(a,x,z,-.03))return true
 return false
}
function resizePage(){
 if(!appReady)return
 let locked=zone&&zones.some(t=>t.id===zone)
 layerFit();measureLabels();fly=null
 if(!walkState){
  if(locked)view=zonePose(zone)
  else if(focusId&&infoOpen)view=focusPose(focusId)
 }else{
  if(walkState.shot&&viewsJW[walkState.shot])walkState.fov=viewStation(walkState.shot).fov
  placeEyes(0)
 }
}
// GPU loss can also happen during the first upload, before the scene is ready.
// Keep the same map pose, walking position and sky while the browser recovers.
let lostGPU=null,coverTimer=0
function finishCover(){
 $('cover').classList.add('done')
 clearTimeout(coverTimer)
 coverTimer=setTimeout(()=>$('cover').hidden=true,450)
}
function suspendGPU(e){
 e?.preventDefault()
 if(lostGPU||window.__failed)return
 let resume
 const wait=new Promise(r=>resume=r)
 lostGPU={wait,resume,wasReady:appReady,hash:location.hash}
 appReady=false;syncLoop();resetMotion();exitLock()
 // Three attaches dispose listeners to render targets, including cached
 // ones. Detach them while their context is lost, before a later resize
 // tries to delete the old buffers in the restored context.
 for(const target of new Set([...framebuffers.values(),rt,shadow,walkShadow,jwMirror?.panel]))target?.dispose()
 walkShadow=null;uni.tWalkShadow.value=jwShadowPlaceholder();walkShadowDirty=true
 if(trailMesh){
  trailMesh.geometry.dispose();trailMesh.material.dispose();trailMesh.dispose()
 }
 clearTimeout(coverTimer)
 document.body.dataset.ready='0'
 const cover=$('cover')
 cover.hidden=false;cover.classList.remove('done')
 $('loading').textContent='正在恢复三维画面…'
 $('loadHint').textContent='若画面没有恢复，可关闭暂时不用的标签页，再重新载入地图。'
 $('retry').hidden=false
}
function checkGPU(){
 if(renderer.getContext().isContextLost())suspendGPU()
 return lostGPU?.wait
}
function resumeGPU(){
 if(!lostGPU||window.__failed)return
 const {wasReady,hash,resume}=lostGPU
 try{
  if(current?.batches)relight(true)
  if(wasReady){
   appReady=true
   if(W!==innerWidth||D!==innerHeight)resizePage()
   if(hash!==location.hash)readHash()
   resetMotion();lastBeat=0;dirty=true
   drawFrame();layoutLabels();drawPath()
  }
  if(renderer.getContext().isContextLost()){
   appReady=false;return
  }
  $('retry').hidden=true;$('loadHint').textContent=''
  $('loading').textContent='正在点亮江湾'
  lostGPU=null
  if(wasReady){
   document.body.dataset.ready='1'
   finishCover();syncLoop()
  }
  resume()
 }catch(err){
  appReady=false
  $('loading').textContent='画面恢复失败，请重新载入'
  if(DEBUG)console.warn(err)
 }
}
async function startJW(){
 const idle=()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
 const status=(n,txt)=>{$('progress').style.width=n+'%';$('loading').textContent=txt}
 try{
  $('retry').onclick=()=>location.reload()
  artAll();await idle()
  initGPU()
  if(flat)throw Error('WebGL2')
  stage.addEventListener('webglcontextlost',suspendGPU)
  stage.addEventListener('webglcontextrestored',resumeGPU)
  await checkGPU()
  layerFit();initTime()
  const programs=jwPrepareMap()
  status(24,'正在铺设河岸与校园道路');await idle()
  await checkGPU()
  buildJiangwan()
  if(DEBUG)console.log(JSON.stringify(jwStats))
  status(72,'正在绘制楼宇与树影');await idle()
  await checkGPU()
  jwWarmFirstFrame()
  await programs
  await checkGPU()
  initUI();view=homePose();readHash();syncControls()
  window.addEventListener('resize',resizePage)
  visible=!document.hidden
  document.addEventListener('visibilitychange',()=>{
   const active=!document.hidden
   if(visible===active)return
   visible=active;resetMotion()
   if(active){lastBeat=0;dirty=true}
   syncLoop()
  })
  window.addEventListener('hashchange',()=>{if(!lostGPU)readHash()})
  do{
   await checkGPU()
   drawFrame();layoutLabels();scaleBar();drawPath()
   status(96,'正在点亮江湾');await idle()
  }while(lostGPU||renderer.getContext().isContextLost())
  if(DEBUG)exposeJW()
  document.body.dataset.ready='1';appReady=true
  finishCover()
  syncLoop()
 }catch(err){
  window.__failed=err.message||String(err)
  console.error(err.stack||err)
  status(0,flat?'当前浏览器无法启动三维画面':'打开地图时遇到问题')
  $('loadHint').textContent=flat?'请开启浏览器硬件加速，使用支持 WebGL 2 的 Chrome 或 Edge 打开。':'请重新载入地图。'+err.message
  $('retry').hidden=false
 }
}
startJW()

