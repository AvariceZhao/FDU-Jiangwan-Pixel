const zones=[
 {id:'all',name:'全校',angle:.537,elev:.808},
 {id:'central',name:'教学区',x:851,z:656,y:6,span:272,angle:-.49,elev:.629},
 {id:'north',name:'科研区',x:1104,z:402,y:8,span:392,angle:.17,elev:.724},
 {id:'living',name:'生活区',x:384,z:861,y:6,span:267,angle:.36,elev:.648},
 {id:'lakes',name:'湖畔',x:928,z:736,y:1,span:336,angle:-.493,elev:.548}
]
let labelsOn=true,panMode=false,hiddenUI=false,hover='',pointers=new Map(),drag=null,hotName='',mouse=null,lastTap=null,pressedAt=-Infinity,movedAt=-Infinity,changedAt=0
const normAngle=t=>atan2(sin(t),cos(t))
const overlap=(a,b,g=4)=>a[0]<b[2]+g&&a[2]+g>b[0]&&a[1]<b[3]+g&&a[3]+g>b[1]
function anchors(v,pts,box,margin=1.04){
 let l=Infinity,t=l,r=-l,b=r
 for(let [x,z,y=0] of pts){
  let u=x*cos(v.angle)-z*sin(v.angle),d=(x*sin(v.angle)+z*cos(v.angle))*sin(v.elev)-y*cos(v.elev)
  l=min(l,u);t=min(t,d);r=max(r,u);b=max(b,d)
 }
 let [left,top,right,bot]=box
 let u=(l+r)*.5,d=(t+b)*.5/sin(v.elev)
 let span=max(23,(r-l)*D/max(100,right-left),(b-t)*D/max(95,bot-top))*margin
 let o={...v,span,x:u*cos(v.angle)+d*sin(v.angle),z:-u*sin(v.angle)+d*cos(v.angle),y:0}
 return panPose(o,(right+left-W)*.5,(bot+top-D)*.5)
}
function homePose(north=false){
 const portrait=W<D*.89,compact=W<810,landscapePhone=D<550
 const angle=north?0:portrait?-.379:W/D>=1.72?.643:.507
 let frame=[compact?14:47,landscapePhone?46:portrait?159:D<735?82:105,W-(compact?15:78),D-(landscapePhone?55:portrait?142:106)]
 let pts=current.border.flatMap(([x,z])=>[[x,z,-12.6],[x,z,9]])
 const result=anchors({angle,elev:portrait?.945:landscapePhone?.62:.789},pts,frame,1.022)
 // The road running out to the west leaves room for the title above the dormitories.
 if(!north&&!portrait&&W>1220&&D>580){result.span*=.987;panPose(result,-4,1)}
 return result
}
function limitPose(p){
 p.elev=clamp(p.elev,.136,1.563)
 p.x=clamp(p.x,58,1620);p.z=clamp(p.z,-85,1435)
 p.span=clamp(p.span,2.54,max(1590,1560*D/W)*1.46);return p
}
function zonePose(id){
 const p=zones.find(k=>k.id===id)||zones[0]
 if(p.id==='all')return homePose()
 let v={x:p.x,z:p.z,y:p.y,span:p.span*max(1,1.33*D/W),angle:p.angle,elev:p.elev}
 if(W<780)panPose(v,0,15)
 return v
}
function focusPose(id,detail=false){
 const p=jwSight(id)
 // Read the card once on entry or resize. It moves to the bottom on
 // narrow portraits and back to the left when the phone rotates.
 const card=infoOpen?$('placeCard').getBoundingClientRect():null
 let x=W*.5,y=D*.5,w=W,h=D
 if(card?.width){
  const side=card.right<W-184&&(card.top<212||card.top<D*.365)
  if(side){
   w=W-card.right
   x=card.right+(w-min(52,w*.19))*.5
   y+=D<535?8:4
  }else{
   const top=$('zones').getBoundingClientRect().bottom
   h=max(96,card.top-top)
   x-=min(10,W*.025)
   y=top+h*.555
  }
 }
 const span=p.size*(detail?.66:1)*max(1,1.382*D/w,.864*D/h)
 const v={x:p.x,z:p.z,y:id==='cats'?.526:p.h*.381,span,angle:p.angle,elev:p.elev}
 if(card?.width){
  // Leave room for the selected pin between the roof and the top controls.
  const roof=(max(p.h,p.peak*.96)+.5-v.y)*cos(v.elev)
  const top=$('zones').getBoundingClientRect()
  const head=(x-p.lw*.5<top.right?top.bottom:8)+p.lh+(W<760?24:30)
  const room=min(52,h*.105)
  v.span=max(span,roof*D/max(48,y+room-head))
  y+=clamp(head+roof*D/v.span-y,0,room)
 }
 return limitPose(panPose(v,x-W*.5,y-D*.5))
}
function jump(goal,duration=610){
 if(walkState)return
 let next=limitPose({...goal}),s=normAngle(next.angle-view.angle)
 next.angle=view.angle+s
 if(duration===0||reduce){view=next;fly=null;dirty=true;return}
 let dist=hypot(next.x-view.x,next.z-view.z)
 fly={from:{...view},to:next,started:performance.now(),duration:duration*clamp(.79+dist/940,.82,1.56),arch:max(0,dist*1.116-max(view.span,next.span)*.73)}
 dirty=true
}
function glide(t){
 if(!fly)return
 let {from,to,started,duration,arch}=fly,u=clamp((t-started)/duration,0,1),k=ease(u)
 for(let f of ['x','z','y','angle','elev'])view[f]=lerp(from[f],to[f],k)
 view.span=Math.exp(lerp(Math.log(from.span),Math.log(to.span),k))+arch*(sin(k*PI)**1.52)
 if(u===1){view=to;view.angle=normAngle(view.angle);fly=null}
 dirty=true
}
function beginMapMove(){
 fly=null;dirty=true;changedAt=performance.now()
 if(zone){zone='';toggleItem('zone',zone)}
}
// Keep zoom and its anchor in the same pose. Pointer gestures use
// the visible map; buttons can continue towards a pending destination.
function zoomAt(f,x=W/2,y=D/2,animate=false,o=view){
 const v=limitPose({...o,span:o.span*f})
 beginMapMove()
 const u=groundPoint(x,y,o),w=groundPoint(x,y,v)
 v.x+=u[0]-w[0];v.z+=u[1]-w[1]
 if(animate)jump(v,265);else view=limitPose(v)
}
function selectZone(id='all',animate=true){
 if(walkState)leaveWalk(false)
 closePopups(false);clearRoute();focusId='';zone=id;infoOpen=false;$('placeCard').hidden=true
 uni.activeID.value=-1;setHover('');syncControls()
 jump(zonePose(id),animate?705:0);saveHash()
}
function focusAt(id,animate=true){
 if(!by[id])return
 if(walkState){spawnWalker(id);closePopups();return}
 closePopups(false);clearRoute();focusId=id;zone='';infoOpen=true
 uni.activeID.value=by[id].num
 setHover('');showPlace();syncControls()
 jump(focusPose(id),animate?835:0);saveHash()
}
function makeLabels(){
 let holder=$('labels')
 for(let p of spots){
  const el=document.createElement('button');el.dataset.poi=p.id;el.dataset.category=p.cat
  el.textContent=p.short;el.title=p.name;holder.append(el)
  p.el=el
 }
 measureLabels()
}
function measureLabels(){
 for(let p of spots){if(!p.el)continue;p.el.hidden=false}
 for(let p of spots){if(!p.el)continue;p.lw=p.el.offsetWidth||72;p.lh=p.el.offsetHeight||28}
}
// The camera changes every frame, but each place has a fixed rank.
// Reorder the labels only when a selection or route changes their priority.
let labelOrder
function orderedLabels(route){
 const from=route?journey.from:null,to=route?journey.to:null,last=labelOrder
 if(last&&last.spots===spots&&last.focusId===focusId&&last.hover===hover&&last.from===from&&last.to===to)return last.items
 const items=spots.map(p=>{
  const score=(p.id===focusId?100:0)+(p.id===from||p.id===to?85:0)+(p.id===hover?60:0)+p.rank
  return {p,score}
 })
 items.sort((a,b)=>b.score-a.score)
 labelOrder={spots,focusId,hover,from,to,items}
 return items
}
function layoutLabels(){
 if(walkState||!spots)return
 document.body.classList.toggle('insetMap',view.span<750||!zone||zone!=='all')
 let skip=!labelsOn||hiddenUI
 $('labels').hidden=skip
 if(skip)return
 const phone=W<760,wide=view.span>615,close=view.span<180,route=journey?.active
 let lim=phone?(wide?9:6):wide?18:close?7:13,buf=[]
 const avoid=box=>{const e=$(box);if(!e||e.hidden||!e.offsetWidth)return
  let {left,top,right,bottom}=e.getBoundingClientRect()
  buf.push([left-5,top-5,right+5,bottom+5])}
 for(let b of ['brand','zones','air','airToggle','navTools','dock','helpRow','saveRow','placeCard','routeBadge','panel','clockPopup'])avoid(b)
 let active=new Set()
 for(const {p,score} of orderedLabels(route)){
  if(active.size>=lim)break
  const strong=score>50
  if(!strong&&(route||wide&&p.rank<5||view.span<.481*p.size))continue
  let [x,y]=sxy(p.x,p.z,max(p.h,p.peak*.96)+.5)
  if(!isFinite(x)||x<18||x>W-18||y<19||y>D-13)continue
  const w=p.lw,h=p.lh
  if(w/2>x-6||x+w/2>W-5)continue
  // Keep the food-court sign clear below its marker.
  const stems=focusId==='shops'&&p.id===focusId?[phone?62:80,46,29,13]:[phone?13:17,phone?29:36,phone?46:58,phone?62:80]
  for(let l of stems){
   let b=[x-w/2,y-h-l,x+w/2,y-l]
   if(b[1]<8||buf.some(k=>overlap(b,k,phone?3:5)||x+3>k[0]&&x-3<k[2]&&b[3]<k[3]&&y>k[1]))continue
   active.add(p)
   const el=p.el
   el.style.transform='translate('+round(b[0])+'px,'+round(b[1])+'px)'
   if(p.stem!==l){el.style.setProperty('--l',l+'px');p.stem=l}
   if(p.pinHot!==strong){el.classList.toggle('hot',strong);p.pinHot=strong}
   buf.push(b,[x-4,b[3],x+4,y+4]);break
  }
 }
 for(let p of spots){
  const hide=!active.has(p)
  if(p.el.hidden!==hide)p.el.hidden=hide
 }
}
function scaleBar(){
 $('needle').style.transform='rotate('+view.angle*180/PI+'deg)'
 const n=56*view.span/D,b=Math.pow(10,floor(Math.log10(n))),unit=b*([1,2,5,10].find(k=>k*b>=n)||10)
 const bar=$('scale'),label=bar.firstElementChild,text=unit>=1000?unit/1000+' 千米':+unit.toFixed(1)+' 米'
 bar.style.width=(unit*D/view.span)+'px'
 if(label.textContent!==text)label.textContent=text
}

function pickAt(sx,sy){
 let {angle:a,elev:e,x,z,y,span}=view,c=cos(a),s=sin(a)
 let u=(sx-W*.5)*span/D,v=(sy-D*.5)*span/(D*sin(e))
 let ox=x+c*u+s*v,oz=z-s*u+c*v,dx=s*cos(e)/sin(e),dz=c*cos(e)/sin(e)
 let top=-Infinity,name=''
 function test(id,o){
  let [x,z,b,w,d,h,c,s]=o
  let xx=(ox-x)*c-(oz-z)*s,zz=(ox-x)*s+(oz-z)*c,vx=dx*c-dz*s||1e-9,vz=dx*s+dz*c||1e-9
  let h1=(w-xx)/vx,h2=(-w-xx)/vx,k1=(d-zz)/vz,k2=(-d-zz)/vz
  let lo=max(min(h1,h2),min(k1,k2),b-y),hi=min(max(h1,h2),max(k1,k2),b+h-y)
  if(hi>=lo&&hi>top){top=hi;name=id}
 }
 for(let p of spots){
  if(!p.boxes)continue
  if(!p.lims){
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity,upper=0
   for(let [x,z,b,w,d,h,c,s] of p.boxes){let a=abs(c)*w+abs(s)*d,r=abs(s)*w+abs(c)*d;x0=min(x0,x-a);x1=max(x1,x+a);z0=min(z0,z-r);z1=max(z1,z+r);upper=max(upper,b+h)}
   p.lims=[x0,x1,z0,z1,upper]
  }
  let [x0,x1,z0,z1,b]=p.lims
  let x2=ox-dx*y,z2=oz-dz*y,x3=x2+dx*b,z3=z2+dz*b
  if(max(x2,x3)<x0||min(x2,x3)>x1||max(z2,z3)<z0||min(z2,z3)>z1)continue
  for(let o of p.boxes)test(p.id,o)
 }
 for(let h of hot)test(h.id,[h.x,h.z,h.y,h.w/2,h.d/2,h.h,cos(h.a),sin(h.a)])
 return name
}
function setHover(id){
 if(id===hover)return
 hover=id;uni.pickID.value=by?.[id]?.num||-1
 stage.classList.toggle('on',!!id);dirty=true
}
function mapGestures(){
 const multi=()=>{
  let [a,b]=pointers.values()
  return {x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,d:hypot(a.x-b.x,a.y-b.y),angle:atan2(a.y-b.y,a.x-b.x)}
 }
 // The canvas and its clickable place labels share a gesture surface.
 // Keep this handler below the UI so lists and controls can scroll normally.
 const surface=$('campus')
 surface.oncontextmenu=e=>e.preventDefault()
 surface.addEventListener('wheel',e=>{
  if(!$('dialogBox').hidden)return
  e.preventDefault()
  const dy=clamp(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?D:1),-220,220)
  if(!dy)return
  if(walkState){
   const lens=walkState.skyLook||walkState
   const fov=lens.fov??(walkState.skyLook?64:62)
   const zoom=Math.exp(dy*(e.ctrlKey?.005:.00138))
   lens.fov=clamp(fov*zoom,walkState.shot||walkState.skyLook?10:24,W<D?119:96)
   dirty=true
  }else zoomAt(Math.exp(dy*(e.ctrlKey?.006:.00188)),e.clientX,e.clientY,false)
 },{passive:false})
 surface.onpointerdown=e=>{
  if(walkState){startLook(e);return}
  if(e.button>2)return
  if(!$('dialogBox').hidden)return
  if(!$('clockPopup').hidden)closeClock()
  const pin=e.target.closest('[data-poi]')?.dataset.poi
  stage.setPointerCapture(e.pointerId)
  let x=e.clientX,y=e.clientY
  pointers.set(e.pointerId,{x,y})
  drag={x,y,ox:x,oy:y,pin,moved:pointers.size>1,pan:e.shiftKey||panMode||e.button!==0,button:e.button}
  if(pointers.size>1)drag.multi=multi()
  stage.classList.add('drag');setHover('')
 }
 stage.onpointermove=e=>{
  if(walkState){moveLook(e);return}
  let x=e.clientX,y=e.clientY
  if(!pointers.has(e.pointerId)||!drag){
   if(e.pointerType==='mouse'&&!fly&&!hiddenUI&&performance.now()-movedAt>40){
    movedAt=performance.now();setHover(pickAt(x,y))
   }
   return
  }
  pointers.set(e.pointerId,{x,y})
  if(!drag.moved&&hypot(x-drag.ox,y-drag.oy)<4)return
  drag.moved=true
  beginMapMove()
  let dx=x-drag.x,dy=y-drag.y
  if(pointers.size>=2){
   const p=multi(),q=drag.multi||p,old=groundPoint(q.x,q.y)
   view.span*=clamp(q.d/max(1,p.d),.61,1.49);view.angle+=normAngle(p.angle-q.angle);limitPose(view)
   let pt=groundPoint(p.x,p.y)
   view.x+=old[0]-pt[0];view.z+=old[1]-pt[1]
   drag.multi=p
  }else if(drag.pan||e.shiftKey)panPose(view,dx,dy)
  else{view.angle=normAngle(view.angle-dx*.0057);view.elev+=dy*.0047}
  limitPose(view);drag.x=x;drag.y=y
 }
 function release(e){
  if(walkState){stopLook(e);return}
  if(!pointers.has(e.pointerId))return
  pointers.delete(e.pointerId)
  if(pointers.size===1){
   let one=[...pointers.values()][0];drag={...one,ox:one.x,oy:one.y,moved:true,pan:true};return
  }
  // A lifted finger can change which pair controls the pinch.
  if(pointers.size){drag.multi=multi();return}
  let hold=drag;drag=null;stage.classList.remove('drag')
  if(!hold||hold.moved||hold.button!==0||e.type!=='pointerup')return
  let {x,y}=hold
  if(panelMode&&panelMode!=='route'){closePopups();dirty=true;return}
  let id=hold.pin||pickAt(x,y)
  if(!id){
   const [u,v]=groundPoint(x,y),cp=nearestPlace(u,v)[0]
   if(hypot(u-cp.x,v-cp.z)<min(cp.size*.23,max(3,8*view.span/D)))id=cp.id
   else if(jwWet(u,v))id=u>970&&u<1178&&v>548&&v<728?'sunLake':hypot(u-896,v-778)<28?'lotusPond':v>951&&u>519&&u<893?'moonLake':''
  }
  if(id){choosePOI(id);lastTap=null}
  else if(lastTap&&performance.now()-lastTap.t<325&&hypot(x-lastTap.x,y-lastTap.y)<15){
   zoomAt(.49,x,y,true);lastTap=null
  }else{
   if(infoOpen)closePlace()
   lastTap={x,y,t:performance.now()}
  }
 }
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=release
 stage.onpointerleave=()=>{if(!drag)setHover('')}
 $('labels').onpointerover=e=>{if(e.target.dataset.poi)setHover(e.target.dataset.poi)}
 $('labels').onpointerout=e=>{if(e.target.dataset.poi)setHover('')}
}

