function exposeJW(){
 const flush=()=>{
  if(fly)glide(fly.started+fly.duration+1000)
  if(walkState){placeEyes(.01,true);miniMap(performance.now(),true)}
  if(typeof life==='function')life(stepTime)
  drawFrame();layoutLabels();scaleBar();drawPath()
 }
 window.__jw={jwAim,jwWorld,jwLocal,jwBridge,cameraBlock,inTile,jwInterior,isUnderRoof,by,spots,world,uni,gridRoute,routeLength,get view(){return view},stats:jwStats,get walk(){return walkState},landAt,jwWet,jwWater,jwGrass,jwGroundHeight,nearGround,roads,current,camera,walkCam,renderer,
  get routeReady(){return !!routeGrid},get journey(){return journey},get clock(){return [season,hhmm(minutes),weather()]},
  get moving(){return !!fly||!!drag},get frames(){return frames},get ratio(){return ratio},
  normAngle,drawFrame,placeEyes,showTrail,viewKeys,estimate:()=>stepTime,boxesFor:(x,z)=>current.walkCells.get(walkKey(x,z)),refresh:flush,rooms,roomLocate,stepWalk,walkDistance,changePerson,viewStation,viewsJW,viewShot,releaseShot,usePlate,jwPlates,jumpRoom,enterWalk,leaveWalk,focusAt,selectZone,showPanel,readHash,layoutLabels,startJourney,beginRoute,clearRoute,
  action(k){action(k);flush()},
  freeze(v=true){if(pauseLoop===v)return;pauseLoop=v;if(!v){lastBeat=0;requestAnimationFrame(loop)}},
  reset(){selectZone('all',false);this.ui(true);flush()},
  ui(v=true){if(hiddenUI===v)toggleUI();$('cover').hidden=true;$('unhide').style.display=v?'':'none';dirty=true},
  pose(o){this.ui(false);if(walkState)leaveWalk(false);view={...view,...o};fly=null;walkState=null;flush()},
  look(x,z,u,v,y=1.65,t=.18,fov=62){
   let yaw=atan2(u-x,z-v)
   this.ui(false);if(walkState)leaveWalk(false)
   enterWalk('gate1',false,[x,z,y-1.621,yaw,t])
   walkState.shot='testing';walkState.fov=fov;walkState.station={x,y,z}
   flush()
  },
  shot(id,ui=false){this.ui(ui);viewShot(id);flush()},
  room(id,i,ui=false){this.ui(ui);jumpRoom(i,id);flush()},
  weather(i,j,k){season=i;minutes=slot(j);skyType=k;climateChange();flush()},
  sky(i,t,k,power=.76){season=i;minutes=t;skyType=k;wxPower=power;climateChange();flush()},
  focus(id){let p=jwSight(id);this.pose({x:p.x,z:p.z,y:p.h*.4,span:p.size,elev:p.elev,angle:p.angle})},
  see(id,ui=false,third=false){this.ui(ui);enterWalk(id,third);flush()}
 }
 if(params.has('hide'))window.__jw.ui(false)
}

