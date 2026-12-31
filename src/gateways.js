// Quayside twin gate, six numbered entrances and two entrances to the residence park.
// The two iron leaves turn around real hinges, so a visitor can walk through from either side.
function jwEntrances(){
 const creamStone=0xe6c79b,highlight=0xffebc2,sill=0xb49172,brown=0x61493e,blueSteel=0x293d4c,bronze=0xb98740,blue=0x174878
 current.swing=[]
 function shifting(x,z,y,k,draw){
  let [u,v]=dot(x,z),ang=A,save=[X,Z,A,Y,aa,bb,boxes,part]
  X=Z=A=Y=bb=part=0;aa=1;boxes=[];draw()
  const mesh=blocksMesh(boxes)
  mesh.layers.set(1);mesh.frustumCulled=true;mesh.computeBoundingSphere()
  mesh.position.set(u,y,v);mesh.rotation.y=ang;world.add(mesh)
  current.swing.push({mesh,angle:ang,k})
  ;[X,Z,A,Y,aa,bb,boxes,part]=save
 }
 function flowerBox(x,z,w,c=0x638e43){
  B(x,z,.02,w,1.13,.32,sill,stone);B(x,z,.29,w+.09,1.23,.089,highlight)
  B(x,z,.38,w-.2,.91,.417,tint(c,.79),pine)
  lineOf(ceil(w/.45),w-.25,(t,s)=>B(x+t,z,.67,s+.04,.85,vary(.23,.48),tint(c,vary(.87,1.2)),pine))
  soft(x,z,w+.21,1.25)
 }
 function pillar(x,z,w,h,c=creamStone,top=false){
  B(x,z,0,w,w,h,c,c===creamStone?stone:fired)
  B(x,z,0,w+.13,w+.13,.47,brown,stone)
  B(x,z,.43,w+.176,w+.176,.14,sill)
  B(x,z,h-.25,w+.14,w+.14,.15,sill)
  B(x,z,h-.115,w+.25,w+.25,.174,highlight)
  if(top){B(x,z,h+.075,.35,.35,.26,blueSteel);B(x,z,h+.29,.46,.46,.39,0xffeac5,bulb);B(x,z,h+.676,.285,.285,.087,0xfff4cf,bulb)}
  cover(x,z,w,w)
 }
 function plate(n,x,z,y=1.61){
  B(x,z,y-.677,.68,.108,1.354,highlight)
  B(x,z+.059,y-.645,.62,.076,1.29,blue)
  lettering(x,z+.116,y+.384,'江湾校区',.51,.126,ivory,false,false)
  lettering(x-.057,z+.117,y-.036,String(n),.49,.606,ivory)
  lettering(x+.181,z+.117,y-.162,'号',.156,.16,ivory)
  B(x,z+.127,y-.432,.435,.018,.013,gold)
  lettering(x,z+.119,y-.523,'校门',.25,.098,milk)
 }
 function lattice(x,z,w,k=1,h=1.26){
  at(x,z,0,()=>{
   let n=ceil(w/.23)
   for(let i=0;i<=n;i++){
    const X=(i/n-.5)*w
    B(X,0,.147,.043,.056,h-.12,blueSteel)
    if(i<n){
     const col=k===1?0x656d70:0x203344
     for(let s of duo)overheadBar(X,.012,.24+(s+1)*.3,X+w/n,.012,.24+(1-s)*.3,.037,col)
    }
    if(i%2===0)B(X,0,.073,.107,.281,.146,0x20262b)
   }
   for(let y of [.233,h-.09])B(0,0,y,w,.096,.086,blueSteel)
   B(w*.5,0,.086,.32,.27,h,blueSteel)
   B(w*.5,.146,.91,.217,.038,.135,0xf9c446,bulb)
  })
 }
 function forecourt(w,d,z){
  rect(...dot(0,z),w,d,'#ccbd9f',A,.52)
  for(let i=0;i<6;i++)rect(...dot(0,z-d/2+(i+1)*d/7),w-.2,.14,'#a39478',A)
 }
 function kiosk(x,z,w=3.72,d=3.84,h=3.4,style=0){
  let c=[creamStone,0xac5943,0x989683,0x985343][style]
  at(x,z,0,()=>{
   B(0,0,0,w,d,h-.11,c,stone)
   B(0,0,.01,w+.21,d+.21,.32,brown,stone)
   B(0,0,.489,w+.1,d+.1,.38,sill,stone)
   B(0,0,.867,w+.195,d+.195,.117,highlight)
   for(let i=0;i<4;i++)at(0,0,i*H,()=>{
    let t=(i%2?w:d)/2,r=(i%2?d:w)-.665
    B(0,t,1,r,.09,h-1.41,0x39637b,pane,.77)
    for(let q=-2;q<=2;q++)B(r*q/4,t+.067,.973,.079,.129,h-1.302,blueSteel)
    for(let y of [1,h-.924,h-.378])B(0,t+.06,y,r,.167,.101,blueSteel)
   })
   for(let s of duo)for(let v of duo)pillar(s*(w/2-.142),v*(d/2-.142),.418,h-.085,c)
   B(0,0,h-.28,w+.296,d+.27,.311,highlight)
   if(style===1){
    B(0,0,h-.17,w+.12,d+.15,.66,blue)
    lettering(0,d/2+.118,h+.178,'复旦大学',2.67,.552,ivory,false,true,true)
    hip(w+.66,d+.66,h+.49,.68,0x31506a,.13,5)
   }else{
    B(0,0,h,w+.549,d+.551,.172,style===2?0x979896:highlight)
    B(0,0,h+.18,w+.341,d+.366,.15,sill)
    B(0,0,h+.294,w-.08,d-.055,.054,0x687077,roofFelt)
   }
   cover(0,0,w,d)
  })
 }
 function wordStone(x,z,w=5.25,h=2.24,sub=true){
  B(x,z,0,w+.29,.874,.246,sill,stone)
  B(x,z,.24,w,.651,h-.24,0x323a43,stone)
  B(x,z,h-.045,w+.06,.693,.081,0x555052)
  for(let i of [-1,1])B(x+i*w*.264,z+.327,.25,.019,.014,h-.25,0x292f32)
  lettering(x,z+.367,h*.614,'复旦大学',w*.864,w*.221,0xffdb81,false,true,true)
  if(sub)lettering(x+w*.252,z+.365,.49,'江湾校区',w*.291,w*.069,0xffda87,false,true,true)
  cover(x,z,w,.859)
 }
 // The four tower heads have octagonal setbacks and circular steel windows.
 // All depths here are measured out from a tower axis, including the reveals.
 function gateTower(s,v){
  const ash=0xd9bf9b,cap=0xead6b5,dress=0xc1a787,rib=0xb4997c,
        reveal=0x8e7862,dark=0x394044,glass=0x476477
  B(0,0,.021,3.153,3.153,7.55,ash,stone)
  for(const [y,d,h,c] of [[.052,3.663,.779,0x57453a],[.831,3.693,.065,0x98816a],
    [2.883,3.594,.133,dress],[3.016,3.658,.097,cap],[3.113,3.539,.33,ash],
    [3.443,3.718,.095,dress],[7.277,3.638,.163,dress],[7.44,3.771,.169,rib],
    [7.609,3.694,.096,cap],[7.705,3.539,.17,reveal]])B(0,0,y,d,d,h,c,h>.2?stone:cornice)
  // Four crossed strips fill an octagon. The ledges follow the clipped corners.
  for(const [y,d,h,c] of [[7.844,3.567,.241,dress],[8.085,3.412,.704,ash],
    [8.789,3.453,.084,dress],[8.873,3.296,.527,ash],[9.4,3.182,.103,cap],
    [9.503,2.979,.119,dress],[9.622,2.772,.112,ash],[9.734,2.564,.104,ash],
    [9.838,2.449,.044,reveal],[9.882,2.304,.117,dress],[9.999,2.107,.066,0x706556]]){
   for(let j=0;j<4;j++)B(0,0,y,d,d*.4142,h+.002*j,c,cornice,0,j*PI/4)
  }
  for(let j=0;j<8;j++)at(0,0,j*PI/4,()=>{
   B(0,1.004,10.051,.889,.135,.104,dress)
   if(j%2){
    B(0,1.681,8.013,1.061,.238,.421,ash,stone)
    B(0,1.73,8.434,1.139,.244,.069,dress)
    B(0,1.629,8.503,.841,.19,.597,dress,stone)
    B(0,1.671,9.1,.91,.141,.072,cap)
    return
   }
   const underSpan=v===1?j===4:j===0
   // Arched lower sash recessed behind the granite jambs.
   B(0,1.59,.935,1.46,.068,1.781,glass,pane,.827)
   for(const k of duo){
    B(k*1.22,1.641,.896,1.05,.209,1.816,ash,stone)
    B(k*.677,1.652,1.008,.057,.172,.974,dark)
    B(k*.231,1.65,1.019,.037,.055,.929,dark)
    B(k*1.655,1.694,.897,.157,.149,1.975,dress,stone)
   }
   at(0,1.676,0,()=>vault(1.386,.712,.136,ash,stone,7),1.98)
   B(0,1.659,2.692,3.488,.17,.192,ash,stone)
   for(let i=0;i<8;i++){
    const a=PI*i/8,b=PI*(i+1)/8
    overheadBar(.674*cos(a),1.693,1.983+.68*sin(a),.674*cos(b),1.693,1.983+.68*sin(b),.088,dark)
   }
   B(0,1.655,1.935,1.347,.092,.063,dark)
   B(0,1.659,1.994,.055,.077,.66,dark)
   B(0,1.699,.899,1.488,.154,.085,0x514a41)
   B(0,1.732,.984,1.587,.26,.072,dress)
   // Three deep vertical slots, with independent muntins inside each slot.
   if(!underSpan){
    for(const k of duo){
     B(k*1.228,1.63,3.537,1.046,.253,3.74,ash,stone)
     B(k*1.692,1.677,3.542,.124,.229,3.731,dress,stone)
     B(k*1.228,1.769,3.466,.968,.196,.099,cap)
     B(k*.279,1.629,3.539,.239,.295,3.385,ash,stone)
    }
    // The two mullions actually project past the transoms, hiding their centres.
    for(let h=1;h<6;h++)B(0,1.614,3.554+.556*h,1.432,.065,.032,dark)
    for(let i=-1;i<=1;i++){
     const x=i*.556
     B(x,1.578,3.575,.32,.055,3.334,0x50687a,pane,.32)
     for(const k of duo)B(x+.148*k,1.648,3.55,.033,.161,3.371,reveal)
     B(x,1.662,6.903,.391,.276,.086,cap)
    }
   }else B(0,1.636,3.537,3.479,.203,3.74,dress,stone)
   B(0,1.664,6.988,1.673,.168,.283,dress)
   for(let i=-2;i<=2;i++)B(i*.307,1.76,7.074,.119,.07,.204,rib)
   B(0,1.774,6.982,1.743,.117,.061,cap)
   for(const k of duo){
    B(k*.957,1.546,7.919,.614,.439,1.152,ash,stone)
    B(k*.946,1.643,9.071,.631,.367,.082,dress)
    B(k*1.033,1.631,7.975,.717,.388,.269,dress)
    B(k*1.034,1.703,8.244,.778,.323,.055,cap)
   }
   B(0,1.727,7.883,1.39,.185,1.507,ash,stone)
   for(const y of [7.962,9.288])B(0,1.805,y,1.424,.105,.068,dress)
   // The joints of the octagonal recess sit underneath the outer stone ring.
   for(let i=0;i<4;i++)B(0,1.818,8.629-.224,1.037,.076,.448,0x796451,overheadSteel,i*PI/4)
   B(0,1.854,8.425,.738,.036,.408,glass,pane,.61)
   B(0,1.859,8.26,.408,.036,.738,glass,pane,.61)
   B(0,1.864,8.328,.602,.036,.602,glass,pane,.61)
   for(const [r,z,g,c,n] of [[.461,1.89,.098,cap,12],[.218,1.899,.035,dark,8]]){
    for(let i=0;i<n;i++){
     const a=TAU*i/n,b=TAU*(i+1)/n
     overheadBar(r*sin(a),z,8.629+r*cos(a),r*sin(b),z,8.629+r*cos(b),g,c)
    }
   }
   B(0,1.904,8.601,.751,.05,.056,dark)
   B(0,1.902,8.259,.056,.038,.741,dark)
   if(j===0&&s===-1&&v===1){
    B(1.204,1.784,2.313,.524,.062,.305,0x856844)
    B(1.204,1.825,2.332,.487,.035,.269,0x493e30)
    for(const k of duo)B(1.204+.207*k,1.847,2.452,.028,.017,.029,0xc2a66d)
   }
  })
  cover(0,0,3.65,3.65)
 }
 function doorWing(s){
  at(s*7.389,0,H,()=>{
   B(0,0,4.951,6.504,3.36,1.57,0xd9bf9b,stone)
   at(0,0,0,()=>vault(6.47,1.669,3.361,0xd9bf9b,stone,15),3.31)
   for(let j of duo)at(0,1.697*j,j===1?0:PI,()=>{
    for(let i=0;i<16;i++){
     const a=PI*i/16,b=PI*(i+1)/16
     overheadBar(3.197*cos(a),.008,3.31+1.67*sin(a),3.197*cos(b),.008,3.31+1.67*sin(b),.148,0xb69a7b)
    }
    for(const y of [5.192,5.689,6.264,6.528])B(0,0,y,6.394,.153,.104,0xead6b5)
    for(let i=-3;i<=3;i++){
     B(i*.85,.021,5.343,.785,.077,.29,0xcbaf8d,stone)
    }
    for(let i=-6;i<=6;i++)B(i*.459,0,5.834,.129,.078,.329,0x907965)
   })
   B(0,0,6.613,6.548,3.486,.104,0xaa9880,roofFelt)
  })
  for(let v of duo)at(s*7.389,v*4.917,0,()=>gateTower(s,v))
  // Side wicket, ironwork and paired hinges.
  for(let n=0;n<=10;n++)B(s*(3.34+n*.221),5.934,.156,.052,.101,3.06,blueSteel)
  for(let y of [.29,1.07,2.77,3.12])B(4.472*s,5.934,y,2.317,.106,.093,blueSteel)
  pillar(s*3.34,5.934,.235,3.838,blueSteel)
  shifting(s*3.294,5.94,0,-s,()=>{
   const ink=0x263543,loop=0x9f7642
   const height=q=>3.06+.876*ease(q)
   for(let j=0;j<=18;j++){
    let f=j/18,x=-s*3.265*f,y=height(f)
    B(x,0,.19,.049,.063,y-.121,ink)
    B(x,0,y+.09,.063,.078,.124,ink)
    if(j>0)overheadBar(x,0,y,x+s*.182,0,height(f-1/18),.088,ink)
    if(j%3===0)B(x,0,.21,.093,.116,y-.226,ink)
   }
   for(let y of [.18,.35,.94,2.484,2.733])B(-s*1.63,0,y,3.29,.116,.061,ink)
   let p=-s*.86
   for(let i=-5;i<=5;i++){
    let hw=sqrt(31-i*i)
    B(p,0,1.29+(5+i)*.072,.153*hw,.157,.08,loop)
    B(p,.04,1.348+(5+i)*.061,.126*hw,.111,.066,ink)
   }
   B(p,.112,1.329,.675,.036,.682,ink,73)
  })
 }
 for(let j=0;j<jwGates.length;j++){
  const [x,z,a,left,right]=jwGates[j],id='gate'+(j+1)
  stamp(id,x,z,a*rad,()=>{
   reserve(x,z,left+right,j===0?38:13,A)
   if(!j){
    jwMainSquare()
    for(let s of duo)doorWing(s)
    by[id].view=[...dot(0,30.4),...dot(0,3.94)]
    by[id].h=10.38;by[id].size=63
   }else if(j===1){
    kiosk(-9.145,-1.96,3.593,4.463,3.31);plate(2,-7.265,.371)
    for(let s of duo)for(let t of [.24,2.33])B(-9.073+2.208*s,t,0,.098,.094,3.309,blueSteel)
    B(-9.073,1.22,3.213,4.763,2.751,.103,0x566469)
    for(let i=-5;i<=5;i++)B(-9.073+i*.448,1.22,3.31,.052,2.814,.111,0x8c9997)
    B(12.604,1.44,.02,7.798,.621,1.99,0x8b3d37,fired)
    for(let t=0;t<6;t++)B(12.604,1.432,.31+t*.334,7.807,.675,.042,0x5d332e)
    at(12.155,2.013,0,jwGranite)
    for(let x of [10.64,15.6])tree(x,-.7,8.62,.223)
    // jwGateApproach adds the hinged barriers and both pedestrian lanes.
    by[id].view=[...dot(3.758,17.511),...dot(5.779,1.66)]
    by[id].size=45
   }else jwSideGate(j+1,{kiosk,lattice,plate,pillar,wordStone,flowerBox,shifting})
  })
 }
}
function jwOpenGates(){
 let g=jwGates[0],t=walkState?ease(clamp((19-hypot(walkState.x-g[0],walkState.z-g[1]))/8.4,0,1)):0
 for(let {mesh,angle,k} of current.swing)mesh.rotation.y=angle+k*t*H
}



