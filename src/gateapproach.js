// Gate 2. The kerb, booth and inscription share the original 70° survey frame.
// Local +Z leads out to Songhu Road, X=5.779 centres the first pedestrian lane.
function jwGateApproach(){
 const [gx,gz,deg]=jwGates[1],angle=deg*rad,hold=seed
 seed=711219
 const ink=0x202b33,iron=0x384651,ivory=0xeee8d3,mid=1.616
 const lanes=[],trim=[],panes=[]
 function moving(lane,side,x,u,y,w,h,d,c,glass=false){
  const data=glass?panes:trim
  lane.parts.push({side,x,u,y,w,h,d,glass,i:data.length/11})
  data.push(x+u,lane.z,y,w,d,h,c,0,0,0,by.gate2.num)
 }
 function paving(){
  // Keep the weather-sensitive ground shader on the asphalt. Stop before
  // the painted crossings at either end of the entrance.
  rect(...dot(0,-2.58),9.37,17.99,'#686e77',A)
  rect(...dot(12.216,4.716),6.616,4.91,'#737779',A)
  B(6.727,-4.67,0,3.947,20.464,.106,0x91887e)
  const tiles=[0xbab2a4,0xc1baac,0xc5bfb3,0xb8b2a9]
  for(let j=0;j<5;j++){
   const x=5.151+j*.788
   for(let i=0;i<37;i++){
    // Flush with the eastern road where it crosses the end of the walk.
    const top=i<30?.132:i===30?.08:.038
    B(x,5.231-i*.682,i<30?.104:0,.777,.669,i<30?.028:top,tiles[(i*7+j*3+i*j)%4],6)
   }
   // The dropped kerb descends to street level in shallow pixel risers.
   for(let k=0;k<6;k++)B(x,5.666+k*.191,0,.778,.191,.124-k*.018,0xbfb8ab,6)
  }
  for(let i=0;i<24;i++){
   if(i===4)continue
   B(8.817,5.194-i*.985+(i===3?.026:0),0,.169,i===3?.919:.972,i<20?.187:i===20?.094:.041,0xc9c3b5,6)
  }
  B(8.817,.919,0,.169,.279,.187,0xc9c3b5,6)
  for(let k=0;k<4;k++)B(8.817,5.818+k*.258,0,.169,.255,.166-k*.029,0xbeb6a6,6)
  B(-5.815,-4.686,0,2.374,21.255,.106,0x928c80)
  for(let j=0;j<30;j++)for(let k=0;k<3;k++)B(-6.603+.789*k,-14.634+.69*j,.103,.777,.678,.029,tiles[(j*11+k*4)%3],6)
  for(let s of duo){
   for(let i=0;i<15;i++)B(s*4.646,i-9.5,0,.227,.982,.182,i%2?0xb3ad9f:0xbcb7ad,6)
   B(s*4.25,-1.788,0,.092,15.716,.023,0xe9e2c8,6)
  }
  for(let j=0;j<3;j++)B(0,-9+2.6*j,0,.112,1.452,.022,0xe4b047,6)
  for(let i=0;i<9;i++){
   const a=(i+.5)*PI/18
   B(-4.646-1.29*(1-cos(a)),5+1.29*sin(a),0,.228,.226,.179,0xc0b9ac,6,0,-a)
  }
  for(let i=0;i<7;i++)B(-6.44-i*.994,6.29,0,.985,.228,.177,0xb9b4a6,6)
  for(let z of [3.621,4.355]){
   B(3.803,z,0,.415,.698,.037,0x242a2c)
   for(let j=-4;j<=4;j++)B(3.803,z+j*.071,.036,.389,.023,.019,0x737b7b)
   for(let s of duo)B(3.803+.19*s,z,.036,.025,.703,.022,0x90918b)
  }
 }
 function pedestrian(x){
  const lane={x,z:mid,parts:[],dir:1,open:-1}
  lanes.push(lane)
  for(let s of duo){
   const u=x+.752*s,v=mid+s*.409,pivot=u-s*.153
   B(u,mid,.131,.294,1.494,.129,0x404c4b)
   B(u,mid,.248,.254,1.401,.865,0xb3bbb7)
   B(u,mid,.271,.259,1.408,.194,0x8a9894)
   B(u,mid,1.04,.268,1.434,.052,0x586768)
   B(u,mid,1.091,.289,1.457,.077,ink)
   B(u,mid,1.168,.244,1.391,.017,iron)
   for(let j of duo){
    const z=mid+j*.701
    B(u,z,.65,.192,.033,.329,0x243032)
    B(u,z+j*.024,.765,.026,.022,.135,0x60ffc2,71)
    for(let q of duo)for(let k=1;k<3;k++)B(u+.021*k*q,z+j*.024,.884-.022*k,.024,.021,.033,0x55ffba,71)
    B(u,z+j*.024,.673,.084,.016,.027,0x101519)
    for(let k=0;k<3;k++)B(u,z+j*.011,.292+.048*k,.156,.022,.013,0x374345)
    B(u,mid+j*.476,1.185,.167,.202,.019,ink)
    B(u,mid+j*.476,1.204,.093,.031,.013,0x559d8e)
   }
   // The displays on the two sides of each lane face opposite directions.
   for(let j=0;j<4;j++)B(u-s*.13,mid-.512+j*.343,.78,.029,.043,.085,ink)
   B(u,v,1.182,.068,.068,.252,ink)
   B(u,v,1.184,.129,.132,.052,ink)
   B(u,v,1.363,.239,.079,.326,0x18262b)
   B(u,v+.046*s,1.411,.194,.024,.248,0x3e5359)
   B(u,v+.061*s,1.524,.138,.014,.103,0x789ca4)
   B(u,v+.062*s,1.433,.154,.014,.023,0x66e6bc,71)
   B(u,v+.048*s,1.652,.038,.024,.018,0x070e16)
   B(pivot,mid,.308,.067,.068,.844,0x586263)
   for(let h of [.367,.987])B(pivot-s*.052,mid,h-.052,.187,.115,.105,iron)
   moving(lane,s,pivot,-s*.302,.705,.553,.727,.021,0x95c0be,true)
   for(let y of [.357,1.053,.817,.864])moving(lane,s,pivot,-s*.304,y,.556,.021,.026,0x708c89)
   moving(lane,s,pivot,-s*.573,.705,.021,.713,.026,0x63817f)
  }
 }
 function motors(){
  for(let s of duo){
   const x=s*4.27,z=s>0?.044:-2.034,lane={x,z:z+.291,parts:[],road:true,open:-1,dir:1}
   lanes.push(lane)
   B(x,z,0,.33,.449,1.193,0x9ca4a5)
   B(x,z,1.18,.342,.462,.091,iron)
   B(x,z+.228,.758,.264,.034,.261,0x42464a)
   B(x,z+.25,.884,.219,.023,.055,0xd55348,71)
   B(x,z+.228,.151,.229,.029,.311,0xb2b9b6)
   B(x,z-.08,1.266,.153,.11,.248,ink)
   B(x,z-.024,1.306,.117,.039,.143,0x364447)
   for(let j=0;j<3;j++)B(x,z+.224,.532+j*.072,.242,.026,.022,0x585e5e)
   const pitch=3.948/16
   for(let j=0;j<16;j++)moving(lane,s,x,-s*(j+.5)*pitch,.958,pitch,.092,.075,j%4===1?0xbd342e:ivory)
  }
  for(let i=0;i<5;i++){
   const z=-1.672+i*1.456
   B(.032,z,0,.251,.251,.096,0x222630)
   B(.032,z,.093,.104,.104,.716,0xc03029)
   for(let j=0;j<3;j++)B(.032,z,.471+j*.121,.118,.118,.055,ivory,6)
  }
  for(let [x,z] of [[4.15,2.4],[4.16,4.41],[-4.33,4.3]]){
   B(x,z,0,.415,.426,.084,0x182330)
   B(x,z,.084,.344,.338,.058,0x222c40)
   for(let j=0;j<8;j++){
    let w=.284-j*.036
    B(x,z,.142+j*.067,w,w,.067,j%2===0?0x203b64:0xf3eee5)
   }
   B(x,z+.104,.328,.128,.021,.147,0xe9f3ed)
   B(x,z+.121,.361,.088,.015,.049,0x355079)
  }
  for(let j=0;j<10;j++){
   const a=j/10,b=(j+1)/10
   overheadBar(4.15+.01*a,2.4+2.01*a,.584-.313*sin(PI*a),4.15+.01*b,2.4+2.01*b,.584-.313*sin(PI*b),.021,ivory)
  }
 }
 function kioskTrim(){
  // The guard house, number plate and stone are already built by jwEntrances.
  B(-9.145,-1.96,0,4.313,5.184,.241,0xbeb7a8,6)
  for(let z of [-.16,2.6])B(-9.073,z,3.179,4.826,.075,.173,iron)
  for(let j=0;j<2;j++){
   let x=-10.396+j*2.687
   B(x,1.365,3.155,.148,1.381,.058,0xebe9cc,4,.93)
   B(x,1.365,3.138,.214,1.513,.017,0xc2beb5)
  }
  B(-9.212,-4.337,.231,1.017,.12,2.187,iron)
  B(-9.212,-4.41,1.061,.837,.036,1.226,0x416582,3,.88)
  B(-9.212,-4.408,.337,.837,.038,.62,0x655346)
  B(-9.586,-4.465,.962,.035,.091,.244,0xb0b5a4)
  for(let x of [-4.91,-10.874]){
   B(x,1.46,0,.321,4.758,.189,0xbcb6a6)
   for(let i=0;i<6;i++)B(x,-.493+i*.787,.187,.322,.022,.012,0x847d70)
  }
 }
 function enclosure(s){
  const start=s<0?-11.07:16.509,z=s<0?0:1.44,span=21.87/6
  const u=start+3*s*span
  B(u,z,0,span*6,.387,.494,0x918d82)
  B(u,z,.494,span*6,.481,.084,0xc6b99e)
  for(let i=0;i<6;i++){
   const x=start+(i+.5)*span*s,p=x+s*span*.5
   if(i%2){
    B(p,z,0,.513,.553,2.462,0x9f5443,fired)
    B(p,z,.502,.575,.609,.086,0x9a7a66)
    B(p,z,2.452,.688,.719,.123,0xd4be9e,6)
    B(p,z,2.573,.542,.577,.071,0xc2b299,6)
   }else{
    B(p,z,.492,.114,.114,1.898,iron)
    B(p,z,2.367,.154,.147,.161,ink)
   }
   for(let y of [.641,.897,2.014,2.135])B(x,z,y,span,.055,.053,iron)
   for(let j=-8;j<=8;j++){
    const a=x+j*.196
    B(a,z,.551,.042,.042,1.701,iron)
    if(j%2===0)B(a,z,2.23,.081,.076,.118,ink)
   }
   if(!i){
    for(let j=0;j<8;j++){
     let t=j*PI/4
     B(x+.34*sin(t),z,1.475+.34*cos(t),.302,.116,.043,0x9b8255,overheadSteel,-t)
    }
    for(let d of duo)B(x+d*.093,z,1.342,.112,.114,.327,0xbd9967)
    B(x,z,1.422,.255,.114,.042,0xbd9967)
   }
  }
 }
 function lampPost(x,z){
  B(x,z,0,.256,.268,.493,iron)
  B(x,z,.473,.124,.124,2.513,iron)
  B(x,z,2.985,.384,.38,.093,iron)
  B(x,z,3.067,.347,.34,.337,0xffedb8,bulb,.86)
  B(x,z,3.399,.531,.534,.072,iron)
  B(x,z,3.471,.341,.342,.069,ink)
  const [u,v]=dot(x,z)
  lamps.push([u,3.224,v,5.08])
 }
 function bed(x,z,w,d){
  B(x,z,0,w,d,.236,0xbeb4a4,6)
  B(x,z,.235,w-.251,d-.251,.059,0x544632)
  const n=ceil(max(w,d)/.67)
  for(let i=0;i<n;i++){
   const u=x+(w>d?(i+.5-n*.5)*(w-.411)/n:0)
   const v=z+(d>w?(i+.5-n*.5)*(d-.411)/n:0)
   const h=.333+.152*ran(),shade=pick([0x42713a,0x477e41,0x5c7938,0x577838])
   B(u,v,.28,min(1.39,w-.54,w-2*abs(x-u)-.07),min(1.39,d-.362,d-2*abs(z-v)-.07),h,shade,2)
   B(u+.144*cos(i),v+.134*sin(i),.222+h,.704,.766,.136,tint(shade,1.146),2)
  }
  reserve(...dot(x,z),w,d,A)
 }
 function van(x,z,a){
  at(x,z,a,()=>{
   const chalk=0xdadcd5
   B(0,0,0,5.423,2.458,.045,0x898d8b,6)
   B(0,0,.201,4.282,1.554,.312,ink)
   B(0,0,.406,4.496,1.896,.701,chalk,6)
   B(.355,0,1.106,3.687,1.841,.678,0x415766)
   B(.455,0,1.772,3.487,1.83,.103,chalk,6)
   for(let j=0;j<4;j++)B(-1.749+.116*j,0,1.094+.166*j,.457,1.816,.169,0x536b79)
   for(let s of duo){
    B(.931,.935*s,1.098,2.329,.057,.664,chalk)
    B(.466,.969*s,.986,.188,.057,.063,iron)
    B(-.247,.947*s,.633,.032,.051,1.153,0x9fa4a1)
    B(-1.481,s*.97,1.12,.241,.255,.137,iron)
    B(-2.247,.653*s,.782,.061,.367,.206,ivory,6)
    B(2.237,.79*s,.653,.066,.224,.502,0xb23f3b)
    for(let u of [-1.423,1.426])at(u,s*.889,0,()=>jwWheel(0,.329,.214,0,true,false),.045)
   }
   B(-2.246,0,.573,.075,.825,.257,iron)
   for(let s of duo)B(2.253*s,0,.469,.057,.419,.146,0x386892)
  })
  reserve(...dot(x,z),5.63,2.73,A+a)
 }
 function avenue(){
  for(let s of duo){
   const right=s>0
   enclosure(s)
   lampPost(right?17.612:-12.062,2.468)
   bed(right?20.466:-14.576,right?2.831:1.43,5.127,1.483)
   for(let j=0;j<3;j++){
    const short=right&&j===2
    bed(right?10.742:-8.826,short?-12.538:-6.4-j*3.51,1.798,short?1.697:3.423)
    tree(s*((right?16.55:11)+3.7+j*3.87),-1.246-j*.719,9.23+j*.713,.23+.185*j,{planted:true,trunk:.591,crown:.869,clearance:.296})
   }
   for(let i=0;i<5;i++){
    const x=right?[11.04,11.34,11.08,11.468,10.939][i]:[-8.673,-8.763,-8.451,-8.147,-8.74][i]
    const z=right&&i===1?-12.543:right&&i===2?-21.54:-6.219-i*7.02
    // The last three trees on this side belong to the environment court.
    // Keep the opposite row on the original random sequence.
    const h=10.74+2.89*ran()
    if(!right&&i>=2){for(let n=0;n<(h>11?16:12);n++)ran();continue}
    tree(x,z,h,[.252,.36,.616,.48,.728][i],{planted:true,trunk:.485,crown:.966,clearance:.28})
   }
  }
  lampPost(9.578,-7.813)
  lampPost(-7.661,-15.639)
  lampPost(9.556,-24.275)
  // Leave both the sentry-box footpath and the fork into the eastern road clear.
  for(let [x,z,n,a,base] of [[-6.938,-11.781,4,.217,.132],[6.73,-23.5,2,1.056,.049]]){
   const across=a>1,w=across?1.298:2.08,d=across?4.062:3.581
   if(base<.1)B(x,z,0,w,d,base,0x949594,6)
   else B(-7.455,z,0,.913,d,base,0xadaba0,6)
   reserve(...dot(x,z),w+.276,d+.257,A)
   for(let j=0;j<n;j++){
    const t=(j-(n-1)*.5)*(across?2.027:.792)
    parkJW(x,z+t,base,a+.062*sin(j+1),j+1,false,-1,false)
   }
  }
  van(6.4,-37.753,.032)
 }
 at(gx,gz,angle,()=>{
  paving()
  own('gate2',()=>{kioskTrim();pedestrian(5.779);pedestrian(7.674);motors()})
  avenue()
  reserve(...dot(0,-5.387),24.612,25.219,A)
 })
 seed=hold
 // Only two dynamic draws, shared by both vehicle arms and all four glazed wings.
 const metal=blocksMesh(trim),glass=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.295,depthWrite:false}),panes.length/11)
 for(let m of [metal,glass]){
  m.position.set(gx,0,gz);m.rotation.y=angle
  m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  m.layers.set(1);m.frustumCulled=true
  m.boundingSphere=new T.Sphere(V(2,1.8,0),8.76)
  world.add(m)
 }
 current.eastEntry={gx,gz,c:cos(angle),s:sin(angle),metal,glass,lanes}
 jwMoveEntrance()
}
function jwMoveEntrance(){
 const q=current.eastEntry
 if(!q)return
 const {gx,gz,c,s,metal,glass,lanes}=q
 const eye=walkState&&!walkState.skyLook&&walkCam.position.y<5.8?walkState:null
 const dx=eye?eye.x-gx:0,dz=eye?eye.z-gz:0
 const x=dx*c-dz*s,z=dx*s+dz*c
 let updateMetal=false,updateGlass=false
 for(const lane of lanes){
  const v=z-lane.z,side=lane.x>0?1:-1
  const reach=lane.road?min((7.38-abs(v))/5.64,(side*x+.586)/.631,(4.763-side*x)/.713):min((3.358-abs(v))/2.18,(.939-abs(x-lane.x))/.253)
  const t=eye?ease(clamp(reach,0,1)):0
  if(t===lane.open)continue
  // A leaf always swings away from an approaching visitor. Keep the sign
  // until it closes to avoid reversing the motion at the centre line.
  if(lane.open<=0&&t>0)lane.dir=v<0?-1:1
  lane.open=t
  const theta=(lane.road?1.121+t*75.83:lane.dir*t*88.312)*rad
  const a=cos(theta),b=sin(theta)
  for(let p of lane.parts){
   const {w,h,d,u}=p,r=-p.side*b
   if(lane.road)mat4.set(w*a,-h*r,0,p.x+u*a,w*r,h*a,0,p.y+u*r,0,0,d,lane.z,0,0,0,1)
   else mat4.set(w*a,0,d*r,p.x+u*a,0,h,0,p.y,-w*r,0,d*a,lane.z-u*r,0,0,0,1)
   if(p.glass){glass.setMatrixAt(p.i,mat4);updateGlass=true}
   else{metal.setMatrixAt(p.i,mat4);updateMetal=true}
  }
 }
 if(updateMetal)metal.instanceMatrix.needsUpdate=true
 if(updateGlass)glass.instanceMatrix.needsUpdate=true
 glass.material.color.setRGB(.461,.683,.667).multiplyScalar(1-.723*uni.night.value)
}
