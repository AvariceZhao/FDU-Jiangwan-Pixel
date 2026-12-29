// Model in the bike's own frame. Both wheels touch y=0. The front basket faces +X.
const cycleColours=[0x47bcdc,0xf4be32,0x61b8b8,0x2ba3d4,0xf1aa20,0x67cee2]
const mopedPaint=[0x282e36,0x5e6d74,0xeddcbe,0xeeeada,0x958f81,0x394353,0xe3f1ed,0xedcead,0x474f60,0xd8d6d0,0x263145,0x7da3a7,0x9db4bd,0x528f92,0x746b6b,0xebe3cc,0xa84035,0x363a41]
// The survey assigns 90–100 to individual scooters, including the silver one
// nearest camera 1, the mint compact and the dark red top box in camera 4.
const jwYardPaint=[0x929894,0x363a41,0xc2bdb5,0xd8e7dd,0xe5e2d3,0xcad6dc,0xc1cecd,0x8f9b96,0x1e2327,0xccbda9,0x24272b]
const jwCoverPaint=[0x656972,0xd1a195,0xe2dfce,0x54696f,0x989e97,0xd6c4a6,0x77615d,0xa7aca9,0x623a39,0xc7bca6]
function jwWheel(x,r,wide,rim,car=false,detail=true,skirt=false){
 const rub=0x232531,thick=car?.088:.047
 // The upper three rear tyre segments are enclosed by the scooter body.
 for(let i=skirt?2:0;i<(skirt?7:8);i++){
  let a=i*PI/4,m=r-thick*.5
  B(x+sin(a)*m,0,r+cos(a)*m-thick*.5,r*.863,wide,thick,rub,overheadSteel,-a)
 }
 if(car){
  B(x,0,r-.122,.231,wide+.013,.244,0x697377)
  B(x,0,r-.077,.146,wide+.037,.154,0xb5b6ae)
 }else{
  B(x,0,r-.047,.096,wide+.039,.094,0xa2aeb5)
  const n=detail?4:3
  for(let j=0;j<n;j++)B(x,0,r-.008,2*r-.059,.015,.016,0x9eaaac,overheadSteel,(j+.34)*PI/n)
 }
 if(rim){
  for(let m of [-1,0,1])B(x+sin(m*.712)*(r+.015),0,r+cos(m*.712)*(r+.015)-.024,r*.821,wide+(car?.064:.037),.042,rim,overheadSteel,-m*.712)
 }
}
function jwBasket(x,y,w,d,c,deep=.21,wire=true){
 const edge=tint(c,.81),lip=tint(c,1.106)
 B(x,0,y,w,d,.044,edge)
 for(let j of duo){
  // A wider rolled rim and dark rail give the basket a tapered silhouette.
  B(x+j*w*.491,0,y+deep,.034,d+.025,.037,lip)
  B(x,j*d*.484,y+deep,w+.023,.029,.037,lip)
  for(let k of duo)B(x+j*w*.459,k*d*.451,y,.028,.033,deep+.019,c,overheadSteel,-.07*j)
  if(wire){
   B(x+j*w*.477,0,y+deep*.515,.019,d,.018,c)
   B(x,j*d*.459,y+deep*.515,w,.022,.018,c)
   B(x+j*w*.478,0,y,.024,.018,deep,c)
  }
 }
}
function jwBicycle(col=0,detail=true){
 // Two surveyed bikes along the Cross II road have a white frame,
 // blue inner rims, a sloping blue battery tube and a black wire basket.
 const twoTone=col==='sky-white',frame=twoTone?0x39b4d7:col==='graphite'?0x393e47:cycleColours[col%6],charcoal=0x282932,al=0x778289
 const fork=twoTone?0xe5e7dc:frame
 jwWheel(-.523,.334,.061,frame,false,detail)
 jwWheel(.53,.334,.061,0,false,detail)
 if(twoTone){
  for(const x of [-.523,.53])for(let i=0;i<8;i++){
   let a=i*PI/4
   B(x+sin(a)*.292,0,.323+cos(a)*.292,.25,.065,.022,frame,overheadSteel,-a)
  }
  overheadBar(-.056,0,.405,.305,0,.696,.088,frame)
  overheadBar(-.539,0,.349,-.386,0,.78,.026,charcoal)
  B(-.414,0,.757,.238,.168,.035,charcoal)
  B(-.411,0,.727,.113,.18,.058,al)
 }
 overheadBar(-.539,0,.342,-.245,0,.728,.038,fork)
 overheadBar(-.521,0,.335,-.036,0,.364,.081,tint(fork,.91))
 overheadBar(-.098,0,.339,-.259,0,.789,.069,frame)
 if(twoTone)overheadBar(-.088,0,.358,.361,0,.629,.089,fork)
 else overheadBar(-.116,0,.352,.368,0,.562,.084,frame)
 overheadBar(.53,0,.331,.33,0,.775,.056,fork)
 overheadBar(.355,0,.683,.261,0,.989,.052,twoTone?charcoal:frame)
 overheadBar(-.259,0,.748,-.298,0,.893,.041,al)
 B(-.307,0,.861,.248,.17,.072,charcoal)
 B(-.384,0,.843,.155,.214,.096,0x37393e)
 B(.268,0,.986,.035,.482,.029,al)
 for(let s of duo){
  B(.227,s*.228,.974,.163,.043,.047,charcoal)
  B(-.096,s*.141,.34,.142,.081,.034,0x3a393e,overheadSteel,s*.65)
 }
 B(-.091,0,.297,.156,.206,.119,0x58616a)
 B(.504,0,.733,.363,.187,.052,twoTone?charcoal:tint(frame,.76))
 jwBasket(.539,.78,.309,.359,twoTone?charcoal:frame,.213,detail)
 B(.674,0,.691,.061,.079,.064,0xf6e8c7)
 B(-.782,0,.555,.072,.086,.047,0xd65345)
 if(detail){
  // Front carrier stays, dark wheel lock and pale inventory plate.
  overheadBar(.53,0,.333,.661,0,.743,.021,al)
  B(-.344,0,.588,.106,.147,.108,al)
  if(twoTone){
   for(let s of duo)B(.159,s*.047,.491,.15,.008,.039,0x429bb4,overheadSteel,.542)
  }else B(.091,0,.409,.171,.089,.047,0xf6efdf,overheadSteel,.409)
  overheadBar(-.28,.045,.35,-.342,.146,.012,.025,charcoal)
 }
}
function jwApron(cloth,detail){
 // A padded panel across the handlebars, cuffs around the grips and a
 // descending overlap on each side of the footwell. Keep the tyre clear.
 const checked=cloth===14,floral=cloth===9,c=checked?0xe9e4d6:jwCoverPaint[cloth%10],edge=checked?0x3c434c:tint(c,.75)
 B(checked?-.02:.091,0,.843,checked?.68:.502,.498,.103,c,overheadSteel,.269)
 for(let side of duo){
  const z=side*.224
  B(.123,z,.337,.341,.076,.568,c,overheadSteel,-.184)
  B(-.103,z,.413,.217,.082,.428,checked?edge:tint(c,.938),overheadSteel,-.349)
  B(.266,side*.248,.915,.263,.131,.146,tint(c,1.075),overheadSteel,.108)
  B(.132,side*.246,.915,.051,.122,.118,edge,overheadSteel,.108)
  if(!detail)continue
  const v=side*.265
  overheadBar(-.265,v,.765,-.093,v,.382,.021,edge)
  overheadBar(-.093,v,.382,-.016,v,.372,.021,edge)
  overheadBar(-.016,v,.372,.241,v,.305,.021,edge)
  if(floral){
   // Ochre and burgundy flowers on the cream winter quilt in the yard.
   for(let j=0;j<4;j++){
    let x=[-.074,.091,.195,-.037][j],y=[.739,.431,.713,.573][j]
    B(x,v,y-.047,.102,.017,.094,j%2?0x9c664b:0xa4514a,overheadSteel,.76)
    B(x,v*1.016,y-.021,.044,.021,.042,0xffd58a)
    B(x+.046,v,y+.038,.058,.014,.029,0x757548,overheadSteel,-.433)
   }
  }else{
   for(let j=0;j<3;j++){
    let x=j%2?.178:-.035,y=.492+j*.117
    B(x,v,y-.04,.081,.014,.08,checked?edge:tint(c,j%2?.825:1.122),overheadSteel,.785)
   }
  }
 }
}
function jwHelmet(x,c){
 B(x,0,.792,.242,.234,.057,0x34363c)
 B(x,0,.826,.274,.269,.106,c)
 B(x-.012,0,.931,.23,.232,.073,tint(c,1.076))
 B(x-.018,0,1.004,.142,.174,.032,tint(c,1.135))
 B(x+.109,0,.817,.111,.277,.107,0x414651,overheadSteel,-.224)
 B(x+.142,0,.924,.095,.243,.029,tint(c,.87))
 overheadBar(x-.107,.115,.864,x-.072,.176,.746,.019,0x353334)
}
function jwMoped(col=0,cloth=-1,detail=true){
 const paint=jwYardPaint[col-90]??(col===121?0xfcf3d4:col===122?0xdedacc:mopedPaint[col%mopedPaint.length])
 const rub=0x292b34,trim=0x4d535c,al=0xb9bdb3,compact=col===93||col===121
 const cargo=!compact&&col!==123&&(col%3!==2||col===98)
 const seat=compact?0xd7c8ae:col%5===2||col===90?0x805e50:rub
 const handle=detail?(col===90?-11.5:col===96?16.9:col===100?22:9*sin(col*1.63))*rad:0
 jwWheel(-.526,.227,.137,0,true,detail,true)
 at(.531,0,handle,()=>{
  jwWheel(0,.232,.141,paint,true,detail)
  if(detail)for(let s of duo)overheadBar(0,s*.088,.234,-.151,s*.109,.572,.035,al)
 })
 B(-.367,0,.265,.681,.396,.189,tint(paint,.78))
 B(-.375,0,.401,.708,.452,.199,paint)
 B(-.366,0,.594,.626,.413,.096,tint(paint,1.066))
 B(-.388,0,.674,.643,.383,.092,tint(seat,.74))
 B(-.397,0,.754,.574,.369,.055,seat,overheadSteel,-.036)
 B(-.722,0,.498,.044,.298,.086,0xbc3d38)
 B(-.746,0,.375,.053,.198,.091,0xe5ddc7,overheadSteel,-.184)
 B(.119,0,.199,.702,.392,.115,col===93||col===96?rub:paint)
 B(.107,0,.312,.467,.365,.028,trim)
 B(.357,0,.235,.182,.371,.397,tint(paint,.953),overheadSteel,.229)
 B(.309,0,.536,.218,.423,.244,paint,overheadSteel,.198)
 B(.281,0,.739,.143,.283,.177,paint)
 at(.306,0,handle,()=>{
  const smoked=col===100||col===94,bar=col===93||col===96
  B(.023,0,.861,.232,.421,.151,smoked?rub:paint)
  if(smoked){
   B(.149,0,.879,.061,.326,.121,0x19212a)
   for(let s of duo)overheadBar(.185,0,.935,.179,.146*s,.964,.019,0xe1e4da)
  }else if(bar){
   B(.134,0,.868,.085,.285,.14,rub)
   B(.177,0,.886,.041,.241,.102,0x939fa2)
   B(.198,0,.902,.019,.231,.026,0xe7e5d1)
   B(.021,0,1.007,.186,.339,.029,tint(paint,1.058))
  }else{
   if(detail)B(.143,0,.882,.054,col%2?.23:.173,.128,col%2?trim:al)
   B(.16,0,.897,.049,col%2?.188:.124,.092,0xffedc1)
   if(detail&&col%2===0)B(.161,0,.877,.052,.101,.131,0xffedc1)
  }
  B(-.017,0,.929,.077,cloth<0?.627:.477,.046,rub)
  for(let s of duo){
   if(cloth<0)B(-.075,s*.286,.927,.158,.049,.057,rub)
   if(detail){
    overheadBar(.02,s*.239,.95,-.046,s*.282,1.151,.019,trim)
    B(-.046,s*.284,1.12,.041,.102,.091,rub)
    B(-.069,s*.284,1.133,.014,.086,.066,al)
   }
  }
 })
 if(detail){
  B(-.271,0,.643,.49,.419,.031,trim,overheadSteel,-.035)
  B(-.448,0,.484,.286,.457,.023,al)
  if(col===96){
   B(.466,0,.567,.126,.265,.235,0x92a9a7,overheadSteel,.163)
   B(.523,0,.686,.038,.159,.077,0xabc0b7)
  }else B(.423,0,.641,.032,.257,.04,tint(paint,.77),overheadSteel,.198)
  overheadBar(-.263,.118,.31,-.343,.319,.015,.039,trim)
 }
 if(cargo){
  B(-.695,0,.712,.312,.28,.051,al)
  B(-.682,0,.762,.321,.398,.147,col===98?0x782d30:paint)
  B(-.686,0,.904,.348,.419,.069,col===98?rub:trim)
  B(-.681,0,.968,.282,.367,.052,col===98?0x32333d:tint(paint,1.103))
  B(-.861,0,.874,.021,.307,.045,0xbc363d)
 }else if(detail){
  B(-.703,0,.659,.056,.132,.201,trim,overheadSteel,.131)
  B(-.723,0,.814,.092,.305,.133,seat,overheadSteel,.109)
 }
 if(cloth>=0)jwApron(cloth,detail)
 else if(col===100){
  // The black scooter beside the service hatch has a smoked nose and a
  // tubular chrome guard down each side, instead of a front basket.
  B(.43,0,.532,.171,.423,.389,0x283344,overheadSteel,.182)
  B(.524,0,.732,.061,.327,.108,0x19212d,overheadSteel,.176)
  for(let s of duo){
   overheadBar(.552,0,.837,.51,.193*s,.868,.027,al)
   overheadBar(.566,0,.77,.561,.168*s,.799,.024,0xffebce)
   overheadBar(.558,0,.586,.517,.238*s,.605,.03,al)
   overheadBar(.517,.238*s,.605,.338,.245*s,.32,.026,al)
   overheadBar(.338,.245*s,.32,-.183,.241*s,.263,.026,al)
  }
 }else if((col%3===2&&col!==98)||col===91){
  B(.463,0,.537,.167,.19,.044,trim)
  jwBasket(.641,.565,.293,.364,trim,.218,detail&&col>=90)
 }
 if(detail&&(col===90||cloth<0&&(col===91||col===94||col%5===1)))jwHelmet(-.311,col===90?0xe3daca:col%2?0xd2d5ce:0x38404c)
}
function parkJW(x,z,y,angle,id,motor,cloth=-1,detail=true){
 let start=boxes.length
 at(x,z,angle,()=>{if(motor)jwMoped(id,cloth,detail);else jwBicycle(id,detail)},y)
 // Cache a single footprint per parked vehicle for collision tests.
 const [u,v]=dot(x,z),a=A+angle
 current.rideBounds??=new Map()
 current.rideBounds.set(start,{end:boxes.length,o:{x:u,z:v,w:motor?.779:.838,d:motor?.227:.148,c:cos(a),s:sin(a),top:y+(motor?1.121:1.051),base:y+.061,kind:0,n:part}})
 soft(x,z,1.511,motor?.394:.215,angle,1.63)
}

function jwCampusCar(c,style,detail=false){
 const start=boxes.length,steel=0x91a4ab,tyre=0x252832,light=0xeee1bb
 const high=style===1,glass=style===2?0x344451:0x394b57
 const roofY=high?1.658:style===2?1.51:1.434
 B(0,0,.277,1.591,4.132,.381,tyre)
 B(0,0,.414,1.786,4.247,.461,c,6)
 B(0,.058,.842,1.738,3.955,.178,tint(c,1.043),6)
 B(0,-.268,1.012,1.631,high?3.022:2.763,roofY-1.007,glass)
 B(0,-.285,1.186,1.561,high?2.814:2.254,roofY-1.061,glass)
 B(0,-.329,roofY-.063,1.579,high?2.656:2.009,.229,c,6)
 B(0,-.327,roofY+.161,1.408,high?2.456:1.796,.052,tint(c,1.069),6)
 B(0,2.128,.503,.78,.049,.184,tyre)
 B(0,2.154,.547,.409,.042,.136,style===2?0x82ba6e:0x315580,6)
 B(0,-2.139,.561,.439,.043,.149,style===2?0x7bb290:0x315783,6)
 for(let s of duo){
  B(s*.579,2.135,.727,.474,.052,.107,light,6)
  B(s*.617,-2.122,.697,.449,.071,.142,0xad382f,6)
  B(s*.887,.855,1.031,.223,.178,.151,c,6)
  B(s*.811,-.114,.998,.062,.133,roofY-1.015,tyre)
  if(high)B(s*.617,-.321,roofY+.18,.049,2.073,.072,steel,6)
  for(let t of duo){
   B(s*.891,t*.75,.839,.031,.231,.045,tint(c,.741),6)
   if(detail){
    at(s*.857,t*1.338,PI/2,()=>jwWheel(0,.333,.197,0,true,false))
    B(s*.818,t*1.338,.328,.201,.661,.328,tyre)
    continue
   }
   B(s*.843,t*1.338,.073,.211,.414,.594,tyre)
   B(s*.843,t*1.338,.18,.214,.602,.371,tyre)
   B(s*.953,t*1.338,.224,.057,.283,.286,0xb0b6b4,74)
  }
 }
 soft(0,0,1.966,4.336,0,1.532)
 const [x,z]=dot(0,0)
 current.rideBounds??=new Map()
 current.rideBounds.set(start,{end:boxes.length,o:{x,z,w:.962,d:2.167,c:cos(A),s:sin(A),top:Y+roofY+.224,base:Y+.098,kind:0,n:part}})
}
