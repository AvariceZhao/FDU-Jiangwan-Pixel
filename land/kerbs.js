// Inset bays share their two tangent points with the street.
// Each row gives the road, side, edge distances, depth, stall count and kerb line.
const jwParkingPockets=[
 // Parallel spaces along Jing 4 Road, in front of the garden.
 [64,1,109.63,137.1,2.4,4,[[1227.79,563.11],[1228.08,563.19],[1228.29,563.35],[1228.47,563.61],[1228.8,564.66],[1229.01,565.21],[1229.21,565.51],[1229.59,565.73],[1233.03,566.12],[1241.21,567.23],[1250.73,568.79],[1252.45,569.13],[1252.89,569.03],[1253.17,568.8],[1253.53,568.35],[1254.16,567.44],[1254.41,567.25],[1254.66,567.16],[1254.95,567.17]]],
 [161,-1,7.809,20.193,5.002,4,[[876.7333,968.9708],[876.994,968.7692],[877.0663,968.4161],[875.8465,964.5194],[875.8753,964.1487],[876.1304,963.9101],[886.0581,960.714],[886.4046,960.759],[886.6442,961.0432],[887.9268,964.9197],[888.1915,965.1643],[888.521,965.176]]],
 [161,-1,27.41,34.692,4.896,2,[[891.4649,959.3072],[891.3475,958.9992],[891.0305,958.8277],[887.0535,958.8645],[886.7071,958.7295],[886.5526,958.4162],[886.4595,953.1058],[886.6029,952.7873],[886.9444,952.6403],[890.9202,952.5376],[891.231,952.3551],[891.3376,952.0432]]],
 [128,-1,16.237,57.016,4.963,15,[[661.5603,897.9097],[661.9154,898.0364],[662.1271,898.2858],[668.4437,898.2628],[668.9307,898.558],[669.0988,899.1617],[669.1478,901.0026],[669.1749,902.0192],[669.226,903.9425],[669.2531,904.9592],[669.8929,929.0097],[669.92,930.0263],[669.9712,931.9496],[669.9982,932.9663],[670.1149,937.3532],[670.0064,937.7862],[669.6764,938.0921],[663.6257,938.3341],[663.2657,938.4518],[663.1722,938.6275]]],
 [72,1,19.806,29.28,2.54,1,[[1022.1881,525.4162],[1022.5514,525.2536],[1022.8948,525.3123],[1024.5398,526.417],[1024.9274,526.4057],[1025.2869,526.2472],[1026.7634,525.121],[1029.707,523.0715],[1029.9679,522.7778],[1030.0973,522.4123],[1029.549,520.5082],[1029.5982,520.1632],[1029.8642,519.8671]]],
 [72,1,39.9,49.22,2.54,1,[[1038.9388,514.3743],[1039.3217,514.2656],[1039.6531,514.3731],[1041.1222,515.7029],[1041.5073,515.7474],[1041.8859,515.6423],[1042.5581,515.2686],[1046.6028,513.2055],[1046.9013,512.95],[1047.0792,512.6055],[1046.7951,510.6445],[1046.8908,510.3094],[1047.1946,510.0523]]],
 [72,1,53.42,81.323,2.54,4,[[1050.936,508.1439],[1051.3225,508.0489],[1051.65,508.1681],[1053.0707,509.5494],[1053.454,509.6075],[1053.8361,509.5159],[1062.1807,505.2595],[1073.3096,500.2071],[1075.2987,499.4378],[1075.6218,499.2142],[1075.8341,498.8898],[1075.7524,496.91],[1075.882,496.5865],[1076.2106,496.3619]]],
 [95,-1,10.312,31.405,3.88,7,[[998.615,263.9497],[999.001,263.9638],[999.2626,263.7468],[1000.5539,260.9997],[1000.8096,260.8129],[1001.0905,260.8073],[1018.5615,268.6365],[1018.7442,268.8498],[1018.775,269.165],[1017.5841,271.9571],[1017.5962,272.2968],[1017.8636,272.5755]]],
 [95,1,12.061,33.325,5.45,7,[[998.4188,269.3584],[998.6862,269.6371],[998.6983,269.9768],[996.8653,274.2016],[996.8961,274.5168],[997.0789,274.7302],[1014.7059,282.6293],[1014.9868,282.6236],[1015.2425,282.4369],[1017.1758,278.257],[1017.4375,278.04],[1017.8235,278.0541]]],
 [106,1,10.013,32.03,4.895,7,[[847.1244,458.7036],[847.2415,459.0717],[847.1026,459.3819],[844.0213,462.0109],[843.91,462.3073],[843.9799,462.5794],[851.8038,470.999],[857.5202,477.5513],[857.7776,477.6638],[858.0881,477.6013],[861.176,474.9802],[861.5045,474.8927],[861.8491,475.0672]]],
 // SCMS north drive, three separate insets on the lawn side.
 [81,-1,43.2075,52.6317,2.629,1,[[1055.858,549],[1056.1127,549.1591],[1056.3611,549.1652],[1056.583,549.0536],[1056.7262,548.8506],[1057.0371,548.0472],[1057.3315,547.6803],[1057.719,547.6364],[1063.6373,548.6819],[1063.9823,548.8783],[1064.1185,549.407],[1064.1016,550.7165],[1064.145,550.9728],[1064.276,551.1974],[1064.4778,551.3612],[1064.7245,551.4433]],[0x323c45,1,-1,-.294]],
 [81,-1,60.6484,69.8886,2.495,1,[[1072.6618,552.5683],[1072.9218,552.5582],[1073.1615,552.4571],[1073.3504,552.2781],[1073.4641,552.0441],[1073.837,550.7087],[1074.1218,550.2215],[1074.5092,550.1271],[1080.4785,550.8261],[1080.836,550.9871],[1081.0094,551.4511],[1081.076,552.4651],[1081.1483,552.6999],[1081.3185,552.8772],[1081.5502,552.959],[1081.7939,552.928]],[0xe1e4e2,2,1,.026]],
 [81,-1,76.4745,85.5924,2.456,1,[[1087.0816,549.0177],[1087.2542,548.8157],[1087.3488,548.5675],[1087.3543,548.3018],[1087.27,548.0498],[1086.6206,546.845],[1086.4897,546.3005],[1086.7035,545.9644],[1091.4824,542.3198],[1091.863,542.2024],[1092.3534,542.4725],[1093.3424,543.4164],[1093.5643,543.5658],[1093.8232,543.6331],[1094.0897,543.6106],[1094.3337,543.5008]],[0xb7bdbc,1,1,-.187]]
]

// The gutter, riser, chamfer and back of a kerb are distinct faces. Station
// numbers run along the road, so stone joints turn through the bend together.
// The road flows directly to the south stairs of the maths centre.
// Stop the verge at both garden returns, retaining a dropped end stone.
// Street station and matching court point / mitre in the local SCMS frame.
// The two drop kerbs use different widths. Project both onto the same seam.
const jwMathJoins=[
 [67.692834,-12.4549221,7.205525,.3736384,-.9654998],
 [90.228391,8.5335965,7.0217671,.8318863,-1.4215881]
]
function jwMathLip(row){
 for(const p of row){
  const d=Math.max(67.68-p.m,p.m-90.24,0)
  if(d>2.78)continue
  p.limit=Math.min(p.limit,.184+Math.max(0,d-.51)*.86)
  p.h=Math.min(p.h,d*1.08)
  // Carry the grass to the back edge of the stone. At the mitre
  // the hidden shoulder terminates at the same point on both strips.
  p.limit=Math.max(.285,p.limit)
  p.turf=true
  for(const [m,,,u,v] of jwMathJoins)if(Math.abs(m-p.m)<.001){
   const a=7.679*Math.PI/180
   p.rx=u*Math.cos(a)-v*Math.sin(a)
   p.rz=v*Math.cos(a)+u*Math.sin(a)
  }
  p.bend=true
 }
}

function jwKerbs(){
 const {cos,sin,hypot,abs,min,max,floor,ceil}=Math
 const edgeIndex=new Map(),obstacles=new Map(),landings=new Map()
 const key=(i,j)=>i+j*4096,cell=(x,z)=>key(floor(x/10),floor(z/10))
 function index(map,x,z,u,v,r,item){
  for(let i=floor((min(x,u)-r)/10);i<=floor((max(x,u)+r)/10);i++)
   for(let j=floor((min(z,v)-r)/10);j<=floor((max(z,v)+r)/10);j++){
    let k=key(i,j),items=map.get(k)
    if(!items)map.set(k,items=[])
    items.push(item)
   }
 }
 function segment(id,x,z,u,v,r){
  const dx=u-x,dz=v-z,l=hypot(dx,dz)
  if(l<.01)return
  index(obstacles,x,z,u,v,r+2.6,{id,x,z,dx:dx/l,dz:dz/l,l,r})
 }
 // Six secondary tracings follow the same north loop as paths 45–50.
 // Retain the finer original centre lines. The village has its own kerbs.
 const lanes=jwSurvey.paths
 // The narrow drives by Moon Lake and the south courtyard have lower stones.
 // The two service lanes skirt Materials and the eastern bicycle shelter.
 const serviceDrive=id=>id===34||id===35
 // Narrow asphalt paths by the reading lawn and the housing loop.
 const smallLane=id=>id===63||id===65||id===67||id===188
 const northDrive=id=>id===49||id===50||id===107||id===108
 const watersideLane=id=>id===142||id===160||id===162
 for(let i=0;i<lanes.length;i++){
  if(i>=231&&i<=236)continue
  const [t,w,p]=lanes[i]
  for(let j=1;j<p.length;j++)segment(i,...p[j-1],...p[j],w/2+(t===2?.94:t===0?.26:.12))
 }
 for(const [t,w,p] of [...jwSurvey.old.filter(([t])=>t===2),...current.jwPortalPaths])
  for(let j=1;j<p.length;j++)segment(-1,...p[j-1],...p[j],w/2+(t===2?1:1.22))
 for(const [x,z,a,w] of current.kerbCuts){
  const c=cos(a*jwDegree)*(w/2+1.45),s=sin(a*jwDegree)*(w/2+1.45)
  segment(-1,x-s,z+c,x+s,z-c,1.88)
 }
 // Existing stonework, forecourts, planted beds and the mouths of driveways.
 // Only low plinths can conflict with the strip. Ignore leaves and markings.
 for(let i=0;i<boxes.length;i+=11){
  const w=boxes[i+3],d=boxes[i+4],y=boxes[i+2],h=boxes[i+5],k=boxes[i+7]
  if(y-h*.5>.157||y+h*.5<.029||min(w,d)<.108||max(w,d)<1.24||k<0||k===1||k===2||k===7||k===20)continue
  let x=boxes[i],z=boxes[i+1],c=cos(boxes[i+9]),s=sin(boxes[i+9])
  const dx=(abs(c)*w+abs(s)*d)*.5,dz=(abs(s)*w+abs(c)*d)*.5
  index(landings,x-dx,z-dz,x+dx,z+dz,.37,{x,z,c,s,w:w*.5,d:d*.5})
 }
 function blocked(x,z,id,line=false){
  const hash=cell(x,z)
  const crossings=obstacles.get(hash)
  if(crossings)for(const p of crossings){
   if(p.id===id||line&&p.id>=0&&lanes[p.id][0]===0)continue
   const a=x-p.x,b=z-p.z,d=min(p.l,max(0,a*p.dx+b*p.dz))
   const r=line?p.r+1.67:p.r
   if((a-d*p.dx)**2+(b-d*p.dz)**2<r*r)return true
  }
  const pads=landings.get(hash)
  if(pads)for(const p of pads){
   const a=x-p.x,b=z-p.z
   if(abs(a*p.c-b*p.s)<p.w+.108&&abs(a*p.s+b*p.c)<p.d+.108)return true
  }
  return false
 }
 function allowed(id,x,z,nx,nz){
  if(!jwInside(jwRim,x,z)||jwGroundHeight(x,z)!==0||jwWater(x,z)||jwDeck(x,z,-.69)>=0)return false
  if(current.courtOpenings?.get(id)?.some(test=>test(x,z)))return false
  if(blocked(x,z,id)||blocked(x+.687*nx,z+.687*nz,id))return false
  return true
 }
 // Keep the yellow broken centreline sharp at eye level. The low resolution
 // plan cannot reliably represent a 14 cm stripe. Clip at street mouths,
 // crosswalks, bridge decks and the north apron of the teaching arch.
 function centre(id,ps){
  jwPathSample(ps,6.68,(x,z,c,s,m)=>{
   if(m<3||blocked(x,z,id,true)||jwGroundHeight(x,z)!==0||jwDeck(x,z,-1.65)>=0)return
   if(id===1&&abs(x-1209.11)<1.88)return
   if(id===11&&abs(jwLocal(x,z,793.194,662.402,21.099)[0])<13.43)return
   // Stop the last dash 60 cm short of each transverse white line.
   let trim=0
   if(id===2){
    const end=m<175?163.868:184.342
    if(m<end&&m+1.43>end)trim=m+1.43-end
   }
   B(x-c*trim*.5,z-s*trim*.5,.003,2.86-trim,.144,.009,0xe8ba58,6,-48,-Math.atan2(s,c))
  })
 }
 const cuts=[[-.275,.009],[0,.011],[0,.122],[.016,.138],[.18,.138],[.18,.112],[1.06,.088],[1.72,-.002]]
 const palette=[0x948f84,0x9f9a8e,0xd7d2c6,0xc5bfb2,0x8d8573,0xc4baa8,0x988f80].map(rgb)
 const f=facets
 // A deep verge can reach an intersecting street even after the roadside
 // face has tapered. Clip its two shoulder strips at the neighbouring lane,
 // keeping the front bevel, the gutter and the walking surface in register.
 // Offset the kerb through each parking pocket. The two shoulders and
 // the rear run are one strip, including the grade queried by footprints.
 function pockets(row,id,side){
  for(const [road,s,b,e,,count,lip] of jwParkingPockets){
   if(id!==road||side!==s)continue
   const from=row.findIndex(p=>p.m>b-.36),to=row.findIndex(p=>p.m>e+.36)
   if(from<1||to<0)continue
   const left=row[from-1],right=row[to]
   const points=[left,...lip.map(([x,z])=>({x,z})),right]
   const ends=[0]
   const normals=[]
   for(let i=1;i<points.length;i++){
    const p=points[i-1],q=points[i],u=q.x-p.x,v=q.z-p.z,l=hypot(u,v)
    normals.push([-s*v/l,s*u/l])
    ends.push(ends[i-1]+l)
   }
   const n=lip.length
   for(let i=1;i<=n;i++){
    const p=points[i],[x,z]=normals[i-1],[u,v]=normals[i]
    const d=1+x*u+z*v
    p.rx=(x+u)/d
    p.rz=(z+v)/d
    p.m=b+(e-b)*(ends[i]-ends[1])/(ends[n]-ends[1])
    const j=min(i,n+1-i)
    p.limit=id!==72?(j<3&&id!==128?.327:.183):(j<6?.418:.808)
    // Lower the kerb at both west doors of the sports hall.
    p.h=id===128&&(i===8||i===9||i===12||i===13)?.415:1
    p.grass=id===72||id===81||id===64
    if(id===64)p.limit=j<5?.334:j<8?.46:.596
    if(id===81)p.limit=j<5?.312:j<8?.406:.527
    p.bend=true
   }
   for(const t of [left,right]){
    t.bend=true
    t.limit=min(t.limit,.42)
    if(id===81||id===64)t.grass=true
   }
   row.splice(from,to-from,...points.slice(1,-1))
  }
 }
 function shoulder(row,id){
  const cover=current.gardenCover
  for(let k=0;k<row.length;k++){
   const p=row[k]
   p.limit=1.72
   if(!p.h&&!row[k-1]?.h&&!row[k+1]?.h)continue
   const near=obstacles.get(cell(p.x,p.z))
   if(!near)continue
   for(let o of near){
    if(o.id<0||o.id===id||lanes[o.id][0]!==1)continue
    const a=p.x-o.x,b=p.z-o.z,r=o.r-.12
    function d(t){
     let u=a+p.rx*t,v=b+p.rz*t,n=max(0,min(o.l,u*o.dx+v*o.dz))
     u-=n*o.dx;v-=n*o.dz
     return u*u+v*v
    }
    if(d(0)<(r+.499)**2||d(.18)<(r+.499)**2)p.h=0
    if(d(p.limit)>(r+.027)**2)continue
    let lo=.183,hi=p.limit
    for(let j=0;j<8;j++){
     const mid=(lo+hi)/2
     if(d(mid)>(r+.027)**2)lo=mid
     else hi=mid
    }
    p.limit=lo
    p.bend=true
   }
   // A broad walk can come as close as the back of the curb. Narrow the
   // soil shoulder at the first stone and keep the curb itself intact.
   if(cover&&p.limit>.196){
    const hard=d=>cover(p.x+p.rx*d,p.z+p.rz*d)<0
    if(hard(.195))p.limit=.195
    else{
     let hi=hard(.905)?.905:hard(p.limit)?p.limit:0
     if(hi){
      let lo=.195
      for(let j=0;j<6;j++){
       const mid=(lo+hi)/2
       if(hard(mid))hi=mid
       else lo=mid
      }
      p.limit=lo
     }
    }
   }
  }
  // Reserve one sample on either side of a skew cut. This avoids a tiny
  // triangular overhang between a full-width station and a narrow one.
  let prior=row[0]?.limit
  for(let i=0;i<row.length;i++){
   const p=row[i],w=p.limit
   const width=min(w,prior,row[i+1]?.limit??w)
   p.limit=width<.258?.183:width
   prior=w
  }
  for(let i=1;i<row.length-1;i++){
   const p=row[i],a=row[i-1],b=row[i+1]
   if(abs(p.limit-.5*(a.limit+b.limit))>.012)p.bend=true
  }
 }
 // Stone-face stations for the junctions. Positive stations end
 // a run and negative stations start one. Keep the front, channel and back
 // slope continuous through the 57 cm turns and asymmetric curves.
 // The parallel drop-off drive and the carriageway flank a single,
 // tapered stone island. Both kerbs meet on the same rounded end.
 const divider=[108,1,-5.871,103,-74.78,[-1,.816,.816,.183,.809,.809,10]]
 const nose=[]
 // A shared stone radius between the two shuttle-stop pavements.
 const shuttle=[12,1,197.02,14,35.09,[-1,1,1,.183,1.11,1.07,9]]
 const returns=[
  divider,shuttle,
  [34,1,17.44,5,-261.12,[1,.81,1,.298,.536,.574,8]],
  [80,1,144.58,64,-4.43,[1,1,1,1.72,2.85,2.81,8]],
  // Follow the planted edge at the two bends in the residential courts.
  [187,-1,42.83,186,-47.43,[-1,1,1,1.72,1.52,1.56,7]],
  [195,-1,2.476,182,106.16,[1,.74,1,.82,1.05,1.25,6]],
  // The park walks have level entrances. Turn only the stone around
  // the inner lawn, then drop it back onto the eastern pavement.
  [208,-1,142.86,149,-1.18,[-1,1,.816,1.72,1.42,1.32,6]],
  // Housing loop. Keep the fourth corner flush with the building walk.
  [186,-1,89.98,189,-4.92,[-1,1,1,1.72,1.79,1.58,8]],
  [185,-1,73.241,189,32.443,[1,1,1,1.4,1.17,1.46,7]],
  [185,1,66.802,189,46.234,[-1,1,1,1.72,4.76,3.32,12]],
  [142,-1,94.91664,143,87.83851],[142,1,95.65762,143,-92.52079],
  [162,1,-3.77313,161,88.96245],[162,-1,-3.734,161,-94.56588],
  // Keep the two sides of the asymmetric fork on their own tangents.
  [162,-1,47.98,163,108.08,[1,.74,1,1.72,2.18,2.16,9]],
  [162,1,54.22,163,128.93,[-1,.74,1,.183,.559,.565,6]],
  // Side, height at each tangent, back width, two tangent lengths and samples.
  [49,-1,-3.62,46,109.18,[-1,.816,1,.35,5.36,5.45,14,.575]],
  [49, 1,-3.61,46,118.307,[1,.76,.76,.183,.179,.184,5]],
  [49, 1,135.42,50,-20.32,[1,.816,.816,.226,.51,.54,8]],
  [50,-1,-4.92,45,163.61,[-1,.816,1,.27,.47,.51,6]],
  [49,-1,156.11,45,-170.93,[-1,.816,1,.27,.73,.57,6]],
  [50, 1,76.46,48,45.68,[-1,.816,1,.197,.45,.62,6]],
  [50,-1,66.13,48,-53.42,[-1,.49,.49,.183,.87,.62,6]],
  // The west mirror sits on a small grass triangle between two ramped crossings.
  [2,-1,91.6336,1,-4.7282,[-1,.88,.88,.462,.487,.487,7]]
 ]
 function turn(row,id,side){
  if(!returns.some(([spur,edge,,main,,profile])=>id===spur&&side===edge||id===main&&side===(profile?.[0]??1)))return [row]
  const spans=[]
  let tail=row
  for(const pair of returns){
   const [spur,edge,a,main,b,profile]=pair
   const at=id===spur&&side===edge?a:id===main&&side===(profile?.[0]??1)?b:0
   if(!at||abs(at)<=row[0].m||abs(at)>row[row.length-1].m)continue
   const m=abs(at),j=row.findIndex(p=>p.m>=m),p=row[j-1],q=row[j]
   const t=(m-p.m)/(q.m-p.m),h=profile?profile[id===spur?1:2]:id===spur?.74:1
   const limit=profile?.[3]??.44
   const end={m,h,grass:true,bend:true,limit}
   for(const k of ['x','z','rx','rz'])end[k]=p[k]+t*(q[k]-p[k])
   if(at>0){
    spans.push([...tail.filter(u=>u.m<m),end])
    // Preserve the opposite side of the junction on the through road.
    tail=id===2?row.filter(u=>u.m>96):pair===shuttle?row.filter(u=>u.m>m+5):[]
   }else{
    // The through road continues to the other side of the drop-off.
    if(id===5)spans.push(tail.filter(u=>u.m<198))
    if(pair===divider&&id===103)spans.push(tail.filter(u=>u.m<71))
    tail=[end,...row.slice(j)]
   }
   for(const u of row){
    const d=abs(u.m-m)
    if(d<1.54+.483)u.bend=true
    if(d>=1.54)continue
    u.h=h
    u.limit=min(u.limit,limit+.86*d)
   }
   if(pair===divider){
    const start=id===108,stop=start?22:90.97
    const last=tail.findIndex(u=>u.m>=stop)
    for(let i=0;i<=last;i++){
     tail[i].h=.816
     tail[i].limit=.183
    }
    tail[last].bend=true
    const end=tail.findIndex(u=>u.m>=(start?26.23:94.74))
    for(let i=last+1;i<=end;i++){
     tail[i].limit=.183
     tail[i].bend=true
    }
    if(!start)for(let i=end+1;i<tail.length&&tail[i].m<96.96;i++){
     tail[i].limit=.183
     tail[i].bend=true
    }
    pair[start?'bank':'verge']=tail.slice(last,end+1)
    const edge=tail.slice(0,last+1).filter((p,i)=>!i||p.bend)
    pair[start?'inner':'outer']=edge
   }
   pair[id===spur?'from':'to']=end
  }
  if(tail.length)spans.push(tail)
  return spans
 }
 // The north fork and bends have unequal lane widths. Fit both tangent
 // lengths independently and turn the stone section with the curve.
 function northReturn(p,q,side,profile,tip){
  const [,,,limit,u,v,n,bank]=profile
  const x=p.x+u*p.rz*side,z=p.z-u*p.rx*side
  const y=q.x-v*q.rz*side,w=q.z+v*q.rx*side
  let prev=p,m=p.m
  for(let i=1;i<=n;i++){
   const t=i/n,a=1-t
   const cubic=(A,B,C,D)=>a*a*a*A+3*a*t*(a*B+t*C)+t*t*t*D
   const tangent=(A,B,C,D)=>a*a*(B-A)+2*t*a*(C-B)+t*t*(D-C)
   const dx=tangent(p.x,x,y,q.x),dz=tangent(p.z,z,w,q.z),k=side/hypot(dx,dz)
   const next=i===n?{...q}:{
    x:cubic(p.x,x,y,q.x),z:cubic(p.z,z,w,q.z),rx:-k*dz,rz:k*dx,limit,h:p.h+(q.h-p.h)*t
   }
   if(tip&&i<n)nose.push(next)
   if(bank&&t<.5)next.limit+=bank*sin(2*t*Math.PI)**2
   m+=hypot(next.x-prev.x,next.z-prev.z)
   next.m=m
   emit(prev,next,side,true)
   prev=next
  }
 }
 // The survey splits a few continuous roads in two. Trim the false
 // ramps only at matched, uninterrupted ends. A negative ID denotes
 // the first station, a positive ID the last, on either side of a cut.
 const continuations=[[-10,-119],[10,-126],[-13,210],[13,-123],[12,-168],[-14,-167],[144,-164],[215,-12]]
  .map(([a,b])=>({a,b,from:{},to:{}}))
 function join(row,id,side,length){
  for(const {a,b,from,to} of continuations){
   const end=abs(a)===id?a:abs(b)===id?b:0
   if(!end)continue
   let p
   if(end<0){
    if(row[0].m!==0)continue
    row.splice(0,row.findIndex(t=>t.m>=2.59))
    p=row[0]
   }else{
    if(row[row.length-1].m!==length)continue
    row.length=row.findIndex(t=>t.m>length-2.59)
    p=row[row.length-1]
   }
   p.h=1
   p.bend=true
   const edge=end===a?from:to
   edge[side*end>0?'left':'right']=p
  }
 }
 function fillets(){
  for(const {from,to} of continuations){
   for(const [p,q,side] of [[from.left,to.right,1],[from.right,to.left,-1]]){
    const u=hypot(p.x-q.x,p.z-q.z)/3
    northReturn(p,q,side,[-side,1,1,min(p.limit,q.limit),u,u,4])
   }
  }
  for(const pair of returns){
   const [,edge,a,,,profile]=pair,{from:p,to:q}=pair
   const side=edge*Math.sign(a)
   if(profile){northReturn(p,q,side,profile,pair===divider);continue}
   let prev=p,m=p.m
   for(let i=1;i<=5;i++){
    const t=i/5,c=cos(t*Math.PI/2),s=sin(t*Math.PI/2)
    let rx=p.rx*c+q.rx*s,rz=p.rz*c+q.rz*s
    const k=1/hypot(rx,rz)
    rx*=k;rz*=k
    const next=i===5?{...q}:{
     x:p.x+.571*(p.rx-rx),z:p.z+.571*(p.rz-rz),rx,rz,limit:.44,h:p.h+(q.h-p.h)*t
    }
    m+=hypot(next.x-prev.x,next.z-prev.z)
    next.m=m
    emit(prev,next,side,true)
    prev=next
   }
  }
 }
 function emit(p,q,side,grass){
  const dx=q.x-p.x,dz=q.z-p.z,l=hypot(dx,dz)
  if(l<.012)return
  const tx=dx/l,tz=dz/l,nx=-tz*side,nz=tx*side
  const a=p.rx*tx+p.rz*tz,b=q.rx*tx+q.rz*tz
  // A compressed verge on a tight inside corner may be only the stone
  // itself. Test the actual section, just as we do for its support plane.
  const reach=max(p.limit,q.limit)
  if(l+reach*(b-a)<.007)return
  // A rounded end uses radial sections. Project each into this segment's
  // own normal before measuring the shear, so both sides agree at the seam.
  const datum={x:p.x,z:p.z,tx,tz,nx,nz,a:a/(p.rx*nx+p.rz*nz),b:b/(q.rx*nx+q.rz*nz),
   l,h0:p.h,h1:q.h,w0:p.limit,w1:q.limit}
  const canal=p.canal&&q.canal
  // Keep the dry shelf at 1.06 m and shorten the final slope.
  if(canal)datum.canal=true
  index(edgeIndex,p.x,p.z,q.x,q.z,1.83,datum)
  for(let i=0;i<7;i++){
   const [u,y]=cuts[i],[v,h]=cuts[i+1],rim=i>=5&&grass&&max(p.limit,q.limit)>.19
   const w=canal&&i>=5?(i===5?.88:.5*(p.limit+q.limit)-1.06):(v-u)*(i<5?1:(p.limit+q.limit-.36)/3.08),dy=(h-y)*.5*(p.h+q.h),len=hypot(w,dy)||1
   const m0=-nx*dy/len,m1=w/len,m2=-nz*dy/len
   const [r,g,b]=palette[i],base=f.p.length/3
   function end(k,s,t){
    const span=canal?(s>1.06?k.limit:s):s<=.18?s:.18+(s-.18)*(k.limit-.18)/1.54
    // Lower each return to the wearing course, carrying its rim to the
    // surface instead of taking the channel under the 3 mm asphalt skin.
    const y0=jwChannelLift(k.h,s)
    f.p.push(k.x+k.rx*span,k.h*t+y0,k.z+k.rz*span)
    f.n.push(m0,m1,m2)
    if((canal||p.turf||q.turf)&&rim){
     // The ground map contains water or road beyond some short verges.
     f.c.push(.52,.69,.34,91)
     f.code.push(0,6)
     f.uv.push(k.x+k.rx*span,k.z+k.rz*span)
     return
    }
    f.c.push(r,g,b,rim?90:89)
    f.code.push(0,i)
    // Sample the existing turf behind the light plan outline. Use the same
    // patch of grass at the outer edge as on the neighbouring level ground.
    if(rim){
     let d=1.56+s*.095
     f.uv.push((k.x+k.rx*d-current.cx)/current.texSize+.5,.5-(k.z+k.rz*d-current.cz)/current.texSize)
    }else f.uv.push(k.m/1.016,s)
   }
   end(p,u,y);end(p,v,h);end(q,v,h);end(q,u,y)
   // A taper can end with a single point on a riser. Only emit its
   // non-collapsed half, even at the zero-height end of a crossing.
   if(w||p.h)side===1?f.i.push(base,base+1,base+2):f.i.push(base+2,base+1,base)
   if(w||q.h)side===1?f.i.push(base,base+2,base+3):f.i.push(base+3,base+2,base)
  }
 }
 // Cut to the arch returns at the station on the survey centre line.
 // The two radii at Cross II terminate on the kerb face itself.
 // The two edges of the Chemistry belt share section 11.36 with
 // the swept return at the entrance. Do not carry a second curb below it.
 function chemistry(row,side){
  const station=p=>jwLocal(p.x,p.z,1283,385.45,12.15)[0]
  const pieces=[]
  for(const sign of [-1,1]){
   const bound=11.36*sign
   const j=row.findIndex(p=>station(p)>bound),p=row[j-1],q=row[j]
   const t=(bound-station(p))/(station(q)-station(p)),end={h:1,grass:true,bend:true}
   for(const k of ['m','x','z','rx','rz'])end[k]=p[k]+t*(q[k]-p[k])
   const strip=row.filter(r=>(r.m-end.m)*sign>.02)
   for(const r of strip)if(abs(r.m-end.m)<1.64)r.h=1
   if(sign<0)strip.push(end)
   else strip.unshift(end)
   pieces.push(strip)
  }
  return pieces
 }
 function roundChemistry(strip,side){
  if(side!==-1)return
  // The shoulder beneath the brick paving must remain within its depth.
  for(const p of strip){
   const u=jwLocal(p.x,p.z,1283,385.45,12.15)[0]
   if(abs(u)<29.31){p.limit=.183;if(abs(u)<13.4)p.h=1}
  }
  if(strip[0].x>1230)return
  const first=strip.findIndex(p=>p.x>1226.05&&p.bend)
  const corner=strip[first]
  strip.splice(0,first)
  // Pad 185 follows the radius from the station by the west zebra.
  const pts=[[1222.785,379.39],...jwSurvey.pads[185][1].slice(2,-1).reverse(),[corner.x,corner.z]]
  let m=corner.m
  for(let i=pts.length-2;i>=0;i--){
   const [x,z]=pts[i],[v,w]=pts[i+1],[a,b]=pts[max(i-1,0)]
   const l=hypot(v-x,w-z),r=i?hypot(x-a,z-b):1
   const nx=(w-z)/l,nz=(x-v)/l,bx=i?(z-b)/r:nx,bz=i?(a-x)/r:nz
   const scale=1/(1+nx*bx+nz*bz)
   m-=l
   strip.unshift({x,z,m,rx:(nx+bx)*scale,rz:(nz+bz)*scale,h:i?1:0,limit:.183,grass:false,bend:true})
  }
  for(const p of strip)if(p.x>=corner.x&&p.x<1230.26){p.h=1;p.limit=.183}
 }
 function trim(row,id,side,w){
  if(id===6)return chemistry(row,side)
  const arch=id===10||id===11,physics=(id===73||id===2)&&side===1
  const front=id===72&&side===-1
  if(!arch&&!physics&&!front&&!(id===1&&side===-1))return [row]
  const [start,end]=front?[-17.972,19.16]:physics?(id===73?[19.42,32.448]:[-32.448,-19.42]):id===10?[-48,30.84]:arch?[-12,12]:[-13.3,13.3]
  const station=p=>front?jwLocal(p.x,p.z,1038.295,485.641,-25.8)[0]:physics?(id===73?-1:1)*jwLocal(p.x,p.z,1038.295,485.641,id===73?-35.821:-15.779)[1]:arch?jwLocal(p.x-p.rx*w/2,p.z-p.rz*w/2,793.194,662.402,21.099)[id===10?1:0]:jwLocal(p.x,p.z,1142.45,358.41,-7)[0]
  const groups=[]
  for(let s of [-1,1]){
   const limit=s<0?start:end
   let j=row.findIndex(p=>station(p)>=limit)
   const p=row[j-1],q=row[j],f=(limit-station(p))/(station(q)-station(p))
   const point={h:1,bend:true,grass:s<0?p.grass:q.grass}
   for(const k of ['x','z','rx','rz','m'])point[k]=p[k]+(q[k]-p[k])*f
   const group=row.filter(r=>(r.m-point.m)*s>.012)
   for(const r of group)if(abs(r.m-point.m)<1.5)r.h=1
   if(s<0)group.push(point)
   else group.unshift(point)
   groups.push(group)
  }
  return groups
 }
 // Three hairpins have a surveyed radius smaller than the combined
 // half-road and verge. Fit a tangent arc on the inside only, otherwise
 // the back edge folds over itself even when the kerb face looks straight.
 function bend(ps,a,b,r){
  const angle=i=>Math.atan2(ps[i+1][1]-ps[i][1],ps[i+1][0]-ps[i][0])
  const [x,z]=ps[a],[u,v]=ps[b],t=angle(a),delta=angle(b)-t
  const d=((u-x)*sin(t+delta)-(v-z)*cos(t+delta))/sin(delta)-r*Math.tan(delta/2)
  const cx=x+d*cos(t)-r*sin(t),cz=z+d*sin(t)+r*cos(t)
  const arc=Array.from({length:7},(_,i)=>[cx+r*sin(t+delta*i/6),cz-r*cos(t+delta*i/6)])
  return [...ps.slice(0,a+1),...arc,...ps.slice(b+1)]
 }
 // At the dormitories the river leaves 2.06 m at the narrowest point.
 // Reserve the bank first. The two legs of the Y share a shrinking grass
 // island. The greenhouse drive passes between the wall and a paved apron.
 function northVerge(row,id,side){
  for(const p of row){
   const m=p.m
   let width=1.72,inset=0
   if(id===49){
    if(side<0){
     if(m<99)width=.5
     if(m>153)width=.183
     if(m>156.2)p.h=0
    }else{
     if(m<3.88)p.h=0
     if(m>128)width=.24+.21*max(0,135.91-m)
    }
   }else if(id===50){
    if(side<0){
     if(m<6.8)width=.183
    }else{
     if(m<27)width=.24+.21*max(0,m-19.85)
     if(m>75)width=.183
     if(m>76.7)p.h=0
    }
   }else if(id===107){
    // The short stone behind the laboratory protects the grass lip.
    // Drop the gutter before each of the two arch landings.
    width=.183
    if(side<0)inset=.119*max(0,min(1,(15-m)/3))
    if(side<0?m>34&&(m<42.49||m>108.89):m>29&&m<53||m>100)p.h=0
    if(side<0&&m>40&&m<111)inset=-.009
   }else if(id===108){
    if(side<0){
     if(m<6.7)width=.183
     // Open the entrance ramp and both ends of the greenhouse lane.
     if(m<5.62||m>=51||m>10.87&&m<16.43)p.h=0
     if(m>43)width=.42
    }else if(m>51.4&&m<64.33||m>70.71){
     p.h=0
    }else if(m<27){
     width=.183
     inset=.163*max(0,min(1,(26.7-m)/2.3))
    }
   }
   // Let the narrow strip nest against the gutter of the parallel road.
   if(inset){p.x-=inset*p.rx;p.z-=inset*p.rz}
   if(p.h)p.h=p.limit<.4?.49:.816
   p.limit=min(width,p.limit)
  }
  // Discard obsolete cut marks on the newly narrowed straight runs.
  for(let i=1;i<row.length-1;i++){
   const a=row[i-1],p=row[i],b=row[i+1],t=(p.m-a.m)/(b.m-a.m)
   const deviates=k=>abs(p[k]-a[k]-t*(b[k]-a[k]))>.0002
   p.bend=deviates('x')||deviates('z')||deviates('rx')||deviates('rz')||deviates('limit')
  }
 }
 // A blind drive has one continuous channel around its closed end. Start
 // the asphalt at the last bend so survey clipping leaves no straight seam.
 function terminal(row,side,r,extend=false){
  const end=row[row.length-1]
  let j=row.length-2
  while(j>0&&!row[j].bend)j--
  for(let i=j;i<row.length;i++){
   row[i].h=1
   row[i].grass=true
  }
  const start=[row[j].x,row[j].z]
  if(side>0){current.driveEnd.push(start);return}
  const points=extend?null:current.driveEnd=[start,[end.x,end.z]]
  const x=end.x-r*end.rx,z=end.z-r*end.rz,n=extend?12:ceil(Math.PI*r/1.016)
  let p={...end,limit:1.72}
  for(let i=1;i<=n;i++){
   const a=i*Math.PI/n,c=cos(a),s=sin(a)
   const rx=end.rx*c-end.rz*s,rz=end.rz*c+end.rx*s
   const q={x:x+r*rx,z:z+r*rz,rx,rz,h:1,limit:1.72,m:end.m+a*r}
   if(extend)row.push({...q,bend:true,grass:true})
   else{
    emit(p,q,side,true)
    points.push([q.x,q.z])
   }
   p=q
  }
 }
 // A T-junction's rounded exclusion can reach the far verge across
 // the carriageway. Keep the opposite lawns intact but leave walks open.
 const farVerge={
  2:[-1,235.2,237.9],7:[-1,25.1,30.4],13:[-1,139.8,141.6],14:[1,67,69.83],
  64:[1,88.17,94.63],81:[-1,11.1,13.8],126:[-1,136.88,140.92],167:[-1,29.62,31.46],
  180:[1,30.5,32.75,57.8,59.45],182:[-1,51.7,54.55],
  183:[-1,25.58,27.85],184:[-1,6.9,11.46]
 }
 function lay(id,w,ps,side){
  if((id===63||id===67)&&side>0||(id===65||id===188)&&side<0)return
  if(id===155)ps=[...ps.slice(0,-1),...jwSouthAccess[1].slice(1)]
  // The two source centre lines split at the library. The north kerb
  // follows the older alignment and the south one follows survey 120.
  if(id===120&&side===-1){
   ps=[...ps.slice(0,5),...jwSurvey.old[11][2].slice(8,12)]
   w=6.5
  }
  if(id===162&&side===-1)ps=bend(ps,3,10,-4.12)
  if(side===1){
   if(id===48)ps=bend(ps,0,5,4.57)
   if(id===186)ps=bend(ps,6,12,5.28)
   if(id===189)ps=bend(ps,0,5,5.24)
  }
  // The survey seam on the closed drive is a joint, not a crossing.
  const closed=id===160
  const row=[],dirs=[]
  for(let j=1;j<ps.length;j++){
   const [x,z]=ps[j-1],[u,v]=ps[j],l=hypot(u-x,v-z)
   if(l<.001)continue
   dirs.push({x,z,u,v,nx:(z-v)*side/l,nz:(u-x)*side/l})
  }
  // Shared mitres keep the gutter and the bevel closed across survey joints.
  function corner(j){
   const p=dirs[j-1]??dirs[closed?dirs.length-1:0],q=dirs[j]??dirs[closed?0:dirs.length-1]
   let d=max(.56,1+p.nx*q.nx+p.nz*q.nz)
   const rx=(p.nx+q.nx)/d,rz=(p.nz+q.nz)/d
   return {x:(j?p.u:q.x)+rx*w*.5,z:(j?p.v:q.z)+rz*w*.5,rx,rz}
  }
  let m=0
  for(let j=0;j<dirs.length;j++){
   const a=corner(j),b=corner(j+1),{nx,nz}=dirs[j]
   const l=hypot(b.x-a.x,b.z-a.z),n=ceil(l/.483)
   if(l<.01)continue
   if(id===120&&j>6)break
   for(let k=0;k<=n;k++){
    const end=id===120&&j===6&&k===n
    if(k===n&&j!==dirs.length-1&&!end)continue
    const t=k/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
    const rx=a.rx+(b.rx-a.rx)*t,rz=a.rz+(b.rz-a.rz)*t
    const ok=(closed||k+1+j>1&&(j!==dirs.length-1||k!==n))&&allowed(id,x,z,nx,nz)
    row.push({x,z,rx,rz,m:m+l*t,h:ok?1:0,grass:(id===61&&nz<0&&x<1068.2)||((id>=192&&id<=194||id===182&&x<294.5)&&nz>0)||jwGrass(x+nx*1.59,z+nz*1.59)||jwGrass(x+nx*2.062,z+nz*2.062),bend:k===0||end})
   }
   m+=l
  }
  if(id===155)terminal(row,side,w*.5)
  // The outside of the fork turns back around an existing asphalt cap.
  // Extend the last station so the normal kerb cut can trim the inner tip.
  if(id===163&&side<0)terminal(row,side,w*.5,true)
  if(id===120){
   for(let q of row)if(row[row.length-1].m-q.m<1.62)q.h=1
   ;(current.libraryEdges??=[]).push(row.filter(q=>q.bend).map(q=>[q.x,q.z]))
  }
  for(const section of trim(row,id,side,w)){
   // The separate outer walk runs behind the grass verge all the way
   // around the loop. Ignore the obsolete rectangle in the planting mask.
   if(id===189&&side<0)for(const p of section)p.grass=true
   if(id===187&&side<0)for(const p of section)if(p.m>30)p.grass=true
   if(id===186&&side<0)for(const p of section)if(p.m>42)p.grass=true
   if(id===182&&side>0)for(const p of section)if(p.m>70)p.grass=true
   if(id===184&&side<0)for(const p of section)if(p.m<18.8)p.grass=true
   shoulder(section,id)
   // The cut follows the narrow walk on this side, not the width
   // of the opposite carriageway. Let the gutter dip to the first tile.
   if(side<0&&(id===13||id===163)){
    const west=id===13,start=west?169.16:89.75,end=west?170.59:91.2
    for(const p of section){
     const d=max(start-p.m,p.m-end)
     if(d>4.5)continue
     p.h=d>.01?1:0
     if(d>2.46)continue
     p.limit=min(p.limit,.183+.825*max(0,d))
     p.bend=true
     if(abs(d)<.01){
      const first=p.m<end-.4
      p.x=west?(first?727.218:727.912):(first?954.889:955.437)
      p.z=west?(first?609.46:608.036):(first?917.365:918.924)
     }else if(west&&d>0&&d<.6)p.x-=p.m<start?.139:.093
    }
   }
   // The Physics forecourt has a low stone band along its red bricks.
   // Join its end sections exactly, including the normal of the gutter.
   if(id===72&&side===-1){
    const end=section[0].m?section[0]:section[section.length-1]
    end.rx=-.435231;end.rz=-.900319;end.h=.068/.138
   }
   const keep=farVerge[id]
   if(keep&&side===keep[0])for(let i=1;i<keep.length;i+=2)
    for(const p of section)if(p.m>keep[i]&&p.m<keep[i+1])p.h=1
   if(id===186&&side>0)for(const p of section)if(p.m>31.2&&p.m<33.35){
    p.h=1
    p.bend=true
   }
   if(id===182&&side>0)for(const p of section)if(p.m>101&&p.m<106.25)p.h=1
   // Two entries to the forecourt flank a short planted triangle.
   // Drop the edge at each walk, never across its mouth.
   if(id===195&&side>0)for(const p of section)p.h=0
   if(id===182&&side<0)for(const p of section)if(p.m>99.12&&p.m<104.31){
    p.bend=true
    p.h=p.m>104?0:.67
    if(p.m>104){p.x=281.594;p.z=862.949}
    else if(p.m>103.38)p.z+=.126
    if(p.m>101.6)p.limit=min(p.limit,.183+max(0,104.16-p.m)*.32)
   }
   // Taper outside the park bend to meet the west walk without
   // carrying the verge across its paved entrance.
   if(id===208&&side>0)for(const p of section)if(p.m>144.1){
    const d=m-p.m
    p.h=d<.01?0:1
    p.limit=min(p.limit,.183+d*.64)
    p.bend=true
    const a=max(0,1-d/1.8)**2
    p.x-=.269*a;p.z+=.337*a
   }
   if(id===149&&side<0)for(const p of section)if(p.m>2.72&&p.m<4.48){
    p.bend=true
    p.limit=min(p.limit,.183+max(0,4.28-p.m)*.78)
    p.h=p.m<4?.816:0
    if(!p.h){p.x=479.96;p.z=1113.52}
   }
   pockets(section,id,side)
   if(id===161)for(const p of section){
    if(side<0&&p.m>20.19&&p.m<27.41){
     p.limit=.273
     p.bend=p.grass=true
    }
    if(side>0&&p.m>27.44&&p.m<64.25){
     p.grass=false
     p.limit=.183
     p.bend=true
     p.h=min(.553,p.h)
    }
   }
   // At Cross I leave a planted strip between the stone and the
   // brick cycle stands. Widen it back out at each end of the strip.
   if(id===2&&side===-1||id===3&&side===1)for(const p of section){
    const d=id===3?max(204.1-p.m,p.m-229.84):max(196.97-p.m,p.m-244.16)
    // The transverse landings and the existing west walk share a flush mouth.
    if(id===2&&p.m>221.26&&p.m<225.86||id===3&&p.m>207.24&&p.m<208.96)p.h=0
    if(d>2.3)continue
    p.limit=min(p.limit,.318+.632*max(0,d))
    p.grass=p.bend=true
   }
   // The planted verge skirts a very narrow strip along the
   // canal. Its dry shelf stays at full width right up to the water.
   if(id===73&&side<0)for(const p of section){
    p.canal=p.grass=true
    // The canal narrows from each end towards mid-bend.
    const reach=1.174+max(0,40-p.m,p.m-79)*.045
    if(abs(reach-1.72)<.03||abs(p.m-40)<.5||abs(p.m-79)<.5)p.bend=true
    p.limit=min(p.limit,reach)
   }
   if(id===6)roundChemistry(section,side)
   if(id===3&&side===-1)for(const p of section)if(p.z>379.2&&p.z<383.75)p.h=0
   // Lower both sides of the approaches to the stone aprons. Use the actual
   // cut of the back slope so walks and driveways share the same transition.
   if(watersideLane(id))for(const p of section)if(p.h)p.h=p.limit<.4?.16:.74
   if(id===6&&side>0)for(const p of section)if(p.m>128)p.h=0
   if(serviceDrive(id))for(const p of section){
    const m=p.m
    // At the two walk crossings the first tile already has a short ramp.
    if(m<1.57||id===34&&side<0&&(m>3.07&&m<31.32||m>42&&m<43||m>62.89&&m<66)
      ||id===34&&side>0&&m>9.82&&m<13.36
      ||id===35&&side>0&&(m>2.27&&m<12.28||m>31.19&&m<32))p.h=0
    else if(p.h)p.h=.81
   }
   // Narrow asphalt meets the flat edge of the brick walk on one side.
   // On the garden side keep a shallow kerb, clear of the tree collars.
   if(id===63||id===65||id===67)for(const p of section){
    const m=p.m
    const rim=id===63?m>5.89&&m<69.49:id===65?m>0&&m<24.29:m>0&&m<8.21
    p.h=rim?.55:0
    p.grass=true
    p.limit=min(p.limit,id===65?.59+.47*min(abs(m-9.1),abs(m-17.38)):1.3,id===63?1.4:1.07)
    if(id===65&&p.limit<1.07)p.bend=true
   }
   if(id===188)for(const p of section){
    const m=p.m
    // The dormitory side is flush with the porch; the four walkways
    // through the strip of trees on the opposite side remain open.
    p.h=m>3.02&&m<4.52||m>8.07&&m<10.56||m>13.29&&m<27.49||
     m>30.08&&m<39.88||m>42.65&&m<48.44?.745:0
    p.grass=true
    p.limit=min(p.limit,.86)
   }
   // End the backs where the narrow hard shoulder and its west grass
   // island take over. Keep the original street faces and lowered entries.
   if(id===8&&side>0)for(const p of section){
    if(p.x>1174.4&&p.x<1209.64){p.limit=.183;p.grass=false;if(p.x<1175)p.bend=true}
    if(p.x>1104.2&&p.x<1109.6){p.limit=.183;p.grass=true}
   }
   if(id===2&&side<0)for(const p of section)if(p.z>487.39&&p.z<490.67)p.limit=.183
   if(id===3&&side>0)for(const p of section)if(p.z>475.21&&p.z<477.29)p.limit=.183
   // Survey 211 overlaps the first 15 m of 144 at the crossroads.
   // Follow the wider asphalt to the crossing and leave the diagonal clear.
   if(id===144)for(const p of section)if(p.m<16.7){
    const m=p.m
    p.h=m>(side>0?5.17:3.31)&&m<15.83?1:0
    p.grass=true
    const extra=max(0,min(1,15.43-m))*(.146+side*(.00482*m-.006))
    p.x+=p.rx*extra;p.z+=p.rz*extra
    if(m>14.3)p.bend=true
    if(side>0&&m<7.36){p.limit=min(p.limit,max(.183,.51*(m-4.54)));p.bend=true}
   }
   if(northDrive(id))northVerge(section,id,side)
   if(id===80&&side<0)jwMathLip(section)
   join(section,id,side,m)
   for(const strip of turn(section,id,side))build(strip,side)
  }
 }
 function build(row,side){
  // The lawn mask samples at half-metre resolution and includes earlier
  // tracings under a few verges. A single stray pixel is not a pavement.
  const hard=[]
  let count=0
  for(const p of row)hard.push(count+=!p.grass)
  for(let j=0;j<row.length;j++){
   const left=max(0,j-6),right=min(row.length-1,j+6)
   const share=(hard[right]-(hard[left-1]||0))/(right-left+1)
   row[j].grass=share<.67
  }
  for(let i=0,j=0;i<row.length;i=j){
   j=i+1
   while(j<row.length&&row[j].grass===row[i].grass)j++
   if(!row[i].grass){
    let run=0
    for(let k=i+1;k<j;k++)if(row[k-1].h&&row[k].h){
     // Measure the exposed shoulder only. Otherwise the buried edge below
     // a broad walk can leave short triangular slivers of paving at a cut.
     const width=min(row[k-1].limit,row[k].limit)
     run+=min(1,(width-.18)/1.027)*(row[k].m-row[k-1].m)
    }
    if(run<3.6)for(let k=i;k<j;k++)row[k].grass=true
   }
  }
  // Drop toward the two ends of a crossing independently on each verge.
  // Collapse the level samples to a single run between bends and cuts.
  for(let j=1;j<row.length;j++)row[j].h=min(row[j].h,row[j-1].h+(row[j].m-row[j-1].m)/1.47)
  for(let j=row.length-2;j>=0;j--)row[j].h=min(row[j].h,row[j+1].h+(row[j+1].m-row[j].m)/1.47)
  let prev=row[0]
  for(let j=1;j<row.length;j++){
   const p=row[j],q=row[j+1]
   if(q&&!p.bend&&p.grass===prev.grass&&abs((q.h-p.h)*(p.m-prev.m)-(p.h-prev.h)*(q.m-p.m))<1e-5)continue
   if(p.h>0||prev.h>0)emit(prev,p,side,prev.grass)
   prev=p
  }
 }
 for(let i=0;i<lanes.length;i++){
  const [t,w,p]=lanes[i]
  if(t!==1||w<4.56&&!serviceDrive(i)&&!smallLane(i)&&!watersideLane(i)&&!northDrive(i)||i>=231&&i<=236)continue
  if(lanes[i][3]||i===64)centre(i,p)
  if(i===179)continue
  for(let s of [-1,1])lay(i,w,p,s)
 }
 fillets()
 current.driveDivider=[...divider.inner.reverse(),...nose,...divider.outer].map(p=>{
  const x=p.x+.18*p.rx,z=p.z+.18*p.rz
  return [x,z,.097,...jwLocal(x,z,850,436,-43.56)]
 })
 current.dividerBed=[...divider.bank.reverse(),...divider.verge].map(p=>[p.x+.18*p.rx,p.z+.18*p.rz,.108*p.h])
 current.courtOpenings=null
 current.kerbIndex=edgeIndex
}

// Feather the channel into the 3 mm road and keep its back edge below
// grade. A shallow return retains a fine bevel across a sloping footpath.
function jwChannelLift(h,s){
 return (1-h)*(.003+.007*h)*(s<=.18?1:(1.72-s)/1.54)
}

// Invert the sheared section on a bend so that shoes rest on the visible
// masonry. This shares the same stations and slopes as the rendered strip.
function jwKerbLevel(x,z){
 const list=current.kerbIndex?.get(Math.floor(x/10)+4096*Math.floor(z/10))
 if(!list)return 0
 let y=0
 for(let e of list){
  const a=x-e.x,b=z-e.z,d=a*e.nx+b*e.nz
  if(d<-.275||d>1.72)continue
  const t=(a*e.tx+b*e.tz-e.a*d)/(e.l+(e.b-e.a)*d)
  if(t< -1e-8||t>1.00000001)continue
  const limit=e.w0+(e.w1-e.w0)*t
  if(d>limit)continue
  const s=e.canal?(d<=1.06?d:1.06+(d-1.06)*.66/(limit-1.06)):d<=.18?d:.18+(d-.18)*1.54/(limit-.18)
  const h=s<0?.011+.002*s/.275:s<.016?.122+s:s<.18?.138:
    s<1.06?.112-(s-.18)*.024/.88:.088-(s-1.06)*.09/.66
  const grade=e.h0+t*(e.h1-e.h0)
  y=Math.max(y,h*grade+jwChannelLift(grade,s))
 }
 return y
}
