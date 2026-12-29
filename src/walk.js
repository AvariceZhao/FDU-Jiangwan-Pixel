// The same metre-scale ground and clearance tests apply to stairs, bridges and first-person visits.
const gait=[.5,.75,1,1.5,2,3,4],buttonsDown=new Set()
let pace=2,lookDrag=null,walkReturn=null,stickPointer=null,stickX=0,stickY=0,thirdLast=false,miniTexture=null,miniLast=0,camFree=true
const roomForFloor={library:[0,3],teachA:[0,1,2],zhihua:[0,1,2],cross2:[0,1,3,4],gym:[0,1,2],northDine:[0,1,2]}
function resetMotion(){
 buttonsDown.clear();lookDrag=null;drag=null;pointers.clear();stickX=stickY=0;stickPointer=null
 $('thumb').style.transform='';stage.classList.remove('drag')
 if(walkState)walkState.power=0
}
function setPace(n){
 pace=clamp(round(+n),0,6);$('speed').value=pace;$('speedText').textContent=gait[pace]+'×'
 $('pace').querySelector('button').disabled=pace===0
 $('pace').lastElementChild.disabled=pace===6
}
function newLook(o,dx,dy){
 if(!o||!isFinite(dx)||!isFinite(dy))return
 if(o.skyLook){
  o.skyLook.az=normAngle(o.skyLook.az+dx)
  o.skyLook.el=clamp(o.pitch+dy,-1.4,1.51)-skyAltitude()
  dirty=true;return
 }
 // Some overhead stations look farther down than a walking camera.
 // Allow a turn in place and a return to the original framing.
 const low=o.shot?min(-1.43,o.station?.pitch??0):-1.43
 o.yaw=normAngle(o.yaw+dx);o.pitch=clamp(o.pitch+dy,low,1.518)
 dirty=true
}
function startLook(e){
 if(!walkState||lookDrag||document.pointerLockElement)return
 if(panelMode||!$('clockPopup').hidden){closePopups();return}
 lookDrag={x:e.clientX,y:e.clientY,id:e.pointerId}
 stage.setPointerCapture(e.pointerId);stage.classList.add('drag')
}
function moveLook(e){
 if(!lookDrag||document.pointerLockElement||e.pointerId!==lookDrag.id)return
 let dx=e.clientX-lookDrag.x,dy=e.clientY-lookDrag.y
 lookDrag.x=e.clientX;lookDrag.y=e.clientY
 let k=e.pointerType==='touch'?-.0052:.004
 newLook(walkState,dx*k,-dy*k)
}
function stopLook(e){
 if(!lookDrag||e.pointerId!==lookDrag.id)return
 lookDrag=null;stage.classList.remove('drag')
}
function exitLock(){if(document.pointerLockElement)document.exitPointerLock()}
function walkControls(){
 const stick=$('stick')
 function adjust(e){
  if(stickPointer!==e.pointerId)return
  let rect=stick.getBoundingClientRect(),r=rect.width*.5,d=rect.height*.5
  let x=e.clientX-rect.left-r,y=e.clientY-rect.top-d
  let s=1/max(r*.63,hypot(x,y))
  stickX=x*s;stickY=y*s
  $('thumb').style.transform='translate('+round(stickX*r*.55)+'px,'+round(stickY*d*.55)+'px)'
 }
 stick.onpointerdown=e=>{if(stickPointer!=null)return;stickPointer=e.pointerId;stick.setPointerCapture(stickPointer);adjust(e)}
 stick.onpointermove=adjust
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
  if(e.pointerId!==stickPointer)return
  stickX=stickY=0;stickPointer=null;$('thumb').style.transform=''
 }
 $('speed').oninput=e=>setPace(e.target.value);setPace(pace)
 document.addEventListener('pointerlockchange',()=>{
  $('aim').hidden=!document.pointerLockElement;resetMotion()
 })
 document.addEventListener('pointerlockerror',()=>notice('可按住鼠标左键拖动视角'))
 document.addEventListener('mousemove',e=>{if(document.pointerLockElement===stage)newLook(walkState,e.movementX*.0026,-e.movementY*.0026)})
 window.addEventListener('blur',resetMotion)
}
function enterWalk(id=focusId||'gate1',third=thirdLast,loc=null,idx=-1,keepRoute=false){
 if(!by[id])return
 if(!keepRoute)clearRoute()
 spawnWalker(id,loc,idx,third)
}
function spawnWalker(id,pos=null,idx=-1,third=walkState?.third??thirdLast){
 const p=by[id];if(!p)return
 if(walkState?.skyLook)closeSkyLook()
 if(walkState?.shot)releaseShot()
 resetMotion();closePopups(false);setHover('')
 const wasOnFoot=!!walkState
 if(!wasOnFoot){
  // The place card or zone is already active while the camera flies there.
  // Return to its destination even if the visitor starts walking immediately.
  const v=fly&&(infoOpen||zone)?{...fly.to,angle:normAngle(fly.to.angle)}:{...view}
  walkReturn={v,id:focusId,zone,info:infoOpen,w:W,h:D}
 }
 fly=null
 $('placeCard').hidden=true;$('routeBadge').hidden=true;infoOpen=false;focusId=''
 uni.activeID.value=-1;uni.pickID.value=-1
 const [x,z,y,yaw,pitch]=pos||[...p.start,p.heading,p.pitch]
 walkState={x,z,y,alt:y,yaw,pitch,camTilt:pitch,facing:yaw,power:0,beat:0,id,idx,third,boom:4.3,from:[x,z,y,yaw,pitch],follow:null,roomGroup:id,
  nextPlace:0,stay:id,here:id,moved:0}
 thirdLast=third
 if(!wasOnFoot){document.body.classList.add('walk');resizeGPU();makeWalker()}
 if(journey){showTrail();walkState.follow=0}
 floorStrip(id);refreshHere(true);placeEyes(0,true);miniLast=0;syncControls();saveHash();dirty=true
}
function leaveWalk(restore=true){
 if(!walkState)return
 if(walkState.skyLook)closeSkyLook()
 exitLock();resetMotion();clearRoute();releaseShot()
 let {x,z,id}=walkState
 if(current.student)current.student.model.visible=current.student.shadow.visible=false
 walkState=null
 document.body.classList.remove('walk')
 closePopups(false);resizeGPU()
 if(restore&&walkReturn){
  view=walkReturn.v;zone=walkReturn.zone;focusId=walkReturn.id;infoOpen=walkReturn.info
  if(infoOpen&&focusId){uni.activeID.value=by[focusId].num;showPlace()}
 }else{
  view={x,z,y:0,span:179*max(1,D/W),elev:.883,angle:.206}
  zone='';focusId='';infoOpen=false
 }
 measureLabels()
 if(restore&&walkReturn&&(W!==walkReturn.w||D!==walkReturn.h)){
  if(infoOpen&&focusId)view=focusPose(focusId)
  else if(zone)view=zonePose(zone)
 }
 walkReturn=null;syncControls();dirty=true;saveHash()
}
function changePerson(v){
 if(!walkState)return
 if(walkState.skyLook)closeSkyLook()
 if(walkState.shot)releaseShot()
 thirdLast=walkState.third=v
 placeEyes(0,true);syncControls();saveHash();dirty=true
}
function locatePerson(){
 const o=walkState
 if(!o)return
 const {x,z}=o
 leaveWalk(false)
 view=limitPose({x,z,y:0,span:215*max(1,D/W),elev:1.239,angle:0})
 dirty=true
}
function tryStep(o,u,v){
 let level=landAt(u,v,o.y)
 if(level==null)return false
 o.y=level;o.x=u;o.z=v;return true
}
function walkDistance(o,dx,dz){
 const n=max(1,ceil(hypot(dx,dz)/.119)),ax=dx/n,az=dz/n
 for(let i=0;i<n;i++){
  if(tryStep(o,o.x+ax,o.z+az))continue
  // Slide along oblique walls without popping through handrails at high speed.
  let lo=.42,valid=null
  let cells=current.walkCells.get(walkKey(o.x,o.z))
  if(cells)for(let ob of cells){
   if(ob.top<o.y+.35||ob.base>=o.y+1.89||!inTile(ob,o.x+ax,o.z+az,.247))continue
   for(let [cx,cz] of [[ob.c,-ob.s],[ob.s,ob.c]]){
    const w=cx*ax+cz*az
    if(abs(w)<=lo*hypot(ax,az))continue
    const u=o.x+w*cx,v=o.z+w*cz,level=landAt(u,v,o.y)
    if(level!=null){valid=[u,v,level];lo=abs(w)/hypot(ax,az)}
   }
   if(valid)break
  }
  if(valid)[o.x,o.z,o.y]=valid
  else if(abs(ax)>abs(az))tryStep(o,o.x+ax,o.z)||tryStep(o,o.x,o.z+az)
  else tryStep(o,o.x,o.z+az)||tryStep(o,o.x+ax,o.z)
 }
}
function stepWalk(dt){
 const o=walkState
 if(!o||panelMode||!$('dialogBox').hidden)return
 let hit=k=>+buttonsDown.has(k)
 let turn=hit('ArrowRight')-hit('ArrowLeft'),pitch=hit('ArrowUp')-hit('ArrowDown')
 if(turn||pitch)newLook(o,turn*dt*1.83,pitch*dt*1.32)
 let f=hit('KeyW')-hit('KeyS')-stickY,r=hit('KeyD')-hit('KeyA')+stickX
 let x=o.x,z=o.z
 if(f||r){
  if(o.skyLook)closeSkyLook()
  if(o.shot)releaseShot()
  const k=dt*gait[pace]*(hit('ShiftLeft')||hit('ShiftRight')?6.85:3.62)/max(1,hypot(f,r))
  walkDistance(o,k*(sin(o.yaw)*f+cos(o.yaw)*r),k*(sin(o.yaw)*r-cos(o.yaw)*f))
 }
 let d=hypot(o.x-x,o.z-z),moving=d>.00001
 o.moved+=d
 if(moving)o.beat+=min(d*3.17,18*dt)
 if(moving||o.power>0||abs(o.y-o.alt)>.001){
  o.power=clamp(o.power+(moving?7:-5)*dt,0,1)
  o.alt=lerp(o.alt,o.y,1-Math.exp(-dt*17));dirty=true
 }
 if(o.third){
  let desired=moving?atan2(o.x-x,z-o.z):o.yaw
  let e=normAngle(desired-o.facing)
  if(abs(e)>.001){o.facing=normAngle(o.facing+e*(1-Math.exp(-dt*12)));dirty=true}
 }
 // The render loop consumes dirty in this same frame. Keep following
 // the camera after a key release or a zero-delta foreground frame.
 if(o.boomReturning)dirty=true
 if(dirty||moving){placeEyes(dt,false,o.x-x,o.z-z);refreshHere()}
}
function placeEyes(dt,force=false,dx=0,dz=0){
 const o=walkState
 o.boomReturning=false
 if(o.skyLook){setSkyCamera(o);return}
 if(o.shot){showStation(o);return}
 const fov=o.fov??62
 if(walkCam.fov!==fov||walkCam.far>800){walkCam.fov=fov;walkCam.near=.074;walkCam.far=720;walkCam.updateProjectionMatrix()}
 let position=walkCam.position,sy=sin(o.yaw),cy=cos(o.yaw),y=o.alt+1.621
 let target=o.pitch
 if(o.third){
  // Push in towards the head when the orbit meets a wall, a stair or a low ceiling.
  const a=clamp(.284-o.pitch*.78,-.71,1.21)
  let b=4.08,c=cos(a),s=sin(a)
  const blocked=k=>{
   const u=o.x-sy*k*c,v=o.z+cy*k*c,h=y+s*k
   return h<jwGroundHeight(u,v)+.235||cameraBlock(u,v,h,.188)
  }
  for(let k=.07;k<=4.13;k+=.096)if(blocked(k)){
   // Reduce the 9.6 cm probe steps near a wall without reducing clearance.
   let lo=k-.096,hi=k
   if(k>.16)for(let i=0;i<3;i++){
    const mid=(lo+hi)*.5
    if(blocked(mid))hi=mid
    else lo=mid
   }
   b=max(0,hi-.16);break
  }
  // A nearby edge may cut across the line of sight in one frame.
  // A coarse preview can shorten but never extend the safe distance.
  const turn=normAngle(o.yaw-(o.orbitYaw??o.yaw)),rise=a-(o.orbitAngle??a)
  o.orbitYaw=o.yaw;o.orbitAngle=a
  let preview=false
  if(!force&&dt>0&&b>1&&abs(dx)+abs(dz)+abs(turn)+abs(rise)>.00001&&abs(turn)+abs(rise)<dt*5){
   const horizon=min(.22/dt,.82/hypot(dx,dz),.36/hypot(turn,rise))
   // A narrow column may already be behind the farther probe.
   for(let look=1;look>=0&&!preview;look--){
    const ahead=look?horizon*.5:horizon
    const u=o.x+dx*ahead,v=o.z+dz*ahead,q=o.yaw+turn*ahead,r=a+rise*ahead
    const sx=sin(q)*cos(r),sz=cos(q)*cos(r),sh=sin(r)
    if((dx||dz)&&landAt(u,v,o.y)==null)continue
    for(let k=.07;k<b-.18;k+=k<1?.096:.192){
     if(cameraBlock(u-sx*k,v+sz*k,y+sh*k,.219)){
      // For distant predictions, leave a little room around the
      // hide threshold. A short tap need not hide the whole avatar.
      const slack=look?-.04:max(-.04,.337-.43*abs(k-1.88))
      b=min(b,max(o.boom-dt*19,k+slack));preview=true;break
     }
    }
   }
  }
  o.boom=force?b:min(b,o.boom+dt*6.2)
  // The endpoint can graze a corner between two samples.
  if(o.boom>0&&blocked(o.boom)){
   do o.boom=max(0,o.boom-.024);while(o.boom>0&&blocked(o.boom))
   b=o.boom
  }
  // Stay on the collision-tested ray even when the body is hidden.
  // Blend only the pitch; the camera can never lag through a wall.
  o.boomReturning=preview||o.boom<b
  const l=o.boom,tilt=clamp(-a-.069,-1.37,1.2)
  const blend=ease(min(1,l/2.08))
  // A corner can collapse the safe distance in one frame. The lens can
  // turn back toward eye level independently of this safety constraint.
  o.orbitBlend=force?blend:max(blend,(o.orbitBlend??blend)-dt*4)
  if(o.orbitBlend>blend)o.boomReturning=true
  target=o.orbitBlend===1?tilt:lerp(o.pitch,tilt,o.orbitBlend)
  position.set(o.x-sy*l*c,y+s*l,o.z+cy*l*c)
 }else{
  o.boom=0
  let bob=reduce?0:o.power*.021
  position.set(o.x+cy*sin(o.beat)*bob,y+sin(o.beat*2)*bob,o.z+sy*sin(o.beat)*bob)
 }
 o.camTilt=target
 walkCam.lookAt(position.x+sy*cos(target),position.y+sin(target),position.z-cy*cos(target))
 walkCam.updateMatrixWorld()
 animateStudent(o,force)
}
function refreshHere(force=false){
 let o=walkState
 if(!force&&performance.now()<o.nextPlace)return
 o.nextPlace=performance.now()+240
 let [p,d]=nearestPlace(o.x,o.z)
 if(o.moved<8)p=by[o.id]
 let id=p.id
 if(o.moved>=8&&d>73)id=''
 if(id!==o.roomGroup){o.roomGroup=id;floorStrip(id)}
 let label=id?p.short:'江湾校区'
 if(rooms[id]){
  const indoor=jwInterior(o.x,o.z,o.y+1.59)
  let best=-1,range=indoor?24:2.1
  if(o.moved<3&&o.idx>=0&&rooms[id][o.idx])best=o.idx
  else for(let j=0;j<rooms[id].length;j++){
   const entry=rooms[id][j]
   if(!indoor&&jwInterior(entry[1],entry[2],entry[3]+1.59))continue
   const gap=hypot(o.x-entry[1],o.z-entry[2])
   if(abs(o.y-entry[3])<.36&&gap<range){best=j;range=gap}
  }
  if(best>=0)label+=' · '+rooms[id][best][0]
  markRoom(best)
 }
 const where=$('walkWhere').querySelector('span')
 if(where.textContent!==label)where.textContent=label
 o.here=id||o.id
}

function createMini(){
 const c=miniTexture=canvas(2304),g=c.getContext('2d')
 const k=c.width/current.texSize
 g.drawImage(ground,0,0,c.width,c.height)
 g.setTransform(k,0,0,k,c.width/2-current.cx*k,c.width/2-current.cz*k)
 function line(points,color,w=0){
  g.beginPath();for(let [x,z] of points)g.lineTo(x,z)
  if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke()}
  else{g.fillStyle=color;g.fill()}
 }
 for(let r of current.jwBanks)line(r,'#6cbac5')
 line(jwSurvey.isle,'#97b561')
 for(let r of roads)if(r.deck)line(r.ps,'#f1debd',r.w*.89)
 for(let p of spots){
  if(!p.boxes)continue
  for(let [x,z,y,w,d,h,cs,sn] of p.boxes){
   if(y>11||w*d<1.2||y+h<2.3||h<.11||w>90||d>60)continue
   g.save();g.translate(x,z);g.rotate(-atan2(sn,cs))
   g.fillStyle='#efd2ac';g.fillRect(-w,-d,w*2,d*2)
   g.restore()
  }
 }
}
function miniMap(t,force=false){
 let o=walkState
 if(!o||hiddenUI||!force&&t-miniLast<68)return
 miniLast=t
 if(!miniTexture)createMini()
 const inside=rooms[o.roomGroup]&&(o.idx>=0&&o.moved<10||o.y>.54&&o.y<16.9&&hypot(o.x-by[o.roomGroup].x,o.z-by[o.roomGroup].z)<45)
 // Panning the camera or changing route invalidates the minimap. Weather,
 // waving foliage and idle animation do not change any of its pixels.
 const k=inside?9.5:1.956,prev=o.mini
 if(!force&&prev&&prev.x===o.x&&prev.z===o.z&&prev.y===o.y&&prev.yaw===o.yaw&&prev.k===k&&prev.route===journey)return
 o.mini={x:o.x,z:o.z,y:o.y,yaw:o.yaw,k,route:journey}
 const g=$('miniCanvas').getContext('2d')
 g.fillStyle='#aac6ce';g.fillRect(0,0,304,304)
 g.save()
 g.translate(152,152);g.scale(k,k);g.translate(-o.x,-o.z)
 g.drawImage(miniTexture,current.cx-current.texSize/2,current.cz-current.texSize/2,current.texSize,current.texSize)
 if(inside){
  g.fillStyle='#fffaeab8';g.fillRect(o.x-18,o.z-18,36,36)
  // Static obstacles and their painter order only depend on the ten-metre
  // cell and walking height. Only cull boxes outside the entire mini canvas.
  const key=walkKey(o.x,o.z)
  let cache=current.miniPlan
  if(!cache||cache.key!==key||cache.y!==o.y){
   cache=current.miniPlan={key,y:o.y,items:[]}
   const seen=new Set()
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const list=current.walkCells.get(walkKey(o.x+10*i,o.z+10*j))
    if(list)for(let b of list)if(!seen.has(b)&&b.base<o.y+1.58&&b.top>o.y+.42&&b.w+b.d>.34){
     seen.add(b)
     cache.items.push({b,angle:-atan2(b.s,b.c),dx:152/k+.25+abs(b.c)*b.w+abs(b.s)*b.d,dz:152/k+.25+abs(b.c)*b.d+abs(b.s)*b.w})
    }
   }
  }
  for(let {b,angle,dx,dz} of cache.items){
   if(abs(b.x-o.x)>dx||abs(b.z-o.z)>dz)continue
   g.save();g.translate(b.x,b.z);g.rotate(angle)
   g.fillStyle=b.top>o.y+1.76?'#94765b':'#c7b092';g.fillRect(-b.w,-b.d,2*b.w,2*b.d)
   g.restore()
  }
 }
 if(journey){
  g.lineJoin='round';g.beginPath()
  for(let [x,z] of journey.points)g.lineTo(x,z)
  g.lineWidth=9/k;g.strokeStyle='#fffde7';g.stroke()
  g.lineWidth=5/k;g.strokeStyle='#008ace';g.stroke()
 }
 g.restore()
 g.save();g.translate(152,152)
 g.rotate(o.yaw)
 g.beginPath();g.moveTo(0,0);g.arc(0,0,97,-H-.61,-H+.61);g.lineTo(0,0)
 let grad=g.createRadialGradient(0,0,12,0,0,97);grad.addColorStop(0,'#2870d1ae');grad.addColorStop(1,'#498fff30')
 g.fillStyle=grad;g.fill()
 g.beginPath();g.moveTo(0,-21);g.lineTo(14,16);g.lineTo(0,10);g.lineTo(-14,16);g.closePath()
 g.lineWidth=5;g.lineJoin='round';g.strokeStyle='white';g.stroke();g.fillStyle='#195aa1';g.fill();g.restore()
 g.fillStyle='#163855';g.beginPath();g.arc(152,24,18,0,TAU);g.fill()
 g.fillStyle='white';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('N',152,32)
 if(journey)updateWayfinder()
}
function updateWayfinder(){
 if(!walkState||!journey)return
 const o=walkState,j=journey,ps=j.points,p=$('pathPrompt')
 let best=Infinity,leg=0,progress=0
 for(let i=1;i<ps.length;i++){
  let [x,z]=ps[i-1],[u,v]=ps[i],dx=u-x,dz=v-z,d2=dx*dx+dz*dz
  let f=clamp(((o.x-x)*dx+(o.z-z)*dz)/(d2||1),0,1)
  let d=hypot(o.x-x-f*dx,o.z-z-f*dz)
  if(d<best){leg=i;progress=f;best=d}
 }
 let [x,z]=ps[leg],d=hypot(o.x-x,o.z-z)
 j.remain=d
 for(let i=leg+1;i<ps.length;i++)j.remain+=hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1])
 if(d<2.36&&leg+1<ps.length)[x,z]=ps[leg+1]
 if(best>7){
  x=lerp(ps[leg-1][0],ps[leg][0],progress);z=lerp(ps[leg-1][1],ps[leg][1],progress)
 }
 if(j.remain<2.6){let dest=by[j.to].short;clearRoute();notice('已到达 '+dest);return}
 if(p.hidden){
  p.innerHTML='<span class="arrow">'+ico('direction',21)+'</span><div><strong></strong><small></small></div><button data-act="endRoute" aria-label="结束路线">'+ico('x',17)+'</button>'
  p.hidden=false
 }
 p.firstElementChild.style.transform='rotate('+(atan2(x-o.x,o.z-z)-o.yaw-PI/4)+'rad)'
 const title=by[j.to].short+' · '+distanceStr(j.remain)
 const hint=best>7?'向箭头方向走回步道':leg===ps.length-1?'目的地就在前方':'沿地面箭头步行'
 const name=p.querySelector('strong'),detail=p.querySelector('small')
 if(name.textContent!==title)name.textContent=title
 if(detail.textContent!==hint)detail.textContent=hint
}

