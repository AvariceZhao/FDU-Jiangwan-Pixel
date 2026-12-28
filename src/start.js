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
  placeEyes(0,true)
 }
}
async function startJW(){
 const idle=()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
 const status=(n,txt)=>{$('progress').style.width=n+'%';$('loading').textContent=txt}
 try{
  artAll();await idle()
  initGPU()
  if(flat)throw Error('WebGL2')
  layerFit();initTime()
  const programs=jwPrepareMap()
  status(24,'正在铺设河岸与校园道路');await idle()
  buildJiangwan()
  if(DEBUG)console.log(JSON.stringify(jwStats))
  status(72,'正在绘制楼宇与树影');await idle()
  jwWarmFirstFrame()
  await programs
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
  window.addEventListener('hashchange',readHash)
  stage.addEventListener('webglcontextlost',e=>{e.preventDefault();notice('正在恢复三维画面…')})
  stage.addEventListener('webglcontextrestored',()=>{relight(true);dirty=true})
  drawFrame();layoutLabels();scaleBar();drawPath()
  status(96,'正在点亮江湾');await idle()
  if(DEBUG)exposeJW()
  document.body.dataset.ready='1';appReady=true
  $('cover').classList.add('done')
  setTimeout(()=>$('cover').hidden=true,450)
  syncLoop()
 }catch(err){
  window.__failed=err.message||String(err)
  console.error(err.stack||err)
  status(0,flat?'当前浏览器无法启动三维画面':'打开地图时遇到问题')
  $('loadHint').textContent=flat?'请开启浏览器硬件加速，使用支持 WebGL 2 的 Chrome 或 Edge 打开。':'请重新打开本地文件。'+err.message
  $('cover').insertAdjacentHTML('beforeend','<button id="retry" class="btn blue">重新载入</button>')
  $('retry').onclick=()=>location.reload()
 }
}
startJW()

