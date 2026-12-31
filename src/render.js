let view={x:860,z:642,y:0,span:1260,angle:.364,elev:.724},fly=null,focusId='',zone='all',infoOpen=false,appClock=0
const skyCtx=sky.getContext('2d'),front=$('weather').getContext('2d'),pathCtx=$('paths').getContext('2d')
const jwStats={}
function jwPhase(id,fn){
 const start=performance.now()
 fn()
 jwStats[id]=round(performance.now()-start)
}
function buildJiangwan(){
 begin(0,{cx:830,cz:669,texSize:1450,radius:992,area:'江湾校区'})
 jwRegister()
 jwPhase('land',jiangwanGround)
 if(typeof jiangwanShore==='function')jwPhase('shore',jiangwanShore)
 jwPhase('core',jiangwanMonuments)
 jwPhase('district',jiangwanFaculties)
 jwPhase('gates',jwEntrances)
 if(typeof jwGateApproach==='function')jwPhase('approach',jwGateApproach)
 if(typeof jwWestCourt==='function')jwPhase('west',jwWestCourt)
 if(typeof jwParlor==='function')jwPhase('parlor',jwParlor)
 if(typeof jwStreet==='function')jwPhase('street',jwStreet)
 if(typeof jwResidenceDetails==='function')jwPhase('village',jwResidenceDetails)
 if(typeof jwProcession==='function')jwPhase('procession',jwProcession)
 if(typeof jwForecourts==='function')jwPhase('forecourt',jwForecourts)
 if(typeof jwTownAprons==='function')jwTownAprons()
 if(typeof jwArchStreet==='function')jwPhase('archStreet',jwArchStreet)
 const finishRelief=jwRelief()
 jwPhase('green',jwCrossGreen)
 if(typeof jwGarden==='function')jwPhase('garden',jwGarden)
 current.alignCrossTrees?.()
 if(typeof jwPerimeter==='function')jwPhase('town',jwPerimeter)
 if(typeof jwWaymarks==='function')jwPhase('streetSigns',jwWaymarks)
 current.roads=roads;current.spots=spots;current.by=by;current.hot=hot
 jwPhase('kerbs',jwKerbs)
 jwPhase('relief',finishRelief)
 // Fit every base to the built verge. The lamp and its pool of light
 // use one shared position even on the steeper planted banks.
 for(const [x,z,a] of current.roadLanterns||[])jwSplitLantern(x,z,a,jwGroundHeight(x,z),6.12)
 current.roadLanterns=null
 jwPhase('letters',jwBakeLetters)
 jwPhase('cast',cast)
 jwStats.glyphs=glyphTable.size;jwStats.blocks=boxes.length/11;jwStats.trees=treeCount
 jwPhase('terrain',finishTerrain)
 jwPhase('batches',()=>buildWalkWorld(boxes))
 jwPhase('arrivals',resolveArrivals)
 jwPhase('sprites',()=>{
  jwEntrySetup();makeLightField();lamplights()
  if(typeof setupMarine==='function')setupMarine()
  if(typeof setupWaterlife==='function')setupWaterlife()
  if(typeof setupLife==='function')setupLife()
 })
 boxes=[];facets=null;pen=null
 if(typeof buildRoutes==='function')buildRoutes()
 jwPhase('lighting',()=>relight(true))
 dirty=true
}
function sxy(x,z,y=0,v=view){
 let a=v.angle,h=v.elev,u=x-v.x,w=z-v.z,s=D/v.span
 return [W*.5+(u*cos(a)-w*sin(a))*s,D*.5+((u*sin(a)+w*cos(a))*sin(h)-(y-v.y)*cos(h))*s]
}
function groundPoint(x,y,v=view){
 const a=v.angle,u=(x-W/2)*v.span/D,b=((y-D/2)*v.span/D-v.y*cos(v.elev))/sin(v.elev)
 return [v.x+cos(a)*u+sin(a)*b,v.z-sin(a)*u+cos(a)*b]
}
function panPose(v,dx,dy){
 let s=v.span/D,a=v.angle,y=dy/max(.14,sin(v.elev))
 v.x-=s*(dx*cos(a)+y*sin(a));v.z-=s*(-dx*sin(a)+y*cos(a))
 return v
}
function project(){
 const {x,z,y,span,angle:a,elev:e}=view,t=2240,d=cos(e)*t
 // A close inspection in the west court should see the sheltered corner, not the
 // opposite wing. Move the near plane back outside the campus as we pull away.
 const gap=hypot(x-1116.23544,z-354.46839)
 // Portrait screens need a taller view of the same narrow opening.
 const extent=span*min(1,W/D)
 const lens=gap<9&&extent<21?max(4.28,.82*extent)+pow(max(0,gap-2.97),4)*1.91+pow(max(0,extent-8),3)*1.05:2240
 camera.near=max(1,t-lens)
 camera.position.set(x+sin(a)*d,y+sin(e)*t,z+cos(a)*d)
 camera.lookAt(x,y,z)
 camera.top=span/2;camera.bottom=-span/2;camera.left=-span*W/D*.5;camera.right=-camera.left
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
function layerFit(){
 W=innerWidth;D=innerHeight
 for(let g of [skyCtx,front,pathCtx]){
  let n=min(devicePixelRatio,1.6)
  g.canvas.width=round(W*n);g.canvas.height=round(D*n)
  g.setTransform(n,0,0,n,0,0)
 }
 walkCam.aspect=W/D;walkCam.updateProjectionMatrix()
 resizeGPU()
 dirty=true;climateDirty=true;project()
}
function drawFrame(){
 if(!walkState)project()
 paintSky(stepTime)
 paint()
 drawWeather()
}


