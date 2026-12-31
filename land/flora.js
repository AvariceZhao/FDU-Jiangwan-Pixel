// Shallow collars follow the surveyed ground. The near pieces travel with
// the tree tile, so neither a close-up nor a season change adds a draw.
function jwGroundFlora(site){
 jwCafeBank(site)
 jwTreeWells(site)
 const {abs,sin,cos,hypot,max,min,atan2,round,imul}=Math
 // Keep only a reference to each already surveyed footprint. After the
 // tree pass, index the trunk radii as well without retaining crown arrays.
 const mask=new Map(),key=(i,j)=>i+2048*j
 function index(b,w,d){
  for(let i=Math.floor((b[0]-w)/14);i<=Math.floor((b[0]+w)/14);i++)
   for(let j=Math.floor((b[1]-d)/14);j<=Math.floor((b[1]+d)/14);j++){
    const k=key(i,j)
    if(!mask.has(k))mask.set(k,[])
    mask.get(k).push(b)
   }
 }
 for(const b of blocks)index(b,1.2+b[2]*abs(b[4])+b[3]*abs(b[5]),1.2+b[2]*abs(b[5])+b[3]*abs(b[4]))
 const finish=site.cover||(()=>0)
 function reserved(x,z,r,measured=false){
  // Cross II already has hand-shaped root wells and utility strips.
  const [u,v]=jwLocal(x,z,1142.45,358.41,-7)
  if(abs(u)<67&&v>9&&v<32||yardLevels(x,z)!==null)return true
  if(jwBridge(x,z,-r)||jwWater(x,z,r+.46)||jwInterior(x,z,.45))return true
  const zone=mask.get(key(Math.floor(x/14),Math.floor(z/14)))
  if(zone)for(const b of zone){
   const dx=x-b[0],dz=z-b[1]
   if(b.length===3?dx*dx+dz*dz<(b[2]+r)**2:
    !measured&&abs(dx*b[4]-dz*b[5])<b[2]+r&&abs(dz*b[4]+dx*b[5])<b[3]+r)return true
  }
  return false
 }
 for(const tree of current.groveTrees||[]){
  const [x,z,,h,,s,bark,,groundY,town,wall]=tree
  // A surveyed tree has a measured pocket between two built edges.
  // The coarse grass mask can include the older road or a buried pad.
  if(town||wall||tree[11]||!tree.soil&&(abs(groundY)>.02||h<4||s<.19||!onCampus(x,z)||!jwGrass(x,z,.52)))continue
  let state=imul(round(x*79),0x85ebca6b)^imul(round(z*79),0xc2b2ae35)
  const rnd=()=>((state=imul(state,1664525)+1013904223>>>0)/4294967296)
  // Keep the interiors of groves sparse. A threshold per tree means a new
  // planting does not change the distribution further along the avenue.
  const verge=!jwGrass(x,z,3.9)
  if(!tree.soil&&rnd()>(verge?.91:.236))continue
  let r=min(.96,.163+s*1.21)
  if(!jwGrass(x,z,r+.12))r=.483
  if(tree.soil)r=tree.soil
  if(r<s*.91||reserved(x,z,r+.22,!!tree.soil)||finish(x,z,tree.soil?0:r)<0)continue
  // These measured islands include both the sloped turf against the
  // kerb and the level grass behind it. Fit the patch inside the nearest stone.
  if(tree.soil){
   for(let i=0;i<16;i++){
    const u=cos(i*TAU/16),v=sin(i*TAU/16)
    while(r>.31&&finish(x+u*(r+.012),z+v*(r+.012))<0)r-=.02
   }
   if(r<max(.31,s*.67))continue
  }
  const y=site.level(x,z),a=TAU*rnd(),n=7+(rnd()*3|0)
  const soil=tint(rnd()<.37?0x886445:0x78573c,.91+.16*rnd())
  const rise=(.055+s*.159)*(.87+.36*rnd())
  const peak=[x,z,y+rise],ring=[]
  // A diagonal of a cut corner can pass between the coarse compass
  // probes above. Fit each tip separately against the real paving.
  function toe(u,v,d,margin){
   while(d>.39*s&&finish(x+u*d,z+v*d,margin)<0)d*=.839
   return d
  }
  // A worn patch on the near side and an uneven, lower tail on the other.
  // Bury the edge by a few millimetres rather than adding a vertical skirt.
  for(let i=0;i<n;i++){
   const t=a+(i+.31*(rnd()-.5))*TAU/n,d=r*(.786+.147*rnd()+.065*cos(t-a))
   const reach=toe(cos(t),sin(t),d,.061)
   const u=x+cos(t)*reach,v=z+sin(t)*reach
   ring.push([u,v,site.level(u,v)-.007])
  }
  for(let i=0;i<n;i++)site.tri(peak,ring[i],ring[(i+1)%n],tint(soil,.93+.131*rnd()),88,0,false)

  const near=tree[11]=[]
  const roots=h>7.5?3:2
  for(let i=0;i<roots;i++){
   const t=a+i*TAU/roots+.67*(rnd()-.5),dx=cos(t),dz=sin(t)
   const reach=r*(.64+.214*rnd()),g=min(.162,s*(.19+.09*rnd()))
   const d=toe(dx,dz,reach,g*.919)
   const u=x+d*dx,v=z+d*dz
   const start=y+rise+s*(.23+.18*rnd()),end=site.level(u,v)+g*.057
   const length=d-.301*s,dy=end-start
   near.push(x+(d-length/2)*dx,z+(d-length/2)*dz,(start+end)/2,
    hypot(length,dy)+.23*g,g,g,tint(bark,.71+.194*rnd()),overheadSteel,atan2(dy,length),-t,0)
  }
  const count=(verge?2:1)+(rnd()<.43?1:0)
  for(let i=0;i<count;i++){
   // Short clumps gather on one side, with occasional satellites.
   const t=a+(i===2?3.91:1.296*i)+.87*rnd(),d=r+.083+rnd()*(i===2?.58:.232)
   const u=x+d*cos(t),v=z+d*sin(t)
   if(!jwGrass(u,v,.224)||reserved(u,v,.211)||finish(u,v,.219)<0)continue
   const angle=rnd()*TAU,H=.109+.101*rnd(),base=site.level(u,v)-.014
   const grass=tint(rnd()<.53?0x739442:0x62833d,.94+.154*rnd())
   // A few low seed heads stay ochre in winter. Tilted blades thin in
   // spring, fill in over summer, and fade to straw before dropping.
   near.push(u,v,base+H*.182,.082,.061,H*.364,tint(grass,.86),77,.984,angle,0)
   for(let j=0;j<4;j++){
    const dir=angle+2.4*j+.427*rnd(),tilt=.292+.171*j+.124*rnd()
    const height=H*(.896+.244*rnd()),reach=.016+sin(tilt)*height*.5
    const w=.032+.017*rnd()
    near.push(u+cos(dir)*reach,v-sin(dir)*reach,base+cos(tilt)*height*.5,
     w,w*.719,height,tint(grass,.881+.289*rnd()),j===1?39:38,-tilt,dir,0)
   }
  }
 }
 if(flat)return
 for(const tree of current.groveTrees||[])jwRootFlare(site,reserved,tree)
 // Include the raised planting collars as masks even though only trees
 // rooted in unbuilt ground receive the general soil and buttress pass.
 for(const t of current.groveTrees||[])if(!t[9]&&abs(t[8])<.4){
  const r=min(.96,.163+t[5]*1.21)
  index([t[0],t[1],r],r+.3,r+.3)
 }
 current.meadow=jwMeadow(site.level,reserved,finish)
}

// Fit a collar to the actual turf under unframed trees. The old level
// roots sank into raised lawns and extended through the nearest cut stone.
function jwRootFlare(site,reserved,tree){
 const [x,z,,h,,s,bark,,base,town,wall,roots]=tree
 if(town||roots||wall||tree.soil||h<4||s<.167||Math.abs(base)>.038||!onCampus(x,z))return
 const {sin,cos,min,max,hypot,atan2,abs,imul,round}=Math
 const turf=site.cover(x,z)
 if(turf<0||!turf&&!jwGrass(x,z)||reserved(x,z,s*.59))return
 let state=imul(round(x*109),0x9e3779b1)^imul(round(z*117),0x85ebca6b)
 const rnd=()=>((state=imul(state,1664525)+1013904223>>>0)/4294967296)
 const floor=site.level(x,z),a=TAU*rnd(),N=8+(rnd()*4|0),lip=[]
 const wide=min(.91,.135+s*(.96+.354*rnd()))
 const top=floor+.026+s*(.077+.092*rnd())
 const shade=tint(rnd()<.23?0x966339:0x775539,.812+.323*rnd())
 for(let i=0;i<N;i++){
  const t=a+TAU*(i+.37*(rnd()-.5))/N,u=cos(t),v=sin(t)
  let reach=wide*(.847+.243*rnd()+.087*cos(2*t-a))
  // Leave a small margin to the face of the kerb. On a graded patch
  // ignore the older flat survey, which can still contain the former road.
  while(reach>.32*s){
   const m=x+(reach+.093)*u,n=z+(reach+.093)*v
   if(site.cover(m,n)===turf&&(turf||jwGrass(m,n))&&site.cover(x+reach*u,z+reach*v,.058)===turf&&
      site.cover(x+reach*.74*u,z+reach*.74*v)===turf&&abs(site.level(m,n)-floor)<.138)break
   reach*=.819
  }
  const m=x+reach*u,n=z+reach*v
  lip.push([m,n,site.level(m,n)-.008])
 }
 const near=tree[11]=[],peak=[x,z,top]
 for(let i=0;i<N;i++)site.tri(peak,lip[i],lip[(i+1)%N],tint(shade,.917+.163*rnd()),88,0,false)
 function limb(p,q,w,color){
  const dx=q[0]-p[0],dz=q[1]-p[1],dy=q[2]-p[2]
  near.push((p[0]+q[0])*.5,(p[1]+q[1])*.5,(p[2]+q[2])*.5,
   hypot(dx,dz,dy)+w*.21,w,w,color,overheadSteel,atan2(dy,hypot(dx,dz)),atan2(-dz,dx),0)
 }
 const n=h>9.1?4:3
 for(let i=0;i<n;i++){
  const [m,k,end]=lip[round((i+.147*rnd())*N/n)%N]
  const d=hypot(m-x,k-z),u=(m-x)/d,v=(k-z)/d
  if(d<s*.763)continue
  const w=min(.147,s*(.19+.087*rnd())),reach=d*(.829+.132*rnd())
  const heel=reach*.73+s*.067,rise=top+s*(.28+.49*rnd())
  const bend=(rnd()-.5)*.71*w,shade=tint(bark,.752+.206*rnd())
  const joint=[x+u*heel+v*bend,z+v*heel-u*bend,end+.31*(top-end)+.257*w]
  limb([x+u*s*.364,z+v*s*.364,rise],joint,w,shade)
  limb(joint,[x+u*reach,z+v*reach,end+.135*w],w*.727,tint(shade,.91))
 }
}

// One small patch mesh, with a bounded ring of cache cells around the eye.
// The patch shapes live in the same seasonal material as the tree leaves.
function jwMeadow(level,reserved,finish){
 const {sin,cos,max,min,imul,floor}=Math
 const g=new T.BufferGeometry(),p=[],n=[],uv=[],tone=[],code=[],ix=[]
 // Overlapping sheaths make one dark, ragged tuft at soil level. Its rim
 // sinks into the grade, and its centre sits inside all the folded blades.
 function heart(x,y,z,c){
  p.push(x,y,z);n.push(x*4,.93,z*4);uv.push(0,0)
  tone.push((c>>16)/255,(c>>8&255)/255,(c&255)/255,77)
  code.push(0,1.25,0)
 }
 heart(.001,.047,.001,0x577631)
 heart(.118,-.009,.019,0x5c7f33)
 heart(.037,-.009,.089,0x698e40)
 heart(-.069,-.006,.112,0x709143)
 heart(-.094,-.014,-.004,0x5e8433)
 heart(-.035,-.004,-.098,0x5e7a35)
 heart(.076,-.012,-.065,0x678440)
 for(let i=1;i<=6;i++)ix.push(0,i%6+1,i)
 function blade(x,z,a,d,h,w,k,col){
  const dx=cos(a),dz=sin(a),f=p.length/3
  // Both faces of a blade use the same provoking vertex. The base stays
  // dark from either side. The brighter tip bends away from its midrib.
  function point(t,b,y,q,u,v,light){
   p.push(x+t*dx-b*dz,y,z+t*dz+b*dx)
   n.push(-.41*dx-.32*q*dz,.46+.54*v,-.41*dz+.32*q*dx)
   tone.push(light*(col>>16)/255,light*(col>>8&255)/255,light*(col&255)/255,k)
   uv.push(u,v);code.push(0,k===77?1.239:0,0)
  }
  point(0,-w*.79,-.025,-1,0,0,.72)
  point(.014,w,-.022,1,1,0,.77)
  point(.256*d,-w*.825,h*.51,-1,.03,.51,.807)
  point(d,w*.148,h,0,.5,1,1.106)
  ix.push(f,f+1,f+2,f+1,f,f+2,f+1,f+2,f+3,f+2,f+1,f+3)
 }
 blade(-.008,.012,1.87,.102,.075,.029,77,0x7da23f)
 blade(.019,.007,.46,.127,.061,.033,77,0x94b34e)
 blade(-.007,-.005,3.63,.101,.133,.025,38,0x83ac3f)
 blade(.011,.018,1.08,.066,.162,.025,39,0x9bc649)
 blade(-.018,.007,2.51,.136,.085,.028,38,0x94b646)
 blade(.013,-.011,5.49,.083,.106,.024,38,0x72a138)
 blade(-.016,-.012,4.68,.048,.175,.02,39,0x88ad42)
 blade(.002,-.002,1.57,.03,.129,.021,38,0x9ac252)
 for(const [name,data,size] of [['position',p,3],['normal',n,3],['tone',tone,4],['code',code,3],['uv',uv,2]])
  g.setAttribute(name,new T.Float32BufferAttribute(data,size))
 g.setIndex(ix)
 const size=5,reach=mobile?8.84:13.8,radius=Math.ceil(reach/size),side=2*radius+1
 const capacity=30,slots=Array.from({length:side*side},()=>({key:NaN,points:[]}))
 const m=new T.InstancedMesh(g,mainMat,capacity*slots.length)
 m.name='草甸';m.layers.set(1);m.userData.level=3;m.frustumCulled=false
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.count=0;m.visible=false
 world.add(m)
 // The lattice indexes reuse only. Clusters have no alignment to cell edges,
 // and their positions are stable on return from any direction or season.
 function patch(i,j){
  const k=i+65536*j,cell=slots[(i%side+side)%side+side*((j%side+side)%side)]
  if(cell.key===k)return
  cell.key=k
  const a=cell.points
  a.length=0
  let seed=imul(i,0x838bbe69)^imul(j,0xc5439e0d)
  const rnd=()=>((seed=imul(seed,1664525)+1013904223>>>0)/4294967296)
  let left=capacity
  for(let l=0;l<10&&left;l++){
   const x=size*(i+rnd()),z=size*(j+rnd())
   const cover=.55+.255*sin(.42*x+.83*z)+.19*cos(.56*z-.23*x)+.16*cos(1.33*x+.33*z)
   const take=rnd()<cover+.05&&onCampus(x,z)&&(jwGrass(x,z,.22)||finish(x,z)>0)
   const count=2+floor(rnd()*5),a0=rnd()*TAU,dx=cos(a0),dz=sin(a0)
   const length=.242+.46*rnd(),width=.119+.14*rnd(),scale=.51+.41*cover+.271*rnd()
   for(let q=0;q<=count&&left;q++){
    const b=q?length*(rnd()*2-1):0,d=q?width*(rnd()*2-1):0
    const u=x+b*dx-d*dz,v=z+b*dz+d*dx,r=q?rnd()*TAU:a0,w=q?.658+.517*rnd():.935
    const h=scale*(q?.643+.547*rnd():1.062)
    if(!take)continue
    // Surveyed planting islands occupy space previously reserved as
    // roadway. Honour the turf inside the kerb and keep tree wells clear.
    const tag=finish(u,v,.224)
    if(tag<0||!tag&&!jwGrass(u,v,.458)||reserved(u,v,.24,tag>0))continue
    const y=level(u,v),span=tag>0?w*.88:w
    a.push(u,v,y,cos(r)*span,sin(r)*span,h)
    left--
   }
  }
 }
 let lastX=Infinity,lastZ=Infinity,tx=NaN,tz=NaN
 return function meadow(cam,shadowPass){
  if(!walkState||shadowPass||cam.position.y>6.4){m.visible=false;return}
  const {x,z}=cam.position
  if((x-lastX)**2+(z-lastZ)**2<.384**2){m.visible=m.count>0;return}
  lastX=x;lastZ=z
  const i=floor(x/size),j=floor(z/size)
  if(i!==tx||j!==tz){
   tx=i;tz=j
   for(let a=i-radius;a<=i+radius;a++)for(let b=j-radius;b<=j+radius;b++)patch(a,b)
  }
  let count=0
  const ma=m.instanceMatrix.array
  for(const cell of slots){
   const points=cell.points
   for(let k=0;k<points.length;k+=6){
    const u=points[k],v=points[k+1],d2=(u-x)**2+(v-z)**2
    if(d2>=reach*reach)continue
    const taper=min(1,(1-d2/(reach*reach))*1.83)
    const a=count++*16,c=points[k+3]*taper,s=points[k+4]*taper
    ma[a]=c;ma[a+2]=-s;ma[a+5]=points[k+5]*taper;ma[a+8]=s;ma[a+10]=c
    ma[a+12]=u;ma[a+13]=points[k+2]-.003;ma[a+14]=v
   }
  }
  m.count=count;m.visible=count>0
  if(count){
   m.instanceMatrix.clearUpdateRanges()
   m.instanceMatrix.addUpdateRange(0,count*16)
   m.instanceMatrix.needsUpdate=true
  }
 }
}

// South canteen. The triangular bed reaches the pedestrian paving on its
// back edge and the street kerb at the far end. The front stone wall is
// the existing two-part return alongside the cafe forecourt.
function jwCafeBank(site){
 const a=154*Math.PI/180-.285,c=Math.cos(a),s=Math.sin(a)
 const [x,z]=jwWorld(746.47,717.34,-154,7.28,4.72)
 function p(u,v,y){return [x+u*c+v*s,z-u*s+v*c,y]}
 // Left and right ends of each section are in the stone wall's axes.
 // Stop below the paving at the walk, return under the kerb at the foot.
 const sections=[
  [.063,-.21,2.831,-.197,.041,.032,-.013,-.016],
  [.063,-.011,2.812,-.018,.057,.056,.021,-.011],
  [.063,.109,4.32,.084,.169,.122,.081,.016],
  [.063,.68,4.303,.627,.193,.172,.148,.019],
  [.063,1.644,4.298,1.792,.206,.181,.113,.021],
  [.063,2.332,4.797,2.44,.196,.176,.072,.019],
  [.063,2.994,4.315,2.902,.188,.167,.104,.021],
  [.063,4.179,4.316,4.029,.202,.187,.138,.016],
  [.063,5.477,4.33,5.198,.181,.189,.156,.012],
  [.063,6.427,4.542,5.55,.183,.185,.111,.009],
  [.063,7.131,4.794,5.695,.201,.182,.094,-.006],
  [.063,8.94,5.887,5.46,.196,.185,.073,-.009],
  [.107,9.194,6.93,5.447,.197,.169,.071,-.008],
  [.542,10.669,7.592,6.183,.181,.149,.068,-.01],
  [.952,12.07,7.302,7.039,.162,.087,.033,-.012],
  [1.179,12.68,6.999,7.383,.052,.01,-.012,-.012]
 ]
 let before
 for(let i=0;i<sections.length;i++){
  const [u,v,m,n,h,g,k,l]=sections[i]
  const cut=(t,y)=>p(u+(m-u)*t,v+(n-v)*t,y)
  const row=[p(u,v,h),cut(.502,g),cut(.799,k),p(m,n,l)]
  if(before)for(let j=0;j<3;j++)site.quad(before[j],before[j+1],row[j+1],row[j],j===1?0x85ac5a:0x83a759,91,6,true)
  before=row
 }
 // Return the segmented stone along the short exposed end of the bank.
 for(let i=0;i<3;i++){
  const u=.062+i*.93,v=u+.93
  const h0=.247-.047*i,h1=.247-.047*(i+1)
  const q=(x,y,z)=>[...p(x,y,z),x/.93,y]
  const a=q(u,-.083,h0-.012),b=q(v,-.083,h1-.012),f=q(u,-.067,h0),g=q(v,-.067,h1)
  site.quad(a,b,q(v,-.083,-.006),q(u,-.083,-.006),0x89847b,89,1,false)
  site.quad(a,b,g,f,0xe0d8c5,89,2,false)
  site.quad(f,g,q(v,.073,h1),q(u,.073,h0),0xbcb5aa,89,3,false)
  site.quad(q(u,.073,-.006),q(v,.073,-.006),q(v,.073,h1),q(u,.073,h0),0x92897e,89,4,false)
  if(i===2)site.quad(b,q(v,.073,h1),q(v,.073,-.006),q(v,-.083,-.006),0x91877a,89,4,false)
 }
}
// The paving survey cuts *around* each trunk, leaving a square or a notch.
// The inward stone face is already present. Only the earth is laid against
// it. On a free edge the dirt tapers away and disappears under the sward.
function jwTreeWells(site){
 const {sin,cos,min,max,hypot,round,atan2,imul}=Math
 const key=(x,z)=>round(x*100)+round(z*100)*262144
 const wells=new Map()
 function register(rows,base=0,w=0,d=0,frame=false){
  for(const [x,z,a,s] of rows)wells.set(x+z*262144,[a*.001,base*.001,w*.001,d*.001,s,frame])
 }
 // Survey positions are in cm and angles in milliradians. For fixed trays,
 // the last three numbers give their top and inside half-sizes in mm.
  register([
  [120609,44764,38,615],
  [120709,45538,38,660],
  [123214,48033,101,518],
  [122169,49373,0,446],
  [123416,44146,290,521],
  [122573,41275,45,528],
  [114419,48275,-114,644]
 ])
 // Two kerbed beds on the convenience store apron.
 register([[123567,48238,78,344],[124376,48361,78,322]],69,446,441,true)
 // Pavement cutouts
 register([
  [68705,95572,-4,184],[69138,95577,-43,242],[76668,96825,864,223],[77234,97383,552,227],[133398,47876,370],
  [133568,47410,2424],[133676,46955,2303],[133740,46566,2219],[90835,37941,716],[91985,36976,716],
  [35606,82557,-2397],[36810,84434,-1840],[37556,86070,-2093],[37074,84891,-1840],[43064,91166,-2628],
  [41944,90535,-2628],[41189,90100,-2622],[40313,89589,-2622],[39513,89163,-2622],[33568,85765,-2631],
  [43984,90233,-2628],[43048,89685,-2628],[42024,89119,-2628],[41247,88675,-2622],[40517,88276,-2622],
  [38413,87173,-2631],[35721,85621,-2631],[43800,94062,0],[43083,95393,0],[42204,96587,0],
  [74065,70548,39],[73611,70225,49],[98419,72579,0],[99437,73218,0],[119929,28445,285],
  [129886,32352,196],[130806,32649,214],[131750,32963,243,470],[135465,34149,678],[127917,58027,166],
  [128915,56429,-216],[71585,69991,49],[84055,70629,98],[71655,66592,-1275],[71928,65692,-1275],
  [72915,63032,-1176],[68661,74853,-1459],[81756,48431,-769],[80193,48165,-769],[78167,75090,1490],
  [78150,71421,1762],[88047,52749,-865],[89981,50735,-717],[90712,50159,-568],[93030,48450,-624],
  [86446,52658,-881],[87053,51906,-865],[87703,51162,-838],[81091,50769,708],[81835,51385,679],
  [81901,49802,708],[87036,54168,634],[110132,58064,-698,470],[110848,57522,-635],[102932,54607,953],
  [130418,47185,255],[91084,40018,-696],[90326,38470,-696],[108562,40960,-630],[121104,39044,206],
  [108702,30601,-424],[113019,28162,-117],[115039,28089,35],[117992,28335,146],[118964,28494,177],
  [131050,34050,214,470],[131973,34269,243],[124614,31684,151],[125573,31803,151,626],[122956,46491,64],
  [77057,70410,1826],[74099,60466,-1062],[122177,51820,1596],[122553,39398,1531],[92434,38766,-731],
  [95937,35363,-805],[97276,33970,-805],[113457,55818,192],[117941,55786,-303],[122948,55473,113],
  [111063,49440,2934],[102969,52581,2111],[102737,53994,1156],[82357,47935,-824],[82348,51767,679],
  [83035,52405,728],[84510,53679,700],[84549,52158,728],[85285,52758,700],[79411,48959,-907],
  [77644,54139,-1033],[79128,51677,-996,470],[76618,78569,1767],[76069,81408,1778],[75893,82430,1652],
  [77111,92688,1855],[78082,76841,1677],[77759,78796,1767],[77609,79758,1778],[77184,81643,1778,470],
  [77032,82522,1652],[77102,85359,1552],[77184,87261,1505],[77304,88143,1379,470],[77520,88938,1144],
  [78316,90805,1327],[78455,91917,1595],[77878,93959,1927],[77409,95555,1470],[72327,84657,-23],
  [71421,84633,-23],[85562,92852,-231],[84363,85874,1467],[79858,84153,-28,626],[85656,83975,-37],
  [85613,82777,-37],[86577,82710,-37],[87960,104008,-1394],[88580,104148,326],[89849,104559,326],
  [92386,105387,326],[88797,102178,326],[91330,103015,326],[92579,103486,326],[92296,91949,-316,470],
  [95324,94270,-1600],[91827,83688,-43],[89836,82547,-57],[86719,74825,1851],[86040,77591,1782],
  [85653,80376,1660],[92813,79454,1647],[84582,77752,1737],[38011,91181,-1152],[36581,91602,-1152],
  [35820,90938,-2621],[34161,89973,-2643],[32446,89081,-2643,470],[29077,87166,-2624],[46278,87053,1],
  [45313,85727,1],[42062,85700,-2054],[43294,82255,46],[46162,82291,0],[44784,85537,2],
  [46824,82433,169],[28532,82565,1924],[26161,86483,2318],[53922,96891,-1114],[49418,102672,1878],
  [48539,105423,1893],[52567,98495,2234],[52980,97692,-295],[67688,84980,-1201],[68165,79447,-1502,470],
  [68446,75337,-1459],[68410,76331,-1459],[57063,92713,-436],[72891,59386,-1043],[87459,49884,875],
  [82561,84398,-28],[83954,81783,1627],[92061,82244,-43],[91322,82352,-43],[90488,72464,477],
  [92791,77037,1704],[94801,87474,1364],[93618,91482,-335],[92980,87243,1364],[47236,108781,1893],
  [123266,55228,113],[118001,57222,-303],[122257,56766,113,626],[86065,71057,-1361],[95503,89934,1219],
  [80573,50441,708],[92611,80845,1574],[65168,90800,1534],[94396,37372,-776,626],[27575,87013,2209,470],
  [89135,93590,-950],[136119,36811,1621,470],[46730,110528,1779],[42563,82010,-7,313],[80250,70514,15],
  [108824,54298,-631],[51023,97544,2234],[136094,38700,1670],[84213,85259,1467],[122438,55198,113],
  [95021,89340,1272],[77332,61777,440],[84037,55808,-994],[74567,56563,-1063],[62116,113896,1667],
  [106949,41611,-303],[72034,94902,-545,470],[97424,30150,-1393],[86004,85238,1467],[105917,38454,1221],
  [81397,51029,679],[93667,89727,1272],[88436,82479,-57],[100880,22420,-1261],[68406,68340,-23],
  [70107,66638,-1298,313],[71295,68051,-1318,470],[78762,52718,-1022],[107706,38530,1221],[109319,43238,1286],
  [117089,29751,116],[102490,53719,1414],[118584,28318,177],[77249,52056,-1033],[47382,95044,513],
  [74551,60030,-1043],[103578,58157,970],[88020,50925,-838],[86560,88927,1382],[85793,81756,1627],
  [53500,97616,-594],[122913,34159,1606,470],[106833,59683,-200]
 ])
 // South gateway
 register([
  [109485,76271,-1010],[109308,76553,-1010],[109788,76461,-1010],[109611,76743,-1010],[110362,74874,-1010],
  [110539,74592,-1010],[110665,75063,-1010],[110841,74782,-1010]
 ],418,900,895)
 // North dining cycle bays
 register([
  [89039,37474,-855],[90519,35764,-855]
 ],175,689,608)
 // Chemistry lawn
 register([
  [127349,38537,212],[126796,38418,212],[126244,38300,212],[125002,38023,212],[129170,38930,212],
  [129722,39048,212],[130274,39167,212],[131521,39426,212],[132130,39557,212],[132738,39688,212]
 ],160,405,402)
 // Central square
 register([
  [90072,65761,-2305],[90328,66004,-2457],[90621,66208,-2611],[90935,66362,-2761],[91276,66469,-2915],
  [91637,66523,-3072],[92565,66399,-3477],[92900,66252,-3634],[93201,66060,-3787],[93475,65818,-3944],
  [92454,61965,285],[92784,62090,436],[93096,62265,590],[93370,62481,740],[93615,62741,894],
  [93821,63043,1051],[94113,63933,1456],[94127,64298,1613],[94084,64653,1766],[93985,65004,1923]
 ],187,745,716)
 // Lake terrace
 register([
  [101575,67925,-1010],[101280,67742,-1010],[101732,67676,-1010],[101438,67490,-1010],[101896,67414,-1010],
  [101601,67229,-1010],[102053,67164,-1010],[101758,66979,-1010]
 ],123,660,673)
 // Library benches
 register([
  [99775,57424,866],[99994,57689,899],[100203,57962,932],[100404,58242,965],[100595,58528,998],
  [100777,58821,1031],[100949,59119,1064],[101111,59422,1097],[101474,60208,1179],[101589,60498,1209],
  [101695,60793,1239],[101793,61090,1269],[101881,61390,1299],[101961,61692,1329]
 ],219,710,667)
 // Residence 16 parking
 register([
  [37180,88399,-1058],[35845,87648,-1058],[35018,87182,-1058]
 ],42,585,630,true)
 for(const [x,z,a,pit] of current.residenceWells||[]){
  const k=key(x,z)
  if(wells.has(k))continue
  // Where the kerb meets an existing tree on the residential strip the
  // well fits between the walk and the carriageway, not across the lip.
  const r=pit*.5-.056,edge=site.level(x,z)
  wells.set(k,[a,max(.007,edge),edge>.027?min(.565,r):r,r,null,true])
 }
 current.residenceWells=null
 for(const t of current.groveTrees||[]){
  if(t[9])continue
  const rec=wells.get(key(t[0],t[1]))
  if(!rec)continue
  soil(t[0],t[1],t[5],t[6],t,rec)
 }
 for(const [id,p] of wells)if(p[4])soil((id%262144)*.01,Math.floor(id/262144)*.01,p[4]*.001,0x754c33,null,p)

 function soil(x,z,s,bark,tree,[a,base,w,d,,frame]){
  const c=cos(a),b=sin(a),street=!w
  let seed=imul(round(x*63),0x85ebca6b)^imul(round(z*61),0xc2b2ae35)
  const rnd=()=>((seed=imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pt=(u,v,y=0)=>[x+u*c-v*b,z+u*b+v*c,y]
  const near=tree?(tree[11]=[]):null
  if(street)w=d=.49+min(.304,.455*s)
  const ground=(u,v)=>site.level(x+u*c-v*b,z+u*b+v*c)
  let y=street?ground(0,0):base
  if(frame){
   const top=max(base+.046,ground(-w,-d)+.027,ground(-w,d)+.027,ground(w,-d)+.027,ground(w,d)+.027)
   // A shallow bevel belongs to the surround. The four short edges share
   // the same mitres, with a vertical return to the slab on both sides.
   const rim=(i,h,j,t)=>[...pt((j<2?-1:1)*(w+i),(j===0||j===3?1:-1)*(d+i),h),t,i]
   const bands=[[.091,-.007],[.091,top-.012],[.079,top],[0,top],[0,.001]]
   for(let i=0;i<4;i++){
    const j=(i+1)&3
    let back,front
    for(let m=0;m<5;m++){
     const [r,h]=bands[m],p=rim(r,h,i,0),q=rim(r,h,j,1)
     if(m)site.quad(back,p,q,front,[0,0x877e6e,0xe2dbc9,0xbcb5a6,0x877e6f][m],89,m,false)
     back=p;front=q
    }
   }
   y=top-.023
  }
  const n=12,peak=[x,z,y+.063+.104*s+.016*rnd()],lip=[],mid=[]
  const shade=tint(rnd()<.52?0x73583e:0x73513a,.88+.139*rnd())
  for(let i=0;i<n;i++){
   const f=i%3*2/3-1,U=i<3?1:i<6?-f:i<9?-1:f,V=i<3?f:i<6?1:i<9?-f:-1
   let u=w*U,v=d*V,h=y-.004
   if(street){
    // The raised shoulder is 14 cm wide. Terminate the soil inside its
    // vertical face, never on top of the dressed stone or the footway.
    const edge=site.cover(x+(u*c-v*b)*1.053,z+(u*b+v*c)*1.053)<0
    if(edge){
     const g=ground(U*(w-.075),V*(d-.075))
     u-=U*.113;v-=V*.113;h=min(.041,g-.014)
    }else{
     const scale=(.867+.178*rnd())/hypot(U,V)
     u*=scale;v*=scale;h=ground(u,v)-.009
    }
   }else if(!frame){
    u*=.983;v*=.983
   }
   const t=.599+.124*rnd()
   const p=pt(u,v,h)
   lip.push(p)
   const q=pt(u*t,v*t,y+.011+s*.043+.019*rnd())
   if(street)q[2]=max(q[2],site.level(q[0],q[1])+.014)
   mid.push(q)
  }
  for(let i=0;i<n;i++){
   const j=(i+1)%n
   site.tri(peak,mid[i],mid[j],tint(shade,.938+.165*rnd()),88,0,false)
   site.quad(mid[i],lip[i],lip[j],mid[j],tint(shade,.797+.234*rnd()),88,0,false)
  }
  // Horizontal root ends lie just inside the worn shoulder. Keep the tips
  // tucked into the soil and clear of the kerbstones and cycle wheels.
  const start=rnd()*n|0,N=s<.245?2:3
  for(let j=0;j<N;j++){
   const i=(start+j*n/N+(rnd()>.64?1:0))%n
   const end=lip[i],a=atan2(end[1]-z,end[0]-x),dx=cos(a),dz=sin(a)
   const w=min(.114,s*(.219+.058*rnd())),len=hypot(end[1]-z,end[0]-x)
   const toe=.792+.065*rnd(),dist=len*toe,t0=s*.35
   const rise=peak[2]+s*.169,drop=mid[i][2]+(end[2]-mid[i][2])*.612-w*.149
   const wood=tint(bark,.81+.102*rnd())
   if(near){
    const knee=t0+(dist-t0)*.638,bend=(rnd()-.5)*w*.479
    const p=[x+t0*dx,z+t0*dz,rise],q=[x+knee*dx+dz*bend,z+knee*dz-dx*bend,
      rise*.384+drop*.616],r=[x+dist*dx,z+dist*dz,drop]
    function strut([u,v,h],[m,n,k],size,tint){
     const du=m-u,dv=n-v,dh=k-h
     near.push((u+m)*.5,(v+n)*.5,(h+k)*.5,hypot(du,dv,dh)+size*.214,size,size,
      tint,overheadSteel,atan2(dh,hypot(du,dv)),atan2(-dv,du),0)
    }
    strut(p,q,w,wood)
    strut(q,r,w*.706,tint(wood,.94))
   }else{
    // The conifers and pollarded willows have no seasonal branch tile.
    const p=[x+dx*t0,z+dz*t0,rise],q=[x+dx*dist,z+dz*dist,drop+.027]
    for(const sign of [-1,1]){
     const u=dz*w*sign,v=-dx*w*sign
     site.tri(p,[p[0]+u,p[1]+v,y-.004],q,tint(wood,.96),88,0,false)
    }
   }
  }
  // Small tufts occupy only the shoulder of an existing pit. The seasonal
  // leaf material hides the blades in winter. Soil receives autumn litter.
  if(near&&rnd()<.79){
   const j=(start+2)%n
   const [u,v,h]=mid[j],a=rnd()*TAU
   for(let i=0;i<3;i++){
    const t=a+2.4*i,tilt=.36+.14*i,len=.068+.061*rnd()
    const reach=.016+sin(tilt)*len*.5
    near.push(u+cos(t)*reach,v-sin(t)*reach,h-.013+cos(tilt)*len*.5,
     .025,.019,len,i?0x768843:0x92a55b,i===1?39:38,-tilt,t,0)
   }
  }
 }
}
