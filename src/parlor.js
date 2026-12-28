// Interior furnishings fitted to the continuous, walkable model. The original
// standalone hall has a deeper rear gallery, so use the current slab edges as
// datums. All of these details use the shared voxel and lettering batches.
function jwParlor(){
 const steel=0xa4a8a5,slip=0x303841,navy=0x234765
 const bronze=0x856849,paper=0xfffbed,off=0x212128
 const first=.138,second=5.019,third=8.987,fourth=12.957
 // Freestanding channel letters. Read each row as runs of joined pixels, so
 // a solid stem or a long crossbar costs a single box, without any textures.
 const letters={
  D:[30,17,17,17,17,17,30],a:[0,0,14,1,15,17,15],
  t:[8,8,30,8,8,9,6],S:[15,16,16,14,1,1,30],
  l:[12,4,4,4,4,4,3],o:[0,0,14,17,17,17,14],
  n:[0,0,30,17,17,17,17],e:[0,0,14,17,31,16,15],r:[0,0,22,25,16,16,16],
  d:[1,1,15,17,17,17,15],W:[17,17,17,21,21,21,10],
  F:[31,16,16,30,16,16,16],I:[14,4,4,4,4,4,14],H:[17,17,17,31,17,17,17],
  U:[17,17,17,17,17,17,14],B:[30,17,17,30,17,17,30],M:[17,27,21,21,17,17,17],
  T:[31,4,4,4,4,4,4],E:[31,16,16,30,16,16,31],'♥':[0,10,31,31,31,14,4]
 }
 function channelLetters(word,u,z,b,width,height,front,side,depth){
   const pitch=width/word.length,dy=height/7
   for(const [i,ch] of [...word].entries()){
    if(!letters[ch])continue
    const px=pitch/(ch==='♥'?4.07:6.31)
    let pixels=letters[ch].map(v=>[16,8,4,2,1].map(flag=>v&flag))
    for(let row=0;row<7;row++)for(let col=0;col<5;col++)if(pixels[row][col]){
     let w=1,h=1
     while(pixels[row][col+w])w++
     while(row+h<7&&pixels[row+h].slice(col,col+w).every(Boolean))h++
     for(let r=row;r<row+h;r++)pixels[r].fill(0,col,col+w)
     let x=u+pitch*(i-(word.length-1)*.5)+px*(col-2+(w-1)/2),y=b+(7-row-h)*dy
     B(x,z,y,px*w+.001,depth,h*dy+.002,ch==='♥'?0x9c2036:side,6)
     B(x,z+depth*.5,y+.001,px*w+.002,depth*.3,h*dy+.002,ch==='♥'?0xd72b47:front,6)
    }
   }
 }
 function salon(){
  at(-1.123,-14.772,0,()=>{
   B(0,0,third,4.172,.446,.272,0x34343a,6)
   B(0,0,third+.26,4.209,.456,.041,0x565358,6)
   channelLetters('DataSalon',0,0,third+.3,4.086,.728,0x993448,0x79213a,.114)
  })
 }
 function pingPong(sign){
  at(2.487*sign,-11.353,0,()=>{
   const y=third+.007,frame=0x343d46
   for(let s of duo){
    // Uprights, paired castors and the cross braces of the folding base.
    for(let t of duo){
     let x=t*.584
     B(x,s*.323,y+.101,.058,.058,.528,frame,6)
     B(x,s*.323,y+.096,.074,.517,.072,frame,6)
     B(t*.595,s*1.11,third,.118,.126,.049,0x222936)
     overheadBar(x,s*.389,y+.16,x,s*.962,y+.613,.041,0x788594)
     for(let k of duo){
      let z=s*.323+k*.194
      B(x,z,y+.047,.067,.093,.094,frame,6)
      B(x,z,third,.061,.088,.098,0x1f2632)
      B(x,z,y+.026,.073,.045,.045,steel)
     }
     B(t*.766,s*.696,y+.639,.027,1.139,.034,0x5281ad,6)
    }
    B(0,s*.321,y+.267,1.217,.047,.053,frame,6)
    B(0,s*1.108,y+.174,1.187,.052,.044,frame,6)
    B(.806*s,0,y+.68,.151,.076,.042,frame)
    B(.839*s,0,y+.711,.045,.048,.295,frame)
    B(.837*s,0,y+1.006,.056,.054,.024,steel)
   }
   // A thin square mesh behind the existing white top tape.
   for(let t=-17;t<=17;t++)B(.044*t,0,y+.814,.009,.022,.174,slip)
   for(let j=1;j<=4;j++)B(0,.011,y+.8+.041*j,1.589,.011,.008,slip)
   if(sign>0){
    // A second bat lies next to the red one already on the table.
    at(-.287,.934,-.278,()=>{
     disc(0,0,y+.792,.097,.015,0xdaaa78,6,7)
     disc(0,0,y+.807,.093,.009,0x272b34,6,7)
     B(0,.136,y+.794,.047,.144,.021,0xaf754d,6)
     B(0,.184,y+.815,.035,.012,.005,0xefd3a4)
    })
   }
  })
 }
 function roofFins(){
  // The photograph shows a series of nested rectangles turning the corners
  // of the void. Leave the surrounding corridor soffits and doors intact.
  at(-2.376,-17.047,0,()=>{
   let h=16.076
   B(0,0,h+.139,12.964,15.407,.057,0x212431)
   for(let i=0;i<43;i++){
    let x=6.431-.144*i,z=7.644-.144*i,c=i%5?0x544f49:0x696057
    for(let s of duo){
     B(0,s*z,h,2*x+.053,.047,.147,c,6)
     B(s*x,0,h,.051,2*z-.051,.147,c,6)
    }
   }
   B(0,0,h+.027,.538,3.136,.132,0x3d3f43)
   B(0,0,h+.011,.38,3.054,.019,0x514f4b)
   function spot(x,z){
    B(x,z,h-.041,.204,.204,.056,0x868785,6)
    B(x,z,h-.067,.137,.142,.035,0xfff7df,4)
   }
   for(let s of duo)for(let k=-3;k<=3;k++){
    spot(s*5.611,k*1.771)
    spot(k*1.575,s*6.725)
    if(abs(k)<3){
     spot(s*3.31,k*1.705)
     spot(k*1.309,s*4.316)
    }
   }
   for(let s of duo){
    B(s*6.453,0,h-.046,.14,15.442,.472,0x63594f,6)
    B(0,s*7.693,h-.046,12.923,.133,.472,0x63594f,6)
    B(0,s*7.707,h-.059,12.871,.144,.042,steel,6)
   }
  })
 }
 function display(){
  at(-2.493,-14.887,0,()=>{
   // Screen off, as in the daytime hall. Two narrow grilles flank the frame.
   B(0,.182,4.135,9.318,.056,.047,0x171b21)
   B(0,.158,1.633,9.443,.078,.051,0x434045)
   for(let side of duo){
    const x=4.897*side
    B(x,.081,2.815,.218,.145,1.062,0x88837d,6)
    for(let k=-4;k<=4;k++)B(x+k*.021,.159,2.876,.012,.015,.932,0x373934)
    B(x,.059,2.456,.171,.126,.289,0xb9aca1,6)
    B(x,.126,2.553,.066,.023,.079,0x606361)
   }
   // The three school colours and their caption strips wrap the plinths.
   for(let [x,w,c,title,caption] of [
    [-3.324,3.224,0x9d2633,'FITI HUB','复旦大学 信息与通信工程'],
    [-.602,2.223,0x233965,'I ♥ BME','生物医学工程'],
    [2.469,3.908,0x1f3763,'Hello World','复旦大学计算与智能创新学院']
   ]){
    let withHeart=x>1,withBadge=x< -1,dx=withHeart?-.062:withBadge?.133:0
    B(x,.498,.138,w-.008,.345,.219,c,6)
    B(x,.487,.139,w,.391,.04,0x3a3431,6)
    B(x,.488,.349,w,.371,.042,tint(c,1.21),6)
    const middle=!withHeart&&!withBadge
    B(x,.478,.39,w-.008,.158,.626,middle?0xf1ebdc:withBadge?0x7e2634:0x233658,6)
    B(x,.483,.989,w-.007,.171,.049,tint(c,1.43),6)
    lettering(x,.68,.269,caption,w-.181,min(.176,(w-.181)/caption.length),paper,false,true)
    const length=w-.18-2*abs(dx),h=withBadge?.465:.423
    channelLetters(title,x+dx,.589,.688-h*.5,length,h,middle?navy:0xfff9e7,middle?slip:0xab998d,.079)
   }
   // Both outer hearts are set forward, keeping their silhouette clear from
   // the last D and the leading F when approaching through either aisle.
   function heart(x,z,s){
    for(let [j,w] of [.079,.211,.338,.452,.541].entries()){
     B(x,z,.443+j*.073*s,w*s,.107,.084*s,j<2?0xb62031:0xd3313a,6)
    }
    for(let t of duo)B(x+t*.139*s,z,.808,.203*s,.104,.083*s,0xde3541,6)
   }
   heart(4.599,.587,1.11)
   heart(-4.906,.593,1)
  })
 }

 function wayfinding(){
  const ys=[first,second,third,fourth]
  for(const [i,y] of ys.entries()){
   // The stair flights change sides at the table-tennis landing. The upper
   // floor numbers occupy display frames between the doorways, well clear
   // of the room numbers and the adjacent return wall.
   let x=i===2?-8.989:4.833
   if(i){
    let text=['','2F ↗ 3F','4F ↖ 3F ↘ 2F','4F ↙ 3F'][i]
    let w=i===2?2.301:1.882
    B(x,-29.191,y+2.656,w+.089,.163,.397,0x736b63,6)
    B(x,-29.084,y+2.693,w,.072,.325,navy,6)
    lettering(x,-29.031,y+2.854,text,w-.102,i===2?.241:.267,paper,false,true)
    const u=i===2?-8.828:2.461
    B(u,-28.975,y+1.408,1.189,.049,.607,0xfff8e7,6)
    for(let t of duo)B(u+t*.488,-28.943,y+1.412,.089,.026,.601,0x63819a)
    lettering(u,-28.93,y+1.706,(i+1)+'F',.707,.439,navy)
   }else{
    const u=5.515
    B(u,-29.218,y+1.127,.774,.103,.967,0xe2dbca,6)
    B(u,-29.146,y+1.175,.721,.062,.876,0xfff8e7,6)
    B(u,-29.104,y+1.921,.667,.034,.083,0x344f67)
    lettering(u,-29.09,y+1.594,'1F',.602,.436,navy)
   }
  }
  // Two-colour printed floor diagrams in a selection of existing frames.
  // An outer ring, central well and side wings mirror the gallery layout.
  function plan(x,z,y){
   B(x,z,y,1.189,.037,.606,0xefece0,6)
   B(x,z+.021,y+.522,1.188,.019,.079,0x648398)
   for(let s of duo){
    B(x+s*.238,z+.021,y+.095,.071,.023,.345,0x849ead)
    B(x,z+.021,y+.261+.163*s,.569,.023,.049,0x849ead)
    for(let t of duo)for(let i=0;i<3;i++)B(x+s*(.329+i*.088),z+.022,y+.219+.143*t,.073,.024,.106,0x9faca5)
   }
   B(x-.144,z+.024,y+.152,.273,.025,.186,0xc4cebd)
   B(x+.169,z+.047,y+.084,.057,.023,.059,0xb44835)
  }
  for(let y of [second,third,fourth]){
   plan(-4.779,-28.974,y+1.412)
   at(-12.397,-26.862,H,()=>plan(-1.601,.188,y+1.412))
  }
  // The lobby floor has double dark inlay and a ring around each round column.
  for(let s of duo){
   ring(s*3.567,.326,.144,.832,.097,.011,0x604e46,0,20)
   B(s*3.567,-1.463,.143,.112,1.976,.012,0x654e41)
   B(s*3.567,2.627,.144,.112,3.001,.012,0x654e41)
   for(let t of duo){
    B(s*2.751,-4.927+.185*t,.144,5.404,.069,.008,0x6e5847)
    B(s*(4.211+.171*t),-8.598,.146,.073,6.872,.008,0x6e5847)
   }
  }
  // The dark entrance mat sits flush with the tiled floor.
  B(0,3.225,.141,4.813,1.44,.014,0x655f57,6)
  for(let j=-5;j<=5;j++)B(0,3.225+.12*j,.154,4.68,.029,.004,0x756d62)
 }
 function notebook(x,z,y,yaw,tone){
  at(x,z,yaw,()=>{
   B(0,0,y,.224,.267,.014,tone,6)
   B(.004,0,y+.014,.208,.251,.008,paper,6)
   for(let j=0;j<5;j++)B(-.016,-.076+.029*j,y+.022,.129-(j%3)*.018,.006,.003,0x9d9c8d)
   B(.117,.016,y+.013,.014,.178,.016,0x414555,6,0,-.11)
  })
 }
 function thermos(x,z,y,c){
  B(x,z,y,.082,.084,.211,c,6)
  B(x,z,y+.177,.087,.087,.018,steel)
  B(x,z,y+.204,.086,.086,.044,0x443738)
  B(x,z,y+.243,.072,.069,.013,tint(c,.82))
 }
 function laptop(x,z,y,a){
  at(x,z,a,()=>{
   B(0,0,y,.348,.255,.018,steel)
   B(0,-.047,y+.018,.297,.122,.006,off)
   for(let j=-1;j<=1;j++)B(0,-.048+.037*j,y+.024,.286,.02,.004,0x52555b)
   B(0,.067,y+.018,.099,.066,.005,0x838887)
   B(0,-.124,y+.017,.351,.024,.204,0x292932)
   B(0,-.111,y+.042,.325,.008,.164,0x536776)
   B(-.06,-.105,y+.051,.189,.006,.137,0xb0c1ba)
   for(let i=0;i<4;i++)B(-.076,-.101,y+.166-.021*i,.109+.014*(i%3),.005,.008,0x778c8c)
  })
 }
 function lounge(){
  let y=5.792
  for(let [k,[x,z]] of [[-6.896,-17.46],[-4.527,-17.46],[-2.213,-16.891],[.792,-17.568],[.387,-21.719]].entries()){
   if(k===1||k===4)laptop(x-.134,z+.018,y,H+.09)
   else notebook(x-.289,z+.064,y,H+.115,navy)
   thermos(x+.292,z-.633,y,k%2?0xc96252:0xd1d2c7)
  }
  for(let [i,[x,z]] of [[-7.148,-21.107],[-2.134,-20.821],[-2.669,-23.477]].entries()){
   notebook(x-.047,z+.016,5.738,.32-i*.41,0x4f5c63)
   thermos(x+.247,z+.018,5.738,i?0x759887:0xab5545)
  }
  for(let j=0;j<4;j++){
   let z=-10.622-j*4.213,x=-11.927
   notebook(x+.146,z+.484,5.804,.021+j*.136,0x63596e)
   thermos(x-.097,z+.054,5.804,j%2?0x273945:0xf0e1c2)
   if(j%2)continue
   // Shoulder bag against the existing chair, wholly inside its footprint.
   B(-11.096,z+.447,5.521,.246,.326,.234,0x423946)
   B(-11.223,z+.447,5.542,.052,.257,.134,0x954030)
   B(-11.096,z+.447,5.754,.222,.295,.049,slip)
   B(-11.095,z+.447,5.824,.037,.181,.033,off)
   for(let s of duo)B(-11.095,z+.447+.078*s,5.799,.037,.033,.043,off)
  }
 }
 // The front columns read as round against the slatted grille. The shallow
 // sleeves sit just outside the original octagonal cores and their footings.
 function hallLighting(){
  const trim=0x4d4140
  for(let s of duo){
   const x=s*3.567
   ring(x,.326,.14,.726,.049,.122,0x4a4140,6,16)
   ring(x,.326,.262,.691,.055,3.958,0xfff6e9,6,16)
   for(let j=1;j<5;j++)ring(x,.326,.119+.791*j,.721,.012,.011,0xd6caba,6,16)
   B(x,.934,3.849,.189,.211,.182,0xf5f3e9,6)
   B(x,.998,3.812,.158,.153,.084,0x3d4859,6)
   B(x,1.01,3.794,.097,.095,.035,0x283445,6)
   // The yellow folding caution sign by the pillar.
   at(x+s*.889,.387,.113*s,()=>{
    for(let t of duo){
     at(0,.147*t,-H*t,()=>B(0,0,.156,.036,.393,.551,0xf8cb29,overheadSteel,.331))
     B(0,t*.232,.145,.432,.078,.059,0xcb9524,6)
    }
    B(0,.016,.686,.419,.239,.056,0xffd724,6)
    B(0,.017,.709,.167,.175,.035,0xc38e10,6)
    lettering(0,.218,.349,'小心地滑',.339,.079,0x433025)
   })
   B(3.123*s,.326,.144,5.846,.092,.012,trim,6)
   for(let z of [2.096,2.362])B(3.118*s,z,.144,6.235,.08,.012,trim,6)
   B(s*3.567,-3.726,.143,.112,2.584,.013,trim,6)
   B(s*3.567,-9.436,.144,.112,8.686,.012,trim,6)
   // Bright wall returns and high air slots at the two sides of the foyer.
   at(6.411*s,-2.404,-H*s,()=>{
    B(0,0,.138,7.645,.08,4.048,0xf4eee1)
    B(0,.051,.138,7.652,.078,.133,trim,6)
    for(let j=0;j<4;j++)B(0,.057,3.423+j*.077,6.842,.057,.044,0x887e74,6)
    B(-.237,.042,1.339,2.196,.092,1.214,0x5a6468,6)
    B(-.237,.096,1.391,2.079,.053,1.111,0x364454,6)
    B(-.237,.126,1.433,2.003,.034,.025,0xaeb2ae,6)
   })
  }
  B(0,.326,.144,.404,.092,.012,trim,6)
  for(let t of duo)B(0,-4.927+.185*t,.144,.101,.069,.008,0x6e5847)
  // A pale beam and narrow shadow gap reproduce the transition from the
  // charcoal entrance grille to the higher central void.
  B(0,-6.339,3.728,12.817,.392,.561,0xf0dfc8,6)
  B(0,-6.099,4.124,12.798,.127,.081,0xfdf2dd,6)
  B(0,-6.047,4.207,12.798,.062,.048,0x635c59,6)
  for(let x of [-4.221,-2.128,0,2.128,4.221])for(let z of [-4.855,-1.804,1.299]){
   B(x,z,4.103,.228,.227,.148,0x575052,6)
   B(x,z,4.091,.166,.198,.049,0xfff9e9,4)
   B(x,z,4.09,.191,.143,.049,0xfff9e9,4)
  }
 }
 function studyBoard(){
  // Inlaid double lines form an uninterrupted grid below the study tables.
  for(let d of [-.14,.14]){
   for(let x of [-8.063,-3.37,.632])B(x+d,-20.155,second+.001,.071,8.985,.009,0x56423b,6)
   for(let z of [-24.472,-19.923,-15.838])B(-3.7155,z+d,second+.001,9.046,.071,.01,0x56423b,6)
  }
  // Keep the plaque at the corner of the planting bed, clear of the stair.
  at(1.636,-23.826,PI-.059,()=>{
   B(0,0,second,.646,.26,.059,0x43444a,6)
   B(0,0,second+.059,.069,.066,.631,0xa39c95,6)
   B(0,0,second+.602,.674,.079,.724,0x383e45,6)
   B(0,.046,second+.63,.616,.036,.636,0xe1d9ca,6)
   B(0,.078,second+1.024,.611,.033,.256,0x24394b,6)
   lettering(0,.106,second+1.153,'共享学习区',.516,.097,0xfff7e1)
   for(let i=0;i<5;i++)B(0,.071,second+.722+.053*i,.454,.018,.018,0x514a45)
  })
 }
 function galleryPlant(x,z,y){
  B(x,z,y,.457,.456,.523,0xe3d7c9,6)
  B(x,z,y+.521,.474,.471,.037,0xf7efe1,6)
  B(x,z,y+.558,.324,.323,.166,0xc8c1af,6)
  B(x,z,y+.717,.372,.361,.041,0x64594c,6)
  for(let i=0;i<8;i++){
   let t=i*2.4,d=.083+.012*i
   B(x+sin(t)*d,z+cos(t)*d,y+.754,.141,.124,.1+.072*(i%4),[0x476533,0x305334,0x5f803b][i%3],2,0,t)
  }
 }
 function noticeCase(x,z,y,w){
  B(x,z,y,w,.078,1.102,0x857b72,6)
  B(x,z+.041,y+.046,w-.097,.036,1.016,0xd4dce0,6)
  let n=round(w/.578),step=(w-.174)/n
  for(let j=0;j<n;j++){
   let u=x+(j+.5-n/2)*step
   B(u,z+.074,y+.123,step-.032,.022,.869,0xf6fbfa,4)
   B(u,z+.092,y+.852,step-.087,.024,.057,j%2?0x9dabbc:0x8396b1)
   for(let v=0;v<5;v++)B(u,z+.091,y+.754-.084*v,step-.091-.036*((j+v)%3),.018,.028,0xa1a9af)
  }
 }
 function lifts(y){
  // Twins facing the open end of the table-tennis gallery. Align with the
  // lower lift bank, inside the wall return behind the west corner pier.
  at(-12.388,-11.903,H,()=>{
   B(0,-.055,y,6.008,.199,3.453,0xe6dece,6)
   B(0,.052,y,6.002,.054,.092,0x6a625a,6)
   for(let s of duo){
    let x=1.604*s
    B(x,.082,y,1.929,.113,2.538,0x645f59)
    B(x,.147,y+.021,1.779,.047,2.398,0x424346)
    for(let t of duo){
     B(x+t*.445,.184,y+.031,.874,.063,2.364,0xb9b8b2,6)
     B(x+t*.841,.221,y+.032,.053,.019,2.363,0xa09e99,6)
     B(x+t*.976,.154,y,.093,.174,2.531,0xa6a199,6)
    }
    B(x,.172,y+2.482,2.076,.178,.085,0xc3c0b5,6)
    B(x,.114,y+2.608,.478,.079,.19,0x34323a)
    lettering(x,.17,y+2.702,(s===-1?'▲ ':'▼ ')+(y===third?'3':'4'),.332,.127,0xffbf6b,false,true)
    B(.513*s,.161,y+1.083,.111,.108,.37,0x5b5e5e,6)
    for(let k=0;k<2;k++)B(.513*s,.222,y+1.124+k*.184,.065,.025,.066,paper,4)
   }
   B(0,.092,y+1.063,.856,.089,1.112,0x735e4b,6)
   B(0,.156,y+1.109,.78,.054,1.021,0xdcd6c8,4)
   B(.202,.193,y+1.182,.338,.025,.886,0x597f9b)
   for(let j=0;j<6;j++)B(-.162,.204,y+1.936-.09*j,.283-.056*(j%3),.016,.031,0x63788b)
   for(let j=0;j<4;j++)B(.183,.21,y+1.826-.088*j,.229-.031*(j%2),.022,.028,0xc8dcea)
   lettering(0,.142,y+2.414,'Poster',1.036,.207,0x443c37)
   lettering(0,.147,y+2.231,'海报展示栏',.814,.112,0x474444)
   let ceiling=y===third?12.314:16.239
   B(0,1.389,ceiling+.017,5.922,2.661,.32,0x3e3938)
   for(let i=-18;i<=18;i++)B(i*.16,1.389,ceiling-.054,.053,2.661,.083,0x6c6761)
   for(let x of [-2.341,-.824,.824,2.341])for(let z of [.489,1.799])B(x,z,ceiling-.076,.122,.124,.055,paper,4)
   B(0,2.692,ceiling-.045,5.968,.136,.269,0xeee3d0)
  })
  galleryPlant(-11.949,-8.527,y)
 }
 function southGallery(y){
  const upper=y===fourth,ceiling=upper?16.23:12.612
  at(0,-7.181,PI,()=>{
   // The long back wall carries two unglazed doors and a lit notice
   // case. Keep the ping-pong plaque and the lab opening around the corner.
   const c=0xf3e9df
   B(2.856,-.085,y,17.968,.158,3.635,c)
   B(2.856,.029,y,17.967,.074,.115,0x695e51,6)
   B(2.856,.051,ceiling-.096,17.926,.122,.116,0xd8cdc0,6)
   for(let x of [-2.31,2.31]){
    B(x,.071,y,1.421,.151,2.475,0x673528)
    B(x,.162,y+.045,1.271,.066,2.328,0x8b3d2e)
    B(x,.173,y+2.411,1.445,.107,.078,0x63322b)
    B(x-.432,.216,y+.947,.187,.046,.052,0xc7bbaa)
   }
   noticeCase(5.681,.061,y+1.126,3.231)
   B(-4.584,.083,y+1.453,2.475,.146,.973,0x80736a,6)
   B(-4.584,.172,y+1.507,2.386,.063,.854,0xd8e4eb,4)
   B(-4.584,.219,y+1.53,2.373,.051,.104,0x426289,6)
   lettering(-4.584,.224,y+2.086,'复旦大学',1.203,.245,0x264164)
   for(let i=0;i<3;i++)B(-4.584,.219,y+1.731+i*.067,1.596+.137*i,.034,.021,0x637488)
   if(upper)noticeCase(0,.061,y+1.161,2.514)
  })
  lifts(y)
  if(!upper){
   for(let x of [-8.114,-5.827,-3.539,-1.251,1.037,3.325,5.61])for(let z of [-8.343,-10.831,-13.266]){
    B(x,z,ceiling-.097,.183,.184,.122,0x736d6a,6)
    B(x,z,ceiling-.106,.133,.136,.029,paper,4)
    if(x<4)B(x,z,8.604,.136,.136,.056,0xfff4df,4)
   }
  }else{
   for(let x of [-5.357,2.879])galleryPlant(x,-13.462,y)
  }
 }
 at(1142.45,358.41,7*rad,()=>{
  hallLighting()
  studyBoard()
  southGallery(third)
  southGallery(fourth)
  salon()
  for(let s of duo)pingPong(s)
  roofFins()
  display()
  wayfinding()
  lounge()
 })

 // The JA105 and B103 teaching bays share a lectern but differ in depth,
 // width and door placement. Keep writing and title bars clear of glazing.
 function seminar(a){
  const w=a?8.086:6.637,D=(a?7.063:6.336)/2,f=1.753
  const sy=f+.167,x=a?-1.514:-1.298,z=-D+1.191
  at(x,z,0,()=>{
   B(0,.484,sy+.549,1.174,.057,.315,0xb29673,6)
   B(0,.515,sy+.567,1.128,.029,.276,navy,6)
   lettering(0,.539,sy+.707,'复旦大学',.911,.197,0xffecbf,false,false,true)
   notebook(.78,.023,sy+1.018,PI+.14,0x993d3a)
   B(.287,0,sy+1.048,.473,.181,.006,off)
   for(let j=0;j<4;j++)B(.287,-.06+j*.041,sy+1.054,.456,.024,.004,0x515059)
   B(.288,-.125,sy+1.049,.144,.051,.007,0x858886)
   B(.29,.163,sy+1.078,.466,.013,.283,0x7b9ba3)
   B(.342,.152,sy+1.102,.29,.011,.237,0xd5d9ce)
   for(let i=0;i<5;i++)B(.381,.141,sy+1.292-i*.03,.149+.022*(i%3),.01,.013,0x828483)
  })
  for(let s of duo){
   const u=.354*w*s,b=f+.858
   B(u,-D+.463,b,.192,.092,.021,0x6d6661)
   B(u,-D+.463,b+.021,.19,.089,.036,0xc59962)
   B(u,-D+.463,b+.057,.151,.071,.012,0x9e774f)
   for(let i=0;i<3;i++)B(u-s*(.186+.089*i),-D+.457,b,.075,.018,.016,[paper,0xffdd90,0xc5d9b5][i],6,0,.51-i*.39)
  }
  // The original motto goes above the back windows here. The retractable
  // screen covers almost the entire front wall in this compact interior.
  at(a?-1.328:0,D-(a?.18:.135),PI,()=>{
   B(0,0,f+2.974,3.699,.061,.398,bronze,6)
   B(0,.036,f+2.995,3.65,.036,.349,0x7a2f29,6)
   lettering(0,.069,f+3.173,'博学而笃志 切问而近思',3.579,.285,0xffde99,false,false,true)
  })
  const len=w/2-1.361,n=a?4:3
  for(let i=0;i<4;i++)for(const s of duo)for(let j=0;j<n;j++){
   if((j+3*i+(s>0?1:5))%7===0)continue // desk already has books
   const u=s*(.497+len/2)+(j+.5-n/2)*len/n,v=(a?-1.29:-1.067)+i*(a?.923:.832)
   const key=(j*5+i*4+(s>0?1:4))%13
   if(key<3)notebook(u,v+.029,f+.799,.09*(2-j),key?navy:0x8d463a)
   if(key===3||key===1)thermos(u+.217,v-.048,f+.799,a?0x687e82:0x828472)
   if(key===4&&i>0)laptop(u,v+.019,f+.799,-.072)
  }
 }
 function lectureDesks(){
  for(let i=0;i<7;i++)for(let s of duo){
   const j=(3*i+(s>0?2:0))%7
   if((j+i*2+(s>0?0:3))%11===0)continue
   let x=2.896*s+(j-3)*4.292/7,z=-2.638+i*1.248,y=1.742+(i+1)*.092+.8
   if((i+(s>0?1:0))%3===1&&i>0)laptop(x,z,y,-.088*s)
   else notebook(x,z,y,.103*s,i%2?0x93523b:navy)
   if(i%2===1)thermos(x+.233,z-.124,y,0xa5b2ae)
  }
 }
 function exitTile(x,z,y,s){
  B(x,z,y,.339,.059,.162,slip,6)
  B(x,z+.036,y+.013,.304,.037,.136,0x248950,4)
  B(x,z+.057,y+.076,.175,.009,.022,paper,4)
  for(let t of duo)overheadBar(x+s*.094,z+.064,y+.087,x+s*.041,z+.064,y+.086+t*.043,.021,paper)
 }
 function reliefs(){
  // Recessed chevrons sit behind the pier faces of the two balcony levels.
  function chevron(x,z,h,dx,dy,step){
   for(let t of duo)for(let i=0;i<5;i++){
    const u=x+t*(dx+.061+step*i)
    overheadBar(u-t*dx,z,h,u+t*dx,z,h-dy,.026,0xb39b7e)
   }
  }
  for(let s of duo){
   for(let h of [6.246,10.75]){
    for(let j=0;j<7;j++)if(j!==2){
     chevron(13.308+(j+.5)*(34.204-13.308)/7,s*4.47,h-.11,.207,.419,.164)
    }
    at(0,0,PI,()=>{
     for(let u of [14.216,18.085,21.952])chevron(u,4.493*s,h-.26,.123,.185,.171)
    })
   }
   at(23.528,s*7.828,s<0?0:PI,()=>{
    for(let p of [0,-4.847*s])exitTile(p+1.431,.109,1.742+.309,s)
   })
  }
 }
 function bronzeField(){
  // Mottled bronze backing and the planted gravel bed below the gilded birds.
  const w=5.759,h=8.527,base=4.662
  for(let j=0;j<23;j++){
   B(0,.16,base+j*h/23,w,.019,.018,0x70442d,6)
   for(let k=0;k<8;k++){
    let x=(k-3.5+(j%2?.25:-.25))*w/8,y=base+j*h/23
    if((j+k*3)%5===0)B(x,.159,y+.021,w*.123,.012,h/23-.021,0x915e3b,6)
    const u=x+w/16
    if(u<w/2)B(u,.16,y+.018,.014,.013,h/23-.018,0x794c32,6)
   }
  }
  for(let j=0;j<63;j++){
   const x=(j-31)*.095,z=-1.137+.063*sin(j*8.7)
   B(x,z,2.319,.092,.111,.046+.019*(j%3),[0xb9aa95,0x85796a,0xd5cbbb][j%3],6,0,.567*j)
  }
  for(let i=-2;i<=2;i++){
   let x=i*1.316,z=-.974
   for(let j=0;j<10;j++){
    let a=j*TAU/10+i,d=.159+(j%3)*.074
    overheadBar(x,z,2.362,x+d*sin(a),z+d*cos(a),2.971-.097*(j%3),.092,j%2?0x496931:0x7a993a)
   }
  }
 }
 at(793.194,662.402,-21.099*rad,()=>{
  at(39.886,-7.514,-H,()=>seminar(true))
  at(-32.788,-2.571,0,()=>seminar(false))
  at(-55.947,2.081,PI,lectureDesks)
  at(31.336,0,-H,bronzeField)
  reliefs()
 })
}

