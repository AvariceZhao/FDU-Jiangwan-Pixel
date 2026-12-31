
// Small swimming groups at the Shaohua quay and the Moon Lake timber lookout.
// Their paths are in open water, clear of the moorings and the stair landings.
function setupWaterlife(){
 if(flat||!current||current.waterlife)return
 const blocks=[],birds=[]
 // Model coordinates in centimetres. The bill points along local +X.
 function box(x,y,z,w,h,d,c,k=0,a=0){
  blocks.push(x*.01,z*.01,y*.01,w*.01,d*.01,h*.01,c,k,0,a,0)
 }
 const end=()=>blocks.length/11
 function bird(type,phase,side,scale){
  const male=type===0,chick=type>=2
  const belly=male?0xdad7c7:chick?0xffdda0:0xd6a66b
  const breast=male?0x965129:chick?0xffdd76:0xbe8f57
  const shoulder=male?0xa6ada6:chick?0xc98b3e:0x875036
  const dark=male?0x293639:chick?0x84512c:0x5b3728
  const face=male?0x107364:chick?0xffdf73:0xefbc7c
  const crown=male?0x0e554b:chick?0xa86937:0x6e402c
  const b={phase,side,scale,chick,seed:type*2.07+.43,start:end()}
  birds.push(b)
  // Rounded stern, pale flanks and a chest raised clear of the waterline.
  box(-2,3.4,0,44,8.6,14.2,belly)
  box(-2,4.1,0,39.6,8.83,18.2,belly)
  box(-2,6.95,0,34,9.6,20.7,belly)
  box(-1,4.47,0,28,6.15,22.46,belly)
  box(-2,2.1,0,31.4,3.21,20.8,male?0xada99c:0xa4774a)
  box(12,10,0,16.8,11.1,16.5,breast)
  box(16.9,7,0,9.4,9.1,12.8,breast)
  box(13.5,15.2,0,10.1,5.7,11,breast)
  box(-6,11,0,31,6.8,17.7,shoulder)
  box(-5.2,14.4,0,24,3.7,12.6,male?0x77786c:dark)
  box(-22.2,9.1,0,8.8,6.1,12,dark)
  box(-25.7,10.9,0,6.5,3.5,9.6,male?0xf3f1dd:shoulder)
  box(-28.1,12.7,0,4.9,2.5,7.1,dark)
  if(male)box(-24.9,14,0,2.9,4.5,4.3,0x233036)
  for(let s of [-1,1]){
   box(-6.1,9.1,10.26*s,23,5.9,2.5,shoulder)
   box(-1.9,8.37,11.45*s,14.5,4.16,.6,shoulder)
   box(-8.5,6.86,11.6*s,9.77,2.51,.45,shoulder)
   box(-9.7,11.9,9.6*s,23,3.3,2.36,male?0xbab6a1:breast)
   box(-18.7,9.2,8.6*s,9.8,3.5,1.91,dark)
   box(-17.3,10.1,10*s,9.2,2.7,1.64,dark)
   box(8.9,7.1,10.8*s,4.7,3.26,1.2,male?0xc6c2ae:breast)
   box(11.7,6.53,10.1*s,2.4,3.78,.91,male?0xd0cdbc:0xdaa457)
   if(!chick){
    // White piping above and below the blue speculum.
    box(-13.4,8.9,11.48*s,8.9,3.36,.63,0xf4ede0)
    box(-13.8,8.84,11.82*s,8,1.99,.56,male?0x2d55ac:0x455184)
    box(-13.8,10.8,11.48*s,8,.62,.51,dark)
    for(let j=0;j<3;j++)box(-9.3+j*4.5,4.84-j*.53,11.42*s,2.45,.72,.46,male?0xc3bdaa:0xb5804e)
    box(-14.1,13.74,7.46*s,12.5,1.31,1.92,dark)
    for(let i=0;i<3;i++){
     box(-4.9+4.3*i,11.6-i*.92,11.75*s,2.87,1.4,.36,male?0xd8d6c8:0xe2b879)
     box(-6.4+3.7*i,13.2,7.18*s,2.38,1.5,3.7,male?0x85887a:0xb27e42)
    }
   }else{
    box(-2.2,10.1,11.4*s,9.3,4.6,.63,0xffdf7a)
    box(-11,13.4,7.84*s,9,2.1,2.44,0xf8cd67)
   }
  }
  b.head=end()
  // A short pivot at the base of the neck lets the bird drink and look around.
  box(14.7,18.4,0,8.9,5.1,10,male?0xf7eece:face)
  box(15.3,21.6,0,9.78,5.9,10.48,male?0x0a584f:face)
  box(18.2,25.8,0,13.1,9.53,12.7,face)
  box(18.6,22.31,0,10.9,4.05,11.62,face)
  box(17.3,30.62,0,10.4,3.41,10.6,crown)
  box(18.5,32.13,0,7.6,1.31,8.9,male?0x126a5b:crown)
  box(24,25.6,0,2.8,6.87,9.2,face)
  for(let s of [-1,1]){
   box(18.5,25.2,s*6.32,9.7,5.4,1.06,male?0x0c6258:face)
   if(!male){
    box(16.1,26.6,s*6.83,7.3,1.97,.63,crown)
    box(16.8,28.6,s*6.45,9.5,1.57,.76,0xffe4ae)
   }else box(15.3,23.7,6.84*s,4.4,1.38,.37,0x288475)
   box(20.8,26.75,6.99*s,2.15,2.01,.86,0x231a1c)
   box(21.3,27.21,7.46*s,.64,.64,.14,0xfffcee)
  }
  box(28.13,23.9,0,8.3,2.83,6.3,male?0xffbd2b:0xe58537)
  box(29.06,22.3,0,7.88,.93,5.83,0x915832)
  box(32.43,23.44,0,1.66,1.9,4.94,male?0xd9931e:dark)
  box(33.15,23.82,0,.86,.94,1.62,dark)
  for(let s of [-1,1])box(27.14,25.37,1.92*s,1.07,.3,.62,0x764125)
  b.line=end()
  // Contact at the meniscus. Thin strips are water material, so the wakes
  // take their colour from the same light and snow as the surrounding lake.
  box(-2.9,.37,0,48.5,.11,10.5,0x43a9ad,7)
  box(-2.2,.44,0,45.2,.11,16.4,0x41969a,7)
  box(-1.6,.51,0,38.3,.11,21.1,0x358d8d,7)
  box(-2.5,.58,0,31,.11,23.7,0x3a989b,7)
  box(-.5,.65,0,25,.11,25.6,0x45a5ab,7)
  box(-2,.72,0,37,.11,19.2,0x255e68,7)
  function crest(x,z,u,v,w,c){
   box((x+u)/2,1.03,(z+v)/2,hypot(u-x,v-z),.52,w,c,7,atan2(z-v,u-x))
  }
  for(let s of [-1,1]){
   crest(22.2,5.2*s,12.3,11*s,.91,0xb7dcd0)
   crest(10.5,11.5*s,4.8,12.4*s,1.18,0xc4edd6)
   crest(2.8,12.5*s,-9,13.6*s,1.13,0xafdccd)
  }
  b.trail=end()
  for(let s of [-1,1]){
   crest(-11,13.4*s,-25,16.8*s,1.56,0xc2eee1)
   crest(-27.6,17.4*s,-44.1,22.1*s,1.79,0x99ddd7)
   crest(-48.1,23.4*s,-58.2,26.8*s,1.35,0x94d4d1)
   crest(-64.5,29.1*s,-81.2,34.4*s,1.27,0x81cdce)
   crest(-39.7,9.9*s,-55.1,13.3*s,1.1,0x79c3c5)
  }
  b.end=end()
 }
 bird(0,.105,-.14,1.03)
 bird(1,-.271,.32,.95)
 bird(2,-.577,.19,.529)
 bird(3,-.704,.61,.493)
 const mesh=blocksMesh(blocks)
 const state=current.waterlife={mesh,birds,source:mesh.instanceMatrix.array.slice(),
  body:new T.Matrix4(),head:new T.Matrix4(),tilt:new T.Matrix4(),pivot:new T.Matrix4().makeTranslation(-.142,-.169,0),
  contact:new T.Matrix4(),trail:new T.Matrix4(),local:new T.Matrix4(),out:new T.Matrix4(),count:0,
  tracks:[
   {x:1051.9,z:695.62,heading:-.39,a:3.34,b:2.12,speed:.079},
   {x:755.86,z:987.93,heading:-2.284,a:3.67,b:2.18,speed:.071}
  ]}
 mesh.name='日月湖 · 游鸭'
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.layers.set(1)
 mesh.visible=false
 mesh.frustumCulled=true
 mesh.boundingSphere=new T.Sphere(V(),5.7)
 // Exclude moving birds from the cached reflection, including the tiny crests.
 mesh.onBeforeRender=(r,s,c)=>{mesh.count=c===camera||c===walkCam?state.count:0}
 mesh.onAfterRender=()=>{mesh.count=state.count}
 world.add(mesh)
 if(current.swanReach)state.swim=jwSwanFlock(state,current.swanReach)
}
// Two swans stay between the landing ramp and the Sun Lake bank. The
// swimming pair shares one draw call and the ducks' matrix scratch space.
function jwSwanFlock(q,reach){
 const parts=[],ranges=[]
 const size=()=>parts.length/11
 function box(x,y,z,w,h,d,c,kind=6,tilt=0,heading=0){
  parts.push(x,z,y,w,d,h,c,kind,tilt,heading,0)
 }
 function bird(i){
  const body=i?0x24242c:0x202126,wing=i?0x363640:0x303139,dark=0x16171b
  const first=size()
  // Low hull, rounded breast and upturned, scalloped inner wing feathers.
  box(-.021,.023,0,.748,.122,.327,body)
  box(-.027,.069,0,.663,.165,.401,body)
  box(-.045,.131,0,.574,.101,.341,wing)
  box(.221,.146,0,.174,.12,.319,body,overheadSteel,.379)
  box(.305,.069,0,.137,.133,.219,dark,overheadSteel,-.235)
  box(-.041,.182,0,.484,.086,.344,body)
  box(.252,.106,0,.183,.185,.298,body)
  box(.311,.128,0,.143,.148,.183,dark)
  box(.253,.199,0,.11,.103,.18,body)
  box(-.352,.127,0,.186,.096,.209,dark,overheadSteel,-.18)
  box(-.428,.168,0,.113,.065,.136,body,overheadSteel,-.294)
  for(const s of duo){
   box(-.014,.094,.191*s,.393,.106,.061,wing)
   box(-.014,.061,.216*s,.258,.059,.016,0x28282f)
   box(.176,.139,.174*s,.152,.061,.059,body,overheadSteel,.275,-s*.226)
   box(-.109,.146,.172*s,.345,.07,.061,body)
   for(let k=0;k<4;k++){
    const x=-.251+k*.093,y=.186-.023*k
    box(x,y,.168*s,.145,.054,.052,k%2?0x40414a:wing,overheadSteel,-.348)
    box(x+.018,y+.053,.124*s,.126,.063,.064,k%2?0x292b32:wing,overheadSteel,-.53)
    box(x-.035,y+.083,.115*s,.078,.044,.047,k%2?wing:body,overheadSteel,-.79)
   }
  }
  const neck=size()
  const knots=[[.234,.167,.154],[.286,.25,.133],[.362,.334,.11],[.396,.43,.097],
    [.378,.518,.094],[.331,.609,.085],[.316,.695,.081],[.325,.773,.078],
    [.374,.836,.075],[.438,.85,.087]]
  for(let j=1;j<knots.length;j++){
   const [x,y,r]=knots[j-1],[u,v,w]=knots[j],g=(r+w)*.5
   box((x+u)*.5,(y+v)*.5,0,hypot(u-x,v-y)+.032,g,g,body,overheadSteel,atan2(v-y,u-x))
  }
  box(.448,.852,0,.13,.108,.112,body)
  box(.443,.904,0,.093,.031,.094,body)
  box(.489,.839,0,.062,.074,.097,dark)
  for(const s of duo){
   box(.457,.852,s*.054,.102,.079,.017,body)
   box(.471,.868,s*.064,.023,.019,.009,0x6b342d)
   box(.473,.869,s*.069,.014,.014,.004,0x100f0e)
   box(.477,.872,s*.071,.006,.005,.003,0xf6e6c3)
  }
  // Scarlet bill with a conspicuous pale subterminal band.
  box(.539,.824,0,.09,.047,.069,0xc73d29,overheadSteel,-.377)
  box(.575,.803,0,.081,.036,.063,0xe04b34,overheadSteel,-.242)
  box(.607,.799,0,.022,.037,.064,0xffe7d1,overheadSteel,-.229)
  box(.627,.794,0,.023,.029,.052,0xe05036,overheadSteel,-.207)
  const wake=size()
  // Waterline ripples remain horizontal while the body rises and falls.
  box(-.023,.003,0,.828,.001,.237,0x459f9d,7)
  box(-.015,.004,0,.713,.001,.368,0x358d8d,7)
  box(-.021,.005,0,.609,.001,.431,0x318686,7)
  box(-.017,.006,0,.516,.001,.454,0x318385,7)
  box(-.009,.007,0,.369,.001,.473,0x368d91,7)
  box(-.021,.008,0,.597,.001,.413,0x245d64,7)
  function crest(x,z,u,v,c){
   box((x+u)*.5,.013,(z+v)*.5,hypot(u-x,v-z),.004,.013,c,7,0,atan2(z-v,u-x))
  }
  for(const s of duo){
   crest(.35,.099*s,.211,.209*s,0xadd7d7)
   crest(.2,.215*s,.023,.247*s,0xd3e7dc)
   crest(-.039,.248*s,-.234,.266*s,0xb7dad3)
   crest(-.268,.269*s,-.582,.342*s,0x8bc6c4)
   crest(-.686,.363*s,-.866,.406*s,0x9fd3cc)
   crest(-.923,.407*s,-1.079,.446*s,0x8bc3c1)
   crest(-.395,.211*s,-.492,.22*s,0x9bcfca)
  }
  ranges.push({first,neck,wake,end:size()})
 }
 bird(0)
 bird(1)
 const mesh=blocksMesh(parts),source=mesh.instanceMatrix.array.slice()
 // Preserve the birds’ plumage in snow. Pitched feathers use the
 // normal brace matrix, but should not inherit its snow finish.
 const tones=mesh.geometry.getAttribute('tone')
 for(const {first,wake} of ranges)for(let i=first;i<wake;i++)tones.setW(i,0)
 const pivot=new T.Matrix4().makeTranslation(-.234,-.167,0)
 mesh.name='日湖 · 黑天鹅'
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.layers.set(1)
 mesh.visible=false
 mesh.position.set(reach.x,jwLakeY,reach.z)
 mesh.rotation.y=reach.yaw
 mesh.boundingSphere=new T.Sphere(V(0,.26,3.417),4.6)
 // Do not bake a swimming bird into a cached water reflection or shadow.
 const count=mesh.count
 mesh.onBeforeRender=(r,s,c)=>{mesh.count=c===camera||c===walkCam?count:0}
 mesh.onAfterRender=()=>{mesh.count=count}
 world.add(mesh)
 const {contact,body,head,tilt,local,out}=q
 function group(from,to,frame){
  for(let j=from;j<to;j++){
   local.fromArray(source,j*16)
   mesh.setMatrixAt(j,out.multiplyMatrices(frame,local))
  }
 }
 let last=-1
 return t=>{
  const eye=walkState?walkCam.position:view
  if((walkState?walkCam.far>800:view.span>140)||
     (eye.x-reach.x)**2+(eye.z-reach.z)**2>(walkState?82:view.span*1.29+7)**2){
   mesh.visible=false
   return
  }
  mesh.visible=true
  if(last===t)return
  last=t
  const phase=t*.071+.064*sin(t*.147)-.29
  for(let i=0;i<2;i++){
   const h=phase-i*1.212+.021*cos(t*.28+i)
   const s=sin(h),c=cos(h),x=3.203*s,z=3.415+1.013*c
   const yaw=atan2(1.013*s,3.203*c)
   contact.makeRotationY(yaw).setPosition(x,0,z)
   const wave=.007*sin(t*2.39+i*2.111)+.004*cos(t*1.571+x)
   body.copy(contact).setPosition(x,wave,z)
   const turn=.171*sin(t*.923+i*3.1)+.148*cos(.514*t+i)
   const dip=clamp((cos(t*.323+i*2.81-1.537)-.905)/.095,0,1)
   head.makeRotationY(turn).multiply(tilt.makeRotationZ(.042*sin(t*1.287+i)-1.256*dip*dip))
   head.setPosition(.234,.167,0).multiply(pivot).premultiply(body)
   const r=ranges[i]
   group(r.first,r.neck,body)
   group(r.neck,r.wake,head)
   group(r.wake,r.end,contact)
  }
  mesh.instanceMatrix.needsUpdate=true
 }
}
function jwWaterlife(t){
 const q=current?.waterlife
 if(!q)return
 if(q.swim)q.swim(reduce?0:t)
 const {mesh,birds,tracks,body,head,tilt,pivot,contact,trail,local,out,source}=q
 const eye=walkState?walkCam.position:view
 if(walkState?walkCam.far>800:view.span>140){mesh.visible=false;return}
 const i=eye.z>845?1:0,p=tracks[i]
 if((eye.x-p.x)**2+(eye.z-p.z)**2>(walkState?88:view.span*1.29+7)**2){mesh.visible=false;return}
 mesh.visible=true
 mesh.position.set(p.x,jwLakeY,p.z)
 const n=i===1&&season<2?4:2
 q.count=mesh.count=birds[n-1].end
 if(reduce)t=0
 if(q.last===t&&q.lake===i&&q.size===n)return
 q.last=t;q.lake=i;q.size=n
 const f=t*p.speed+.062*sin(t*.156),u=cos(p.heading),v=sin(p.heading)
 function group(from,to,frame){
  for(let j=from;j<to;j++){
   local.fromArray(source,j*16)
   mesh.setMatrixAt(j,out.multiplyMatrices(frame,local))
  }
 }
 for(let j=0;j<n;j++){
  const bird=birds[j],{seed,phase,side,scale}=bird
  const a=p.a+side,b=p.b+side,speed=bird.chick?1.38:1
  const h=f+phase+.032*sin(t*.331+seed),s=sin(h),c=cos(h)
  const x=a*s*u-b*c*v,z=a*s*v+b*c*u
  const yaw=atan2(b*s*u-a*c*v,a*c*u+b*s*v)
  const wave=sin(t*2.66*speed+seed),bob=(.006*wave+.004*cos(t*1.7+seed))*scale
  contact.makeRotationY(yaw).setPosition(x,0,z)
  const m=contact.elements
  for(let k of [0,2,5,8,10])m[k]*=scale
  body.copy(contact).setPosition(x,bob,z)
  m[5]=1
  const dip=clamp((cos(t*.374+seed)-.963)*27,0,1)
  const turn=.19*sin(t*.72+seed)+.124*cos(t*1.85+seed)
  head.makeRotationY(turn).multiply(tilt.makeRotationZ(.041*wave-1.073*dip*dip))
  head.setPosition(.142,.169,0).multiply(pivot).premultiply(body)
  trail.copy(contact)
  const reach=.893+.099*sin(t*2.214*speed+seed)+.066*abs(c)
  trail.elements[0]*=reach;trail.elements[2]*=reach
  group(bird.start,bird.head,body)
  group(bird.head,bird.line,head)
  group(bird.line,bird.trail,contact)
  group(bird.trail,bird.end,trail)
 }
 mesh.instanceMatrix.needsUpdate=true
}

