// 支路各门。沿用写实版 entry16 轴线，局部 +Z 朝街道，面向校内时 +X 在右。
// 长围栏的密竖杆使用同一材质内的镂空栅格，近处门扇、铰链、叠檐等保留实体。
function jwSideGate(n,api){
 const prev=seed,place=by['gate'+n]
 seed=37631+n*253
 const iron=0x293442,black=0x1c2632,lightIron=0x657378,steel=0xa3aaa7
 const brass=0xba904f,brassHi=0xf1d092,claret=0xad5444,blue=0x173f66,pearl=0xffedc2
 const ash=0xcbbda8,umber=0x766458,sill=0xaa957a,fawn=0xe8cfac,rim=0xf4e3c6
 const keep=(x,z,w,d)=>reserve(...dot(x,z),w,d,A)
 function halo(x,z,y,size=3){
  let [u,v]=dot(x,z)
  lamps.push([u,y,v,size])
 }
 // 所有高度都由地面起算，带台基、檐口和帽石的逐层退台。
 function courses(x,z,w,d,y,layers){
  for(let [lip,h,col,k] of layers){B(x,z,y,w+lip,d+lip,h,col,k??cornice);y+=h}
 }
 function tallPier(x,z,w,d,h,clay=false){
  B(x,z,.627,w,d,h-.624,clay?claret:ash,clay?68:stone)
  courses(x,z,w,d,.002,[[.123,.134,0x655d57],[.064,.497,0x786e64],[.025,.041,umber],[.111,.069,0xb2a593]])
  courses(x,z,w,d,h,[[.05,.077,sill],[.13,.069,fawn],[.177,.071,rim],[.043,.048,ash]])
  cover(x,z,w,d)
 }
 function globe(x,z,y){
  courses(x,z,.265,.265,y,[[0,.127,iron],[.044,.074,pearl,bulb],[.162,.248,pearl,bulb],[.021,.087,pearl,bulb]])
  halo(x,z,y+.329,3.17)
 }
 // 薄浮雕的外缘用阶梯圆，中心使用地图与一号门共用的校徽纹样。
 function badge(x,z,y,r,word=false){
  for(let i=-3;i<=3;i++){
   let l=2*r*sqrt(1-(i/3.55)**2)
   B(x,z,y+(i-.5)*r/3.5,l,.042,2*r/7+.002,brass)
   B(x,z+.022,y+(i-.5)*r/3.98,l*.88,.031,r/3.98+.002,iron)
  }
  if(word)lettering(x,z+.054,y,'復',r*1.4,r*1.368,brassHi,false,false,true)
  else B(x,z+.049,y-.676*r,1.352*r,.033,1.352*r,iron,73)
 }
 function number(x,z,y){
  B(x,z,y-.775,.588,.091,1.546,black)
  B(x,z+.047,y-.743,.524,.027,1.482,iron)
  for(let s of duo)B(x+s*.284,z+.052,y-.768,.033,.04,1.536,lightIron)
  badge(x,z+.075,y+.559,.168)
  lettering(x,z+.079,y+.277,'复旦大学',.464,.138,milk,false,true,true)
  B(x,z+.072,y+.139,.443,.024,.019,brass)
  lettering(x,z+.087,y-.166,String(n),.452,.611,ivory,false,true)
  lettering(x,z+.083,y-.562,'号 门',.385,.132,ivory,false,true)
 }
 // 折叠伸缩门。轮座、两排交错的撑杆和反光条在小门一侧收拢。
 function folded(x,z,side,len,compact=false){
  let count=compact?5:round(len/.28),dx=len/count
  for(let i=0;i<count;i++){
   let u=x+side*(i+.5)*dx
   for(let t of duo){
    B(u,z+t*.138,.195,.051,.052,1.203,iron)
    B(u,z+t*.138,1.334,.068,.079,.117,steel)
    for(let a of duo)overheadBar(u-a*dx*.51,z+t*.181,.322,u+a*dx*.51,z+t*.181,1.232,.036,lightIron)
    B(u,z+t*.135,.072,.157,.082,.169,black)
    B(u,z+t*.188,.118,.075,.032,.082,steel)
   }
   B(u,z,1.429,.072,.353,.056,lightIron)
  }
  let u=x+side*len,w=compact?.173:.369
  B(u,z,.115,w,.532,1.362,iron)
  B(u,z,1.472,w+.041,.56,.076,steel)
  for(let s of duo){
   B(u,z+s*.271,.548,w*.824,.036,.771,black)
   for(let y of [.34,.408])B(u,z+s*.281,y,w*.853,.019,.048,y>.36?0xf7bd43:0xc54a3c)
   B(u,z+s*.286,1.129,w*.706,.037,.149,brassHi,bulb)
  }
  if(!compact)badge(u,z+.293,.837,.124)
  cover(x+side*len*.5,z,len+.21,.434)
 }
 // 框架均绕本地 Y 轴布置。屋顶用叠瓦与独立斜脊，避免远景檐口吞进窗顶。
 function tileCap(w,d,y,rise,ret,turn=false){
  at(0,0,turn?H:0,()=>{
   const steps=ceil(rise/.127)
   B(0,0,y-.123,w,d,.13,iron,roof)
   for(let i=0;i<steps;i++){
    let f=i/steps
    B(0,0,y+rise*f,w-2*f*ret,d*(1-f),rise/steps+.012,i%2?0x4f606c:0x506571,pantile)
   }
   for(let s of duo)for(let t of duo)
    overheadBar(s*w*.5,t*d*.5,y+.063,s*(w*.5-ret),0,y+rise+.097,.125,0x738189)
   B(0,0,y+rise,w-2*ret+.268,.196,.163,0x394f60,cornice)
  })
 }
 function tinCap(x,z,w,d,h){
  B(x,z,h-.063,w,d,.127,0x556063,roofFelt)
  lineOf(floor(w/.459),w,u=>B(x+u,z,h+.06,.047,d,.064,0x899294))
  for(let s of duo){
   B(x,z+s*d*.5,h-.129,w+.155,.15,.253,iron)
   B(x,z+s*d*.5,h+.079,w+.185,.192,.076,lightIron,cornice)
   B(x+s*w*.5,z,h-.125,.161,d,.249,iron)
   for(let i of w<5?[0]:[-1,0,1])B(x+i*w*.32,z+d*s*.33,h-.127,.563,.137,.066,pearl,bulb)
  }
 }
 // 值班室。三号与六号正面的窗留出办事窗口，隔着台面可见显示器、杯子和文件。
 function desk(x,z,w){
  B(x,z,1.044,w,.799,.061,0x8a5b41)
  for(let s of duo)B(x+s*w*.41,z,.823,.151,.55,.229,umber)
  for(let t of n===6?[-.292,.313]:[-.286]){
   let u=x+t*w
   B(u,z,1.105,.43,.273,.046,iron)
   B(u,z,1.15,.072,.061,.276,iron)
   B(u,z+.056,1.298,.647,.089,.401,black)
   B(u,z+.111,1.364,.416,.049,.235,iron)
   B(u,z+.142,1.453,.121,.028,.038,steel)
   B(u,z-.253,1.116,.493,.186,.04,black)
   B(u,z-1.018,1.065,.629,.14,.627,0x344956,0,0,t*.346)
  }
  for(let i=0;i<4;i++)B(x+.028,z+.119,1.114+i*.027,.354,.239,.029,i%2?0xdcdcc4:0x4b7683,0,0,i*.084)
  let u=x+(n===6?-.307:.71)
  B(u,z+.207,1.113,.143,.145,.287,n===6?0xd5dcd4:0xa73835)
  B(u,z+.207,1.392,.157,.159,.04,lightIron)
  B(u+.097,z+.207,1.216,.061,.064,.094,lightIron)
 }
 function windowFrame(len,top,open=false,door=false,slats=0){
  const c=n===6?0x594c41:n===5?0x839092:iron,m=round(len/.916),k=max(2,m+(open&&m%2===0?1:0)),pitch=len/k
  const y0=1.096,y1=top-.37
  B(0,.021,.981,len+.127,.263,.092,0xa59580)
  for(let t of [y0,y1,top])B(0,0,t-.043,len+.114,.139,.074,c)
  for(let i=0;i<=k;i++){
   let u=i*pitch-len*.5
   B(u,0,1.032,.066,.158,top-1.02,c)
   if(i===k)continue
   let deskBay=open&&i===floor(k/2)
   if(!open||deskBay)B(u+pitch*.5,-.052,deskBay?1.771:y0,pitch-.039,.058,y1-(deskBay?1.771:y0),i%2?0x5c8996:0x638b99,pane,i===k-1?.26:.72)
   if(deskBay)B(u+pitch*.5,0,1.747,pitch,.126,.063,c)
   B(u+pitch*.5,-.048,y1,pitch-.043,.056,top-y1,0x537286,pane,.63)
  }
  if(door){
   B(.12,.114,.209,.871,.213,top-.227,c)
   B(.12,.236,1.12,.73,.047,y1-1.162,0x395a69,pane,.225)
   B(.12,.234,.328,.73,.043,.598,lightIron)
   B(.437,.291,1.176,.044,.092,.349,brass)
   B(.12,.351,.051,1.143,.323,.163,ash,stone)
  }
  for(let i=0;i<slats;i++)B(0,.043,top-.123-i*.084,len,.056,.041,0xc2b8a5)
 }
 function guard(x,z,w,d,h,kind=0){
  const clay=kind===1,c=kind===2?steel:clay?claret:ash,plinth=kind===2?0x788389:0x726359
  at(x,z,0,()=>{
   B(0,0,.011,w+.456,d+.55,.183,ash,stone)
   B(0,0,.181,w,d,.827,plinth,stone)
   B(0,0,h-.283,w+.092,d+.09,.296,iron)
   for(let s of duo)for(let t of duo){
    let b=kind===2?.175:.506
    B((w-b)*s*.5,(d-b)*t*.5,.072,b+.04,b+.04,h-.141,c,clay?68:stone)
    if(kind!==2){
     B((w-b)*s*.5,(d-b)*t*.5,.054,b+.093,b+.091,.621,plinth,stone)
     B((w-b)*s*.5,(d-b)*t*.5,.669,b+.092,b+.092,.081,fawn)
     B((w-b)*s*.5,(d-b)*t*.5,h-.38,b+.113,b+.117,.109,sill)
    }
   }
   for(let j=0;j<4;j++)at(0,0,j*H,()=>at(0,(j%2?w:d)*.5-.055,0,()=>{
    const len=(j%2?d:w)-(kind===2?.364:1.044)
    windowFrame(len,h-.295,false,j===2,j%2?4:0)
    lineOf(max(2,round(len/.92)),len,(u,b)=>B(u,.074,.282,b-.038,.074,.627,tint(plinth,1.098),stone))
   }))
   courses(0,0,w,d,h,[[.233,.085,iron],[.451,.091,c],[.558,.056,rim],[.168,.041,0x727470,roofFelt]])
   if(clay){
    if(n===7)tileCap(5.743,4.84,h+.258,1.264,1.977)
    else tileCap(w+.598,d+.647,h+.257,1.038,w*.424)
   }else if(kind===0)for(let i=0;i<4;i++)B(0,0,h+.264+i*.078,w+.442-i*.624,d+.42-i*.624,.082,0x53626c,roof)
   for(let s of duo)B(s*.32*w,d*.5+.102,h-.185,.268,.163,.083,pearl,bulb)
   halo(0,d*.5+.227,h-.22,3.18)
   cover(0,0,w,d)
  })
 }
 // 门外绿岛的灰色石边、压边土和修剪常绿球。
 function tuft(x,z,y,r){
  let c=pick([0x5f863b,0x6c943e,0x527d3d])
  B(x,z,y-r*.617,r*1.512,r*1.553,r*1.309,c,pine)
  B(x,z,y-r*.353,r*1.931,r*1.163,r*.772,tint(c,.922),pine)
  B(x,z,y-r*.421,r*1.173,r*1.924,r*.892,tint(c,.883),pine)
  B(x,z,y+r*.641,r*1.084,r*1.073,r*.254,tint(c,1.167),pine)
  for(let j=0;j<5;j++){
   let a=j*1.257
   B(x+cos(a)*r*.629,z+sin(a)*r*.639,y+.221*r,.563*r,.575*r,vary(.209,.518)*r,tint(c,vary(.924,1.283)),pine)
  }
 }
 function bed(x,z,w,d,roundEnds=false,low=false){
  let a=roundEnds?.309:0
  B(x,z,.011,w-a,d-a,.189,0xa6957f,stone)
  B(x,z,.173,w-a+.023,d-a+.023,.066,0xcebea4)
  B(x,z,.23,w-.253-a,d-.251-a,.026,0x67523e)
  if(a)for(let s of duo){
   B(x+s*(w*.5-.084),z,.016,.212,d-.787,.218,0xbeac96,stone)
   B(x,z+s*(d*.5-.083),.016,w-.796,.197,.218,0xbeac96,stone)
  }
  const r=max(.36,min(.573,(d-.072)*.468))
  B(x,z,.252,w-.534,d*.622,low?.156:.282,0x45652c,pine)
  lineOf(max(3,round(w/(low?.529:1.116))),w-.35,(u,step,i)=>{
   let rad=low?.219+.019*sin(i*4):r+.014*sin(i)
   let y=low?.398:.257+rad*.68+(i%2)*.132
   if(n===6&&roundEnds&&z>0&&u>.78){rad=.34;y=.492}
   B(x+u,z,.262,rad,rad*.67,y-.224,0x485932,pine)
   tuft(x+u,z,y,rad)
  })
  if(a)for(let s of duo)lineOf(11,w-.62,(u,pitch,j)=>{
   B(x+u,z+s*(d*.5-.236),.251,pitch,.308,.267+sin(j)*.089,j%2?0x78953c:0x628534,pine)
  })
  cover(x,z,w,d)
 }
 // 门前小路与挡水缘，不覆盖地形文件中已放置的斑马线与方向箭头。
 function curbside(w,inner,outer,s,tiled=false){
  let len=outer-inner
  B(s*(w+.099),(inner+outer)/2,.011,.188,len,.128,0xb5aa95,stone,-1.178)
  if(tiled)B(s*(w+1.162),(inner+outer)/2,.004,1.952,len,.067,0xd7c6af,stone,-1.512)
  for(let z of [3.781,-1.618]){
   let x=s*(w-.249)
   if(z<inner||z>outer)continue
   B(x,z,.012,.317,.623,.041,0x414b49)
   for(let i=-4;i<5;i++)B(x,z+i*.071,.053,.29,.026,.014,0x89928b)
  }
 }
 function fence(x,z,length,side,pale=false){
  let count=max(1,round(length/3.649)),step=length/count
  const X=x+side*length*.5
  B(X,z,.008,length,.433,.464,0x827d74,stone)
  B(X,z,.456,length,.498,.117,0xc2b7a4,cornice)
  for(let i=0;i<count;i++){
   const u=x+(i+1)*step*side,m=u-side*step*.5
   if(i%2===1||i===count-1)tallPier(u,z,.506,.512,2.327,!pale)
   else {
    B(u,z,.532,.122,.121,1.823,iron)
    B(u,z,2.331,.172,.181,.078,brass)
    B(u,z,2.393,.083,.083,.169,iron)
   }
   for(let h of [.625,.917,1.985,2.133])B(m,z,h,step,.078,.061,iron)
   B(m,z,.566,step-.201,.058,1.733,iron,52,.923)
   if(i===0){
    badge(m,z+.058,1.496,.352)
    at(m,z-.058,PI,()=>badge(0,0,1.496,.352))
   }
   if(i<2){
    lineOf(round(step/.398),step-.277,u=>{
     B(m+u,z,2.177,.059,.078,.178,iron)
     B(m+u,z,2.288,.092,.085,.057,iron)
    })
   }
  }
  cover(X,z,length,.481)
 }
 function lamppost(x,z){
  B(x,z,.014,.289,.286,.279,iron)
  B(x,z,.231,.143,.143,2.684,lightIron)
  courses(x,z,.211,.211,2.877,[[0,.141,iron],[.166,.117,pearl,bulb],[.319,.124,pearl,bulb],[.463,.112,pearl,bulb],[.556,.081,iron],[.488,.042,steel]])
  for(let i=0;i<6;i++){
   let a=i*TAU/6
   overheadBar(x+.334*sin(a),z+.334*cos(a),3.414,x+.102*sin(a),z+.102*cos(a),2.999,.044,lightIron)
  }
  halo(x,z,3.208,5.118)
 }
 function verge(side,x,width){
  fence(side*x,0,width,side,n!==3)
  lamppost((x+1.068)*side,2.487)
  bed((x+3.544)*side,1.425,5.116,1.473)
  for(let j=0;j<3;j++){
   let u=(x+3.677+j*3.859)*side,v=-1.897-j*.368
   if(!jwWater(...dot(u,v),1.145)&&!inLane(...dot(u,v),1.26))tree(u,v,8.746+j*.909,.217+j*.142,{trunk:.611,clearance:.441,crown:.816})
  }
 }
 // 扇叶平面从铰链 P 至折点 Q。平面内的环饰、铆钉、枪尖和斜顶各自随门扇转动。
 function loop(x,z,y,w,h,c=iron){
  for(let s of duo)for(let t of duo)overheadBar(x+s*w,z,y,x,z,y+t*h,.029,c)
 }
 function leafPanel(x,z,u,v,h,rise,wallPanel=false){
  let len=hypot(u-x,v-z),a=atan2(z-v,u-x),m=round(len/.17),b=wallPanel?.376:.159
  at(x,z,a,()=>{
   if(wallPanel){
    B(len*.5,0,.009,len,.411,.356,ash,stone)
    B(len*.5,0,.341,len,.513,.091,rim)
   }
   for(let i=0;i<=m;i++){
    let f=i/m,q=f*len,top=h+rise*f,fin=i%4===0,wide=i===0||i===m
    B(q,0,b,wide?.092:.037,wide?.114:.047,top+.182-b,iron)
    B(q,0,top+.069,.069,.075,.049,fin?brass:iron)
    B(q,0,top+.168,.036,.037,.063,iron)
    if(i<m)loop(q+len/(2*m),.044,b+.184,.463*len/m,.081)
    if(wide)for(let y of [b+.294,h-.351]){
     B(q,0,y-.092,.147,.149,.208,black)
     for(let t of duo)B(q,0,y+.081*t,.158,.152,.034,brass)
    }
   }
   for(let y of [b,b+.096,b+.267,h-.292])B(len*.5,0,y,len,.079,.049,iron)
   for(let y of [h,h-.13])overheadBar(0,0,y,len,0,y+rise,.064,iron)
   if(wallPanel)badge(len*.5,.062,1.421,.349)
   cover(len*.5,0,len,.125)
  })
 }
 function third(){
  function pier(x,wide=false){
   const w=wide?.994:.493,y=wide?3.168:2.267
   B(x,0,.423,w,w,y-.423,0xb65847,68)
   courses(x,0,w,w,.023,[[.217,.14,0x786f65],[.135,.187,0xab9b84],[.163,.052,0x877862],[.193,.071,rim]])
   courses(x,0,w,w,y,[[.059,.053,umber],[.119,.086,ash],[.181,.047,rim],[.116,.038,sill],[.241,.098,rim],[.125,.076,ash]])
   for(let s of duo)at(x,s*w*.5,s>0?0:PI,()=>{
    let r=wide?.388:.249,h=wide?.566:.352,top=y-h-.131
    B(0,.029,top-.037,r+.081,.106,h+.067,black)
    B(0,.106,top,r,.067,h,brass)
    B(0,.153,top+.029,r-.048,.052,h-.055,pearl,bulb)
    for(let j=-1;j<=1;j++)B(r*j*.237,.189,top,.022,.033,h,iron)
    for(let t of duo)B(0,.189,top+h*(.497+t*.369),r,.033,.032,iron)
    if(!wide)return
    halo(0,.239,top+.278,2.548)
    B(0,.062,1.379,.851,.101,.742,black)
    B(0,.124,1.397,.807,.045,.711,milk)
    B(0,.151,1.415,.767,.026,.674,blue)
    lettering(0,.184,1.994,'江 湾 校 区',.599,.111,milk,false,true)
    B(0,.167,1.908,.624,.022,.016,ivory)
    lettering(-.133,.182,1.745,'3',.261,.411,milk,false,true)
    lettering(.142,.183,1.723,'号门',.268,.148,milk,false,true)
    lettering(0,.181,1.486,'G A T E   3',.531,.077,milk)
   })
   cover(x,0,w,w)
  }
  for(let s of duo){
   pier(s*5.5,true);pier(10.04*s)
   leafPanel(s*4.9,0,s*4.21,-2.329,2.301,.175)
   leafPanel(s*4.21,-2.329,s*5.52,-4.375,2.476,.134)
   for(let y of [.543,1.94])B(s*4.985,0,y,.231,.105,.128,iron)
   verge(s,10.317,s===1?21.916:13.78)
   curbside(3.884,-10.31,4.481,s,true)
   B(7.873*s,-.707,.006,4.301,7.918,.053,0xd6c8ad,stone,-1.19)
  }
  pier(8.045)
  leafPanel(8.291,0,9.791,0,2.036,0,true)
  leafPanel(7.716,0,7.365,-1.64,2.036,0)
  at(-7.861,0,0,()=>{
   cover(0,0,3.412,4.081)
   B(0,0,.176,3.257,4.024,.876,0xddd0ba,stone)
   courses(0,0,3.28,4.051,.023,[[.437,.125,umber],[.334,.113,fawn],[.221,.153,ash],[.132,.092,umber]])
   courses(0,0,3.28,4.051,2.478,[[.094,.083,iron],[.197,.139,rim],[.149,.531,blue],[.298,.059,brassHi],[.531,.095,ash],[.712,.084,rim],[.865,.063,black]])
   for(let s of duo)for(let t of duo){
    B(s*1.536,t*1.93,1.012,.238,.232,1.516,0xe6d8bc)
    B(s*1.536,t*2.049,1.149,.127,.044,1.236,sill)
    for(let y of [1.132,2.364])B(s*1.536,t*1.93,y,.292,.299,.127,fawn)
    B(s*1.535,t*2.104,2.714,.059,.053,.508,brass)
   }
   for(let j=0;j<4;j++)at(0,0,j*H,()=>{
    let d=j%2?1.59:1.988,w=j%2?3.635:2.836
    at(0,d,0,()=>windowFrame(w,2.463,j===0,j===2,j===1?8:0))
    lineOf(4,w,(u,b)=>B(u,d+.044,.519,b-.041,.073,.385,ash))
    for(let y of [2.709,3.181])B(0,d+.127,y,w+.534,.047,.027,brass)
   })
   badge(-.867,2.12,2.962,.224)
   lettering(.311,2.154,2.965,'复旦大学',1.576,.479,ivory,false,true,true)
   at(0,-2.126,PI,()=>lettering(0,.026,2.961,'江湾校区 3号门',2.748,.312,ivory,false,true))
   desk(0,1.555,2.814)
   B(0,2.095,1.091,1.593,.441,.052,0x9b8d75)
   B(0,-.042,2.425,.621,.992,.052,ivory,bulb)
   halo(0,1.791,2.356,3.347)
   tileCap(4.886,4.217,3.513,.887,2.102,true)
  })
  for(let s of duo)for(let [x,z] of [[-9.163,s*2.884],[9.149,s*.988]]){
   courses(x,z,.77,.77,.038,[[.056,.105,ash],[0,.336,umber],[.113,.107,rim],[-.04,.035,0x604833]])
   B(x,z,.571,.116,.116,.381,umber)
   tuft(x,z,1.101,.527)
   soft(x,z,.99,.99)
  }
  place.view=[...dot(-.922,15.813),...dot(-.689,0)]
  place.h=4.58
 }
 function fourth(){
  // 保留门内、门外两个机位到门牌和校名石之间的视线。
  keep(0,10.369,17.174,8.437)
  guard(-8.956,-.185,4.689,4.342,3.628)
  for(let s of duo){
   let u=s*4.963
   tallPier(u,0,1.112,2.287,3.787)
   tallPier(u,-2.281,.843,.849,3.787)
   B(u,-.541,3.799,1.236,4.69,.257,0xb79f84,stone)
   for(let t of duo)B(u+t*.331,-.19,4.024,.181,3.668,.708,0x675d55)
   B(0,s*1.683-.203,4.151,11.291,.177,.233,iron)
   lineOf(25,10,(x)=>B(x,s*1.681-.201,4.372,.047,.119,.369,0x90785c))
   folded(4.423*s,-.252,-s,1.686)
   verge(s,s<0?11.435:10.354,21.841)
   curbside(4.191,-11,13.455,s)
   // End the third planter before the dropped kerb on both approaches.
   for(let k=0;k<3;k++)at(s*7.826,-6.015-k*2.646,H,()=>bed(0,0,2.569,1.626))
  }
  number(-4.961,1.19,1.63)
  badge(4.963,1.178,1.929,.434)
  tinCap(-.092,-.203,12.418,4.892,4.781)
  halo(0,1.414,4.575,6.45)
  tallPier(9.801,0,.993,1.219,2.697)
  B(7.612,0,.007,3.593,.795,2.08,0xaea18c,stone)
  B(7.612,0,2.074,3.694,.918,.088,fawn)
  B(7.612,.442,.659,3.296,.138,1.279,0x464d52)
  lettering(7.592,.528,1.484,'复旦大学',2.563,.748,brassHi,false,true,true)
  lettering(8.284,.529,.937,'江湾校区',1.081,.262,brassHi,false,true,true)
  bed(7.728,1.379,3.732,1.105,false,true)
  place.h=5.046
 }
 function fifth(){
  guard(7.624,.262,3.68,3.221,3.036,2)
  tallPier(5.089,0,.892,.964,2.668)
  globe(5.089,0,2.926)
  number(5.094,.527,1.598)
  for(let x of [-7.476,-4.861]){
   let w=x< -6
   tallPier(x,0,w?.827:.692,w?.982:.793,2.288,true)
   globe(x,0,2.545)
   for(let s of duo)B(x,s*1.302,.04,.096,.094,3.093,iron)
  }
  tinCap(-6.139,-.138,3.827,3.413,3.132)
  for(let j=0;j<3;j++){
   let u=-5.872+j*.623
   B(u,1.156,.031,.213,.214,.081,iron)
   B(u,1.156,.112,.121,.123,.713,0xc63f35)
   for(let h of [.49,.619,.739])B(u,1.156,h,.13,.132,.063,milk)
  }
  folded(-4.429,.087,1,2.219)
  bed(7.576,2.652,3.976,1.11)
  lamppost(-8.861,2.578);lamppost(10.833,2.583)
  // 临河窄桥。外侧护栏止步于对接斜街的硬铺地，避免延伸到河中。
  for(let s of duo){
   let u=4.435*s
   for(let k=0;k<2;k++){
    let v=1.343+k*1.792
    B(u,v-.874,.069,.367,.245,.162,0x314669)
    B(u,v-.874,.188,.091,.109,.971,0xf1f2e7)
    for(let y of [.251,1.064])B(u,v,y,.077,1.805,.071,0xd5d6c7)
    for(let i=-3;i<=3;i++)B(u,v+i*.244,.301,.043,.052,.776,0xe9e9dc)
   }
   B(u,4.01,.063,.361,.24,.17,0x304568)
   B(u,4.01,.176,.098,.114,.966,0xefefe3)
   curbside(4.156,.434,6.362,s)
  }
  place.h=3.841
  place.size=39
 }
 function sixth(){
  const x=-9.849,gap=-6.451,post=-5.084
  const stonePier=(u,z,w)=>{
   courses(u,z,w,.762,.022,[[.083,.153,0x655950],[.029,.618,umber],[.054,.041,sill]])
   B(u,z,.811,w,.757,2.968,0xab9d88,stone)
   for(let k=0;k<5;k++)B(u,z,.826+k*.585,w+.029,.776,.573,k%2?0xcaba9e:0xd4c2a9)
   cover(u,z,w,.856)
  }
  for(let s of duo){
   let z=1.72*s
   stonePier(-11.63,z,.742)
   stonePier(-7.947,z,1.021)
   stonePier(post,z,.754)
   B(gap,z,3.15,1.986,.662,.572,ash,stone)
   B(gap,z+s*.343,3.371,1.981,.051,.265,sill)
   lineOf(23,1.972,u=>B(gap+u,z+s*.378,3.407,.047,.046,.211,fawn))
   B(gap,z+s*.337,3.251,2.01,.137,.136,0xe1d0b5)
   B(gap,z+s*.29,3.147,1.997,.169,.066,sill)
   B(-9.715,z,3.09,4.519,.761,.658,ash,stone)
   for(let t of [-11.623,-7.918,post])B(t,z,3.742,.41,.433,.499,sill)
  }
  for(let t of [-11.621,-7.828,post]){
   B(t,0,3.105,.569,2.771,.582,ash)
   B(t,0,4.012,.319,3.482,.241,sill)
  }
  // 层间留缝。挑檐间的短垫块从内外两面都能看见。
  courses(-8.354,0,7.265,4.166,3.628,[[.017,.166,ash,stone],[.044,.053,0xac997c]])
  courses(-8.354,0,7.246,4.072,4.17,[[-.173,.164,ash,stone],[.133,.106,fawn],[.056,.051,sill],
    [.031,.196,0xd5c3a5],[.148,.062,sill],[.185,.186,0xe7d6b9],[.258,.056,0xa89984],[.794,.114,rim],[.414,.041,0xa69c89,roofFelt]])
  for(let i=-2;i<=2;i++)B(-8.354+1.381*i,0,5.143,.035,4.441,.016,0xbfb19d)
  B(-9.741,0,3.041,4.511,4.092,.126,sill)
  B(gap,0,3.094,2.036,2.871,.055,0xb6a891)
  for(let s of duo){
   B(gap,s*.855,3.033,.309,.309,.061,iron)
   B(gap,s*.855,3.014,.254,.254,.024,pearl,bulb)
   halo(gap,s*.86,2.953,2.786)
  }
  // 大理石套边和内收窗。前面留出值班室视线，后面百叶遮阳。
  B(-9.712,0,.002,4.463,4.135,.821,umber,stone)
  for(let s of duo){
   at(x,s*1.823,s>0?0:PI,()=>{
    B(0,-.105,.733,2.884,.731,.286,umber)
    B(0,-.102,2.763,2.884,.744,.309,0xd8c8b1)
    for(let j=0;j<3;j++){
     B(0,-.09,2.915-.069*j,2.868,.855-.166*j,.065,j?ash:sill)
     for(let t of duo)B((1.396-.067*j)*t,-.09,.992,.067,.857-.182*j,1.942,j?ash:sill)
    }
    windowFrame(2.541,2.691,s>0,false,s>0?4:12)
    B(0,.154,1.021,2.868,.496,.053,0x92775e)
   })
   at(s>0?-7.671:-11.766,0,H*s,()=>{
    B(0,0,.636,2.693,.373,.399,umber)
    windowFrame(2.59,2.761,false,false,3)
    B(0,.04,2.796,2.686,.446,.289,ash)
    if(s===1)for(let t of duo)B(t*.431,.104,1.445,.052,.072,.263,steel)
   })
  }
  desk(-9.693,1.078,3.161)
  B(-9.786,.247,2.997,.654,1.196,.052,pearl,bulb)
  number(-7.958,2.158,1.548)
  B(post,2.144,1.177,.633,.074,.96,0xdce2dc)
  B(post,2.185,1.209,.588,.054,.895,0x206a99,34)
  lettering(post,2.224,1.982,'进校须知',.512,.129,milk,false,true)
  B(post,2.218,1.889,.472,.016,.016,milk)
  for(let j=0;j<11;j++)B(post-.014,2.22,1.326+j*.047,.453-(j%4===0?.093:0),.014,.015,0xa5cbd3)
  B(-7.725,2.137,3.67,.112,.206,.213,lightIron)
  at(-7.728,2.322,.172,()=>{
   B(0,0,3.752,.191,.416,.166,milk)
   B(0,.024,3.901,.223,.423,.035,rim)
   B(0,.211,3.771,.13,.071,.129,black)
   B(0,.251,3.796,.071,.041,.067,0x4a6984)
  })
  // 开启的两片铁门在内墙根并排停放，步行通道在两片门之间。
  for(let s of duo)at(gap+s*.869,1.326,H,()=>{
   for(let u of [0,.962])B(u,0,.144,.072,.071,2.458,iron)
   // 铰链固定在两侧石柱，门扇底部保留原有离地间隙。
   for(let h of [.505,2.212]){
    B(-.073,s*.119,h-.104,.084,.045,.208,iron)
    B(-.064,s*.074,h-.088,.051,.067,.176,lightIron)
    B(-.024,s*.043,h-.042,.081,.051,.084,iron)
    B(-.064,s*.074,h-.011,.059,.07,.022,steel)
   }
   for(let h of [.19,.475,1.287,1.451,2.189,2.532])B(.481,0,h,1.018,.084,.059,iron)
   lineOf(6,.95,(u,b,k)=>{
    B(.478+u,0,.159,.036,.056,2.359,iron)
    for(let h of [.358,2.39])loop(.478+u,0,h,.068,.12)
    if(k%2)loop(.476+u,.026,1.396,.067,.074,brass)
   })
   B(.905,0,1.028,.074,.11,.268,steel)
  })
  lamppost(-4.316,2.206)
  tallPier(5.197,1.726,.913,.948,2.42)
  folded(4.725,1.721,-1,.573,true)
  bed(-10.102,3.338,4.931,1.523,true);bed(-10.252,-3.049,4.441,1.366,true)
  verge(-1,12.023,14.617)
  fence(5.649,0,3.333,1,true)
  fence(15.486,0,8.116,1,true)
  for(let u of [8.986,15.479])tallPier(u,0,.694,.741,2.879)
  lamppost(6.708,2.474)
  for(let s of duo)curbside(3.931,-10.832,5.637,s,true)
  place.view=[...dot(-1.843,14.754),...dot(-2.303,.663)]
  place.h=5.131
  place.size=49
 }
 // 生活园区北门。山花下面是一孔半圆大拱和两孔平梁小门。
 function seventh(){
  const pale=0xf2dfbc,peach=0xdcb591,dark=0x815141,base=0x67574f,spring=4.047,r=3.114
  const center=-1.459,z=-7.54,W=10.074,D=8.412
  function jamb(x,w,d,h,small=false){
   B(x,0,.004,w,d,h,pale,stone)
   B(x,0,.008,w+.076,d+.16,1.438,base,stone)
   B(x,0,1.425,w+.105,d+.23,.124,sill)
   for(let t of duo){
    B(x,t*(d*.5+.054),1.537,w*.693,.169,h-1.55,dark)
    if(!small){
     B(x,t*(d*.5+.14),1.487,.164,.159,h-1.53,0xe1bd97)
     B(x,t*(d*.5+.175),h-1.023,.357,.189,.743,rim)
    }
   }
   courses(x,0,w,d,h-.146,[[.215,.134,dark],[.344,.127,0xa7644d],[.507,.099,0x704237],[.633,.118,pale]])
   cover(x,0,w,d)
  }
  // 白篷由中心脊、分段帆布、两条短隔栏构成。主路和两侧通道独立可走。
  function canopy(){
   keep(center,z,W+.346,D+.381)
   for(let s of duo){
    let x=center+s*(W*.5-.087)
    for(let i=0;i<4;i++){
     let v=z-D*.5+i*D/3
     B(x,v,.019,.102,.102,3.398,0xc2c7c3)
     B(x,v,.024,.137,.142,.96,0x726b60)
     for(let j=0;j<5;j++)B(x,v,.156+j*.164,.151,.154,.076,0xe6b745)
     overheadBar(x,v,3.191,x-.872*s,v,3.607,.059,steel)
     overheadBar(x,v,3.441,center,v,4.131,.093,0x9a9da0)
    }
    let v=z+s*D*.5
    B(center,v,3.204,W,.071,.484,0xd5d9dc)
    B(x,z,3.258,.114,D+.185,.346,0x9a9d9a)
    // Two taut roof halves under the existing ridge beam and light strips.
    const rise=.54,pitch=-s*atan2(rise,W*.5),run=hypot(W*.5,rise)
    B(center+s*W*.25,z,3.846,run+.056,D+.293,.083,0xdde0e2,overheadSteel,pitch)
    for(let i=0;i<4;i++){
     const seam=z-D*.5+i*D/3
     B(center+s*W*.25,seam,3.931,run+.064,.056,.026,0xb6bdc0,overheadSteel,pitch)
    }
    for(let i=0;i<9;i++)B(center,v,3.669+i*.052,W*(1-(i+.58)/9),.075,.053,0xd3d9d6)
    B(center,v,3.191,W,.119,.053,0xbfc8ce,6)
    for(let t of duo)overheadBar(center,v+t*.019,4.137,center+t*W/2,v+t*.019,3.594,.082,0xb5b9b8)
    B(center+s*.761,z,3.576,.137,3.031,.078,0xffefc7,bulb)
    halo(center+s*.761,z,3.477,3.568)
   }
   // The two red emblems sit on the outside drop of the white tent.
   for(const x of [-1.927,.651]){
    const edge=z+D*.5+.068
    for(const t of duo)B(x+t*.092,edge,3.501,.143,.048,.066,claret,6)
    for(let j=0;j<5;j++)B(x,edge,3.446-j*.054,.384-.074*j,.048,.056,0xb72d3b,6)
   }
   B(center,z,4.156,.211,D+.356,.101,0xb0b8bc,cornice)
   for(let x of [-1.938,-4.316]){
    for(let v of [-4.301,-6.422,-8.541,-10.666]){
     B(x,v,.057,.108,.11,1.119,0x9e9f99)
     B(x,v,.056,.377,.364,.172,0x777878)
    }
    for(let h of [.219,1.035])B(x,-7.47,h,.061,6.453,.068,0xc6c6bb)
    B(x,-7.471,.243,.044,6.356,.806,0xbcc2bb,52,1.87)
   }
   soft(center,z,W,D,0,.59)
  }
  // 外拱和背拱用同样的块石组装。每个露出的拱脚上方都有一座券石。
  at(0,0,0,()=>vault(r*2,r,1.594,pale,stone,21),spring)
  B(0,0,spring+r,r*2+.013,1.594,.879,pale,stone)
  for(let s of duo)at(0,s*.809,s>0?0:PI,()=>{
   at(0,0,0,()=>archTrim(2*r,r,.176,.147,rim,0,21),spring)
   for(let i=1;i<16;i++){
    let a=i*PI/16,h=r+(i<=3||i>=13?.354:.721)
    overheadBar(cos(a)*(r+.204),.022,spring+sin(a)*(r+.204),cos(a)*h,.022,spring+sin(a)*h,.033,0xbd9d79)
   }
   B(0,.111,spring+r-.154,.625,.22,.765,rim)
   B(0,.134,spring+r-.266,.476,.225,.122,sill)
  })
  for(let s of duo){
   let u=s*4.696
   jamb(u,1.97,2.052,8.024)
   jamb(s*8.99,1.136,1.82,5.264,true)
   B(s*3.409,0,.006,.602,1.583,8.036,pale,stone)
   B(s*3.406,0,.008,.669,1.649,1.029,0x826955,stone)
   B(s*3.439,0,spring-.106,.764,1.849,.157,fawn)
   B(s*7.038,0,3.538,2.882,1.556,1.782,pale,stone)
   for(let t of duo){
    B(s*7.038,t*.792,4.058,2.728,.141,.758,pale)
    B(s*7.029,t*.793,3.697,2.695,.101,.439,sill)
    lineOf(9,2.364,x=>B(s*7.029+x,t*.844,3.848,.16,.125,.268,0xe9cfa9))
    B(s*7.034,t*.882,3.397,.387,.205,.786,rim)
    B(s*7.051,t*.859,4.717,2.729,.143,.077,0xc4a788)
   }
   courses(s*7.65,0,3.941,1.852,5.269,[[0,.627,peach,stone],[.306,.153,sill],[.37,.106,pale]])
   B(s*8.987,0,6.155,.91,1.176,.264,peach)
   courses(u,0,2.104,2.314,8.271,[[0,1.058,0xd9ad88,stone],[.329,.19,pale],[.673,.102,0xad856a],[.832,.167,rim]])
   for(let t of duo){
    B(u,t*1.209,8.438,.328,.229,.154,0x544334)
    B(u,t*1.214,8.584,.273,.211,.078,pearl,bulb)
    halo(u,t*1.404,8.687,3.188)
   }
   // 对开的主门叶折向门内，中央圆牌两面各有「復」字。门外留足转弯空间。
   at(s*2.991,.046,H,()=>{
    B(1.417,0,.154,2.813,.093,.081,black)
    for(let x of [0,2.817]){
     B(x,0,.028,.136,.144,3.346,black)
     for(let y of [.156,1.102,2.733,3.363])B(x,0,y,.181,.186,.104,0x616463)
     B(x,0,3.462,.097,.106,.163,black)
    }
    for(let y of [.503,1.051,2.423,2.706])B(1.416,0,y,2.817,.093,.095,black)
    lineOf(14,2.754,(x,b,j)=>{
     const top=2.967+.357*((j-6.5)/7)**2,u=1.412+x
     B(u,0,.071,.048,.053,top,black)
     B(u,0,top+.01,.086,.085,.117,iron)
     B(u,0,top+.123,.041,.042,.102,black)
     if(j%2===1)loop(u,.052,.821,.088,.167,0x4c4a44)
    })
    for(let t of duo)at(1.412,t*.107,t>0?0:PI,()=>badge(0,0,1.717,.561,true))
   })
   for(let v of [5.754,8.269]){
    B(s*v,-.584,.045,.139,.137,2.921,black)
    for(let y of [.215,.676,1.344,2.207,2.462])B(s*v,-1.537,y,.091,1.914,.077,black)
    lineOf(12,1.833,t=>B(s*v,-1.537+t,.089,.054,.063,2.689,iron))
   }
  }
  B(0,0,8.036,7.898,1.797,1.491,peach,stone)
  // 用拱门相同的洗墙材质照亮题字底板，夜里仍保留原有的深色字。
  B(0,.893,8.186,7.451,.045,1.056,peach,34)
  for(let [y,w,h,d,c] of [[7.952,7.747,.132,1.998,sill],[8.081,7.607,.127,2.082,pale],[9.225,7.783,.096,2.066,sill],[9.319,7.972,.176,2.336,rim],[9.493,8.673,.095,2.52,0xb69779]])B(0,0,y,w,d,h,c,cornice)
  lettering(0,.945,8.708,'复旦大学江湾生活园区',6.286,.707,0x572f21)
  // A narrow shadow line on the arch, interrupted by the keystone.
  for(let j=0;j<28;j++){
   const a=j*PI/28,b=(j+1)*PI/28,R=r+.143,m=(a+b)*.5
   // One broad intrados follows the masonry all the way through the opening.
   B((r-.027)*cos(m),0,spring+(r-.027)*sin(m)-.096,.381,1.761,.192,j%2?0xdccdb5:0xdecdb3,overheadSteel,m+H)
   overheadBar(R*cos(a),.919,spring+R*sin(a),R*cos(b),.919,spring+R*sin(b),.049,0x775445)
  }
  for(const x of [-4.696,4.696]){
   B(x,1.168,.379,.359,.168,.157,0x564843,6)
   B(x,1.201,.532,.306,.131,.074,pearl,bulb,.676)
   halo(x,1.481,.629,1.994)
  }
  B(8.975,1.087,2.375,.686,.111,.398,0x4a392c)
  B(8.975,1.141,2.409,.632,.042,.331,0xe6b968)
  lettering(8.975,1.184,2.567,'7号门',.518,.183,0x473225)
  canopy()
  guard(12.17,-1.504,4.896,4.095,3.637,1)
  for(let i=0;i<3;i++){
   let x=10.09+2.068*i
   B(x,.618,.116,.314,.241,3.397,dark,stone)
   B(x,.626,3.285,.478,.422,.306,fawn)
  }
  fence(-9.609,0,5.803,-1)
  fence(14.697,.011,21.617,1)
  // The two side passages share the pavement's exact outer vertices, millimetre
  // grades and world-space joints. Extend the east return to the guard plinth.
  ;(current.jwLateGround??=[]).push(site=>{
   const pave=pts=>{
    for(const [i,j,k] of T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,z)),[]))
     site.tri(pts[i],pts[j],pts[k],0xc5bdae,91,0)
   }
   pave([[433.78,916.09,.058],[435.42,913.24,.058],[435.65,912.83,.049],
    [441.81,916.3,.049],[442.13,916.36,.050],[444.23,917.55,.050],
    [444.45,917.78,.049],[445.27,918.25,.049],[445.68,918.49,.050],
    [448.15,919.90,.050],[447.92,920.31,.058],[446.32,923.14,.058],
    [442.42,920.99,.058],[442.17,920.94,.058],[442.03,921.01,.058],
    [440.31,920.04,.058],[440.30,919.89,.058],[440.12,919.69,.058]])
   pave([[440.55,904.06,.050],[440.77,903.66,.058],[442.37,900.82,.058],
    [446.74,903.24,.058],[447.11,903.30,.058],[447.39,903.02,.058],
    [447.29,902.74,.058],[446.93,902.55,.058],[447.08,902.22,.058],
    [451.08,904.59,.058],[451.03,904.73,.058],[451.13,904.83,.058],
    [450.93,905.19,.058],[450.92,905.48,.058],[451.11,905.70,.058],
    [454.91,907.88,.058],[453.32,910.72,.058],[453.09,911.12,.050],
    [451.01,909.98,.050],[450.60,909.75,.049],[449.35,909.06,.049],
    [449.03,908.99,.050],[446.94,907.81,.050],[446.72,907.58,.049],
    [444.79,906.48,.049],[444.40,906.26,.050]])
  })
  place.view=[...dot(.116,20.041),...dot(0,.18)]
  place.h=9.84
  place.size=51
 }
 function eighth(){
  // 0 号楼南侧翼与宿舍值班房在像素平面上稍宽，门岗退让 40cm 避开彼此墙面。
  guard(-5.284,-.177,2.978,3.788,3.26,1)
  for(let s of duo){
   tallPier(s*3.428,0,.729,.973,2.518,true)
   globe(s*3.428,0,2.784)
   folded(s*3.038,-.132,-s,.753)
   curbside(3.338,-5.828,5.716,s)
  }
  fence(-6.866,1.176,3.387,-1)
  fence(3.826,.038,2.899,1)
  number(3.428,.517,1.563)
  place.view=[...dot(.125,13.86),...dot(0,.121)]
  place.h=4.666
  place.size=34
 }
 ;[third,fourth,fifth,sixth,seventh,eighth][n-3]()
 seed=prev
}
