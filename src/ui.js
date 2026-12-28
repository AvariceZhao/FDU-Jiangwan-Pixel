// Floating map controls. Map and walk share the same search, room index, routes and sky.
let panelMode='',filterCategory='全部',userQuery='',beginAt=0,toastTimer,appReady=false,framePending=false
const quickPlaces=['gate1','library','teachArch','cross2','sunLake','track','cats']
const momentIcons=['rise','sun','set','moon'],seasonIcons=['petal','leaf','maple','snow'],weatherIcons=['sun','cloud','rain','snow','fog']
const seasonIds=['spring','summer','autumn','winter'],weatherIds=['clear','overcast','rain','snow','fog']
const groupItems=(attr,items,icons,cls='')=>items.map((label,i)=>'<button class="'+cls+'" data-'+attr+'="'+i+'">'+(icons?ico(icons[i],16):'')+label+'</button>').join('')
const toggleItem=(key,value,root=document)=>root.querySelectorAll('button[data-'+key+']').forEach(el=>{
 let active=String(value)===el.getAttribute('data-'+key)
 jwPressed(el,active)
})
const toolBtn=(name,label,icon='',cls='')=>'<button data-act="'+name+'" class="'+cls+'">'+(icon?ico(icon):'')+label+'</button>'
const xBtn=(name='close')=>'<button class="close" data-act="'+name+'" aria-label="关闭">'+ico('x',17)+'</button>'
function notice(content){
 clearTimeout(toastTimer)
 const o=$('toast')
 o.textContent=content;o.hidden=false
 toastTimer=setTimeout(()=>o.hidden=true,2560)
}
function initUI(){
 $('zones').innerHTML=zones.map(t=>'<button data-zone="'+t.id+'">'+t.name+'</button>').join('')
 $('moments').innerHTML=groupItems('moment',moods.map(m=>m.name),momentIcons)
 $('seasons').innerHTML=groupItems('season',SS,seasonIcons)
 $('skies').innerHTML=groupItems('wx',['晴','阴','雨','雪','雾'],weatherIcons)
 $('dock').innerHTML=quickPlaces.map(id=>'<button data-poi="'+id+'" title="'+by[id].name+'">'+art(id)+(id==='teachArch'?'大拱门':id==='cross2'?'二叉楼':by[id].short)+'</button>').join('')+toolBtn('gallery','取景点','image','more')
 $('clockPopup').innerHTML=
 '<div class="title"><strong>时间与天气</strong>'+xBtn('closeClock')+'</div>'+
 '<div id="subSky"><div class="group">'+$('moments').innerHTML+'</div><div class="group">'+$('seasons').innerHTML+'</div><div class="group">'+$('skies').innerHTML+'</div></div>'+
 '<div class="title"><span class="timeValue"></span><span id="dateText"></span></div>'+
 '<input id="timeSlider" type="range" min="0" max="1439" step="1" aria-label="时间"><div class="rule"><span>0 时</span><span>6 时</span><span>12 时</span><span>18 时</span><span>24 时</span></div>'+
 '<div class="row">'+toolBtn('sync','上海时间','clock')+toolBtn('cycle','昼夜循环','play')+'</div>'+
 '<div class="row">'+[60,120,300].map(n=>'<button data-day="'+n+'">'+n/60+' 分钟一天</button>').join('')+'</div>'+
 '<hr><div class="title"><strong>天气强度</strong><b id="wxValue"></b></div><input id="weatherPower" type="range" min="0" max="100" step="1" aria-label="天气强度">'+
 '<div class="row">'+toolBtn('cycleWx','天气轮换','weather')+toolBtn('celestial','看太阳','sun')+'</div>'
 $('timeSlider').oninput=e=>{
  minutes=+e.target.value;autoTime=synced=false
  climateChange(false);lightDirty=performance.now()+130
 }
 $('timeSlider').onchange=()=>{climateChange();lightDirty=0;saveHash()}
 $('weatherPower').oninput=e=>{wxPower=+e.target.value*.01;climateChange(false)}
 $('weatherPower').onchange=saveHash
 inkIcons();artAll();makeLabels()
 document.addEventListener('click',uiClick)
 document.addEventListener('keydown',keyPress)
 document.addEventListener('keyup',e=>buttonsDown.delete(e.code))
 document.addEventListener('fullscreenchange',()=>{
  const b=document.querySelector('[data-act=full]')
  b.innerHTML=ico(document.fullscreenElement?'shrink':'full')
  b.title=document.fullscreenElement?'退出全屏':'全屏';b.setAttribute('aria-label',b.title)
 })
 mapGestures();walkControls()
}
// The popup graphics are static until their state actually changes.
const jwControlMarks=new WeakMap()
function jwControlIcon(el,html){
 if(jwControlMarks.get(el)===html)return
 el.innerHTML=html;jwControlMarks.set(el,html)
}
function jwControlText(el,label){
 if(el.textContent!==label)el.textContent=label
}
function jwPressed(el,on){
 el.classList.toggle('active',on)
 if(el.getAttribute('aria-pressed')!==String(on))el.setAttribute('aria-pressed',String(on))
}
function syncControls(){
 if(!$('timeSlider'))return
 toggleItem('zone',zone)
 toggleItem('moment',timeIndex());toggleItem('season',season);toggleItem('wx',skyType)
 toggleItem('day',secondsPerDay)
 const night=!!skyData?.moon
 document.body.classList.toggle('night',night)
 jwControlText($('timeText'),hhmm(minutes))
 jwControlIcon($('airToggle'),ico(seasonIcons[season],17)+SS[season]+'　'+hhmm(minutes)+ico(skyType?weatherIcons[skyType]:momentIcons[tod],17)+ico('down',14))
 $('timeSlider').value=round(minutes)
 jwControlText($('dateText'),monthDay()+'　'+SS[season]+'季 · '+weather())
 jwControlText($('wxValue'),round(wxPower*100)+'%');$('weatherPower').value=round(wxPower*100)
 const time=$('clockPopup')
 jwControlText(time.querySelector('.timeValue'),hhmm(minutes))
 jwControlIcon(time.querySelector('[data-act=cycle]'),ico(autoTime?'pause':'play',14)+(autoTime?'暂停循环':'昼夜循环'))
 jwControlIcon(time.querySelector('[data-act=celestial]'),walkState?.skyLook?ico('back',15)+'返回原视角':ico(night?'moon':'sun',15)+(night?'看月亮':'看太阳'))
 for(let [act,on] of Object.entries({cycle:autoTime,cycleWx:autoWx,sync:synced,find:panelMode==='find',route:panelMode==='route'||!!journey,pan:panMode,first:!!walkState&&!walkState.third,third:walkState?.third||false,air:!time.hidden,time:!time.hidden})){
  for(let b of document.querySelectorAll('button[data-act="'+act+'"]'))jwPressed(b,on)
 }
 for(let b of $('dock').querySelectorAll('[data-poi]'))b.classList.toggle('active',b.dataset.poi===focusId)
 const tag=document.querySelector('[data-act=tags]')
 tag.classList.toggle('blue',!labelsOn)
 const title=labelsOn?'隐藏地名':'显示地名'
 if(tag.title!==title){tag.title=title;tag.setAttribute('aria-label',title)}
 jwControlText($('pan').querySelector('span'),panMode?'旋转':'平移')
 stage.classList.toggle('pan',panMode&&!walkState)
 dirty=true
}
function closeClock(){$('clockPopup').hidden=true;syncControls()}
function closePopups(sync=true){
 panelMode='';$('panel').hidden=true;$('dialogBox').hidden=true;$('clockPopup').hidden=true
 $('panel').innerHTML='';if(sync)syncControls()
}
function closePlace(){
 infoOpen=false;focusId='';$('placeCard').hidden=true
 uni.activeID.value=-1;setHover('');syncControls();saveHash()
}
function chipRooms(id){
 return (rooms[id]||[]).map((v,j)=>'<button data-room="'+j+'" data-bld="'+id+'">'+v[0]+'</button>').join('')
}
function chipViews(id){
 return viewKeys(id).map(k=>'<button data-shot="'+k+'" data-bld="'+id+'">'+viewsJW[k][0]+'</button>').join('')
}
function showPlace(){
 let p=by[focusId];if(!p)return
 const roomChips=chipRooms(p.id),viewChips=chipViews(p.id),box=$('placeCard')
 box.innerHTML='<div class="placeHead">'+art(p.id)+'<div><small>'+p.cat+'　/　江湾校区</small><h2>'+p.name+'</h2></div>'+xBtn('closePlace')+'</div><p>'+p.desc+'</p>'+
 '<div class="row actions">'+toolBtn('walk','到这里步行','step','btn blue')+toolBtn('toHere','去这里','route','btn tint')+'</div>'+
 (roomChips?'<h3>'+ico('walkIn',16)+' 室内漫游</h3><div class="chips">'+roomChips+'</div>':'')+
 (viewChips?'<h3>'+ico('camera',16)+' 取景点</h3><div class="chips">'+viewChips+'</div>':'')
 box.hidden=false;artAll(box);box.scrollTop=0
}
function choosePOI(id){
 if(!by[id])return
 if(panelMode==='route'){
  routeDraft[routeDraft.choosing]=id
  routeDraft.choosing=routeDraft.choosing==='from'?'to':'from'
  userQuery='';filterCategory='全部';showPanel('route',true)
 }else focusAt(id)
}
function findKey(s){
 return s.toLowerCase().replace(/[\s·，。()-]/g,'').replace(/[一二三四五六七八九]/g,c=>'一二三四五六七八九'.indexOf(c)+1)
}
function nameOf(id){
 if(id!=='here')return by[id]?.name||'请选择'
 let p=by[routeRoomExit()]
 return p?p.short+' · 室外入口':'当前位置'
}
function routeFields(){
 const part=(side,symbol)=>'<button data-way="'+side+'" class="end '+(routeDraft.choosing===side?'sel':'')+'"><b>'+symbol+'</b><span>'+nameOf(routeDraft[side])+'</span>'+ico('down',14)+'</button>'
 return '<div class="routeFields"><div>'+part('from','起')+part('to','终')+'</div><button aria-label="交换起终点" data-act="swap"'+(routeDraft.from==='here'?' disabled':'')+'>'+ico('swap')+'</button></div>'+
 '<button class="btn blue extend" data-act="goRoute">'+ico('route')+'规划步行路线</button>'
}
function showPanel(mode,stay=false){
 exitLock();resetMotion()
 if(!stay){userQuery='';filterCategory='全部';if(mode==='route'&&walkState)routeDraft={from:'here',to:walkState.here==='library'?'gate1':'library',choosing:'to'}
  if(mode==='route'&&!walkState&&routeDraft.from==='here')routeDraft.from='gate1'
 }
 if(infoOpen)closePlace()
 $('clockPopup').hidden=true;panelMode=mode
 const a=$('panel');a.classList.toggle('navigating',mode==='route')
 a.innerHTML='<div class="title mainTitle"><h2>'+({find:'找地点',route:'步行路线',gallery:'校园取景点'}[mode])+'</h2>'+xBtn()+'</div>'+
 (mode==='route'?routeFields():'')+
 '<label class="search">'+ico('search')+'<input type="search" id="query" maxlength="65" autocomplete="off" placeholder="'+(mode==='route'?'搜索'+(routeDraft.choosing==='from'?'起点':'终点'):mode==='gallery'?'搜索取景点':'搜索楼名、校门、房间…')+'" aria-label="搜索"></label>'+
 (mode!=='gallery'?'<div class="filters">'+groupItems('cat',['全部','建筑','院系','生活','风景','运动','校门'])+'</div>':'')+
 '<div id="results"></div>'+
 (mode==='route'?'':toolBtn(mode==='gallery'?'find':'gallery',mode==='gallery'?'全部地点':'浏览校园取景点',mode==='gallery'?'pin':'image','panelFoot'))
 a.hidden=false
 $('query').value=userQuery
 $('query').oninput=e=>{userQuery=e.target.value;listResults()}
 $('query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('results').querySelector('button')?.click()}
 listResults();syncControls()
 if(!mobile&&!stay)$('query').focus({preventScroll:true})
}
function listResults(){
 const q=findKey(userQuery),names=['全部','建筑','院系','生活','风景','运动','校门']
 toggleItem('cat',names.indexOf(filterCategory))
 let html=''
 const match=(...s)=>!q||findKey(s.join(' ')).includes(q)
 if(panelMode==='gallery'){
  for(let id of ['cross2','dine','teachA','gate2','teachArch','lotusPond','moonLake','avenue','northDine','physics','bio',...spots.map(p=>p.id).filter(id=>!['cross2','dine','teachA','gate2','teachArch','lotusPond','moonLake','avenue','northDine','physics','bio','cats','kfc','karst'].includes(id))]){
   const p=by[id],view=viewKeys(id).filter(k=>match(p.name,p.alias,viewsJW[k][0]))
   if(!view.length)continue
   html+='<section class="viewGroup"><h3>'+art(id)+p.short+'</h3><div class="chips">'+view.map(k=>'<button data-shot="'+k+'">'+viewsJW[k][0]+'</button>').join('')+'</div></section>'
  }
 }else{
  if(walkState&&panelMode==='route'&&routeDraft.choosing==='from'&&match('当前位置'))html+=toolBtn('useHere','当前位置','target','here')
  for(let p of spots){
   if(filterCategory!=='全部'&&filterCategory!==p.cat)continue
   if(q&&panelMode==='find'){
    for(let [i,e] of (rooms[p.id]||[]).entries())if(match(e[0]))html+='<button class="res" data-room="'+i+'" data-bld="'+p.id+'">'+art(p.id)+'<span>'+e[0]+'<small>'+p.name+'</small></span>'+ico('walkIn',17)+'</button>'
    for(let key of viewKeys(p.id))if(match(viewsJW[key][0]))html+='<button class="res" data-shot="'+key+'" data-bld="'+p.id+'">'+art(p.id)+'<span>'+viewsJW[key][0]+'<small>'+p.short+'</small></span>'+ico('image',17)+'</button>'
   }
   if(!match(p.name,p.alias,p.short,p.id,p.cat))continue
   html+='<button data-poi="'+p.id+'" class="res">'+art(p.id)+'<span>'+p.name+'</span><small>'+p.cat+'</small>'+ico('chev',14)+'</button>'
  }
 }
 const r=$('results')
 r.innerHTML=html||'<div class="empty">找不到匹配的地点<br>试试「图书馆」「二叉」「猫屋」</div>'
 r.scrollTop=0;artAll(r)
}

function routeBar(){
 if(!journey)return
 let {from,to,length}=journey
 const b=$('routeBadge')
 b.hidden=false
 b.innerHTML='<div><strong>'+by[from].short+'　→　'+by[to].short+'</strong><small>约 '+distanceStr(length)+'　·　步行约 '+ceil(length/80)+' 分钟</small></div>'+toolBtn('startRoute','跟着走','step','btn blue')+xBtn('endRoute')
}
function beginRoute(){
 const from=journey.from
 const [x,z]=journey.points[0],[u,v]=journey.points.find(([u,v])=>hypot(u-x,v-z)>2)||journey.points.at(-1)
 let point=nearGround(x,z)||by[from].start
 enterWalk(from,thirdLast,[...point,atan2(u-x,z-v),-.067],-1,true)
}
function toggleUI(){
 hiddenUI=!hiddenUI;$('ui').hidden=hiddenUI;$('unhide').hidden=!hiddenUI;$('labels').hidden=hiddenUI
 if(trailMesh)trailMesh.visible=!hiddenUI
 if(!hiddenUI){measureLabels();miniLast=0}
 dirty=true
}
function helpGuide(){
 resetMotion();exitLock();closePopups()
 const rows=walkState?[
  ['W A S D','行走，按住 Shift 加速'],['拖动或方向键','左右转身或抬头低头'],['鼠标滚轮','拉近或拉远视野'],['V','切换第一和第三人称'],['1 – 4 / E','选楼层 / 进入附近室内'],['0','回到当前落脚点'],['F',walkState?.shot?'从取景点开始步行':'返回鸟瞰地图'],['触屏','左侧摇杆移动，滑动画面转向']
 ]:[['左键拖动','旋转地图，调整俯仰'],['右键拖动','平移地图，也可按住 Shift 拖动'],['滚轮 / 双指','缩放，双指拖动可平移'],['点建筑或地名','查看地点、室内和取景点'],['F','到选中地点步行，默认从一号门出发'],['M / R','找地点 / 规划路线'],['0','回到全校视角']]
 $('dialogContent').innerHTML='<div class="title"><h2>'+(walkState?'步行':'地图')+'操作指南</h2>'+xBtn()+'</div>'+
  [...rows,['H / P','隐藏界面 / 保存干净的图片']].map(([h,b])=>'<div class="tipRow"><kbd>'+h+'</kbd><span>'+b+'</span></div>').join('')+
  '<div class="row">'+toolBtn('gallery','校园取景点','image','btn tint')+toolBtn('close','知道了','','btn blue')+'</div>'
 $('dialogBox').hidden=false;$('dialogContent').querySelector('.close').focus()
}
function takePicture(){
 const picked=uni.pickID.value,selected=uni.activeID.value
 uni.pickID.value=uni.activeID.value=-1
 if(trailMesh)trailMesh.visible=false
 const hi=min(2.32,(mobile?1730:2750)/max(W,D),renderer.capabilities.maxTextureSize/max(W,D))
 let big=hi>ratio+.074
 try{
  if(big)resizeGPU(hi)
  drawFrame()
  let c=canvas(stage.width,stage.height),g=c.getContext('2d')
  g.imageSmoothingEnabled=false
  for(let sheet of [sky,stage,$('weather')])g.drawImage(sheet,0,0,c.width,c.height)
  let tag=walkState?.shot?viewsJW[walkState.shot][0]:by[walkState?.here||focusId]?.short||'江湾全景'
  let name=tag+'_'+SS[season]+weather()+'_'+hhmm(minutes).replace(':','')+'.png'
  c.toBlob(b=>{
   const {width,height}=c
   c.width=0
   if(!b)return notice('保存失败，可按 H 后使用系统截图')
   const u=URL.createObjectURL(b),a=document.createElement('a')
   a.href=u;a.download='复旦江湾_'+name;document.body.append(a);a.click();a.remove()
   // Keep the download URL alive without retaining the full photo canvas.
   setTimeout(URL.revokeObjectURL.bind(URL,u),32000)
   notice('已保存 '+width+' × '+height+' 像素的照片')
  },'image/png')
 }catch{notice('保存失败，可按 H 后使用系统截图')}
 finally{
  if(big)resizeGPU()
  if(trailMesh)trailMesh.visible=!hiddenUI
  uni.pickID.value=picked;uni.activeID.value=selected;dirty=true
 }
}
function uiClick(e){
 if(!appReady)return
 if(e.target===$('dialogBox')){closePopups();return}
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.wx!=null){setWeather(+d.wx);saveHash();return}
 if(d.season!=null){setSeason(+d.season);saveHash();return}
 if(d.moment!=null){setMoment(+d.moment);saveHash();return}
 if(d.zone){selectZone(d.zone);return}
 if(d.day){secondsPerDay=+d.day;autoTime=true;synced=false;syncControls();return}
 if(d.way){routeDraft.choosing=d.way;userQuery='';showPanel('route',true);return}
 if(d.cat!=null){filterCategory=['全部','建筑','院系','生活','风景','运动','校门'][d.cat];listResults();return}
 if(d.poi){choosePOI(d.poi);return}
 if(d.shot){viewShot(d.shot,d.bld);return}
 if(d.room!=null){+d.room<0?enterWalk(d.bld):jumpRoom(+d.room,d.bld);return}
 action(d.act)
}
function action(act){
 let o=walkState
 switch(act){
  case 'home':selectZone();break
  case 'north':beginMapMove();jump({...view,angle:0},330);break
  case 'zoomIn':case 'zoomOut':zoomAt(act==='zoomIn'?.66:1.48,W*.5,D*.5,true,fly?.to);break
  case 'pan':panMode=!panMode;syncControls();break
  case 'time':case 'air':{
   const show=$('clockPopup').hidden
   closePopups();resetMotion();$('clockPopup').hidden=!show;syncControls();break
  }
  case 'closeClock':closeClock();break
  case 'cycle':autoTime=!autoTime;synced=false;syncControls();break
  case 'sync':synced=!synced;autoTime=false;if(synced)systemTime(true);climateChange();break
  case 'celestial':focusSky();break
  case 'cycleWx':if(o?.skyLook)o.skyLook.temporary=false;autoWx=!autoWx;wxAt=0;wxIndex=skyType;syncControls();break
  case 'tags':labelsOn=!labelsOn;syncControls();break
  case 'hide':toggleUI();break
  case 'snap':takePicture();break
  case 'help':helpGuide();break
  case 'close':closePopups();break
  case 'closePlace':closePlace();break
  case 'find':case 'gallery':case 'route':
   if(panelMode===act)closePopups()
   else{if(act==='route'&&journey)clearRoute();closePopups();showPanel(act)}
   break
  case 'toHere':routeDraft={from:focusId==='gate1'?'library':'gate1',to:focusId,choosing:'from'};showPanel('route');break
  case 'swap':[routeDraft.from,routeDraft.to]=[routeDraft.to,routeDraft.from];showPanel('route',true);break
  case 'useHere':routeDraft.from='here';routeDraft.choosing='to';showPanel('route',true);break
  case 'goRoute':{
   let {from,to}=routeDraft
   if(o&&from!=='here')leaveWalk(false)
   startJourney(from,to);break
  }
  case 'startRoute':if(journey)beginRoute();break
  case 'endRoute':clearRoute();break
  case 'routeMap':locatePerson();break
  case 'walk':journey?beginRoute():enterWalk();break
  case 'leave':leaveWalk();break
  case 'third':case 'first':changePerson(act==='third');break
  case 'faster':case 'slower':setPace(pace+(act==='faster'?1:-1));break
  case 'resetWalk':if(o)o.shot?viewShot(o.shot,o.id):spawnWalker(o.id,o.from,o.idx);break
  case 'lock':
   if(document.pointerLockElement)exitLock()
   else if(stage.requestPointerLock)stage.requestPointerLock()?.catch(()=>notice('可按住鼠标左键拖动视角'))
   else notice('拖动画面可转动视角')
   break
  case 'prevShot':case 'nextShot':changeShot(act==='prevShot'?-1:1);break
  case 'release':releaseShot();break
  case 'shots':showPanel('gallery');break
  case 'full':
   if(document.fullscreenElement)document.exitFullscreen()
   else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notice('当前浏览器未开启全屏'))
   else notice('可在浏览器菜单选择全屏')
 }
}
function keyPress(e){
 if(!appReady||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return
 let k=e.code,o=walkState
 if(k==='Escape'){
  if(document.pointerLockElement)return
  if(hiddenUI)toggleUI()
  else if(panelMode||!$('clockPopup').hidden||!$('dialogBox').hidden)closePopups()
  else if(o?.skyLook)closeSkyLook(true)
  else if(infoOpen)closePlace()
  else if(o)leaveWalk()
  else if(journey)clearRoute()
  return
 }
 if(e.target.tagName==='INPUT'&&e.target.type!=='range'||!$('dialogBox').hidden)return
 if(e.target.type==='range'&&k.startsWith('Arrow'))return
 if(k==='KeyM'||k==='KeyR'){e.preventDefault();if(!e.repeat)action(k==='KeyM'?'find':'route');return}
 if(panelMode)return
 if(k.startsWith('Arrow')||/^(Key[WASD]|ShiftLeft|ShiftRight)$/.test(k)){
  buttonsDown.add(k);if(k.startsWith('Arrow'))e.preventDefault();return
 }
 if(e.repeat)return
 if(k==='KeyH')toggleUI()
 if(k==='KeyP')takePicture()
 if(k==='KeyF')action(o?.skyLook?'celestial':o?.shot?'release':o?'leave':'walk')
 if(k==='KeyV'&&o)changePerson(!o.third)
 if(k==='KeyL')action(o?'lock':'tags')
 if(k==='Digit0')action(o?'resetWalk':'home')
 if(k==='Equal'||k==='NumpadAdd')action(o?'faster':'zoomIn')
 if(k==='Minus'||k==='NumpadSubtract')action(o?'slower':'zoomOut')
 if(k==='KeyE'){
  const id=o?o.here:focusId
  if(rooms[id]){if(o?.idx>=0)enterWalk(id);else jumpRoom(0,id)}
  else notice('选中开放室内的地点后可直接进入')
 }
 if(/^Digit[1-9]$/.test(k)){
  let id=o?.roomGroup||focusId,i=+k.at(-1)-1
  if(rooms[id]){let f=roomForFloor[id]?.[i]??i;if(rooms[id][f])jumpRoom(f,id)}
  else if(!o&&quickPlaces[i])focusAt(quickPlaces[i])
 }
}
function keyMap(dt){
 if(walkState||!buttonsDown.size||panelMode)return
 const key=k=>+buttonsDown.has(k)
 const dx=key('KeyA')-key('KeyD'),dy=key('KeyW')-key('KeyS'),r=key('ArrowRight')-key('ArrowLeft'),u=key('ArrowUp')-key('ArrowDown')
 if(!dx&&!dy&&!r&&!u)return
 beginMapMove();panPose(view,dx*dt*D*.71,dy*dt*D*.71)
 view.angle=normAngle(view.angle+r*dt*1.36);view.elev+=u*dt;limitPose(view)
}

