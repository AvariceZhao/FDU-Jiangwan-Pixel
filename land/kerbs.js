// The gutter, riser, chamfer and back of a kerb are distinct faces. Station
// numbers run along the road, so stone joints turn through the bend together.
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
   B(x,z,.003,2.86,.144,.009,0xe8ba58,6,-48,-Math.atan2(s,c))
  })
 }
 const cuts=[[-.275,.009],[0,.011],[0,.122],[.016,.138],[.18,.138],[.18,.112],[1.06,.088],[1.72,-.002]]
 const palette=[0x948f84,0x9f9a8e,0xd7d2c6,0xc5bfb2,0x8d8573,0xc4baa8,0x988f80].map(rgb)
 const f=facets
 // A deep verge can reach an intersecting street even after the roadside
 // face has tapered. Clip its two shoulder strips at the neighbouring lane,
 // keeping the front bevel, the gutter and the walking surface in register.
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
 const returns=[
  [142,-1,94.91664,143,87.83851],[142,1,95.65762,143,-92.52079],
  [162,1,-3.77313,161,88.96245],[162,-1,-3.734,161,-94.56588],
  // Side, height at each tangent, back width, two tangent lengths and samples.
  [49,-1,-3.62,46,109.18,[-1,.816,1,.35,5.36,5.45,14,.575]],
  [49, 1,-3.61,46,118.307,[1,.76,.76,.183,.179,.184,5]],
  [49, 1,135.42,50,-20.32,[1,.816,.816,.226,.51,.54,8]],
  [50,-1,-4.92,45,163.61,[-1,.816,1,.27,.47,.51,6]],
  [49,-1,156.11,45,-170.93,[-1,.816,1,.27,.73,.57,6]],
  [50, 1,76.46,48,45.68,[-1,.816,1,.197,.45,.62,6]],
  [50,-1,66.13,48,-53.42,[-1,.49,.49,.183,.87,.62,6]]
 ]
 function turn(row,id,side){
  if(!returns.some(([spur,edge,,main,,profile])=>id===spur&&side===edge||id===main&&side===(profile?.[0]??1)))return [row]
  const spans=[]
  let tail=row
  for(const pair of returns){
   const [spur,edge,a,main,b,profile]=pair
   const at=id===spur&&side===edge?a:id===main&&side===(profile?.[0]??1)?b:0
   if(!at)continue
   const m=abs(at),j=row.findIndex(p=>p.m>=m),p=row[j-1],q=row[j]
   const t=(m-p.m)/(q.m-p.m),h=profile?profile[id===spur?1:2]:id===spur?.74:1
   const limit=profile?.[3]??.44
   const end={m,h,grass:true,bend:true,limit}
   for(const k of ['x','z','rx','rz'])end[k]=p[k]+t*(q[k]-p[k])
   if(at>0){
    spans.push([...tail.filter(u=>u.m<m),end])
    tail=[]
   }else tail=[end,...row.slice(j)]
   for(const u of row){
    const d=abs(u.m-m)
    if(d<1.54+.483)u.bend=true
    if(d>=1.54)continue
    u.h=h
    u.limit=min(u.limit,limit+.86*d)
   }
   pair[id===spur?'from':'to']=end
  }
  if(tail.length)spans.push(tail)
  return spans
 }
 // The north fork and bends have unequal lane widths. Fit both tangent
 // lengths independently and turn the stone section with the curve.
 function northReturn(p,q,side,profile){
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
   if(bank&&t<.5)next.limit+=bank*sin(2*t*Math.PI)**2
   m+=hypot(next.x-prev.x,next.z-prev.z)
   next.m=m
   emit(prev,next,side,true,max(prev.limit,next.limit))
   prev=next
  }
 }
 function fillets(){
  for(const pair of returns){
   const [,edge,a,,,profile]=pair,{from:p,to:q}=pair
   const side=edge*Math.sign(a)
   if(profile){northReturn(p,q,side,profile);continue}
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
    emit(prev,next,side,true,.44)
    prev=next
   }
  }
 }
 function emit(p,q,side,grass,reach=1.72){
  const dx=q.x-p.x,dz=q.z-p.z,l=hypot(dx,dz)
  if(l<.012)return
  const tx=dx/l,tz=dz/l,nx=-tz*side,nz=tx*side
  const a=p.rx*tx+p.rz*tz,b=q.rx*tx+q.rz*tz
  if(l+reach*(b-a)<.007)return
  const datum={x:p.x,z:p.z,tx,tz,nx,nz,a,b,l,h0:p.h,h1:q.h,w0:p.limit,w1:q.limit}
  index(edgeIndex,p.x,p.z,q.x,q.z,1.83,datum)
  for(let i=0;i<7;i++){
   const [u,y]=cuts[i],[v,h]=cuts[i+1],rim=i>=5&&grass&&max(p.limit,q.limit)>.19
   const w=(v-u)*(i<5?1:(p.limit+q.limit-.36)/3.08),dy=(h-y)*.5*(p.h+q.h),len=hypot(w,dy)||1
   const m0=-nx*dy/len,m1=w/len,m2=-nz*dy/len
   const [r,g,b]=palette[i],base=f.p.length/3
   function end(k,s,t){
    const span=s<=.18?s:.18+(s-.18)*(k.limit-.18)/1.54
    f.p.push(k.x+k.rx*span,k.h*t,k.z+k.rz*span)
    f.n.push(m0,m1,m2)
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
 function trim(row,id,side,w){
  const arch=id===10||id===11,physics=(id===73||id===2)&&side===1
  if(!arch&&!physics&&!(id===1&&side===-1))return [row]
  const [start,end]=physics?(id===73?[19.42,32.448]:[-32.448,-19.42]):id===10?[-48,30.84]:arch?[-12,12]:[-13.3,13.3]
  const station=p=>physics?(id===73?-1:1)*jwLocal(p.x,p.z,1038.295,485.641,id===73?-35.821:-15.779)[1]:arch?jwLocal(p.x-p.rx*w/2,p.z-p.rz*w/2,793.194,662.402,21.099)[id===10?1:0]:jwLocal(p.x,p.z,1142.45,358.41,-7)[0]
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
     if(m>62)p.compact=true
    }else{
     if(m<27)width=.24+.21*max(0,m-19.85)
     if(m>75)width=.183
     if(m>76.7)p.h=0
    }
   }else if(id===107){
    // Do not run a gutter through the two abutments or along the water.
    width=.183
    if(side<0)inset=.119*max(0,min(1,(15-m)/3))
    if(side<0?m>34:m>29&&m<53||m>100)p.h=0
   }else if(id===108){
    if(side<0){
     if(m<6.7)width=.183
     if(m<5.62||m>=51)p.h=0
     if(m>43)width=.42
     if(m>47)p.compact=true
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
 function lay(id,w,ps,side){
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
    row.push({x,z,rx,rz,m:m+l*t,h:ok?1:0,grass:((id>=192&&id<=194||id===182&&x<294.5)&&nz>0)||jwGrass(x+nx*1.59,z+nz*1.59)||jwGrass(x+nx*2.062,z+nz*2.062),bend:k===0||end})
   }
   m+=l
  }
  if(id===120){
   for(let q of row)if(row[row.length-1].m-q.m<1.62)q.h=1
   ;(current.libraryEdges??=[]).push(row.filter(q=>q.bend).map(q=>[q.x,q.z]))
  }
  for(const section of trim(row,id,side,w)){
   shoulder(section,id)
   // Lower both sides of the approaches to the stone aprons. Use the actual
   // cut of the back slope so walks and driveways share the same transition.
   if(watersideLane(id))for(const p of section)if(p.h)p.h=p.limit<.4?.16:.74
   if(northDrive(id))northVerge(section,id,side)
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
   if(p.h>0||prev.h>0)emit(prev,p,side,prev.grass,p.compact?max(p.limit,prev.limit):1.72)
   prev=p
  }
 }
 for(let i=0;i<lanes.length;i++){
  const [t,w,p]=lanes[i]
  if(t!==1||w<4.56&&!watersideLane(i)&&!northDrive(i)||i>=231&&i<=236)continue
  if(lanes[i][3])centre(i,p)
  if(i===179)continue
  for(let s of [-1,1])lay(i,w,p,s)
 }
 fillets()
 current.courtOpenings=null
 current.kerbIndex=edgeIndex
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
  if(t<0||t>1)continue
  const limit=e.w0+(e.w1-e.w0)*t
  if(d>limit)continue
  const s=d<=.18?d:.18+(d-.18)*1.54/(limit-.18)
  const h=s<0?.011+.002*s/.275:s<.016?.122+s:s<.18?.138:
    s<1.06?.112-(s-.18)*.024/.88:.088-(s-1.06)*.09/.66
  y=Math.max(y,h*(e.h0+t*(e.h1-e.h0)))
 }
 return y
}
