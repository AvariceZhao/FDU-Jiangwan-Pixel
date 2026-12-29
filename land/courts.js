// Physics. The wings diverge by 20.042 degrees. Work outwards from the
// central bay in each wing's own metre grid, including the brick joint UVs.
function jwEarthBeds(site){
 const {cos,sin,hypot,abs,min,max}=Math,deg=Math.PI/180
 const brown=0xaf6b57,strip=0xe1d6bc,sandstone=0xc6bca9,rim=0xbcb3a0,slate=0x847868
 const grass=0x7b9f53,paving=.067,lo=-36.252,hi=-14.698,mid=-25.934
 const saplings=[],tufts=[],ribs=[],grove=[]
 const z0=mid-6.514,z1=mid+6.514
 for(const s of [-1,1]){
  const east=s===1,angle=-25.8+s*10.021,c=cos(angle*deg),sn=sin(angle*deg)
  const left=east?21.968:18.812,right=east?41.082:37.568
  const mouth=right+1.881,walk=right+2.86
  const pt=(u,v,y,U=u,V=v)=>[1038.295+s*u*c-v*sn,485.641+s*u*sn+v*c,y,U,V]
  const quad=(a,b,d,e,col,m=2)=>site.quad(a,b,d,e,col,91,m)
  function sheet(x0,x1,a,b,y,col,m=0){
   quad(pt(x0,a,y),pt(x1,a,y),pt(x1,b,y),pt(x0,b,y),col,m)
  }
  // The pale perimeter pavement turns into the building's reveal. The
  // splayed inside edge is tucked just under the skirting of the oriel wing.
  const wall=v=>17.70/cos(10.021*deg)+v*Math.tan(10.021*deg)
  function inner(a,b,x){
   quad(pt(wall(a),a,paving),pt(x,a,paving),pt(x,b,paving),pt(wall(b),b,paving),sandstone,0)
  }
  const rear=44.026,front=max(41.523,walk)
  for(let [a,b,x] of [[-39.943,lo,rear],[lo,hi,left],[hi,-11.52,front]])inner(a,b,x)
  // The last bay of either wing retreats a further 1.54 m. Follow the
  // actual plinth there to avoid a sliver of turf between stone and wall.
  inner(-40.86,-39.943,35.68)
  sheet(30.92,35.68,-42.4,-40.86,paving,sandstone)
  sheet(32.82,36.11,-11.52,-9.77,paving,sandstone)
  sheet(right,mouth,z0,z1,paving,sandstone)
  for(let [a,b,x,u] of [[lo,z0,rear,walk],[z1,hi,walk,front]])
   quad(pt(right,a,paving),pt(x,a,paving),pt(u,b,paving),pt(right,b,paving),sandstone,0)
  // Cut the walk back to grade at its exposed edges, including the short
  // returns beside the brick tongue. Keep the skirt inside the pavement.
  function skirt(x,z,u,v,k,y=paving){
   const l=hypot(u-x,v-z),a=k*(v-z)*.014/l,b=k*(x-u)*.014/l
   quad(pt(x,z,y,0,.14),pt(u,v,y,l,.14),pt(u+a,v+b,-.003,l,0),pt(x+a,z+b,-.003,0,0),slate)
  }
  skirt(35.68,-39.943,rear,-39.943,1)
  skirt(35.68,-42.4,35.68,-39.943,1)
  skirt(36.11,-11.52,36.11,-9.77,1)
  skirt(wall(-40.86),-40.86,wall(-11.52),-11.52,-1)
  for(let [a,b,x,u] of [[-39.943,lo,rear,rear],[lo,z0,rear,walk],[z1,hi,walk,front],[hi,-11.52,front,front]])skirt(x,a,u,b,1)
  // Paths 74 and 75: carry the flagstone course around the actual survey
  // bends. Cut the last course on the paving line, not normal to the path.
  const [,width,trace]=jwSurvey.paths[east?75:74]
  const way=[]
  for(const [x,z] of trace){
   const [u,v]=jwLocal(x,z,1038.295,485.641,angle)
   if(v< -11.52){
    const [a,b]=way[way.length-1]
    way.push([a+(u*s-a)*(-11.52-b)/(v-b),-11.52])
    break
   }
   way.push([u*s,v])
  }
  const normal=(i)=>{
   const [x,z]=way[i],[u,v]=way[i+1],l=hypot(u-x,v-z)
   return [(z-v)/l,(u-x)/l,l]
  }
  const half=width/2
  let prev=null,dist=0
  for(let i=0;i<way.length;i++){
   const [x,z]=way[i],end=i===way.length-1
   const [a,b,d]=normal(max(0,i-1)),[u,v]=normal(min(i,way.length-2))
   const den=1+a*u+b*v,nx=end?1/a:(a+u)/den,nz=end?0:(b+v)/den
   if(i)dist+=d
   const y=.049+.018*min(1,max(0,(dist-12)/20))
   const station=(t,h)=>pt(x+nx*t,z+nz*t,h,dist,t+.29)
   const row=[station(-half-.016,-.002),station(-half,y-.012),station(-half+.012,y),
              station(half-.012,y),station(half,y-.012),station(half+.016,-.002)]
   if(prev)for(let j=1;j<row.length;j++){
    const top=j===3
    quad(prev[j-1],prev[j],row[j],row[j-1],top?sandstone:j===1||j===5?slate:rim,top?0:2)
   }
   if(end){
    skirt(36.11,z,x-nx*(half-.012),z,-1)
    skirt(x+nx*(half-.012),z,front,z,-1)
   }
   prev=row
  }
  // Interpolate the two mitred stations also used by the road kerbs on
  // side +1 of roads 73 and 2. Positive d goes from street towards court.
  const edge=(z,d)=>{
   const t=(z-z0)/(z1-z0)
   return east?[55.500602+.124041*t-(.999893+.000013*t)*d,z+(.016024-.001343*t)*d]
              :[46.507897-.003009*t-d,z+(.0012-.002189*t)*d]
  }
  function boundary(z,d,y){
   const [u,v]=edge(z,d)
   return pt(u,v,y,u-mid,v-mid)
  }
  // The entrance is flush with the gutter. The entire hard surface rises
  // across the apron, with a recessed mortar line and dressed edge bands.
  const bands=[z0,z0+.188,z0+.212,z0+.218,mid-.281,mid+.281,z1-.218,z1-.212,z1-.188,z1]
  const profile=[[-.275,.009,.009],[0,.011,.011],[.001,.014,.122],[.016,.024,.138],
                 [.18,.025,.138],[1.06,.054,.193],[1.72,paving,.238]]
  const wallH=.223
  function section(v,i,lip){
   if(i<profile.length){
    const [d,h,y]=profile[i]
    return boundary(v,d,lip===2?y:lip===1?max(h,y-.021):h)
   }
   const [r,b]=edge(v,1.72),throat=i===profile.length
   const x=throat?walk:mouth,z=throat?v+(b-v)*(walk-mouth)/(r-mouth):v
   return pt(x,z,throat&&lip?wallH-(lip===1?.021:0):paving,x-mid,z-mid)
  }
  const shape=[2,2,1,0,0,0,0,1,2,2]
  for(let j=0;j<bands.length-1;j++){
   const l=min(j,8-j),m=l===3?3:2,paint=[rim,0xe0d6bd,0x807668,brown,strip][l]
   let p,q
   for(let i=0;i<=profile.length+1;i++){
    const a=section(bands[j],i,shape[j]),b=section(bands[j+1],i,shape[j+1])
    if(i)quad(p,q,b,a,i===1?0x948f84:i===2?0xa29c8d:i===3?0xd7d2c6:i===4?0xc5bfb2:paint,i<=4?2:m)
    p=a;q=b
   }
  }
  // Two low retaining stones follow the inclined entry. Fold the planted
  // cheeks over the road shoulder and taper them into the surrounding turf.
  for(let k of [-1,1]){
   const z=mid+k*6.514,far=k===1?-11.52:-39.943
   const [r,b]=edge(z,1.72)
   const zem=(x)=>z+(b-z)*(x-mouth)/(r-mouth)
   const tip=pt(walk,zem(walk),wallH)
   quad(pt(mouth,z,paving),tip,pt(walk,zem(walk)+k*.005,paving),pt(mouth,z+k*.005,paving-.001),slate)
   const outside=k<0?rear:front,corner=k<0?lo:hi
   function ramp(t,d){
    const v=t<0?corner+t*(corner-z-k*.005):corner+t*(far-corner)
    const fac=min(1,(1-t)*1.26)
    const h=d===.18?.114:d===1.06?.089+.041*fac:-.002+.184*fac
    return boundary(v,d,h)
   }
   const ground=(x,t)=>{
    const q=(x-walk)/(r-walk)
    if(q>.99999)return ramp(t,1.72)
    const z2=zem(x)+k*.005
    const v=t<0?corner+t*(corner-z2):corner+t*(far-corner)
    const start=t<0?walk+(outside-walk)*(1+t):outside
    const w=edge(v,1.72)[0]-start
    const skin=min(1,q*w/.83,(1-t)*1.26)
    const hill=.183+.096*sin(Math.PI*q)*sin(Math.PI*(t+1)/2)+.028*sin(q*5+t*4)*sin(Math.PI*q)
    return pt(start+w*q,v,(hill+.002)*skin-.002+max(0,1-q*w/.83)*(1-t)*paving*.5)
   }
   const n=east?6:4
   for(let j=0;j<n;j++){
    const x=walk+(r-walk)*j/n,u=walk+(r-walk)*(j+1)/n
    const top=t=>pt(t,zem(t),wallH+(.238-wallH)*(t-walk)/(r-walk))
    quad(top(x),top(u),ground(u,-1),ground(x,-1),slate)
    for(let i=-3;i<3;i++)quad(ground(x,i/3),ground(u,i/3),ground(u,(i+1)/3),ground(x,(i+1)/3),grass,6)
   }
   let p=boundary(z,.18,.138),q=ramp(-1,.18),last=.18
   for(let [d,y] of [[1.06,.193],[1.72,.238]]){
    const u=boundary(z,d,y),v=ramp(-1,d)
    quad(p,q,v,u,slate)
    for(let i=-3;i<3;i++)quad(ramp(i/3,last),ramp(i/3,d),ramp((i+1)/3,d),ramp((i+1)/3,last),grass,6)
    p=u;q=v;last=d
   }
   for(let q of [.19,.51,.87])tufts.push(pt(walk+q*(r-walk),z+k*(.19+.23*q),0))
   if(east||k<0)saplings.push(ground(walk+(r-walk)*.61,-.46))
  }
  // Survey pads 292/299. Insert the curve into the lawn mesh so the thin
  // stone ribs end at the curving path instead of passing through it.
  const path=jwSurvey.paths[east?77:76][2].map(([x,z])=>{
   const [u,v]=jwLocal(x,z,1038.295,485.641,angle)
   return [u*s,v]
  })
  path[0][0]=left;path[path.length-1][0]=right
  let metres=0
  for(let i=0;i<path.length;i++){
   const p=path[i],a=path[max(0,i-1)],b=path[min(path.length-1,i+1)]
   if(i)metres+=hypot(p[0]-a[0],p[1]-a[1])
   p.push(.273*hypot(1,(b[1]-a[1])/(b[0]-a[0])),metres)
  }
  function lane(u){
   let i=1
   while(i+1<path.length&&u>path[i][0])i++
   const a=path[i-1],b=path[i],t=(u-a[0])/(b[0]-a[0])
   return [a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2]),a[3]+t*(b[3]-a[3])]
  }
  const rise=(u,v)=>{
   const du=min(right-u,u-left),dv=min(v-lo,hi-v)
   const [z,w]=lane(u),margin=max(0,abs(v-z)-w)
   const lip=min(1,du/1.12+margin/.7)
   const relief=min(1,du/1.44,dv/.93,margin/.82)
   return paving+.158*lip+relief*(.071+.041*cos(1.12*u+.7*v)+.028*sin(.31*u-1.43*v))
  }
  function clip(poly,k,sign){
   const out=[]
   function value([u,v]){
    const [z,w]=lane(u)
    return sign*(v-z-k*w)
   }
   let p=poly[poly.length-1],a=value(p)
   for(let q of poly){
    const b=value(q)
    if(a*b<0){
     const t=a/(a-b)
     out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])
    }
    if(b>=0)out.push(q)
    p=q;a=b
   }
   return out
  }
  function terrain(poly,pathway,inset){
   if(poly.length<3)return
   const c=pathway?0xbdb8a9:inset?0xd8cfba:grass
   const points=poly.map(([u,v])=>{
    const [z,w,t]=lane(u)
    return pathway?pt(u,v,rise(u,v),t,(v-z)*.273/w+.2):pt(u,v,rise(u,v),v,u)
   })
   for(let i=2;i<points.length;i++)site.tri(points[0],points[i-1],points[i],c,91,pathway||inset?2:6)
  }
  grove.push((x,z)=>{
   const [q,v]=jwLocal(x,z,1038.295,485.641,angle),u=s*q
   if(u<left||u>right||v<lo||v>hi)return 0
   const [axis,w]=lane(u)
   return min(u-left,right-u,v-lo,hi-v,abs(v-axis)-w)
  })
  const lines=Array.from({length:9},(_,i)=>left+.794+i*(right-left-1.717)/8)
  const columns=[...path.map(p=>p[0]),...lines.flatMap(x=>[x-.1085,x+.1085])].sort((a,b)=>a-b)
  // Leave a full metre clear for the trees. Keep the interruptions in
  // adjacent ribs staggered. The existing mature grove is planted later.
  const rows=[lo,-36.058,-33.976,-32.164,-29.71,-28.64,-26.10,-24.776,-22.81,-21.683,-19.20,-18.04,-14.895,hi]
  const pockets=[[1,3],[1,9],[1,11],[4,5],[4,9],[4,11],[7,3],[7,5],[7,9],[7,11]]
  for(let [i,j] of pockets){
   const u=lines[i],v=(rows[j-1]+rows[j])/2,[z,w]=lane(u)
   if(abs(z-v)>w+.86)saplings.push(pt(u,v,0))
  }
  for(let i=1;i<columns.length;i++){
   const u=columns[i-1],r=columns[i],x=(u+r)/2,line=lines.findIndex(t=>abs(x-t)<.1085)
   for(let j=1;j<rows.length;j++){
    const a=rows[j-1],b=rows[j],box=[[u,a],[r,a],[r,b],[u,b]]
    const inset=line>=0&&j>1&&j<rows.length-1&&j!==7&&!pockets.some(([l,t])=>l===line&&j===t)
    const emit=(stone)=>{
     terrain(clip(box,-1,-1),false,stone)
     terrain(clip(box,1,1),false,stone)
     const cap=clip(box,-1,1)
     if(cap.length)terrain(clip(cap,1,-1),true,false)
    }
    if(inset){
     const [px,pz]=pt(lines[line],(a+b)/2,0)
     ribs.push(near=>emit(!near.some(([tx,tz,,,rad,d])=>{
      const dx=tx-px,dz=tz-pz,cut=.36+.5*d
      return abs(dx*c+dz*sn)<cut+.109&&abs(dz*c-dx*sn)<cut+.5*(b-a)
     })))
    }else emit(false)
   }
  }
  // Dressed stone kerb, with a real upright, a narrow chamfer and an
  // inside lip. Lower both returns to the walking surface at each mouth.
  const cut=[[0,.158],[.018,.183],[.202,.183],[.225,.158],[.231,0]]
  const yarn=[0x807667,0xc5bead,0xd6cebd,0x958d7e]
  for(const k of [-1,1]){
   for(const end of [false,true]){
    const x=k<0?left:right,z=k<0?lo:hi,[axis,w]=lane(x)
    const stops=end?[...rows,axis-w,axis+w].sort((a,b)=>a-b):[left,right]
    function border(p,i){
     const [d,e]=cut[i],lift=end?min(1,max(0,(abs(p-axis)-w)/.7)):1
     const m=end?d*(p===lo?-1:p===hi?1:0):d*(p===left?-1:1)
     const y=paving+lift*e
     return end?pt(x+k*d,p+m,y,p,.07+d):pt(p+m,z+k*d,y,p,.07+d)
    }
    for(let i=1;i<cut.length;i++)for(let j=1;j<stops.length;j++){
     const p=stops[j-1],q=stops[j],throat=end&&abs((p+q)/2-axis)<w
     if(throat)continue
     // Fan the last three profiles into a single tip; a four-sided panel
     // would leave half its face exactly coplanar with the flagstones.
     if(end&&abs(abs(p-axis)-w)<1e-5)site.tri(border(p,0),border(q,i-1),border(q,i),yarn[i-1],91,2)
     else if(end&&abs(abs(q-axis)-w)<1e-5)site.tri(border(p,i-1),border(q,0),border(p,i),yarn[i-1],91,2)
     else quad(border(p,i-1),border(q,i-1),border(q,i),border(p,i),yarn[i-1])
    }
   }
  }
 }
 // In the east court the low service screen, its dark opening under the
 // eaves and two tiers of circular vents run parallel to the central bay.
 // The west court remains open. The planting pockets stop short of the bay.
 at(1038.295,485.641,25.8*deg,()=>{
  const grey=0x9b9f9b,lintel=0xc4c7c2,shadow=0x414c4e
  B(20.61,-14.582,paving,3.807,7.179,.113,0x787b77,6)
  B(20.61,-14.582,.18,3.716,7.1,2.189,grey,6)
  B(20.61,-14.582,2.369,3.602,6.99,.609,0x364045)
  B(20.61,-14.582,2.978,3.852,7.24,.144,lintel,6)
  for(let j=-2;j<=2;j++)B(22.403,-14.582+j*1.745,2.368,.112,.074,.642,grey)
  for(let j=-16;j<=16;j++)B(22.474,-14.582+j*.213,.18,.032,.027,2.184,0x868a86)
  B(22.507,-14.582,.18,.074,.901,2.11,0x3b4242)
  B(22.554,-14.869,1.136,.039,.093,.113,lintel)
  B(19.39,-30.022,paving,1.064,6.362,.083,0x777771)
  for(let j=0;j<5;j++)for(let i=0;i<2;i++){
   const z=-27.49-j*1.266,h=.15+i*1.116
   B(19.39,z,h,.844,1.193,1.06,lintel,6)
   for(let t=-1;t<=1;t++){
    const w=t===0?.829:.582
    B(19.832,z,h+.383+t*.283,.044,w,.286,shadow)
   }
   B(19.867,z,h+.414,.039,.247,.243,0x777e7a)
   for(let t=-2;t<=2;t++)B(19.897,z,h+.534+t*.136,.036,.792,.042,0x818982)
  }
  // Low side beds against the solid part of the wall, below the sills.
  function planting(x,z,l){
   B(x,z,paving,.894,l,.094,0x8c806e)
   B(x,z,.161,.906,l+.012,.058,0xc2b8a3,6)
   B(x,z,.219,.722,l-.153,.017,0x68523f,6)
   const n=Math.ceil(l/.585)
   for(let i=0;i<n;i++){
    const v=z+l*((i+.5)/n-.5)
    const h=.229+.069*sin(v*5)
    B(x,v,.199,.624,l/n+.066,h,0x486837,1,.156)
    B(x+.056*cos(v*8),v,.199+h-.022,.498,l/n-.094,.118,0x608342,1,.172)
   }
  }
  planting(18.618,-20.111,3.219)
  planting(-18.663,-29.384,5.178)
  planting(-18.626,-19.463,4.471)
 })
 // The existing grove comes first. End the inlaid bands short of roots,
 // then fill only vacant planting pockets with slender deciduous trees.
 return function plantPhysics(){
  const near=(current.groveTrees||[]).filter(([x,z])=>abs(x-1038)<71&&abs(z-475)<64)
  for(let emit of ribs)emit(near)
  function collar(x,z,y,r,i,old){
   const centre=[x,z,y+(old?.115:.079)]
   let p
   for(let j=0;j<=8;j++){
    const a=i+Math.PI/4*(j%8)
    let d=r*(.935+.135*sin(3*a))
    if(old&&site.cover&&site.cover(x+d*cos(a),z+d*sin(a))!==1)d*=.69
    const u=x+d*cos(a),v=z+d*sin(a),q=[u,v,site.level(u,v)-.005]
    if(p)site.tri(p,q,centre,j%3?0x765339:0x6d513a,91,5,false)
    if(!old&&(j===2||j===6))overheadBar(x,z,y+.122,u,v,q[2]+.017,.061,0x65442e)
    if(j===4&&(!site.cover||site.cover(u,v,.17)===1))tufts.push(q)
    p=q
   }
  }
  // Existing trunks keep their original height. Only rebase the three
  // root branches on the terraced lawn, which also excludes these trees
  // from the generic ground-level root collars.
  for(let trunk of near){
   const [x,z,,h,,d,,,base,town]=trunk
   if(town||h<=7.5||abs(base)>.02)continue
   const free=max(grove[0](x,z),grove[1](x,z))
   if(free<.95*d+.1)continue
   const y=site.level(x,z)
   if(y<.14||site.cover&&site.cover(x,z)!==1)continue
   trunk[8]=y
   collar(x,z,y,min(free-.07,.98,d*1.22+.142),x+z,true)
  }
  const save=seed
  try{
   seed=714509
   for(let i=0;i<saplings.length;i++){
    const [x,z]=saplings[i],y=site.level(x,z)
    if(y<.143||near.some(([u,v,,h,r])=>hypot(u-x,v-z)<max(3.52,r+1.23)))continue
    const h=4.68+.72*sin(i*5.4)
    at(x,z,0,()=>tree(0,0,h,.39+.199*(i%3),{planted:true,crown:.59,trunk:.31,clearance:.11}),y-.018)
    near.push(current.groveTrees[current.groveTrees.length-1])
    collar(x,z,y,.381,i,false)
   }
  }finally{seed=save}
  for(let i=0;i<tufts.length;i++){
   const [x,z]=tufts[i],y=site.level(x,z)
   if(y<.11)continue
   B(x,z,y-.012,.114,.083,.069,0x527139,77,.984,i*2.1)
   for(let j=0;j<4;j++){
    const a=i*5.1+j*1.753,h=.158+.067*sin(a)
    B(x+.061*cos(a),z-.061*sin(a),y-.022,.048,.036,h,j%2?0x779744:0x607f3a,38,-(.38+j*.095),a)
   }
  }
 }
}

// North side of the Lee Shau Kee Library. Station s follows survey path 229
// from the granite posts towards the bridge. Positive r faces the arcade.
function jwLibraryWalk(site){
 const road=jwSurvey.paths[229][2],L=[0],tangents=[]
 const asphalt=0x89898b,stone=0xbcbab2,peach=0xd6b49d,gutter=0xa09e96
 const H=.006,edge=8.58,paint=0xf1ecd8
 const unit=(x,z)=>{const n=Math.hypot(x,z)||1;return [x/n,z/n]}
 for(let i=0;i<road.length;i++){
  const [x,z]=road[Math.max(i-1,0)],[u,v]=road[Math.min(i+1,road.length-1)]
  if(i)L.push(L[i-1]+Math.hypot(road[i][0]-x,road[i][1]-z))
  tangents.push(unit(u-x,v-z))
 }
 // Keep the final approach exactly on the bearing of the existing bridge.
 tangents[6]=tangents[7]
 function point(s,r){
  let i=1
  while(i<7&&s>L[i])i++
  const [x,z]=road[i-1],[u,v]=road[i],d=L[i]-L[i-1],t=(s-L[i-1])/d
  const [a,b]=tangents[i-1],[c,e]=tangents[i]
  const f=t*t*(3-2*t),g=t*(1-t)*(1-t),j=t*t*(t-1)
  const df=6*t*(1-t),dg=1-4*t+3*t*t,dj=3*t*t-2*t
  const [dx,dz]=unit((u-x)*df+d*(a*dg+c*dj),(v-z)*df+d*(b*dg+e*dj))
  return [x+(u-x)*f+d*(a*g+c*j)-dz*r,z+(v-z)*f+d*(b*g+e*j)+dx*r]
 }
 const beam=(s,r,h)=>[...point(s,r),h,s,r]
 const keys=[5.43,9.1,12.18,13.63,15.32,18.12,20.5,23.5,25.24,27.31,30.48,33.82,35.61,37.4,39.2,41,42.8,44.6,46.4,48.2,50,51.8,53.6,55.4,57.2,59,60.8,62.6,67,73,78,81,82.74,84.6,86.82,89.3,91.16,92.177,93.07]
 const range=(a,b)=>[a,...keys.filter(k=>k>a+.001&&k<b-.001),b]
 function band(a,b,row,col,k=91,v=0,solid=true){
  let last
  for(const s of range(a,b)){
   const [r,h,q,y]=row(s),p=beam(s,r,h),u=beam(s,q,y)
   if(last)site.quad(last[0],p,u,last[1],col,k,v,solid)
   last=[p,u]
  }
 }
 function stripe(a,b,r,w,c,y=.011){
  band(a,b,()=>[r-w/2,y,r+w/2,y],c,6,0,false)
 }
 // Each edge runs from a flat channel stone through a full-height riser,
 // then across the chamfer to the back. Rounded ends share mitred vertices.
 function kerb(ps,side,top=.138,loop=false){
  let last,len=0
  const n=ps.length
  for(let i=0;i<n+(loop?1:0);i++){
   const [x,z]=ps[i%n],prev=ps[loop?(i+n-1)%n:Math.max(i-1,0)],next=ps[loop?(i+1)%n:Math.min(i+1,n-1)]
   const [a,b]=unit(x-prev[0],z-prev[1]),[c,d]=unit(next[0]-x,next[1]-z)
   const [u,v]=unit(a+c,b+d)
   const scale=side/(!i&&!loop?1:Math.max(.83,u*a+v*b))
   if(i)len+=Math.hypot(x-prev[0],z-prev[1])
   const y=typeof top==='function'?top(i):top
   const pts=[[-.207,.009],[0,.011],[0,Math.max(.013,y-.016)],[.016,y],[.18,y],[.18,.001]].map(([r,h])=>[x-r*v*scale,z+r*u*scale,h,len/1.016,r])
   if(last)for(let j=0;j<5;j++){
    const a=last[j],b=pts[j],c=pts[j+1],d=last[j+1]
    const col=[gutter,0xa6a69e,0xd0cec4,stone,0x918e84][j]
    if(side>0)site.quad(d,c,b,a,col,89,j,j===3)
    else site.quad(a,b,c,d,col,89,j,j===3)
   }
   last=pts
  }
 }
 // Plaza and side entrance. The broad ochre stone meets the asphalt beyond
 // the row of six cylindrical posts.
 const verge=s=>s<13.63 ? 15.633+(s-9.1)*.149 : 16.308+(s-13.63)*.083
 const left=s=>s<9.1?-9.18-(s-5.43)*.789:-12.08-(s-9.1)*.399
 let last
 for(let i=0;i<=20;i++){
  const r=-12.08+27.713*i/20
  let s=4
  for(let k=0;k<5;k++){
   const [x,z]=point(s,r)
   s+=29.958-Math.hypot(x-918,z-642)
  }
  const a=beam(s,r,.003),b=beam(9.1,r,.017)
  if(last)site.quad(last[0],last[1],b,a,0xc8bcaa,91,4)
  last=[a,b]
 }
 band(9.1,13.63,s=>[left(s),.017,verge(s),.017],0xc8bcaa,91,4)
 band(12.91,13.16,s=>[left(s)+.18,.022,verge(s)-.18,.022],0xad9d89,91,2,false)
 band(13.63,15.32,s=>[-edge,s<15 ? .017:H,edge,s<15 ? .017:H],0xc3b9a8,91,2)
 // The two aprons beyond the bollards flank the main carriageway.
 band(13.63,18.12,s=>[-edge,.013,left(s),.029],0xc1b39d,91,4)
 band(13.63,23.5,s=>[edge,s<14 ? .017:.121,verge(s),s<14 ? .017:.121],peach)
 for(const i of [0,1,2])stripe(6.12,12.86,-6.5+i*6.17,.107,0xe1d6bf,.022)
 band(13.63,23.5,s=>[verge(s),s<14 ? .017:.121,verge(s)+.483,.006],0xb39785,91,2)
 // South bridge approach. The two pedestrian shoulders meet their own
 // existing stone ramps; neither curb protrudes onto the deck.
 const merge=s=>Math.min(1,Math.max(0,(s-84.6)/8.47))
 const outer=s=>edge-(edge-5.5)*merge(s)
 // The 6.622 m crossing ends at station 90.91; taper inside the pair of
 // bridge footways only after its last bar has cleared the road.
 const inner=s=>s<91.16 ? 4.12-.687*Math.min(1,Math.max(0,(s-84.6)/4.7)) : 3.433-.595*(s-91.16)/1.91
 const grade=s=>H+.016*Math.max(0,(s-92.177)/.893)
 const crown=s=>.027*Math.max(0,Math.min(1,(s-15.32)/2.8,(86.82-s)/4.08))
 const dash=s=>band(s,s+2.77,q=>[-.0545,.011+crown(q),.0545,.011+crown(q)],0xe1bf72,6,0,false)
 for(const side of [-1,1]){
  band(15.32,93.07,s=>[0,grade(s)+crown(s),side*inner(s),grade(s)],asphalt,91,1)
  band(15.32,93.07,s=>[side*inner(s),grade(s),side*outer(s),H+.035*merge(s)],asphalt,91,1)
  band(84.6,93.07,s=>[side*(inner(s)+.01),H+.001+.044*merge(s),side*outer(s),H+.001+.044*merge(s)],0xbab3a4,91,2)
 }
 for(let s of [16.5,22.12])dash(s)
 for(let s=38.45;s<88;s+=6.327)dash(s)
 for(let side of [-1,1]){
  stripe(16.55,side<0?18.113:23.211,side*7.28,.086,paint)
  stripe(36.939,82.74,side*7.28,.086,paint)
  for(let s of [36.939,82.74])band(s-.042,s+.042,()=>[side*7.238,.012,side*8.363,.012],paint,6,0,false)
 }
 // The two grey branches share one throat. Sweep the outer edges into the
 // walk and leave the overlap between old 11 and survey 120 completely open.
 const west=[[918.2733,587.0794], [920.838,589.928],point(20.54,-9.94),point(20.26,-9.428),point(19.81,-8.963),point(19.24,-8.688),point(18.72,-8.58),point(18.12,-8.58)]
 site.fill([point(18.12,left(18.12)),...west.slice(2).reverse(),[920.838,589.928]],.022,0xc1b39d,91,4)
 const north=[[926.6864,581.8709],point(32.728,-10.84),point(32.91,-10.06),point(33.25,-9.384),point(33.777,-8.932),point(34.393,-8.673),point(34.956,-8.58),point(35.61,-8.58)]
 const stripPoints=(a,b,side)=>range(a,b).map(s=>point(s,side*outer(s)))
 const joint=[...west,...stripPoints(18.12,35.61,-1).slice(1,-1),...north.slice().reverse(),[922.7267,582.6406]]
 site.fill(joint.map(([x,z])=>[x,z]),H,asphalt,91,1)
 kerb(west,1,i=>i<5 ? .138:[.083,.049,.028][i-5])
 const leftSide=north.concat(stripPoints(35.61,93.07,-1).slice(1))
 kerb(leftSide,-1,i=>i<leftSide.length-3 ? .138:[.132,.089,.049][i-leftSide.length+3])
 // Low arc and apron beside the side doors. Recess the throat at the crossing,
 // then climb back onto the granite at the same grade as the side stones.
 const court=s=>s<25.24 ? verge(s):s<27.31 ? 17.272+(s-25.24)*.87:
   s<35.61 ? 19.073+(s-27.31)*.174:s<46.4 ? 20.517+(s-35.61)*.05:
   s<55.4 ? 21.057-(s-46.4)*.069:s<62.6 ? 20.436-(s-55.4)*.557:
   s<73 ? 16.426-(s-62.6)*.105:15.334+(s-73)*.133
 band(23.5,25.24,s=>[edge,s<25 ? .121:.011,16.124,.121],peach)
 band(25.24,33.82,()=>[edge,.011,16.124,.121],0x959292,91,1)
 band(33.82,35.61,s=>[edge,s<35 ? .011:.121,16.124,.121],peach)
 band(23.5,35.61,s=>[16.124,.121,court(s),.121],peach)
 band(35.61,81,s=>[edge,.121,court(s),.121],peach)
 // Turn the stone joint diagonally around the octagonal tower. The last
 // courses fall to the old lakeside paving beyond the shoulder.
 const drop=s=>.121-.112*(s-81)/6.39
 const corner=s=>court(81)-(s-81)*.612
 band(81,87.39,s=>[outer(s),drop(s),corner(s),drop(s)],peach)
 band(81.516,85.857,s=>[8.813+(s-81.516)*.933,drop(s)+.005,8.913+(s-81.516)*.933,drop(s)+.005],0xa38975,91,2,false)
 const plate=(i,r,h)=>{
  const s=82.317+r*Math.cos(i*Math.PI/5)
  return beam(s,11.298+r*Math.sin(i*Math.PI/5),drop(s)+h)
 }
 for(let i=0;i<10;i++){
  site.quad(plate(i,.296,.004),plate(i+1,.296,.004),plate(i+1,.256,.007),plate(i,.256,.007),0x796e60,6,0,false)
  site.tri(plate(i,.256,.007),plate(i+1,.256,.007),plate(0,0,.007),0x585656,6,0,false)
 }
 for(let s of [82.217,83.312,84.51]){
  const [x,z]=point(s,5.129+.091*Math.sin(s*3.1)),a=.621+.087*Math.cos(s)
  B(x,z,H,.339,.339,.052,0x30343a,6,0,a)
  for(let j=0;j<6;j++){
   const w=.217-j*.029
   B(x,z,H+.052+j*.084,w,w,.084,j===2||j===4?0xd6ddd8:0x2f627d,6,0,a)
  }
 }
 // The three arches are set back from the curved paving. A continuous sill
 // meets each recessed door at .141, just above the apron's stone joints.
 const arcade=(x,z,h)=>[966.11376-.67519*x-.73764*z,587.03704+.73764*x-.67519*z,h,x,z]
 const slab=(a,b,v,w,y,h,c)=>site.quad(arcade(a,v,y),arcade(b,v,y),arcade(b,w,h),arcade(a,w,h),c,91,2)
 slab(.478,15.964,.664,.279,.121,.132,0xc7afa0)
 slab(.478,15.964,.279,-2.674,.132,.132,0xd4bdaa)
 for(let i=0;i<3;i++){
  const a=.885+(i+.5)*4.833
  slab(a-1.874,a+1.874,-1.766,-2.443,.133,.145,0xb29f8e)
 }
 const thresholds=range(13.63,81)
 kerb(thresholds.filter(s=>s<25.25).map(s=>point(s,edge)),1,i=>[.023,.102,.135,.138,.138,.019][i])
 const upper=range(33.82,93.07)
 kerb(upper.map(s=>point(s,outer(s))),1,i=>{
  const s=upper[i]
  return !i ? .019:s<=81 ? .138:Math.max(drop(s)+.013,.018+.031*merge(s))
 })
 // Garden islands have continuous stone skirts, rounded ends and planting
 // soil below the lip. Keep the drive open across the entrance.
 function island(side,start,end,trees){
  const radius=.984,mid=5.18,ps=[]
  const edgeAt=(s,r)=>ps.push(point(s,side*r))
  const way=range(start+radius,end-radius)
  for(const s of way)edgeAt(s,mid-radius)
  for(let i=1;i<8;i++){
   const a=i*Math.PI/8
   edgeAt(end-radius+radius*Math.sin(a),mid-radius*Math.cos(a))
  }
  for(const s of way.slice().reverse())edgeAt(s,mid+radius)
  for(let i=1;i<8;i++){
   const a=i*Math.PI/8
   edgeAt(start+radius-radius*Math.sin(a),mid+radius*Math.cos(a))
  }
  // Crown the turf between the stone edges. Fan the two rounded noses
  // into the same raised centreline so that no triangular slits remain.
  const grass=0x8eaa60,lip=i=>[...ps[(i+ps.length)%ps.length],.097]
  const crest=way.map(s=>[...point(s,side*mid),.196+.013*Math.sin(s*1.66)])
  const n=way.length
  for(let i=1;i<n;i++){
   const k=2*n+6-i
   site.quad(lip(i-1),lip(i),crest[i],crest[i-1],grass,91,6)
   site.quad(lip(k+1),lip(k),crest[i],crest[i-1],grass,91,6)
  }
  for(let i=0;i<8;i++){
   site.tri(lip(n-1+i),lip(n+i),crest[n-1],grass,91,6)
   site.tri(lip(2*n+6+i),lip(2*n+7+i),crest[0],grass,91,6)
  }
  kerb(ps,side,.138,true)
  for(const [i,s] of trees.entries()){
   const [x,z]=point(s,side*(mid+.047*Math.sin(s)))
   const height=6.421+.66*Math.sin(2.06*s)
   tree(x,z,height,[.246,.3,.21,.358,.269][i%5],{trunk:.51,crown:.925,clearance:.354,planted:true})
   // Exposed roots disappear into the soil rather than lying on a disc.
   const base=[x,z,site.level(x,z)+.079],ring=[]
   const polar=(a,d)=>[x+d*Math.cos(a),z+d*Math.sin(a)]
   for(let j=0;j<8;j++){
    const p=polar(s+j*Math.PI/4,.542+.083*Math.cos(4.881*j+s))
    ring.push([...p,site.level(...p)+.006])
   }
   for(let j=0;j<8;j++)site.tri(base,ring[j],ring[(j+1)%8],0x796343,91,5)
   for(let j=0;j<3;j++){
    const a=s+2.094*j,tip=polar(a,.391+.064*Math.sin(3.11*s+j))
    const p=polar(a-.472,.149),q=polar(a+.472,.149),top=[...polar(a,.103),base[2]+.118]
    const end=[...tip,site.level(...tip)+.006]
    site.tri([...p,site.level(...p)-.006],top,end,0x68472e,6,0,false)
    site.tri(top,[...q,site.level(...q)-.006],end,0x735037,6,0,false)
   }
  }
 }
 const old=seed
 seed=318149
 island(-1,17.26,25.06,[22.435])
 island(1,15.72,23.08,[17.88,21.409])
 island(-1,35.84,84.1,[38.97,45.78,52.54,59.53,66.34,73.45,80.54])
 island(1,36.26,81.49,[39.89,46.83,53.95,60.72,67.75,74.48,79.5])
 for(const [i,s] of [17.515,21.147,37.97,43.213,48.43,53.58,58.719,63.92,69.12,74.227].entries()){
  const [x,z]=point(s,9.811),r=.744+.051*Math.sin(i*5.081),h=.121
  disc(x,z,h,r,.19,0x7a5444,0,8)
  disc(x,z,h+.19,r+.053,.081,0x9c7255,6,8)
  disc(x,z,h+.271,r-.047,.011,0x574231,6,7)
  jwBoxwood(x,z,h+.253,r*1.143,.939+.126*Math.sin(i*3.42))
 }
 seed=old
 // Two small groups of joints mark the rectangular stands visible beside
 // the arched side entrance. The clear stone strip still reaches the steps.
 for(const r of [10.931,13.246])stripe(54.727,73.74,r,.081,0xe4d5b8,.125)
 for(let i=0;i<=10;i++){
  const s=54.727+1.9013*i
  band(s-.037,s+.037,()=>[10.93,.126,13.24,.126],0xe7d8bf,6,0,false)
 }
 for(let s of [40.47,47.17,53.75,60.21,66.23,72.6]){
  const [x,z]=point(s,14.053)
  disc(x,z,.121,.224,.007,0x77756f,6,7)
  disc(x,z,.128,.178,.004,0x5f5f5c,6,6)
 }
 // Reserve only the planted corridor and its side court. The grove beyond
 // the western cycle lane is still populated by the campus garden pass.
 for(let [a,b,r,w] of [[4.3,18.76,.14,33.2],[17.5,34.91,2.03,40.5],[33.85,49.82,6.81,33.9],[45.25,60.85,6.81,33.9],[60.85,87.54,4.04,27.66],[84.81,93,0,17.21]]){
  const [x,z]=point(a,r),[u,v]=point(b,r)
  reserve((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z)+.76,w,Math.atan2(z-v,u-x))
 }
 // Pick up the far ramp, keeping the other bridge and path 230 independent.
 for(const side of [-1,1]){
  band(123.386,127.295,s=>[0,H,side*2.838,H],asphalt,91,1)
  band(123.386,127.295,s=>[side*2.838,s<125 ? .047:H,side*5.5,s<125 ? .047:H],0xbab3a4,91,2)
 }
}
