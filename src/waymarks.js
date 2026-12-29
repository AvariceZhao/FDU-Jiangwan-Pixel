// Street furniture from the realistic campus, in its original metre frames.
// All solids share the standard static batches and pedestrian collision index.
function jwWaymarks(){
 const metal=0xa5b0b3,dark=0x313944,glass=0x436478,bright=0xdde4df
 const [gx,gz,ga]=jwGates[0]
 at(gx,gz,ga*rad,()=>{
  // The blue inspection tent is tucked under the left pedestrian arch.
  at(-7.521,1.031,0,()=>{
   soft(0,0,3.16,3.14)
   for(let j=0;j<9;j++){
    let w=3.15-j*.354
    B(0,0,2.344+j*.092,w,w,.095,j<2?0x275499:j<6?0x2964ad:0x3574ba)
   }
   for(let i of duo){
    B(0,i*1.564,2.176,3.142,.039,.173,0x20487f)
    B(i*1.564,0,2.176,.037,3.116,.173,0x20487f)
    for(let j of duo){
     let x=i*1.454,z=j*1.454
     B(x,z,0,.204,.209,.22,0x716854)
     B(x,z,.217,.054,.054,2.13,bright)
     B(x,z,.925,.074,.074,.088,0x23314d)
     overheadBar(x,z,2.21,0,0,2.996,.034,metal)
     B(-.391+.415*i,.696*j,0,.048,.056,.782,dark)
    }
   }
   B(-.391,0,.782,1.043,1.619,.048,0x8f7054)
   B(-.096,.219,.83,.364,.192,.102,0x181c23)
   B(-.097,.218,.93,.271,.172,.027,0xe07835)
   B(-.618,-.239,.83,.102,.094,.345,0xe8e6d5)
   B(-.618,-.239,1.17,.11,.105,.042,0x617576)
   at(-.477,.053,59*rad,()=>{
    B(0,0,.83,.299,.047,.513,dark)
    B(0,.027,.87,.276,.011,.441,0x849799)
    B(0,.034,1.245,.238,.009,.053,0xd9ebe9)
   })
  })
  for(let s of duo)for(let d of duo)for(let i of duo){
   let x=s*7.389+i*1.236
   if(d<0&&s===i)continue // Clear the trees on the inner pair of piers.
   for(let h of [3.522,7.874]){
    let z=d*(h<4?6.812:6.581)
    B(x,z,h,.493,.101,.067,0x494e51)
    B(x,z,h+.063,.445,.092,.034,0xffeaad,4)
   }
  }
  for(let [u,z] of [[8.414,-20.707],[-8.328,-38.928],[8.365,-65.095],[-8.372,-91.359],[8.349,-103.624],[-8.359,-122.635],[8.416,-145.036]]){
   for(let s of duo){
    let x=u+.233*s,trim=s<0?0x62bbbd:0x727577
    B(x,z,.111,.424,.414,.121,0x636a69)
    B(x,z,.223,.432,.399,.697,s<0?0x299da6:0x4a4c52)
    B(x,z,.885,.452,.478,.057,trim)
    B(x,z-.011,.939,.447,.433,.061,0xb8bfc0)
    for(let t of duo){
     B(x,z+.197*t,.757,.363,.022,.129,0x202326)
     B(x,z+.203*t,.493,.351,.015,.016,trim)
     B(u+s*.478,z+.193*t,.114,.044,.041,.938,0x788783)
    }
    lettering(x,z+.215,.63,'♻',.214,.201,0xf1f8e7)
    lettering(x,z+.215,.408,s<0?'可回收物':'其他垃圾',.328,.086,0xf4f5ee)
   }
  }
  for(let [x,z] of [[10.723,-25.572],[11.246,-76.54],[-8.178,-102.781],[-10.333,-54.123],[9.546,-136.553]]){
   let y=x===-8.178?.123:.078
   disc(x,z,y,.354,.022,0x56534f,0,9)
   for(let j=-4;j<=4;j++){
    let v=j*.064,w=2*sqrt(.095-v*v)
    B(x+v,z,y+.021,.024,w,.009,0x898579)
    B(x,z+v,y+.02,w,.022,.009,0x736d65)
   }
  }
 })
 // Sector mirrors at the two approaches to the teaching arcade.
 function mirror(x,z,a){
  at(x,z,a,()=>{
   B(0,0,0,.179,.181,.221,0x737b7b)
   B(0,0,.22,.086,.088,2.232,metal)
   B(0,.118,2.271,.089,.276,.102,dark)
   for(let i=-5;i<=5;i++){
    let y=2.322+i*.096,w=1.053*sqrt(1-(i/5.54)**2)
    B(0,.222,y,w,.116,.097,0xe57730)
    if(abs(i)<5)B(0,.283,y,w-.14,.056,.097,i>1?0xaed9e7:i===1?0xd8e8e3:i===0?0x588172:0x657483)
   }
   B(-.23,.32,2.51,.214,.024,.077,0xf3f7f4)
   B(-.124,.32,2.593,.183,.024,.056,0xe3f1f9)
   B(0,.21,2.854,.627,.296,.045,0xc6521a)
  })
 }
 at(793.194,662.402,-21.099*rad,()=>{
  for(let e of duo){
   mirror(-11.33*e,e*15.43,(e>0?-28:208)*rad)
   for(let s of duo){
    let x=4.592*s,z=13.709*e
    soft(x,z,1.91,4.5)
    B(x,z,0,1.752,4.356,.364,0xb5a790,12)
    B(x,z,.059,1.778,4.38,.059,0x847867)
    for(let j=-1;j<=1;j++)for(let t of duo)B(x+.875*t,z+1.089*j,.123,.016,.229,.017,0x93816d)
    B(x,z,.353,1.779,4.392,.052,0xe1d3b6,6)
    B(x,z,.404,1.669,4.235,.042,0x554734)
    B(x,z,.424,1.637,4.113,.956,0x426939,2)
    B(x,z,1.321,1.554,4.038,.252,0x537e3c,2)
    for(let i=-2;i<=2;i++)for(let j of duo){
     let k=sin(75*i+6*j+3*e+s)
     B(x+.347*j,z+.773*i,1.538,.699,.79,.165+.062*k,k>0?0x628e42:0x5c853b,2)
     B(x+.762*j,z+.797*i,.708+.273*k,.179,.647,.461,k>0?0x517f36:0x4c7138,2)
    }
    // Leave the central strip and the lateral stair entrances entirely clear.
    for(let j=0;j<(e>0?2:3);j++){
     let id=j+(s>0?1:0)+(e>0?3:0),bike=id===2||id===4&&s<0
     let yaw=(s<0?180:0)+e*s*(11*sin(1+id*4)-3)
     parkJW(s*(2.598+.096*sin(id*38)),(4.061+j*.94+.104*s)*e,.003,-yaw*rad,id,!bike,id%3===1?-1:[2,3,5,6,0,1][id%6])
    }
    for(let j=0;j<(e>0&&s<0?2:3);j++){
     let id=j+(s>0?3:0)+(e>0?2:0)
     let yaw=(s>0?180:0)+s*e*(14*sin(id+1)-1)
     parkJW(s*(4.401+.209*sin(id*18)),(8.125+j*.944+.038*s)*e,.003,-yaw*rad,id,j!==1,id%2===0?[3,1,2,6,4,5,2,0][id%8]:-1)
    }
   }
  }
 })
 // The two parked coaches beside the lotus pond face local -X. Their licence
 // plates are left blank as in the source, with no fictitious route signage.
 function coach(paint,band){
  const rubber=0x212733,trim=0x26313a,amber=0xe6a752
  soft(-.085,0,11.4,2.551)
  B(0,0,.21,9.97,1.764,.179,trim)
  B(-.073,0,.343,10.905,1.946,.811,paint)
  B(-.085,0,.378,11.085,1.836,.802,paint)
  B(-.071,0,1.133,10.901,2.334,1.861,trim)
  B(.052,0,2.986,10.75,2.323,.133,paint)
  B(.106,0,3.114,10.42,2.077,.102,paint)
  B(.164,0,3.21,10.164,1.838,.057,paint)
  for(let u of [-3.492,3.898]){
   B(u,0,3.261,.854,.869,.047,metal)
   B(u,0,3.307,.824,.805,.044,bright)
  }
  B(0,0,3.262,3.865,1.672,.12,bright)
  B(0,0,3.381,3.488,1.536,.075,0xeceee4)
  for(let u of [-1.076,0,1.059]){
   disc(u,0,3.456,.369,.032,0x474e55,0,7)
   for(let j=0;j<5;j++)B(u,0,3.486,.694,.035,.024,0x90999b,0,0,j*PI/5)
   B(u,0,3.506,.212,.212,.028,metal)
  }
  // Stepped front glass, headlamps, wipers, chrome lip and rear radiator.
  for(let j=0;j<5;j++){
   let h=1.148+j*.366
   B(-5.566+j*.051,0,h,.154,1.954,.367,[0x31495d,0x344d60,0x3b5869,0x4a697b,0x506f81][j])
   B(-5.643+j*.051,0,h,.034,.047,.369,trim)
   if(j>1)B(-5.647+j*.051,.263+(j-2)*.147,h+.03,.024,.187,.311,0x597b87)
  }
  B(-5.639,0,.695,.069,1.196,.333,0x35454c)
  B(-5.692,0,.852,.038,1.326,.058,metal)
  B(-5.65,0,.508,.068,1.291,.149,rubber)
  B(-5.701,0,.517,.028,.426,.162,0xb79e46)
  B(5.487,0,.556,.061,.422,.162,0xc2a850)
  B(5.43,0,1.123,.125,2.062,1.862,paint)
  B(5.497,0,1.746,.062,1.913,1.112,glass)
  B(5.542,0,2.678,.038,.816,.082,0xa23326)
  for(let j=0;j<7;j++)B(5.481,0,.799+.053*j,.048,1.526,.025,trim)
  for(let s of duo){
   // Separate skirts either side of both wheel wells.
   for(let [x,w] of [[-4.479,2.02],[.163,4.94],[4.544,1.47]])B(x,s*1.032,.353,w,.236,.775,paint)
   for(let u of [-2.892,3.219]){
    for(let j=-3;j<=3;j++){
     let t=j/3.55,w=1.079*sqrt(1-t*t)
     B(u,s*1.11,.507+j*.153,w,.282,.154,rubber)
     if(abs(j)<3)B(u,s*1.248,.513+j*.13,.635*sqrt(1-(j/2.6)**2),.047,.132,metal)
    }
    for(let j=0;j<8;j++){
     let a=TAU*j/8
     B(u+.231*cos(a),s*1.276,.555+.231*sin(a),.065,.034,.063,trim)
    }
    B(u,s*1.28,.458,.25,.063,.25,0xd4dad7)
    B(u,s*1.32,.538,.094,.034,.09,0x7b8794)
   }
   B(.039,s*1.186,1.151,9.985,.058,.573,paint)
   B(.049,s*1.173,1.093,10.322,.061,.077,band)
   B(.027,s*1.218,1.642,9.935,.026,.036,metal)
   B(.16,s*1.19,1.723,9.827,.052,.081,trim)
   B(.129,s*1.167,2.899,9.974,.045,.09,trim)
   for(let j=0;j<8;j++){
    let x=-4.47+1.183*j
    B(x,s*1.177,1.799,1.116,.036,1.097,j%3===1?0x3b5868:0x354f61)
    B(x+.045,s*1.197,2.416,1.005,.011,.308,j%3===1?0x486878:0x445e73)
    B(x+.045,s*1.197,2.769,1.005,.011,.117,0x526f81)
    if(j%3===1)for(let k=0;k<3;k++)B(x+.07+k*.114,s*1.212,2.111+.201*k,.152,.022,.201,0x5e7883)
    B(x,s*1.203,2.733,1.126,.019,.035,0x5e7580)
    B(x-.477,s*1.204,1.852,.118,.022,.971,0x506267)
    B(x-.512,s*1.22,1.852,.029,.016,.971,0x384650)
   }
   B(5.019,s*1.17,1.319,.234,.063,1.61,trim)
   for(let i=-2;i<3;i++){
    let u=i*.962+.231
    B(u,s*1.157,.369,.027,.022,.717,0x5e6363)
    B(u+.389,s*1.164,.906,.146,.036,.044,trim)
   }
   for(let j=0;j<8;j++)B(4.48,s*1.155,.521+j*.068,1.091,.024,.031,0x414c51)
   for(let u of [-4.768,-1.924,1.467,4.884])B(u,s*1.176,.492,.126,.023,.056,amber)
   B(-5.595,s*.826,.754,.14,.413,.25,0x596470)
   for(let k=0;k<2;k++)B(-5.673,s*(.719+.181*k),.804,.044,.146,.144,0xe7eeef)
   B(-5.637,s*.859,.64,.078,.286,.068,amber)
   B(5.485,s*.911,.61,.082,.183,.969,0xac332b)
   B(5.532,s*.913,1.049,.03,.126,.161,0xe9d4b6)
   overheadBar(-4.979,s*1.177,2.873,-5.563,s*1.461,2.754,.057,trim)
   overheadBar(-5.563,s*1.461,2.754,-5.611,s*1.47,2.427,.054,trim)
   B(-5.606,s*1.486,2.081,.129,.171,.47,trim,0,0,s*22*rad)
   B(-5.525,s*1.475,2.107,.026,.14,.401,0x829295,0,0,s*22*rad)
   overheadBar(-5.691,.384*s,1.27,-5.642,.624*s,1.815,.027,trim)
   overheadBar(-5.641,.114*s,1.772,-5.65,.782*s,1.824,.036,trim)
   B(-5.377,s*.798,2.951,.069,.116,.047,amber)
  }
  for(let u of [-4.414,2.062]){
   B(u,-1.227,.388,.873,.043,2.286,trim)
   for(let s of duo){
    B(u+s*.207,-1.254,.924,.358,.033,1.658,glass)
    B(u+s*.207,-1.26,.48,.346,.039,.39,paint)
   }
   B(u,-1.273,.467,.038,.047,2.211,rubber)
   B(u,-1.254,.393,.877,.047,.067,metal)
  }
 }
 at(884.5873,703.8095,-16.192*rad,()=>coach(0xdfd9cc,0x57705c),-.048)
 at(910.6677,713.5763,-26.136*rad,()=>coach(0x5eacb4,0xd6ebde),-.048)
 function hydrant(x,z,large=false){
  let h=large?.141:0
  B(x,z,0,.296,.296,.18,0x7d2620)
  B(x,z,.155,.217,.217,.57+h,0xbc2520)
  for(let y of [.213,.585+h,.641+h])B(x,z,y,.258,.258,.032,0x8c2928)
  B(x,z,.714+h,.235,.235,.046,0xd43d31)
  B(x,z,.756+h,.178,.178,.041,0xdc4639)
  B(x,z,.797+h,.091,.091,.074,0xa02e24)
  for(let s of duo){
   B(x+s*.131,z,.42+h/2,.135,.14,.143,0xc5281f)
   B(x+s*.203,z,.413+h/2,.055,.16,.159,0x4e5551)
  }
  if(large){
   B(x,z+.139,.48,.195,.18,.199,0xbc362a)
   B(x,z+.241,.49,.151,.067,.173,0x892321)
  }
 }
 at(1231.162,476.499,-4.37*rad,()=>{
  const blue=0x263a7d,white=0xfffbed
  B(0,0,0,.193,.193,.254,0x717674)
  B(0,0,.248,.104,.104,.488,blue)
  B(0,0,.735,.081,.081,1.553,0xd4d6c8)
  B(0,0,2.249,1.774,.064,.51,blue)
  B(0,0,2.248,1.775,.072,.141,white)
  for(let side of duo)at(0,0,side===1?0:PI,()=>{
   lettering(0,.046,2.56,'经三路',.711,.227,white)
   lettering(0,.049,2.323,'JINGSAN RD.',.802,.096,blue)
   for(let t of duo){
    lettering(t*.636,.047,2.597,t*side>0?'东 E':'W 西',.313,.132,white)
    B(t*.636,.041,2.497,.228,.021,.021,white)
    for(let i=0;i<3;i++)B(t*(.723+.021*i),.042,2.464+.012*i,.023,.023,.087-.024*i,white)
   }
  })
  hydrant(7.823,-10.288)
 })
 at(1155.173,474.613,8.286*rad,()=>{
  hydrant(5.387,-5.542,true)
  mirror(-5.412,-5.65,(124.825-8.286)*rad)
 })
 // Street camera heads are modelled objects only. The cantilevers sit above
 // the carriageway, outside the walking volume.
 function streetPost(length,h){
  B(0,0,0,.451,.451,.177,0xbcbcb4)
  B(0,0,.172,.31,.31,.274,0xd6d5cd)
  B(0,0,.444,.212,.212,h-.309,0xe6e4dc)
  B(0,-length/2,h-.062,.13,length,.124,0xe5e6e1)
  overheadBar(0,0,h-.381,0,-.457,h,.079,0xb7b5ae)
  B(0,-.145,h-.13,.207,.077,.26,0xa9a6a1)
  for(let i of [0,.635]){
   let z=i-length+.031
   B(0,z,h+.036,.069,.069,.209,0x848782)
   at(0,z,i?24*rad:0,()=>{
    B(0,0,h+.153,.232,.152,.138,0x41483f)
    B(-.134,0,h+.169,.078,.079,.079,0x232624)
   })
  }
 }
 at(1067.612,369.813,109.159*rad,()=>streetPost(2.935,4.553))
 at(1219.061,464.169,94.22*rad,()=>streetPost(3.896,4.619))
 // The pixel canopy here is lower than the photographed one.
 at(1226.347,393.185,45*rad,()=>streetPost(2.708,3.44))
 for(let [x,z,a] of [[1202.828,467.29,-.649],[1213.882,396.633,93.412],[1211.221,435.905,93.412]])at(x,z,-a*rad,()=>{
  B(0,0,0,.756,.432,.015,0x4c5151)
  for(let j=-5;j<=5;j++)B(.063*j,0,.013,.027,.391,.01,0x8b8e85)
 })
 // Public reminders clipped to the front rail of the food cart terrace.
 // Keep the original 4.81 m opening aligned with the deck entrance.
 at(1193.728,451.954,.81*rad,()=>{
  for(let [x1,x2] of [[-10.352,2.011],[6.821,10.302]]){
   let n=ceil((x2-x1)/1.956)
   for(let y of [.21,.676,1.007])B((x1+x2)*.5,9.65,y-.023,x2-x1,.047,.046,dark)
   for(let j=0;j<=(x2>10?n-1:n);j++){
    let u=x1+(x2-x1)*j/n
    B(u,9.65,.17,.139,.103,.042,metal)
    B(u,9.65,.209,.059,.056,.826,dark)
    B(u,9.65,1.033,.069,.071,.032,metal)
   }
  }
  for(let [x,w,bg,fg,top,bottom] of [
   [-1.192,2.656,0xd5ae45,0xfff7cb,'请规范停车','共同维护校园环境'],
   [7.182,.542,0xe1e8e7,0x173045,'温馨提示','请文明停车'],
   [8.941,2.582,0xce902f,0xfff1ce,'欲速则不达，安全方致远','骑车不逆行']
  ]){
   B(x,9.694,.187,w+.086,.032,.766,0xebe9df)
   B(x,9.718,.219,w,.024,.702,bg)
   for(let u of (w<.8?[-.4,.4]:[-.46,-.17,.17,.46])){
    const t=x+u*w
    B(t,9.691,.983,.071,.126,.052,metal)
    B(t,9.739,.879,.071,.039,.128,metal)
    for(let y of [.263,.894])B(t,9.761,y,.031,.021,.029,dark)
   }
   lettering(x,9.742,.687,top,min(w-.058,top.length*(w<.8?.116:.213)),w<.8?.129:.231,fg)
   lettering(x,9.742,.432,bottom,min(w-.102,bottom.length*(w<.8?.092:.138)),w<.8?.089:.159,fg)
  }
 })
 // Slatted wood seats on the north walk of the first interdisciplinary building.
 at(1156.137,516.823,7.073*rad,()=>{
  for(let [x,z] of [[29.108,-32.058],[-26.723,-31.256]]){
   soft(x,z,1.951,.694)
   for(let i=0;i<6;i++)B(x,z-.182+i*.084,.491,1.884,.071,.039,i%2?0x97623f:0xa16d44)
   for(let i=0;i<4;i++)B(x,z+.259+i*.026,.593+.103*i,1.893,.047,.085,i%2?0xae7847:0x95613b)
   for(let s of duo){
    let u=x+.749*s
    B(u,z+.015,.407,.065,.592,.084,dark)
    for(let k of duo){
     overheadBar(u,z+k*.141,.443,u,z+k*.22,.079,.065,dark)
     B(u,z+k*.22,0,.092,.121,.084,dark)
     overheadBar(u,z+k*.195,.499,u,z+k*.223,.668,.045,dark)
    }
    overheadBar(u,z+.212,.438,u,z+.341,.994,.051,dark)
    B(u,z,.636,.063,.455,.056,dark)
   }
  }
 })
 // Paired blue shelters at the east boundary. The two roof planes drain
 // outwards; there are no cross-braces, bikes or bars in the centre aisle.
 function cycleCanopy(length,id){
  const bays=Math.round(length/3.754),pitch=(length-.44)/bays
  const n=ceil(length/1.035),tints=[0x2268a5,0x246ca9,0x1b65a5,0x17629c]
  B(0,0,0,length+1.076,6.687,.061,0xb2aea3,13)
  for(let s of duo){
   let z=2.032*s,pole=2.868*s
   for(let j=0;j<=bays;j++){
    let x=(j-bays*.5)*pitch
    B(x,pole,.061,.228,.228,.198,0x919694)
    B(x,pole,.253,.104,.104,2.114,metal)
    overheadBar(x,pole,1.933,x,z-.178*s,2.383,.076,metal)
    overheadBar(x,z+1.077*s,2.271,x,z-1.066*s,2.509,.112,bright)
    if(j<bays&&(j+id)%2===0){
     B(x+pitch*.5,z-.191*s,2.389,1.011,.094,.098,metal)
     B(x+pitch*.5,z-.191*s,2.337,1.049,.1,.054,0xfff0c7,4)
    }
   }
   B(0,pole,1.284,length-.44,.051,.049,metal)
   B(0,pole,2.281,length-.44,.087,.084,0x898f8d)
   for(let j=0;j<n;j++){
    let x=(j+.5-n*.5)*length/n
    B(x,z,2.44,2.247,length/n+.001,.054,tints[(j%3+id)%4],overheadSteel,-6.245*rad,-s*H)
    B(x-.5*length/n,z,2.485,2.252,.036,.041,0x376fa1,overheadSteel,-6.245*rad,-s*H)
   }
   for(let k of duo){
    B(k*length*.5,z,2.393,2.248,.058,.102,0x25486b,overheadSteel,-6.245*rad,-s*H)
    B(0,z+1.116*k,2.378-.122*k*s,length,.052,.117,0x124a7e)
   }
   B(0,z-1.016*s,.062,length,.064,.011,0xfff3d5)
   for(let x=-length*.5+.745,j=0;x<length*.5-.541;x+=.803,j++){
    if((j+id+s)%9===0||abs(x)<.713&&s<0||j===3&&s>0)continue
    let k=id*137+j*11+s,yaw=90*s+6.625*sin(k*3.591)
    parkJW(x+.044*sin(k*14),z-s*(.227+.122*sin(k*3)),.064,-yaw*rad,k,k%3===0,-1,false)
   }
  }
 }
 at(1348.498,440.519,74.347*rad,()=>cycleCanopy(22.488,1))
 at(1354.559,416.036,77.864*rad,()=>cycleCanopy(20.533,2))
}
