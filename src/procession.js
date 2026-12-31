// Entry courts and the mobile food stalls. Frames use the same local axes as
// the portals so the steps, pavement joints and parked rows meet each other.
function jwProcession(){
 const keep=seed
 seed=321304
 const steel=0x374353, pale=0xeae9d9
 function grate(x,z,r,y=0.133,lit=false){
  disc(x,z,y,r,.014,steel,6,8)
  disc(x,z,y+.014,r*.79,.01,lit?0xffdda2:0x626668,lit?4:6,8)
  for(let i=-2;i<=2;i++)B(x+i*.25*r,z,y+.024,.024,r*(1.27-.15*abs(i)),.006,0x3a4250,6)
 }
 function cone(x,z,y,c){
  B(x,z,y,.432,.429,.071,c)
  B(x,z,y+.071,.326,.326,.07,c)
  for(let k=0;k<5;k++){
   let w=.268-.038*k
   B(x,z,y+.141+k*.094,w,w,.094,k%2?pale:c)
  }
  B(x,z,y+.611,.081,.081,.039,c)
  soft(x,z,.532,.509)
 }
 function bush(x,z,y,w,d,h,c){
  B(x,z,y,w*.97,d*.91,h*.705,tint(c,.84),2)
  B(x,z,y+h*.49,w*.889,d,h*.377,c,2)
  B(x,z,y+h*.718,w*.673,d*.828,h*.282,tint(c,1.08),2)
  for(let i=0;i<4;i++){
   let dx=(i%2?-.329:.329)*w,dz=(i<2?-.327:.327)*d
   B(x+dx,z+dz,y+h*.417,w*vary(.273,.409),d*vary(.291,.417),h*vary(.35,.631),tint(c,vary(.87,1.13)),2)
  }
 }
 function cargo(){
  // The pale insulated delivery tricycle breaks up the long row of scooters.
  const white=0xf2ead5,silver=0xc2c8c4,trim=0x596470
  for(let [x,z] of [[-.493,-.441],[-.493,.441],[.876,0]])at(0,z,0,()=>jwWheel(x,.227,.126,0,true),.133)
  B(.066,0,.475,2.131,.899,.076,steel)
  B(-.443,0,.535,1.244,1.064,1.219,white)
  B(-.443,0,1.753,1.316,1.116,.048,silver)
  // The mint rear door has a cream rim and a short white stencil. The
  // locking bars are on the two sides, separate from the rear reflectors.
  B(-1.074,0,.595,.034,1.008,1.112,0x1aafa1)
  B(-1.097,0,.684,.033,1.038,.031,white)
  B(-1.094,0,.548,.04,1.043,.072,0xb4ae9e)
  for(let h of [.62,1.699])B(-1.107,0,h,.031,1.019,.029,white)
  for(let j=0;j<7;j++)B(-1.099,-.29+j*.098,1.374,.016,.071,.018+.029*abs(sin(j*1.989)),0xb3e2da)
  B(-1.054,0,1.864,.025,1.018,.029,white)
  B(-1.076,.005,.456,.056,.218,.116,0xbd8538)
  for(let s of duo){
   B(-1.098,.502*s,.594,.041,.043,1.138,white)
   B(-1.079,.366*s,.482,.064,.238,.084,0xcd3b2f)
   B(-1.088,.199*s,.478,.057,.079,.073,0xdd993b)
   for(let h of [.812,1.51])B(-1.121,.488*s,h,.019,.081,.048,silver)
   for(let j=0;j<3;j++)B(-1.123,s*(.118+.141*j),.566,.026,.132,.041,j%2?white:0xc53c29)
   B(-.443,.533*s,.604,1.162,.026,1.108,0xe1dfcf)
   B(-.426,.553*s,.618,.023,.031,1.086,trim)
   B(-.673,.551*s,.634,.032,.027,1.053,trim)
   B(-.746,.57*s,1.163,.037,.059,.204,trim)
   for(let j=0;j<7;j++)B(-1.038+j*.204,s*.479,1.795,.019,.026,.155,white)
   B(-.341,s*.479,1.938,1.424,.031,.027,white)
   overheadBar(.362,s*.479,1.944,.524,s*.479,1.79,.023,white)
   B(-.443,.55*s,.548,1.222,.04,.051,trim)
   B(-.443,.537*s,1.699,1.249,.041,.031,trim)
   B(.737,.371*s,.615,.991,.064,.229,white)
   overheadBar(1.182,s*.339,.868,.971,s*.369,1.68,.048,silver)
   B(.571,.387*s,1.536,.873,.034,.064,white)
   B(1.029,.432*s,1.021,.068,.231,.079,trim)
  }
  B(.569,0,1.667,1.123,.849,.088,white)
  B(.423,0,.822,.391,.621,.091,steel)
  B(.329,0,.888,.081,.644,.276,trim)
  B(1.015,0,.591,.265,.697,.384,white)
  B(1.16,0,.769,.041,.265,.12,0xffe9b6,4)
  B(1.156,0,.615,.058,.479,.039,silver)
  B(.941,0,1.013,.061,.697,.037,steel)
  soft(0,0,2.408,1.164,0,1.86)
 }
 // Cross II south court. Positions are in the seven-bay arcade frame.
 // Each grating is set into a rebate. Its slots run across the gutter.
 function inlet(x,z,y,a=0){
  at(x,z,a,()=>{
   B(0,0,y-.008,.724,.357,.012,0x393c3b,6)
   B(0,0,y+.004,.683,.322,.004,0x242829,6)
   for(let s of duo){
    B(0,.163*s,y+.004,.701,.026,.012,0x696961,6)
    B(.337*s,0,y+.004,.027,.302,.012,0x50514e,6)
   }
   for(let j=-5;j<=5;j++)B(j*.057,0,y+.007,.024,.306,.01,j%3?0x62635e:0x73736c,6)
   B(0,.013,y+.007,.658,.018,.007,0x535556,6)
  })
 }
 function courtLip(){
  // Match the loop's section and its stone grain. Keep the inside edge
  // of the gutter and the sloping apron on exactly the same vertices.
  const f=facets
  function panel(p,q,r,t,c,i){
   const start=f.p.length/3,colour=rgb(c)
   const dx=q[0]-p[0],dz=q[2]-p[2],dy=q[1]-p[1]
   const ex=t[0]-p[0],ez=t[2]-p[2],ey=t[1]-p[1]
   const nx=ey*dz-ez*dy,ny=ez*dx-ex*dz,nz=ex*dy-ey*dx,k=1/hypot(nx,ny,nz)
   for(const [x,y,z,u,v] of [p,t,r,q]){
    f.p.push(x,y,z);f.n.push(nx*k,ny*k,nz*k)
    f.c.push(...colour,89);f.code.push(0,i);f.uv.push(u,v)
   }
   f.i.push(start,start+1,start+2,start,start+2,start+3)
  }
  const profile=[[-.275,.009],[0,.011],[0,.122],[.016,.138],[.18,.138],[.18,0]]
  const colour=[0x948f84,0x9f9a8e,0xd7d2c6,0xc5bfb2,0x8d8573]
  function side(s){
   // Intersections and tangents of the 7.83 m road at u = ±13.30.
   const edge=s<0?21.7804:21.7994,a=s<0?.052016:.021551
   const r=1.02/(1-sin(a)),cz=edge-r*cos(a),end=H-a
   const begin=Math.asin((21.52-cz)/(r+.275)),stop=edge+.275*cos(a)
   const ramp=[]
   let last
   function section(x,z,angle,m,grade,open=false){
    const row=profile.map(([d,h],i)=>{
     const [u,v]=dot(s*(x+d*cos(angle)),z-d*sin(angle))
     const y=open&&i>1?i===2?.14:i===3?.142:.136:h+grade
     return [u,i===5?0:y,v,m,d]
    })
    if(last)for(let j=0;j<5;j++){
     const a=s>0?last:row,b=s>0?row:last
     panel(a[j],a[j+1],b[j+1],b[j],colour[j],j)
    }
    last=row
    return row[0]
   }
   // The solid core under the stone ends just inside the two bevels.
   // Drop the stone at the two side walks. Match the 133 mm motor
   // court and retain the rounded gutter at the far end of each run.
   const mid=s<0?17.141:17.174
   for(const [a,b,h] of [[10.697,mid-1.595,.238],[mid-1.595,mid+1.595,.124],[mid+1.595,cz,.238]])
    B(12.37*s,(a+b)/2,0,.164,b-a,h,0x928d84,6)
   section(12.28,10.697,0,-10.95,.127)
   for(const d of [-1.595,-1.065,1.065,1.595]){
    const z=mid+d
    section(12.28,z,0,-10.95*(cz-z)/(cz-10.697),.127,abs(d)<1.1)
   }
   for(let j=0;j<=10;j++){
    const t=j<4?begin*j/4:lerp(begin,end,(j-4)/6)
    const z=cz+r*sin(t),endZ=z+.275*sin(t)
    const lift=.127*clamp((stop-endZ)/(stop-21.52),0,1)
    const p=section(12.28+r*(1-cos(t)),z,t,t*2.54,lift)
    if(j>=4)ramp.push([p[0],p[1],p[2],s*(12.28+r-(r+.275)*cos(t))/1.447+.5,endZ-21.52])
   }
   return ramp
  }
  const left=side(-1),right=side(1)
  for(let j=1;j<left.length;j++){
   panel(left[j-1],right[j-1],right[j],left[j],0x747579,4)
  }
 }
 // Split-ring lamps observed on the lawn along both splayed wings.
 function foreLamp(x,z,a){
  at(x,z,a,()=>{
   const steel=0x99a9a8,body=0xc9d2ce,rim=0x536260
   B(0,0,0,.367,.367,.123,0x8f9088)
   for(let i of duo)for(let j of duo)B(.139*i,.139*j,.121,.038,.038,.034,0x5b6265,6)
   B(0,0,.122,.213,.213,.814,steel,6)
   B(0,0,.932,.231,.231,.069,body,6)
   B(0,0,.999,.164,.164,.055,steel,6)
   B(0,0,1.05,.115,.115,2.653,body,6)
   B(0,0,3.687,.148,.148,.131,rim,6)
   for(let s of duo){
    overheadBar(0,0,3.751,s*.264,0,4.048,.066,rim)
    const mid=s*H
    ring(0,0,4.052,.341,.129,.067,rim,6,6,mid-1.318,mid+1.318)
    ring(0,0,4.033,.342,.096,.021,0xffebc9,4,6,mid-1.291,mid+1.291)
   }
   B(0,.116,.346,.098,.036,.22,0x7a8887,6)
   const [u,v]=dot(0,0)
   lamps.push([u,4.041,v,5.51])
   soft(0,0,.59,.59)
  })
 }
 function foreLawn(){
  const saved=seed
  seed=350775
  // The mast is opposite the forked lamp, one vehicle length before
  // the speed cushion. The projecting arm reaches over the near lane.
  at(59.871,31.299,-.276,()=>{
   const white=0xe5e8df,cap=0xb8c1bf
   B(0,4.83,.022,.33,.32,.117,0x919895)
   B(0,4.83,.128,.182,.184,3.278,white,6)
   B(0,4.83,3.406,.147,.148,1.723,white,6)
   B(0,4.83,5.127,.036,.036,.593,cap,6)
   B(0,4.83,4.904,.207,.234,.209,0xd9dfdb,6)
   B(0,3.051,4.972,.087,3.602,.091,white,6)
   B(0,4.591,4.937,.141,.419,.136,cap,6)
   for(let i of duo){
    const z=i<0?1.31:1.941
    B(0,z,4.937,.119,.078,.261,0x667070,6)
    B(0,z,5.163,.332,.147,.144,i<0?0x39434b:cap,6)
    B(i*.17,z,5.176,.039,.108,.109,0x2c353c,6)
   }
   soft(0,4.83,.47,.48)
   parkJW(-.15,-3.49,.007,PI+.052,'sky-white',false)
  })
  parkJW(-3.765,28.992,.005,PI+.016,'sky-white',false)
  // Keep the ground-floor glazing visible between slender trees.
  function sapling(x,z,h,cv){
   tree(x,z,h,cv,{trunk:.473,crown:.731,clearance:.09,planted:true})
   // Short collars on the young trees along the road, with exposed bark
   // above. The root flare sits in an uneven dome of disturbed earth.
   const phase=x*1.67+z*2.35,sz=round(h*.084*4)*.25*.473
   if(abs(x)>18){
    const len=1.09+.227*sin(phase),width=sz+.016
    B(x,z,.063,width,width,len,0xb7b4a6,87,-1)
    for(let f of [.086,.886])B(x,z,.063+f*len,width+.008,width+.008,.022,0x716954,6)
   }
   const [u,v]=dot(x,z),f=facets,N=13,start=f.p.length/3
   function point(a,r,y,n,col){
    const s=sin(a),c=cos(a),shade=rgb(col)
    f.p.push(u+c*r,y,v+s*r)
    f.n.push(c*n,1,s*n)
    f.c.push(...shade,88)
    f.code.push(0,0)
    f.uv.push(0,0)
   }
   point(0,0,.132,0,0x614636)
   for(let i=0;i<N;i++){
    const a=phase+i*TAU/N,r=.491+.053*sin(4*a+z)+.044*cos(7*a*x)
    const k=start+1+2*i,l=start+1+2*((i+1)%N)
    point(a,r*.467,.081+.018*sin(i*2.183),.31,i%3?0x70513e:0x674e3e)
    point(a,r,.006,.21,i%4?0x947252:0x856246)
    f.i.push(start,l,k,k,l,l+1,k,l+1,k+1)
   }
   for(let j=0;j<4;j++){
    const a=j*H+phase*.172
    overheadBar(x+cos(a)*sz*.47,z+sin(a)*sz*.47,.196,x+cos(a)*.31,z+sin(a)*.31,.058,.057,0x644431)
   }
  }
  for(let s of duo){
   reserve(...dot(34.27*s,20.154),44.51,10.53,A-.133*s)
   for(let i=0;i<21;i++){
    const z=11.291+i*.439,u=12.966*s,h=vary(.28,.395)
    // Keep the side walks open all the way to the entrance apron.
    const cap=vary(.125,.204),red=i<17?vary(.494,.644):0
    if(i>=10&&i<=17)continue
    B(u,z,0,.941,.512,h+.046,0x5f742c,2)
    B(u+s*.035,z,h,.955,.495,cap,i%3?0x8fa43d:0x839b39,2,0,sin(i)*.051)
    B(u-s*.403,z+.048,h-.043,.251,.336,.156,0xadc04a,2)
    if(red)B(13.91*s,z,0,.905,.514,red,i%3?0x684343:0x65383b,2)
   }
   sapling(15.157*s,12.166,5.184,.212)
   sapling(15.268*s,14.597,5.63,.153)
   // Local peg, height of the loop centreline on plan, tree height.
   for(let [u,left,right,h,cv] of [[20.612,26.13,25.96,6.88,.77],[27.241,26.81,26.32,7.3,.215],
     [33.438,27.56,26.86,6.74,.336],[39.886,28.57,27.44,7.61,.28],
     [46.125,29.91,28.22,6.88,.731],[52.393,31.64,29.38,6.611,.18]]){
    sapling(u*s,(s>0?right:left)-6.328,h+.15*s,cv)
   }
   foreLamp(16.971*s,20.924,-.034*s)
   foreLamp(35.472*s,s>0?22.086:22.952,-.124*s)
  }
  // Leave an open patch in front of the sculpture and the blue bicycle.
  reserve(...dot(60.768,24.091),11.367,5.207,A-.276)
  sapling(63.113,25.415,6.296,.212)
  foreLamp(58.92,25.982,-.276)
  // Clipped dark red border along the plinth, stopping before the corner.
  for(let s of duo)at(33.488*s,14.116,-.14*s,()=>{
   for(let j=-16;j<=16;j++){
    const h=vary(.412,.51)
    B(j*.807,0,0,.845,.813,h+.019,j%3?0x593a3a:0x693f39,2)
    B(j*.807,.02,h,.823,.793,.128,0x714646,2)
   }
  })
  seed=saved
 }
 function eastApproach(){
  // Looking east towards Chemistry, just before the junction. Opposing
  // lanes have different markings. Keep both ends of the cushion open.
  const chalk=0xeeeade
  function head(x,z,a){
   at(x,z,a,()=>{
    for(let j=0;j<8;j++)B(-.0665-.133*j,0,0,.133,.085+j*.074,.012,chalk,6)
   })
  }
  at(63.2,32.243,-.301,()=>{
   for(let i=-12;i<=12;i++){
    const z=i*.246,c=i%2?0xddad49:0x383b3c
    B(0,z,0,.379,.242,.029,c,6)
    B(0,z,.029,.259,.24,.026,c,6)
    for(let s of duo)B(.078*s,z,.055,.036,.036,.004,0x272a2d,6)
   }
   for(let s of duo)B(0,3.115*s,0,.337,.076,.032,0x383b3c,6)
   B(-2.255,-1.828,0,3.756,.139,.009,chalk,6)
   head(-4.91,-1.828,PI)
   B(-3.051,1.828,0,3.31,.148,.009,chalk,6)
   head(-.438,1.828,0)
   // The hook points across the lane, towards the right-hand turn.
   B(-4.546,2.091,0,.15,.553,.01,chalk,6)
   at(-4.529,2.839,-H,()=>{
    for(let i=0;i<5;i++)B(-.062-.124*i,0,0,.124,.089+i*.158,.012,chalk,6)
   })
  })
 }
 function arcade(){
  reserve(...dot(0,15.1),25.1,13.4,A)
  // Fine aggregate on the motor court. Keep the wet-ground material
  // continuous over the dropped lip where it meets the campus loop.
  B(0,15.039,.012,24.64,12.962,.121,0x727479,12,-26.5)
  courtLip()
  // Follow the curve of the seven bays, including the strip at the lip.
  for(let i=-16;i<=16;i++){
   const x=.739*i,a=atan2(.0238*x,1),z=7.063+.0119*x*x
   for(let j=0;j<5;j++)B(x,z+.306+.597*j,.128,.731/cos(a),.587*cos(a),.016,tint(0xc0b5a4,vary(.955,1.035)),6,0,-a)
   B(x,z+3.092,.131,.733/cos(a),.19,.012,0x8d8c86,6,0,-a)
  }
  for(let s of duo){
   B(2.207*s,8.547,.144,.068,1.77,.004,0x706d6c,6)
   // Keep the downstream vehicle and planting detail stream aligned.
   for(let j=0;j<11;j++)ran()
  }
  inlet(2.025,21.324,.134)
  inlet(2.02,29.178,.014,-.021551)
  eastApproach()
  for(let p of [[-2.762,18.756,.394],[2.917,14.116,.283],[-3.649,14.139,.274]])grate(...p)
  for(let i=-8;i<=8;i++)if(i){
   const x=1.447*i,z=21.201+.00122*x*x
   B(x,z,.133,.284,.284,.056,0x3f5351)
   B(x,z,.189,.198,.198,.064,0x436a69)
   B(x,z,.253,.14,.14,.626,0x3f6b6c)
   B(x,z,.879,.148,.148,.028,0x929e97,6)
   for(let h of [.492,.648,.791])B(x,z,h,.151,.151,.058,0xdbdbcf,6)
   soft(x,z,.317,.317)
  }
  const slots=[
   [-11.513,11.721,-83,1],[-10.745,11.784,-79,2],[-9.987,11.635,-88,5],[-9.198,11.417,-87,0],
   [-8.324,11.291,-76,7],[-7.403,11.566,-99,2],[-6.567,11.227,-86,3],[-5.729,10.889,-76,2],
   [-5.012,10.997,-93,1],[-4.31,10.948,-83,2],[-2.243,10.479,-87,3],[-1.579,10.574,-94,4],
   [1.855,10.646,-95,2],[2.518,10.742,-88,1],[3.271,10.914,-87,4],[3.863,11.359,-84,3],
   [4.639,10.992,-80,5],[5.439,10.896,-81,3],[6.523,11.344,-106,2],[7.244,11.139,-91,3],
   [8.214,11.615,-80,4],[9.019,11.173,-97,1],[9.778,11.628,-89,6],[10.585,11.689,-96,1],[11.373,11.726,-81,3]
  ]
  const covers={1:2,4:3,6:6,8:5,11:1,12:2,15:1,20:0,22:1,24:3}
  slots.forEach(([x,z,a,k],j)=>parkJW(x,max(z,10.77+.0119*x*x),.141,-a*rad,k,![3,17,21].includes(j),covers[j]??-1))
  at(-3.171,11.341,82*rad,cargo)
 }

 function florets(x,z,y,w,d,n,flowers,meadow=false){
  for(let j=0;j<n;j++){
   let a=j*2.4,r=sqrt((j+.47)/n),u=x+w*.5*r*cos(a),v=z+d*.5*r*sin(a),h=vary(.121,.24),l=vary(.102,.164)
   const leaf=pick([0x5e792f,0x507135,0x799e44,0x456d38]),bloom=pick(flowers)
   if(meadow){
    B(u,v,y,l*2.167,l*2.061,h*.697,leaf,77,.88,a)
    B(u+.016,v,y+h*.697-.012,l*.691,l*.642,.048,bloom,38,0,a)
    if(j%2)B(u-l*.668*cos(a),v+l*.668*sin(a),y+h*.697-.015,l*.49,l*.46,.038,0xfff0ce,39,0,a)
   }else{
    B(u,v,y,l*1.434,l*1.332,h,leaf,2,0,a)
    B(u+.016,v,y+h-.028,l,l*.938,.072,bloom,6,0,a)
   }
  }
 }
 function cafe(){
  reserve(...dot(0,8),18,16,A)
  reserve(...dot(0,17.7),9.6,8.5,A)
  B(0,6.644,.012,17.865,13.624,.05,0xc6a592,12,-25)
  B(-12.319,10.787,.011,6.774,12.421,.051,0xbda597,12,-25)
  // Cut the apron back to the diagonal street edge, including its inlays.
  const end=x=>19.665-.44*x
  for(let j=0;j<22;j++){
   const x=-4.9045+9.657*(j+.5)/22,d=end(x)-13.456
   B(x,13.456+d*.5,.011,9.657/22,d,.051,0xc6a592,12,-25)
  }
  stroke(-4.9,end(-4.9),4.75,end(4.75),.004,.277,.071,0xb8aba1,6)
  for(let j=-8;j<=8;j++){
   const x=j*.972,d=abs(j)>4?13.148:end(x)-.452
   B(x,d*.5+.307,.062,.014,d,.005,0x9b8277,6)
  }
  for(let k=0;k<20;k++){
   const z=.62+1.071*k,l=k<12?-8.795:-4.586,r=min(-l,(end(0)-z-.145)/.44)
   B((r+l)*.5,z,.062,r-l,.016,.007,0x9c8376,6)
  }
  // The cross-joint and a flush dark cover are visible just off the door axis.
  stroke(-3.57,20.789,5.82,3.455,.071,.09,.006,0xd5cdc1,6)
  disc(3.17,5.604,.068,.327,.011,0x62584f,6,12)
  disc(3.17,5.604,.079,.286,.007,0x48443e,6,10)
  for(let s of duo)B(3.17+s*.199,5.604,.086,.032,.091,.003,0x2f302d)
  // Flat, striped stanchions. The flower-bed row fans out towards the steps.
  for(let s of duo){
   const d=end(4.173*s)-2.346,spacing=s>0?2.045:2.177
   B(4.173*s,2.173+d*.5,.062,.117,d,.011,0xd8cdc0,6)
   const row=s>0?[6.47,5.93,5.31,4.73,4.08,3.91,3.89]:[-3.69,-3.87,-3.99,-4.08,-4.18,-4.23,-4.27]
   for(let j=0;j<row.length;j++){
    const x=row[j],z=(s>0?4.962:4.341)+spacing*j
    B(x,z,.064,.413,.374,.059,0x292b33)
    B(x,z,.123,.326,.312,.039,0x404149)
    for(let k=0;k<5;k++)B(x,z,.162+.107*k,.262-.034*k,.165,.107,0x223764)
    for(let side of duo)B(x+side*.106,z,.418,.541,.182,.022,0x252b36,-1,PI*.5+side*.142)
    for(let side of duo)for(let k=0;k<3;k++)
     B(x,z+.088*side,.221+.138*k,.248-.041*k,.012,.054,0xe2e8e5,-1,-.531*side)
    B(x,z,.697,.066,.073,.064,0x333139)
    soft(x,z,.532,.509)
    if(j+1===row.length)continue
    const dx=row[j+1]-x
    for(let i=0;i<5;i++){
     const a=i/5,b=(i+1)/5
     overheadBar(x+dx*a,z+spacing*a,.729-.122*sin(PI*a),x+dx*b,z+spacing*b,.729-.122*sin(PI*b),.03,0xf0e9d6)
    }
   }
  }
  for(let [x,z] of [[-5.52,11.454],[-4.846,5.985]]){
   B(x,z,.062,.266,.246,.044,0x757e84,6)
   B(x,z,.106,.215,.204,.661,0x63707c,6)
   B(x,z,.767,.207,.194,1.163,0xf3f3e6,4)
   for(let s of duo)for(let t of duo)B(x+s*.102,z+t*.096,.762,.017,.016,1.17,0x899299,6)
   B(x,z,1.93,.224,.213,.057,0x515e6a,6)
   soft(x,z,.51,.47)
  }
  for(let [x,z,r] of [[-5.17,4.345,.943],[-5.729,7.82,1.176],[8.166,6.358,1.134]]){
   const y=x<0 ? .401 : .188,h=x<0 ? 1.516 : .765
   if(x<0){
    disc(x,z,.062,r+.08,.267,0x97958e,0,10)
    disc(x,z,.329,r+.11,.047,0xb9b6ac,6,10)
    disc(x,z,.376,r,.025,0x58493b,0,10)
   }
   bush(x,z,y,r*1.235,r*1.223,r*h,0x537935)
   for(let j=0;j<11;j++){
    const a=j*TAU/11
    B(x+r*.667*cos(a),z+r*.667*sin(a),y+r*h*.117,r*.509,r*.512,r*h*vary(.483,.703),tint(0x517931,vary(.81,1.17)),2,0,-a)
    B(x+r*.413*cos(a),z+r*.413*sin(a),y+r*h*.472,r*.512,r*.509,r*h*(.426+.043*sin(j*4.32)),tint(0x547b33,1.018+.088*cos(j*8.322)),2,0,-a)
   }
   soft(x,z,r*2.31,r*2.31)
  }
  // The grass and pale kerb run continuously from the trees to the street.
  function border(x,z,a,d,n){
   at(x,z,a,()=>{
    // The sloped lawn behind this edging is surfaced in jwCafeBank.
    B(0,d*.5,.028,.216,d,.201,0x878984)
    for(let i=0;i<n;i++)
     B(0,d*(i+.5)/n,.219,.238,d/n-.012,.047,i%3===1?0xb2b3ad:0xbdbdb5,6)
   })
  }
  border(7.28,4.72,-.285,9.083,9)
  border(4.726,13.447,0,3.145,3)
  const flowers=[0xd789a6,0xf6ddd6,0xf1ce5c,0xf1b0c0,0xfff4df,0xecd777]
  at(7.28,4.72,-.285,()=>{
   for(let [x,z,w,d,n] of [[2.35,3.12,2.27,1.77,47],[2.47,4.77,2.28,1.78,30],[2.57,6.19,1.82,1.36,14],[2.59,7.44,1.52,1.67,20]])
    florets(x,z,.183,w,d,n,flowers,true)
  })
  // The clipped hedge has a continuous lower canopy and separate rounded
  // crowns. Keep each near the middle of the bank and away from the cutout.
  function clipped(n,w,d,h,c){
   const step=w/n
   B(0,0,.001,w-.257,d*.718,h*.618,tint(c,.768),2)
   for(let i=0;i<n;i++){
    const x=step*(i+.5-n*.5),q=i*15.383+step,z=.062*sin(q)
    const l=step*(1.084+.172*cos(q*4)),r=d*(.913+.081*cos(2*q))
    const t=h*(.866+.111*sin(q*7))
    B(x,z,.049,l,r*.91,t*.676+.056,tint(c,.877+.093*cos(q)),2)
    B(x,z,.086+t*.564,l*1.01,r*.767,t*.298,tint(c,1+.083*sin(4*q)),2)
    for(let side of duo){
     B(x+.057*sin(2*q),z+side*r*.384,.093+t*.279,l*.774,r*.236,t*.355,
      tint(c,.874+.155*sin(side*q)),2)
     B(x+side*l*.161,z+.155*sin(q*side),.079+t*.754,l*.581,r*.446,t*(.156+.059*cos(side+q)),
      tint(c,1.06+.153*cos(q*7+side)),2)
    }
   }
  }
  // Preserve the global stream used by subsequent plantings and cycles.
  for(let j=0;j<64;j++)ran()
  at(9.014,14.332,24*rad,()=>clipped(14,6.657,1.781,.754,0x466e33))
  at(9.107,8.551,64*rad,()=>clipped(10,4.678,1.268,.992,0x426635))
  for(let [x,z] of [[10.427,8.113],[15.924,9.017]])tree(x,z,9.737,.31,{planted:true,trunk:.59,crown:.8,clearance:.45})
  // Leave a gap by the tower and set the line back from the round planter.
  for(let j=0;j<8;j++)parkJW(-8.146+.07*sin(j*11),6.29+.886*j,.071,(178+9*sin(j*1.4))*rad,j*5,j===4)
  for(let [x,z,a,k,m] of [[5.814,3.48,72,6,1],[7.285,3.292,78,2,0],[8.406,3.41,99,4,0]])parkJW(x,z,.069,a*rad,k,!!m)
 }

 function physics(){
  reserve(...dot(0,9.911),18.07,18.781,A)
  reserve(...dot(.594,15.119),37.132,7.584,A)
  // The running bond, oblique returns and ramp stones are a continuous
  // load-bearing mesh in jwPhysicsShoulder. Retain the previous 83 rows'
  // random sequence so trees, vehicles and other courts do not change.
  for(let i=0;i<83*7;i++)ran()
  for(const s of duo){
   B(s*7.316,8.544,.067,.107,15.591,.009,0xcabca6,6)
   for(const [z,end] of [[4.177,11.28],[8.09,8.84]]){
    const w=end-7.36
    B(s*(7.36+w*.5),z,.067,w,.1,.009,0xd5c6ae,6)
   }
  }
  for(const [z,w] of [[9.356,14.545],[12.277,19.25],[16.339,16.895]])B(0,z,.067,w,.089,.012,0xd1bfa8,6)
  for(let [x,z,r] of [[-.813,10.223,.297],[.876,10.111,.241],[1.319,10.366,.237],[5.734,16.687,.31],[-5.412,13.179,.238],[2.911,17.7,.145]])grate(x,z,r,.068,z<11)
  // One row, eight square wood planters with vertical slats on all
  // faces (08-01 and the street view at 34:02). Keep two access gaps.
  for(let x of [-7.419,-4.988,-2.965,-1.402,1.398,2.962,4.933,7.608]){
   at(x,15.846-.018*x,0,()=>{
    B(0,0,.105,.813,.692,.528,0x633829,6)
    for(let s of duo){
     B(0,.26*s,.068,.789,.103,.058,0x4b2f24,6)
     for(let i=-4;i<=4;i++)B(i*.09,s*.356,.11,.083,.044,.534,i%2?0xaa5234:0x99442c,6)
     for(let i=-3;i<=3;i++)B(s*.419,i*.097,.108,.036,.089,.534,i%2?0x884126:0x9b472c,6)
     B(0,.354*s,.64,.884,.061,.048,0x813721,6)
     B(s*.411,0,.64,.058,.658,.048,0x883d29,6)
     for(let t of duo)B(s*.418,t*.352,.109,.056,.057,.54,0x874026,6)
    }
    B(0,0,.629,.748,.627,.023,0x3e3024,6)
    florets(0,0,.645,.684,.528,17,x>4?[0xf29929,0xffd051,0xffdf85]:[0xd75c39,0xc74526,0xd26127,0xf4a351,0xc44f29],true)
    for(let j=0;j<5;j++){
     const a=j*2.399+x,y=.799+.05*cos(2*a),u=.237*cos(a),v=.214*sin(a)
     B(u,v,.638,.113,.126,y-.631,0x56773a,2,0,a)
     B(u,v,y,.091,.092,.046,x>4?0xffc740:[0xd54e33,0xcb5130,0xf18a40][j%3],6,0,a)
    }
    soft(0,0,1.054,.827)
   })
  }
  for(let j=0;j<6;j++){
   let x=(j-2.5)*2.099
   cone(x,17.766-x*.008,.068,0x3e4044)
  }
  for(let s of duo){
   for(let [x,z] of [[10.648,6.744],[16.434,7.652]]){
    // Align both lengths of coping with the splayed façade. The joints
    // break at the tree centres and the open soil sits below the rim.
    at(s*x,z,-s*.15566,()=>{
     B(0,0,-.009,5.846,1.248,.191,0x9d8e7d,12)
     B(0,0,.179,5.846,1.247,.022,0x8f816f,6)
     B(0,0,.196,5.81,1.052,.027,0x644730,6)
     for(const t of duo){
      for(let i=-2;i<=2;i++)
       B(1.17*i,.572*t,.198,1.159,.135,.089,i%2?0xc3b19a:0xd6c7b0,6)
      if((t<0)===(x<12))B(s*t*2.855,0,.198,.128,1.013,.089,0xc7b8a0,6)
     }
     for(let i=-2;i<=2;i++){
      const q=i*1.136
      bush(q,0,.214,1.226,.957,.536+.037*cos(i+x),0x607e31)
      B(q+.08,.032,.708,.984,.796,.111,0x68843e,2)
     }
    })
    const H=s<0?7.767:8.158
    tree(s*x,z,H,.31,{planted:true,trunk:.429,crown:.692,clearance:.24})
    for(let j=0;j<6;j++){
     let a=2.399*j+x,u=s*x+1.324*cos(a),v=z+1.211*sin(a),t=.389*H+.418*j
     overheadBar(s*x,z,1.91+.211*j,u,v,t+.374,.099,0x654837)
     B(u,v,t,1.617,1.493,1.604,0xbbb69d,1,.219)
     B(u+.339*cos(a),v+.269*sin(a),t+.803,1.162,1.092,1.033,0xcdc5a8,1,.242)
    }
   }
   const x=s*10.124,z=13.736
   B(x,z,.068,.186,.186,11.311,0xa9a699,6)
   B(x,z,.068,.288,.288,.72,0x77736d)
   B(x,z,10.957,.673,.19,.081,0xc1bdb7,6)
   for(let t of duo){
    B(x+t*.208,z,11.034,.254,.197,.286,0x817974,6)
    B(x+t*.208,z-.103,11.021,.221,.067,.246,0xede8dc,4)
   }
  }
 }

 function cup(x,z,y,c){
  B(x,z,y,.107,.102,.169,0xf2dfb5,6)
  B(x,z,y+.033,.112,.107,.074,c,6)
  B(x,z,y+.161,.123,.116,.022,pale,6)
  overheadBar(x,z,y+.18,x+.027,z,y+.258,.012,c)
 }
 function terrace(){
  const black=0x34373c,edge=0x494e50
  function chair(){
   for(let s of duo){
    const x=s*.232
    overheadBar(x,.243,.019,x,.171,.446,.035,black)
    overheadBar(x,-.221,.019,x,-.176,.446,.035,black)
    overheadBar(x,-.176,.446,x,-.295,.931,.033,black)
    overheadBar(x,-.201,.192,x,.216,.192,.026,edge)
    overheadBar(x,.173,.447,x,.112,.627,.033,black)
    B(x,-.065,.607,.037,.377,.042,edge,6)
   }
   B(0,-.295,.913,.473,.04,.037,black,6)
   for(let i=0;i<6;i++)B(0,.069*i-.162,.425,.456,.064,.035,i%2?edge:black,6)
   for(let i=0;i<5;i++)B(0,-.214-.016*i,.579+.066*i,.453,.033,.052,i%2?edge:black,6)
   soft(0,0,.534,.511)
  }
  // Seven compact groups around a continuous central walk, as in terrace17.
  for(let [x,z,r,deg,n] of [[-3.831,7.941,.446,7,3],[-.952,7.81,.431,-26,4],[1.241,2.629,.457,11,3],
                            [4.323,6.057,.418,-29,3],[4.491,2.172,.477,-27,4],[7.55,3.391,.488,41,3],[8.179,6.642,.455,14,3]]){
   B(x,z,.205,.373,.373,.092,edge,6)
   B(x,z,.248,.072,.072,.632,black)
   for(let j=0;j<4;j++){
    let a=j*H+.1745
    overheadBar(x,z,.268,x+.334*cos(a),z+.334*sin(a),.193,.066,edge)
   }
   disc(x,z,.861,r,.056,black,0,10)
   disc(x,z,.917,r-.014,.023,0x565856,6,10)
   for(let i=0;i<n;i++){
    const a=(deg+i*360/n+6*cos(x*3+i*4.031))*rad,d=r+.273+.032*cos(z*i+x*11)
    at(x+d*cos(a),z+d*sin(a),-H-a-8*rad*cos(i+3*x),chair,.171)
   }
   cup(x+.15,z-.046,.94,pick([0xeb5639,0xe68d25]))
   B(x-.089,z+.088,.94,.096,.167,.009,0xe6e0cb,6,0,.21)
   soft(x,z,1,1)
  }
  // The two service counters and their freestanding signs are part of the vehicles.
  reserve(...dot(-11.72,4.848),2.434,6.336,A)
  B(-11.719,4.848,.009,2.434,6.336,.053,0xaaa89f,6)
  for(let j=0;j<6;j++){
   let z=2.647+j*.883
   B(-11.722,z-.436,.062,2.062,.027,.007,pale,6)
   parkJW(-11.764+.068*cos(j),z,.069,(-8+11*sin(j*1.716))*rad,[0,1,3,5,0,1][j],false)
  }
  B(-11.722,7.493,.062,2.062,.027,.007,pale,6)
 }
 try{
  at(1142.45,358.41,7*rad,arcade)
  at(746.47,717.34,154*rad,cafe)
  at(1038.295,485.641,25.8*rad,physics)
  at(1193.728,451.954,.81*rad,terrace)
  at(1142.45,358.41,7*rad,foreLawn)
 }finally{seed=keep}
}


// The brick apron meets the actual three facets of the Physics road.
// Lay a soldier course across the mitres. The granite lip rolls
// down to the gutter on the street side, away from the planter boxes.
function jwPhysicsShoulder(site){
 const origin=[1038.295,485.641,-25.8]
 const {pt,mouth}=jwPavedYard(site,...origin)
 const [,width,line]=jwSurvey.paths[72],tangent=[]
 const left=-17.972,right=19.16
 // The red plaza follows the projecting stone walls and the measured
 // returns of the east and west footpaths. Projection keeps the running
 // bond aligned even across the triangular end facets.
 const bond=([x,z])=>[(.900319*x-.435231*z)*(.248/.38),(.435231*x+.900319*z)*(.12/.18)]
 for(const s of duo){
  const end=s<0?-left:right
  // These four kerb cuts are also vertices of the packed paving survey.
  // Sample the actual mouth and return mitres of walks 74 and 75.
  // The last section meets a slope, so interpolate height as well.
  const [a,b,c,e,f]=site.physicsWalks[s]
  const local=([x,z,h])=>{
   const [u,v]=jwLocal(x,z,...origin)
   return [s*u,v,h]
  }
  const lip=(x,z)=>local([Math.fround(x),Math.fround(z),.058])
  const returns=s<0?[lip(1023.09,496.77),lip(1024.2,499.08)]:[lip(1056.47,480.63),lip(1057.59,482.96)]
  const lower=s<0?[lip(1028,505.55),lip(1029.01,507.65)]:[lip(1061,488.67),lip(1062.01,490.76)]
  const u1=s<0?end:lower[0][0]
  const A=local(e[1]),C=local(f[1]),t=(u1-A[0])/(C[0]-A[0])
  const joint=[local(a[0]),local(a[1]),local(b[1]),local(c[1]),A,
   [u1,lerp(A[1],C[1],t),lerp(A[2],C[2],t)]]
  // Offset the inner edge along the bisector. The pale string course
  // flows from the hedge into a lowered lip across the walk, then
  // turns to follow the street without leaving a triangular gap.
  const normal=i=>{
   const [u,v]=joint[i],[x,z]=joint[i+1],l=hypot(x-u,z-v)
   return [(v-z)/l,(x-u)/l]
  }
  const row=[[9.198,6.52,9.395,6.551,.088],[8.848,8.135,9.034,8.149,.096]]
  for(let i=0;i<joint.length;i++){
   const [x,z,y]=joint[i],last=i===joint.length-1
   const [dx,dz]=normal(max(0,i-1)),[rx,rz]=normal(last?i-1:i)
   const d=.18/(1+rx*dx+rz*dz)
   row.push([last?u1-.143:x+d*(dx+rx),z+(last?(.18+.143*dx)/dz:d*(dz+rz)),x,z,y])
  }
  const P=(u,v,h,U,V)=>pt(s*u,v,h,U,V)
  // Sloped header courses along each return. Their two outside points
  // are identical to those of the corresponding 58 mm-high side walk.
  function edgeBand(band){
   const back=[]
   for(let i=0;i<band.length;i++){
    const [x,z,y,u=x-.143,v=z]=band[i],a=P(u,v,.068),b=P(x,z,y)
    back.push([u,v])
    if(i){
     const [q,r,h,m=q-.143,n=r]=band[i-1]
     const l=P(m,n,.068),t=P(q,r,h)
     for(const p of [a,b,l,t])p.push(...bond(p))
     site.quad(l,a,b,t,0x81443d,91,3)
     if(i!==2){
      const wall=[t,b,P(x,z,-.005),P(q,r,-.005)]
      site.quad(...(s<0?wall:wall.reverse()),0x704138,91,3,false)
     }
    }
   }
   return back
  }
  const wing=edgeBand([[18.53,.238,.068],...returns,[18.53,7.973,.068]])
  const [u,v,x,z,h]=row[row.length-1]
  const bay=edgeBand([[x,z,h,u,v],[...lower[0],lower[0][0]-.143,max(lower[0][1],v+.076)],lower[1],[end,18.043,.068]])
  const points=[[0,.238],...wing,...row.slice(0,-1).map(([x,z])=>[x,z]),...bay,[0,18.043]]
  site.fill(points.map(([u,v])=>{
   const p=P(u,v,.068)
   return [p[0],p[1],...bond(p)]
  }),.068,0x894940,91,3)
  let last,d=0
  for(const [i,[u,v,x,z,y]] of row.entries()){
   const a=P(u,v,.068),b=P(x,z,y)
   if(last){
    const [p,q]=last,l=d+hypot(q[0]-b[0],q[1]-b[1])
    const uv=(p,t,h)=>[...p,t,h]
    site.quad(uv(p,d,0),uv(a,l,0),uv(b,l,.181),uv(q,d,.181),0xb8a996,91,2)
    if(i<=2)site.quad(uv(q,d,.19),uv(b,l,.19),P(x,z,-.004,l,.29),
     [q[0],q[1],-.004,d,.29],0x918474,91,2,false)
    d=l
   }
   last=[a,b]
  }
  // Close the exposed face below the hedge.
  const wall=[P(18.53,7.973,.068),P(9.198,6.52,.068),P(9.198,6.52,-.004),P(18.53,7.973,-.004)]
  site.quad(...(s<0?wall:wall.reverse()),0x704138,91,3,false)
 }
 for(let i=3;i<=5;i++){
  const [x,z]=jwLocal(...line[i],...origin)
  const [end,t]=jwLocal(...line[i+1],...origin)
  const m=(t-z)/(end-x),b=z-m*x-width*.5*Math.hypot(1,m)
  tangent.push([m,b])
 }
 const pos=[left]
 for(let i=1;i<tangent.length;i++){
  const [m,b]=tangent[i-1],[s,c]=tangent[i]
  pos.push((c-b)/(m-s))
 }
 pos.push(right)
 const bands=[[0x894940,91,3],[0xc8bda9,89,3],[0xafa593,89,2],[0x988e7d,89,0]]
 function edge(x,v){
  const row=(d,h)=>pt(x,v+d,h,(x-left)/1.016,d)
  return [pt(x,18.043,.068,(x-left)/1.016,18.043-v),row(-.198,.068),
          row(-.054,.068),row(.014,.012),row(.267,.009)]
 }
 function close(row,sign){
  for(let j=0;j<3;j++){
   const low=p=>[p[0],p[1],-.004,p[3],p[4]]
   const p=row[sign?j:j+1],q=row[sign?j+1:j]
   site.quad(p,q,low(q),low(p),0x968675,88,0,false)
  }
 }
 for(let j=0;j<3;j++){
  const [m,b]=tangent[j],x=pos[j],u=pos[j+1]
  const a=edge(x,m*x+b),c=edge(u,m*u+b)
  // The apron bricks use a larger bond than those outside Life Sciences.
  const brick=p=>[...p.slice(0,3),...bond(p)]
  site.quad(brick(a[0]),brick(c[0]),brick(c[1]),brick(a[1]),...bands[0])
  for(let i=1;i<bands.length;i++)site.quad(a[i],c[i],c[i+1],a[i+1],...bands[i])
  if(j===0)close(a,false)
  if(j===2)close(c,true)
 }
 mouth(72,left-.09,right+.09,18.4,19.86)
}


// Concentric stone courses cover the ends of the hall path and each
// approach of the biology court. Edges share one 48-sided plan on all
// three bands. Only the interior of each broad band uses square slabs.
function jwCourtPavingBands(site){
 function court(x,z,a,rings){
  const {pt}=jwPavedYard(site,x,z,a)
  let previous=null
  for(const [w,d,h,color,kind=2] of rings){
   const points=[]
   for(let j=0;j<=48;j++){
    const t=(j%48)*Math.PI/24
    points.push(pt(w*Math.cos(t),d*Math.sin(t),h))
   }
   for(let j=0;j<48;j++){
    const start=points[j],end=points[j+1],low=p=>[p[0],p[1],-.004]
    if(!previous){
     site.quad(start,end,low(end),low(start),0x938573,88,0,false)
     continue
    }
    const q=previous[j],r=previous[j+1]
    if(kind===0)site.quad(q,r,end,start,color,91,0)
    else{
     const p=(point,u,v)=>[point[0],point[1],point[2],u*1.18,.064+v]
     site.quad(p(q,j,0),p(r,j+1,0),p(end,j+1,.268),p(start,j,.268),color,91,kind)
    }
   }
   previous=points
  }
  const h=previous[0][2]
  for(let j=0;j<48;j++)site.tri(pt(0,0,h),previous[j],previous[j+1],0xd1c0a8,91,0)
 }
 const bio=jwWorld(1002.965,411.261,-26.227,.965,-29.441)
 court(...bio,-26.227,[[4.014,4.014,.064],[3.896,3.896,.075,0x9e8b77],
   [3.454,3.454,.079,0xc6b99f],[1.408,1.408,.079,0xd8cdb9,0],[1.174,1.174,.083,0xb98a6f]])
 court(356.5454545,839.7647059,-14.844,[[8.195,5.57,.064],[8.058,5.435,.066,0xb7a18a],
   [7.415,5.223,.067,0xcabb9f],[3.615,2.606,.067,0xb9a48f,0],[3.433,2.413,.07,0x97816c]])
}
