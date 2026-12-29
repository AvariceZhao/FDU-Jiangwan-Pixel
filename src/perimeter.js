// Keep the kerbs on either side of the campus contour the same width.
const jwTownStreetInk=[[3.37,'#a39a83'],[2.8,'#ebdcb9'],[.54,'#746e64'],[0,'#8c8e88']]
const jwSouthAccess=[10.434,[[605.1,1164.45],[603.7,1172.3],[603.6,1177]]]
const jwTownLaneInk=[[2.12,'#958870'],[1.62,'#f4e4be'],[.43,'#776f62'],[0,'#9b9990']]
// The lake east of the campus follows the reference shoreline, with
// the tree island inside the inlet and a curved promenade to the south.
// The promenade, risers and benches share the same centre and bearings.
function jwLakeQuay(r){
 return Array.from({length:20},(_,i)=>{
  const t=(116-6*i)*PI/180
  return [1376+r*cos(t),835+r*sin(t)]
 })
}
function jwParkLagoon(){
 const water=[
  [1252,882],[1264,868],[1275,855],[1290,848],[1304,849],[1311,853],
  [1315,862],[1325,865],[1342,862],[1345,850],[1350,845],[1365,844],
  [1371,834],[1362,823],[1359,812],[1363,795],[1368,786],[1385,785],
  [1404,791],[1429,790],[1442,793],[1454,788],[1467,775],[1487,772],
  [1512,776],[1525,773],[1555,764],[1564,765],[1568,769],[1563,780],
  [1547,786],[1537,793],[1536,804],[1525,813],[1523,819],[1529,826],
  [1539,823],[1562,816],[1578,820],[1575,831],[1565,839],[1541,848],
  [1526,847],[1515,844],[1511,827],[1503,820],[1484,817],[1461,817],
  [1445,823],[1434,826],[1430,833],...jwLakeQuay(54).reverse(),
  [1347,879],[1350,875],[1346,874],[1336,878],[1323,885],[1309,897],
  [1293,902],[1276,899],[1262,893]
 ]
 const island=[[1374,818],[1378,808],[1385,805],[1394,811],[1397,819],
  [1393,826],[1395,833],[1386,841],[1380,837],[1381,829],[1375,827]]
 return [water,island]
}
// Follow the outer bank, clear of both bridge decks. The south fork of
// the park walk ends at the steps, rather than continuing under the lake.
function jwParkPromenade(trails){
 const arc=jwLakeQuay(61.4)
 trails[6]=[[1449,713],[1452,728],[1454,746],[1465,755],[1490,764],[1516,762],[1533,751],[1535,744]]
 trails[8]=[[1234,926],[1244,916],[1254,908],[1263,905],[1274,906],[1290,911],[1304,910],[1318,902],[1329,893],[1340,889],...arc,[1443,833],[1455,829],[1477,826],[1497,828],[1503,837],[1505,851],[1502,863],[1495,873],[1488,880],[1476,885],[1459,890],[1449,890],arc[11]]
 trails.push(
  [[1274,932],[1278,925],[1285,920],[1304,910]],
  [arc[1],[1339,906],[1328,914],[1302,934]],
  [arc[4],[1344,928],[1328,942]],
  [arc[7],[1395,907],[1406,926],[1419,940],[1443,963]],
  [arc[13],[1449,890],[1466,900],[1484,913]],
  [arc[17],[1457,861],[1470,864],[1488,861],[1505,851],[1518,854],[1523,857]],
  [[1410,699],[1412,721],[1411,736],[1414,757],[1428,767],[1441,766],[1452,758],[1454,746]],
  [[1491,726],[1486,738],[1477,749],[1465,755]]
 )
}

// Continue the surveyed park paths around the eastern channel. Their short
// missing ends meet the walk opposite the main gate and the two kerbs.
// Keep one set of line strings on both sides of the ground mesh boundary.
function jwParkPaths(trails){
 const [spur,loop,bank,north,walk,ramp,,court]=trails
 const fork=[1159.6,802.1],turn=[1274.2,842.8]
 walk.unshift([1138.6,783.2],[1146.1,791.6],[1152.4,797.8],fork)
 spur.unshift(fork,[1166.8,798.4],[1172.1,797.4])
 loop[0]=[1253.2,815.6]
 spur.push([1213,790.5],[1218.6,790.8],[1224.1,793.2],[1249.1,809.5],[1252.7,812.9],loop[0])
 loop.splice(-1,1,[1208,880.9],[1220,881.5],[1228.2,878.9],[1235,872.8])
 bank.splice(6,7,[1235,872.8],[1245,870.3],[1256,865.2],[1265,857],[1271,847.4],turn,
  [1280,837.8],[1286,835],[1294,834],[1314,834.8],[1325,831.4],[1335,826.4],
  [1343,820.7],[1349,812.5],[1352.1,802.4],[1351.1,788.7],[1347.2,773.8],[1342.2,763.6],north[0])
 bank.unshift([1121.9,800.5],[1127.6,807.4],[1134.7,820.4],[1140.2,827])
 north.push([1376,681.9])
 court.splice(5,6,[1318.6,711.3],[1311.6,723.1],[1311.7,731.5])
 court.push([1308.3,738.2],[1301.3,734.9],court[0])
 // Leave the centre of the park as lawn. The shoreline meanders around
 // the island, where the original continuation is underwater.
 const link=[[1317.1,738.7],[1330.4,747.1],north[0]]
 trails.push(link)
 jwParkPromenade(trails)
 walk.push([1270.1,841.4],turn)
 ramp.splice(6,4,[1213.3,862.7],[1225,862.4],[1230.8,865.9],[1235,872.8])
 ramp.unshift([1153.8,903.9],[1157.9,896.7])
 // Only the inner portions are on the campus layer. Reserve the same
 // strokes before the garden pass so a trunk cannot grow through a path.
 pen.save()
 pen.beginPath();for(const p of current.border)pen.lineTo(...p)
 pen.closePath();pen.clip()
 for(const path of [spur,loop,bank,north,walk,ramp,court,link]){
  track(path,4.04,'#a1a277')
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[a,b]=path[i]
   if(x>1390||z>878)continue
   reserve((x+a)/2,(z+b)/2,hypot(x-a,z-b)+.3,3.94,atan2(z-b,a-x))
  }
 }
 for(const path of [spur,loop,bank,north,walk,ramp,court,link])track(path,3.3,'#dacfa6')
 pen.restore()
}
// Four arterial roads stop short of the cut line in the original ground art.
// Paint their last few metres on the existing verge before planting. The
// squared inner ends only repaint asphalt. No building or entrance is moved.
function jwTownAprons(){
 current.townPlan=jwTownPlan()
 jwParkPaths(current.townPlan.trails)
 const tips=[
  [[306.5,1209.05],[306,1210],[299.1,1223.1],[261.1,1294.9]],
  [[949.4,79.9],[950,79],[957.5,68.1],[997,10.6]],
  [[907.2,1240],[907,1241],[901.1,1272]],
  [[162,912.7],[161,913],[151.6,917],[141.6,921.6],[127.6,929.4],[90.7,953.7]]
 ]
 pen.save()
 for(const p of tips){
  for(const [pad,col] of [[5.45,'#8a876f'],[4.92,'#ead8b0'],[1.48,'#cbb893'],[.69,'#777368'],[0,'#838682']])
   track(p,17+pad,col,null,true)
  track(p,.47,'#ffd36c',[5.3,4.25],true)
  for(const s of [-1,1]){
   const edge=p.map(([x,z],j)=>{
    const [u,v]=p[max(0,j-1)],[a,b]=p[min(j+1,p.length-1)],t=s*7.327/hypot(a-u,b-v)
    return [x-(b-v)*t,z+(a-u)*t]
   })
   track(edge,.32,'#e5e0cc',null,true)
  }
  for(let j=1;j<p.length;j++){
   const [x,z]=p[j-1],[u,v]=p[j]
   reserve((x+u)/2,(z+v)/2,hypot(u-x,v-z)+.8,22.56,atan2(z-v,u-x))
  }
 }
 pen.restore()
 // A second set of survey lines stops at the scenery cut rather than at
 // the kerb. Continue these short approaches across the verge. End each
 // fillet at the near lane line and keep the primary carriageway intact.
 // These are painted street mouths only, never campus entrances or routes.
 const links=[
  // Road width, point outside the cut, junction centre, arterial bearing.
  [8.4,580.4,496.4,656.1,535.7,-61],
  [6.7,662.1,395.2,725,423.3,-57.2],
  [7.9,726.7,290.7,794.2,317,-57.1],
  [8.4,766.3,178.8,852.3,227.5,-56.7],
  [9,640.6,444.2,692.5,474.5,-58],
  [9,185.1,950.6,161,913,-17],
  [7.3,987.2,1172.2,920.8,1166.2,-80.8],
  [11.8,939.5,42,953.3,74.3,-55.5],
  [8.4,1333.9,644.9,1276.4,606.7,-54.8],
  [8.4,1112,882.3,1070.9,841.2,-49.8],
  [9.5,1078.7,990.6,983.2,952.8,-58.3],
  [8.4,987.1,1187,913,1211,-78.7],
  [8.4,805.5,1231.9,913,1211,-78.7],
  [8.4,253.1,1198.6,304.5,1212.8,-62.1],
  [6.5,507,659,585,694,-64.1]
 ]
 for(const [w,x,z,a,b,bearing] of links){
  const [u,v]=jwLocal(x,z,a,b,bearing),d=abs(v),m=u/d,stretch=hypot(1,m)
  reserve((x+a)/2,(z+b)/2,hypot(x-a,z-b)+1,w+3.4,atan2(b-z,x-a))
  pen.save();pen.translate(a,b);pen.rotate(bearing*jwDegree);pen.scale(1,v<0?-1:1)
  const narrow=w===6.5
  for(const [pad,col] of narrow?jwTownLaneInk:jwTownStreetInk){
   const s=(w+pad)*.5*stretch,edge=pad>0?8.46:narrow?7.62:7.03,r=3.7-pad*.5,t=edge+r
   pen.beginPath();pen.moveTo(u-s,d);pen.lineTo(m*t-s,t)
   pen.quadraticCurveTo(m*edge-s,edge,m*edge-s-r,edge)
   pen.lineTo(m*edge+s+r,edge)
   pen.quadraticCurveTo(m*edge+s,edge,m*t+s,t)
   pen.lineTo(u+s,d);pen.closePath();pen.fillStyle=col;pen.fill()
  }
  if(w>7){
   track([[u,d],[m*15,15]],.35,'#efd39b',[4.2,5.6],true)
   pen.fillStyle='#eee9d7';pen.fillRect(13*m-w*.45*stretch,12.86,w*.9*stretch,.32)
  }
  pen.restore()
 }
}

// Distance from the actual campus outline, not the centre of the map.
// Cache a small field once. The low-resolution cells only control the
// kilometre-scale atmospheric fade, never the grass or road outlines.
function jwTownDistance(border,cx,cz,dim){
 const size=320,inv=dim/size,band=243,values=new Uint8Array(size*size).fill(255)
 const col=x=>(x-cx)/inv+.5*(size-1),row=z=>(z-cz)/inv+.5*(size-1)
 for(let j=0;j<border.length;j++){
  const [x,z]=border[j],[u,v]=border[(j+1)%border.length]
  const dx=u-x,dz=v-z,l2=dx*dx+dz*dz||1
  const left=max(0,floor(col(min(x,u)-band))),right=min(size-1,ceil(col(max(x,u)+band)))
  const top=max(0,floor(row(min(z,v)-band))),bottom=min(size-1,ceil(row(max(z,v)+band)))
  for(let iz=top;iz<=bottom;iz++){
   const b=cz+(iz-.5*(size-1))*inv-z
   for(let ix=left;ix<=right;ix++){
    const a=cx+(ix-.5*(size-1))*inv-x,t=clamp((dx*a+dz*b)/l2,0,1)
    const distance=sqrt((a-t*dx)**2+(b-t*dz)**2),k=iz*size+ix
    values[k]=min(values[k],round(255*distance/band))
   }
  }
 }
 const tex=new T.DataTexture(values,size,size,T.RedFormat,T.UnsignedByteType)
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 uni.tTownRange.value=tex
 uni.townFrame.value.set(cx,cz,1/dim)
 uni.townScale={value:1/current.texSize}
}
// Streets, trees and the outer ground fade together. Keep the edge clear,
// then restore the lighter background well beyond the first city block.
function jwTownAirGL(){return `
uniform sampler2D tTownRange;
uniform vec3 townFrame;
#ifdef LANDING
uniform float townScale;
vec4 jwTownSurface(vec2 atlasUV){
 vec2 p=wp.xz-townFrame.xy;
 float d=texture2D(tTownRange,.5+p*townFrame.z).r;
 vec2 uv=p*vec2(1.,-1.)*townScale;
 float edge=max(abs(uv.x),abs(uv.y));
 float detail=(1.-smoothstep(.306,.782,d))*(1.-smoothstep(.475,.499,edge));
 // Most pixels are entirely on one atlas. Supply explicit gradients
 // so the mip level remains continuous within the narrow blend band.
 vec2 a=dFdx(atlasUV),b=dFdy(atlasUV),c=dFdx(uv),e=dFdy(uv);
 vec4 result=vec4(0.);
 if(detail<1.)result=textureGrad(tTown,atlasUV,a,b);
 if(detail>0.){
  vec4 nearTex=textureGrad(tLand,.5+uv,c,e);
  result=detail>=1.?nearTex:mix(result,nearTex,detail);
 }
 return result;
}
#endif
vec3 jwTownAir(vec3 body){
 vec2 p=wp.xz-townFrame.xy;
 float d=texture2D(tTownRange,.5+p*townFrame.z).r;
 float outer=smoothstep(.04,.98,d);
 vec2 uv=abs(p/vec2(1060.,807.));
 float range=.85*max(uv.x,uv.y)+.15*length(uv);
 float farFog=smoothstep(.68,1.087,range)*smoothstep(.035,.54,d);
 if(roaming<.5){
  body=mix(body,vec3(dot(body,vec3(.247,.656,.097))),.23*outer);
  farFog=mix(farFog,1.,.263*outer);
 }
 return mix(body,hazeCol,farFog);
}
`}

// Ornamental tree positions are in world metres. Use the same material
// and leaf fall as the campus without affecting campus random sequences.
function jwTownTree(x,z,h,w,v,level){
 const tone=v<.124?v:v<.37?.128+.111*(v-.124)/.246:.24+.759*(v-.37)/.63
 const bark=tint(0x815437,.885+.114*sin(x+z))
 const r=w*(v<.124?.372:.563),s=clamp(h*.046,.187,.611)
 ;(current.groveTrees??=[]).push([x,z,0,h,r,s,bark,tone,0,level])
 if(level===1&&tone>=.24&&x>96&&x<1632&&z>-96&&z<1440)jwFallSite(x,z,r,tone)
}

// The area outside the surveyed campus is scenery. Its top face has the exact
// campus contour cut out. These meshes never supply walk cells or routes.
function jwPerimeter(){
 if(flat||current.jwPerimeter)return
 const {cx,cz,border}=current,plan=current.townPlan??jwTownPlan(),dim=2460,N=mobile?1152:1536
 current.townPlan=null
 const {park,trails,rivers,rail,roads,trunks,track,bridges,lots,trees,far}=plan
 // Moon Lake looks towards the stepped apartment rows beyond Xuede Road.
 // Their wing lengths and roof pairs follow moonHorizon17. Keep the
 // perimeter's simplified road returns and the campus cut-out clear.
 const homes=[]
 for(let [u,v,levels,beta,i] of [[36.42,332.24,17,2.112,0],[-26.824,335.1,17,2.121,1],[-91.723,338.1,17,2.552,2],[-181.81,374.1,18,0.389,3],[-239.298,376.632,17,0.776,4],[-294.217,378.062,17,0.617,5],[-352.656,379.191,18,0.634,6],[-405.273,380.732,18,0.717,7],[119.247,396.517,17,-0.41,8],[52.64,394.812,17,-0.697,9],[-59.912,391.74,18,-0.93,10],[-123.437,390.31,17,-0.801,11],[-203.467,428.277,18,-0.101,12]]){
  if(i<3)v-=9.81
  if(i===5)v+=19.61
  if(i===6||i===7)v+=33.53
  const [x,z]=jwWorld(715.015,897.617,-1.524,u,v)
  homes.push([x,z,beta-1.524,44.675,18.153,levels,i])
 }
 const layer=canvas(N),outerInk=layer.getContext('2d',{alpha:false}),deg=PI/180
 let g=outerInk
 const pix=N/dim
 g.setTransform(pix,0,0,pix,N/2-cx*pix,N/2-cz*pix)
 g.lineCap=g.lineJoin='round'
 let state=47632
 const next=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 function line(p,w,c,dash){
  g.beginPath();g.moveTo(...p[0]);for(let j=1;j<p.length;j++)g.lineTo(...p[j])
  if(dash){g.lineCap='butt';g.setLineDash(dash)}
  g.strokeStyle=c;g.lineWidth=w;g.stroke()
  if(dash){g.lineCap='round';g.setLineDash([])}
 }
 function oval(x,z,w,d,a,c){
  g.beginPath();g.ellipse(x,z,w,d,a*deg,0,TAU);g.fillStyle=c;g.fill()
 }
 function panel(x,z,w,d,c){g.fillStyle=c;g.fillRect(x-w/2,z-d/2,w,d)}
 function verge(p,s){
  return p.map(([x,z],j)=>{
   const [u,v]=p[max(j-1,0)],[i,k]=p[min(p.length-1,j+1)],f=s/(hypot(i-u,k-v)||1)
   return [x-(k-v)*f,z+(i-u)*f]
  })
 }
 // Match the lawn in begin(). A separate random stream keeps all street
 // furniture and tree positions intact when the stipple changes.
 panel(cx,cz,dim+8,dim+8,'#a9ca6d')
 g.beginPath();for(const p of park)g.lineTo(...p);g.closePath();g.fillStyle='#a7c96a';g.fill()
 for(let i=0;i<3200;i++){
  const x=round(next()*542)*4-255,z=round(next()*412)*4-160
  panel(x,z,24+round(next()*14)*4,12+round(next()*10)*4,i%2?'#8ebb671f':'#cce37a21')
 }
 const keep=state
 const grass=['#b5d46999','#a6c96899','#9ec16b99','#b4d77599','#a0c46899','#a5cc7099','#b1cb6999','#aac76699']
 for(let i=0;i<24900;i++){
  const x=floor(next()*542)*4-255,z=floor(next()*412)*4-160
  panel(x,z,4+floor(next()*5)*4,4+floor(next()*3)*4,grass[i%8])
 }
 state=keep
 // Leave room for each end cap outside the surveyed rim. The south
 // channel bends around the flats instead of being cut off diagonally.
 rivers[0][1].splice(0,2,[1542,310.15])
 rivers[1][1].splice(-2,2,[1080,1119.52])
 rivers[3][1].splice(-1,1,[337.8,1047.98])
 rivers[4][1].splice(0,2,[464.4,1226.6])
 rivers[4][1].splice(-2,2,[707,1194],[735.4,1197.6])
 rivers[5][1][0]=[969,1213]
 // The lane beyond the western gate is narrower than the street north
 // of the housing. Taper it to the exact line of the surveyed approach.
 const west=jwSurvey.old[13],[[u,v],[x,z]]=west[2],s=(v-z)/(u-x)
 const taper=[x-30,z-30*s]
 roads[1][1].splice(-2,2,taper)
 const lane=[west[1],[[x,z],[x+44,z+44*s]]]
 // Keep the western service road on the north bank. Its old continuation
 // painted grey asphalt down the middle of the canal past the crossing.
 roads[2][1][1]=[184.7,950.6]
 roads[15][1].splice(3,6,[206.4,974],[211,975.3])
 // The short lanes by the tracks and school have no matching approach
 // on campus. Let their kerbs turn back before the contour clips them.
 roads[3][1].splice(0,2,[355.3,661.3])
 roads[4][1][2]=[228.1,660]
 roads[14][1].splice(1,2,[132.5,803.6])
 roads[18][1].splice(0,5,[1348.7,185.3])
 roads[19][1].splice(0,2,[1211.4,127.7])
 roads[20][1][0]=[1380.6,201.6]
 roads[35][1].splice(-1,1,[452.4,1241.8])
 // The southern access drive stops on dry ground between two trees.
 const access=jwSouthAccess
 const network=[...roads,...trunks]
 const [lake,island]=jwParkLagoon(),quay=jwLakeQuay(59.3)
 // Reuse the unused margin of the existing high-resolution ground.
 // Both sets of pixels receive the same bank and road paths. The shader
 // blends into the lighter city atlas over the next block. No extra atlas
 // or geometry is needed, even on phones.
 function streets(){
  g.lineJoin=g.lineCap='round'
  // Erase the old survey stroke past the last bend of the south drive.
  // In the detailed pass, this is clipped strictly outside the survey.
  line([[605.1,1164.45],[598.3,1201.7]],16,'#a9ca6d')
  // A short stone landing widens the western end of the walk.
  const landing=[[1352,888],[1346,885],[1340,885],[1336,886]]
  line(landing,8.2,'#b5a486');line(landing,6.8,'#d5c8aa')
  line(quay,10.73,'#948769')
  line(quay,10.06,'#d7c9ab')
  line(quay,6.51,'#c2b599')
  line(quay,5.32,'#e1cfae')
  for(const p of trails)line(p,4.04,'#a1a277')
  for(const p of trails)line(p,3.3,'#dacfa6')
  // Small contact shadows stay put as the distant canopy thins in winter.
  for(const [x,z,r] of far)oval(x,z,r*.38,r*.29,0,'#39482f33')
  // Smooth both closed coastlines with quadratic arcs. The island
  // is a hole in every depth band, so its foliage stays on dry land.
  function coast(path,offset){
   const ring=verge([path[path.length-1],...path,path[0]],offset).slice(1,-1)
   const [u,v]=ring[0],[a,b]=ring[ring.length-1]
   g.moveTo((u+a)*.5,(v+b)*.5)
   for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[m,n]=ring[(i+1)%ring.length]
    g.quadraticCurveTo(x,z,(x+m)*.5,(z+n)*.5)
   }
   g.closePath()
  }
  for(const [extra,col] of [[5,'#7d9d59'],[3.2,'#d3bc96'],[1.5,'#847b66'],[.25,'#396f73'],[-1.7,'#80d3c9'],[-4.3,'#61c6c4'],[-7,'#51b7c0'],[-11,'#3daabb']]){
   for(const [w,p] of rivers)line(p,w+extra,col)
   g.beginPath();coast(lake,-extra*.5);coast(island,extra*.5)
   g.fillStyle=col;g.fill('evenodd')
  }
  line(rail,33,'#aba792');line(rail,29,'#807970')
  for(let j=-3;j<=3;j++){
   const row=verge(rail,j*3.95)
   line(row,2.56,'#5d5e5c');line(row,.94,'#bcbaa6')
  }
  // Ring track and centre circle north of the channel.
  g.save();g.translate(track[0],track[1]);g.rotate(track[2]*deg)
  const axis=[[0,-28.6],[0,28.6]]
  for(const [w,c] of [[79,'#81a16d'],[72,'#e5cfac'],[70,'#bf715d'],[63,'#d98c76'],[61,'#c87560'],[53,'#efd2a9'],[51,'#80ac70']])line(axis,w,c)
  g.strokeStyle='#f6e3b9';g.lineWidth=1.05;g.strokeRect(-22,-39,44,78)
  line([[-22,0],[22,0]],1,'#f6e3b9');g.beginPath();g.arc(0,0,7.3,0,TAU);g.stroke()
  g.restore()
  for(const [x,z,a,w,d,,k] of lots){
   g.save();g.translate(x,z);g.rotate(a*deg)
   panel(0,0,w+7.4,d+7.4,k===1?'#9fa78b':'#9bab82')
   panel(0,0,w+5.1,d+5.1,'#c6c3a3')
   panel(1.2,1.25,w+1.7,d+2.1,'#444e546a');g.restore()
  }
  // Lay the pavements first so that side streets meet without a kerb across them.
  for(let [x,z,a,w,d] of homes){
   g.save();g.translate(x,z);g.rotate(a*deg)
   panel(0,0,w+7.8,d+6.61,'#a4ac8d')
   panel(0,0,w+5,d+4,'#c4bda7')
   panel(1.5,1,w+1.8,d+2,'#5153498a')
   g.restore()
  }
  // Taper the two edges independently. The service drive and the
  // western gate both have plain pavement without a centre divider.
  const [tx,tz]=taper
  const extent=hypot(x-tx,z-tz)
  for(const [i,[pad,col]] of jwTownStreetInk.entries()){
   const [lip,ink]=jwTownLaneInk[i]
   for(const [w,p] of roads)line(p,w+pad,col)
   line(access[1],access[0]+lip,lip?ink:'#98968d')
   line(lane[1],lane[0]+lip,ink)
   g.save();g.translate(tx,tz);g.rotate(atan2(z-tz,x-tx))
   const a=(roads[1][0]+pad)/2,b=(lane[0]+lip)/2
   const tone=g.createLinearGradient(0,0,extent,0)
   tone.addColorStop(0,col);tone.addColorStop(1,ink)
   g.beginPath();g.moveTo(0,-a);g.lineTo(extent,-b);g.lineTo(extent,b);g.lineTo(0,a);g.closePath()
   g.fillStyle=tone;g.fill();g.restore()
  }
  for(const [pad,col] of [[5.45,'#8a876f'],[4.92,'#ead8b0'],[1.48,'#cbb893'],[.69,'#777368'],[0,'#838682']])
   for(const [w,p] of trunks)line(p,w+pad,col)
  for(const [w,p] of network){
   if(w>15)for(const s of [-1,1])line(verge(p,w*s*.431),.32,'#e5e0cc')
   if(w>7)line(p,w>15?.47:.35,w>15?'#ffd36c':'#efd39b',w>15?[5.3,4.25]:[4.2,5.6])
  }
 }
 streets()
 g=pen
 g.save()
 g.beginPath();g.rect(cx-dim/2,cz-dim/2,dim,dim)
 g.moveTo(...border[0])
 for(let i=1;i<border.length;i++)g.lineTo(...border[i])
 g.closePath();g.clip('evenodd')
 streets()
 g.restore()
 g=outerInk
 // Exterior objects are batched by their own 450 m sectors. Keep the rows
 // of windows in the shader so each block of flats needs only one facade.
 const batches=new Map()
 let count=0
 function piece(x,z,y,w,d,h,c,k=85,v=0,a=0){
  const key=floor((x+140)/450)+16*floor((z+210)/450)
  let arr=batches.get(key)
  if(!arr){arr=[];batches.set(key,arr)}
  arr.push(x,z,y+h/2,w,d,h,c,k,v,-a*deg,0);count++
 }
 function frame(x,z,a){
  const c=cos(a*deg),s=sin(a*deg)
  return (u,v,y,w,d,h,col,k,t)=>piece(x+c*u-s*v,z+s*u+c*v,y,w,d,h,col,k,t,a)
 }
 // The steps run along the tight inside edge. Alternate the height
 // and the end overlap slightly so the stone joints don't flicker.
 const edge=jwLakeQuay(54.8)
 for(let j=1;j<edge.length;j++){
  const [x,z]=edge[j-1],[u,v]=edge[j],a=atan2(v-z,u-x)/deg
  const p=frame((x+u)*.5,(z+v)*.5,a),w=hypot(v-z,u-x)
  const ash=j%3?0xc8bca6:0xc1b69f,lip=j%2?.012:0
  p(0,-.24,0,w+.04,1.25,.17+lip,ash)
  p(0,.87,0,w+.16,1.04,.29+lip,0xd9cab1)
  p(0,1.83,0,w+.24,.92,.42+lip,ash)
  // Keep the landings clear at the paths through the outer walk.
  if(j===3||j===6||j===10||j===16||j===19){
   for(const k of [-1,1])p(.98*k,8.1,0,.21,.56,.45,0x64584c)
   p(0,8.1,.45,2.67,.55,.12,0xa7744b)
   p(0,8.34,.57,2.67,.12,.41,0x92613d)
  }
 }
 for(const [x,z,a,w,d] of bridges){
  const post=frame(x,z,a),n=max(3,round(w/6))
  for(const s of [-1,1]){
   const edge=s*(d*.5-.25)
   post(0,edge,0,w,.47,.27,0xb3ac9c)
   post(0,edge,.93,w,.25,.17,0xced2c4)
   for(let j=0;j<=n;j++)post((j/n-.5)*(w-.37),edge,.27,.32,.36,.66,0xaba99d)
  }
 }
 const walls=[[0xd5c8ad,0xd2c9b9,0xcabda9],[0xbabdb4,0xcbbcac,0xb8c0bc],[0xd4c3ae,0xc7b397,0xc6a287,0xd9c3a6],[0xcbc6b5,0xbbb9b0],[0xb89c88]]
 const caps=[0x8e8c87,0x737e7e,0x868989,0xabada8,0x999891]
 for(const [x,z,a,w,d,f,k] of lots){
  const p=frame(x,z,a),tones=walls[k],h=k===4?f*3.02+1.48:f*[3.13,3.71,3.13,4.25][k]
  p(0,0,0,w,d,h,tones[floor(next()*tones.length)],k===1?82:k===4?84:81,f)
  p(0,0,h,w+.49,d+.49,.43,caps[k])
  const stairX=w*(next()-.5)*.44,stairW=k===4?12.7:w*.31
  p(stairX,.19,h+.43,stairW,d*.43,1.78,0xcac9b6)
  p(stairX,.19,h+2.21,stairW+.42,d*.43+.41,.24,0xe0dac8)
  // Coping, roof vents and recessed window courses read from both the
  // road and the map. Keep them in the existing street batches.
  const rim=k===4?0xd4cbb8:0xc6bfae
  for(let s of [-1,1]){
   p(0,s*(d*.5+.01),h+.43,w+.39,.33,.44,rim)
   p(s*(w*.5+.01),0,h+.43,.33,d-.31,.44,rim)
  }
  if(f>=6){
   const side=stairX>0?-1:1
   p(side*w*.341,0,h+.431,2.7,d*.46,.56,0x73777c)
   for(const i of [-1,0,1])p(side*w*.341,i*d*.149,h+.991,1.79,1.33,.32,0xa8b3b0)
   p(0,0,0,w+.36,d+.33,.65,0x857567)
   p(0,0,3.02,w+.54,d+.58,.26,rim)
  }
  // The two rows beyond Songhu Road have red-brown ends, pale bands
  // and five projecting balcony stacks across each broad side.
  if(k===4)for(const side of [-1,1]){
   p(side*w*.5,0,0,.78,d*.81,h+.13,0x9d5a45,83,f)
   for(let j=-2;j<=2;j++)p(j*6.12,side*d*.5,0,5.17,1.04,h-.94,j%2?0xa97563:0xddd7c9,84,f)
  }
 }
 // Window bays run the full height of each stack, including the two
 // projecting stair cores, without emitting one instance per pane.
 for(let [x,z,a,w,d,f,i] of homes){
  const p=frame(x,z,a),h=f*3.027+1.113
  const paint=[0xcbb8a1,0xbdac9e,0xc2b299,0xbeb7a7][i%4]
  p(0,0,0,w,14.252,h,paint,81,f);p(0,0,h,w+.287,14.632,.561,0xb7a999)
  for(let s of [-1,1]){
   p(11.006*s,.128,h,6.834,12.067,3.788,paint)
   p(11.006*s,.128,h+3.788,7.125,12.343,.463,0x958a7c)
   p(11.006*s,-6.026,h+.77,5.126,.281,2.36,0x6b675f)
   p(11.005*s,-8.312,0,5.148,3.214,h+1.061,0xbdae9f,84,f)
   p(11.005*s,-8.136,h+.621,5.119,4.189,.591,0xdcc5aa)
   for(let t of [-1,1]){
    p((11.005+t*2.924)*s,-8.812,0,.736,2.325,h+1.344,paint)
    p((11.005+t*2.924)*s,-8.832,h+.999,.973,2.832,.432,0xe5d3b7)
   }
   for(let t of [2.63,19.271]){
    p(t*s,-7.844,0,5.148,2.662,h-.333,0xddd1be,84,f)
    p(t*s,7.344,0,5.387,1.767,h-.431,0xddd1be,81,f)
   }
  }
 }
 // Put the base of each trunk on both atlases, so the shading doesn't
 // fade at the seam. Keep the original random order for the near rows.
 let treeTotal=0
 pen.save()
 function footprint(x,z,r,evergreen){
  oval(x,z,r*.49,r*.423,0,evergreen?'#34493653':'#34493629')
  oval(x,z,r*.158,r*.132,0,'#3c412850')
 }
 for(const level of [1,2])for(const [x,z,r] of level===1?trees:far){
  const h=r*(1.46+next()*.66),w=r*(.87+next()*.147),v=next()
  if(z>1190&&homes.some(([u,o,a,w,d])=>abs(u-x)<w*.5+2&&abs(z-o)<d*.5+2))continue
  if(level===1){
   g=outerInk;footprint(x,z,r,v<.37)
   g=pen;footprint(x,z,r,v<.37)
  }else if(abs(x-cx)>1090||abs(z-cz)>814)continue
  treeTotal++
  jwTownTree(x,z,h,w,v,level)
 }
 pen.restore()
 const atlas=new T.CanvasTexture(layer)
 atlas.anisotropy=4
 uni.tTown.value=atlas
 jwTownDistance(border,cx,cz,dim)
 const mat=new T.ShaderMaterial({uniforms:uni,vertexShader:vs,fragmentShader:jwTownFragment()})
 for(const batch of batches.values()){
  const mesh=blocksMesh(batch,mat)
  mesh.name='校外街坊';mesh.frustumCulled=true;mesh.computeBoundingSphere()
  world.add(mesh)
 }
 // A single planar ring at y=0 shares the identical vertices with jwLandform.
 // Draw it last among opaque meshes so covered fragments can fail depth early.
 const r=4300,outer=[[cx-r,cz-r],[cx+r,cz-r],[cx+r,cz+r],[cx-r,cz+r]]
 const vertices=p=>p.map(([x,z])=>new T.Vector2(x,z))
 const triangles=T.ShapeUtils.triangulateShape(vertices(outer),[vertices(border)])
 const geo=new T.BufferGeometry(),p=[],n=[],tone=[],code=[],uv=[],idx=[]
 for(const [x,z] of [...outer,...border]){
  p.push(x,0,z);n.push(0,1,0);tone.push(1,1,1,80);code.push(0,0,0)
  uv.push(.5+(x-cx)/dim,.5-(z-cz)/dim)
 }
 for(const [a,b,c] of triangles)idx.push(a,c,b)
 for(const [tag,attr,size] of [['position',p,3],['normal',n,3],['tone',tone,4],['code',code,3],['uv',uv,2]])
  geo.setAttribute(tag,new T.Float32BufferAttribute(attr,size))
 geo.setIndex(idx)
 const apron=new T.Mesh(geo,terrainMat)
 apron.name='校外地景';apron.layers.set(1);apron.renderOrder=2;world.add(apron)
 current.jwPerimeter={lots:lots.length+homes.length,bridges:bridges.length,trees:treeTotal,blocks:count,batches:batches.size+1}
}

function jwTownFragment(){return `
flat in vec4 vc;
flat in vec2 id;
flat in vec2 panelSize;
varying vec3 vn;
varying vec3 wp;
varying vec2 st;
uniform vec3 ambient,sunColor,sunDir,hazeCol;
uniform float quarter,night,wet,ice,haze,roaming;
${jwTownAirGL()}
float cityCell(vec2 p){
 vec3 v=fract(p.xyx*vec3(.11369,.13787,.12121));
 v+=dot(v,v.yzx+11.19);
 return fract(v.x*(v.y+v.z));
}
void main(){
 float k=vc.w,top=max(vn.y,0.),emission=0.,snow=ice*top;
 vec3 c=vc.rgb;
 if((k==81.||k==82.||k==84.)&&abs(vn.y)<.5){
  vec2 gl=st*vec2(max(1.,floor(panelSize.x/(k==82.?2.38:3.24)+.5)),id.y);
  vec2 q=abs(fract(gl)-.5),aa=max(vec2(.001),fwidth(gl)*.48);
  vec2 w=k==82.?vec2(.421,.343):k==84.?vec2(.401,.358):vec2(.296,.269);
  vec2 b=1.-smoothstep(w-aa,w+aa,q);
  float clear=1.-smoothstep(.16,.78,max(aa.x,aa.y));
  float windowCoverage=mix(4.*w.x*w.y,b.x*b.y,clear);
  // Keep window groups different on neighbouring buildings of equal size.
  float unit=cityCell(floor(gl)+floor(panelSize.yx)+floor(vc.rg*96.));
  vec3 pane=mix(vec3(.331,.412,.466),vec3(.556,.658,.716),unit*clear+.22*(1.-clear));
  if(k==84.)c=mix(c,vec3(.86,.819,.764),.73*clear*smoothstep(.358,.44,q.y));
  float detail=1.-smoothstep(.058,.23,max(aa.x,aa.y));
  vec2 edge=w-q;
  float reveal=min(edge.x,edge.y);
  float frame=1.-smoothstep(.019-aa.x,.042+aa.x,reveal);
  frame=max(frame,1.-smoothstep(.009-aa.x,.015+aa.x,q.x));
  float blind=step(.717,unit)*smoothstep(.575,.604,fract(gl.y));
  pane=mix(pane*vec3(.88,.939,1.034),vec3(.786,.785,.682),.79*blind*detail);
  pane=mix(pane,vec3(.215,.26,.281),detail*frame*.833);
  c*=1.+detail*.19*(1.-smoothstep(.012,.046,abs(reveal+.029)));
  c=mix(c,pane,windowCoverage*.93);
  c*=.872+.128*smoothstep(.0,.18,st.y);
  emission=windowCoverage*mix(.125,.86*step(.807,unit),clear)*(1.-detail*frame);
 }else if(k==83.&&abs(vn.y)<.5){
  vec2 p=st*vec2(max(1.,floor(panelSize.x*1.11)),id.y*3.);
  float near=1.-smoothstep(.12,.6,length(fwidth(p)));
  float course=step(.952,fract(p.y));
  c*=.947+.053*st.y+near*((cityCell(floor(p))-.5)*.113+.13*course);
  c=mix(c,vec3(.668,.59,.515),.72*(1.-smoothstep(.053,.065,st.y)));
 }
 c=mix(c,vec3(.917,.948,.966),snow);
 vec3 light=ambient*(.921+dot(vn,vec3(.064,.108,.033)))+
   sunColor*(.075+.09*top+.85*max(dot(vn,sunDir),0.));
 vec3 body=mix(c*light,vec3(1.,.819,.489),night*emission);
 if(quarter>2.5)body*=vec3(.977,1.,1.035);
 body=jwTownAir(body);
 if(roaming>.5){
  float dist=distance(cameraPosition,wp)*(roaming>2.5?.018:roaming>1.5?.103:1.);
  float mist=max(1.-exp(-dist*(.00161+.029*haze)),smoothstep(275.,550.,dist));
  body=mix(body,hazeCol,.97*mist);
 }else if(haze>.01)body=mix(body,hazeCol,min(.34,haze*.52)*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(body,1.);
}`}

// Satellite survey in world metres. The surveyed industrial railway, university
// school, Songhu Road towers, residential rows and Xinjiangwan Park waterways
// are clipped against the playable site. Local offsets resolve overlaps at its
// edge, including the school track and bridge approaches.
function jwTownPlan(){return {
rivers:[[22.44,[[1501.8,305.1],[1527.2,308.7],[1559,311.9],[1694.9,318.7],[1870.4,331.1],[1938.1,337.4],[2075,352]]],[21.88,[[1275,880],[1262,884],[1247.5,888.9],[1240.8,893],[1231.6,900.5],[1220.4,912],[1207.8,927.9],[1197.3,944.8],[1188.5,963.2],[1182.9,978.7],[1179.8,990.5],[1177.7,1002.3],[1176.9,1013.9],[1177.8,1021.8],[1179.9,1029.7],[1193.6,1065.8],[1195.1,1073.5],[1195.2,1080.9],[1193.4,1088],[1188.2,1098.9],[1181,1109.3],[1175.6,1115.1],[1166.4,1121.1],[1159.2,1123.3],[1151.4,1124.3],[1138.7,1124.4],[1089,1121],[1061.5,1116.5],[1031.5,1109.5]]],[15.71,[[1187,1105.5],[1205.8,1132.2],[1211.5,1142.5],[1214.1,1149.7],[1215.6,1157.2],[1215.8,1172.9],[1209.5,1213.7],[1202.4,1269.3],[1183.8,1375.7],[1165,1500]]],[15.71,[[-204,842],[65.9,942.4],[107.4,957.2],[198.5,987.7],[243.5,1004.4],[280.2,1020.2],[323.6,1040.7],[366.7,1062.8]]],[16.83,[[421.6,1233.8],[465.7,1229],[501.3,1223.8],[524.8,1218.9],[587,1203.4],[610.5,1198.8],[646.1,1194.6],[686,1192.4],[742.2,1192.6],[795.6,1195.1]]],[16.83,[[936.3,1208.9],[969.5,1213.1],[1013.3,1216.5],[1077.2,1218.2],[1209,1218]]]],
park:[[1188.7,718.7],[1279.3,647.0],[1392.0,721.2],[1539.2,746.3],[1590.7,765.8],[1573.8,874.2],[1499.4,953.7],[1376.1,955.3],[1246.3,920.0],[1143.4,897.5],[1094.4,837.0]],
trails:[[[1177.7,798],[1178.2,798.2],[1185.3,800],[1188.9,800.1],[1196.3,798.4],[1208.5,791.8]],[[1256.2,817.3],[1255.3,818.4],[1245.3,827.3],[1242.1,829.3],[1234.4,831.7],[1207.2,833.2],[1199.1,834.4],[1192.6,837.3],[1190.2,839.6],[1186.7,846.3],[1184.1,854.9],[1183,863.6],[1184,870.6],[1185.6,873.1],[1188,875.1],[1194.8,878],[1228,884.2]],[[1147.1,833.2],[1160.2,843.1],[1170.4,849.1],[1192.6,860.2],[1208.6,867.4],[1224.7,872.6],[1236.2,874],[1246.8,872.4],[1257.1,867.5],[1267.2,860.1],[1276.2,851.1],[1283.4,841.5],[1286.2,833.3]],[[1341.4,753.6],[1343.8,750.5],[1361.2,721.9]],[[1171.1,805.5],[1188.8,808],[1204.3,812],[1223.4,818.7],[1245.6,828.2],[1263.4,837.3]],[[1164.2,888.4],[1177.3,872.5],[1183.2,867.9],[1186.5,866.4],[1194,864.6],[1202.3,864.4],[1219.5,867.1],[1234.9,872.3],[1241.3,876.4],[1249.5,884.9]],[],[[1297.7,726.8],[1307.9,708.6],[1313,703.7],[1315.9,703],[1323.2,704.9],[1331.5,709.6],[1338.8,715.3],[1343.1,720.5],[1343.7,722.6],[1343.1,724.6],[1336.1,730.6],[1317.1,738.7]],[],[[308,1090.4],[331.3,1098.3]],[[506.8,1172.7],[544.9,1198.4],[568.9,1212.6],[583,1219.1],[593.8,1223],[604.9,1225.9],[619.9,1228.1],[642.9,1228.4],[666.5,1225.9],[694.5,1220.5],[763.6,1204.6],[776,1202.7]],[[951,1218.4],[963.6,1217.6],[982.2,1213],[1003.7,1203.6],[1021.3,1193.8],[1075.1,1161.1]],[[1462.9,378.6],[1471.3,379.4],[1478.5,381.4],[1488.8,386.4],[1499.1,393.2],[1509,401.3],[1517.8,410.3],[1524.9,420],[1528.3,426.7],[1531.6,437.7],[1533.1,449.9],[1532.9,462.7],[1531.3,475.4],[1527.4,491.2],[1523,501.4],[1513.4,513],[1500.7,523.3],[1469.2,545.2],[1460.1,553.4],[1452.8,562.6],[1449.1,569.8],[1444.8,582.2],[1435.5,627.7],[1432.3,639.4],[1428,648.8],[1422,655],[1417,657],[1411.2,657.5],[1404.9,656.6],[1394.5,653.2],[1379.3,645.6],[1343,623.8],[1324.9,614.3]],[[1536.7,694.7],[1492.2,676.4],[1469.6,668.5],[1454,664.7],[1429.4,662.2],[1418.4,658.9],[1411.7,654.8],[1401.7,646.2],[1392.9,636],[1386.8,625.7],[1384.7,616.7],[1386.4,611.3],[1390.4,606.2],[1399.6,598.9],[1436.4,576.8],[1446.6,568.3],[1451.4,562.1],[1459,548.4],[1466.6,529.6],[1472.1,509.8],[1476.2,485.7],[1479.7,455.8],[1480.6,437.8],[1479.3,425.8],[1475.5,416.2],[1471.1,411.8],[1461.6,408],[1449.4,406.5],[1414.6,405]],[[1033.8,56.4],[1042,56.9],[1052.4,60.1],[1090.7,81.9],[1108.9,90.8],[1127.4,98.7],[1150,106],[1173.4,110.5],[1189.4,112.2],[1209.7,113],[1246.2,111],[1269.9,107.5],[1308.6,95.8],[1324.1,93.8],[1343.7,96.2],[1383.9,106.5]]],
rail:[[607,-177],[566.5,-68.3],[520.6,38.3],[504,79],[476.3,158.3],[466.2,184.4],[427.6,268],[379.9,378],[352.9,436.2],[336.4,468.1],[324.1,488.6],[310.4,508.2],[255.9,577.6],[235,607],[216,637.5],[175.8,706.7],[150.8,747.7],[106,818.8],[68.4,875.4],[35.8,921],[-34.6,1013.2],[-66.8,1059],[-101.2,1112.9],[-178,1240]],
roads:[[9,[[111.9,505.2],[116.6,494],[146,446.3],[163.2,414.8],[209.2,317],[262.9,196.3],[288.3,142],[315.6,88.6],[362.6,3.3]]],[10.1,[[47.7,478.6],[162.3,526.1],[214.4,546.4],[256.2,560.4],[348.1,588.5],[389.5,603.2],[422.6,617.3],[502.2,654.9],[544.3,671.4]]],[8.4,[[145.4,1015.9],[198.3,927.3]]],[8.4,[[345.8,676.5],[350.9,668],[368.3,641.2],[388.8,611.6],[458,518.4],[483.4,482.5],[520.3,425.5],[557.6,363.9],[612.8,266.3],[678.6,142.6],[716.3,67.6],[789.5,-83.9],[862,-221]]],[6.2,[[85.9,606.4],[208.8,653.2],[241.9,664.8]]],[8.4,[[501.2,449.6],[580.4,496.4],[617,515.4]]],[6.7,[[564.1,352.4],[552.7,346],[606.2,373],[662.1,395.2],[684,405],[684,405.1]]],[7.9,[[622.8,239.1],[676.3,266.3],[726.7,290.7],[751.3,300.3]]],[8.4,[[812.7,205.1],[766.3,178.8],[682.1,132.6],[639.2,111.2],[591.7,90.1],[506.3,55.8],[450,35.1],[400.6,18.7],[254.6,-27.6],[217.9,-45.2]]],[9,[[656.7,453.6],[640.6,444.2],[590.8,418.6],[570,406.7],[546.9,391],[495.4,352.6],[468.6,335.4],[433.3,316.7],[357.6,281.2],[345.8,305.5]]],[10.7,[[501.1,-106.5],[485.2,-76.9],[453.8,22.4],[444,48.6],[434.4,70.5],[419.8,98.9],[382.5,165.3],[327.7,272.1],[286.4,345.3],[244.2,413.4],[224,443.1],[202.7,472],[167.1,515.2],[83.4,609.2]]],[8.4,[[412.8,449.8],[431.9,416.2],[462.6,379.2],[477.7,355.8],[496.2,320.2],[534.5,249.9],[547.7,220.8],[560.8,187.2],[577,137.8],[587,95.2],[593.9,51.7],[609,-69.6]]],[8.4,[[70.4,275.5],[197.9,337.1],[305.4,390.4],[347.9,412.8],[413.2,450]]],[7.9,[[118.7,795.7],[144,739],[193.3,638.5],[231.1,559],[249.7,523.6],[289.4,454.1],[316,403]]],[9.5,[[81.9,774.8],[144.5,810.4],[150.9,814.4]]],[9,[[172.5,930.9],[185.1,950.6],[199.6,969.5],[207.8,977.9],[216.8,985.5],[236.7,998.7],[336.8,1050.9],[358.5,1061]]],[7.3,[[830,1503],[935,1347],[998,1259.1],[1017.2,1233.5],[1037.6,1209],[1054.5,1192],[1073.1,1176.6],[1121.8,1140.2],[1136.9,1127.1],[1147.8,1115.8],[1157.6,1103.4],[1166.3,1090.1],[1195.8,1035.3]]],[7.3,[[958.6,1168.4],[959.7,1168.8],[967.4,1170.5],[987.2,1172.2],[1033.6,1171.9]]],[12.9,[[1295,190.1],[1309.6,191],[1325.8,190.8],[1337.6,189.1],[1345.1,187],[1352.3,183.6],[1376.8,169.4],[1387.8,165.3],[1399.2,162.3],[1411.1,160.3],[1427.4,158.9],[1444,158.9],[1460.6,160.3],[1481.4,163.6],[1497.6,167.4],[1517.2,173.4],[1535.5,180.6],[1546,186],[1559.5,194.3],[1604.5,226.2]]],[9.5,[[1208.5,148.4],[1209.9,139.5],[1220.3,56.1],[1230.3,-70.8],[1236,-223]]],[9.5,[[1381.7,222.2],[1379.9,189.9],[1380.9,170],[1383.9,146.3],[1390.7,110.9],[1411.1,20.9],[1437.1,-86.3],[1480,-215]]],[7.3,[[673.2,152.9],[700.3,99.3],[718.1,68.1],[737.7,37.9],[790.9,-39],[772.2,-48]]],[8.4,[[1560.2,807],[1552.2,800],[1550,787],[1556.5,754],[1567.5,732.7],[1617.3,645.9],[1676.7,536.5],[1695.8,496.8],[1708.9,463.5],[1717.1,436.9],[1724.1,409.8],[1730.7,378.4],[1737.7,338.9],[1743.3,299.3],[1750,215.4],[1752.7,195.6],[1757.2,172.2],[1764.1,145.2],[1773.4,114.6],[1818.2,-13.9],[1863,-221]]],[8.4,[[1537,726.1],[1534.2,740.2],[1592.9,752.5],[1628.5,758.4],[1672.2,764],[1708,766.5],[1735.8,766.5],[1767.8,764.8],[1897.8,752]]],[7.3,[[1529,514],[1589.7,534.3],[1636.1,546.4],[1733.8,567.7],[1886.9,596.6]]],[7.3,[[1540,362],[1555.6,374.6],[1565.5,380.9],[1576.1,385.6],[1591.1,389.8],[1615.1,392.8],[1665,394.3],[1685.4,396],[1845.9,422.7]]],[7.3,[[-71.9,1107.9],[-39,1013.3],[-25,975.8],[-9,939.3],[9,903.7],[34.8,858.5],[71.1,800.7],[106.3,747.2],[157.2,675.4],[176.6,645.1],[207.9,589.4],[266,477],[273.8,481.4]]],[7.3,[[-37.4,481.2],[31.3,354.6],[60.3,297.6],[82,250.3],[137.9,121.9],[223.4,-56.7]]],[9.5,[[237.6,253.1],[393.4,328.6],[435.3,351.9],[514.3,399.5],[530.2,409.1]]],[11.8,[[949,64.3],[941.6,47],[934.2,33],[925.9,19.4],[907.1,-6.4],[854.9,-70.2]]],[8.4,[[1298.8,621.6],[1333.9,644.9],[1382.7,680.1],[1396.4,688.3],[1414.2,697.2],[1444,709.3],[1474.5,718.7],[1490.4,721.4],[1530.7,724.8],[1546.3,727.9],[1564.5,735.5],[1594,753]]],[8.4,[[1103.3,873.6],[1110,880.3],[1128.4,895.4],[1138.4,901.7],[1149,907],[1179.2,918],[1202.4,924.6],[1218,927.8],[1285.8,935.5],[1309.3,939.9],[1339.8,949.6],[1403.3,974.8],[1418.5,979.6],[1433.9,983.2],[1465.5,987.7],[1545.5,993.8],[1603.3,1002.6]]],[9.5,[[1020,967.4],[1078.7,990.6],[1120,1005.7],[1158,1018],[1265.4,1050],[1344.4,1078.7],[1374.9,1088.1],[1402.1,1094.2],[1437.6,1099.5],[1561.2,1110.6],[1556.6,1173.9]]],[8.4,[[1376.3,1159.4],[1373.3,1137],[1371.8,1113.1],[1372.8,1097.6],[1374.8,1086.2],[1378.1,1075.2],[1384,1060.6],[1399.7,1032.5],[1441,971.8],[1457.8,949.5],[1503.3,893.5],[1533,850.9],[1552.4,820.4],[1566.5,796.2],[1577.4,774.9],[1590,747]]],[8.4,[[1565.9,1174.6],[1398.4,1162.3],[1298.9,1149.1],[1263.1,1145.4],[1227.3,1144.1],[1183.4,1146],[1155.4,1148.6],[1123.6,1152.7],[1064.6,1163.4],[1029.9,1172.8],[957.6,1196.8],[949.3,1199.3]]],[8.4,[[829.3,1227.4],[805.5,1231.9],[750.1,1240],[698.5,1245.2],[642.4,1248.2],[578.1,1248.6],[522,1246.6],[466.3,1242.6],[430.7,1238.3]]],[8.4,[[282.9,1206.8],[139,1167.1],[75.2,1151],[-3.7,1022.8]]]],
trunks:[[17,[[299.1,1223.1],[261.1,1294.9],[235.6,1340.2],[206.4,1387.9],[141,1490]]],[17,[[957.5,68.1],[1027,-33.1],[1123,-168]]],[17,[[893.4,111.4],[829.6,73.8],[734.4,22.6],[605.6,-50.2],[476,-120]]],[17,[[1501.3,356],[1544.9,361.8],[1608.9,365.2],[1644.8,365.5],[1732.9,363.1],[1776.9,363.1],[1836.8,365.6],[1958,373]]],[17,[[1416.3,242.8],[1429.8,201.2],[1449.5,127.5],[1456.2,108.8],[1462.6,94.4],[1472.1,77],[1485.1,57],[1533.8,-7.3],[1549.9,-30.4],[1574.7,-71.5],[1624,-158]]],[17,[[908,1241],[857,1470]]],[17,[[151.6,917],[141.6,921.6],[127.6,929.4],[90.7,953.7],[43.8,991.2],[14.3,1011.7],[-23.1,1034.7],[-118,1089]]]],
track:[1323.5,106,-5],
bridges:[[168.3,977.6,-59.16,20.7,11.8],[1031,1217,-50.13,26.1,10.7],[1139,1124,-44.67,34.9,10.7],[1187.7,1050.3,-61.71,33.6,10.7],[1552.5,774.5,-78.86,25.6,11.8],[1740.1,321.9,-81.95,27.1,11.8],[1.5,918.5,-63.18,20.4,10.7],[1209.7,925.7,11.69,28.8,11.8],[1542.7,835.5,-57.55,44,11.8],[1212.3,1144.8,177.52,21.2,11.8],[93.5,952.2,144.85,23.8,20.4]],
lots:[[1458,395,-5,35,13.1,17,4],[1451,432,5,35,13.1,15,4],[1431,479,5,35,13.1,14,4],[1416,530,10,35,13.1,16,4],[1405,578,13,35,13.1,17,4],[1491,445,4,35,13.1,16,4],[1486,486,3,35,13.1,15,4],[1476,548,4,35,13.1,15,4],[1457,596,1,35,13.1,18,4],[1335.5,719.2,31,27.5,24.1,2,1],[1432.8,743.4,12,28.1,15.1,2,0],[654.5,288.9,31,24.1,22.4,7,1],[548,588,-6,33.1,11.2,10,2],[435,651.4,25,39.8,14.6,9,2],[733.3,134.7,31,35.9,25.8,8,1],[694.2,203.4,31,34.8,25.8,8,1],[731,225.7,31,34.8,25.8,7,1],[672.1,238.3,31,35.3,25.8,8,1],[635.1,341.2,31,32.5,22.4,6,1],[561.6,461.1,31,31.4,22.4,5,1],[599,481.7,31,33.7,22.4,7,1],[766.6,83.5,31,31.4,23.6,7,1],[805.1,108.6,31,31.4,23.6,8,1],[785.3,140.6,31,30.9,23.6,7,1],[498.5,521.4,-9,37.6,11.8,11,2],[544.5,513.4,-9,37,11.8,11,2],[502.2,550.1,-9,35.3,11.8,11,2],[551.6,542.5,-9,35.9,11.8,11,2],[390.6,672.4,25,37,13.5,8,2],[435.8,696.9,25,37.6,13.5,9,2],[317.4,641.8,4,30.3,11.8,7,2],[539.1,180.5,28,26.4,19.1,2,3],[593.3,211.7,28,26.4,19.1,2,3],[524.4,205.8,28,27.5,19.1,2,3],[581.4,234.2,28,26.9,19.1,2,3],[513.6,230.6,28,26.4,19.1,2,3],[569.5,260.1,28,26.4,19.1,2,3],[501.7,253.6,28,25.8,19.1,2,3],[556.5,283.1,28,26.9,19.1,2,3],[489.3,275.6,28,27.5,19.1,2,3],[544,304.5,28,26.4,19.1,2,3],[475.7,299.8,28,27.5,19.1,2,3],[531.5,330.4,28,27.5,19.1,2,3],[634.7,132.9,28,31.4,20.8,3,3],[620.5,160.5,28,31.4,20.8,3,3],[608.6,189.7,28,29.2,20.8,3,3],[436.5,486.9,-60,44.9,20.2,3,3],[465.4,439.1,-60,47.7,20.2,3,3],[374,533.8,-60,41.5,19.1,2,3],[397.8,492.7,-60,38.7,19.1,2,3],[395.8,550,-60,41,19.1,2,3],[301.9,227.6,26,30.9,15.7,6,0],[373.4,263.8,26,33.1,15.7,7,0],[270.2,288.9,26,30.9,15.7,6,0],[342.8,325.7,26,32.5,15.7,6,0],[257.1,321.6,26,30.9,15.7,6,0],[328.6,354.4,26,32.5,15.7,7,0],[128.3,397.4,25,36.5,12.3,8,2],[117,426.6,25,35.9,12.3,8,2],[102.2,452.5,25,36.5,12.3,9,2],[340,606.4,22,34.8,12.9,5,0],[283.4,615,22,35.3,12.9,4,0],[120.2,645,25,31.4,13.5,6,0],[108.2,670.8,25,30.3,13.5,6,0],[95.2,698.4,25,33.1,13.5,7,0],[85,722,25,30.9,13.5,7,0],[71.9,750.7,25,30.9,13.5,7,0],[255.6,954.8,21,33.1,12.9,5,0],[243.7,977.9,21,32.5,12.9,7,0],[292.4,991.1,27,32,15.7,8,2],[331.5,1011.2,27,32.5,15.7,9,2],[261.7,1051.3,27,32,15.7,7,2],[300.9,1069.1,27,33.1,15.7,7,2],[1075.7,14.1,25,42.6,14.6,6,0],[1123.2,35.3,25,43.2,14.6,8,0],[1174.1,61.4,25,42.1,14.6,7,0],[1063.2,40.6,25,41,14.6,7,0],[1111.3,63.9,25,41,14.6,7,0],[1161.6,87.3,25,42.6,14.6,8,0],[1246.7,99.8,13,35.3,15.1,3,0],[1239.8,127.4,13,35.3,15.1,5,0],[1269.6,16.1,12,42.1,14.6,4,0],[1318.8,27.1,12,39.3,14.6,4,0],[1366.9,38.6,12,40.4,14.6,4,0],[1261.5,49.8,12,41,14.6,5,0],[1469.6,207.7,15,37.6,15.7,4,0],[1518.8,218.7,15,38.1,15.7,6,0],[1566.3,233.1,15,39.3,15.7,6,0],[1560,262.3,15,37.6,15.7,5,0],[1497,120.6,15,41,14.6,4,3],[1543.4,135,15,40.4,14.6,4,3],[1595.4,148.8,15,41,14.6,4,3],[1588,175.2,15,38.7,14.6,4,3],[1507,409.6,7,37.6,11.8,7,2],[1553.5,415.1,7,39.8,11.8,7,2],[1551.1,443.7,7,37.6,11.8,9,2],[1544.7,475.7,7,37,11.8,7,2],[1395.2,556.7,-11,39.3,12.3,9,2],[1355.2,596.7,-11,38.7,12.3,10,2],[1449.5,578.3,-11,38.1,12.3,10,2],[1573.2,501.4,9,38.1,12.9,11,2],[1566.1,563.8,9,39.3,12.9,12,2],[1506,584.2,9,38.7,12.9,12,2],[1557.5,591.9,9,37.6,12.9,12,2],[1501.9,617.9,9,37.6,12.9,12,2],[1555.1,623.3,9,36.5,12.9,12,2],[1454.7,635.6,25,39.8,12.9,7,2],[1397.6,640.3,25,39.8,12.9,7,2],[1441.7,662.6,25,38.7,12.9,7,2],[1520.7,654.9,11,41,12.9,9,2],[1572.2,662,11,38.7,12.9,8,2],[1516.1,685.8,11,40.4,12.9,8,2],[1137,934,22,37.6,13.5,7,2],[1081.5,946.6,22,37.6,13.5,9,2],[1125.6,966.6,22,37.6,13.5,7,2],[1035.1,1024.8,10,36.5,13.5,10,2],[1079.8,1031.9,10,35.9,13.5,11,2],[1127.4,1039.6,10,33.7,13.5,9,2],[1029.8,1054.6,10,35.9,13.5,10,2],[1075.2,1063.4,10,35.9,13.5,10,2],[1119.9,1073.8,10,34.8,13.5,11,2],[1260.6,966.5,21,35.9,12.3,8,2],[1308.7,986,21,35.9,12.3,9,2],[1350.6,999.8,21,34.8,12.3,10,2],[1248.1,996.9,21,35.9,12.3,9,2],[1294.5,1011.9,21,35.3,12.3,8,2],[1340.3,1032.4,21,35.3,12.3,10,2],[1239,1019.4,24,35.9,11.8,7,2],[1283.7,1038.8,24,35.3,11.8,9,2],[1259.9,1094,24,36.5,11.8,7,2],[1304.6,1114.5,24,35.3,11.8,8,2],[1518.9,958.1,3,35.9,12.3,5,2],[1562.6,961.2,3,33.7,12.3,6,2],[1467.7,1008.3,3,36.5,12.3,4,2],[1513.6,1010.3,3,33.7,12.3,4,2],[1557.8,1012.9,3,34.8,12.3,5,2],[1467.5,1033.5,3,34.2,12.3,5,2],[1512.9,1034.4,3,35.9,12.3,4,2],[1554.9,1036.5,3,35.3,12.3,4,2],[1423.1,1054.5,3,35.3,12.3,6,2],[1465.7,1058.8,3,34.8,12.3,6,2],[1509.4,1060.8,3,33.7,12.3,5,2],[1554.2,1062.3,3,35.3,12.3,5,2],[1466.1,1084.1,3,35.3,12.3,6,2],[1510.3,1088.3,3,34.2,12.3,5,2],[1555.1,1090.4,3,34.8,12.3,6,2],[1605.2,870.1,10,35.3,14.6,7,2],[1554.6,890.5,10,35.3,14.6,6,2],[1602.2,898.2,10,35.9,14.6,6,2],[1549.4,920.3,10,34.2,14.6,5,2],[1597,925.2,10,35.9,14.6,5,2],[1627.4,417.5,7,36.5,11.8,8,2],[1675,421.2,7,37.6,11.8,7,2],[1623.3,449.5,7,35.9,11.8,8,2],[1668.7,456.1,7,38.7,11.8,8,2],[1616.4,484.9,7,35.9,11.8,7,2],[1664.5,493.7,7,37.6,11.8,8,2],[1710.8,533.9,7,38.1,11.8,6,2],[1600.6,600.1,11,39.3,13.5,7,2],[1700.2,618.2,11,40.4,13.5,6,2],[1748.3,629.7,11,38.1,13.5,7,2],[1800.4,639.6,11,41,13.5,7,2],[1694.4,650.8,11,38.7,13.5,6,2],[1745.4,660.6,11,38.7,13.5,5,2],[1794,670.5,11,41,13.5,7,2],[1639.9,673.5,11,39.8,13.5,7,2],[1689.7,683.9,11,38.7,13.5,5,2],[1739,694.3,11,39.8,13.5,7,2],[1789.9,702,11,41,13.5,6,2],[1630.2,706.1,11,41,13.5,7,2],[1681.7,712.6,11,39.3,13.5,7,2],[1732.7,724.1,11,41,13.5,5,2],[1781.3,734.6,11,38.1,13.5,7,2],[89.5,323.4,26,37.6,14.6,7,0],[133.7,345.7,26,38.7,14.6,7,0],[223.1,388,26,37,14.6,5,0],[73.7,355.5,26,37.6,14.6,5,0],[58.9,387.6,26,38.7,14.6,7,0],[41.4,419.1,26,36.5,14.6,6,0],[24.9,451.2,26,37,14.6,7,0],[182.1,105.2,27,37,13.5,7,0],[224,126.9,27,35.3,13.5,5,0],[311.2,171.4,27,37,13.5,7,0],[165.7,135,27,37,13.5,6,0],[211,160.1,27,36.5,13.5,6,0],[150.4,167.7,27,34.8,13.5,7,0],[194,188.2,27,35.3,13.5,7,0],[137.9,196.3,27,34.8,13.5,6,0],[164.5,249,27,37.6,13.5,6,0],[-1.3,520.9,25,36.5,12.9,4,2],[45.7,540.9,25,34.8,12.9,5,2],[-14.3,549,25,34.8,12.9,6,2],[29.3,571.3,25,37,12.9,6,2],[-30.8,582.8,25,34.2,12.9,4,2],[18.4,603.3,25,35.9,12.9,4,2],[64.3,622.8,25,35.9,12.9,4,2],[-44.9,613.2,25,35.3,12.9,4,2],[2.6,632.6,25,34.8,12.9,6,2],[48.4,656,25,34.8,12.9,4,2],[-58.5,640.7,25,34.2,12.9,5,2],[-12.7,664.7,25,35.3,12.9,5,2],[33.6,685.8,25,35.3,12.9,5,2]],

trees:[[624.9,470.2,5],[675.3,391.1,5],[662.7,385.6,7],[530.4,654.3,7],[597.1,516.4,6],[715.3,331.6,5],[566.6,560.8,5],[348.2,653.8,5],[1310.5,641.4,7],[1061.3,950.4,5],[722.8,299.6,6],[1103.1,900.8,5],[1321.6,624.7,7],[481.6,729,5],[1047.2,963.9,5],[1164.5,834.9,5],[1290.5,661.4,5],[509.3,669.3,5],[644,434.4,6],[338.1,653.9,5],[562.7,569.8,5],[1200.9,126.3,7],[686,363.8,5],[799.6,186.2,7],[370,657.1,5],[1395.7,479.6,5],[737.5,279.9,5],[199.7,944.4,6],[220.3,668.5,4],[522.1,674.3,7],[1024,1004.5,5],[882.8,88.6,5],[585,510,5],[1160.3,838.4,5],[1018.8,1033.1,5],[1072.2,1096.9,5],[550.1,618.7,5],[1122.2,903.2,5],[810.8,1241.1,6],[1353.7,579.1,5],[587,523.8,6],[1111.6,894.5,5],[267.1,626.7,5],[609.2,439.6,7],[886.6,1271.5,6],[462.6,720.7,5],[1029.5,1162.6,7],[1391.1,200.9,7],[851.1,109.3,5],[484.2,658.4,7],[1519.9,372.9,6],[380.4,641.2,6],[1151.5,854,5],[1303.9,649.7,8],[554.8,566.7,7],[300.4,968.5,5],[492.5,638.3,7],[331.6,985.7,5],[759.5,261.8,5],[1425.8,409.3,5],[586.5,1185,5],[1538.6,289.2,5],[1537.2,339.7,5],[929.9,50,7],[200.5,953.8,7],[1379.7,541.4,5],[1344.2,580.9,5],[583,550.1,5],[293.3,639.7,6],[1390.6,187.3,7],[508.2,688.5,5],[495.1,717.4,4],[633.6,452.2,7],[1068.6,975.3,6],[209.1,964.5,7],[556.3,597.9,5],[517.6,649.3,7],[1135.2,863.6,5],[1031.9,36.1,5],[1054.9,1075.3,5],[273.2,632.5,6],[1369.4,188.4,7],[637.3,375.5,7],[644.4,398,6],[472.7,725.2,5],[789.8,203.6,7],[1203.4,108.8,7],[504.9,644.2,5],[119.9,888.4,5],[621.4,445.9,7],[778.7,226.4,5],[318.2,977.9,5],[365.4,664.1,6],[577.5,525,6],[1501,383.3,7],[103.9,927.9,7],[1090.5,929.7,5],[490,731.3,5],[704.7,328.5,4],[276.8,1234.7,6],[1415.3,204.4,5],[331.7,1059.9,5],[767.5,1207.7,5],[443.7,684.5,5],[611.4,1181.8,5],[1111.4,908.8,6],[363.3,630.9,5],[533.9,603.2,4],[485.6,713.5,5],[1440.5,214.5,7],[260.3,1210.9,7],[945.1,28.6,5],[355.7,642.3,6],[1425.2,416,5],[1055.9,970.2,6],[1061.6,1092.4,5],[408.6,666.1,6],[523.7,614.5,8],[1136.6,888.7,6],[1115.7,83,6],[923.5,37.9,6],[797.3,1243.2,6],[1344.3,640.1,5],[1130.1,876.6,5],[808.1,178.2,6],[996,1162.7,6],[619.6,421.8,6],[1082.1,928.6,4],[1390.5,507.1,5],[159.3,956.7,5],[131.4,728.1,7],[1533.5,374.7,6],[567.8,553.7,5],[420.3,661.6,6],[597.2,1183.2,5],[168.5,957.7,7],[1444.5,201.4,6],[462,1209.7,5],[453.8,689.5,5],[543.4,602.6,5],[340,990.2,5],[832.9,92.3,6],[108,761.9,7],[105.1,775.9,6],[1089.5,1103.7,7],[631.6,392.9,6],[349.3,1030.5,5],[705.2,335.6,5],[793.6,1223.5,6],[561.1,496.6,7],[953,34.7,5],[710.5,293.7,5],[1421.2,441.3,5],[975.7,1180.7,5],[1068.8,56.1,5],[1069.6,957.3,4],[550.3,574,6],[988.5,-2.2,7],[134.3,816.1,6],[637.5,1182.1,4],[1221.8,136.2,5],[969.1,1180.1,5],[881.9,1263.9,5],[1060.9,994.9,5],[347.8,994.6,5],[513.3,1182,5],[285.5,633.9,5],[1457.7,219.6,6],[1126.9,84.5,5],[239.2,1184.4,7],[1052,47.7,5],[1040,1178,7],[780,1225.5,7],[787.7,179.4,6],[127.5,946.6,6],[657.1,403.1,5],[314.7,627.2,5],[1100,934.7,5],[1395.3,539.8,6],[980.7,9.1,7],[1399.4,508.9,5],[1129.9,909.3,7],[471.8,652.6,6],[141,723,5],[1359.6,610.7,6],[618.9,387.9,6],[820.1,137.7,6],[1403.7,459.3,5],[765.9,190.1,5],[294,630.5,5],[982.3,1162.3,5],[371.6,608.4,7],[219,973.9,6],[247.1,1207.3,5],[1325,733,5],[371.1,619.7,7],[1024.1,997.2,5],[1365.1,728,5],[917.5,1264.3,5],[627.4,1179.2,5],[1412.2,440.2,5],[1088.9,69.1,4],[650,380.5,5],[575.2,1189.7,6],[468.1,1214.3,6],[235.9,962.2,5],[1155.3,99.7,5],[777.8,196.8,5],[390.1,656.1,4],[1048.1,989.9,5],[150.3,950.6,5],[422.3,629.1,7],[1161.1,900.8,7],[1333,632.3,7],[1541,270.1,5],[938.1,16.9,5],[530.7,576.9,5],[1070.2,1137.5,7],[757.8,1209.7,5],[972.9,20.4,7],[292,964.6,5],[147.3,705.8,5],[1448.2,216.8,5],[429.1,1283.9,5],[1250.9,142.8,5],[908.3,15.1,7],[1204.3,99.1,7],[1043.6,1000.1,8],[1012,14,7],[747.7,259.3,4],[397.1,618.2,6],[1340.6,613.1,4],[1279.4,160.1,5],[1524.7,264.5,5],[883.6,1284.8,7],[1345.4,741,7],[442.3,1249.8,6],[1035.4,984.8,5],[434.7,635,6],[1014.1,27.1,5],[115.4,920.3,7],[549.4,526.8,6],[241.5,989.5,7],[1379.6,736.4,7],[1098.4,70.6,5],[1069.3,1152.4,7],[833.5,142.5,5],[1049.7,1013.5,6],[112.9,721.5,7],[719.3,276.3,5],[94.7,794.2,5],[586.4,438,7],[965.2,31.6,5],[1046.2,1041.6,4],[128.9,865,4],[1105.7,1140.5,6],[839.9,105.6,5],[631.8,428.1,5],[677,361.8,4],[915.4,25.5,7],[1354.9,723.9,6],[252.4,1188,7],[1089.9,1137.4,7],[1482.6,387.8,5],[1079.2,1135.2,6],[455.9,1251.4,5],[270.4,1246.8,5],[612,468.2,4],[616.2,1183.9,4],[139.1,948.4,5],[572.9,503.6,6],[1410.4,458.9,5],[640.3,422,9],[1078.6,961.2,6],[607.4,415.6,5],[769.2,223.2,4],[1333.2,656.7,5],[319.1,1295.8,7],[416.4,1314.7,7],[538.8,1200,6],[557.1,554.9,6],[519.1,1204.5,6],[1158.9,921.3,7],[712.1,303.8,7],[319.6,1053.5,6],[123.5,739.3,6],[1370.6,742,9],[1039.7,44.6,4],[988.9,1161.4,5],[1374.6,547.8,4],[914.5,1277.7,7],[584.9,427.1,7],[1055.9,1155.4,5],[139.1,940.7,7],[496.6,664.3,6],[304.2,981,5],[1355.2,167.7,5],[1496.9,228.4,6],[1404.7,173.8,5],[1357.8,738.7,7],[1174,905.4,6],[483.2,1253.8,7],[310.4,974.6,5],[508,1199,6],[725.7,1232.4,5],[85.4,796.2,6],[1564.6,348.5,6],[135,735.3,6],[1206,85.5,6],[973.3,1277.3,7],[1510.5,397.3,6],[164.6,1003.3,7],[1321.9,649,6],[606.2,382.8,5],[964.4,1224.8,5],[1533.5,384.3,6],[411.4,656,4],[738.5,1229.6,6],[844.7,99.3,7],[727.1,1208.5,7],[233.9,1203.6,6],[273.8,625.2,5],[989.2,1196.8,5],[1148.4,895.5,5],[325.4,991.5,4],[614.3,1215.3,7],[283.4,599.9,5],[595.2,457,5],[335.8,1031.3,4],[1369.7,607.3,5],[770.2,1247.2,7],[565.7,1193.7,5],[1381.1,818,4],[1242.5,140.6,5],[521.1,584.8,9],[1492.5,384.3,5],[573,420.3,6],[324.2,628.3,4],[707.3,1208.7,7],[1048.8,1156.7,4],[243.2,963.3,6],[1555.9,292.7,5],[1380.6,573,4],[1535,326.4,6],[583.4,402.5,7],[388.2,630,7],[1089.2,1176.4,6],[745.9,1212.9,5],[1438.5,443.6,4],[981.3,1266.2,7],[686.6,1210,6],[645.9,1179.8,4],[511.3,1207.4,7],[1004.3,25.3,6],[1162.6,100.8,4],[697.3,1208.2,4],[382.3,652.8,4],[306.5,587.1,6],[743,1250.8,5],[194.1,594.7,7],[467.8,626.6,5],[1002.2,1192.5,5],[877.6,81.1,5],[1471.2,220.4,5],[871,81.6,5],[788.9,1246,5],[707,270.3,6],[1054.8,1178.1,6],[180.6,618.6,7],[1257.2,116.6,6],[1176.1,106.7,5],[677.7,1208.3,5],[494.6,1185,5],[1187.4,84.4,6],[772.2,1228.7,4],[1391.4,177,7],[559.5,525.1,6],[1155.3,861.5,7],[666.4,1210.6,5],[801.9,173.7,5],[821.1,85.4,5],[776.2,172.1,4],[868.3,1303,7],[1009.7,1162.6,5],[1015.2,1188.2,5],[1110.8,1104.2,7],[1021.9,31,5],[318,1019.6,7],[911.5,1291.1,7],[288.5,1079.3,6],[1447.6,417.8,6],[469.5,1252.9,7],[698.1,287.7,5],[611.8,365.4,5],[1030.7,1008.6,4],[715.8,1207.6,4],[307.9,1017.4,8],[1545.6,327.5,7],[144.6,676.8,7],[800,128.8,6],[305.1,627.9,6],[1085.1,1080.2,4],[459.4,646.7,7],[555.6,1194.3,5],[603.6,462,4],[1062,1173.5,6],[971.1,1228.9,6],[599.5,359.4,6],[637.8,365.3,5],[326.3,1025.2,6],[781.9,159.7,5],[1373.1,147.5,5],[355.6,1002.6,6],[548.6,1196.3,5],[1144.9,917.1,4],[1076,62.4,5],[1359,716.8,8],[585.2,453.1,6],[859.2,74.7,6],[1020.8,1162.4,7],[1058.1,53.5,5],[450.7,642.4,6],[276.4,1296.5,6],[409.7,623.6,6],[115.6,750.5,5],[1136,917.7,4],[1081.4,980.3,6],[1030.5,1181.4,4],[965.3,1288.4,6],[299.1,1086.5,5],[540.2,575.1,6],[1367.1,160.9,5],[900.2,4,5],[1070.8,1044.9,4],[289.2,1272.3,5],[399.1,660.5,4],[657,333.8,5],[685.8,281.7,6],[1302.1,669.9,4],[1108.5,75,5],[880.6,1298.2,6],[1521.7,398.9,4],[1099.3,1009.4,6],[1403,702.8,7],[265.6,1191.7,6],[549.3,489.6,5],[282.8,1284.4,5],[593.8,377,6],[1082.7,1149.9,7],[1578.3,349.3,5],[252.2,1149.6,9],[1107.1,989.7,5],[517.3,561.2,5],[328.2,616.5,5],[1094.7,1148.7,6],[1114.5,940.8,4],[1137.5,91.3,4],[507.8,562.4,6],[693.4,334.2,4],[1094.2,985,6],[1480.7,223.2,5],[1042.7,1159,5],[597,433.4,5],[1108.3,1165.6,7],[1081.4,1047.6,5],[307.4,1047.2,6],[847.4,67.7,5],[634.5,1211.3,7],[877.6,1311.6,7],[621.9,401.9,6],[533.2,532.5,4],[151.2,987.8,5],[1385.4,811.6,7],[1336.2,695.6,6],[1027.5,-8.6,7],[624.5,370.4,5],[752,1229.3,4],[537.5,482.7,7],[745.7,209.9,5],[567.8,1222.3,6],[1465.8,185.8,7],[97.1,743.9,7],[1344.7,664.1,5],[997.5,1244,7],[1377.7,688.7,6],[671,1236.7,6],[1550.9,347.8,5],[273.8,1193.3,5],[980.2,1200.2,7],[159.7,654,6],[226,1180.7,7],[756.6,1249.2,7],[1247.5,864.9,4],[207.5,1196.4,7],[1073.6,999.9,6],[1114.5,947,5],[550.9,1227.4,7],[185.7,968,6],[153.1,698.4,6],[354.1,579.1,7],[128.8,699.2,5],[1355.4,672.8,7],[1089,37.1,5],[1429.2,490.8,5],[90.4,934.8,7],[623.8,1214.7,7],[480.1,632.5,6],[443,614.9,5],[223.7,1229.5,8],[1459.2,172.5,7],[1098.2,1140.2,4],[930.3,5.6,5],[702.1,1254.9,7],[1110.3,1086.2,4],[1472.8,174.6,7],[1026.6,1038.3,5],[264,1258.9,7],[425.9,677.3,5],[152.3,665.5,7],[1057.4,1202.5,6],[1544.4,243.3,5],[788,165.3,5],[496.8,1254.8,6],[1548.1,288,5],[1229.6,139.8,6],[1117,49.3,5],[70.6,819.3,5],[323.5,1320.5,6],[1366.5,656.1,6],[1467.8,418.8,6],[319.6,591.1,6],[1387,604.5,6],[395.1,586.3,5],[338.2,619.8,6],[254.4,968.8,4],[588.9,1238.5,7],[922.2,-5.5,7],[510.5,1255.8,7],[809,79,6],[1376.4,710.6,6],[1419.9,458.3,5],[1005.7,1233.1,7],[1125.2,1018.5,7],[1037.2,1038.8,4],[496.9,688.2,4],[367,583.7,6],[941.4,1321.8,7],[120.8,710.4,5],[1119.9,994.4,5],[1373.5,729.1,7],[535.9,458.5,6],[1010.2,1204.3,5],[595.2,409.3,5],[349.4,624.8,4],[431,664.9,6],[1518.4,384.3,4],[1078.2,1184.6,5],[99.7,970.7,7],[1555.7,330.3,5],[561.5,1238,5],[770.7,155.3,6],[1487.1,187.4,9],[738.1,1214.8,7],[1209.4,58.3,6],[280.3,579.1,5],[1432.5,506,6],[1132.9,998.8,7],[875,1287.7,6],[1568,330.2,7],[1076,1017.3,6],[998.2,1201.7,5],[1228.6,75.2,6],[1499.3,398.3,4],[674.8,1256.5,6],[587.3,353.2,7],[874.7,1325,7],[1239.5,875.8,4],[1136.8,1140.9,6],[313.2,1059,5],[754.1,214.9,5],[602.6,1238.4,7],[905.5,1317.8,5],[733.4,1252.4,7],[1067.2,1077.4,5],[82.9,978.3,7],[146.8,620.1,7],[1143.6,951.9,6],[1019.8,2.7,5],[493.1,486,7],[751.8,159.4,6],[520.4,1236.5,5],[1512,425.3,5],[455.4,620.8,5],[434.8,680.6,4],[630,1238.3,7],[1021.4,1243.7,7],[575.2,1238.5,7],[1349,610.8,5],[1389.4,695.8,6],[1061.1,23.2,6],[220.7,1200,5],[1355.4,648.1,5],[1100.2,43.8,6],[1486.2,177.3,7],[1035.3,-19.9,7],[172.4,629.8,7],[701,1233.5,7],[1171.8,925.9,5],[1086.4,1004.7,5],[694.7,264.4,5],[59.6,801.2,5],[501.8,534.3,5],[1419.7,147.3,5],[1446.3,446.4,6],[1180.8,909.6,5],[159.1,686.1,4],[1417.3,192.6,5],[732.6,249.2,4],[561.2,413.2,6],[576.7,1220.6,7],[1318.3,680.5,6],[499.5,1206.9,7],[248.8,546.2,6],[1508.1,232.2,5],[321.1,613.3,6],[274.5,597.7,5],[489.4,1211.4,4],[1516.5,234.5,4],[1100.1,1168.2,7],[251,1265.8,7],[1448.1,188.2,6],[1177.3,79.4,4],[987.7,1258.6,6],[764.5,150.8,4],[558.6,381.6,7],[308.7,1086.2,4],[1574.4,394.9,7],[153.3,641.6,5],[213.3,558.4,6],[949.4,1310.7,7],[1145.7,1103.3,6],[438.8,668.8,4],[1392.7,151.4,5],[1167.3,74.4,4],[1230.3,61.6,5],[1536.2,400.5,6],[684.7,1235.9,7],[1555.6,244.9,6],[1373.6,646.8,5],[1382.4,651.7,6],[616.3,1238.4,7],[799.4,41.3,7],[323.9,1335.1,8],[1484.8,195.9,4],[528.7,1201.1,5],[437.9,1303.7,9],[1375.5,134.1,6],[1088.1,965.1,5],[1076.8,1078.5,4],[639.7,321.5,4],[1308.8,675,4],[609.5,406.4,9],[77.9,807.7,5],[1013.5,1254.5,7],[166.1,646.5,5],[892.1,-3.6,7],[1498.6,422,4],[1388.8,672.1,7],[67,789.7,5],[478.7,1212,6],[908.5,1304.4,7],[500.5,474.5,7],[1489,420.4,4],[243.2,1249.6,7],[141.1,984,7],[1148.9,1159.5,7],[264.5,971.6,4],[655.8,1210.1,4],[1066.5,1014.6,5],[1042.1,12,5],[1080.6,1098.7,4],[1390,818.7,7],[1458.1,446.4,6],[321.1,1061.7,4],[716.4,241.4,4],[1550.2,382.3,6],[1558.8,278.6,4],[1600.3,381.4,5],[724.2,245.3,4],[417.9,603.8,7],[159.6,625,6],[753.9,183.4,5],[289.7,584.1,7],[1526,236.7,6],[1366.5,680.8,6],[1123.8,980.6,5],[236.4,570.6,5],[537.8,1257.2,7],[1415.8,488.1,4],[925.5,1344.2,7],[981,1299,6],[1492,395.1,5],[1507.2,199.1,5],[1386.9,833.1,5],[758,1256.8,5],[823.5,54.3,7],[592.7,322.2,7],[547.8,1237.5,5],[1431.7,454.9,4],[412.3,596.7,5],[435.8,609.9,7],[1005,1265.6,5],[1135.2,949.1,4],[508.3,1237.2,5],[1547.6,275.9,6],[809.5,133.8,4],[56,842.5,5],[1386,825.4,7],[1067.7,1193.4,7],[327.9,571,6],[1336,847.5,6],[537.5,557.8,4],[1425.2,690.9,6],[567.9,442.5,5],[957.4,1299.6,7],[287.2,1008.6,4],[1091.9,971.8,7],[531.3,1233.1,5],[537.3,416.7,6],[965.1,1321.3,6],[1587.6,398.6,6],[828.7,101.7,6],[1129.8,1106.9,7],[302.5,607.1,5],[1568.9,280.3,4],[1588.2,378.4,6],[194.3,1192.7,7],[763.8,166,5],[1153.7,1092.2,5],[379.9,588.3,7],[1406.1,148.7,7],[735.7,204.9,5],[525.7,475.7,6],[186.4,1169.8,7],[1423.4,725,6],[202.3,553.3,5],[63.3,830.9,5],[1352.4,899.8,5],[569.3,364.6,5],[171.6,991.5,5],[1254.2,921.8,5],[1119.2,1105.3,5],[1426.7,713.1,6],[1460.7,148,7],[1566,295.4,7],[1125.1,951.4,4],[296.9,596.5,8],[644.9,303.5,6],[1051.6,19.3,4],[1463.6,454.2,8],[1418.2,172,6],[1265.8,943.3,6],[251.1,1283.1,6],[1033.2,9.8,5],[229.4,1121.7,7],[1537.7,195.5,5],[551.5,1257.7,6],[819.2,94.5,4],[1351.2,707.3,5],[239,1020,6],[269.8,1308.5,7],[1291.5,929,7],[392.8,592.9,3],[180.3,998.9,7],[587.4,1216.5,6],[105,732.7,6],[1207.7,71.9,5],[1122.2,1164.8,7],[294.8,1048.9,6],[539.9,528,5],[1107.1,1058.2,6],[983.4,1231.6,6],[957.1,1332.4,5],[1244,83.6,6],[1613.9,383.1,7],[1089.8,1047,6],[1525.3,189.7,6],[1099.6,1103.1,4],[1432.3,727.7,6],[1149.1,973.2,7],[1004,-24.8,5],[1551.9,204,6],[989,1287.9,7],[558.8,1224,4],[712,1233.8,5],[1324.2,843.3,6],[661.3,269.6,6],[941.2,1354.7,7],[497.1,564.1,6],[1160.6,71,6],[1267.8,923.4,6],[661.1,1257.2,7],[545.7,500.5,6],[1234.4,82.5,4],[1041.5,1191.7,5],[1553,214.6,5],[524.2,1256.7,5],[328.6,1303.1,5],[973.1,1310.1,7],[541.4,1231.4,6],[592.6,1258.5,6],[1514.4,201.3,5],[510.3,506.2,5],[200.7,582.7,5],[549.9,405.5,5],[868.7,1351.7,7],[1420.8,179.3,5],[620,1258.3,6],[310,567.2,4],[1605.6,350.7,5],[136.7,688,5],[131.6,980.1,6],[810.8,90.6,5],[1043.2,-31.1,5],[1444.1,533.4,4],[717.9,163.7,6],[1238.8,115.1,6],[300.6,1299.3,9],[1378,721.2,6],[1176.1,952.9,6],[187.4,606.7,5],[1146,1003,7],[1320.3,935.3,5],[30.5,847.6,7],[1561.8,389.6,5],[883,-17.3,6],[297.3,1013,7],[1103.7,972.9,4],[673.5,275.8,5],[1534,206.9,4],[41.6,865.7,5],[1136,57.1,5],[292.4,603.8,4],[581.6,370.8,5],[784.9,66,6],[835.6,60.8,5],[649.2,328.2,4],[1474.3,150.1,6],[1535,425.8,6],[1135.3,1161.3,7],[256.4,1332.4,6],[769.8,1262.9,7],[49,968.7,5],[443.5,1293.6,6],[1130,22.9,5],[741.9,176.8,5],[1601.1,400.6,6],[109.2,975.1,4],[1547.4,400.5,6],[263.1,1320.5,6],[199.6,1173.4,6],[1071.2,28.2,5],[140.4,1004.8,5],[995.2,1229.9,6],[507.9,463,3],[1573,251,4],[1501.1,155.7,5],[1499.4,180.8,6],[240,564.7,5],[1527.1,164.1,6],[212.8,1177.1,5],[302.6,1052.3,4],[1196.3,911.4,6],[729.9,170.2,5],[1576.4,332.4,5],[534.2,447.7,6],[107,684.9,6],[632.5,317.6,6],[322.1,1361.5,8],[1130.5,1089.5,5],[949.1,1343.5,6],[524.1,451.5,5],[1572,218.2,6],[1311.4,843.1,7],[1045.9,1187,4],[1119.4,17.9,6],[996.2,-13.5,5],[1054.6,-11.6,4],[1347.6,941.9,5],[1458.8,418.8,4],[301.7,563,5],[1412.7,632.4,5],[1171.9,44,6],[654.4,310.2,6],[1575.5,295.4,5],[558.4,437.5,5],[568.7,392.6,7],[1319.5,953.6,7],[1101.4,1085.7,4],[578.9,1258.6,5],[647.4,1257.9,5],[52.3,812.8,7],[189.5,548.3,5],[244.5,1128.3,7],[646.3,1211.8,4],[628.7,1224.2,6],[1359.1,902.8,5],[1125.4,51.5,6],[1267.7,900.3,6],[120.1,660.7,5],[1567.9,247.7,4],[606.3,1258.4,5],[677.7,165.7,7],[485.2,497.2,6],[157.6,1015,6],[613.2,350.8,5],[1376.3,665.1,6],[1494.6,427.7,4],[1373.6,904,4],[244.5,1295.1,6],[1087.2,1017.8,6],[1446.1,777.1,8],[1452.2,502,6],[1605.2,296.9,7],[656.3,1236.2,5],[630,360.3,4],[1230.8,881.5,7],[453.2,541.7,7],[61.2,762,5],[1512.5,184.8,5],[727.8,201,6],[635.4,299.6,6],[1587.6,330.1,6],[1126.2,1060.3,5],[1389.5,620.6,6],[1465.5,726.4,6],[1159,1007.2,7],[612.9,286.4,7],[114.9,627,6],[251.3,1113.7,8],[341,575,6],[1461.7,499.1,4],[1076.6,1200.9,5],[1556.4,403.3,4],[283.6,1045.6,4],[1227.4,107.9,4],[658.4,201.9,7],[637.6,1259.6,5],[1148.8,66,5],[811.5,47.8,7],[1167.2,1068.4,5],[224.4,1331,7],[1599.9,331.8,6],[1360.3,947,6],[754.6,123.9,5],[1099.3,9.5,6],[197.8,528.3,7],[1396.6,132.8,6],[1409.5,602.1,6],[1161.3,984.9,7],[296,557.7,3],[1430.5,568.3,5],[1563.8,182.5,7],[268.6,1032.8,6],[505.7,429.7,5],[772.8,59.5,6],[688.5,1255.8,6],[59.7,960.1,5],[45,824.4,7],[223.4,538,5],[1430.2,620.5,6],[933.4,1333,7],[498,508,4],[1608.6,214.1,7],[1419.1,600.9,5],[411.4,564.3,7],[28,889.5,6],[68.7,826.5,5],[1045.6,-15.5,4],[530.2,428.4,5],[1435,126.4,7],[280.6,1076.5,5],[1455.7,188.1,6],[1184.9,930,5],[268.8,999.1,6],[9.8,883.2,7],[1363.4,774.8,7],[1440.6,565.5,4],[1552.9,428,6],[1380.8,904.1,5],[705.8,235.3,5],[696.3,227.5,5],[1111.1,1049.7,6],[1084.4,1199.7,6],[1162.4,993.9,7],[1595.7,293.6,6],[1466.3,472.1,4],[1108.5,1201.9,6],[47.8,856.4,6],[1121,1088.4,4],[1112.2,1014.1,5],[914,-16.4,7],[643.7,1238.1,5],[461.3,530.7,7],[1456.5,528.3,6],[649,263.4,5],[791.6,123.8,6],[1145.2,1069.8,9],[1412.7,685.3,5],[843.5,59.5,5],[210.6,533.3,7],[1148.4,986.7,8],[1399.8,119.5,5],[1125.7,944.7,4],[1267.3,116.6,5],[1563.1,217.4,5],[23.4,859.4,5],[787.3,34.8,7],[1108.6,44.3,4],[1543.9,428,5],[1139.6,1055.8,5],[581.1,386.3,9],[1614.7,402.2,5],[477.3,508.4,6],[1153.1,1046.7,6],[1619.3,351,6],[1205.5,903.9,4],[1037.2,1233.6,4],[1593.2,234.1,6],[565.2,1258.1,7],[531.8,478.1,4],[933.5,1366.1,6],[422.5,585.2,7],[902.6,1331.2,7],[1388.1,903.5,5],[515.2,535.4,5],[1399.4,143.5,6],[184.6,1025.3,7],[1092,5.1,6],[1134.1,955.9,5],[1151.5,1032.7,7],[207,570.6,5],[190.9,1001.1,4],[1111,14,5],[603.7,1214.3,4],[1560.8,210.2,6],[715.5,193.7,4],[261.8,522.1,5],[237.8,1307.1,6],[645.7,239.8,5],[535,501.6,4],[514.4,1238.3,3],[620.5,353.6,4],[871.7,1338.3,5],[221.1,1010,7],[917.9,1355.5,7],[1150.3,962,5],[1400.5,679.1,5],[899.6,1344.5,5],[997.5,1314.1,8],[1213.8,3.7,7],[1586.7,296.5,5],[1525.6,204.1,4],[1528.8,460.1,4],[403.3,575.3,6],[1480.7,501.8,6],[487,565.8,6],[715.8,1253.5,5],[796.9,72.5,6],[1198.7,56.2,6],[61.5,995.4,5],[1233.7,20.6,7],[1470.2,499.2,6],[1016.1,1202.3,5],[514.7,387.4,6],[997,1276.7,5],[1321.5,912.4,7],[37.7,836,6],[1114.6,1023.9,4],[1542.6,169.8,7],[202.1,1005.6,5],[582.3,300,5],[65.3,727.7,6],[1402.1,899.5,5],[628.3,215.8,7],[522.8,440,6],[475.9,475.7,7],[1137.4,1062,5],[513.1,418.2,6],[1380.4,109.6,5],[910.2,1366.9,7],[696.5,129.2,6],[575.5,311.9,7],[1258.5,951.4,6],[636.8,257.2,6],[21.2,901.4,6],[1334.8,921.3,7],[287.6,1038.9,5],[1011.7,-36.1,5],[34.8,877.6,7],[99.6,992.6,7],[1252.2,941.7,7],[585.9,334.1,5],[1475.8,192.5,5],[1437.2,759.7,5],[1019.6,-47.3,5],[498.2,441.2,5],[121,976.7,4],[862.9,1341.7,7],[70.7,765.3,5],[1591.9,350,5],[1368.9,781.8,7],[1075.8,1235.2,6],[775.3,28.3,6],[1566.5,402.1,4],[278.8,1005.2,4],[1164.7,1076.4,5],[1398,606,4],[1450.7,700.9,6],[490.8,452.7,6],[1358.1,967.6,6],[1211.7,31,6],[1438.2,771.5,7],[419.6,553.3,7],[1506.4,428.2,4],[548.5,359.6,5],[89.7,676.5,6],[140.5,636.7,5],[684.1,153.6,7],[1210.6,44.6,7],[317.3,566.6,7],[1627.6,383.7,6],[671.2,177.8,6],[232.2,521.9,5],[1025.6,1203.4,6],[1113.2,977.9,4],[1167,975.9,6],[128.4,663.5,6],[1262.4,88,5],[874.4,-27.9,6],[153.2,1020.9,5],[1434.1,136,5],[1562.4,430.2,5],[702.7,116.9,7],[1138.2,1022.7,7],[1476.9,709,6],[1456.8,470.5,5],[1023.5,1183.2,3],[1066.5,1203.2,5],[626.2,262.4,7],[102.1,622.1,6],[527.8,392.7,6],[250.7,1022.2,6],[513.9,468.7,5],[1427.1,757.5,6],[158.2,645.9,4],[606.2,298.3,5],[435.9,531.3,7],[1378.1,120.6,5],[749.7,103.2,5],[1082,1.2,5],[1332.5,957.8,6],[651.9,214,7],[52.3,758.1,5],[1118.6,1204.1,6],[723.2,78.3,7],[1178.4,942.2,4],[1444.2,100.6,6],[708.9,187.6,4],[1219.6,886.4,4],[231.4,1013.9,5],[1402.6,106.1,6],[1455.3,833.9,6],[619.7,274.5,7],[639.1,238.2,5],[143.4,558.6,5],[1191.3,1135.6,5],[1514.2,159.7,5],[124.5,1044.1,8],[782.7,118.8,5],[1448.3,679.9,6],[211,1009.5,4],[538.1,371.6,7],[1269.8,66.6,4],[1542.6,455.5,6],[493.9,535.5,5],[428.7,574.7,7],[664.8,189.9,5],[1234.4,939.7,4],[624.6,1268.6,8],[1439.4,718.2,6],[835.1,54,5],[1073.6,-2.7,4],[1623.5,333.9,7],[127.7,631.8,6],[1437.1,780.5,7],[1064.7,-8.3,4],[1428.7,672.2,6],[278.6,1036.1,6],[1291.5,947.9,5],[600.6,309.9,7],[705.9,157.1,7],[1551,463.9,4],[1095,1019.5,5],[1494.1,134.6,6],[737.9,113.4,4],[1435.9,641.2,5],[105.2,716.9,5],[1274.2,89.6,5],[1143.6,1141.7,4],[483.8,537.2,6],[1427.5,908.7,7],[1583.9,195.4,7],[651.1,1239.3,4],[1176.2,1156.7,7],[568.8,323.8,7],[1279.4,944.8,7],[1437.9,696,6],[445,552.7,6],[38.3,977.3,5],[304.2,1354.3,6],[627.5,1258.5,5],[134,615.2,5],[72.2,986.8,6],[214.6,1257,9],[1167.6,1056.8,7],[174.6,1010.7,6],[1254,86.9,5],[269.5,1071.5,4],[893.6,1371.3,5],[1018.3,1299.4,5],[231.1,1319,5],[74.8,732.8,6],[98.1,681.6,5],[896.6,1357.9,7],[496.5,1336.6,9],[135.4,1009.8,5],[1139,26.8,6],[1212.3,893.2,5],[1370.8,972.7,6],[579.2,346,6],[527.1,363.4,5],[1163.5,40.1,5],[645.3,224.4,6],[641.2,191.6,7],[1397.1,624.6,4],[716.4,90.2,5],[1027.5,-58.5,7],[1552.1,175.4,5],[1466.6,122.2,7],[1611.7,331.1,5],[1581.5,222.4,4],[27.2,985.3,6],[260,1067.1,6],[16,993.1,6],[1487.8,152.5,6],[769.3,107.6,6],[1231.3,38.7,6],[693.9,150.5,5],[1462.2,135.2,5],[1478.8,729.6,5],[244.7,497.6,5],[66.4,1012.4,7],[444.1,520.3,6],[243.2,1058.2,5],[667.9,142.4,6],[436.8,563.7,6],[1628.4,402.7,7],[1441.9,727.1,5],[1035.5,-69.7,7],[562,335.7,5],[1048.4,1232.5,7],[1459.8,723.1,4],[1385.8,957.1,7],[469.4,519.6,5],[181,1189.1,6],[452.2,509.3,5],[865.7,-38.5,6],[255.2,534.1,5],[1165.5,1045.6,7],[868.7,-32.1,5],[1231.5,47.9,5],[745.3,43.6,6],[669.5,213,4],[1412.3,774.1,7],[135.3,1026.6,7],[1177.6,1136.5,6],[609,252.1,5],[1383.8,93.8,7],[1633,351.1,6],[1507.5,733.5,7],[785.7,73.8,5],[238.4,509.7,5],[1575,190.3,5],[1169.3,963,4],[1408.3,895.7,5],[1268.5,955.3,4],[1250.8,62.8,6],[271.9,1040.6,4],[110.6,655.7,5],[1447.9,560.4,4],[83.8,736.1,5],[1051.1,-42.3,6],[905.3,-27,5],[483.3,440.1,6],[1098.4,1204.2,4],[763.2,21.9,5],[1646.7,351.1,7],[1400.1,659.1,4],[89.3,617.2,5],[259.1,1028.9,6],[4.7,1000.8,7],[102.2,651.2,6],[114.2,557.9,7],[1614.7,296.9,5],[685.5,106.6,7],[689.9,178.1,6],[1125.8,1026.1,5],[692.7,93.5,6],[292,1344.2,7],[179,545.9,4],[1549.4,152.9,6],[107,599.5,7],[1375.1,927.8,5],[161.6,538.1,6],[1600.7,206.6,7],[185,523.3,6],[768.6,9.8,7],[1635.2,332.2,5],[589,288,6],[359.5,524.9,4],[1007.5,1333.1,6],[152.5,548.4,7],[1405.3,937.8,9],[1225,938.7,5],[1239.6,60.6,4],[477.3,1359.1,6],[242.6,1356.1,7],[1538.6,507.3,6],[489,509.7,4],[1490.4,711.3,6],[1389.8,67.1,6],[1608.9,429.4,4],[268.6,510.2,6],[1491.5,568.6,4],[208.1,1028.6,8],[888,-48.2,5],[1408.7,79.4,5],[1373,952,5],[1058.5,1231.9,7],[275.4,498.3,6],[1498.5,759.6,7],[179.8,1165.1,6],[483.1,462.6,6],[50.7,1003.8,5],[1393.6,656.9,4],[1157.5,1160.1,5],[460.1,498.1,7],[1368.3,89.7,5],[1439.4,113.4,7],[1596.3,193.1,6],[1405.8,98.5,4],[1288.6,841.7,6],[654.1,167.5,7],[450.4,497,6],[730.3,66.6,7],[760.7,53,5],[1306.4,949.5,5],[121.2,610.3,6],[1668.7,385.1,7],[284,1356,5],[86,709,6],[168,1185,5],[125,579,7],[897,-38,6],[729,108,6],[1215,-10,7],[925,1386,7],[1624,296,4],[1362,929,6],[250,1344,5],[474,459,5],[1213,17,7],[1345,963,6],[1512,457,4],[1643,296,5],[1608,435,4],[250,1063,4],[866,1365,6],[1059,-54,6],[156,1078,6],[91,1018,6],[349,542,6],[622,228,7],[776,-2,7],[1427,926,8],[518,1257,4],[746,67,8],[1643,380,7],[121,1035,9],[1206,971,5],[1459,876,6],[710,102,6],[484,1336,5],[704,133,5],[169,1032,6],[1398,962,5],[1147,1202,5],[1329.5,837.8,6],[738,55,7],[1414.7,892.4,5],[1412,919,4],[613,1305,7],[1416,950,9],[354,533,6],[754,97,5],[1381,86,5],[1067,1232,7],[1552,457,5],[1278,33,4],[76,705,6],[457,488,6],[1436,921,6],[1454,882,5],[1539,461,4],[1420.2,887.6,5],[1464,705,6],[1502,570,5],[906,1375,5],[1030,1332,5],[509,1336,6],[1256,32,6],[1390,925,5],[1633,297,4],[217,1343,6],[1116,1233,5],[1160,1035,4],[1504,136,6],[648,180,6],[984,1328,5],[1478,869,7],[1461,625,5],[762,102,4],[1485,596,4],[858,-46,8],[744,93,5],[1502,504,6],[1043,-81,5],[-21,944,5],[926,1378,6],[1257,986,6],[1198,988,4],[1284,40,5],[1051,-92,7],[860,1392,6],[116,589,7],[877,-61,4],[564,371,4],[17,871,5],[1618,430,4],[39,1012,5],[635,204,5],[1258,64,4],[800,-35,5],[1577,487,5],[1447,909,6],[57,674,5],[871,-70,7],[1472,110,6],[1432,934,5],[1067,-65,7],[1615,462,5],[228,1380,7],[596,276,5],[59,646,6],[1210,961,6],[530,350,6],[1442,645,4],[1434.8,871.7,5],[1199,996,5],[165,1162,4],[898,1387,4],[1420,667,6],[863,1378,7],[1246,32,5],[1498,535,4],[1471,628,4],[1552,512,7],[147,1074,9],[1441,901,4],[661,194,3],[1006,1355,5],[1450,88,5],[1128,1205,4],[1461,923,7],[1522,145,5],[78,599,7],[887,1401,5],[994,1329,5],[1097,1232,7],[1547,122,6],[491,432,4],[155,1182,6],[28,1020,5],[43,676,6],[1420,912,4],[185,514,5],[1445,947,6],[1014,1319,9],[236,1368,6],[1438,677,6],[1530,540,6],[1652,297,5],[1137,1205,4],[1563,457,4],[374,501,5],[1667,288,8],[726,93,8],[24,695,4],[1444,924,5],[1547,489,4],[1485,133,6],[1662,301,4],[1602,469,6],[1653,207,8],[1640,438,5],[1107,1235,5],[601,1298,7],[115,608,4],[1439.2,865.8,4],[1091,-98,5],[1476,130,6],[1088,1233,4],[1203,980,4],[1158,1204,6],[1662,261,5],[1460,654,4],[1146,1233,7],[1531,146,5],[1566,487,4],[1560,464,4],[1513,505,6],[69,641,6],[1194,1004,5],[1317,974,4],[519,380,4],[1027,1345,6],[1325,978,5],[1656,433,5],[1588,489,6],[210,1354,5],[1642,403,5],[40,705,5],[1682,300,5],[1513,141,4],[1392.9,767.6,6],[480,450,5],[1450,648,6],[1125,1233,6],[1486,602,4],[1509,538,4],[1530,116,4],[1440.8,858.6,4],[1375,55,4],[1538,119,6],[1522,112,5],[1308,972,5],[1287,34,5],[147,1159,5],[1203,1044,6],[792,-24,5],[1606,461,4],[1582,129,5],[1443,933,5],[1210,1114,7],[557,339,4],[1674,280,9],[445,505,4],[1646,334,5],[1508,604,4],[1513,566,4],[1629,431,6],[1603,167,4],[1240,974,4],[1498,603,4],[1203,1106,5],[1297,37,5],[609,1312,7],[1333,15,5],[1519,539,6],[136,1081,7],[13,692,4],[1511,769,5],[1582,161,4],[1188,1184,6],[1502,108,4],[1267,30,4],[1361,22,5],[1495,597,5],[1083,-87,6],[403,517,5],[1248,982,4],[1365,54,5],[790,-17,4],[1219,1124,4],[1202,1178,6],[1559,123,4],[669,136,4],[866,-77,4],[1293,6,5],[1592,132,4],[798,-29,5],[28,662,6],[1674,335,5],[1495,695,4],[1175.4,827.6,6],[1170,826.2,6],[1158.9,832.5,6],[1172,835.1,4],[1171.3,820.5,5],[1180.2,824.2,4],[1163.1,828.3,7],[1180.4,814.6,5],[1195.5,823.1,6],[1211.3,821,5],[1185,826.7,5],[1203.5,826,5],[1188,817,7],[1205.4,805.3,4],[1218.1,807.7,5],[1222.4,811.5,5],[1210.1,802.4,4],[1228.9,811.3,7],[1227,839.2,4],[1244.4,833.5,5],[1247.9,845.4,4],[1234.2,839.2,4],[1253.2,845.1,4],[1266,832.8,6],[1239.4,842.1,4],[1258.2,829.5,4],[1249.8,835.8,3],[1218.2,839.5,5],[1256.6,838.5,6],[1241.2,858.5,4],[1240.9,849.7,7],[1222.4,854.4,4],[1237.8,863.6,5],[1228.4,856.2,5],[1214.1,858.3,5],[1235.9,851.5,4],[1203.2,851.6,5],[1211.6,846.4,6],[1177.9,864.9,6],[1166.9,863.1,7],[1172.9,861.7,3],[1172.5,870.8,5],[1178.4,877.9,5],[1156.4,883.6,6],[1147.6,883.1,6],[1161.2,876.3,6],[1146.8,861.3,6],[1125.2,874.1,5],[1152,879.6,4],[1140,873.9,4],[1130.1,869.7,5],[1156.2,870.8,7],[1204.2,889.5,5],[1183.9,898.1,4],[1182.5,885.9,4],[1188.7,902.9,4],[1193.3,892.2,6],[1197,884.2,5],[1193.1,897.7,5],[1166.1,904.7,7],[1172.6,897.3,6],[1166.4,892.3,7],[1395.1,726.5,5],[1386.3,720.1,3],[1395.7,735.5,4],[1393.6,721.1,6],[1383,752.1,5],[1384.7,743.2,5],[1388.5,738.1,5],[1387.4,727.9,7],[1380.9,727.2,4],[1393.3,759.4,6],[1383.4,761.7,7],[1363.1,760.1,6],[1393,752.3,4],[1387.4,748.6,7],[1409,754,4],[1363.4,749.8,4],[1371.4,756.2,6],[1375.5,751.8,3],[1456.5,732.8,7],[1420.1,769.1,6],[1444.6,844.6,5],[1362.4,838.7,5],[1409.1,763.9,4],[1404.1,781.2,6],[1343.1,835.2,4],[1399.5,715.2,4],[1390.9,705.2,5],[1404.8,711.3,6],[1385.6,706.1,4],[1396.2,702.4,6],[1289.3,698.6,7],[1288.6,682.8,5],[1299.2,686.9,7],[1287.3,704.9,5],[1292.4,709.3,6],[1283.1,698.8,4],[1277.3,699.9,4],[1324.5,675.2,5],[1347.8,677,5],[1296.4,675.4,4],[1319,674.2,6],[1332.9,669.3,7],[1303.9,681.8,4],[1323.6,686.8,6],[1344.2,682.8,4],[1311.8,667.8,6],[1312.9,687.8,4],[1351.8,682.1,4],[1332.4,686.5,5],[1362,693,4],[1360.8,702,6],[1350.9,701.2,4],[1352.7,695.2,5],[1355.1,689.5,4],[1300.7,654.8,4],[1295.7,666.2,4],[1285.3,671.4,6],[1299.2,661.6,6],[1476.3,741.5,7],[1461.3,882.3,6],[1440.3,895.6,4],[1450.5,904.8,5],[1325.9,859,5],[1400.3,771.8,6],[1486.3,758.2,6],[1316.3,851.4,5],[1300.4,844.7,4],[1470.4,835.1,7],[1356.9,835.2,4],[1328.3,852.3,4],[1350.4,838.9,4],[1328.2,919,5],[1327.1,924.8,4],[1483.4,839.7,7],[1338.1,856.1,5],[1473.3,768.4,6],[1291.6,906.4,4],[1396.3,777.6,5],[1459.3,758.1,6],[1395.8,935.9,6],[1391.2,931.6,7],[1371.7,935.3,6],[1380.3,924.1,3],[1382.7,931,4],[1363.7,936.6,4],[1379.5,936,7],[1356.5,930.8,5],[1367.6,928.8,5],[1416,944.5,3],[1358.5,781.2,5],[1434.6,946.8,5],[1424.5,934.2,6],[1449.2,927.3,6],[1451.9,941.6,6],[1427.1,919.3,6],[1430,940.9,7],[1442.7,939.8,4],[1439.5,927.8,6],[1436,940.7,6],[1290.7,972.4,5],[1297.1,950.6,6],[1311.7,959.8,6],[1313.5,965.4,4],[1301.7,973.3,5],[1284.1,974.8,5],[1274.5,957.8,6],[1304.6,959.8,7],[1296.8,956.1,4],[1360.3,975.1,7],[1351.3,968.9,6],[1367.7,978.4,6],[1366.7,950.4,6],[1364.7,968.6,6],[1352.9,974.5,4],[1403.1,954,6],[1411.2,959.5,6],[1419.2,959.6,6],[1396.5,953.3,4],[1393.8,946.5,6],[1477.9,902.7,5],[1373.2,765.7,5],[1481.5,893.8,6],[1361,766.7,5]],
far:[[1075,-76,6],[428,542,7],[366,516,5],[1487.6,891.6,7],[1655,336,7],[503,404,4],[1386.2,781.1,5],[1522,509,6],[468,487,6],[710,58,6],[1466.1,763.7,7],[3,895,5],[1217,1046,7],[1211,1098,7],[1387,80,5],[1059,-103,7],[1565,516,5],[1424,971,6],[203,1366,7],[544,348,5],[1510,870.1,6],[1657,380,6],[1578,520,7],[494,399,5],[614,240,6],[1190,1156,5],[17,1027,7],[1235,7,6],[135,571,7],[464,393,6],[1411,967,6],[1483,903,7],[1660,351,6],[1483,101,6],[503,380,5],[1559,534,6],[1212,1023,6],[724,102,5],[1198,1019,5],[142,527,4],[1135,1235,6],[1409,987,7],[1483,629,6],[1518,714,6],[1215,952,7],[491,373,7],[160,507,6],[857,1405,5],[214,475,7],[1466,956,7],[602,264,5],[1211,1065,7],[482,392,5],[796,-47,7],[1219,1110,6],[1595,163,4],[845,-60,7],[141,1178,6],[1533,525,5],[505,347,5],[1307,1000,6],[1268,985,6],[288,478,6],[206,486,7],[1384,978,6],[420,541,4],[468,468,6],[1474,696,5],[1493,630,6],[784,-13,6],[222,464,7],[197,496,6],[680,122,5],[704,70,7],[1157,1236,7],[470,385,5],[548,336.6,5],[1168,1202,4],[1479.7,850.5,7],[600,243,9],[1200,1162,7],[456,403,7],[1468,870,7],[1656,404,6],[1500,913,6],[506,373,6],[1474,913,7],[251,485,7],[506,322,7],[1525,880,7],[126,523,7],[1224,1073,6],[32,701,4],[1396,983,5],[1396,40,6],[73,612,6],[1195,1199,7],[1483,935,7],[1688,350,7],[24,1048,5],[1298,966,4],[0,1048,7],[1201,1170,4],[180,518,5],[500,335,6],[526,286,6],[1504,712,7],[1220,1083,8],[121,1198,7],[102,1168,7],[115,1171,7],[-37,982,6],[69,650,6],[1474,945,7],[132,537,5],[186,475,5],[432,437,7],[214,1403,7],[1471,53,7],[93,580,5],[1612,170,4],[1678,386,7],[1518,606,6],[1409,1001,6],[-7,1008,3],[177,486,5],[716,45,6],[38,1071,5],[1572,538,5],[422,479,6],[-16,932,6],[36,666,5],[-27,957,6],[658,132,5],[134,1090,7],[713,27,5],[701,20,7],[-11,885,9],[203,453,7],[105,568,5],[188,507,5],[128,543,6],[134,1155,5],[138,479,7],[282,486,7],[1501.5,882.3,6],[911,1400,6],[425,449,5],[551,238,7],[903,1412,6],[643,102,6],[196,1378,5],[487,359,5],[1194,1012,6],[557,225,7],[1505,698,6],[1674,350,7],[660,155,5],[87,589,6],[1520,769,6],[655,108,5],[1216,-29,7],[516,355,5],[1670,404,5],[1456,76,5],[1451,976,7],[522,346,5],[188,1389,7],[1225,1027,5],[278,455,5],[461,480,5],[1217,-37,5],[1549,548,6],[1636,465,5],[1454.2,935.5,7],[1323,13,6],[891,1385,5],[700,82,5],[1449,996,7],[1263,0,6],[1412,66,6],[495,365,6],[16,1036,7],[1198,1189,6],[1548,810,5],[271,469,5],[1236,-7,6],[533,274,7],[1075,-126,6],[31,1060,5],[775,-33,5],[470,349,5],[1499,62,7],[799,-80,6],[146,1109,8],[1505,598,5],[428,464,6],[1314,12,6],[194,464,7],[438,425,7],[1238,-34,6],[1693,300,6],[1702,350,6],[720,37,6],[1434,965,5],[1237,-20,7],[1684,379,7],[1415,53,6],[1546,758,6],[257,473,5],[1234,1052,7],[1520,734,7],[455,424,6],[1254,-2,4],[545,250,6],[1653,442,6],[1634,138,8],[1611,137,4],[1206,1057,4],[444,440,4],[1546,530,6],[1426.3,782.8,5],[296,463,6],[1598,546,7],[734,8,3],[1237,1008,4],[211,442,5],[1464.3,744.3,6],[1492,104,6],[1647,201,5],[102,1241,7],[-32,969,7],[1686,406,7],[1525,744,5],[1231,1154,6],[1599,519,6],[758,-41,5],[1618,141,6],[1232,1134,6],[1691,258,5],[1465,978,5],[1228,1001,5],[284,443,6],[147,508,6],[895,1423,5],[1218,-51,5],[62,637,6],[409,507,4],[52,1094,6],[1524,641,6],[667,114,6],[1513,897,6],[1169,1235,6],[620,114,7],[1332,1007,5],[1341,981,4],[120,1152,5],[793,-68,5],[388,474,5],[128,1175,5],[1491,74,7],[540,262,7],[1611,123,6],[1561,550,6],[1709,390,6],[848,1445,6],[168,496,6],[880,1446,7],[67,1118,5],[567,200,6],[1358,1018,6],[1247,1010,4],[1256,1058,6],[1507,51,7],[1107,-120,7],[52,633,6],[1369,994,5],[513,340,5],[513,310,5],[221,1391,5],[1484,85,5],[1340,1010,5],[1231,1030,4],[1350,1021,6],[519,298,7],[1484,952,9],[1393,54,5],[71,574,8],[1542,608,5],[1611,471,5],[181,1401,7],[1568,544,5],[1508,667,6],[136,499,9],[1585,543,7],[1298,996,6],[1504,631,6],[562,212,5],[484,370,4],[-14,679,6],[740,-4,5],[1249,976,4],[1258,1155,6],[-7,1041,6],[1228,1176,5],[107,1149,5],[1548,540,4],[1496,941,6],[1283,5,4],[805,-92,6],[1463,64,6],[1500,670,5],[1083,-137,7],[1491,924,5],[113,518,7],[22,1083,7],[88,1165,5],[227,458,5],[1520,670,6],[447,414,6],[1696,388,5],[199,1426,7],[1418,39,7],[1402,14,6],[1545,717,7],[1545,575,4],[1604,528,6],[464,358,5],[787,-55,6],[379,490,6],[1178,1204,5],[1479,42,5],[1591,525,7],[1633,473,5],[145,467,7],[1709,428,6],[1608,497,4],[1571,551,6],[1664,333,5],[746,-16,5],[64,608,4],[854,1419,5],[1038,1347,9],[1488,869,5],[1726,347,6],[1520,574,6],[790,-62,4],[1193,1240,4],[1246,1135,6],[1218,-64,6],[1240,-61,5],[1288,993,4],[1718,388,6],[1067,-114,5],[239,444,7],[460,414,6],[1357,1025,4],[1666,435,5],[1628,534,7],[1260,1135,5],[1243,1054,7],[59,1106,5],[1626,163,9],[1371,24,4],[1256,1013,5],[851,1432,7],[29,1095,6],[1659,468,4],[445,384,4],[131,491,6],[1695,338,5],[1617,498,5],[24,622,6],[458,353,6],[174,1412,7],[1181,1234,5],[1245,1155,7],[1682,445,6],[1676,434,5],[1247,1104,5],[768,-59,6],[1316,1002,6],[1385,59,4],[1426,1012,7],[1424,13,7],[1524,702,6],[1239,-48,6],[1710,410,5],[1703,407,5],[1232,1167,5],[630,96,5],[1394,1024,7],[1187,1260,7],[302,450,5],[50,640,6],[1434,1000,6],[-6,682,4],[1555,576,4],[1715,349,5],[1698,378,7],[1414,994,4],[1401,1013,6],[1705,441,7],[7,1060,6],[1621,473,5],[416,488,4],[1457,967,5],[766,-16,3],[715,-5,5],[1463,997,5],[1701,454,6],[727,2,5],[1514,634,4],[1238,1031,6],[1418,1023,5],[508,279,4],[385,446,6],[1531,870,4],[101,512,7],[1519.8,755.3,9],[1516,640,6],[17,617,6],[852,1410,5],[1674,298,5],[92,1248,5],[75,1161,5],[157,451,6],[1704,300,4],[1734,293,6],[1099,-109,6],[44,629,6],[1648,466,6],[1340,1017,5],[1399,27,5],[45,1083,5],[1552,852,7],[1304,1029,6],[1227,1186,5],[449,433,4],[1542,873,4],[1268,1113,6],[581,162,6],[384,484,5],[40,638,4],[471,327,5],[1710,419,5],[-8,643,5],[571,187,6],[206,1414,5],[1115,-132,7],[446,372,6],[1617,532,7],[99,1254,8],[2,647,5],[1487,31,6],[1500,980,7],[1256,1107,6],[1479,979,6],[1532.8,763.7,7],[36,1106,5],[1380,26,6],[1503,943,6],[216,436,6],[28,592,5],[1405,0,5],[615,109,4],[1535,643,6],[689,13,7],[1531,715,5],[476,318,5],[1545,646,4],[43,555,6],[599,168,6],[467,313,6],[64,568,6],[1704,336,5],[1224,1133,4],[1560,876,6],[94,1145,6],[1666,507,6],[1352,21,4],[407,435,4],[1251,1076,5],[1711,378,5],[752,-29,5],[90,483,7],[1192,1232,6],[106,488,4],[1663,443,4],[1240,1100,5],[87,1193,5],[52,590,7],[-2,608,6],[431,361,6],[435,395,6],[76,503,7],[1528,671,6],[10,652,5],[540,219,3],[1304,9,4],[1560,541,4],[93,1201,7],[1556,702,6],[1546,637,6],[56,604,4],[1384,1042,5],[1500,971,5],[270,429,7],[1667,204,5],[444,345,6],[1564,708,6],[98,1180,8],[1421,26,5],[1220,-78,6],[398,454,4],[776,-78,6],[1308,1053,5],[1676,508,6],[888,1434,5],[1624,552,6],[1579,553,4],[1292,1026,5],[425,411,5],[1726,337,5],[1557,605,5],[54,559,5],[1516,40,7],[1536,634,4],[457,341,5],[1735,279,6],[68,1256,8],[247,429,6],[283,415,6],[1646,505,6],[1399,33,3],[1580,611,5],[81,1141,7],[1461,1021,6],[576,181,6],[1549,605,4],[1349,1013,5],[760,-47,4],[1260,1080,5],[127,500,4],[1538,602,4],[1684,335,4],[1659,481,6],[14,1072,5],[46,526,6],[1514,699,4],[1556,906,5],[812,-104,7],[1693,470,4],[413,422,8],[64,534,5],[1348,1049,5],[1714,301,7],[703,-11,5],[19,588,4],[402,403,9],[1648,479,5],[1220,1239,5],[1600,557,5],[1436,994,3],[1609,104,7],[1659,143,5],[1411,1037,7],[-33,669,4],[119,446,6],[1616,107,5],[1339,1046,4],[1224,1228,7],[-18,1048,5],[1555,636,6],[1559,789,4],[6,657,5],[1742,378,6],[1673,444,5],[232,408,7],[1514,944,4],[36,596,5],[1516,918,6],[1241,-75,6],[1669,470,4],[1566,647,4],[1282,1067,5],[1629,498,4],[74,1130,6],[218,403,6],[420,389,5],[1284,1021,4],[1597,584,6],[1561,725,3],[1224,1208,6],[1567,638,5],[1669,482,6],[1736,228,6],[1182,1300,5],[1611,570,6],[1283,1120,4],[1535,902,5],[1524,944,6],[481,331,4],[1562,673,5],[426,335,6],[1469,1021,4],[584,145,5],[1266,1060,5],[556,169,7],[1184,1289,7],[1281,1136,7],[845,1459,5],[37,522,6],[1449,1020,6],[265,402,5],[1643,570,8],[1545,902,5],[1724,303,6],[1570,808,5],[1747,341,5],[601,106,4],[117,475,4],[1582,678,6],[1571,676,5],[1322,1039,4],[1687,436,5],[327,415,7],[872,1457,3],[1560,611,4],[182,398,6],[1227,1196,4],[1296,1074,7],[55,529,5],[1738,393,6],[33,550,4],[98,466,4],[297,403,8],[1268,1083,5],[1586,583,5],[7,577,6],[1520,936,5],[-4,654,4],[-25,675,4],[1714,337,5],[225,424,4],[-16,639,5],[1538,672,4],[1480,1022,4],[1217,1270,7],[1223,1219,5],[1277,1088,4],[1679,482,6],[516,266,5],[574,108,6],[1633,562,9],[612,88,6],[1733,425,5],[1184,1280,7],[142,430,5],[523,252,4],[1740,415,4],[1757,340,7],[1216,1279,6],[1306,1171,7],[1609,616,6],[47,565,4],[1268,1158,6],[317,385,6],[1591,612,4],[1606,740,7],[1552,722,3],[8,584,4],[1569,607,5],[1186,1271,5],[126,460,5],[1392,1066,6],[-5,614,4],[1606,587,6],[1553,673,5],[1534,945,5],[1696,519,5],[1608,548,5],[1219,1261,6],[1221,1249,5],[210,398,6],[1716,474,4],[1415,-42,7],[1179,1323,4],[1531,932,6],[565,138,7],[6,614,4],[1558,684,5],[1586,881,4],[1323,1062,3],[570,92,6],[1577,581,5],[1175,1341,6],[429,325,6],[-25,606,6],[1655,507,4],[1549,947,6],[1409,-23,7],[1303,1129,4],[454,316,7],[1578,648,5],[19,552,5],[1669,531,6],[1758,251,6],[1643,538,7],[-20,573,6],[1348,1093,7],[-60,654,4],[1689,485,5],[1648,107,6],[1639,582,6],[1768,401,7],[1583,721,3],[1353,1072,5],[1214,1298,5],[1174,1352,6],[192,381,6],[1601,766,5],[202,394,5],[60,463,8],[136,416,5],[510,153,8],[1701,509,7],[80,458,6],[158,399,5],[1597,702,4],[1176,1331,5],[1578,792,4],[1294,1097,6],[1320,1161,6],[1611,857,5],[1737,259,6],[610,6,7],[1625,582,8],[255,375,5],[1686,539,5],[1288,1158,6],[519,167,5],[29,556,5],[-23,646,5],[577,72,5],[1586,652,5],[1461,1048,5],[1597,884,6],[-33,635,6],[1726,440,6],[69,477,4],[-5,534,6],[1498,1000,4],[1400,1050,5],[1205,1336,7],[1415,1067,4],[1592,716,6],[1552,983,7],[255,414,3],[1496,1020,4],[1210,1317,6],[389,423,4],[1368,1076,5],[1623,612,5],[1714,521,4],[173,369,7],[29,488,5],[1542,934,6],[1374,1058,4],[-36,603,4],[1748,172,5],[1607,644,7],[17,580,4],[593,110,4],[165,432,5],[305,377,5],[1749,396,7],[1215,1288,6],[-57,624,4],[1721,454,4],[1613,725,7],[1523,971,4],[445,334,4],[-46,628,6],[1382,1101,5],[590,128,4],[-70,650,4],[465,244,8],[1590,679,4],[1758,306,5],[1581,693,4],[448,272,6],[1777,344,7],[436,308,4],[1607,885,6],[1660,543,5],[1212,1309,6],[91,462,6],[116,407,6],[1738,244,5],[1531,984,4],[1606,690,6],[1517,981,5],[151,418,5],[108,470,4],[1571,879,4],[1786,306,5],[557,66,6],[1602,854,4],[175,413,6],[61,496,6],[-32,596,5],[1741,191,4],[1613,677,7],[-44,598,4],[-55,1093,6],[1333,1086,4],[27,546,5],[1312,1140,7],[1600,614,6],[-12,577,6],[1459,1072,4],[1406,1066,5],[1439,1041,4],[1178,1312,4],[2,1156,5],[571,122,4],[1321,1108,5],[200,362,6],[33,474,7],[572,55,7],[1494,1048,5],[1206,1325,5],[1696,549,7],[-50,1075,7],[1626,690,6],[1753,287,4],[228,365,5],[166,383,7],[1297,1140,6],[336,394,7],[242,372,5],[1303,1159,5],[-52,660,6],[1428,-8,4],[1759,213,5],[545,165,4],[285,368,5],[1440,-53,6],[536,79,7],[16,514,5],[538,160,4],[1679,565,6],[1797,306,7],[1450,1046,6],[1641,557,5],[527,106,8],[1739,208,6],[1421,1084,7],[1591,852,6],[257,356,5],[517,135,7],[106,436,6],[416,353,4],[-25,559,5],[1709,492,5],[-16,1160,6],[1767,304,4],[336,375,4],[1767,342,5],[1305,1101,5],[1804,345,6],[1786,344,5],[-27,1153,6],[1570,989,5],[1734,557,7],[-7,568,5],[1619,684,5],[1479,1073,6],[1616,628,6],[242,347,7],[1604,912,5],[1518,1024,5],[1507,1047,4],[1713,547,5],[296,351,6],[561,51,5],[1437,1070,4],[1172,1363,5],[1623,738,9],[1316,1081,5],[127,412,6],[240,381,5],[43,490,5],[5,538,6],[325,370,4],[1706,521,4],[529,137,8],[1470,1073,4],[1435,-39,4],[1618,717,5],[1434,-24,5],[583,54,5],[550,86,4],[1661,585,5],[183,352,5],[-12,501,6],[1768,179,6],[1519,-10,4],[1639,626,5],[-51,590,6],[1652,599,3],[1631,598,6],[1583,910,4],[20,465,4],[1645,742,6],[1670,568,5],[1343,1171,8],[1757,270,4],[1623,859,5],[1426,1068,4],[586,15,7],[1795,345,5],[1568,948,6],[1205,1348,4],[1556,974,5],[1168,1371,6],[-36,554,4],[1637,748,9],[1444,-72,7],[1386,1079,5],[1715,555,5],[1577,936,5],[1383,1115,5],[1332,1168,6],[308,360,4],[1653,772,6],[1758,419,5],[1632,643,8],[1609,941,6],[1588,938,6],[96,432,5],[1425,-81,7],[1620,768,5],[1364,1095,6],[226,341,6],[1616,589,4],[1751,154,7],[1403,1133,9],[147,392,5],[42,444,6],[1646,612,5],[590,-16,6],[1540,1025,4],[1354,1201,8],[-6,1158,7],[378,304,4],[1515,1048,5],[1558,947,4],[233,376,6],[1440,1089,5],[1578,975,4],[1598,940,4],[1761,198,4],[119,377,4],[1403,1082,5],[318,366,4],[274,384,3],[1416,1108,5],[52,470,4],[1502,1073,4],[272,346,7],[1333,1142,4],[63,407,4],[1167,1382,5],[1526,1049,6],[1332,1253,6],[1348,1145,5],[215,368,6],[614,-25,6],[1616,886,4],[364,304,5],[-61,1112,4],[530,118,7],[-40,564,6],[106,402,5],[1508,1023,4],[-25,1170,9],[1496,1075,4],[1449,1071,4],[1775,306,5],[-38,1146,6],[1807,407,6],[266,359,5],[-51,550,9],[-78,646,4],[-29,569,5],[1626,656,6],[1566,974,4],[1437,1111,5],[39,434,4],[1420,-62,6],[592,-35,6],[-62,595,5],[1426,1121,7],[1627,750,4],[1628,937,8],[1779,420,4],[1549,1049,5],[1593,912,4],[1814,344,6],[-14,534,4],[-27,487,7],[1693,568,7],[4,457,5],[217,327,7],[1199,1382,6],[1639,723,4],[1363,1134,4],[1577,948,4],[382,312,5],[-47,1157,8],[1826,346,5],[1725,523,5],[611,-10,4],[350,348,4],[212,357,6],[1763,120,4],[-22,1196,5],[166,332,5],[282,330,6],[1708,571,6],[1828,310,6],[1484,1115,5],[1636,659,5],[111,352,5],[1613,916,5],[396,261,5],[1360,1167,5],[8,510,4],[1352,1234,6],[1400,1105,6],[1771,163,5],[264,342,6],[1638,771,7],[128,383,4],[1370,1203,7],[1628,720,6],[247,334,4],[1368,1183,4],[1557,1050,6],[256,337,6],[1537,1050,4],[1836,310,5],[1590,989,7],[1653,900,6],[-23,1146,5],[585,34,5],[1203,1357,5],[291,317,4],[237,328,4],[1662,723,4],[1723,575,4],[376,249,6],[588,0,4],[1365,1149,5],[1786,404,5],[1820,427,5],[1200,1365,4],[-23,527,4],[1639,688,6],[143,334,4],[40,403,4],[175,314,7],[137,387,4],[-10,1195,7],[1783,124,7],[1715,607,6],[1633,911,5],[382,282,4],[1666,696,5],[138,364,5],[1561,1026,4],[543,58,6],[1816,308,7],[1568,1051,6],[19,425,6],[28,429,4],[1351,1214,9],[323,334,6],[1568,1075,6],[367,327,5],[1662,753,4],[47,439,4],[545.9,30.5,3],[1282,1345,9],[33,400,4],[26,435,5],[1776,144,5],[260,306,6],[1383,1150,3],[35,440,4],[-29,1292,6],[1199,1374,5],[1799,425,6],[1360,1119,4],[-2,505,4],[1457,1110,3],[-47,1192,6],[1653,734,7],[1787,105,5],[367,244,6],[1722,550,4],[358,241,7],[-47,476,5],[1474,1114,6],[-67,534,7],[1585,1016,8],[1837,345,4],[230,294,6],[1388,1183,7],[341,341,5],[1824,408,6],[78,375,6],[1384,1133,5],[1844,412,6],[1321,1263,6],[1806,307,4],[-47,1172,8],[95,343,4],[131,360,5],[1537,1074,5],[125,326,6],[1,427,4],[-13,453,4],[54,402,4],[1394,1153,4],[52,408,6],[152,339,5],[549,40,6],[50,361,5],[59,412,5],[1588,1009,4],[-49,1219,8],[1645,659,4],[-14,1292,7],[225,310,4],[197,321,5],[1700,638,5],[-75,555,9],[-49,1182,8],[1693,602,4],[1684,601,4],[1710,640,5],[147,325,5],[1690,635,4],[296,301,4],[1492,1115,6],[-19,468,7],[270,310,4],[1704,604,6],[131,319,7],[348,259,5],[1644,693,5],[1489,1124,5],[1860,314,7],[268,304,4],[616,-62,4],[383,252,4],[13,462,4],[-28,446,5],[323,307,7],[83,345,6],[1685,662,6],[1508,1116,5],[57,334,7],[1665,936,6],[69,368,6],[1745,614,6],[1655,662,5],[1753,561,7],[1297,1352,5],[1514,1075,4],[1682,726,5],[1773,87,5],[1703,665,6],[41,361,5],[1523,1076,4],[-20,428,6],[1394,1201,6],[120,355,5],[1753,617,5],[1654,696,5],[1776,584,5],[-3,400,6],[1674,667,4],[1429,1154,5],[1693,754,6],[1679,697,4],[317,316,4],[1689,775,4],[1274,1368,8],[1678,754,4],[1744,579,6],[1770,101,4],[179,339,4],[304,333,3],[240,276,5],[1672,724,6],[363,296,4],[346,211,7],[22,394,7],[1858,347,5],[-44,1324,7],[1558,1076,4],[1303,1339,7],[278,310,4],[1387,1225,5],[424,114,5],[-11,414,5],[12,369,7],[11,411,6],[156,305,4],[352,270,6],[373,212,5],[86,339,5],[1343,1284,5],[-55,481,6],[1848,349,5],[1707,774,3],[416,127,6],[1445,1175,6],[1708,756,5],[1409,1147,5],[-9,376,6],[-4,441,6],[66,329,6],[293,269,5],[1678,629,4],[1691,729,4],[1672,774,4],[1606,1020,6],[1410,1174,4],[58,372,4],[-36,459,5],[204,303,4],[390,175,7],[220,267,5],[1525,1119,4],[399,160,5],[72,340,6],[1675,662,4],[1773,566,5],[1345,1293,5],[365,224,7],[1361,1261,5],[1731,643,5],[1762,581,3],[1507,1134,8],[1699,700,6],[1786,49,4],[1639,1023,8],[331,286,5],[212,285,6],[1548,1075,4],[1738,642,4],[1462,1176,6],[1431,1191,5],[89,307,5],[488,37,4],[1693,666,6],[1793,589,4],[1838,433,4],[91,348,4],[1394,1173,5],[104,309,4],[379,194,5],[1448,1155,6],[1867,348,7],[1848,312,4],[353,198,7],[443,107,5],[1477,1179,5],[435,115,7],[340,226,5],[1724,754,5],[1690,698,5],[1871,314,4],[1794,90,7],[81,302,4],[5,383,4],[29,377,5],[341,273,5],[1658,1045,6],[309,277,4],[441,83,5],[60,366,4],[472,55,5],[1646,1040,9],[46,343,5],[1432,1208,7],[123,287,4],[152,260,6],[-45,446,6],[420,139,8],[44,308,6],[1790,570,5],[257,250,6],[1429,1174,5],[1718,704,5],[317,270,4],[372,161,7],[1741,740,6],[-58,458,7],[190.1,245,7],[1392,1292,6],[-71,455,7],[1825,577,5],[413,147,5],[472,33,6],[-28,382,7],[338,202,9],[393,120,5],[1540,1118,6],[1706,673,6],[1437,1225,8],[301,244,6],[1372,1300,5],[412,90,5],[1420,1220,7],[1480,1160,4],[490.1,59.6,3],[1792,31,6],[1729,706,5],[169,266,5],[1800,71,6],[481,-23,7],[433,43,6],[1734,672,5],[254,240,5],[1823,592,4],[1808,571,6],[1651,1014,6],[1382,1299,9],[406,144,4],[1747,711,5],[35,323,5],[1746,675,5],[140,300,3],[333,240,4],[469,10,6],[1568,1105,5],[173,238,6],[450,65,5],[274,260,5],[474,-8,4],[1781,67,4],[106,278,6],[23,352,5],[134,296,6],[1403,1277,9],[455,47,4],[1531,1162,6],[1724,678,4],[1546,1164,4],[-31,373,9],[160,264,5],[325,254,4],[432,99,5],[315,216,5],[484,-43,5],[-2,339,9],[370,114,6],[440,22,6],[1747,643,6],[388,134,7],[425,16,7],[418,76,5],[222,259,6],[1533,1181,6],[281,235,5],[1764,617,4],[1721,737,5],[107,254,8],[52,293,6],[62,311,5],[364,180,5],[1755,678,4],[72,295,7],[1808,589,3],[317,189,6],[1514,1162,5],[380,146,5],[1759,645,6],[1807,55,5],[295,207,6],[2,328,5],[1760,746,4],[1785,622,4],[1495,1161,4],[1728,776,5],[1439,1217,6],[85,262,5],[464,28,6],[323,221,5],[214,227,5],[446,10,5],[362,117,5],[337,188,6],[1805,-3,4],[1732,738,6],[1812,35,5],[1751,741,4],[10,340,7],[1865,581,6],[349,130,6],[31,337,5],[407,102,3],[1744,756,5],[1808,655,5],[1408,1318,9],[1760,753,5],[1772,681,4],[183,243,4],[210,249,7],[1846,579,7],[1737,710,4],[116,281,4],[403,108,5],[306,212,6],[1797,16,6],[365,100,8],[1497,1181,5],[1565,1185,6],[1513,1182,5],[458,-28,4],[134,263,6],[469,-62,6],[1776,718,5],[1452,1231,7],[473,-81,6],[1798,654,4],[1794,752,7],[1793,624,4],[1779,650,4],[1818,15,5],[97,274,5],[312,157,5],[1806,627,6],[345,110,6],[1874,603,7],[463,-44,7],[310,249,4],[106,266,8],[108,216,7],[1756,715,6],[422,38,5],[165,233,5],[428,62,4],[454,-9,4],[143,254,5],[92,246,4],[1824,629,5],[264,225,5],[408,33,4],[-12,340,6],[1838,596,6],[1789,717,6],[225,237,6],[-21,340,7],[60,279,5],[1801,686,6],[299,182,5],[1815,629,5],[336,121,5],[1461,1313,7],[496,-74,7],[156,228,5],[1749,775,4],[165,216,6],[306,136,7],[1772,747,4],[393,27,6],[1550,1185,4],[321,160,5],[70,249,4],[1802,772,7],[293,239,4],[1566,1166,5],[65,264,4],[1790,652,4],[1820,659,5],[191,202,4],[490,-56,5],[250,200,7],[1456,1298,6],[1824,0,7],[1858,600,6],[308,184,5],[325,135,8],[144,214,5],[213,182,5],[324,150,7],[1793,685,5],[1770,712,6],[1767,718,5],[1795,724,5],[374,21,7],[1811,688,4],[1783,774,4],[258,184,6],[81,230,6],[202,178,5],[298,142,4],[200,224,5],[271,206,6],[98,232,3],[1785,687,6],[409,13,4],[321,120,9],[344,55,5],[303,151,5],[360,28,6],[117,201,4],[174,194,4],[306,87,6],[88,216,5],[199,207,4],[245,214,4],[156,187,6],[1478,1302,5],[-32,257,8],[133,179,5],[322,51,7],[394,5,7],[1779,754,4],[1807,719,4],[319,104,4],[100,186,6],[1826,750,5],[327,86,5],[327,95,6],[278,137,6],[315,127,5],[1556,1271,9],[185,168,5],[1623,1212,6],[253,136,8],[209,175,5],[134,210,5],[352,41,4],[343,13,6],[342,22,5],[312,120,5],[1482,1325,8],[285,81,7],[278,191,5],[131,173,5],[195,174,5],[288,173,5],[146,182,5],[182,197,4],[337,68,5],[172,154,6],[230,154,6],[1811,750,5],[-16,251,7],[191,165,5],[315,68,6],[242,147,8],[1861,744,7],[1840,767,6],[139,178,4],[273,113,8],[272,155,6],[220,150,5],[107,166,5],[264,169,5],[1621,1204,6],[204,132,4],[1846,746,5],[376,2,4],[211,144,4],[93,199,5],[287,119,4],[362,-5,4],[1854,767,7],[298,104,5],[332,37,7],[270,71,9],[168,161,5],[1548,1280,6],[131,156,3],[346,-10,6],[270,89,6],[332,-14,5],[-45,245,7],[1582,1295,7],[1635,1244,6],[170,114,6],[202,140,5],[221,140,5],[35,161,6],[152,152,6],[213,136,6],[188,124,6],[1566,1305,5],[329,8,6],[-38,229,5],[162,148,6],[58,140,8],[153,145,4],[174,123,5],[1574,1275,9],[46,137,7],[234,117,5],[313,-18,5],[23,149,7],[243,122,4],[1645,1257,9],[310,1,5],[121,114,9],[145,144,5],[162,110,4],[1661,1238,6],[260,92,8],[115,150,7],[1874,764,4],[140,137,6],[1632,1235,5],[28,158,6],[1576,1303,6],[155,108,4],[40,131,6],[54,116,8],[1547,1292,5],[0,154,9],[122,132,7],[79,95,9],[146,122,4],[78,122,5],[276,-9,6],[1631,1271,5],[156,115,5],[174,84,5],[64,106,7],[40,150,8],[166,120,4],[216,106,4],[84,111,8],[259,-17,5],[102,113,6],[201,98,4],[22,107,8],[10,135,7],[293,-4,4],[171,70,3],[129,118,4],[137,104,5],[40,109,5],[266,-35,5],[192,95,4],[118,92,5],[182,89,4],[142,90,5],[286,-28,5],[191,29,5],[148,75,6],[159,59,5],[186,43,6],[215,-16,4],[179,58,5],[232,-50,5],[166,44,4],[182,10,5],[189,-6,5],[197,16,4],[208,-2,6],[174,27,5],[198,-24,6],[205,-37,3],[1362.6,830.8,3],[1394.8,783.9,4],[1453.8,762.3,4],[1460.5,773.1,4],[1500.8,744.6,4],[1489.3,746.5,5],[1493.1,738.8,4],[1466,733.8,4],[1483.7,750,4],[1448.3,835.9,5],[1451.4,845.3,5],[1447.6,850.9,3],[1473.3,844.5,4],[1481.2,830.9,4],[1488.6,845.7,5],[1457.6,848.2,4],[1470.7,850.7,4],[1492.2,834.3,4],[1498.1,842.4,4],[1453,868.5,6],[1305.7,922.3,6],[1308.1,903.2,6],[1330.8,931.6,5],[1322.7,903.4,5],[1331.1,903.8,6],[1310.5,914.9,3],[1265.5,915.3,3],[1273,916.1,4],[1249,917,4],[1541.5,801,4],[1535.2,813.6,4],[1543.1,814.7,4],[1541.2,808.6,4],[1529.4,818.5,6]]
}}
