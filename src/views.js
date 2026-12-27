// Reuse the observation stations from FDU-Jiangwan-3D 18.1.1.
// Coordinates: target x,z,height, distance, orbit azimuth, elevation, lens angle.
const viewsJW={
 "15-plaza":["红砖前庭",[1040.9302,489.5345,6.2242,26,64.8,-10.2,52]],
 "15-garden":["两侧庭院",[1027,462,4,146,348,58,45]],
 "15-both":["两楼俯瞰",[1020,458,2,219,244,75.3,40]],
 "16-stone":["题名石",[1010.4863,424.4973,3.2169,11,18.773,-8,61]],
 "16-court":["弧纹铺地",[1009.4429,419.9813,0.7441,29,6.773,25,52]],
 "16-both":["两楼俯瞰",[1020,458,2,219,244,75.3,40]],
 "45-street":["拱门前",[790.6831,669.5761,5.9241,19,111.099,-13,59]],
 "45-west":["智华楼梯",[789.2517,660.686,3.7311,6,23.099,-20,69]],
 "45-east":["A 楼梯",[797.3262,664.0769,3.3701,5,191.099,-20,71]],
 "45-sky":["看天井",[792.515,665.6564,6.8044,10,291.099,-31,66]],
 "15-lake":["日湖方向",[1041.18,559.7,1,610,302.1,56.8,30.65]],
 "16-lake":["日湖方向",[1041.18,559.7,1,610,302.1,56.8,30.65]],
 "13-arcade":["七跨拱廊",[1144.3012,367.2764,4.4559,30.7,84.277,-4.725,31.97]],
 "13-columns":["柱廊侧面",[1147.7933,365.1396,3.2817,13,58.418,-6.731,46.53]],
 "13-glass":["玻璃门",[1143.7165,365.999,2.2168,7.32,87.529,-4.543,48.218]],
 "13-crown":["弧形檐口",[1145.0817,367.2532,21.936,31.7,86.532,-38.783,28.464]],
 "13-yard":["西院俯瞰",[1099.17014,348.52748,1.47,82.56,164.982,87.5,45.53]],
 "13-yard-door":["侧门走道",[1122.035371,353.414866,2.127485,5.708,234.982,-5,57.788376],[1120.95052,351.42361,15.6767,-6.42736]],
 "13-yard1":["① 玻璃棚",[1116.166731,349.524585,0.421342,4.758,379.019,14.38,75.680145],[1120.95052,351.42361,197.597,-14.769]],
 "13-yard2":["② 外机",[1113.881517,341.290259,0.762342,4.758,312.069,9.48,53.480354],[1117.09856,337.93813,132.792,-10.72]],
 "13-yard3":["③ 草坪",[1101.739419,345.75923,0.567328,4.758,299.042,12.19,72.85489],[1103.43865,341.36373,115.322,-12.46]],
 "13-yard4":["④ 车道",[1082.431186,350.675452,0.038252,4.758,272.785,19.2,55.920485],[1082.07881,346.24838,97.74,-15.113]],
 "13-yard-corner":["转角门口",[1121.85141,352.42505,1.34717,4.8,229.982,4,56],[1118.77239,348.75796,49.982,-4]],
 "13-yard-apron":["停车区",[1117.24087,345.36578,-0.11611,4.8,213.982,22,55],[1113.55047,342.87826,33.982,-22]],
 "13-yard-threshold":["门口看猫",[1126.60181,352.14874,0.917,3.56755,175.05656,12.48093,53],[1123.13153,352.4489,-4.94344,-12.48093]],
 "13-yard-feed":["左侧食碗",[1119.979071,353.204952,0.167286,1.59,218.05,43.313,49.555951],[1120.95052,351.42361,120.83834,-33.08867]],
 "13-yard-pipes":["右侧银管",[1121.647156,347.051709,0.95093,2.78,488.166,10.3,40.876708],[1120.95052,351.42361,288.23993,-12.47479]],
 "13-yard-cat":["屋顶黑白猫",[1116.4724603,354.4410352,.588,2.04287,295.30632,8.80601,15.75],[1116.87708,352.7577,110.62876,-30.99986]],
 "13-yard-beds":["门内猫窝",[1126.113159,351.844107,0.678,1.14,166.477076,36.48776,46.073983],[1124.86804,352.43718,340.89702,-44.63574]],
 "22-bikes":["单车停放区",[920.38408,356.562806,0.692,8.701962,261.922733,6.718136,50],[919.169777,348.00633,81.922733,-6.718136]],
 "22-row":["车排正面",[919.51972,357.541896,0.594,7.250491,218.3292,8.662307,68],[913.896876,353.096587,38.3292,-8.662307]],
 "21-kfc":["南食堂 · 肯德基",[709.34823,734.18693,2.1407,13,217.755,-1.978,67],[698.93027,726.19089,37.755,1.978]],
 "21-shop":["店面近景",[705.72617,742.38462,2.91205,6.65,260.83633,-10.58926,64],[704.68516,735.93129,80.83633,10.58926]],
 "6-east":["东门前广场",[845.06603,683.21121,4.52325,24.72,17.789,-6.67,65.529],[868.44481,690.71236,-160.438,3.7]],
 "6-letter":["弧墙门额",[846.183569,685.337765,5.545039,13,49.953193,-17.285543,12.098222],[854.17017,694.84005,-130.046807,17.285543]],
 "6-entry":["门厅台阶",[843.14214,682.0319,3.3358,10.5,25.693,-9.25,62],[852.48097,686.52497,-154.307,9.25]],
 "34-stone":["校名石",[1337.3104,478.81978,1.20987,5.58,35.9,4.215,42.6],[1341.81821,482.08289,-144.1,-4.215]],
 "34-entry":["闸机入口",[1335.01474,482.19724,1.4845,8.1,34.2,1.1,56.9],[1341.71286,486.74928,-160,-1.1]],
 "10-peony":["校友林牡丹",[978.7586672,740.6109538,0.2553748,6.5,212,8,60],[973.3,737.2,32,-8]],
 "10-lotus":["荷花池夏荷",[881.9774566,798.4987105,-0.5277179,5.9,73,6,55],[882.1,811.66,271,-19]],
 "33-ginkgo":["韶华大道银杏",[1003.3558601,695.1832851,5.8902702,33,392.108,-7.33,63],[1031.08,712.58,212.108,7.33]],
 "8-winter":["月湖水杉",[745.9626758,1018.093737,6.6089818,62,326,-3.8,53],[797.25,983.5,146,3.8]],
}

Object.assign(viewsJW,{
 '10-shore':['南岸小岛',[886.91,805.94,.195,6.414,108.79,13,57]],
 '8-stone':['太湖石',[735.92,964.78,1.327,4.676,-89.51,3.945,59]]
})
// Lens adjustments follow the centre of the pixel relief.
viewsJW['6-letter'][1]=[846.183569,685.337765,4.573,13,49.953193,-13.22,15.881]
// Fixed lenses keep the walkable release point on the same floor, even if the camera is above a chair.
function jwLookout(key,name,pos,room=null){
 const [x,z,y,u,v,t,f]=pos,d=hypot(u-x,v-z)
 viewsJW[key]=[name,[u,v,y+d*Math.tan(t),d/cos(t),atan2(z-v,x-u)/rad,-t/rad,f],null,room]
}
jwLookout('2-front','喷泉与法学楼',[928.376,648.511,1.703,879.883,618.082,.131,63])
jwLookout('13-balcony','四层侧廊',[1131.14,341.912,14.817,1146.592,340.582,-.441,80],4)
const specialShots={cats:'13-yard-cat',kfc:'21-shop',lotusPond:'10-shore'}
// A matching archival lens is only exposed by its local comparison link.
// This keeps the regular search and the in-map shot picker free of near duplicates.
function usePlate(key){
 const name=key.split('/')[1],p=jwPlates[name]
 if(!Array.isArray(p))return
 viewsJW[key]=[p[0],[],null,null,p]
 viewShot(key)
}
function viewStation(key){
 let item=viewsJW[key]
 if(!item)return
 if(item[4]){
  const [x,z,y,yaw,pitch,lens,roll,ratio]=item[4][2]
  const fov=min(118,2*Math.atan(Math.tan(lens/2)*max(1,ratio*D/W))/rad)
  return {x,z,y,yaw,pitch,roll,fov}
 }
 let [x,z,h,d,a,e,fov]=item[1],yaw=a*rad-H,pitch=-e*rad
 // A short side in portrait must leave room on both sides of a sign or desk.
 const portrait=key==='3-ducks'?clamp(2*Math.atan(.712*D/W)/rad,49,119):
  min(115,2*Math.atan(Math.tan(fov*rad*.5)*max(1,(/^(34-stone|6-letter|13-yard-beds)$/.test(key)?1.35:.94)*D/W))/rad)
 return {x:x+d*cos(a*rad)*cos(pitch),z:z+d*sin(a*rad)*cos(pitch),y:h-d*sin(pitch),yaw,pitch,fov:portrait}
}
function viewKeys(id){
 if(id==='cats')return ['13-yard-cat','13-yard-door','13-yard-feed','13-yard-pipes','13-yard-threshold','13-yard-beds']
 if(id==='kfc')return ['21-kfc','21-shop']
 if(id==='karst')return ['8-stone','8-winter']
 return Object.keys(viewsJW).filter(key=>jwLegacy[+key.split('-')[0]]===id)
}
const jwLensSeason={'10-peony':0,'10-lotus':1,'33-ginkgo':2,'8-winter':3}
function viewShot(key,id,matchSeason=true){
 if(!viewsJW[key])return
 if(walkState?.skyLook)closeSkyLook()
 const intended=jwLensSeason[key]
 if(matchSeason&&intended!=null&&intended!==season&&!synced)setSeason(intended)
 const linked=viewsJW[key][4]?.[1]
 id=linked!=null?(jwLegacy[linked]||linked):id&&viewKeys(id).includes(key)?id:jwLegacy[+key.split('-')[0]]
 // The picker can group a café or cat house under its parent building.
 // Once on foot use the actual entrance, while keeping the picker's order.
 const group=id
 if(viewKeys('cats').includes(key))id='cats'
 if(viewKeys('kfc').includes(key))id='kfc'
 const o=viewStation(key),shot=viewsJW[key]
 const room=(key==='13-yard-beds'||key==='plate/beds')?0:shot[3]
 let [x,z]=shot[2]||[o.x,o.z]
 let safe=room!=null&&rooms[id]?.[room]&&roomLocate(rooms[id][room])
 if(!safe)safe=nearGround(x,z,12)||by[id].start
 else{
  // A viewpoint one eye-height above a walkable floor can be resumed
  // in place. A close-up above a desk uses the room's safe approach.
  const level=landAt(x,z,safe[2])
  safe=level!=null&&abs(level-safe[2])<.38&&!cameraBlock(x,z,level+1.61)?[x,z,level]:safe.slice(0,3)
 }
 enterWalk(id,false,[...safe,o.yaw,o.pitch],room??-1)
 walkState.shot=key
 walkState.station=o;walkState.shotGroup=group
 walkState.fov=o.fov
 document.body.classList.add('preset')
 let tip=$('photoTip')
 tip.hidden=false
 tip.innerHTML='<button data-act="prevShot" aria-label="上一个取景点">'+ico('back',15)+'</button><button data-act="shots">'+ico('image',16)+shot[0]+'</button><button data-act="nextShot" aria-label="下一个取景点">'+ico('chev',15)+'</button><button data-act="release" class="active">'+ico('step',15)+'开始步行</button>'
 placeEyes(0,true);syncControls();saveHash()
}
function changeShot(byStep){
 let o=walkState
 if(!o?.shot)return
 if(o.shot.startsWith('plate/')){
  let list=Object.keys(jwPlates),index=list.indexOf(o.shot.slice(6))
  usePlate('plate/'+list[(index+byStep+list.length)%list.length]);return
 }
 let items=viewKeys(o.shotGroup)
 viewShot(items[(items.indexOf(o.shot)+items.length+byStep)%items.length],o.shotGroup)
}
function releaseShot(){
 let o=walkState
 document.body.classList.remove('preset')
 $('photoTip').hidden=true
 if(!o?.shot)return
 let entry=viewsJW[o.shot]?.[2]
 if(entry?.length>=4){
  o.yaw=normAngle(entry[2]*rad+H);o.pitch=entry[3]*rad
 }
 if(o.station.y-o.y>6)o.pitch=clamp(o.pitch,-.13,.31)
 o.shot=null;o.station=null;o.fov=62;o.facing=o.yaw
 o.from=[o.x,o.z,o.y,o.yaw,o.pitch]
 placeEyes(0,true);refreshHere(true);saveHash();dirty=true
}
function showStation(o){
 if(current.student)current.student.model.visible=current.student.shadow.visible=false
 const e=o.station
 const range=e.y>810?3600:e.y>135?1450:720
 if(o.fov!==walkCam.fov||range!==walkCam.far){
  walkCam.near=range>800?.72:.074;walkCam.far=range;walkCam.fov=o.fov;walkCam.updateProjectionMatrix()
 }
 walkCam.position.set(e.x,e.y,e.z)
 o.camTilt=o.pitch
 walkCam.lookAt(e.x+sin(o.yaw)*cos(o.pitch),e.y+sin(o.pitch),e.z-cos(o.yaw)*cos(o.pitch))
 if(e.roll)walkCam.rotateZ(e.roll)
 walkCam.updateMatrixWorld()
}
// Looking at the sun from an indoor chair must not move the player. Borrow
// a clear view above the lake; restore the lens, the weather and the route.
function skyAltitude(){
 return clamp(skyData.altitude,.133,1.46)
}
function setSkyCamera(o){
 const s=o.skyLook
 let a=skyData.bearing
 o.yaw=normAngle(a+s.az);o.pitch=clamp(skyAltitude()+s.el,-1.4,1.51)
 if(current.student)current.student.model.visible=current.student.shadow.visible=false
 const fov=s.fov??64
 if(walkCam.fov!==fov||walkCam.far>800){walkCam.fov=fov;walkCam.near=.074;walkCam.far=720;walkCam.updateProjectionMatrix()}
 const c=walkCam.position
 c.set(1085.53,3.27+max(0,.179-skyData.altitude)*100,676.2)
 o.camTilt=o.pitch
 walkCam.lookAt(c.x+sin(o.yaw)*cos(o.pitch),c.y+sin(o.pitch),c.z-cos(o.yaw)*cos(o.pitch))
 walkCam.updateMatrixWorld()
}
function closeSkyLook(back=false){
 let o=walkState,s=o?.skyLook
 if(!s)return
 o.skyLook=null
 o.yaw=s.yaw;o.pitch=s.pitch
 if(s.temporary){
  skyType=s.weather;autoWx=s.wx;climateChange(false)
  if($('toast').textContent.startsWith('临时切换'))$('toast').hidden=true
 }
 $('skyReturn').hidden=true;document.body.classList.remove('stargaze')
 if(back&&s.map){
  leaveWalk()
  if(s.route){journey=s.route;routeBar();dirty=true}
  return
 }
 closePopups();placeEyes(0,true);refreshHere(true);syncControls();saveHash();dirty=true
}
function focusSky(){
 if(walkState?.skyLook){closeSkyLook(true);return}
 let map=!walkState,route=map?journey:null
 if(map)enterWalk('plaza',false,null,-1)
 const o=walkState,m=skyData
 let s=o.skyLook={map,route,yaw:o.yaw,pitch:o.pitch,weather:skyType,wx:autoWx,temporary:m.cloudy>.55,az:0,el:0}
 if(s.temporary){skyType=0;autoWx=false;climateChange(false);notice('临时切换为晴空，返回时恢复原天气')}
 exitLock();resetMotion();closePopups()
 document.body.classList.add('stargaze');$('skyReturn').hidden=false
 setSkyCamera(o);syncControls();dirty=true
}

