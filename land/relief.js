const jwSouthDiningVerge=[[-11.612,14.595],[-11.092,12.654],[-8.541,7.858],[-6.123,3.12],[-5.751,1.473],[-5.386,-2.225],[-1.464,-3.755]]
// Cut the two parking aprons to the swept edge of each bend.
// A sloping end panel meets the zebra crossing by the south dining hall.
function jwStreetReturns(site){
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
 jwQuayPaving(site)
 jwLibraryApron(site)
 jwSpanAprons(site)
 jwRingVerge(site)
 current.gardenCover=site.cover
 return function finishRelief(){
  // Close the paved nose at the fork of the north drives.
  fill([[970.795,251.445],[973.42,253.183],[973.16,253.581],[970.701,252.356],[970.914,251.935]],.005,0x89898b,91,1)
  if(current.libraryEdges){
   const [north,south]=current.libraryEdges
   fill([...north,[922.7267,582.6406],...south.reverse()],.006,0x89898b,91,1)
   current.libraryEdges=null
  }
  meadow=jwMeadows(site.cover)
  if(plantPhysics)plantPhysics()
  if(plantBiology)plantBiology()
  plantAprons()
  jwLawReturns(site)
  jwWestParking(site)
  jwGroundFlora(site)
  jwQuayLawns(site)
  jwShoreGrades(site)
  current.gardenCover=null
  current.reliefLevel=level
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
   ends.push(30.241,32.301,34.36)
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
   site.quad(mark(0,37.84,low),mark(aa,37.84,low),mark(bb,41.46,low),mark(0,41.46,low),0xbe9881,91)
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
 for(let j=0;j<2;j++){
  const loop=current.jwBanks[j],depth=j?jwLotusY:jwLakeY
  const active=(x,z)=>j||x>555&&x<908&&z>936&&z<1078||x>1001&&x<1210&&z>547&&z<748
  const live=(x,z)=>active(x,z)&&!jwBridge(x,z,-1.4)
  const ring=[]
  for(let i=0;i<loop.length;i++){
   const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length],l=hypot(u-x,v-z)
   if(l<.018)continue
   const n=active(x,z)||active(u,v)?Math.ceil(l/3.46):1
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
   const pivot=end||deck||quay||jwBridge(x,z,-3.11)
   const open=t=>site.cover(x-t*nx,z-t*nz)>=0
   const soft=!pivot&&open(.32)&&open(.93)&&jwGrass(x-1.38*nx,z-1.38*nz)
   const scale=j?.71:1
   const crest=.096+.022*sin(x*.697-z*.523)+.013*sin(station*.42)
   const width=soft?scale*(1.132+.161*sin(station*.137)+.093*sin(x*.835)):end?.059:.167
   const rise=soft?crest:end?.007:.032
   const ledge=soft?max(depth+.213,depth*(.758+.082*sin(station*.219)+.058*sin(z*.7-x*.62))):depth*.667
   const land=soft&&open(1.42)?1.376:soft?.927:end?.025:.069
   const pt=(k,y)=>[x+k*nx,z+k*nz,y,station,y]
   return {soft,row:[
    pt(-land,-.023),pt(-land*.47,rise),pt(.012,rise*.726),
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
    const reed=j||x>630&&x<789&&z>952&&z<1028||x>1030&&x<1187&&z>565&&z<621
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
