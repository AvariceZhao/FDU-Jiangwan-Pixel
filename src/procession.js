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
   function section(x,z,angle,m,grade){
    const row=profile.map(([d,h],i)=>{
     const [u,v]=dot(s*(x+d*cos(angle)),z-d*sin(angle))
     return [u,i===5?0:h+grade,v,m,d]
    })
    if(last)for(let j=0;j<5;j++){
     const a=s>0?last:row,b=s>0?row:last
     panel(a[j],a[j+1],b[j+1],b[j],colour[j],j)
    }
    last=row
    return row[0]
   }
   // The solid core under the stone ends just inside the two bevels.
   B(12.37*s,(10.697+cz)/2,0,.164,cz-10.697,.238,0x928d84,6)
   section(12.28,10.697,0,-10.95,.127)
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

 function florets(x,z,y,w,d,n,flowers){
  for(let j=0;j<n;j++){
   let a=j*2.4,r=sqrt((j+.47)/n),u=x+w*.5*r*cos(a),v=z+d*.5*r*sin(a),h=vary(.121,.24),l=vary(.102,.164)
   B(u,v,y,l*1.434,l*1.332,h,pick([0x5e792f,0x507135,0x799e44,0x456d38]),2,0,a)
   B(u+.016,v,y+h-.028,l,l*.938,.072,pick(flowers),6,0,a)
  }
 }
 function cafe(){
  reserve(...dot(0,8),18,16,A)
  reserve(...dot(0,17.7),9.6,8.5,A)
  B(0,6.644,.012,17.865,13.624,.05,0xc2ad9b,6)
  B(-.076,17.208,.011,9.657,7.506,.051,0xc0ad99,6)
  B(-12.319,10.787,.011,6.774,12.421,.051,0xbfac9b,6)
  for(let j=-8;j<=8;j++){
   const d=abs(j)>4?13.148:20.184
   B(j*.972,d*.5+.307,.062,.014,d,.005,0x9b8277,6)
  }
  for(let k=0;k<19;k++)B(0,.62+1.071*k,.062,k<12?17.59:9.173,.016,.007,0x9c8376,6)
  for(let s of duo){
   const x=s*3.714
   B(4.173*s,10.943,.062,.127,19.54,.011,0xead7c2,6)
   for(let j=0;j<7;j++){
    let z=4.341+j*2.177
    cone(x,z,.064,0x253e72)
    if(j<6)for(let i=0;i<5;i++){
     let a=PI*i/5,b=PI*(i+1)/5
     overheadBar(x,z+2.177*i/5,.698-.2*sin(a),x,z+2.177*(i+1)/5,.698-.2*sin(b),.027,0xe4dbc6)
    }
   }
  }
  for(let [x,z,r] of [[-5.088,4.345,.943],[-5.729,7.82,1.176],[6.495,9.811,1.134]]){
   disc(x,z,.062,r+.08,.366,0xaa9b8c,0,10)
   disc(x,z,.428,r+.11,.095,0xd3c8b3,6,10)
   disc(x,z,.523,r,.035,0x58493b,0,10)
   bush(x,z,.55,r*1.468,r*1.465,r+.291,0x587d34)
   for(let j=0;j<11;j++){
    const a=j*TAU/11
    B(x+r*.686*cos(a),z+r*.686*sin(a),.59,r*.469,r*.424,r*vary(.477,.969),tint(0x577b32,vary(.88,1.22)),2,0,-a)
   }
   soft(x,z,r*2.31,r*2.31)
  }
  const flowers=[0xbf699b,0xe896bc,0xc087c7,0xe3a6cf,0xf0b5cb,0x976ebb]
  for(let [x,z,w,d] of [[7.12,5.896,2.272,2.257],[7.135,7.86,2.3,1.445],[8.167,9.865,.672,2.258],[6.347,11.64,2.953,.746]]){
   B(x,z,.056,w,d,.218,0xa59e8d)
   B(x,z,.273,w+.044,d+.053,.075,0xc6bbac,6)
   B(x,z,.348,w-.122,d-.122,.172,0x577237,2)
   florets(x,z,.452,w-.225,d-.247,ceil(w*d*9),flowers)
  }
  for(let t=1;t<=3;t++)at(6.596+t*.833,12.373+t*1.819,68*rad,()=>bush(0,0,.031,3.166,1.977,.628,0x4c753c))
  at(10.172,8.31,64*rad,()=>bush(0,0,.052,6.17,1.853,.927,0x4b743c))
  for(let [x,z] of [[10.427,8.113],[15.924,9.017]])tree(x,z,9.737,.31,{planted:true,trunk:.59,crown:.8,clearance:.45})
  // Leave a gap by the tower and set the line back from the round planter.
  for(let j=0;j<8;j++)parkJW(-8.146+.07*sin(j*11),6.29+.886*j,.071,(178+9*sin(j*1.4))*rad,j*5,j===4)
  for(let [x,z,a,k,m] of [[5.814,3.48,72,6,1],[7.285,3.292,78,2,0],[8.406,3.41,99,4,0]])parkJW(x,z,.069,a*rad,k,!!m)
 }

 function physics(){
  reserve(...dot(0,9.911),18.07,18.781,A)
  reserve(...dot(.594,15.119),37.132,7.584,A)
  // A flared brick apron, with staggered courses and pale stone inlays.
  const edges=[[.238,-8.615,8.615],[6.603,-8.887,8.887],[9.856,-10.109,10.109],[11.169,-13.506,13.506],[11.521,-17.972,19.16],[18.874,-17.972,19.16]]
  for(let j=0;j<83;j++){
   let d=18.636/83,z=.238+(j+.5)*d
   let k=edges.findIndex(p=>p[0]>z),l=edges[k-1],r=edges[k],t=(z-l[0])/(r[0]-l[0])
   let a=lerp(l[1],r[1],t),b=lerp(l[2],r[2],t)
   B((a+b)/2,z,.016,b-a,d+.002,.052,tint(0x884b45,vary(.986,1.016)),12,-30)
   for(let i=0;i<3;i++){
    const x=.449*(floor(vary(a+.315,b-.315)/.449)+.5*(j%2))
    B(x,z,.068,.435,d-.012,.002,tint(0x884b43,vary(.956,1.044)),12,-30)
   }
  }
  for(let s of duo){
   B(s*7.316,8.421,.069,.107,15.372,.009,0xc2b6a1,6)
   for(let i=0;i<4;i++)B(s*8.502,4.177+i*3.913,.069,2.537,.102,.01,0xd4bfa8,6)
  }
  for(let z of [9.356,12.277,16.339])B(.024,z,.069,z>16?31.42:z>11?19.281:14.642,.082,.012,0xc8b69e,6)
  for(let [x,z,r] of [[-.813,10.223,.297],[.876,10.111,.241],[1.319,10.366,.237],[5.734,16.687,.31],[-5.412,13.179,.238],[2.911,17.7,.145]])grate(x,z,r,.068,z<11)
  for(let x of [-7.419,-4.988,-2.965,-1.402,1.398,2.962,4.933,7.608]){
   at(x,15.846-.018*x,0,()=>{
    B(0,0,.092,.904,.689,.55,0x653626)
    for(let s of duo){
     for(let i=-4;i<=4;i++)B(i*.097,s*.352,.097,.091,.047,.539,i%2?0x965039:0x90432d)
     B(0,.247*s,.073,.85,.103,.066,0x6c3425)
     B(0,.359*s,.595,.975,.052,.067,0x6c3425)
     B(s*.456,0,.594,.065,.656,.065,0x6c3425)
     for(let t of duo)B(s*.414,t*.367,.093,.064,.052,.534,0x82381e)
    }
    B(0,0,.612,.828,.616,.046,0x49372c)
    florets(0,0,.643,.766,.585,17,[0xc24327,0xc84328,0xe78842,0xffce8c,0xdb4f21])
    for(let j=0;j<7;j++){
     let a=j*2.399+x,y=.839+.044*cos(2*a),u=.308*cos(a),v=.243*sin(a)
     B(u,v,y,.104,.143,.122,0x546b32,2)
     B(u,v,y+.117,.093,.103,.052,[0xe9804a,0xd44722,0xffc578,0xc7451d][j%4],2)
    }
    soft(0,0,1.164,.824)
   })
  }
  for(let j=0;j<6;j++){
   let x=(j-2.5)*2.099
   cone(x,18.471-x*.008,.068,0x3e4044)
  }
  for(let s of duo){
   // Brick returns close the narrow strips between each splayed wing and
   // its raised planting bed. Leave the lawn beyond the outer edge.
   B(13.557*s,4.019,.013,9.963,6.671,.045,0x884b45,12,-30)
   for(let [x,z] of [[10.648,6.744],[16.434,7.652]]){
    B(s*x,z,.015,5.578,1.291,.277,0xb6a995)
    B(s*x,z,.287,5.611,1.331,.093,0xdfd0b9,6)
    for(let i=-2;i<=2;i++)bush(s*x+i*1.05,z,.346,1.201,1.194,.617,0x607e31)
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
 }finally{seed=keep}
}

