// Shallow collars follow the surveyed ground. The near pieces travel with
// the tree tile, so neither a close-up nor a season change adds a draw.
function jwGroundFlora(site){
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
  if(town||wall||abs(groundY)>.02||h<4||s<.19||!onCampus(x,z)||!jwGrass(x,z,.52))continue
  let state=imul(round(x*79),0x85ebca6b)^imul(round(z*79),0xc2b2ae35)
  const rnd=()=>((state=imul(state,1664525)+1013904223>>>0)/4294967296)
  // Keep the interiors of groves sparse. A threshold per tree means a new
  // planting does not change the distribution further along the avenue.
  const verge=!jwGrass(x,z,3.9)
  if(rnd()>(verge?.91:.236))continue
  let r=min(.96,.163+s*1.21)
  if(!jwGrass(x,z,r+.12))r=.483
  if(r<s*.91||reserved(x,z,r+.22)||finish(x,z,r)<0)continue
  const y=site.level(x,z),a=TAU*rnd(),n=7+(rnd()*3|0)
  const soil=tint(rnd()<.37?0x886445:0x78573c,.91+.16*rnd())
  const rise=(.055+s*.159)*(.87+.36*rnd())
  const peak=[x,z,y+rise],ring=[]
  // A worn patch on the near side and an uneven, lower tail on the other.
  // Bury the edge by a few millimetres rather than adding a vertical skirt.
  for(let i=0;i<n;i++){
   const t=a+(i+.31*(rnd()-.5))*TAU/n,d=r*(.786+.147*rnd()+.065*cos(t-a))
   const u=x+cos(t)*d,v=z+sin(t)*d
   ring.push([u,v,site.level(u,v)-.007])
  }
  for(let i=0;i<n;i++)site.tri(peak,ring[i],ring[(i+1)%n],tint(soil,.93+.131*rnd()),88,0,false)

  const near=tree[11]=[]
  const roots=h>7.5?3:2
  for(let i=0;i<roots;i++){
   const t=a+i*TAU/roots+.67*(rnd()-.5),dx=cos(t),dz=sin(t)
   const d=r*(.64+.214*rnd()),g=min(.162,s*(.19+.09*rnd()))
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
 // Include the raised planting collars as masks even though only trees
 // rooted in unbuilt ground receive the general soil and buttress pass.
 for(const t of current.groveTrees||[])if(!t[9]&&abs(t[8])<.4){
  const r=min(.96,.163+t[5]*1.21)
  index([t[0],t[1],r],r+.3,r+.3)
 }
 current.meadow=jwMeadow(site.level,reserved,finish)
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
