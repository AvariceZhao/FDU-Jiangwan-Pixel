const jwSouthDiningVerge=[[-11.612,14.595],[-11.092,12.654],[-8.541,7.858],[-6.123,3.12],[-5.751,1.473],[-5.386,-2.225],[-1.464,-3.755]]
// Cut the two parking aprons to the swept edge of each bend.
// A sloping end panel meets the zebra crossing by the south dining hall.
function jwStreetReturns(site){
 // A single raised median follows both lanes in front of the blue shelters.
 // The two rounded ends share the same ring as the crowned strip of turf.
 const island=jwPavedYard(site,0,0,0),rim=[]
 const north=[[1341.89,418.01],[1342.064,417.641],[1342.319,417.397],[1342.624,417.27],
  [1342.95,417.253],[1343.266,417.339],[1343.543,417.52],[1343.749,417.788],
  [1343.855,418.138],[1343.83,418.56]]
 const east=[[1342.47,424.826],[1341.57,428.97],[1338.45,441.02],[1336.83,446.19],
  [1334.89,451.21],[1333.19,454.75],[1332.12,456.484],[1331.14,458.07]]
 const southTip=[[1329.34,460.42],[1329.113,460.661],[1328.899,460.8],[1328.706,460.849],
  [1328.546,460.821],[1328.43,460.728],[1328.368,460.582],[1328.371,460.395],[1328.45,460.18]]
 const west=[[1329.07,459],[1330.25,456.15],[1330.893,454.317],[1332.12,450.82],
  [1333.752,445.416],[1335.329,440.196],[1338.94,428.24],[1340.16,424.2]]
 const loop=[...north,...east,...southTip,...west]
 site.fill([[1341.59,416.52],[1344.48,417.23],[1341.84,429.12],[1338.7,441.1],
  [1337.1,446.25],[1335.18,451.37],[1333.45,454.91],[1331.44,458.26],[1329.95,460.4],
  [1326.72,463.4],[1326.31,462.8],[1327.5,461.27],[1328.75,458.96],[1329.95,456.04],
  [1331.85,450.74],[1339.86,424.14]],.002,0x8a8b8a,91,1)
 site.fill([[1318.65,467.93],[1321.15,467.16],[1321.48,468.18],[1318.79,469.54]],
   .002,0x8a8b8a,91,1)
 // Continue the paving to its curve and the planting to the smaller nose.
 site.fill([[1318.2,463.95],[1319.67,463.61],[1323.26,460.81],[1323.28,461.03],
  [1322.84,461.61],[1322.16,462.38],[1321.29,463],[1320.35,463.52],[1318.18,464.09]],
  .002,0xc5bdae,91,0)
 site.fill([[1316.68,468.29],[1318.8,468.23],[1319,468.36],[1318.97,468.79],
  [1318.77,469.03],[1317.49,470.06]],.064,0x87b556,91,6)
 island.edge(loop.map(([x,z])=>[x,z,.76]),1,true,0,rim)
 let prior
 for(let j=0;j<=east.length+1;j++){
  const l=rim[(rim.length-j)%rim.length],r=rim[north.length-1+j]
  const p=[(l[0]+r[0])/2,(l[1]+r[1])/2,.114+.013*Math.hypot(l[0]-r[0],l[1]-r[1])]
  if(prior){
   site.quad(prior[0],l,p,prior[1],0x81af51,91,6)
   site.quad(prior[1],p,r,prior[2],0x88b658,91,6)
  }
  if(!j||j===east.length+1){
   const start=j?north.length+east.length:0,end=start+(j?southTip:north).length-1
   for(let i=start;i<end;i++)site.tri(rim[i],rim[i+1],p,0x88b658,91,6)
  }
  prior=[l,p,r]
 }
 const south=jwPavedYard(site,707.159,743.316,125)
 const back=jwSouthDiningVerge
 const ramp=[[5.014,8.073],[-1.984,11.819],[-9.895,15.872]]
 const lip=[[5.153,8.624,.005],[-1.727,12.401,.005],[-10.162,16.717,.005]]
 south.pave([...back,[2.196,6.667],[4.726,6.279],...ramp,[-10.41,15.926]],0x858384,1,.077)
 for(let j=0;j<2;j++)south.pave([ramp[j],lip[j],lip[j+1],ramp[j+1]],0x918e89,1,.077)
 south.pave([ramp[2],lip[2],[-10.41,15.926]],0x918e89,1,.077)
 south.edge([back[0],[-10.41,15.926],[-10.162,16.717,0]],1,false,.447)
 south.mouth(13,-10.25,-1.62,12.066,16.946)
 south.mouth(13,-1.88,5.343,8.462,12.686)
 const centre=jwPavedYard(site,398.417,844.578,0)
 const arc=[[-11.843,7.33],[11.602,7.33],[11.747,8.221],[12.416,12.724],[13.126,15.66],[8.398,15.66],[5.302,15.842],[2.202,16.42],[.509,16.93,.062],[-2.573,18.274,.056],[-4.024,19.371,.041],[-5.468,17.003,.063],[-6.124,16.116],[-6.812,15.37],[-8.496,14.175],[-11.843,12.466]]
 centre.pave(arc,0xd5c6af,0,.077)
 centre.mouth(184,-12.68,-6,11.881,16.523)
 centre.mouth(185,3.795,13.378,15.355,16.632)
 centre.mouth(186,11.53,13.715,7.05,16.191)
}

// The plan uses x,z,h. Keep horizontal coordinates in survey order through
// the layout and convert to GPU positions once, at the geometry boundary.
function jwRelief(){
 const {floor,min,max,abs,hypot}=Math
 const bins=new Map(),key=(x,z)=>x+z*4096
 let f=facets,meadow=null,paving=null
 // Register load-bearing triangles only. Sampling a sloping paving stone
 // uses precisely the diagonal used by the terrain mesh, including mitres.
 function bearing(a,b,c,kind){
  const dx=b[0]-a[0],dz=b[1]-a[1],ux=c[0]-a[0],uz=c[1]-a[1]
  const det=dx*uz-dz*ux
  if(abs(det)<1e-7)return
  const x=min(a[0],b[0],c[0]),z=min(a[1],b[1],c[1])
  const u=max(a[0],b[0],c[0]),v=max(a[1],b[1],c[1])
  const entry=[a[0],a[1],a[2],uz/det,-ux/det,-dz/det,dx/det,b[2]-a[2],c[2]-a[2],kind]
  for(let i=floor(x/6);i<=floor(u/6);i++)for(let j=floor(z/6);j<=floor(v/6);j++){
   const k=key(i,j)
   if(!bins.has(k))bins.set(k,[])
   bins.get(k).push(entry)
  }
 }
 function level(x,z){
  let y=current.kerbIndex?jwKerbLevel(x,z):0
  if(meadow)y=max(y,meadow(x,z))
  const list=bins.get(key(floor(x/6),floor(z/6)))
  if(list)for(const a of list){
   const dx=x-a[0],dz=z-a[1],u=dx*a[3]+dz*a[4],v=dx*a[5]+dz*a[6]
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)y=max(y,a[2]+u*a[7]+v*a[8])
  }
  return y
 }
 function surface(a,b,c,d,color,k,v,solid){
  const ux=b[0]-a[0],uy=b[2]-a[2],uz=b[1]-a[1]
  const vx=c[0]-a[0],vy=c[2]-a[2],vz=c[1]-a[1]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  if(d){
   const wx=d[0]-a[0],wy=d[2]-a[2],wz=d[1]-a[1]
   nx+=vy*wz-vz*wy;ny+=vz*wx-vx*wz;nz+=vx*wy-vy*wx
  }
  const l=hypot(nx,ny,nz)
  if(l<1e-9)return
  const reverse=ny< -1e-9,s=(reverse?-1:1)/l,base=f.p.length/3
  if(paving)paving.face(a,b,c,d,color,k,v,nx*s,ny*s,nz*s,reverse)
  else{
   const r=(color>>16&255)/255,g=(color>>8&255)/255,blue=(color&255)/255
   for(let i=0;i<(d?4:3);i++){
    const p=i===0?a:i===1?b:i===2?c:d
    f.p.push(p[0],p[2],p[1])
    f.n.push(nx*s,ny*s,nz*s)
    f.c.push(r,g,blue,k)
    f.uv.push(p[3]??p[0],p[4]??p[1])
    f.code.push(0,v)
   }
   if(reverse){
    f.i.push(base,base+2,base+1)
    if(d)f.i.push(base,base+3,base+2)
   }else{
    f.i.push(base,base+1,base+2)
    if(d)f.i.push(base,base+2,base+3)
   }
  }
  if(solid&&abs(ny)>.025*l){
   const kind=k===91&&v===6?1:-1
   bearing(a,b,c,kind)
   if(d)bearing(a,c,d,kind)
  }
 }
 function tri(a,b,c,color,k=88,v=0,solid=true){surface(a,b,c,null,color,k,v,solid)}
 function quad(a,b,c,d,color,k=88,v=0,solid=true){surface(a,b,c,d,color,k,v,solid)}
 function fill(ps,h,color,k=88,v=0,solid=true){
  const top=ps.map(([x,z,u,w])=>[x,z,h,u,w])
  const vs=ps.map(([x,z])=>new T.Vector2(x,z))
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(vs,[]))tri(top[a],top[b],top[c],color,k,v,solid)
 }
 // The measured turf and paving supersede the older half-metre survey
 // mask. Consult only the topmost triangle. A footprint straddling two
 // different finishes is left clear, including the narrow stone inlays.
 function cover(x,z,r=0){
  const list=bins.get(key(floor(x/6),floor(z/6)))
  let kind=0,top=-Infinity
  if(list)for(const a of list){
   const dx=x-a[0],dz=z-a[1],u=dx*a[3]+dz*a[4],v=dx*a[5]+dz*a[6]
   if(u< -1e-6||v< -1e-6||u+v>1.000001)continue
   const y=a[2]+u*a[7]+v*a[8]
   if(y>top||y===top&&a[9]<kind){kind=a[9];top=y}
  }
  if(r>0&&kind>=0&&(list||x%6<r||x%6>6-r||z%6<r||z%6>6-r)){
   if(cover(x-r,z)!==kind||cover(x+r,z)!==kind||cover(x,z-r)!==kind||cover(x,z+r)!==kind)return -1
   if(kind===1){
    const d=r*.70710678
    if(cover(x-d,z-d)!==1||cover(x+d,z-d)!==1||cover(x+d,z+d)!==1||cover(x-d,z+d)!==1)return -1
   }
  }
  return kind
 }
 const site={tri,quad,fill,level,cover}
 // Reserve the planted medians before the general garden pass.
 jwLibraryWalk(site)
 jwBioShelter(site)
 jwNorthApron(site)
 jwChemistryApron(site)
 const plantChemistry=jwChemistryLightwells(site)
 jwEnvironmentCourt(site)
 jwStreetReturns(site)
 jwBridgeWalk(site)
 jwRoadIron(site)
 jwFusionGround(site)
 const plantBiology=jwBiologyGround(site)
 const plantAprons=jwCampusAprons(site)
 const plantPhysics=jwEarthBeds(site)
 jwPhysicsShoulder(site)
 jwCourtPavingBands(site)
 jwVillagePassage(site)
 jwCourtOpenings(site)
 paving=jwPavingBatch()
 jwPavements(site)
 paving?.finish()
 paving=null
 const plantSouthCourt=jwEnvironmentLawns(site)
 jwQuayPaving(site)
 jwLibraryApron(site)
 jwSpanAprons(site)
 jwSpanReturns(site)
 jwRingVerge(site)
 jwMathSeats(site)
 const plantFirst=jwFirstCourt(site)
 jwAnimalApproach(site)
 jwTrackLevels(site)
 jwBallCourtLevels(site)
 current.gardenCover=site.cover
 return function finishRelief(){
  jwMathCourt(site)
  // The asphalt reaches the rounded nose below the mirror by Cross II.
  fill([[1078.3,401.4],[1077.92,400.279],[1079.273,400.687]],.004,0x8a8b8a,91,1)
  // Close the paved nose at the fork of the north drives.
  fill([[970.795,251.445],[973.42,253.183],[973.16,253.581],[970.701,252.356],[970.914,251.935]],.005,0x89898b,91,1)
  if(current.driveEnd){
   fill(current.driveEnd,.004,0x8a8b8a,91,1)
   current.driveEnd=null
  }
  // Seal the narrow joints between the curved surface and both ramps
  // 1 mm below the asphalt. Keep the full stone approaches exposed.
  for(const gap of [
   [[470.68,1107.54],[471.07,1107.61],[470.62,1109.9],[470.59,1111.34],[470.28,1111.34],[470.21,1110.34]],
   [[479.99,1113.47],[481.68,1114.55],[482.9,1114.88],[484.87,1115.31],[484.84,1115.65],[481.31,1114.86],[479.77,1113.66]]
  ])fill(gap,.002,0x8a8b8a,91,1)
  // Keep the lowered crossing by the hall. Carry its stone surface
  // up to the kerb of the walk instead of leaving an exposed grass wedge.
  const cornerRamp=[[460.39,832.356,.031],[460.97,832.356,.029],
   [461.14,832.47,.027],[461.91,832.7,.019],[462.79,832.85,.013],[463.85,833.03,.006]]
  for(let i=1;i<cornerRamp.length;i++){
   const [x,z,h]=cornerRamp[i-1],[u,v,k]=cornerRamp[i]
   quad([x,z,.004],[u,v,.004],[u,833.104,k],[x,833.104,h],0xc5bdae,91,0)
  }
  // The curved nose at the fork replaces a sharp V in the asphalt.
  // Continue the asphalt just below the gutter through that small gap.
  tri([959.91,947.21,.00293],[960.22,946.674,.00293],[960.505,947.21,.00293],0x8a8b8a,91,1)
  // The two surveyed walk mouths and the asphalt were rounded to
  // centimetres separately. Bed the joint under both visible edges.
  fill([[727.195,609.322],[727.258,609.035],[727.888,608.084],
   [727.964,608.093],[727.365,609.09],[727.275,609.343]],.002,0x8a8b8a,91,1)
  fill([[954.884,917.47],[954.962,917.445],[955.438,918.82],
   [955.37,918.84]],.002,0x8a8b8a,91,1)
  // Continue the stair paving on the same tile grid through both north curves.
  for(const [side,apron] of current.archAprons||[]){
   fill(apron,.043,0xbc9d89,12,-1.384)
   const [a,b]=side>0?apron.slice(-2):apron.slice(-2).reverse()
   quad([...a,.043],[...b,.043],[...b,-.003],[...a,-.003],0x9d826e,6,0,false)
  }
  current.archAprons=null
  if(current.libraryEdges){
   const [north,south]=current.libraryEdges
   fill([...north,[922.7267,582.6406],...south.reverse()],.006,0x89898b,91,1)
   current.libraryEdges=null
  }
  {
   // Match the porch paving to the edge of the shared drive. The paved
   // thresholds and the dormitory steps themselves retain their own heights.
   for(const [x,z,u,v]of [[421.18,848.07,427.89,847.81],[433,847.82,463.59,847.87]])
    site.quad([x,z+.036,.0018],[u,v+.036,.0018],[u,v-1.13,.043],[x,z-1.13,.043],0xc5bdae,91,0)
   // From the avenue to the narrow walk the paved shoulder tapers with
   // both alignments, dropping at the existing crossing and speed table.
   const fan=[[1174.597,476.494,479.10,.111],[1178.31,476.25,478.65,.111],
    [1184.19,475.85,478.19,.111],[1198.03,475.264,477.10,.111],
    [1204.262,475.193,476.6,.109],[1205.701,475.176,476.48,.002],
    [1207.138,475.159,476.7,.109],[1208.096,475.148,476.74,.109],
    [1209.537,475.152,477.41,.002]]
   for(let i=1;i<fan.length;i++){
    const [x,a,b,h]=fan[i-1],[u,c,d,k]=fan[i]
    site.quad([x,a,h],[u,c,k],[u,d+.056,.0018],[x,b+.056,.0018],0xc5bdae,91,0)
   }
   for(const [x,a,b,h] of [fan[0],fan[fan.length-1]]){
    const raw=[[x,a,h],[x,b+.056,.0018],[x,a,-.002]]
    site.tri(...(x>1200?raw.reverse():raw),0x948574,88,0,false)
   }
   site.fill([[1204.55,474.97],[1209.82,474.91],[1209.79,477.63],[1204.55,476.69]],.001,0xc5bdae,91,0)
   // The corner of the west lawn rolls into the side of the crossing.
   const rim=[]
   jwPavedYard(site,0,0,0).edge([[1110.16,489.16,0],[1109.31,489.34,.405],
    [1107,489.82,.405],[1106.68,489.91,.405],[1106.25,490.16,.405],
    [1105.49,490.8,.14],[1105.18,491.18,0]],1,false,0,rim)
   rim.push([1105.11,490.61,.003],[1104.74,489.22,.104],[1104.6,488.76,.104],
     [1104.224,487.38,.003],[1104.31,487.47,.003],[1105.71,487.19,.098],
     [1108.04,486.72,.098],[1109.47,486.43,.003],[1109.76,486.27,.003])
   for(let j=0;j<rim.length;j++)site.tri(rim[j],rim[(j+1)%rim.length],[1107.17,488.43,.112],0x89b653,91,6)
  }
  // Cap the median right up to the inner edge of its two kerbs.
  const cap=current.driveDivider,a=cap[0],b=cap[cap.length-1]
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(cap.map(p=>new T.Vector2(p[0],p[1])),[]))
   site.tri(cap[i],cap[j],cap[k],0xc2b9aa,91,2)
  site.quad(b,a,[a[0],a[1],-.004],[b[0],b[1],-.004],0x928574,88,0,false)
  // The planted end falls toward the pedestrian crossing. Stop the shrubs
  // well short of the sight line at the zebra stripes.
  const bed=current.dividerBed,center=[864.155,423.049,.186]
  for(let i=0;i<bed.length;i++){
   const u=bed[i],v=bed[(i+1)%bed.length]
   site.tri(u,v,center,0x87b353,91,6)
   if(i===bed.length-1)site.quad(u,v,[v[0],v[1],-.004],[u[0],u[1],-.004],0x795e48,88,0,false)
  }
  for(let i=-1;i<=1;i++){
   const x=center[0]+.575*i,z=center[1]-.544*i
   at(x,z,.761,()=>bush(0,0,.73-.065*i,0x6b9645),site.level(x,z)-.05)
  }
  current.driveDivider=current.dividerBed=null
  meadow=jwMeadows(site.cover)
  if(plantPhysics)plantPhysics()
  if(plantBiology)plantBiology()
  plantAprons()
  plantFirst()
  jwLawReturns(site)
  jwWestParking(site)
  jwServiceGarden(site)
  jwCycleStands(site)
  jwCourtBankTrees(site)
  jwCourtVerge(site)
  jwAnimalVerge(site)
  jwAnimalGrove(site)
  jwAnimalNorthTrees(site)
  plantChemistry()
  jwChemistrySapling(site)
  plantSouthCourt()
  // Final verge grades and the paving index must be available before
  // placing furniture. Painted contact shadows are batched afterwards.
  current.reliefLevel=level
  if(typeof jwCampusLife==='function')jwPhase('campusLife',()=>jwCampusLife(site))
  if(current.jwLateGround){
   for(const place of current.jwLateGround)place(site)
   current.jwLateGround=null
  }
  jwGroundFlora(site)
  jwQuayLawns(site)
  jwShoreGrades(site)
  current.gardenCover=null
  f=null
 }
}

// Survey pads 410–412. Use the same datum and brick pitch as Shaohua and
// the curved esplanade. The first dry stair and the grove are a single sill.
function jwQuayPaving(site){
 const pivot=[1081.9656,744.8873,-57.892]
 at(pivot[0],pivot[1],-pivot[2]*jwDegree,()=>{
  const granite=0xbaada3,rose=0xcfa48d,slate=0x897c72,cap=0xd9c3a7
  const pitch=.4032
  const pt=(u,v,y)=>[...dot(u,v),y]
  function course(points,y,c=rose,kind=0,w=.8064,d=pitch,offset=0){
   const sx=(kind===0?.87:1.18)/w,sz=(kind===0?.58:.40)/d
   site.fill(points.map(([u,v])=>[...dot(u,v),(u+offset)*sx,v*sz]),y,c,91,kind)
  }
  function slab(a,b,v,z,h,c=granite,w=.744,d=.434){
   course([[a,v],[b,v],[b,z],[a,z]],h,c,2,w,d)
  }
  function returnFace(u,v,x,z,y,base,c){
   const l=Math.hypot(u-x,v-z)
   site.quad([...pt(u,v,y),0,0],[...pt(x,z,y),l,0],[...pt(x,z,base),l,y-base],[...pt(u,v,base),0,y-base],c,91,2,false)
  }
  // The fan at the library already covers the far edge of the forecourt.
  // Cut the new work to its angled return and to the plinth of the pier.
  const apron=.074
  course([[12.24,-145.267],[17.36,-147.116],[20.243,-113.434],
    [20.771,-113.176],[19.68,-108.612],[23.709,-102.273],[27.856,-101.382],
    [34.589,-97.869],[30.935,-97.869],[30.935,-96.606],[12.24,-96.606]],apron)
  // Stagger the warm courses around the two square rows of tree planters.
  for(let i=0,j=-96.606;j< -89.326;i++,j+=pitch){
   const z=Math.min(-89.325,j+pitch)
   course([[12.24,j],[30.935,j],[30.935,z],[12.24,z]],apron,
     i%4===1?0xcba18b:rose,0,.8064,pitch,i%2===1?pitch:0)
  }
  course([[12.24,-89.325],[18.855,-89.325],[18.855,-84.507],[12.24,-84.507]],apron)
  returnFace(18.855,-84.507,18.855,-89.325,apron,-1.341,0x867564)
  returnFace(18.855,-89.325,30.935,-89.325,apron,-1.341,0x817266)
  returnFace(12.24,-145.267,17.36,-147.116,apron,-.024,0x876d5c)
  // Granite band at the avenue edge and the walk into the first full tread.
  slab(12.24,12.598,-145.265,-84.507,.079,granite,.358,.746)
  slab(12.598,12.728,-145.265,-84.507,.079,slate,.13,.746)
  slab(12.728,30.939,-96.606,-95.969,.079,0xb8b5a8)
  slab(12.728,30.939,-96.725,-96.606,.079,0x8c8178)
  slab(12.728,18.855,-85.288,-84.507,.079,granite)
  slab(18.855,30.935,-89.892,-89.325,.079,0xb8aea0)
  slab(18.351,18.855,-89.892,-85.288,.079,0xc1b09c,.504,.829)
  // Two end stairs stand inside the shoreline cut. Cover the exposed
  // lake texture and give the landward string a closed granite cheek.
  for(const [a,b] of [[-83.59,-81.291],[-8.458,-6.046]]){
   B(12.773,(a+b)/2,-.834,1.203,b-a,.92,0x948679,6)
   slab(12.1715,13.3745,a,b,.092,0xb5ab9d,.599,.402)
   B(13.335,(a+b)/2,.08,.136,b-a,.061,0xc6b9a3,6)
  }
  slab(12.24,18.855,-84.507,-83.59,.084,0xbfb4a4,.735,.454)
  slab(12.24,18.625,-6.046,-3.91,.084,0xbfb4a4,.735,.454)
  // Cap the floating concrete plinth with paving. The corners line up with
  // the existing newels, leaving the lower oak landing visible behind it.
  slab(30.935,35.533,-97.869,-78.673,.084,0xbf9d86,.761,.391)
  slab(31.459,35.041,-97.336,-79.182,.09,0xb88671,.8955,.451)
  for(const x of [31.362,35.041])slab(x,x+.097,-97.336,-79.182,.09,slate,.097,.938)
  for(const v of [-97.411,-79.182])slab(31.362,35.138,v,v+.075,.09,0x8c7463,.945,.075)
  for(let i=0;i<3;i++){
   const z=-92.914+i*4.504
   slab(31.459,35.041,z-.118,z+.118,.095,0xc2b2a0,.8955,.236)
  }
  // Seal the joint at the submerged drums and the corner of the plaza.
  returnFace(30.935,-89.325,30.935,-84.05,.081,-1.397,0x927c66)
  site.tri(pt(34.589,-97.869,.084),pt(35.533,-97.869,.084),pt(35.563,-97.361,.056),0xbfb3a1,91,2)
  returnFace(35.533,-97.869,35.563,-97.361,.084,-.903,0xa18f79)
 })
}


// Pad 399. Carry the arc of the library across the plaza, with the two
// reflecting pools cut to the same 13 chords as their existing stone rims.
function jwLibraryApron(site){
 at(918,642,-71.824*jwDegree,()=>{
  function mark(a,r,h){
   const x=a*jwDegree
   return [...dot(r*sin(x),-r*cos(x)),h,x*41.76,r*1.43]
  }
  function band(a,b,r,R,h,H,c,v=0,n=1){
   for(let i=0;i<n;i++){
    const u=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n
    site.quad(mark(u,r,h),mark(t,r,h),mark(t,R,H),mark(u,R,H),c,91,v)
   }
  }
  const low=.022
  for(const s of [-1,1]){
   // A dark inner border follows the original plaza course. Return both
   // radial edges to the existing side paths at the corner towers.
   let ends=[0,7.16]
   for(let i=1;i<=13;i++)ends.push(7.16+(28.18-7.16)*i/13)
   ends.push(30.24,32.30,34.36)
   for(let i=0;i<ends.length-1;i++){
    const a=s*ends[i],b=s*ends[i+1],n=i===0?4:1
    band(a,b,29.405,29.928,.007,low,0xa69788,2,n)
    band(a,b,29.928,30.115,low,low,0xd5b89a,2,n)
    band(a,b,30.115,37.49,low,low,0xca9d88,0,n)
    band(a,b,37.49,37.84,low,low,0xd6b99a,2,n)
    if(i>13)band(a,b,37.84,41.46,low,low,0xca9d88)
   }
   // Small central wedge beneath the existing entrance bridge.
   const aa=7.16*s,bb=6.53*s
   // Share all four chords with both arcs; a single long chord would
   // cut across the stone rims on either side of the bridge.
   for(let i=0;i<4;i++){
    const u=i/4,v=u+.25
    site.quad(mark(aa*u,37.84,low),mark(aa*v,37.84,low),mark(bb*v,41.46,low),mark(bb*u,41.46,low),0xbe9881,91)
   }
   for(const [a,b,n] of [[0,6.53,4],[6.53,28.18,13],[28.18,34.36,3]]){
    band(a*s,b*s,41.46,41.798,low,low,0xd6b99a,2,n)
    band(a*s,b*s,41.798,46.75,low,low,0xc69a85,0,n)
    band(a*s,b*s,46.75,46.75,low,-.016,0x8c7562,2,n)
   }
   const t=34.36*s
   site.quad(mark(t,29.928,low),mark(t,46.75,low),mark(t,46.75,-.016),mark(t,29.928,-.016),0x8c7562,91,2,false)
  }
 })
}

// Match the surveyed masonry, steel and beam deck sections at both ends.
// Like jwBridgeWalk, these faces are also the walkable approach grades.
function jwSpanAprons(site){
 for(const [i,[cx,cz,angle,w,d]] of jwSurvey.bridges.entries()){
  if(i>=8)continue
  const arch=i===0||i===1||i===5,white=i===4,len=jwApproach(i)
  const edge=arch?d*.258:white?4.156:d/2
  const height=arch?.138:white?.158:.132,top=arch?.284:.301
  const road=arch?0x696c72:white?0x74777c:0x908e87
  // Use the same asphalt aggregate on deck and ramp. Its top stays at
  // exactly the surveyed height, underneath the paint and ironwork.
  const deck=(u,v,h=height)=>[...jwWorld(cx,cz,angle,u,v),h]
  const half=w*.5
  site.quad(deck(-half,-edge),deck(half,-edge),deck(half,edge),deck(-half,edge),road,91,1)
  if(!arch&&!white)for(const s of [-1,1]){
   const v=edge*s,l=half*s
   site.quad(deck(l,v),deck(-l,v),deck(-l,v,height-.03),deck(l,v,height-.03),0x837d73,91,1,false)
  }
  if(i===1)continue
  for(const end of [-1,1])for(const side of [-1,1]){
   const sign=end*side
   const p=(t,v,h)=>[...jwWorld(cx,cz,angle,end*(w/2+t),side*v),h,t,v]
   function quad(a,b,c,e,col,kind=91,v=1,solid=true){
    if(kind===91&&v===1)site.quad(a.slice(0,3),b.slice(0,3),c.slice(0,3),e.slice(0,3),col,kind,v,solid)
    else site.quad(a,b,c,e,col,kind,v,solid)
   }
   function edgeFace(a,b,h,k,dir,col){
    const c=[b[0],b[1],k,b[3],b[4]],e=[a[0],a[1],h,a[3],a[4]]
    if(Math.abs(a[2]-h)<1e-6||Math.abs(b[2]-k)<1e-6){
     if(Math.abs(a[2]-h)>=1e-6)site.tri(dir>0?a:b,dir>0?b:a,e,col,89,1,false)
     if(Math.abs(b[2]-k)>=1e-6)site.tri(dir>0?a:b,dir>0?b:a,c,col,89,1,false)
     return
    }
    if(dir>0)quad(a,b,c,e,col,89,1,false)
    else quad(b,a,e,c,col,89,1,false)
   }
   const toe=.007,walk=white?.036:i===5?.021:.018
   let last
   for(const x of [0,.076,.125,len]){
    const t=x/len,h=height+t*(toe-height),y=top+t*(walk-top)
    const seal=x===.125,trim=arch||white
    const row=[p(x,0,h),p(x,edge-.156,h),p(x,edge,h-.001)]
    if(trim)row.push(p(x,edge,y-.012),p(x,edge+.021,y),p(x,edge+.144,y),p(x,d*.5,y))
    if(last){
     // A single flexible joint crosses the driving lane near the abutment.
     quad(last[0],row[0],row[1],last[1],seal?0x57544f:x===len?0x8a8b8a:road,seal?6:91)
     quad(last[1],row[1],row[2],last[2],trim?0x817d77:0x7d7a72,89,0)
     if(trim){
      edgeFace(last[3],row[3],last[2][2],row[2][2],sign,0x80786c)
      quad(last[3],row[3],row[4],last[4],0xd0c4b3,89,2)
      quad(last[4],row[4],row[5],last[5],arch?0x827c72:0xaca296,89,3)
      quad(last[5],row[5],row[6],last[6],0xbeb6a6,91,2)
     }
     const a=trim?6:2
     edgeFace(last[a],row[a],-.052,-.052,-sign,0x8c8276)
    }
    last=row
   }
   edgeFace(last[0],last[2],-.03,-.03,sign,0x5b5956)
   if(arch||white)edgeFace(last[3],last[6],-.036,-.036,sign,0x8f8579)
   if(i===0&&end<0&&side<0){
    // The curved service lane and the diagonal cut of the zebra leave a
    // wedge of exposed survey texture beside the western stop line.
    quad(p(2.13,3.26,toe),p(2.13,4.746,toe),p(4.692,3.662,.006),p(6.78,3.204,.006),0x8a8b8a)
   }
   if(end<0&&(i===0&&side>0||i===5&&side<0)){
    // Taper each end slab against its own curb return. A chamfer softens
    // the corner where the walk meets the cross street.
    const v=i===0?3.486:3.69,b=i===0?4.91:4.397,u=i===0?3.023:2.725
    const a=p(len,v,walk),c=p(len,b,walk),e=p(u,b,.087),f=p(u,v,.09)
    const stop=i===0?4.494:4.48,g=p(stop,v,.009)
    const n=i===0?p(4.357,4.752,.101):p(4.356,4.336,.06)
    quad(a,c,e,f,0xbeb6a6,91,2)
    quad(f,e,n,g,0xbeb6a6,91,2)
    for(const [x,z] of [[a,f],[f,g],[g,n],[n,e],[e,c]])edgeFace(x,z,-.011,-.011,sign,0x897e6f)
    // Flush asphalt fillet over the old mask at the outside of the kerb.
    quad(p(len,v-.286,.007),p(len,v,.007),p(stop,v,.006),p(stop,v-.286,.006),0x8a8b8a)
   }
   if(i===6&&end<0){
    // The dormitory gate pavement begins 2.56 m beyond the bearing. Join
    // its slab and raised kerb while leaving the crosswalk fully exposed.
    const outer=6.069,inner=4.117,k=2.56
    const a=p(0,d*.5,.132),b=p(k,inner,.071),c=p(k,outer,.071),e=p(0,outer,.132)
    quad(a,b,c,e,0xc9bcaa,91,2)
    edgeFace(c,e,-.091,-.091,sign,0x9e9182)
    edgeFace(e,a,-.45,-.45,sign,0x827769)
    const x=p(0,d*.5,.139),z=p(k,inner,.139)
    const m=p(0,d*.5-.144,.139),n=p(k,3.936,.139)
    quad(x,z,n,m,0xbbb19e,89,3)
    edgeFace(m,n,.128,0,sign,0x918579)
    edgeFace(x,z,.132,.071,-sign,0xa59b8d)
    quad(p(len,0,toe),p(k,0,.004),p(k,3.936,.004),p(len,d*.5,toe),0x8b8982)
   }
  }
 }
}

// Perimeter roads. Distances are chainages from the first point of each
// survey stroke, not screen coordinates. A break in the left-hand footway
// need not interrupt the right-hand one. 1 marks a rounded town street;
// 2 marks a dropped crossing, 3 a bridge, 4 a turn onto another arterial.
function jwRingVerge(site){
 const {hypot,min,max,sin,cos}=Math
 // Original road stationing is retained through the extensions.
 // [lead points, tail points, survey origin, start and end stations]
 const tips=[[[[261.1,1294.9],[299.1,1223.1]],[[957.5,68.1],[997.0,10.6]],-96.0417863,-46.847,1357.057],[[],[],-0.0,0,0],[[[901.1,1272.0]],[],-31.5564573,-25.123,0],[[[90.7,953.7],[127.6,929.4],[141.6,921.6],[151.6,917.0]],[],-81.4317488,-39.393,0]]
 // [road, side, tangent stations, reach, unit direction, length, stop,
 // lane width and endpoint]. Fillets share the asphalt survey vertices.
 const streets=[
  [0,-1,755.9102,764.2411,4.59,-0.8875237,-0.460762,59.5110551,13.1623997,8.4,603.2825259,508.2795676],
  [0,-1,887.4747,894.2397,4.59,-0.9130317,-0.4078886,58.2970356,13.7074802,6.7,671.7729576,399.5213054],
  [0,-1,1013.2133,1021.2778,4.59,-0.9317713,-0.3630457,60.9753691,14.0722844,7.9,737.3848993,294.8631534],
  [0,-1,1120.9495,1129.3634,4.59,-0.8701668,-0.4927573,60.8908815,13.3828678,8.4,799.3147755,197.4955764],
  [0,-1,826.8103,835.7841,4.59,-0.8635978,-0.5041814,57.5618452,13.2710163,9.0,642.7897176,445.47839],
  [3,1,-2.8357,6.8067,5.96,0.5396254,0.8419052,38.320265,16.0466985,9.0,181.6785892,945.2620312],
  [2,1,73.0507,80.3657,4.59,0.9959422,0.0899948,51.8730521,13.3518682,7.3,972.4625636,1170.8683039],
  [0,-1,1307.7034,1321.6136,7.57,-0.3928882,-0.9195862,30.3506252,21.4335892,11.8,941.3755965,46.389983],
  [2,1,750.5827,758.9156,4.59,0.8329407,0.5533623,42.2898514,13.2344873,8.4,1311.6249368,630.1016102],
  [2,1,437.3446,445.7836,4.59,0.7071068,0.7071068,58.1241774,13.4875271,8.4,1112.0,882.3],
  [2,1,296.6966,306.5712,4.59,0.9298136,0.3680309,56.9431814,14.0713539,9.5,1036.1465419,973.7568511],
  [2,1,30.4248,39.981,7.57,0.9513449,-0.3081279,55.3812316,19.557449,8.4,965.6866543,1193.9354966],
  [2,-1,22.6553,31.7545,5.96,-0.9816201,0.1908452,105.7086334,16.8804671,8.4,809.2342763,1231.1739872],
  [0,-1,-9.3467,-0.7625,5.96,-0.9638931,-0.2662895,37.9555845,15.5562554,8.4,267.9148745,1202.6928252],
  [0,-1,583.0608,589.6596,4,-0.9123587,-0.4093917,64.0956074,12.6673746,6.5,526.5218144,667.7597885]
 ]
 const openings=[
  [
   [[241.8,267.3,4],[315,338],[1233.6,1259,4]],
   [[307.5,310],[313.5,319.3],[324.2,333.2],[584.6,602.7],[1233.8,1259.7,4]]
  ],[
   [[0,39.8],[74.6,100.1,4],[193.82,198.58,2],[589.6,615,4]],
   [[0,33.4],[73.9,99.4,4],[191.85,204.2],[588.5,614,4],[723.3,737]]
  ],[
   [[184.8,204.8],[510.85,543.75],[778.65,802.9],[872.35,904.6],[1035.8,1061.8,4],[1167.5,1186]],
   [[528.7,533.55,2],[883.84,888.68,2],[1036.2,1062,4],[1167.5,1186]]
  ],[
   [[199.1,214.55],[274.6,291,4]],
   [[203.92,208.69,2],[274.1,291,4]]
  ]
 ]
 // Retain the tiled edge of the residence park, the shopfront planters,
 // the school gate lettering and the long footway opposite Songhu Road.
 // Here the sweep supplies only the missing portion at the carriageway.
 const widths=[
  [[[265,2.76],[267,1.76],[267.5,1.55],[270.5,.83],[272,.54],[279,.35],[293,.26],[315,.21],[338,1.09],[350,.83],[353,.55],[361,1.08],[367,.62],[408,.62]],[]],
  [[],[[523,2.76],[535,1.84],[554,.62],[561,.38],[567,.59],[575,2.76]]],
  [[[826,2.76],[832,2.05],[838,2.76],[848,2.76],[851.8,1.16],[862,2.26],[865,2.71],[867.72,1.11],[872.65,1.69],[904.6,1.74],[909,1.84],[912,2.76],[919,2.76],[926,.68],[951,.67],[959,1.19],[975,1.47],[978,2.76]],
   [[537.6,.25],[1041,.25]]],
  [[[214.5,.53],[230,.28],[274,.24]],[[0,.24],[273,.24]]]
 ]
 // Tie the shopfront return to the old fan of diagonally laid flags.
 // Stay below the raised rear rail and continue the old tile grid.
 const yard=jwPavedYard(site,0,0,0)
 yard.pave([[420.222,971.4],[421.116,971.672],[421.8,971.664],[422.279,971.458],
  [422.66,971.102],[423.054,970.537],[423.413,969.816],[419.81,971.24],
  [419.54,971.275],[419.325,971.241],[419.31,971.793]],0xc5bdae,0,.105)
 // Two oblique shoulders flank the narrow eastern service entrance. They
 // terminate where the lane surface starts. Keep the two walks accessible.
 const limestone=0xc5bdae
 yard.pave([[1296.55,562.1,.012],[1295.19,561.23,.029],[1295.65,562.64,.034],
  [1295.62,562.95,.034],[1295.38,563.15,.042],[1291.89,564.25,.092],
  [1288.85,568.89,.009],[1289.22,568.84,.008],[1291.71,568.29,.007],[1292.7,567.972,.007]],limestone)
 yard.pave([[1285.8,574.52,.01],[1285.14,574.51,.026],[1282.69,578.2,.097],
  [1285.13,578.31,.059],[1285.91,578.28,.017],[1288.61,574.19,.009]],limestone)
 yard.pave([[1284.42,580.59,.011],[1281.27,580.37,.064],[1281.16,580.51,.071],[1283.39,582.07,.028]],limestone)
 yard.edge([[1285.91,578.28,0],[1286.83,576.89,.65],[1287.69,575.58,.65],[1288.61,574.19,0]],-1,false,0)
 yard.edge([[1292.724,567.96,0],[1293.77,566.35,.68],[1295.31,563.99,.68],[1296.56,562.09,0]],-1,false,0)
 // Return the two short strips between the Xuedelu pavement and the
 // dropped slabs at Gate 3. The level falls towards both crossing ends.
 yard.pave([[934.238,1039.29,.092],[933.749,1041.1,.077],[936.272,1041.95,.013],[936.774,1040.15,.031]],limestone)
 yard.pave([[930.664,1052.53,.084],[930.177,1054.33,.096],[932.623,1055.16,.011],
  [932.79,1054.38,.01],[933.067,1053.34,.01]],limestone)
 const corners=[]
 const colours=[0x918d86,0x9d998f,0xdcd8cd,0xc6bfb3,0x928a80,0xc5bdaa,0x948f82,0xb4ada0,0x837e76]
 // The ring spans have a straight deck and two separate raised walks.
 // Bridge supports, safety rails and painted lane stripes retain their
 // measured positions. Only the wearing surfaces meet the new approaches.
 for(const [x,z,a,w,d] of jwRingCrossings){
  const width=d/2-2.385
  const pt=(s,r,h,t=r)=>[...jwWorld(x,z,a,s,r),h,s,t]
  function band(u,v,l,r,y,h,col,k,n=0,bearing=true,t=0,q=r-l){
   site.quad(pt(u,l,y,t),pt(v,l,y,t),pt(v,r,h,q),pt(u,r,h,q),col,k,n,bearing)
  }
  const e=w/2
  band(-e,e,-width,width,.155,.155,0x848684,91,1)
  for(const s of [-1,1]){
   const p=s*width,b=s*(width+.18),r=s*d*.5
   band(e*s,-e*s,p,p,.136,.256,0x928f85,89,1,false)
   band(-e,e,p,b,.256,.256,0xd1c9b9,89,3)
   band(-e,e,b,r,.256,.256,0xc5bdaa,91,0,true,0,2.32)
   const u=(e-.139)*s
   band(u-.058,u+.058,-width,width,.159,.159,0x545659,6,-48,false)
   band(u-.012,u+.012,-width,width,.163,.163,0x919391,6,-48,false)
  }
 }
 // Stop the broken yellow stripe before the zebra bars, cross streets
 // and deck joints. Use the same 5.3 m paint length and 9.55 m pitch as
 // the plan. Split a dash at a bend instead of cutting across its corner.
 const blanks=[
  [[254.52,9.3],[328.7,3.88],[586.6,3.88],[1246.54,9.58]],
  [[86.99,9.58],[196.2,3.88],[601.89,9.64]],
  [[531.2,3.88],[886.3,3.88],[1048.93,9.61]],
  [[206.3,3.85],[286.96,9.81]]
 ]
 // Drainage inlets just clear of the gate approaches and bridge mouths.
 const drains=[
  [[-1,572],[1,571],[1,612],[-1,605],[1,880],[1,1028]],
  [[1,177],[-1,183],[1,212],[-1,209],[1,431.8],[-1,414.7]],
  [[-1,180],[1,179],[-1,212],[1,208],[-1,554],[1,514],[-1,578],
   [1,671],[-1,808],[-1,844],[1,868],[1,897],[-1,918]],
  [[-1,184],[1,191]]
 ]
 const bridges=[[],[[137.621,0]],[[161.19,1],[625.742,2],[1093.788,3]],[]]
 for(const [id,[type,width,line]] of jwSurvey.old.entries()){
  if(type!==2||!openings[id])continue
  const [lead,tail,origin,first,lastStation]=tips[id]
  const path=[...lead,...line,...tail]
  const half=width/2,dirs=[],knots=[origin]
  for(let i=1;i<path.length;i++){
   const dx=path[i][0]-path[i-1][0],dz=path[i][1]-path[i-1][1],len=hypot(dx,dz)
   dirs.push([dx/len,dz/len]);knots.push(knots[i-1]+len)
  }
  const length=lastStation||knots[knots.length-1]
  const stations=path.map(([x,z],j)=>{
   const [a,b]=dirs[max(0,j-1)],[c,d]=dirs[min(j,dirs.length-1)]
   const t=1+a*c+b*d
   return [x,z,-(b+d)/t,(a+c)/t]
  })
  function at(m,s){
   let k=1
   while(knots[k]<m&&k+1<knots.length)k++
   const a=stations[k-1],b=stations[k],f=(m-knots[k-1])/(knots[k]-knots[k-1])
   const value=j=>a[j]+(b[j]-a[j])*f
   const nx=value(2)*s,nz=value(3)*s
   return [value(0)+half*nx,value(1)+half*nz,nx,nz]
  }
  const avoid=blanks[id].slice(),ramp=[]
  const approach=4.65,marks=knots.slice()
  for(const [m,j] of bridges[id]){
   const [x,z,a,w]=jwRingCrossings[j]
   avoid.push([m,w/2+.25])
   for(const sign of [-1,1]){
    const hit=m+sign*w/2,start=hit+sign*approach
    marks.push(start)
    ramp.push([hit,sign,at(start,1),jwWorld(x,z,a,sign*w/2,0),jwWorld(0,0,a,0,1)])
   }
  }
  marks.sort((a,b)=>a-b)
  function stripe(t){
   const [x,z,nx,nz]=at(t,1)
   for(const [hit,s,p,b,n] of ramp){
    const q=(t-hit)*s/approach
    if(q<0||q>1)continue
    return [-.214,.214].map(r=>[q*(p[0]-(half+r)*p[2])+(1-q)*(b[0]-r*n[0]),
     q*(p[1]-(half+r)*p[3])+(1-q)*(b[1]-r*n[1]),.163-.15*q])
   }
   return [-.214,.214].map(r=>[x-(half+r)*nx,z-(half+r)*nz,.013])
  }
  let index=1
  for(let m=Math.ceil(first/9.55)*9.55;m<length;m+=9.55){
   let a=m,b=min(length,m+5.3)
   for(const [cut,r] of avoid)if(a<cut+r&&b>cut-r){
    if(a<cut-r)b=cut-r
    else a=cut+r
   }
   if(b-a<.48)continue
   while(marks[index]<a)index++
   let p=stripe(a)
   while(a<b){
    const e=min(marks[index],b),q=stripe(e)
    if(e-a>.001)site.quad(p[0],q[0],q[1],p[1],0xe8bd65,6,-48,false)
    if(e===marks[index])index++
    p=q;a=e
   }
  }
  // Two retaining bands and inset slots lie inside the channel. These
  // are deliberately shorter than a joint, and never interrupt the walk.
  for(const [s,m] of drains[id]){
   const [x,z,nx,nz]=at(m,s)
   const pos=(u,v,h)=>[x+v*nx+u*nz,z+v*nz-u*nx,h]
   function bar(u,v,l,r,h,k){
    site.quad(pos(u,l,h),pos(v,l,h),pos(v,r,h),pos(u,r,h),k,6,-48,false)
   }
   bar(-.345,.345,-.286,-.004,.012,0x383f43)
   bar(-.331,.331,-.275,-.251,.016,0x737574)
   bar(-.331,.331,-.042,-.016,.016,0x737574)
   for(let j=-4;j<=4;j++)bar(j*.077-.017,j*.077+.017,-.255,-.04,.017,0x787978)
  }
  for(const side of [-1,1]){
   const events=openings[id][side<0?0:1].map(a=>a.slice()),tapers=widths[id][side<0?0:1]
   for(const [road,s,a,b,...arm] of streets)if(id===road&&side===s)events.push([a,b,1,...arm])
   for(const [mid,j] of bridges[id]){
    const [x,z,a,w,d]=jwRingCrossings[j]
    events.push([mid-w/2,mid+w/2,3,j])
   }
   events.sort((a,b)=>a[0]-b[0])
   function limit(m){
    if(!tapers.length)return 2.76
    let a=[tapers[0][0]-2,2.76]
    if(m<=a[0])return 2.76
    for(let i=0;i<=tapers.length;i++){
     const b=tapers[i]??[a[0]+2,2.76]
     if(m<=b[0])return a[1]+(b[1]-a[1])*(m-a[0])/(b[0]-a[0])
     a=b
    }
    return 2.76
   }
   // Cross section from the drainage channel to the rear of the walk.
   // The two saw-cut rims have separate risers, chamfers and top faces.
   function row(m,frame,drop=1,w=limit(m),bridge=false){
    const [x,z,nx,nz]=frame
    const base=bridge?.155:.009,top=bridge?.256:.142*drop+base
    const a=.18,back=max(a+.012,w-min(.164,(w-a)*.43)),b=bridge?top:base+drop*.124
    const c=bridge?top:base+drop*(w<1.49?.076:.102),d=bridge?top:base+drop*(w<1.49?.076:.126)
    const v=[[-.298,bridge?base:.006],[0,bridge?base:.009],[0,top-.016*drop],[.018,top],[a,top],[a,b],[back,c],[back,d],[w,d],[w,-.008]]
    return v.map(([r,h],i)=>[x+nx*r,z+nz*r,h,m/1.016,r])
   }
   function join(p,q){
    // The two returned ends are swept in opposite directions. Orient the
    // vertical riser toward the gutter regardless of the traversal order.
    const sign=(q[0][0]-p[0][0])*(p[1][1]-p[0][1])-(q[0][1]-p[0][1])*(p[1][0]-p[0][0])
    for(let i=0;i<9;i++){
     const a=p[i],b=q[i],c=q[i+1],d=p[i+1],vertical=i===1||i===4||i===6||i===8
     const tile=i===5,k=tile?91:89,v=tile?0:i>5?i===7?3:4:i
     const uv=(p,j)=>tile?[p[0],p[1],p[2],p[3]*1.016,j?max(.014,(p[4]-.18)*.96):0]:p
     // A kerb that reaches the crossing has a triangular end, and a
     // flush pair of rows has no vertical surface to emit at all.
     if(vertical&&(a[2]===d[2]||b[2]===c[2])){
      if(a[2]!==d[2])site.tri(sign>0?d:a,b,sign>0?a:d,colours[i],k,v,false)
      if(b[2]!==c[2])site.tri(a,sign>0?c:b,sign>0?b:c,colours[i],k,v,false)
      continue
     }
     if(sign>0)site.quad(uv(d,1),uv(c,1),uv(b,0),uv(a,0),colours[i],k,v,!vertical)
     else site.quad(uv(a,0),uv(b,0),uv(c,1),uv(d,1),colours[i],k,v,!vertical)
    }
   }
   function paint(p,q){
    function line(r,g,y,w=.265){
     const end=(f,h,u)=>[f[0][0]+(f[1][0]-f[0][0])*(1+u/.298),f[0][1]+(f[1][1]-f[0][1])*(1+u/.298),h]
     site.quad(end(p,r,y-w/2),end(p,r,y+w/2),end(q,g,y+w/2),end(q,g,y-w/2),0xd5d2c5,6,-48,false)
    }
    line(max(.012,p[0][2]+.007),max(.012,q[0][2]+.007),-1.17)
   }
   function foot(e,dir){
    const t=e[dir<0?0:1]
    if(e[2]===3)return t+dir*approach
    if(e[2]===1)return t+dir*e[3]
    return t
   }
   function link(e,dir){
    const t=foot(e,dir),q=at(t,side)
    if(e[2]===4){
     const [x,z,nx,nz]=q
     corners.push({id,m:t,x,z,nx,nz,tx:-nz*side*dir,tz:nx*side*dir,w:limit(t),row,join})
     return
    }
    if(e[2]===3){
     // Fit the two edges of each abutment to the straight bridge even
     // though the approach and the waterway meet on a shallow curve.
     const [x,z,a,w,d]=jwRingCrossings[e[3]],u=dir*w/2
     const l=jwWorld(x,z,a,u,side*(d/2-2.385)),n=jwWorld(0,0,a,0,side)
     const fit=limit(t)<.5
     const start=row(t,q,1,fit?2.385:limit(t))
     const end=row(t-dir*approach,[...l,...n],1,2.385,true)
     // Opposite the main gate the retained walk is already paved. Fan the
     // ramp over its entire width, merging into the old slab at its height.
     if(fit)for(let i=5;i<9;i++){
      const v=start[i]
      v[2]=min(.061,max(.049,site.level(v[0],v[1])+.002))
     }
     join(start,end);paint(start,end)
     const p=[q[0]-q[2]*half,q[1]-q[3]*half,.003],r=[...jwWorld(x,z,a,u,0),.155]
     // Use the same metre scale on both halves of the ramp. Reusing the
     // kerb coordinates here would squeeze metres of texture into a pixel.
     const paving=p=>p.slice(0,3)
     site.quad(paving(p),paving(r),paving(end[0]),paving(start[0]),0x8a8b8a,91,1)
     return
    }
    if(e[2]===1){
     const [lo,hi,,radius,dx,dz,length,stop,width,ex,ez]=e
     const [cx,cz]=at(dir<0?lo:hi,side)
     const sign=-dir*side,nx=-sign*dz,nz=sign*dx
     const tx=ex+nx*width*.5,tz=ez+nz*width*.5
     const along=(tx-cx)*dx+(tz-cz)*dz
     const px=tx-(along-radius)*dx,pz=tz-(along-radius)*dz
     const w=width<7?1.07:1.68,f=limit(t)
     // Follow the same two tangents and seven stations as the asphalt.
     // Retain the low inside apron at the pedestrian crossing.
     let m=t,prior=row(t,q)
     for(let j=1;j<=7;j++){
      const a=j/7,b=1-a
      const x=q[0]*b*b+2*b*a*cx+px*a*a,z=q[1]*b*b+2*b*a*cz+pz*a*a
      const u=q[2]*b+nx*a,v=q[3]*b+nz*a,n=hypot(u,v)
      m-=dir*hypot(x-prior[1][0],z-prior[1][1])
      const g=1-max(0,min(1,(a-.64)/.36))
      const next=row(m,[x,z,u/n,v/n],g,min(f*b+w*a,2.76-3.56*a*b))
      join(prior,next);prior=next
     }
     const span=along-radius
     let step=0
     for(const d of [1.28,2.84,span-2,span]){
      if(d<=step+.01||d>span)continue
      const foot=row(m-dir*d,[tx-dx*(span-d),tz-dz*(span-d),nx,nz],d<=1.28||d===span?0:1,w)
      join(prior,foot);prior=foot;step=d
     }
     if(dir>0&&width>7){
      // Keep paint on the side road only. The first dash is set back
      // from the transverse stop bar by a complete blank interval.
      function mark(u,v,width,col){
       const point=(a,b)=>[ex-dx*a-dz*b,ez-dz*a+dx*b,.012]
       site.quad(point(u,-width),point(u,width),point(v,width),point(v,-width),col,6,-48,false)
      }
      const hold=length-stop-2.4
      if(hold>2.2)mark(hold,hold+.28,width*.443,0xe2dfd4)
      for(let j=hold-4.2;j>1;j-=9.8)mark(j,max(.17,j-4.2),.164,0xe8bd65)
     }
    }
   }
   let last=null
   for(const e of [...events,[length,length]]){
    const from=last?foot(last,1):first,to=foot(e,-1)
    const reserve=1.72
    if(to-from>.06){
     const cuts=[from,to,...knots]
     if(tapers.length)cuts.push(tapers[0][0]-2,...tapers.map(p=>p[0]),tapers[tapers.length-1][0]+2)
     if(!last||last[2]!==1&&last[2]!==3&&last[2]!==4)cuts.push(from+reserve)
     if(e[2]!==1&&e[2]!==3&&e[2]!==4)cuts.push(to-reserve)
     function factors(p,t){
      if(p&&(p[2]===1||p[2]===3||p[2]===4))return 1
      const tile=p&&id===2&&side===-1&&p[0]===872.35
      return max(tile?.41:0,min(1,t/reserve))
     }
     let prev,m0
     for(const m of cuts.sort((a,b)=>a-b)){
      if(m<from||m>to||prev&&m<m0+.002)continue
      const state=min(factors(last,m-from),factors(e,to-m)),f=row(m,at(m,side),state)
      if(prev){join(prev,f);paint(prev,f)}
      prev=f;m0=m
     }
     if(last)link(last,1)
     link(e,-1)
    }
    if(id===2&&side<0&&e[0]===872.35){
     for(const [a,b] of [[872.35,878.87],[895.1,904.6]])paint(row(a,at(a,side)),row(b,at(b,side)))
    }
    if(e[2]===2){
     const p=row(e[0],at(e[0],side),0),q=row(e[1],at(e[1],side),0)
     join(p,q)
    }
    last=e
   }
  }
 }
 // At T and cross junctions, join the two kerb tangents with a shared
 // quadratic return. Its inner bank narrows at the village shop windows.
 while(corners.length){
  const p=corners.pop()
  let next=-1,d=13
  for(let i=0;i<corners.length;i++){
   const q=corners[i],gap=hypot(q.x-p.x,q.z-p.z)
   if(q.id!==p.id&&gap<d){next=i;d=gap}
  }
  if(next<0)continue
  const q=corners.splice(next,1)[0]
  const det=p.tx*q.tz-p.tz*q.tx
  const r=((q.x-p.x)*q.tz-(q.z-p.z)*q.tx)/det
  const x=p.x+p.tx*r,z=p.z+p.tz*r
  let prev,m=p.m
  for(let j=0;j<=6;j++){
   const t=j/6,u=1-t
   const a=p.x*u*u+x*2*u*t+q.x*t*t,b=p.z*u*u+z*2*u*t+q.z*t*t
   const dx=p.nx*u+q.nx*t,dz=p.nz*u+q.nz*t,l=hypot(dx,dz)
   const f=[a,b,dx/l,dz/l]
   if(prev)m+=hypot(a-prev[1][0],b-prev[1][1])
   // A quadratic centre line tightens at its midpoint. Reduce the width of
   // the backing there so that none of the segment ends folds over itself.
   const now=p.row(m,f,1,min(p.w*u+q.w*t,2.76-1.35*u*t))
   if(prev)p.join(prev,now)
   prev=now
  }
 }
}

// Replace the square-cut look of the natural shores with a grass brow,
// damp earth, narrow stone cap and a darker splash course. The old vertical
// wall remains behind these faces at the deck and bridge cutouts.
function jwShoreGrades(site){
 const {min,max,hypot,abs,sin}=Math
 const mathBank=[],moonBank=[]
 for(let j=0;j<2;j++){
  const loop=current.jwBanks[j],depth=j?jwLotusY:jwLakeY
  // The two sports bridges share a narrow canal. Sample its short
  // remaining bank between the posts and end the rim close to the rail.
  const returns=(x,z)=>x>464&&x<540&&z>892&&z<990||x>546&&x<591&&z>917&&z<964
  // The inner bank runs from West Bridge past the three sports grounds.
  // Continue around the short peninsula opposite the volleyball gate.
  const west=jwSurvey.bridges[2],endZ=west[1]+west[4]*.5
  const sports=(x,z)=>x>539&&x<646&&z>endZ&&z<918&&x+.5*z>978
  // The upper canal connects the three arch bridges north of Sun Lake.
  // A signed distance to the actual bridge face controls every profile.
  const brook=(x,z)=>!j&&x>870&&x<1004&&z>390&&z<554&&abs((x-942)*.809-(z-468)*.588)<26
  // The western arm runs from the pitches to Gate 4. Continue round
  // the lawn by the glasshouse and join both faces of the arch bridge.
  const arm=(x,z)=>!j&&x>510&&x<985&&z>139&&z<893&&(z<=endZ||x+.5*z<972)&&x+.5*z<1101
  const channel=(x,z)=>brook(x,z)||arm(x,z)
  function faceAt(x,z){
   const id=arm(x,z)?z<312?8:x>831&&z<464?5:2:x<915?5:x>970?1:0
   const [cx,cz,a,,d]=current.jwBridges[id]
   const c=Math.cos(a*jwDegree),s=sin(a*jwDegree),v=(z-cz)*c-(x-cx)*s
   const dir=id===8?1:id===1?-1:v>0?1:-1
   return {gap:dir*v-.5*d,dx:-s*dir,dz:c*dir}
  }
  const active=(x,z)=>j||sports(x,z)||returns(x,z)||x>555&&x<908&&z>936&&z<1078||x>1001&&x<1210&&z>547&&z<748
  const live=(x,z)=>channel(x,z)?faceAt(x,z).gap>.028:active(x,z)&&!jwBridge(x,z,returns(x,z)?1.23:sports(x,z)?-.15:-1.4)
  const ring=[]
  for(let i=0;i<loop.length;i++){
   const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length],l=hypot(u-x,v-z)
   if(l<.018)continue
   // Tighten the samples where the service road doubles back.
   const stride=x<890&&x>883&&z>415&&z<430?.288:1.414
   const spacing=brook(x,z)||brook(u,v)?stride:returns(x,z)||returns(u,v)?1.074:
    arm(x,z)||arm(u,v)?z>650&&z<744?.853:3.271:0
   const n=spacing?Math.ceil(l/spacing):active(x,z)||active(u,v)?Math.ceil(l/3.46):1
   for(let k=0;k<n;k++)ring.push([x+(u-x)*k/n,z+(v-z)*k/n])
  }
  const size=ring.length
  let station=0
  function section(i){
   const [x,z]=ring[i%size],[a,b]=ring[(i+size-1)%size],[u,v]=ring[(i+1)%size]
   const l=hypot(x-a,z-b),r=hypot(u-x,v-z)
   if(i)station+=l
   if(!live(x,z))return null
   const end=!live(a,b)||!live(u,v)
   const sx=(x-a)/l,sz=(z-b)/l,tx=(u-x)/r,tz=(v-z)/r
   // Limit the mitre when a dense curve or a short return would fold.
   const den=max(.03,1+sx*tx+sz*tz)
   const m=min(1,.32*min(l,r)*den/max(.001,abs(sx*tz-sz*tx)),1.4*Math.sqrt(.5*den))
   const nx=-(sz+tz)*m/den,nz=(sx+tx)*m/den
   const deck=hypot(x-765.019,z-975.693)<7.07
   const quay=x>999&&x<1036&&z>579&&z<681||x>1066&&x<1107&&z>700
   const crossing=returns(x,z)&&jwDeck(x,z,-4.348)>=0
   const pivot=end||deck||quay||jwBridge(x,z,crossing?-.696:-3.11)
   const open=t=>site.cover(x-t*nx,z-t*nz)>=0
   const abutment=sports(x,z)&&z<endZ+3.45
   const river=channel(x,z)?faceAt(x,z):null
   const soft=!!river||(!pivot||abutment)&&open(.32)&&open(.93)&&(crossing||jwGrass(x-1.38*nx,z-1.38*nz))
   // The outside and inside of the hairpin cannot use the same mitre.
   // Preserve the short wet toe and carry the grass over the old bank line.
   const turn=sports(x,z)&&soft&&m<.94
   const scale=j?.71:turn?.887:1
   const crest=.096+.022*sin(x*.697-z*.523)+.013*sin(station*.42)
   let blend=1
   if(river)blend=min(1,max(0,(river.gap-.11)/2.13))
   if(soft&&crossing){
    // Taper each shoulder over the last three metres, not in one abrupt
    // mesh segment. A short stone return continues beneath the masonry.
    for(const id of [3,6,7]){
     const [cx,cz,a,w,d]=jwSurvey.bridges[id],[u,v]=jwLocal(x,z,cx,cz,a)
     blend=min(blend,max(0,(max(abs(u)-w/2,abs(v)-d/2)-.37)/3.37))
    }
   }
   const width=soft?.167+blend*(scale*(1.132+.161*sin(station*.137)+.093*sin(x*.835))-.167):end?.059:.167
   let rise=river? .058+.039*blend+.016*sin(x*.516-z*.231)+.017*sin(station*.46):soft?crest:end?.007:.032
   const ledge=soft?max(depth+.213,depth*(.758+.082*sin(station*.219)+.058*sin(z*.7-x*.62))):depth*.667
   const reach=turn?max(1.376,1.002/m):1.376
   let land=soft&&open(1.42)?reach:soft?.927:end?.025:.069
   if(river){
    // One service lane almost meets the canal. Cut the crown to the
    // measured road edge, including its tight reverse bend at the gate.
    const free=t=>open(t)&&jwKerbLevel(x-t*nx,z-t*nz)<.041
    land=1.451
    if(!free(land+.047)){
     let a=0,b=land+.047
     for(let i=0;i<8;i++){
      const t=(a+b)*.5
      if(free(t))a=t
      else b=t
     }
     land=max(.024,a-(jwKerbLevel(x-b*nx,z-b*nz)>.041?.003:.031))
    }
    // The foot of the east ramp is flush with the carriageway.
    // Keep the same dry width here even where the kerb falls to zero.
    if(x>954&&x<961&&z>463)land=min(land,.389+.074*river.gap)
    rise=min(rise,.021+land*.112)
   }
   // Trim the sloping section to the bridge face. Project along the
   // survey line, so both the grass cap and the submerged toe end together.
   // Two surveyed vertices only 37 cm apart form a sharp point.
   // Contract the dry skirt towards the peninsula axis before its mitres
   // cross. The wet side continues to follow both survey vertices.
   const pt=abs(x-832.11)<2&&z>348&&z<352?
    (k,y)=>k<0?[x+(x-832.11)*k*.52,z+(z-352.57)*k*.52,y,station,y]:
     [x+k*nx,z+k*nz,y,station,y]:
    river&&end?(k,y)=>{
    // Move parallel to the survey edge, closing even the submerged toe
    // against the skewed arch fascia without extending into the stream.
    const first=!live(a,b),vx=first?sx:tx,vz=first?sz:tz
    const t=(.026-river.gap-k*(nx*river.dx+nz*river.dz))/(vx*river.dx+vz*river.dz)
    return [x+k*nx+t*vx,z+k*nz+t*vz,y,station,y]
   }:abutment&&end?
    (k,y)=>[x+((endZ+.012-z)*sx-k)/sz,endZ+.012,y,station,y]:
    (k,y)=>[x+k*nx,z+k*nz,y,station,y]
   return {soft,row:[
    pt(-land,turn||river?-.002:-.023),pt(-land*.47,rise),pt(.012,rise*.726),
    pt(width*.32,ledge*.242),pt(width*.715,ledge*.807),
    pt(width*.849,ledge),pt(width,ledge-.009),
    pt(width+.017,ledge-.118),pt(width+.027,depth+.069),pt(width+.038,depth-.027)
   ]}
  }
  let prev
  for(let i=0;i<=size;i++){
   const cur=section(i)
   if(prev&&cur){
    const a=prev.row,b=cur.row,soft=prev.soft||cur.soft
    const strip=(i,c,k=91,v=1,solid=false)=>{
     const q=[a[i],a[i+1],b[i+1],b[i]]
     if(v===6)for(let n=0;n<4;n++)q[n]=q[n].slice(0,3)
     site.quad(...q,c,k,v,solid)
    }
    if(soft){
     strip(0,0x90b95a,91,6,true)
     strip(1,0x80a951,91,6,true)
     strip(2,0x679048,91,6)
     strip(3,0x577741,91,6)
     strip(4,0x645d42,91,5)
    }else{
     strip(0,0xc1b8a9,89,3,true)
     strip(1,0xb6ac95,89,3,true)
     strip(2,0x9e9381,91,2)
     strip(3,0x897f70,91,2)
     strip(4,0x796f62,91,2)
    }
    strip(5,soft?0xa9a48e:0xb6aa91,89,3)
    strip(6,0x8d8878,89,2)
    strip(7,0x716d5c,91,2)
    strip(8,0x494f3f,89,2)
    // Short sedges grow in patches below the taller cattails, never on
    // a jetty return. Their feet lie on the same two triangles as the bank.
    const [x,z]=a[2],phase=sin(x*.52-z*.613)+.74*sin(z*.318+x*.241)
    if(brook(x,z)&&prev.soft&&cur.soft)jwBrookRushes(site,a,b)
    if(!j&&x>1012&&x<1029&&z>551&&z<578&&prev.soft&&cur.soft)jwNorthBridgeReeds(a,b)
    if(!j&&x>1037&&x<1104&&z>584&&z<611&&prev.soft&&cur.soft)mathBank.push([a,b])
    if(!j&&x>653.5&&x<761.5&&z>950&&z<977&&prev.soft&&cur.soft)moonBank.push([a,b])
    // Low growth stays in pockets along the quieter reaches. Keep the
    // gate crossings, ramp ends and trampled bank open to the water.
    if(arm(x,z)&&x+.5*z<972&&z>726&&z<894&&prev.soft&&cur.soft)jwWestBrush(site,a,b)
    const low=arm(x,z)&&!brook(x,z)&&phase>.551&&abs(z-694)>14&&
     (x+.5*z<972&&z>542||x<832&&z>354&&z<654||x>841&&x<873&&z>353&&z<400)
    const reed=low||j||x>630&&x<789&&z>952&&z<1028||x>1030&&x<1187&&z>565&&z<621
    if(reed&&prev.soft&&cur.soft&&phase>.126){
     for(let g=0;g<(phase>.84?2:1);g++){
      const t=.471+.366*sin(x*.717+g*2.61),f=.551+.294*sin(z*1.13+g*4.61),m=min(t,f)
      const atRoot=k=>a[3][k]*(1-max(t,f))+a[4][k]*(f-m)+b[4][k]*m+b[3][k]*(t-m)
      const X=atRoot(0),Z=atRoot(1),Y=atRoot(2)-.042
      for(let n=0;n<3;n++){
       const a=x+3*g+n*2.4,h=.369+.172*phase+.123*sin(a*4.51)
       jwReedBlade(X,Z,Y,h,.047,.11+n*.209,a,n%2===1?0x5a8440:0x7d9b47)
      }
     }
    }
   }else if(prev||cur){
    // Close the whole section down to the submerged toe. Quads with
    // matching end heights would fold back across the stone lip.
    const q=(prev||cur).row,heel=[q[2][0],q[2][1],q[q.length-1][2]]
    for(let k=2;k<q.length-1;k++){
     if(prev)site.tri(q[k],q[k+1],heel,0x857968,91,2,false)
     else site.tri(heel,q[k+1],q[k],0x857968,91,2,false)
    }
   }
   prev=cur
  }
 }
 jwMathBank(site,mathBank)
 jwMoonRail(site,moonBank)
}

// East bank of the north bridge on Sun Lake. The high reeds stop at
// the masonry return below the maths building, before its chain rail.
function jwNorthBridgeReeds(a,b){
 const {sin,cos,min,max}=Math
 const d=b[2][3]-a[2][3],n=Math.ceil(d/.427)
 const blade=(x,z,y,h,w,pitch,angle,c,k=38)=>{
  const r=h*sin(pitch),dx=cos(angle)*r,dz=-sin(angle)*r,dy=h*cos(pitch)
  B(x+.5*dx,z+.5*dz,y+.5*(dy-h),w,w*.382,h,c,k,-pitch,angle)
  return [x+dx,z+dz,y+dy]
 }
 for(let i=0;i<n;i++){
  const p=a[2][3]+(i+.5)*d/n,t=(i+.5+.203*sin(p*6.39))/n
  // The same diagonal as the sloping bank. Each clump reaches from
  // the damp shelf above the coping to the water immediately below.
  const f=.51+.431*sin(3.317*p),m=min(t,f)
  const point=(j,k)=>a[j][k]*(1-max(t,f))+b[j][k]*(t-m)+a[j+1][k]*(f-m)+b[j+1][k]*m
  const x=point(4,0),z=point(4,1),g=point(4,2)-.042
  const w=.078+.342*f,u=point(6,0)+w*(x-point(2,0)),v=point(6,1)+w*(z-point(2,1)),y=jwLakeY-.057
  const rim=min(1,(z-552.3)*.241,(578-z)*.194)
  const mass=max(.21,rim*(.959+.144*sin(.863*p)+.103*sin(2.318*p)))
  const r=.5+.5*sin(p*6.758),h=(2.023+.383*r)*mass
  const c=sin(.634*p)>.34?0x78873a:sin(p*1.56)<-.52?0x848d43:0x4b7632
  const dir=2.498*p,lean=.247+.161*sin(3.481*p)
  const dx=cos(dir)*lean-.116,dz=sin(dir)*lean+.081
  const stem=q=>[u+dx*q,v+dz*q,y+h*q]
  // Stagger the fresh blades, the summer flush and the broken straws
  // that trap a little snow at the waterline.
  if(r>.47)B(x,z,g-.124,.28+.183*r,.296,.202+.081*r,0x727843,77,.896,dir)
  else overheadBar(...stem(.072),u-.265,v+.128,y+.533+.473*r,.047,0x95804f)
  for(let k=0;k<5;k++){
   const s=.5+.5*sin(dir*4.629+k*1.87),angle=dir+2.399*k
   const color=tint(c,.867+.334*s),width=.045+.036*s
   const bank=k%2>0,H=(bank?max(.29,h+y-g):h)*(.689+.137*s-.053*k)
   const kind=k===1||k===2&&r>.321?39:38
   const tip=blade(bank?x:u,bank?z:v,bank?g:y,H,width,.077+.107*k+.063*s,angle,color,kind)
   if(k===1||k===4)blade(...tip,.309+.214*r,width*.623,.62+.171*k,angle,tint(color,1.148),kind)
  }
  const dry=sin(8.24*p)>.024
  const q=dry?1:.352+.37*r
  overheadBar(...stem(0),...stem(q),.021+.012*r,0x908044)
  overheadBar(x,z,g,x+.338*cos(dir),z+.338*sin(dir),g+.406+.499*r,.037,0xb0955b)
  if(!dry)overheadBar(...stem(.103),u+.385*cos(dir),v+.385*sin(dir),y+.761+.317*r,.033,0xa38048)
  for(let j=0;j<(dry?3:1);j++){
   const angle=dir+2.59*j,fr=.284+.191*j
   blade(...stem(fr),.347+.184*r,.051,.851+.419*sin(p*2.542+j),angle,tint(c,1.073+.117*j))
  }
  if(dry){
   const angle=dir*.789,l=.267+.149*r
   const top=stem(1),plume=s=>[top[0]+s*(.107*cos(angle)-.115),top[1]+s*(.094*sin(angle)+.047),top[2]+l*s]
   overheadBar(...top,...plume(.721),.049+.028*r,0xad844d)
   overheadBar(...plume(.604),...plume(1),.034,0xefd096)
   for(const sign of [-1,1]){
    const [tx,tz,ty]=plume(.547+.138*sign)
    overheadBar(...plume(.126),tx+sign*.084*cos(angle),tz+sign*.084*sin(angle),ty,.036,sign>0?0xe4bd84:0xd1a76b)
   }
  }
 }
}

// The athletics fields and the gym face a run of low granite posts with
// three chains on Moon Lake. The paved approach to the jetty stays open.
function jwMoonRail(site,rows){
 if(!rows.length)return
 const {sin,cos,PI,atan2}=Math
 const start=rows[0][0][2][3],length=rows[rows.length-1][1][2][3]-start
 const spans=Math.round(length/2.58),iron=0x403e39,holes=[.384,.637,.89]
 let n=0,prev
 for(let i=0;i<=spans;i++){
  const station=start+length*i/spans
  while(n+1<rows.length&&rows[n][1][2][3]<station)n++
  const [a,b]=rows[n],u=a[2],v=b[2],t=(station-u[3])/(v[3]-u[3])
  const [x,z,y]=[0,1,2].map(k=>u[k]+(v[k]-u[k])*t)
  const yaw=atan2(u[1]-v[1],v[0]-u[0]),stone=i%3===1?0xceba99:0xd6c3a6
  at(x,z,yaw,()=>{
   B(0,0,-.261,.276,.276,.347,0x9a8a74,6)
   B(0,0,.083,.217,.217,.873,stone,6)
   for(const s of [-1,1]){
    B(0,s*.108,.152,.151,.013,.707,0xab987d,6)
    B(0,s*.114,.163,.136,.009,.684,stone,6)
   }
   B(0,0,.931,.223,.223,.038,0x90816e,6)
   B(0,0,.968,.264,.264,.071,0xddcdb5,6)
   B(0,0,1.038,.208,.208,.023,0xebdbc2,6)
   for(const h of holes)B(0,0,h-.023,.283,.058,.046,iron,6)
  },y)
  if(prev){
   const [p,q,g]=prev
   // The endpoints sit inside the eyelets even on the tighter bends.
   const cable=(s,h)=>{
    const f=.047+.906*s
    return [p+(x-p)*f,q+(z-q)*f,g+(y-g)*f+h-.729*s*(1-s)]
   }
   for(const h of holes){
    let last=cable(0,h)
    for(let k=1;k<=6;k++){
     const next=cable(k/6,h)
     overheadBar(...last,...next,.027,iron)
     last=next
    }
   }
   if(i%2===1){
    const [cx,cz,cy]=cable(.5,holes[2])
    at(cx,cz,atan2(q-z,x-p),()=>{
     B(0,0,-.217,.336,.028,.207,0x899394,6)
     B(0,0,-.203,.307,.034,.181,0xd2d9d6,6)
     for(const d of [-.127,.127])B(d,0,-.049,.016,.034,.066,iron,6)
    },cy)
   }
  }
  prev=[x,z,y]
 }
 // Patchy rushes grow at the foot of the slope below the rail.
 for(const [a,b] of rows){
  const x=(a[2][0]+b[2][0])*.5
  if(sin(.732*x)+.581*sin(1.543*x)>.04)jwBrookRushes(site,a,b)
 }
 // Small groups of pale boulders interrupt the wet toe below the reeds.
 // The bottom ring reaches below the waterline, the cap leans inland.
 for(const [x,rx,rz,h] of [[699.8,.84,.63,.71],[718.8,.98,.63,.88],[727.9,.73,.64,.79],[729.1,1.12,.71,.69],[744.17,.76,.53,.64]]){
  const row=rows.find(([a,b])=>x>=a[5][0]&&x<b[5][0])
  if(!row)continue
  const [a,b]=row,u=a[5],v=b[5],t=(x-u[0])/(v[0]-u[0])
  const z=u[1]+(v[1]-u[1])*t+.083,base=jwLakeY
  const cap=[x-.13*rx,z-.17*rz,base+h],rim=[]
  for(let i=0;i<8;i++){
   const angle=i*PI/4+.227*sin(4.65*i+x)
   const dx=cos(angle)*rx*(1+.146*cos(x+4.7*i)),dz=sin(angle)*rz
   const p=(r,y)=>[x+dx*r,z+dz*r,base+y]
   rim.push([p(1,-.183),p(.961,.183),p(.893,h*(.654+.139*sin(i+x))),p(.642,h*(.858+.115*sin(i+x)))])
  }
  for(let i=0;i<8;i++){
   const a=rim[i],b=rim[(i+1)%8]
   for(let j=0;j<3;j++)site.quad(a[j],a[j+1],b[j+1],b[j],[0x746c5e,0x999081,0xada694][j],91,1,false)
   site.tri(a[3],b[3],cap,0xbfb6a4,91,1,false)
  }
 }
}

// At the Shanghai Center for Mathematical Sciences the low stone
// bollards follow the grass brow. Both footings and reed clumps sit
// on the actual bank triangles, outside the strip used for walking.
function jwMathBank(site,rows){
 if(!rows.length)return
 const {sin,cos,min,max,atan2}=Math
 function point(a,b,k,t,f){
  const m=min(t,f)
  return [0,1,2].map(i=>a[k][i]*(1-max(t,f))+a[k+1][i]*(f-m)+b[k+1][i]*m+b[k][i]*(t-m))
 }
 const start=rows[0][0][2][3],length=rows[rows.length-1][1][2][3]-start
 const spans=Math.round(length/2.94),iron=0x343c38
 let n=0,prev
 for(let i=0;i<=spans;i++){
  const station=start+length*(i/spans)
  while(n+1<rows.length&&rows[n][1][2][3]<station)n++
  const [a,b]=rows[n],t=(station-a[2][3])/(b[2][3]-a[2][3])
  const [x,z,y]=point(a,b,2,t,.263),yaw=atan2(a[2][1]-b[2][1],b[2][0]-a[2][0])
  at(x,z,yaw,()=>{
   B(0,0,-.213,.291,.291,.327,0x9b876c,6)
   B(0,0,.112,.246,.246,.776,i%3===1?0xbca383:0xb59b7e,6)
   B(0,0,.882,.253,.253,.026,0x897961,6)
   B(0,0,.907,.279,.279,.067,0xd1bc98,6)
   B(0,0,.973,.228,.228,.018,0xdccaa9,6)
   if(i)B(-.137,0,.701,.063,.076,.081,iron,6)
   if(i<spans)B(.137,0,.701,.063,.076,.081,iron,6)
  },y)
  if(prev){
   const [u,v,h]=prev,angle=atan2(v-z,x-u)
   const cable=f=>[u+(x-u)*f,v+(z-v)*f,h+(y-h)*f+.752-.739*f*(1-f)]
   let p=cable(.044)
   for(let k=1;k<=6;k++){
    const q=cable(.044+.152*k)
    overheadBar(...p,...q,.029,iron)
    p=q
   }
   // Pale plaques hang from a few bays, as in the lake-facing view.
   if(i%4===1){
    const [cx,cz,cy]=cable(.5)
    at(cx,cz,angle,()=>{
     B(0,0,-.229,.31,.033,.196,0x817e68,6)
     B(0,0,-.219,.29,.042,.176,0xe1dec7,6)
     for(const d of [-.106,.106])B(d,0,-.047,.014,.026,.067,iron,6)
    },cy)
   }
  }
  prev=[x,z,y]
 }
 // Wide fans below the willows give way to taller, seed-bearing rushes
 // at the bends. Keep openings facing the entrance and the open lake.
 for(const [a,b] of rows){
  const d=b[2][3]-a[2][3],count=Math.ceil(d/.594)
  for(let i=0;i<count;i++){
   const p=a[2][3]+d*(i+.5)/count
   const t=(i+.5+.234*sin(p*5.743))/count,f=.447+.326*sin(p*4.617)
   const [x,z,top]=point(a,b,3,t,f),y=top-.052
   const clump=max(0,.78*sin(.514*p)+.336*sin(.838*p)+.194*sin(1.532*p))
   if(clump<.09&&sin(3.413*p)<-.39)continue
   const h=.591+.861*clump+.135*sin(8.181*p)
   const c=sin(p*.567)>.26?0x637d36:sin(p*.319)>.09?0x517841:0x467047
   // Low mats of leaves break up the dark, wet edge beneath the reeds.
   if(sin(2.961*p)+.741*cos(.482*p)>-.514){
    const yaw=atan2(a[2][1]-b[2][1],b[2][0]-a[2][0])
    const [u,v,g]=point(a,b,3,t,.709+.23*sin(4.493*p)),r=.412+.17*sin(5.718*p)
    const lean=sin(p*4.894)
    B(u,v,g-.113,(1.452+.391*lean)*r,r*.869,.613*r,tint(c,.963),2,0,yaw+lean*.323)
    if(lean<.416)B(u+.136*lean,v,g+.007,1.178*r,.764*r,(.63-.221*lean)*r,tint(c,1.162),2,0,yaw-.402*lean)
   }
   for(let k=0;k<4;k++){
    const dir=3.764*p+2.413*k,r=.5+.5*sin(dir*1.819)
    jwReedBlade(x,z,y,h*(.727+.294*r),.044+.031*r,.105+.125*k,dir,tint(c,.895+.388*r))
   }
   for(let k=0;k<7;k++){
    const dir=p*3.836+k*2.514,u=cos(dir),v=sin(dir),spread=.31+.16*sin(3.16*p+1.732*k)
    const tip=[x+u*spread,z+v*spread,y+h*(.581+.212*sin(4.31*p+k))]
    const left=[x-.093*v,z+.093*u,y],right=[x+.093*v,z-.093*u,y]
    const c1=[x+u*spread*.423,z+v*spread*.423,y+.403*h]
    site.tri(left,right,c1,tint(c,1.038+.139*sin(dir)),91,6,false)
    site.tri(left,c1,tip,tint(c,1.137+.191*sin(dir)),91,6,false)
    site.tri(right,c1,tip,tint(c,.892+.131*sin(dir)),91,6,false)
   }
   if(clump>.54&&sin(5.158*p)>.048){
    B(x,z,y,.024,.027,h*1.076,0x979356,77,.88)
    B(x,z,y+h*1.068,.051,.052,h*.136,0x947046,77,.58)
   }
  }
 }
}

// The quay has a sloping lawn behind its short stone wall. The six bays
// share the same stairs, kerbs and surface height as the walking sampler.
function jwQuayLawns(site){
 at(1081.9656,744.8873,57.892*jwDegree,()=>{
  for(const v of jwSunTrees){
   // Octagonal mulch lips and a grass skirt meet the slope. Trunks and
   // buttress roots keep their original positions and common root height.
   const ring=r=>{
    const k=r*(Math.SQRT2-1),h=jwSunCollar(r)
    return [[r,k],[k,r],[-k,r],[-r,k],[-r,-k],[-k,-r],[k,-r],[r,-k]].map(([x,z])=>[...dot(12.953+x,v+z),h])
   }
   const root=ring(.471),foot=ring(.968)
   site.fill(root.map(([x,z])=>[x,z]),.15,0x645139,91,5,false)
   for(let n=0;n<8;n++){
    const j=(n+1)%8
    site.quad(root[n],foot[n],foot[j],root[j],0x86ad50,91,6,false)
   }
  }
  for(const v of jwSunSteps){
   const landing=(x,z)=>[...dot(x,z),.085,x-12.137,z-v]
   site.quad(landing(12.137,v-1.745),landing(13.043,v-1.745),landing(13.043,v+1.745),landing(12.137,v+1.745),0xc7bfac,91,2)
  }
  for(let i=0;i<jwSunEdges.length;i+=2){
   const a=jwSunEdges[i],b=jwSunEdges[i+1]
   const p=(u,v,h=jwSunSlope(u))=>[...dot(u,v),h]
   const panel=(v,h)=>[...dot(14.977,v),h,v-a,h+.827]
   site.quad(panel(a,-.827),panel(b,-.827),panel(b,-.568),panel(a,-.568),0xbcb6a7,89,3,false)
   for(const [x,z,c] of [[12.207,13.035,0x87ad4f],[13.035,14.812,0x80a84c]]){
    site.quad(p(x,a),p(z,a),p(z,b),p(x,b),c,91,6)
    site.quad(p(x,a),p(z,a),p(z,a,-.91),p(x,a,-.91),0xb2a894,91,2,false)
    site.quad(p(z,b),p(x,b),p(x,b,-.91),p(z,b,-.91),0xb2a894,91,2,false)
   }
  }
 })
}


// The shelter by the west moat looks onto two separate spans and one
// shared asphalt court. Align the drops with the baked bridge returns.
function jwSpanReturns(site){
 for(const [id,i,lo,hi] of [[45,5,2.056,4.251],[205,3,1.691,3.943],[205,6,1.682,4.051],[207,7,2.024,4.252]]){
  const [x,z,a,w]=jwSurvey.bridges[i],end=i===3?-1:1
  const [u,v]=jwWorld(x,z,a,w*.5*end,0)
  jwPavedYard(site,u,v,a).mouth(id,end<0?-hi:lo,end<0?-lo:hi,-4.81,4.81)
 }
 // On the arched bridge the stone walkway is higher than the asphalt.
 // Run the original nosing around the quarter turn to meet the kerb cut.
 for(const s of [-1,1]){
  const [x,z,a,w,d]=jwSurvey.bridges[5],u=jwApproach(5),edge=d*.258
  const point=(t,v,h)=>[...jwWorld(x,z,a,w/2+t,v*s),h,t,v]
  const v=4.216,origin=point(u,v,.021)
  let last
  for(let j=0;j<=6;j++){
   const t=PI*j/12,h=.021-.013*sin(t)
   const p=(r,y)=>point(u+(1.94-r)*sin(t),v-(v-edge-r)*cos(t),y)
   const row=[p(0,-.003),p(0,h-.006),p(.021,h),p(.144,h)]
   if(last){
    const q=(i,c,k,m=89,walk=true)=>{
     let a=last[i],b=row[i],d=last[i+1],e=row[i+1]
     if(s<0)site.quad(b,a,d,e,c,m,k,walk)
     else site.quad(a,b,e,d,c,m,k,walk)
    }
    q(0,0x80786c,1,89,false)
    q(1,0xd0c4b3,2)
    q(2,0x827c72,3)
    site.tri(last[3],row[3],origin,0xbeb6a6,91,2)
   }
   last=row
  }
 }
 const [x,z,a,w]=jwSurvey.bridges[6]
 const [u,v]=jwWorld(x,z,a,w/2,0),apron=jwPavedYard(site,u,v,a)
 for(const id of [205,207])apron.mouth(id,-.94,15.68,1.32,11.94)
 // A single cut stone sill holds the short panel of turf between the
 // inner parapets. It also seals the old survey paint at the slab ends.
 const lawn=(x,z,h)=>apron.pt(x,z,h).slice(0,3)
 let row
 for(const [m,h] of [[-2.71,-.022],[-2.242,.044],[-1.52,.069],[-.79,.087],[-.05,.094]]){
  const next=[lawn(m,4.498,h),lawn(m,6.934,h+.017),lawn(m,9.49,h)]
  if(row)for(let j=0;j<2;j++)site.quad(row[j],next[j],next[j+1],row[j+1],0x81a54d,91,6)
  row=next
 }
 row=null
 for(const [m,h] of [[-.05,-.016],[-.05,.122],[.119,.122],[.145,.096],[.145,-.013]]){
  const next=[apron.pt(m,4.494,h,0,h),apron.pt(m,9.494,h,5,h)]
  if(row)site.quad(row[0],next[0],next[1],row[1],h===.122?0xbdb7a9:0x958e83,89,3)
  row=next
 }
 // The low panel beside Gate 6 rests on two turf returns, beside the
 // cream stone footway. Follow its exact edge without projecting through
 // the gate pier or repeating the earlier survey pad through the fence.
 const gate=jwPavedYard(site,477.131,929.028,119.366)
 row=null
 for(const [z,grade] of [[-6.72,-.31],[-5.91,.61],[-5.317,1],[-1.931,1],[1.31,1],[5.3,1],[5.901,.59],[6.612,-.31]]){
  const point=(x,y)=>gate.pt(x,z,y*grade).slice(0,3)
  const next=[point(6.064,.054),point(6.525,.096),point(7.512,.128),point(8.243,.042),gate.pt(8.66,z,-.028).slice(0,3)]
  if(row)for(let j=0;j<4;j++)site.quad(row[j],next[j],next[j+1],row[j+1],0x80a94e,91,6)
  row=next
 }
 const [px,pz]=jwWorld(x,z,a,w/2+18.842,6.213)
 const pole=jwPavedYard(site,px,pz,a)
 for(const id of [205,207,208])pole.mouth(id,-6.93,6.71,-6.37,5.82)
 // White paint sits on the aggregate. It is neither a kerb nor a collider.
 const ivory=0xeee9d9
 function mark(p,q,r,s,c=ivory){site.quad(p,q,r,s,c,6,0,false)}
 // The Xuede crossing spans the end of the deck and the inclined
 // carriageway. Break every stripe at the joint and leave the seal bare.
 const stripe=current.kerbCuts.find(([x,z])=>jwDeck(x,z)===4)
 if(stripe){
  const [x,z,a,width]=stripe,[cx,cz,,w]=jwSurvey.bridges[4],run=jwApproach(4)
  const turn=jwPavedYard(site,...jwWorld(cx,cz,a,-w/2,0),a+180)
  turn.mouth(149,7.81,13.658,1.345,4.225)
  turn.mouth(150,12.43,13.647,1.417,8.982)
  // Ten shared radial stations match the survey fillet. Lower both ends
  // before the transverse walks. The second bevel closes the back face.
  const curve=[]
  let previous
  for(let i=0;i<10;i++){
   const theta=-1.853+1.846*i/9,x=cos(theta),z=sin(theta),h=.647*sin(PI*i/9)
   const point=r=>[10.678+r*x,5.386+r*z]
   curve.push([...point(2.621),h])
   const row=[turn.pt(...point(2.458),.012+.115*h),turn.pt(...point(2.458),-.003)]
   if(previous)site.quad(previous[0],previous[1],row[1],row[0],0x958d81,89,2,false)
   previous=row
  }
  turn.edge(curve,1,false,0)
  const end=jwLocal(cx,cz,x,z,a)[0]-w/2,span=width-.594,n=Math.round(span/.792)
  const pt=(u,v)=>[...jwWorld(x,z,a,u,v),.169-.151*Math.min(1,Math.max(0,(end-u)/run))]
  function bar(l,r,v,d,color){
   mark(pt(l,v-d),pt(r,v-d),pt(r,v+d),pt(l,v+d),color)
  }
  for(let j=0;j<n;j++){
   const v=(j+.5-n/2)*span/n,d=.271*span/n,c=j%2?0xf3efdd:0xf7f1d6
   bar(-1.673,end-.125,v,d,c)
   bar(end-.076,end,v,d,c)
   bar(end,1.673,v,d,c)
  }
  for(const s of [-1,1])bar(s*2.963-.1185,s*2.963+.1185,-s*span*.25,span*.24,0xf4f0db)
 }
 function band(p,q,t,color=ivory){
  const x=q[0]-p[0],z=q[1]-p[1],h=t*.5/Math.hypot(x,z),a=-z*h,b=x*h
  mark([p[0]+a,p[1]+b,.011],[q[0]+a,q[1]+b,.011],[q[0]-a,q[1]-b,.011],[p[0]-a,p[1]-b,.011],color)
 }
 function paintRing(x,z,r,t,n){
  const point=(i,s)=>pole.pt(x+(r+s*t*.5)*cos(TAU*i/n),z+(r+s*t*.5)*sin(TAU*i/n),.011)
  for(let i=0;i<n;i++)mark(point(i,-1),point(i+1,-1),point(i+1,1),point(i,1))
 }
 paintRing(0,0,5.626,.107,60)
 // The small bicycle stencil faces traffic coming from the courts.
 for(const z of [1.426,2.372])paintRing(4.33,z,.225,.051,10)
 const p=(x,z)=>pole.pt(x,z)
 const rear=p(4.33,1.426),crank=p(4.421,1.902),post=p(4.682,1.756)
 const head=p(4.657,2.215)
 for(const [m,n] of [[rear,crank],[crank,post],[post,rear],[crank,head],[head,post],[p(4.76,2.17),p(4.33,2.372)],[p(4.682,1.66),p(4.682,1.801)]])band(m,n,.051)
 band(p(6.366,-7.817),p(6.024,7.226),.22,0xb59455)
 // A thin margin on the outside of the wider span continues around the bend.
 const path=[[4.847,-4.141],[12.711,-4.149],[14.048,-4.518],[15.131,-5.221],[16.456,-6.55],[19.861,-10.848]]
 for(let i=1;i<path.length;i++)band(apron.pt(...path[i-1]),apron.pt(...path[i]),.111)
 pole.group(()=>{
  // Keep the strip in front of the three stone bollards clear.
  for(const [a,r,y,id,motor] of [
   [.658,4.518,-.21,'graphite'],[.835,4.647,-.16,'graphite'],[1.007,4.598,-.237,'graphite'],
   [1.182,4.573,-.142,'graphite'],[1.358,4.502,-.287,'graphite'],
   [.082,4.595,.087,100,true],[-.498,4.606,.934,94,true],[-.818,4.626,-.091,91,true]]){
   parkJW(r*cos(a),r*sin(a),.003,PI-a+y,id,!!motor,-1,motor||a<.7)
  }
 })
}

// Measure the markings and parking centres along the rear kerb, so the
// same stations work both on the curved street and on the two short drives.
function jwInsetParking(site,car){
 const {hypot,atan2,PI}=Math
 const cols=[0xe9e7e2,0x41506a,0xe4e4df,0x30353e,0xa5adb4,0x353c43,0xd7dcdb,0x884039]
 const paint=0xe7e5d8
 for(const [id,s,b,,depth,n,lip,parallel] of jwParkingPockets){
  const short=id!==72,stall=id===95?depth-.68*s:depth
  const order=id===128?[-1,-1,-1,1,-1,0,4,3,-1,1,-1,0,-1,-1,6]:id===161?(n===4?[4,0,-1,1]:[6,2]):id===95?(s>0?[0,-1,3,-1,2,7,6]:[3,1,4,0,6,3,-1]):id===106?[4,3,-1,2,1,-1,0]:n===4?[6,5,-1,0]:b<30?[3]:[2]
  const trim=parallel||id===64?7:5,rear=lip.slice(trim,-trim)
  const legs=[]
  let length=0
  for(let i=1;i<rear.length;i++){
   const [x,z]=rear[i-1],[u,v]=rear[i],d=hypot(u-x,v-z)
   legs.push([x,z,(u-x)/d,(v-z)/d,d])
   length+=d
  }
  function place(m,fn){
   for(const [x,z,u,v,l] of legs){
    if(m>l+.0001){m-=l;continue}
    at(x+u*m,z+v*m,-atan2(v,u),fn,.003)
    return
   }
  }
  // Jing 4 Road at the Mingxi garden. The cars face the same way
  // around a changing tangent. Keep the rear stripe out of the gutter.
  if(id===64){
   const pitch=length/n,inner=.366,outer=depth-.106
   for(let j=0;j<=n;j++)place(pitch*j,()=>{
    B(0,-(inner+outer)*.5,.001,.081,outer-inner+.087,.008,paint,6)
   })
   for(let j=0;j<n;j++){
    // Subdivide at tangent breaks so neither stripe drifts under a tyre.
    for(const inset of [inner,outer]){
     let distance=0
     for(const [x,z,u,v,l] of legs){
      const a=max(.039+j*pitch-distance,0),b=min(l,(j+1)*pitch-distance-.039)
      if(b>a)B(x+u*(a+b)*.5+v*inset,z+v*(a+b)*.5-u*inset,.004,b-a,.079,.008,paint,6,0,-atan2(v,u))
      distance+=l
     }
    }
    if(j<2)place((j+.5)*pitch,()=>{
     at(j?.15:-.08,-1.294,PI*.5+(j?.014:-.007),()=>car(j?0xe9e9e5:0x32363c,j?1:0))
    })
    if(j===3)place((j+.5)*pitch,()=>parkJW(.435,-.788,0,PI+.114,0,false))
   }
   continue
  }
  // The three spaces opposite the maths entrance follow the changing
  // tangent of the drive. Finish each stripe clear of the stone gutter.
  if(parallel){
   const [body,model,dir,shift]=parallel
   place(length*.5,()=>{
    const span=length-.216,near=.343,far=depth-.112,m=(near+far)*.5
    for(const j of duo){
     B(j*span*.5,m,.001,.084,far-near+.084,.008,paint,6)
     B(0,j<0?near:far,.001,span-.084,.084,.008,paint,6)
    }
    at(shift,m-.045,dir*PI/2,()=>car(body,model))
   })
   continue
  }
  const pitch=length/n
  for(let i=0;i<=n;i++)place(i*pitch,()=>{
   const line=stall-.437
   B(0,-s*(.246+line/2),.0006,.081,line,.009,paint,6)
   const y=short?.335:.451
   if(i)B(-y*.5,-s*(stall-.191),.0006,y-.081,.081,.009,paint,6)
   if(i<n)B(y*.5,-s*(stall-.191),.0006,y-.081,.081,.009,paint,6)
  })
  for(let j=0;j<n;j++)place((j+.5)*pitch,()=>{
   if(id===128){
    if(j===1||j===12){
     // The footway stays recessed from traffic. Its two reserved bays
     // meet the low kerb, then fall to road level inside the white line.
     const pt=(u,v,h)=>[...dot(u,v),h,u,v]
     for(const e of duo){
      const x=.959*e
      site.quad(pt(x,0,.057),pt(x,3.37,.004),pt(x*1.253,3.37,.004),pt(x*1.253,0,.004),0xaea69c,91,2)
     }
     site.quad(pt(-.959,0,.057),pt(-.959,3.37,.004),pt(.959,3.37,.004),pt(.959,0,.057),0xd1c6b3,91,0)
     return
    }
    B(0,stall-.191,.0006,pitch-.694,.081,.009,paint,6)
    B(0,.246,.0007,pitch-.091,.082,.009,paint,6)
    if(j%3===0){
     B(0,6.764,.0006,.684,.318,.012,0x494947,6)
     for(let a=-4;a<=4;a++)B(a*.073,6.764,.012,.027,.267,.004,0x252b2a,6)
    }
   }
   if(short)for(let v of duo){
    const x=v*.749,z=-s*.438
    B(x,z,.001,.529,.154,.091,0x373a3c,6)
    for(let a of duo)B(x+a*.121,z,.047,.086,.16,.05,0xd4a73e,6)
   }
   if(order[j]<0)return
   const shift=short?((j%3)-1)*.055:0
   at(shift,-s*(stall/2+(short?.038:0)),short?(s<0&&!(id===128&&j===7)?0:PI):PI/2,()=>{
    car(cols[order[j]],(order[j]+j)%3)
   })
  })
 }
 // The narrow strip of trees separates the parking lane from the benches.
 const saved=seed
 seed=72504
 for(const [x,z,h] of [[1025.848,526.597,9.4],[1043.089,515.692,10.7],[1049.324,512.511,9.8],[1054.669,509.785,10.4],[1060.014,507.058,9.5],[1065.293,504.525,10.8],[1071.666,501.632,9.7]]){
  at(x,z,0,()=>tree(0,0,h,.501,{planted:true,soil:.551,trunk:.513,crown:.843,clearance:.346}),site.level(x,z)-.052)
 }
 seed=saved
}

// The north lawn of the Shanghai Center for Mathematical Sciences.
// The seat backs face the lawn, with bare earth by the front feet.
function jwMathSeats(site){
 const {cos,sin,PI}=Math
 const dark=0x204136,edge=0x31594c,bolt=0x839485
 const boards=[0xd69a6b,0xd29564,0xdca472,0xca8959,0xd69869]
 function soil(seat){
  const point=(x,z,h)=>[...dot(x,z),h,x,z]
  // A short fan worn into the grass starts behind the actual back edge
  // of the stones. Keep the turf under the seat, and bury the perimeter.
  const chain=[]
  for(let i=0;i<=10;i++){
   const u=i/10,r=u*2-1
   const x=.847*r+.038*sin(3.169*i+2.656*seat)
   let a=.305,b=1.39
   for(let k=0;k<9;k++){
    const z=(a+b)/2
    if(site.cover(...dot(x,z))<0)b=z;else a=z
   }
   const toe=.099+.157*r**4+.034*sin(i*1.932+seat)
   const lip=a-.027-.142*r**6-.014*cos(2.68*i+seat)
   chain.push([0,.138,.46,.748,.932,1].map((t,j)=>{
    const z=toe+(lip-toe)*t
    const y=site.level(...dot(x,z))
    const d=(i===0||i===10||j===0||j===5)?-.003:.009+.005*sin(4.589*i+2*j+seat)
    return point(x,z,y+d)
   }))
  }
  for(let i=1;i<chain.length;i++){
   const a=chain[i-1],b=chain[i]
   for(let j=1;j<a.length;j++){
    const c=j===1?0x876650:j===5||i===1||i===10?0x99765e:(i+j+seat)%3?0xb5967b:0xab8970
    site.quad(a[j-1],a[j],b[j],b[j-1],c,91,(j===1||i===10)?5:1)
   }
  }
 }
 function bench(seat){
  cover(0,-.036,1.926,.731,0,.68)
  soil(seat)
  // Five separate slats, with the four back slats stepped backwards.
  for(let i=0;i<5;i++){
   const z=(i-2)*.106
   B(0,z,.431,1.844,.094,.051,boards[i],6)
   B(0,z+.045,.472,1.839,.009,.014,0xeab487,6)
  }
  for(let i=0;i<4;i++){
   const z=-.246-.022*i,y=.542+.112*i
   B(0,z,y,1.844,.053,.099,boards[(i+2)%5],6)
   B(0,z+.026,y+.083,1.837,.013,.014,0xe9ae84,6)
  }
  for(const s of [-1,1]){
   const x=s*.928
   const line=(z,y,Z,Y,d=.044,col=dark)=>overheadBar(x,z,y,x,Z,Y,d,col)
   // A lower arch and its shallow reverse support the timber stretcher.
   for(let k of [-1,1]){
    const landing=k*.291,h=site.level(...dot(x,landing))
    B(x,landing,-.014,.136,.168,h+.036,0x555f54,6)
    line(landing,h+.023,k*.224,.149,.052)
    line(k*.224,.149,k*.112,.238,.052)
    line(k*.112,.238,0,.27,.052)
    line(0,.264,k*.17,.303,.046,edge)
    line(k*.17,.303,k*.246,.378,.046)
    B(x+s*.036,k*.205,.382,.021,.046,.036,bolt,6)
   }
   B(x,.002,.359,.065,.57,.094,dark,6)
   line(-.254,.407,-.276,.683,.062)
   line(-.276,.683,-.332,.98,.062)
   for(let k=0;k<4;k++)B(x+s*.032,-.271-k*.021,.58+k*.111,.011,.031,.032,bolt,6)
   // The arm rises from the back brace, curls round and meets the seat rail.
   let last=[-.267,.615]
   for(let k=1;k<=8;k++){
    const a=.83*PI*k/8
    const tip=[-.055-.217*cos(a)+.076*k/8,.612+.103*sin(a)]
    line(...last,...tip,.038,k<6?edge:dark)
    last=tip
   }
   line(...last,.204,.55,.039)
   line(.204,.55,.162,.442,.039)
  }
 }
 at(1050.05148,509.948307,25.8*jwDegree,()=>{
  let n=0
  for(const [x,z] of [[-6,5.95],[2.05,5.65],[16.65,5.52],[31.69,6.25]])
   at(x,z,PI,()=>bench(n++))
 })
 // Individual channel letters with white faces and exposed navy edges.
 // This angle keeps the S clear of the diagonal path behind it.
 at(1040.073,540.854,-204*jwDegree,()=>{
  cover(.133,-.023,4.344,.57,0,.65)
  B(.133,-.023,-.028,4.285,.527,.299,0x555e54,6)
  B(.133,-.023,.27,4.344,.566,.039,0x747d72,6)
  const S=[[2,13,8,2],[1,12,1,2],[0,9,3,3],[2,12,2,1],[1,8,5,1],[2,7,7,1],[5,6,6,1],[8,5,4,1],[9,3,3,2],[8,2,3,1],[1,0,9,2],[10,1,1,1],[0,1,1,2],[1,2,1,1],[10,12,1,2],[9,12,1,1]]
  const C=[[3,13,8,2],[1,11,2,3],[3,11,1,2],[0,4,3,7],[1,1,2,3],[3,2,1,2],[3,0,8,2],[11,12,1,2],[11,1,1,2]]
  const M=[[0,0,3,15],[12,0,3,15],[3,10,1,5],[11,10,1,5],[4,7,1,7],[10,7,1,7],[5,4,1,7],[9,4,1,7],[6,0,1,8],[8,0,1,8],[7,0,1,6]]
  for(const [x,g,w] of [[-1.793,S,.064],[-.891,C,.067],[.071,M,.075],[1.417,S,.064]])
   for(const [u,v,l,h] of g){
    const y=.309+.071*v,t=x+(u+l*.5)*w
    B(t,-.027,y,l*w,.491,h*.071,0x18357c,6)
    for(const s of [-1,1])B(t,-.027+s*.255,y,l*w,.019,h*.071,0xf4f5ed,6)
   }
  // A low clipped border at the foot of the blue channels.
  soft(.133,.478,4.58,.403,0,.55)
  for(let i=0;i<13;i++){
   const x=-1.967+.35*i,z=.476+.012*cos(3.3*i),h=.222+.016*sin(2*i)
   B(x,z,-.013,.363,.397,h,0x56823c,64,.21*i)
   B(x+.024,z+.027*cos(i),.162,.359,.341,h-.117,i%3?0x85ad4f:0x76a345,64,.237*i)
   B(x-.062,z+.142,.138,.20+.033*sin(i*3),.141,h-.14+.032*cos(i),0x729c4d,64,.69*i)
  }
 })
}


// The small court inside the curved service block shares its granite
// return with the lower arcade. Build turf from the actual inner mitres.
function jwServiceGarden(site){
 const x=922.181,z=953.504,a=-17.577,yard=jwPavedYard(site,x,z,a),rim=[]
 const ps=jwSurvey.pads[484][1].map(([u,v])=>[...jwLocal(u,v,x,z,a),1.168])
 yard.edge(ps,1,true,0,rim)
 const center=yard.pt(-3.998,-2.795,.268).slice(0,3)
 const loam=rim.map(([u,v],i)=>[lerp(u,center[0],.18),lerp(v,center[1],.18),.205+.018*sin(i*1.271)])
 for(let i=0;i<rim.length;i++){
  const j=(i+1)%rim.length
  site.quad(rim[i],rim[j],loam[j],loam[i],0x83aa56,91,6)
  site.tri(loam[i],loam[j],center,0x8bb458,91,6)
 }
 yard.group(()=>{
  const old=seed
  seed=912317
  for(const [u,v] of [[-6.211,-2.06],[-1.583,-3.225]]){
   at(u,v,0,()=>tree(0,0,6.63+.466*sin(u),.59,{planted:true,soil:.538,crown:.82,trunk:.49,clearance:.29}),site.level(...dot(u,v))-.035)
   for(let j=0;j<17;j++){
    const angle=j*2.39997,r=.38+1.415*sqrt((j+.7)/17),p=u+r*cos(angle),q=v+r*sin(angle)
    const [xx,zz]=dot(p,q)
    if(site.cover(xx,zz,.34)===1)at(p,q,angle,()=>bush(0,0,.321+.181*ran(),[0x589143,0x91af4a,0x68973f][j%3]),site.level(xx,zz)-.035)
   }
  }
  for(const p of [-9.41,-1.43])at(p,4.228,0,()=>{
   B(0,0,.042,2.247,.534,.112,0x796f64,6)
   B(0,0,.136,2.386,.615,.291,0x988c78,6)
   B(0,0,.423,2.449,.693,.087,0xc6b9a8,6)
   B(0,0,.503,2.251,.512,.02,0x59402e,6)
   at(0,0,0,()=>{for(let j=-2;j<=2;j++)bush(j*.435,0,.483+.063*ran(),j%2?0x629045:0x87a649)},.515)
  })
  // Low garden lamps on the outside of the bow.
  for(const j of [0,1,2,4]){
   const t=.16+j*.247,p=-1.536-22.863*cos(t),q=1.082-22.863*sin(t)
   const [xx,zz]=dot(p,q),base=site.level(xx,zz)
   at(p,q,0,()=>{
    B(0,0,-.025,.414,.414,.148,0x71726d,6)
    B(0,0,.123,.236,.236,.329,0x5a666a,6)
    B(0,0,.421,.104,.104,2.84,0x778486,6)
    B(0,0,3.242,.311,.311,.063,0x5a6166,6)
    for(let i=0;i<5;i++){
     const w=.28+.084*i
     B(0,0,3.305+i*.066,w,w,.066,0xffecc0,4)
    }
    B(0,0,3.635,.75,.75,.114,0x7c8989,6)
    B(0,0,3.749,.357,.357,.052,0xb5bcb7,6)
   },base)
   lamps.push([xx,base+3.47,zz,4.1])
  }
  seed=old
 })
}

// Cross I. The western stands face the building, leaving the grey
// footway, the two transverse paths and the dropped lip free of wheels.
function jwCycleStands(site){
 const old=seed
 seed=314751
 function stand(x){
  const post=0x687574,steel=0xabb4af
  for(const s of duo){
   B(x,.269*s,.058,.188,.143,.022,0x717573,6)
   B(x,.269*s,.08,.058,.062,.454,post,6)
   B(x,.229*s,.535,.063,.13,.063,steel,6)
  }
  B(x,0,.569,.064,.416,.058,steel,6)
  B(x,0,.563,.068,.26,.071,0x596567,6)
 }
 let n=0
 for(const [x,z,yaw,occupied] of [
  [1112.376,508.564,75.522,[1,3,4,5]],
  [1119.368,538.315,77.286,[0,1,4,5,8]]
 ])at(x,z,-yaw*jwDegree,()=>{
  for(let i=0;i<12;i++)stand((i-5.5)*1.005)
  for(const j of occupied){
   const m=n++,yaw=Math.PI*.5-.075+.131*cos(m)
   parkJW((j-5)*1.005+.033*sin(m*17),-.086+.055*cos(m*11),.058,yaw,m,m%4===0,-1,false)
  }
 })
 // Keep the row of planes in the verge. The two gaps on the west
 // line match the raised footway and its side approaches.
 const rows=[
  [1109.053,502.843],[1110.621,508.914],[1112.173,515.217],
  [1116.088,531.897],[1117.635,538.755],[1119.202,545.7],
  [1208.186,528.735],[1207.72,534.506],[1207.01,540.481],[1206.331,546.12]
 ]
 for(let i=0;i<rows.length;i++){
  const [x,z]=rows[i],h=i<6?9.436+.481*cos(4*i):8.548-.608*sin(i-6)
  at(x,z,0,()=>tree(0,0,h,.442+.064*sin(1.39*i),{planted:true,soil:.448,crown:.811,trunk:.427,clearance:.386}),site.level(x,z)-.048)
 }
 seed=old
}

// The football turf sits inside the rolled white rail. The red sprint
// straight continues past both bends on the side facing the canal.
function jwTrackLevels(site){
 const {cos,sin,asin,abs,min,max,hypot}=Math
 const [cx,cz,a]=jwSurvey.sports[0]
 const c=cos(a*jwDegree),s=sin(a*jwDegree)
 const half=31.226,red=.008
 function point(x,z,y){
  const X=cx+c*x-s*z,Z=cz+s*x+c*z
  return [X,Z,y,x,z]
 }
 function ink([x,z,y]){
  return [x,z,y,(x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize]
 }
 function mat(loop,holes=[],v=-1){
  const ps=[...loop,...holes.flat()]
  const v2=p=>p.map(([x,z,h,u,w])=>new T.Vector2(u,w))
  const k=v<0?20:91,color=v===6?0x86b159:k===20?0xffffff:0xc5bdae
  const points=k===20?ps.map(ink):v===0?ps.map(p=>p.slice(0,3)):ps
  for(const [i,j,l] of T.ShapeUtils.triangulateShape(v2(loop),holes.map(v2)))
   site.tri(points[i],points[j],points[l],color,k,v)
 }
 // Build the long sides in their actual direction, then both end curves.
 // Cut along the tangent common to the oval and the two sprint run-outs.
 function ring(type,margin,h){
  const r=type===2?33.762+margin:25.331+margin
  const end=type===0?asin((40.182+margin-half)/r):type===1?Math.PI:Math.PI-asin((49.182+margin-half)/r)
  const n=type===0?10:type===1?96:80
  const q=[],add=(x,z)=>q.push(point(x,z,typeof h==='number'?h:h(x,z)))
  function turn(side){
   if(type===2&&side<0)add(-35.951-margin,side*(49.182+margin))
   for(let i=0;i<=n;i++){
    const angle=end*(side>0?i/n:1-i/n)
    add(r*cos(angle),side*(half+r*sin(angle)))
   }
   if(type===2&&side>0)add(-35.951-margin,side*(49.182+margin))
  }
  // A short, clipped corner protects the innermost paint at all four flags.
  if(type===0){
   for(let t=0;t<4;t++){
    const sign=t===0||t===3?1:-1,side=t<2?1:-1
    for(let i=0;i<=n;i++){
     const theta=end*(t%2?1-i/n:i/n)
     add(sign*r*cos(theta),side*(half+r*sin(theta)))
    }
   }
  }else{
   turn(1)
   if(type===2)for(let z of [48,46,31,16,0,-16,-31,-46,-48])add(-35.951-margin,z)
   turn(-1)
   if(type===2)for(let z of [-16,0,1.95,2.84,3.4,5.8,6.32,7.26,16])add(r,z)
  }
  return q
 }
 function band(a,b,color,v=1,width=0){
  let d=0
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   let p=a[i],q=a[j],u=b[j],w=b[i]
   if(width){
    const e=d+hypot(p[0]-q[0],p[1]-q[1])
    const uv=(pt,x,y)=>[pt[0],pt[1],pt[2],x,y]
    p=uv(p,d,.041);q=uv(q,e,.041);u=uv(u,e,.041+width);w=uv(w,d,.041+width)
    d=e
   }
   if(v<0)site.quad(ink(p),ink(q),ink(u),ink(w),color,20,v)
   else if(v===6&&gate(p[3],p[4])&&gate(q[3],q[4]))
    site.quad(p.slice(0,3),q.slice(0,3),u.slice(0,3),w.slice(0,3),0xc5bdae,91,0)
   else site.quad(p,q,u,w,color,91,v)
  }
 }
 const field=ring(0,0,.024),hem=ring(0,.054,red)
 mat(field)
 band(field,hem,0x295f3a)
 const inside=ring(1,.182,red)
 const holes=[hem]
 for(let s of [-1,1]){
  function fan(t,height){
   return jwSandFan.map(([x,z],i)=>point(s*(11.34+(x-11.34)*t),-45.176+(z+45.176)*t,
    height+(t<.95?.007*cos(i*3.64):0)))
  }
  const edge=fan(1,red),rim=fan(.978,.027),lip=fan(.958,.013),sand=fan(.744,.029)
  band(edge,rim,0xead9ae,2,.081)
  band(rim,lip,0xa07b4e,5)
  band(lip,sand,0xc7a66f,5)
  const middle=point(s*11.34,-45.176,.017)
  for(let i=0;i<sand.length;i++)site.tri(sand[i],sand[(i+1)%sand.length],middle,0xd1b57f,91,5)
  holes.push(edge)
 }
 mat(inside,holes)
 let prev=inside
 // An aluminium kerb over a dark rubber channel, as seen from the first lane.
 for(let [m,y,col] of [[.217,.017,0x70352c],[.237,.056,0xabaab0],[.312,.056,0xfff9e8],[.328,.019,0xbdb9b4],[.35,red,0x71362f]]){
  const next=ring(1,m,y)
  band(prev,next,col,2,.071)
  prev=next
 }
 const outer=ring(2,0,red)
 mat(outer,[prev])
 function gate(x,z){
  return x>28&&z>2.8&&z<6.4||z>60&&x< -4.3&&x> -6.96||z< -60&&x>3.91&&x<7.76
 }
 function planted(x,z){
  const dist=x>28?abs(z-4.595)-1.538:z< -60?abs(x-5.71)-1.438:z>60?abs(x+5.55)-1.378:10
  return max(0,min(1,dist*1.17))
 }
 // Recess the short receiving channel, then turn its stone lip back down
 // towards each entrance. The opposite edge shares the fence and walk line.
 prev=outer
 for(let [m,h,col,v] of [[.243,.011,0x9e4034,-2],[.292,.008,0x655750,1],[.373,.014,0x474745,2],
  [.39,.052,0x918e83,2],[.563,.061,0xc6bdac,2],[.601,.045,0x82725b,5]]){
  const next=ring(2,m,(x,z)=>red+m*.064+(h-red-m*.064)*planted(x,z))
  band(prev,next,col,v,v===2?.192:0)
  prev=next
 }
 const verge=ring(2,.897,(x,z)=>.055+planted(x,z)*(.05+.022*sin(.89*x+.31*z)))
 band(prev,verge,0x8abb59,6)
 const [east,south,west]=jwTrackBoundary

 // Cut the three apron mouths to the centimetre pegs of the paved walk,
 // including the rounded first and last slabs of each return.
 const apron=chain=>chain.map(([x,z])=>{
  const p=point(x,z,.058)
  p[0]=Math.round(p[0]*100)*.01;p[1]=Math.round(p[1]*100)*.01
  return p
 })
 const E=apron([[35.217,3.11],[35.095,3.4],[35.095,5.815],[35.218,6.094]])
 const S=apron([[-4.304,65.839],[-4.584,65.714],[-5.677,65.716],[-6.532,65.605]])
 const N=apron([[4.376,-66.058],[4.665,-65.936],[6.749,-65.943],[7.029,-66.056]])
 const cuts=[]
 for(let i=0;i<verge.length;i++){
  const p=verge[i],q=verge[(i+1)%verge.length]
  if(gate(p[3],p[4])!==gate(q[3],q[4]))cuts.push(gate(p[3],p[4])?i:i+1)
 }
 const fence=chain=>chain.map(([x,z])=>point(x,z,.058-.042*planted(x,z)))
 const sections=[
  [S,[...apron([[-6.859,65.699]]),...fence(west),...apron([[4.263,-66.338]])]],
  [N,[...apron([[7.144,-66.334],[7.151,-67.11]]),...fence(east),...apron([[36.289,2.98],[35.496,2.987]])]],
  [E,[...apron([[35.495,6.208],[36.269,6.206]]),...fence(south)]]
 ]
 for(let i=0;i<3;i++){
  const [opening,land]=sections[i],start=cuts[i*2],end=cuts[i*2+1]
  const first=sections[(i+1)%3][0][0],last=opening[opening.length-1]
  const back=i===2?verge.slice(end).concat(verge.slice(0,cuts[0]+1)):verge.slice(end,cuts[i*2+2]+1)
  mat(opening.concat(verge.slice(start,end+1).reverse()),[],0)
  mat([last,...land,first,...back.reverse()],[],6)
 }
}

// The three courts share their dimensions with the fence and court paint.
// Each threshold follows the mitres of the adjoining paved walk.
function jwBallCourtLevels(site){
 const {cos,sin}=Math
 const stops=[null,
  {0:[[654.38544,753.94073,0.06109],[654.43,753.84],[654.53241,753.63586,0.063],[654.83,753.58],[657.14,753.77],[657.42,753.92],[657.50006,754.20551,0.06114]],
   2:[[658.7749,704.04224,0.06092],[658.75,704.08],[658.6,704.33],[658.32,704.41],[656.04,704.22],[655.76,704.07],[655.7041,703.78125]],
   3:[[683.61652,735.71063,0.05833],[683.28729,735.58014,0.063],[683.21,735.27],[683.41,732.91],[683.54138,732.60547,0.063],[683.88501,732.5517,0.0589]]},
  {3:[[588.43427,893.26843],[588.19,893.26],[587.98,893.05],[586.96,890.73],[586.92163,890.40875,0.063],[587.10541,890.25433,0.0593]]},
  {2:[[611.3031,931.62878,0.06339],[611.33,931.75],[611.36841,932.07159,0.063],[611.12,932.27],[609.03,933.17],[608.70874,933.198,0.063],[608.5,932.96],[608.41956,932.86011,0.0624]],
   3:[[630.422,939.97137,0.0618],[630.28,940],[629.95837,940.02802,0.063],[629.75,939.78],[629.21,938.53],[629.18201,938.20837,0.063],[629.43,938],[629.55096,937.93146,0.06172]]}
 ]
 const ink=([x,z,y])=>[x,z,y,(x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize]
 for(let id=1;id<=3;id++){
  const [cx,cz,a]=jwSurvey.sports[id],court=jwBallFields[id]
  const {paint,frame,gaps,color}=court
  const peak=[cx,cz,.071]
  function pad(p,q,r){site.tri(ink(p),ink(q),ink(r),color,20,-.5)}
  function lower(p){return [p[0],p[1],-.005,p[3],.365]}
  function close(p,q){site.quad(q,p,lower(p),lower(q),0x726d61,91,2,false)}
  for(let side=0;side<4;side++){
   const i=side%2,w=paint[i]*.5,d=paint[1-i]*.5,W=frame[i]*.5,D=frame[1-i]*.5
   const angle=a*jwDegree+side*Math.PI/2,c=cos(angle),s=sin(angle)
   const point=(x,z,y)=>[Math.fround(cx+c*x-s*z),Math.fround(cz+s*x+c*z),y,x,.236+z-D]
   // A shallow fall from the high spot in the centre leads to the rubber
   // arris and a slim channel inside the concrete fence footing.
   const rim=[
    [w-.087,d-.087,.058],
    [W-.184,D-.184,.054],
    [W-.161,D-.161,.043],
    [W-.119,D-.119,.041],
    [W-.107,D-.107,.077],
    [W-.09,D-.09,.086],
    [W+.086,D+.086,.086],
    [W+.101,D+.101,.074]
   ]
   const tint=[0,0x732f2d,0x484039,0x8c8579,0xd8d1be,0xb4ae9f,0x988e7d]
   function slice(x,flush=false,corner=0){
    // The south-west post abuts the rounded end of the river path.
    const clip=id===2&&(side===0&&corner===-1||side===1&&corner===1)
    return rim.map(([r,z,y],k)=>{
     const cut=clip&&k>=6?.008:0
     return point(corner?corner*(r-cut):x,z-cut,flush?.058:y)
    })
   }
   const apron=id===2&&side===3
   function join(p,q){
    if(!apron)pad(peak,p[0],q[0])
    site.quad(ink(p[0]),ink(q[0]),ink(q[1]),ink(p[1]),color,20,-.5)
    for(let j=1;j+1<p.length;j++)site.quad(p[j],q[j],q[j+1],p[j+1],tint[j],91,j<3?1:2)
    close(p[7],q[7])
   }
   const first=slice(0,false,-1),last=slice(0,false,1)
   if(!gaps[side]){join(first,last);continue}
   const [[x,len]]=gaps[side],l=x-len*.5+.092,r=x+len*.5-.092
   const left=slice(l,true),right=slice(r,true)
   const leftEnd=slice(l-.336),rightEnd=slice(r+.336)
   join(first,leftEnd);join(leftEnd,left)
   join(right,rightEnd);join(rightEnd,last)
   if(!apron)pad(peak,left[0],right[0])
   // These pegs include the outside of each dropped kerb. Only the two
   // short ends of a sill are exposed. The paving owns the middle face.
   const sill=stops[id][side].map(([x,z,h=.058])=>
    [Math.fround(x),Math.fround(z),h,(x-cx)*c+(z-cz)*s,.337])
   function panel(loop,holes=[]){
    const ps=[...loop,...holes.flat()]
    const vec=ring=>ring.map(([x,z])=>new T.Vector2(x,z))
    for(const [i,j,k] of T.ShapeUtils.triangulateShape(vec(loop),holes.map(vec)))pad(ps[i],ps[j],ps[k])
   }
   panel([...left,...sill,...right.slice().reverse()])
   // A row of short slotted drains crosses the red apron inside the
   // volleyball gate. Recess the slots in the slab, leaving both jambs clear.
   if(apron){
    const cuts=[]
    // Insert the opening in the same order as the other sections.
    const whole=[peak,first[0],leftEnd[0],left[0],right[0],rightEnd[0],last[0]]
    for(let n=0;n<28;n++){
     const u=-6.873+.368*n
     function slot(a,b,h){
      const p=(x,z)=>point(u+x,9.434+z,.071-.013*(9.434+z)/(d-.087)-h)
      return [p(-a,-b),p(a,-b),p(a,b),p(-a,b)]
     }
     const opening=slot(.077,.017,0),recess=slot(.07,.011,.009)
     cuts.push(opening)
     for(let k=0;k<4;k++){
      const j=(k+1)%4
      site.quad(opening[k],opening[j],recess[j],recess[k],0x5b3630,91,1)
     }
     site.quad(...recess,0x302626,91,1)
    }
    panel(whole,cuts)
   }
   close(left[7],sill[0]);close(sill[sill.length-1],right[7])
  }
 }
}

// Existing trees stop near either end of the west hedge. Fill the open
// intervals without changing the planting sequence across the campus.
function jwCourtBankTrees(site){
 const grove=current.groveTrees||[],previous=seed
 const hoop=jwSurvey.sports[1]
 // The hedge breaks opposite the centre line. Sweep the southern end
 // away from the fence, leaving the grassy opening towards the track.
 for(const side of [-1,1]){
  const end=side<0?12:15
  for(let i=0;i<=end;i++){
   const v=side*(2.946+1.302*i+.092*sin(7*i))
   // Leave space for the trunk behind the northern seat.
   const inset=side<0&&i===7
   const u=-23.721-.133*sin(4.7*v)-(side>0?.135*Math.max(0,i-10)**2:0)+(inset?.094:0)
   const [x,z]=jwWorld(...hoop,u,v)
   const w=inset?1.267:Math.min(1.057+.448*Math.min(i,end-i),1.684+.169*sin(3.31*v)+.112*sin(v))
   at(x,z,-hoop[2]*jwDegree,()=>bush(0,0,w,i%4?i%3?0x46723b:0x4e7d3c:0x567943),site.level(x,z)-.053)
  }
 }
 // Set the trunks on the inland side of the sloping bank. The three
 // closest to the bridge are set back from the long mesh panels.
 for(const [u,v,h] of [[-26.821,-15.54,8.74],[-27.722,-9.977,9.64],[-29.896,-4.708,8.363],
   [-31.154,3.026,9.58],[-25.786,10.098,8.21],[-29.066,17.189,9.55],[-29.737,22.916,8.09]]){
  const [x,z]=jwWorld(...hoop,u,v)
  if(site.cover(x,z,.59)<0||grove.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.64))continue
  at(x,z,0,()=>tree(0,0,h,v<0?.196:.316+.107*sin(v),
   {planted:true,trunk:.537,crown:.951,soil:.491,clearance:.17}),site.level(x,z)-.04)
 }
 seed=previous
 const line=[[-15.27,-18.28,9.5],[-14.77,-13.38,8.89],[-15.58,-8.71,10.05],
  [-14.82,-3.29,9.873],[-15.465,2.21,9.37],[-15.91,19.31,9.62],[-14.78,23.82,8.93]]
 for(const [u,v,h] of line){
  const [x,z]=jwWorld(...jwSurvey.sports[2],u,v)
  if(site.cover(x,z,.56)<0||grove.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.65))continue
  at(x,z,0,()=>tree(0,0,h,v===2.21?.22:.376+.092*sin(v),
   {planted:true,trunk:.542,crown:.907,soil:.497,clearance:.21}),site.level(x,z)-.04)
 }
 // Broken canopy on the opposite bank, across from the pitch and
 // volleyball courts. Keep the existing trees and fill the broad gaps.
 for(const [x,z,h] of [[515.05,881.03,6.43],[520.53,873.22,10.27],[531.82,850.12,7.1],
  [539.59,834.82,9.85],[542.19,825.43,5.24],[547.37,814.98,10.28],[550.82,810.53,6.41],
  [559.73,791.48,9.27],[565.18,776.96,10.49],[571.79,768.11,5.83],[572.09,762.89,8.64],[583.39,744.37,5.88]]){
  if(site.cover(x,z,.66)<0||grove.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.65))continue
  at(x,z,0,()=>tree(0,0,h,h>8?.192:.378,{planted:true,trunk:.612,crown:1.114,soil:.488}),site.level(x,z)-.04)
 }
 seed=previous
}

// Reed beds at the foot of the canal, broken where the masonry returns.
// Interpolate on the same diagonal as the grass, so no roots float.
function jwBrookRushes(site,a,b){
 const {min,max,abs,hypot,sin}=Math
 const d=hypot(b[2][0]-a[2][0],b[2][1]-a[2][1])
 // Shrubs occupy the wider east-side pockets below the physics building.
 // All roots stay outside the clear strip behind the kerb.
 const [u,v]=a[2]
 if((u>984.5&&u<987.9||u>992.6&&u<997.9)&&v<529){
  for(const t of [.16,.74]){
   const x=u+(b[2][0]-u)*t,z=v+(b[2][1]-v)*t
   const w=(u<989?.323:.471)+.071*sin(7.5*x)
   const bx=x+.763*w,bz=z-.443*w
   const k=site.level(bx,bz)-.043
   const c=sin(u*1.46)>.15?0x517538:0x486435
   B(bx,bz,k,1.47*w,2.29*w,1.47*w,tint(c,.866),2,.1,.578)
   B(bx-.082,bz,k+1.15*w,1.16*w,1.727*w,.879*w,c,2,.1,.578)
   B(bx-.123,bz+.33*w,k+.611*w,1.573*w,1.31*w,1.15*w,tint(c,1.126),2,.1,.578)
  }
 }
 const n=Math.ceil(d/.449)
 for(let i=0;i<n;i++){
  const p=a[2][3]+(i+.5)*d/n
  const t=(i+.5+.173*sin(p*7.43))/n,f=.51+.413*sin(3.612*p),m=min(t,f)
  const at=k=>a[3][k]*(1-max(t,f))+a[4][k]*(f-m)+b[4][k]*m+b[3][k]*(t-m)
  const x=at(0),z=at(1),y=at(2)-.052
  if(jwBridge(x,z,-1.419))continue
  const mass=.571+.251*sin(.273*p)+.176*sin(1.212*p)
  if(mass<.208&&sin(4.317*p)<.33)continue
  const h=.826+.723*mass+.249*sin(p*5.364)
  const c=sin(p*.413)>.441?0x598558:sin(p*.315)<-.54?0x556f31:0x3b7041
  for(let k=-1;k<=1;k++){
   const r=.5+.5*sin(6.67*p+2.3*k),a=p*.513+k*2.219
   jwReedBlade(x,z,y,h*(.93+.188*r-.173*abs(k)),.066+.033*r,.04+(.139+.137*r)*abs(k),a,tint(c,.834+.386*r))
  }
  // Tapered side leaves break the vertical rushes in short fans.
  for(let k=0;k<3;k++){
   const dir=p*4.7+k*2.31,dx=Math.cos(dir),dz=sin(dir)
   const spread=.218+.122*sin(11.17*p+.91*k)
   const left=[x-.067*dz,z+.067*dx,y],right=[x+.067*dz,z-.067*dx,y]
   const tip=[x+spread*dx,z+spread*dz,y+h*(.401+.126*sin(6.13*p+k))]
   site.tri(left,right,tip,tint(c,1.128+.139*sin(dir)),91,6,false)
  }
  if(mass>.515&&sin(5.831*p)>.49){
   B(x,z,y,.024,.028,h*1.083,0x9a945e,77,.88)
   B(x,z,y+h*1.048,.051,.052,h*.154,0x97704c,77,.58)
  }
 }
}

// Thickets just below the avenue, leaving stretches of open turf.
function jwWestBrush(site,a,b){
 const [x,z]=a[2],u=b[2][0]-x,v=b[2][1]-z,d=hypot(u,v)
 const sun=.639*sin(z*.236)+.418*sin(x*.483)+.381*sin(z*1.373)
 if(sun<-.27||d<1.4)return
 const p=.583+.196*sin(z*3.412),r=.94+.341*sun+.229*sin(x*4.136)
 const shift=.856*r+.133*sin(x*4.311)
 const bx=x+p*u+v*shift/d,bz=z+p*v-u*shift/d
 const c=sun>.43?0x477543:sin(z*1.721)>.312?0x678341:0x356746
 const y=site.level(bx,bz)-.096
 at(bx,bz,atan2(-v,u),()=>{
  const a=.294*sin(x*2.413),h=1.044+.178*sin(z*2.48)
  B(0,0,-.112,2.116*r,1.298*r,r,tint(c,.757),2)
  B(.332*r,.09*r,.476*r,1.546*r,1.272*r,.968*h*r,tint(c,1.037),2,0,a)
  B(-.881*r,.123*r,.157*r,1.046*r,1.172*r,.927*r,tint(c,.926),2,0,-a)
  B(.463*r,.691*r,.042*r,.968*r,1.117*r,.742*r,tint(c,.981),2)
  B(.806*r,-.42*r,.163*r,.967*r,.927*r,.929*r,tint(c,.859),2,0,-.13)
  if(h>1)B(.309*r,.153*r,1.127*r,.992*r,.806*r,.626*r,tint(c,1.127),2)
 },y)
}


// The two playing fields share a narrow walk, interrupted by opposing
// gates. Low clipped shrubs grow on both sides of the path. The taller
// deciduous trees are on the wider, track-side strip.
function jwCourtVerge(site){
 const field=jwSurvey.sports[1],angle=-field[2]*jwDegree
 const {sin,cos,min}=Math
 function vertex(u,v,dy){
  const [x,z]=jwWorld(...field,u,v)
  return [x,z,dy<0?dy:site.level(x,z)+dy,u,v]
 }
 // Two low grass swells. The outer seams return below the surrounding
 // turf, clear of the old stone skirt and the two flared entrance slabs.
 for(const [start,end] of [[-23.59,-6.274],[-.836,21.619]]){
  const n=Math.ceil((end-start)/1.345)
  const rows=[]
  for(let k=0;k<=n;k++){
   const u=start+(end-start)*k/n
   const rise=.132+.026*sin(u*.74)+.023*cos(1.96*u)
   const v=30.687-.009*u+.076*sin(u*.418)
   const pad=k===0||k===n?-.013:rise
   rows.push([vertex(u,29.729-.011*u,-.012),vertex(u,v-.453,pad*.706),vertex(u,v,pad),
    vertex(u,v+.446,pad*.58),vertex(u,31.741-.005*u,-.011)])
  }
  for(let i=1;i<rows.length;i++)for(let j=0;j<4;j++){
   const a=rows[i-1],b=rows[i]
   site.quad(a[j],b[j],b[j+1],a[j+1],0x84ac59,91,6)
  }
 }
 // Square cuts form a rounded clipped crown in the pixel style. The
 // depth tapers towards the eastern end as the two stone edges converge.
 function trim(u,v,w,d,h,stem,color){
  const [x,z]=jwWorld(...field,u,v)
  at(x,z,angle,()=>{
   const r=stem>.45?.109:.081
   B(0,0,-.092,r,r,stem+.197,0x654632,87)
   if(stem>.45){
    for(const sign of [-1,1])overheadBar(0,0,stem*.696,w*.251*sign,.038*sign,stem+.176,.056,0x67482f)
    // A little exposed soil over the root flare, following the sloped turf.
    let edge
    for(let j=0;j<=7;j++){
     const a=j*TAU/7,[px,pz]=dot(.226*cos(a),.179*sin(a))
     const q=[px,pz,site.level(px,pz)-.004]
     if(edge)site.tri(edge,q,[x,z,site.level(x,z)+.055],j%2?0x876741:0x795a3b,88,0,false)
     edge=q
    }
   }
   B(0,0,stem,w*.76,d*.74,h*.858,tint(color,.836),2)
   B(w*.008,0,stem+h*.17,w,d*.749,h*.492,color,2)
   B(-w*.036,0,stem+h*.225,w*.71,d,h*.491,tint(color,.934),2)
   B(w*.071,d*.049,stem+h*.698,w*.584,d*.59,h*.302,tint(color,1.118),2)
   soft(0,0,w*1.47,d*1.42,0,.784)
  },site.level(x,z))
 }
 for(const u of [-21.117,-17.311,-13.59,-9.811,-6.085,-.424,3.354,7.121,10.916,14.756,18.516]){
  const d=.621-.0083*u
  trim(u,25.464-.0061*u,.92+.112*sin(u*1.87),d*.91,.746+.114*sin(1.682*u),.042,u<0?0x507934:0x537937)
 }
 for(const u of [-19.255,-15.43,-11.743,-7.961,1.477,5.32,9.092,12.742]){
  const d=.674-.008*u
  trim(u,25.464-.0061*u,1.769+.134*cos(u),d,.931+.097*sin(1.021*u),1.273+.118*cos(u),u< -2?0x416934:0x426d39)
 }
 for(const u of [-20.32,-15.84,-11.631,-6.929,-.41,4.26,9.188,13.355,17.733,21.216]){
  trim(u,30.196-.011*u,1.181+.114*cos(u),.975,.874+.076*sin(u),.047,0x567c36)
 }
 const previous=seed
 for(const [u,h] of [[-22.481,4.656],[-17.96,4.238],[-13.683,4.438],[-9.308,4.249],[2.067,4.709],[6.542,5.031],[15.559,5.062],[19.616,4.735]]){
  const v=30.713-.004*u+.047*cos(5.18*u)
  const [x,z]=jwWorld(...field,u,v)
  at(x,z,0,()=>tree(0,0,h,u< -20?.218:.437+.164*sin(u),
   {planted:true,trunk:.412,crown:.747,soil:.384,clearance:.181}),site.level(x,z)-.044)
 }
 seed=previous
}
