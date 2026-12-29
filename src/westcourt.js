// Cross II's west courtyard uses the 15.018° splay of the outside wings.
// In survey space t runs out to the road, v runs across the aisles.
const WCT=[1122.89418,342.16265,15.018*rad]
function yardLevels(x,z){
 if(x<1054||x>1132||z<320||z>384)return null
 const [a,b,r]=WCT,c=cos(r),s=sin(r),t=-(x-a)*c+(z-b)*s,v=(x-a)*s+(z-b)*c
 if(t>51.05||t< -1.6||abs(v)>20.2)return null
 for(let i=0;i<courtTurf.length;i++)if(jwInside(courtTurf[i],t,v))return .147
 if(jwInside(courtAsphalt,t,v))return .066
 return null
}
function jwSheet(x,z,b,w,d,h,c=0x83cad4,opacity=.17){
 const glass=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c,transparent:true,opacity,depthWrite:false}))
 const [u,v]=dot(x,z)
 glass.position.set(u,Y+b+h/2,v);glass.rotation.y=A;glass.layers.set(1)
 world.add(glass)
}
function jwWestCourt(){
 const saved=seed;seed=22905
 at(...WCT,()=>{
  const loc=(t,v)=>dot(-t,v)
  const pave=(ps,ht,col)=>{
   const pts=ps.map(([t,v])=>loc(t,v))
   fill(pts,col)
   face(pts.map(([x,z])=>[x,ht,z]),[0,1,0],0xffffff,20)
  }
  reserve(...loc(26,0),53,23,A);reserve(...loc(40,0),13,38,A)
  pave(courtAsphalt,.066,'#84898b')
  for(let s of duo){
   const n=s>0?38.455:33.147
   const q=(n+39.92)*.5
   B(-q,s*17.8,.039,40.77-n,5.02,.043,0xbeb9ac,12,-.46)
   B(-53.578,s*3.618,.012,4.617,5.021,.042,0xaca99f,12,-.74)
   const end=s>0?64.381:66.337
   stroke(-49.867,7.978*s,-end,8.18*s,.01,3.018,.036,0xc7c4b6,12)
   track([loc(49.87,s*7.98),loc(end,8.18*s)],3.018,'#c6c5ba')
   for(let i of duo){
    B(-n-.643,s*17.8+i*2.04,.082,.363,.623,.031,0x525250)
    for(let k=-3;k<=3;k++)B(-n-.643,s*17.8+i*2.04+k*.076,.113,.32,.029,.015,0x949592)
   }
  }
  // Keep the bike aisle and its crossing level. Only the actual planted fingers receive a raised kerb.
  for(let [i,p] of courtTurf.entries()){
   pave(p,.147,['#8bad5b','#94b65e','#8eb469','#89a657','#7a9147','#81a354'][i])
   p.forEach(([x,z],j)=>{
    let [u,v]=p[(j+1)%p.length]
    let n=max(1,round(hypot(u-x,v-z)/.872))
    for(let a=0;a<n;a++){
     let f=a/n,g=(a+1)/n
     stroke(-lerp(x,u,f),lerp(z,v,f),-lerp(x,u,g),lerp(z,v,g),.026,.11,.152,pick([0x98968a,0x8d8a7e,0xaba99a]),0,-.008)
    }
   })
  }
  for(let i=0;i<1130;i++){
   const t=vary(.62,49.7),v=vary(-11.05,11.05),grass=courtTurf.some(p=>jwInside(p,t,v)),size=vary(.029,.104)
   if(grass&&ran()>.37){
    let col=pick([0x659747,0x88af3e,0x9fbb51,0x728841])
    for(let k of [-1,0,1])B(-t+k*size*.27,v+k*.009,.148+size*.094,size*.347,.019,size*(k?.46:.655),col,77,.697,v+k*.74)
   }else B(-t,v,grass?.1474:.068,size,.044,.004,pick([0xa9652f,0xc89550,0xd8b74a,0xbca379,0x777364]),0,0,ran()*PI)
  }
  for(let i=0;i<80;i++){
   let x=vary(1,42),z=vary(-10.5,10.5)
   if(yardLevels(...loc(x,z))===.066)rect(...loc(x,z),vary(.22,1.7),vary(.12,.69),pick(['#626f7a48','#929a9a55','#80848543']),A,vary(.04,.19))
  }
  // Isolate the original building and vehicle detail stream from the lawn contour.
  seed=4108007004
  const line=(t,v,u,z,w=.066,c=0xc2c1b8)=>stroke(-t,v,-u,z,.066,w,.013,c)
  for(let s of duo){
   for(let [t,u] of (s>0?[[21.074,33.05]]:[[5.87,17.53],[21.074,33.05]])){
    line(t,s*8.94,u,s*8.94)
    for(let k of [t,u])line(k,s*8.94,k,s*10.61)
   }
   for(let [t,u] of s>0?[[22.64,34.92]]:[[6.25,16.08],[26.45,34.92]]){
    line(t,s*6.927,u,s*6.927);for(let k of [t,u])line(k,s*6.927,k,s*5.284)
   }
   line(17.99,s>0?5.031:-3.916,17.99,s*.083)
   line(35.23,6.398*s,38.77,6.398*s)
  }
  for(let p of [[6.198,1.282,9.903,1.282],[7.939,8.822,9.953,8.936],[20.722,6.726,20.722,.747],[20.722,.747,22.571,.747],[23.962,-.069,23.962,-4.609],[23.962,-4.609,26.269,-4.609]])line(...p)
  function seam(t,v,u,z,w=.181){
   let n=max(1,round(hypot(t-u,z-v)/.621))
   for(let k=0;k<n;k++){
    const f=k/n,g=(k+1)/n
    stroke(-lerp(t,u,f),lerp(v,z,f),-lerp(t,u,g),lerp(v,z,g),.066,w,.012,pick([0x959288,0x989489,0xaca69a]),0,-.012)
   }
  }
  seam(38.82,-13.81,38.82,13.91,.081);seam(41.664,15.103,41.664,-2.063)
  const curve=n=>[43.953-2.289*cos(n*PI/12),-2.063-3.551*sin(n*PI/12)]
  for(let i=0;i<6;i++)seam(...curve(i),...curve(i+1))
  seam(43.953,-5.614,48.57,-5.614);seam(5.536,9.076,5.934,6.578,.276)
  for(let [x,z] of [[41.168,5.317],[26.147,8.164],[3.135,-5.942],[19.13,3.549]]){
   disc(-x,z,.064,.317,.011,0x444547,0,8)
   disc(-x,z,.074,.263,.01,0x5b5c5d,0,8)
   for(let i=-1;i<=1;i++)B(-x+i*.119,z,.08,.04,.362,.011,0x424649)
  }
  // The two alleys curve round the shelter. These paths double as low-cost links for walking directions.
  road([[4.21,8.4],[7.679,8.134],[10.12,8.5],[13.89,8.867],[19,8.6],[22.1,7.928],[40.66,7.617],[48.5,7.965],[64.3,8.18]].map(p=>loc(...p)),1.421)
  road([[4.21,8.4],[3.782,4.453],[3.976,-8.079],[18.65,-7.801],[40.66,-7.617],[48.5,-7.965],[66.3,-8.18]].map(p=>loc(...p)),1.446)
  for(let t of [19.467,40.666,49.841])road([loc(t,7.81),loc(t,-7.81)],1.44)
  if(typeof jwUtility==='function')jwUtility()
  for(let [t,v,h,r] of [...courtGrove,...courtWindowTrees,[8.203,9.882,7.117,1.669],[2.087,3.545,6.942,1.778],[1.704,-.596,6.2,1.734],[.733,-7.385,6.833,1.523]]){
   let grass=yardLevels(...loc(t,v))===.147,base=grass?.147:.066
   tree(-t,v,h,vary(.211,.615),{trunk:.345,crown:r/(h*.372),planted:true,clearance:.908})
   disc(-t,v,base-.015,.359,.058,0x695541,0,7)
   for(let n=0;n<6;n++){
    const a=n*PI/3
    overheadBar(-t,v,base+.183,-t+.329*sin(a),v+.349*cos(a),base+.019,.058,0x76513c)
   }
  }
  // Bare soil under the first tree on the narrow grass island. Follow the
  // existing root flare and leave the stone edging and the bike aisle clear.
  const [rootT,rootV]=courtGrove[1]
  at(-rootT,rootV,0,()=>{
   const earth=[0x7d744b,0x847951,0x777342,0x796a48]
   const mud=[0x5f4c37,0x594936,0x644d3b,0x564634,0x61513e]
   const rows=[[-.17,.22],[-.32,.35],[-.39,.47],[-.47,.42],[-.43,.55],[-.53,.61],[-.56,.54],[-.5,.58],[-.4,.52],[-.26,.39],[-.12,.26]]
   for(let [j,[a,b]] of rows.entries()){
    const x=(a+b)/2,z=(j-4)*.121,w=b-a
    B(x,z,.147,w,.121,.009,earth[(j*3)%4],77)
    B(x+.039*sin(j*4),z,.155,w*.81,.121,.012,mud[(j*3)%5],77)
    for(let s of duo){
     const h=.018+.003*cos(j*5+s)
     B(x+s*w*.329,z+.014*s,.155,.082+.019*sin(j+s),.072,h,mud[(j+2+s)%5],77)
    }
   }
   for(let [x,z,w,d] of [[-.32,.805,.37,.18],[.18,.868,.49,.22],[-.23,1.055,.59,.23],[.216,1.116,.26,.147],[-.22,1.324,.43,.244],[.071,1.39,.14,.149],[-.132,1.57,.28,.126]]){
    // Worn patches thin out toward the footpath, not full paving slabs.
    const n=Math.ceil(w/.097)
    for(let i=0;i<n;i++){
     const u=x+w*((i+.5)/n-.5),a=53*u+37*z
     if(sin(5*a)<-.57)continue
     const shade=sin(a)>.28?0x6e7048:cos(a)>.05?0x637442:0x705d3d
     B(u,z+.274*d*sin(3*a),.147,w/n*(.76+.19*cos(a)),d*(.35+.18*cos(a)),.004,shade,77,.19,.31*sin(a))
     if(sin(2*a)>.18)B(u+.018,z-.404*d,.147,.047,.028,.003,0x907548,77,.21,.36*cos(a))
    }
   }
   for(let [x,z,y,a] of [[.042,.734,.167,.37],[-.202,1.598,.153,-.42],[.304,1.462,.147,.72],[-.404,1.278,.153,1.84],[.487,-.681,.147,2.7]]){
    B(x,z,y,.087,.042,.008,0xb5a044,77,.8,a)
    B(x+.038*cos(a),z-.038*sin(a),y+.005,.039,.029,.005,0x94852e,77,.66,a)
   }
   // A low silver hood just inside the kerb, open towards the approach.
   at(-.522,-.429,.23,()=>{
    B(0,0,.147,.19,.161,.044,0x484841,77)
    B(0,0,.188,.239,.208,.032,0x848585,77)
    B(0,0,.219,.206,.178,.027,0xaaa9a3,77)
    B(0,0,.245,.148,.127,.023,0xc3c0ba,77)
    B(0,0,.267,.082,.073,.012,0xd0cec9,77)
    for(let s of duo)B(.096*s,.067,.147,.033,.059,.052,0x85857d,77)
   })
  })
  courtParking((t,v,a,i,motor=true,cloth=-1,y=.071)=>parkJW(-t,v,y,-a*rad,i,motor,cloth,t<21||t>35))
  if(typeof jwCatCorner==='function')jwCatCorner()
 })
 if(typeof jwSideRoom==='function')jwSideRoom()
 seed=saved
}


// Transparent lean-to over the parking stairs, two banks of condensers, duct covers and meter.
function jwUtility(){
 const gun=0x38444c,al=0x9ca7ac,smoke=0xb3c9cc,bone=0xe4e6df
 at(-12.9865,6.514,0,()=>{
  const w=2.935,d=2.67,h=2.481
  B(0,0,.093,w+.4,d+.36,.175,0x96948c,12,-.44)
  B(0,0,.268,w+.18,d+.13,.045,0xd5d4c8)
  B(0,0,.314,w-.25,d-.197,.012,0x64686a)
  for(let k=0;k<5;k++)B(.93-k*.219,0,.321,.202,d-.22,.011,tint(al,1-.145*k))
  for(let z of duo){
   for(let j=0;j<4;j++){
    let u=w*(j/3-.5)
    B(u,z*d*.5,.298,.068,.076,h-.297,gun)
    if(j<3){
     jwSheet(u+w/6,z*d*.5,.315,w/3-.051,.026,h-.372,0x8cbfc4,.264)
     B(u+w/6,z*d*.5,.371,w/3-.07,.048,.111,smoke)
    }
   }
   for(let b of [.301,1.363,h-.097])B(0,z*d*.5,b,w+.048,.079,.065,gun)
   B(z*w*.5,0,h-.085,.085,d+.129,.111,gun)
   B(z*w*.5,0,.317,.081,d,.065,gun)
   B(z*w*.5,0,1.374,.082,d,.065,gun)
   B(z*w*.5,0,.324,.073,.066,h-.33,gun)
   jwSheet(z*w*.5,0,.332,.022,d,h-.35,0x719ba2,.207)
   B(-.1,z*.765,.86,2.67,.056,.053,al)
   for(let t of [-1.386,-.28,1.174])B(t,z*.765,.317,.045,.063,.558,al)
  }
  for(let j=-1;j<=1;j++)B(.835*j,0,h-.094,.066,d,.058,gun)
  jwSheet(0,0,h-.05,w,d,.043,0x9fced0,.5)
  B(0,0,h-.014,w+.147,d+.158,.089,0x536069)
  B(0,0,h+.071,w+.198,d+.215,.034,0x869398)
  soft(0,0,3.39,3.2)
 })
 function cooler(t,v,a,w){
  at(-t,v,-a*rad,()=>{
   let h=1.38+vary(-.052,.04),d=.828
   B(0,0,.147,w+.1,d+.1,.112,0x969a94)
   B(0,0,.248,w,d,h,bone)
   B(0,0,h+.246,w+.033,d+.032,.062,0xf7f8ec)
   B(0,0,h+.31,w*.692,d*.687,.049,0x59656b)
   for(let m=-2;m<=2;m++)B(0,m*.097,h+.361,w*.702,.017,.016,al)
   for(let s of duo){
    B(s*w*.501,0,.32,.028,d*.826,h*.831,0x404e58)
    for(let j=0;j<7;j++)B(s*w*.527,0,.394+j*.148,.018,d*.861,.017,al)
    for(let j of [-1,0,1])B(s*w*.549,j*.167,.306,.011,.021,h*.856,al)
    B(-.061,s*.422,.669,w*.586,.037,.664,0xced3d2)
    B(.054,s*.443,1.44638,.173,.02,.048,0x4c7bab)
   }
  })
 }
 for(let r of [[15.269,-4.544,1.1,.862],[15.346,-3.326,-.56,.882],[15.288,-2.13,1.56,.831],[15.446,1.945,-.45,.864],[15.284,3.097,.23,.876],[15.318,4.314,-1.72,.8]])cooler(...r)
 // Fit all eight inspection covers behind the rounded kerb. The toe of
 // the old plinth crossed the kerb and its far end met the meter tree.
 const hatchStart=6.705,step=.79,run=step*8,v=-3.60,centre=-hatchStart-run/2
 soft(centre,v,run,1.13,0,.67)
 B(centre,v,.144,run+.009,1.133,.055,0x656258)
 B(centre,v,.195,run,1.123,.174,0x817c74)
 B(centre,v,.36,run+.018,1.13,.038,0xa39d91)
 B(centre,v,.393,run,.977,.023,0x474443)
 for(let j=0;j<8;j++){
  const x=-hatchStart-(j+.5)*step
  B(x,v,.407,step-.023,.943,.03,tint(0xacada9,vary(.95,1.04)))
  for(let k of duo)B(x+.294,v+k*.383,.436,.042,.042,.011,0x5a5d5a)
 }
 // Keep the footing clear of the root flare on the lane side.
 at(-12.571,-4.651,0,()=>{
  B(0,0,.145,1.248,.466,.154,0x8b8b86)
  B(0,0,.29,1.13,.383,1.812,0x626b71)
  B(0,0,2.085,1.167,.452,.048,0x777f84)
  for(let j of duo){
   const t=j*.281
   B(t,.201,.337,.527,.038,1.684,0x747c80)
   B(t,.232,1.453,.233,.026,.123,0xe2bf59)
   for(let n=0;n<5;n++)B(t,.226,.563+n*.04,.306,.022,.02,0x38464b)
   for(let n=0;n<7;n++)B(.568,j*.077,.587+n*.031,.012,.122,.012,0x37424b)
  }
 })
 // Small pink helmet left on the ledge.
 B(-11.1,-3.866,.439,.314,.232,.09,0x3b3b42)
 B(-11.091,-3.862,.517,.277,.241,.105,0xe7a39e)
 B(-11.101,-3.861,.606,.186,.188,.064,0xf5b7b3)
 B(-10.962,-3.864,.465,.091,.205,.117,gun)
 jwHoopLamp(5.828,1.662,3.92)
}
function jwHoopLamp(t,v,h){
 at(-t,v,0,()=>{
  B(0,0,.143,.307,.277,.038,0x66655f)
  for(let k of duo)for(let s of duo)B(.104*k,.1*s,.181,.027,.027,.035,0x473d39)
  B(0,0,.181,.141,.141,.731,0x586168)
  B(0,0,.912,.171,.17,.073,0xa4afb4)
  B(0,0,.984,.078,.079,h-.98,0xb9c5be)
  for(let a of [-1,1])overheadBar(0,0,h-.437,.178*a,0,h,.042,0x9ba295)
  ring(0,0,h-.043,.247,.163,.093,0xffe1a3,4,12)
  ring(0,0,h+.048,.248,.184,.044,0x777571,0,12)
  B(.15,0,h-.562,.364,.176,.053,0x494a45,overheadSteel,.454)
  B(.178,0,h-.586,.26,.138,.019,0xffe6b0,4)
  lamps.push([X,Y+h,Z,3.53])
 })
}
function jwCatCorner(){
 const foil=0xbfc1b9,nickel=0x929997,steel=0xd4d3cd,base=0x626264
 // The short insulated elbows turn in the fenced recess. Separate horizontal mains run on both adjoining walls.
 function fence(t,v,x,z){
  const len=hypot(x-t,z-v),n=ceil(len/.126)
  for(let i=0;i<=n;i++){
   let f=i/n,w=(i===n||!i)?.057:.021
   B(-lerp(t,x,f),lerp(v,z,f),.157,w,w,1.087,i%2?nickel:steel,74)
  }
  for(let y of [.236,1.212]){
   stroke(-t,v,-x,z,y,.059,.063,nickel,75)
   stroke(-t,v,-x,z,y+.049,.051,.02,0xe2e4df)
  }
 }
 for(let ps of [[[5.157,11.41],[5.157,10.202],[6.908,10.202],[6.908,11.181]],[[9.041,11.404],[9.041,10.762],[10.323,10.762],[10.323,9.632]],[[1.075,4.108],[2.533,4.108],[2.737,5.547],[2.921,6.967],[1.512,7.166]]]){
  for(let i=1;i<ps.length;i++)fence(...ps[i-1],...ps[i])
 }
 function pipe(points,r=.183){
  for(let j=1;j<points.length;j++){
   let [t,y,v]=points[j-1],[u,h,z]=points[j]
   if(t===u&&v===z){
    B(-t,v,min(y,h)-r*.396,r,r,abs(y-h)+r*.792,foil,74)
    B(-t+r*.501,v+.021,min(y,h),.006,r*.272,abs(y-h),steel)
   }else{
    overheadBar(-t,v,y,-u,z,h,r,foil,jwTube)
    overheadBar(-t,v,y+r*.49,-u,z,h+r*.49,r*.172,steel)
    if(y===h&&hypot(t-u,v-z)>1.56){
     let a=atan2(z-v,u-t)
     for(let l=.837;l<hypot(t-u,v-z);l+=1.012){
      let f=l/hypot(t-u,v-z)
      B(-lerp(t,u,f),lerp(v,z,f),y-r*.534,.032,r*1.067,r*1.069,nickel,0,0,a)
     }
    }
   }
  }
 }
 B(-3.967,11.891,.008,3.815,.698,4.964,0x554f50,12)
 for(let j=0;j<5;j++){
  const t=5.41+j*.314,h=.848+.062*(j%2)
  pipe([[t,.106,10.473],[t,h,10.473],[t,h,11.259],[t,1.312,11.259],[t,1.312,11.797]],.196)
  for(let y of [.371,.688])B(-t,10.473,y,.207,.207,.023,nickel)
 }
 for(let k=0;k<=1;k++){
  const y=.541+k*.337,v=11.024-.017*k,finish=11.296-.172*k
  // Both high lines cross the jamb before dropping to the other wing.
  // Keep the 3.01 m soffit unobstructed and the cable tray below the pipes.
  const rise=3.012+.223*k,turn=2.437+k*.219,leg=1.872+k*.216
  pipe([[5.117,rise,finish],[turn,rise,finish],[leg,rise,7.277],[leg,1.13,7.277],[1.632+k*.216,.862,5.48],[1.397+k*.216,.921,3.901],[1.203+k*.216,.919,2.08]],.157)
  for(let [u,v] of [[turn,finish],[leg,7.277],[5.117,finish]]){
   B(-u,v,rise-.088,.176,.176,.176,0xbabab2,74)
  }
  for(let y of [1.353,2.286,2.89])B(-leg,7.277,y,.178,.182,.033,nickel)
  pipe([[5.117,3.012+.223*k,finish],[5.117,1.638,finish],[7.185,1.638,finish],[7.185,y,v],[20.267,y,v],[20.267,y,11.793]],.16)
 }
 for(let t of [7.473,9.873,12.343,14.792,17.55,19.946]){
  B(-t,11.021,.147,.385,.44,.195,base)
  B(-t,11.17,.342,.091,.082,.622,nickel)
  for(let y of [.446,.779])B(-t,11.063,y-.02,.124,.337,.047,0x605d59)
 }
 B(-9.357,11.182,2.486,11.19,.214,.3,0xb9b6ad,6)
 B(-5.226,11.142,2.47,3.26,.281,.355,0xaf7754)
 for(let i=0;i<5;i++){
  let t=3.938+2.41*i
  B(-t,11.257,1.434,.075,.089,1.067,steel)
  B(-t,11.438,1.407,.091,.482,.066,0x9d998f)
  B(-t,11.438,2.452,.103,.454,.062,0x797674)
 }
 for(let t of [3.901,4.994,7.222,9.54,11.881,14.319])B(-t,11.416,2.592,.098,.498,.119,0x766e65)
 for(let j=0;j<3;j++){
  const t=9.401+j*.174
  pipe([[t,.386,11.171],[t,3.692,11.171],[t,3.692,11.703]],.095)
 }
 const wallx=v=>.14*v+.91
 for(let j=0;j<9;j++){
  const v=4.359+j*.291,u=wallx(v)+.837,y=.834+.045*(j%2)
  pipe([[u,.106,v],[u,y,v],[wallx(v)-.133,y,v],[wallx(v)-.133,.087,v]],.192)
  for(let y of [.504,.662])B(-u,v,y,.207,.209,.017,nickel)
 }
 for(let j=0;j<4;j++){
  let v=5.61+.149*j
  pipe([[wallx(v)-.303,.26,v],[wallx(v)-.303,3.455,v],[wallx(v)-.856,3.455,v]],.107)
 }
 for(let k of [0,1])for(let j of [0,1]){
  let a=.086+j*.245,b=3.834-j*.189,y=.506+k*.414
  pipe([[wallx(b)-.215,.071,b],[wallx(b)-.215,y,b],[wallx(b)+a,y,b],[wallx(-8.492)+a,y,-8.492],[wallx(-8.492)+a,.087,-8.492]],.165)
 }
 for(let v=3.47;v> -8.751;v-=2.285){
  let t=wallx(v)+.14
  B(-t,v,.147,.627,.274,.197,base)
  for(let j of duo)B(-t+j*.272,v,.346,.081,.106,.642,base)
  for(let y of [.417,.829])B(-t,v,y-.048,.652,.13,.045,nickel)
 }
 for(let [t,v] of [[6.676,9.464],[2.195,3.108],[1.242,-4.146]])jwHoopLamp(t,v,t>6?3.985:3.621)
 for(let k=0;k<14;k++){
  const t=5.36+k*.398,v=k<5?11.21:10.96,h=vary(.48,1.526)
  overheadBar(-t,v,.124,-t+.092,v+.198,h,.02,0x627337)
  for(let i=0;i<10;i++){
   const q=(i+.86)/10,a=i*2.399,l=vary(.055,.172)
   B(-t+.083*q+cos(a)*.142,v+.198*q+sin(a)*.112,.122+q*h,l,.055,l*.73,pick([0x688846,0x738541,0x506a39,0x43663a]),2,0,a)
  }
 }
 // Tangles of creepers cover small parts of both grilles. Keep all
 // random detail local so it cannot shuffle the vehicles or the kittens.
 const undo=seed;seed=812976
 for(let [a,v,side,count] of [[2.537,4.295,1,17],[5.166,10.257,0,12],[9.14,10.907,0,21],[7.32,11.212,0,17]]){
  for(let i=0;i<count;i++){
   let t=side?a+i*.021:a+i*.126,b=side?v+i*.153:v
   const h=vary(.174,side?.59:.854)
   overheadBar(-t,b,.142,-t-.03,b+.052,h,.015,0x475125)
   for(let j=0;j<6;j++){
    let l=vary(.035,.114)
    B(-t+vary(-.074,.033),b+vary(-.096,.042),.151+(h-.153)*j/5,l,.043,l*.68,pick([0x466139,0x435f33,0x384e2d,0x6c872c]),2,0,j*2.7)
   }
  }
 }
 for(let i=0;i<49;i++){
  const x=-vary(7.74,11.133),z=vary(9.235,11.034),r=vary(.024,.094)
  B(x,z,.151+ran()*.006,r,r*.47,.008,pick([0x7e5a32,0xb48b47,0x5c642c,0x624429,0x526628]),0,0,ran()*PI)
 }
 seed=undo
 jwCornerUnderstory()
 if(typeof feedingStation==='function')at(-5.768,9.757,0,feedingStation,.147)
 if(typeof catHouseJW==='function')own('cats',()=>at(-9.62,10.16,127*rad,catHouseJW,.157))
}


// Low blocks for the folded binding and irregular patches on the cloth roof.
function catHouseJW(){
 const sand=0xbda98a,trim=0x3b2d27,cloth=[0xb3633c,0xca8543,0xe6b973,0xb46237,0x8c412e,0xd09557,0x834336,0x6b4a35,0xe4c18c]
 at(.344*sin(.265),.344*(1-cos(.265)),-.265,()=>{
  B(0,0,.001,.581,.622,.032,0x38302e)
  B(-.043,0,.026,.497,.617,.319,sand)
  B(.226,.049,.024,.068,.277,.228,0x2b2020)
  for(let [z,d] of [[-.17,.282],[.243,.128]])B(.251,z,.016,.082,d,.326,sand)
  B(.237,0,.225,.105,.614,.119,sand)
  for(let s of duo)B(.264,.053+.093*s,.169,.055,.042,.07,0x8f765f)
  B(0,0,.319,.583,.616,.032,0xb6a285)
  for(let n=0;n<8;n++){
   let w=.563-n*.064
   B(0,0,.339+n*.016,w,.616,.017,tint(sand,vary(.956,1.043)))
  }
  for(let j=0;j<29;j++){
   let x=(j-14)*.02529
   let base=.461-(x<0?.441:.487)*abs(x)
   const ny=ceil((base-.329)*64)
   if(ny>0)B(x,0,.328,.0255,.606,base-.327,tint(sand,.898))
   for(let k=0;k<26;k++){
    let z=.33-k*.026358,fold=(1+cos(11*z+.16))*-.0046
    let b=base+.055*k/25+fold-.02*Math.exp(-72*(x+.162)**2-32*(z-.043)**2)
    let q=sin(31*x+cos(z*19)*1.52)+.7*cos(43*z-16*x)+.57*sin(z*75+x*55)+ran()*.32
    let col=q>1.22?pick([cloth[6],cloth[7],cloth[4]]):q<-.65?pick([cloth[8],cloth[2]]):cloth[clamp(1+floor(1.126+q*2),0,5)]
    B(x,z,b-.014,.02543,.02645,.024,col)
    if(k===0||k===25||abs(j-14)===14)B(x,z,b-.028,.0256,.02669,.016,trim)
    if(k===0&&j%2===0)B(x,z+.0135,b-.017,.014,.0025,.0027,0xd4c29d)
   }
  }
  for(let n=0;n<41;n++){
   let x=vary(-.237,.23)
   B(x,.309,.022+ran()*.306,.022,.003,.013,tint(sand,vary(.86,1.11)))
  }
 })
 // Black coat broken by the white neck, blaze, shoulder band and tucked forepaws.
 const black=0x24232a,off=0xf2efe1,slate=0x302f33
 for(let i=0;i<14;i++){
  const z=.154-i*.0269,f=(i-6.4)/7.2,w=.227*sqrt(max(.14,1-f*f)),x=-.111+.019*sin(z*14)+.008*i,base=.39-.016*f
  B(x,z,base,w,.0274,.113,off)
  const height=.612-.076*f*f+.018*f
  for(let j=0;j<3;j++){
   let h=height-.027*(j-1)**2-.45*max(0,i-11)*.013
   let col=i===5||i===6&&j!==2||i===4&&j===0||i<2?off:(j===2?slate:black)
   B(x+(j-1)*w/3,z,.469,w/3+.001,.028,h-.468,col)
  }
 }
 for(let s of duo){
  B(-.132+s*.043,.122,.396,.065,.106,.077,0xe4dfcf)
  B(-.125+s*.043,.157,.41,.059,.044,.036,off)
 }
 // Discrete slices of the rounded skull. A narrow, off-centre white blaze
 // starts between the black ears and opens into the two white cheeks.
 at(-.135,.157,.199,()=>{
  for(let i=0;i<21;i++){
   const z=(i-10)/10.6,r=sqrt(1-z*z)
   const u=.0995*r+.003,w=.071*r,sy=.576-.0077*i
   const white=.0041*max(0,i-2)+.0013*sin(2.61*i)+.001
   const bottom=sy<.483
   const blackEdge=i<13?u:i<15?.065-.019*(i-13):0
   // Fur at the sides rolls back from the muzzle. Both cheeks stay
   // rounded in profile when the eye travels along the railing.
   B(0,-.014,sy,u*1.847,w*1.702,.00792,bottom?off:black)
   for(let s of duo)for(let k=0;k<3;k++){
    const edge=[0,.63,.872,1],l=edge[k]*u,h=edge[k+1]*u,ht=w*[1,.813,.477][k]
    const mask=s>0?white*.89:white*1.084
    const y=sy+.00005*k
    function segment(from,to,col){
     if(to-from>.00004)B(s*(from+to)*.5,.005+ht/2,y,to-from+.00013,ht+.014,.00784,col)
    }
    const edge0=i<3?0:clamp(mask,l,h)
    const edge1=clamp(blackEdge,l,h)
    segment(l,edge0,off);segment(max(l,edge0),edge1,k===2?slate:black)
    segment(max(l,edge0,edge1),h,off)
   }
  }
  for(let s of duo){
   for(let i=0;i<8;i++){
    const ear=s*(.0661+.00546*i),y=.541+.00861*i
    B(ear,.013,y,.065-.0081*i,.053-.0062*i,.009,black)
    if(i>0&&i<7)B(ear+.001*s,.041-.0031*i,y,.045-.0061*i,.004,.0088,i<4?0x694f49:0xa3836b)
    if(i===4||i===6)B(ear-.0062*s,.044-.0031*i,y,.012,.002,.002,0xb7a795)
   }
   // The lower lids sit high on the cheeks, just a sliver of amber visible.
   for(let k=0;k<5;k++){
    const ex=s*(.025+.0067*k),edge=abs(k-2),ey=.506+edge*.00097+k*.00028
    B(ex,.082,ey-.002,.0072,.004,.009-edge*.0018,0x19191d)
    B(ex,.084,ey+.0007,.0069,.002,.004-edge*.0011,k===2?0x2d2822:0x928453)
    B(ex,.086,ey+.00383,.007,.002,.004,black)
    B(ex,.087,ey-.0048,.007,.002,.0035,0xe6e0ce)
   }
   B(.031*s,.087,.508,.0032,.0018,.0024,0xfffbd2)
   // The muzzle is two soft pads meeting a small pink triangle.
   for(let k=0;k<6;k++){
    const q=sqrt(1-((k-2.5)/3.081)**2)
    B(.023*s,.081,.454+k*.00586,.055*q,.032*q,.006,0xfbf3df)
   }
   for(let j=0;j<3;j++){
    let h=.479-j*.0067
    B(s*(.031-j*.001),.098,h,.002,.0025,.0015,0xc6bea9)
    overheadBar(s*.038,.096,h,s*.079,.099,h+.005-j*.0035,.00095,0xede5d3)
    overheadBar(s*.079,.099,h+.005-j*.0035,s*(.111+j*.008),.087,h+.003-.011*j,.00077,0xd7c9b2)
   }
   overheadBar(.001*s,.099,.459,.017*s,.098,.457,.0034,0x604943)
   overheadBar(.017*s,.098,.457,.028*s,.094,.459,.002,0x705953)
  }
  B(0,.085,.464,.028,.026,.036,0xf7f0e2)
  for(let j=0;j<4;j++)B(0,.1,.478-j*.003,.024-.0051*j,.009,.0031,j===3?0xa16557:0xd99287)
  B(0,.101,.459,.0025,.003,.008,0x856b5c)
  B(0,.065,.446,.057,.052,.012,0xeee8d7)
 },.023)
 soft(0,0,.683,.762,0,1.5)
}
function littleBowl(x,z,y,r,c,food=0){
 disc(x,z,y,r*.83,.027,tint(c,.88),0,7)
 ring(x,z,y+.026,r*.857,r*.234,r*.308,c,0,12)
 disc(x,z,y+.024,r*.74,.012,food>6?0x976233:c===0xce352b?0xa82122:0xc4c0b4,0,6)
 for(let i=0;i<food;i++){
  let a=ran()*TAU,b=sqrt(ran())*r*.655
  B(x+cos(a)*b,z+sin(a)*b,y+.036,.014,.013,ran()*.009+.006,pick([0xb0753f,0x85542c,0xd5a158]),0,0,a)
 }
}
function feedingStation(){
 B(0,0,.002,.634,.37,.029,0x777482)
 for(let i=-8;i<=8;i++)for(let j=-4;j<=4;j++)B(i*.035,j*.036,.031,.015,.015,.002,0x383b4b)
 for(let s of duo){
  for(let k of duo)B(s*.17+k*.039,0,.033,.009,.017,.073,0xbabcaf)
  littleBowl(s*.17,0,.106,.083,0xeee5d4,26)
 }
 jwFeedingHood()
 littleBowl(.631,-.081,0,.094,0xce352b)
 // The drinking tray shares the turf under the bowls, inside the raised kerb.
 at(.634,.266,0,()=>{
  littleBowl(0,0,0,.071,0x4fc8cf)
  B(0,.018,.026,.062,.061,.22,0x257a74)
  B(0,.018,.176,.065,.065,.053,0xe6ede0)
  B(0,.018,.243,.042,.043,.021,0xb4edf1)
 })
}


// The side passage follows the 7° core, independent of the splayed wings.
// u is to a visitor's right and v goes in through the jamb, towards the frosted doors.
function jwSideRoom(){
 at(1142.45,358.41,7*rad,()=>at(-17.875,-8.23,-H,()=>{
  const q=(u,y,v,w,h,d,c,k=0)=>B(u-4.111,11.533-v,y-h/2,w,d,h,c,k)
  const bone=0xece9dc,bronze=0x413b3c
  // The adjoining wing ends at u=2.3815 in this frame. Seat the stone
  // return just inside it, leaving the full 1.761 m opening and the alcove.
  for(let [l,r,sill] of [[2.37,3.231,.012],[4.992,5.545,.012],[3.231,4.992,2.704]]){
   q((l+r)/2,(sill+4.959)/2,11.902,r-l,4.959-sill,.713,0x484243)
   for(let i=0;i<7;i++){
    let a=max(sill,.002+i*.71),b=(i+1)*.71
    if(b>a+.009)q((l+r)/2,(a+b)/2,11.533,r-l-.008,b-a-.009,.031,pick([0x514c4a,0x514c50,0x565151,0x484648]),12)
   }
  }
  q(4.112,2.773,11.909,1.761,.168,.794,0x454346)
  q(4.112,2.681,11.96,1.724,.024,.427,0xd0d4d5)
  q(2.863,2.606,11.421,.123,5.198,.123,0x2b2627)
  for(let y of [.286,2.511,4.738])q(2.863,y,11.421,.152,.048,.152,0x645b5d)
  for(let i=0;i<13;i++)q(2.883,.227+ran()*4.44,11.357,.009+ran()*.019,.016+ran()*.113,.005,0x968c80)
  q(4.111,.075,11.344,1.779,.15,.531,0x706d69,12)
  q(4.111,.126,11.307,1.786,.055,.48,0x9b9996)
  q(4.111,.155,11.947,1.782,.147,1.207,0x827e78,12)
  q(4.111,.218,11.919,1.797,.021,1.167,0xbdbbb9)
  q(4.106,.231,11.881,1.634,.014,.886,0x982e2a)
  q(4.106,.24,11.485,1.632,.006,.014,0xb67160)
  for(let u of [3.238,4.985]){
   q(u,1.472,11.905,.035,2.496,.793,0x474441)
   q(u,1.476,12.27,.097,2.537,.125,bronze)
   q(u,1.486,12.283,.036,2.556,.164,0x5e5c5e)
  }
  q(4.111,2.667,12.271,1.855,.108,.129,bronze)
  q(6.971,.163,13.48,8.616,.103,2.713,0x787870)
  for(let i=0;i<14;i++)for(let j=0;j<4;j++){
   const t=3.008+i*.62,v=12.527+j*.62
   q(t,.209,v,.616,.04,.616,[0xe0ddd1,0xe9e4da,0xe5e1d6,0xe3ded4][(i*13+j*7)%4])
  }
  for(let [l,r,z] of [[4.963,11.247,12.314],[3.052,11.263,14.749]]){
   q((l+r)/2,1.646,z,r-l,3.1,.194,bone)
   q((l+r)/2,.29,z+(z<14?.107:-.107),r-l,.143,.033,0x716961)
  }
  for(let [t,s] of [[3.142,1],[10.872,-1]]){
   q(t,1.633,13.503,.186,3.161,2.529,bone)
   q(t+s*.102,.298,13.507,.037,.154,2.365,0x756c66)
  }
  q(7.018,3.089,13.573,8.784,.208,2.88,0xe9e7dc)
  q(4.104,2.859,12.505,1.931,.369,.664,bone)
  for(let t of [4.369,7.318,9.937]){
   q(t,2.975,13.598,1.061,.061,.266,0xb9bfbe)
   q(t,2.934,13.598,1.005,.021,.217,0xfffefa,4)
  }
  for(let t of [5.965,8.675]){
   q(t,1.386,14.623,1.903,2.341,.071,0x2f313f)
   for(let x of [-.424,.424]){
    q(t+x,1.385,14.58,.809,2.179,.035,0x9fafcc)
    q(t+x,1.243,14.544,.831,.112,.024,0x455786)
    q(t+x,1.519,14.531,.187,.203,.027,0xe0cb65)
    for(let j of [0,1,2])q(t+x,1.563-.043*j,14.512,.122,.018,.009,0x434138)
    q(t+x*.237,1.108,14.472,.031,.667,.033,0xc7c8cd)
    for(let j=0;j<3;j++)B(t+x-4.111,11.533-14.548,1.897+j*.137,.872,.016,.018,0x788aa8,overheadSteel,25*rad)
   }
  }
  q(10.716,1.391,13.714,.079,2.362,1.448,0x544d47)
  q(10.665,1.381,13.714,.043,2.268,1.361,0x928376)
  q(10.634,1.861,13.714,.032,.758,1.08,0xd3dfea)
  q(10.574,1.143,13.301,.064,.037,.246,0xd3ccc0)
  at(4.083-4.111,11.533-14.169,0,catBedsJW,.232)
 }))
}
function catBedsJW(){
 B(0,0,.001,1.576,.832,.019,0x27252b)
 function bed(x,z,coat,quilt,frill){
  at(x,z,0,()=>{
   disc(0,0,.019,.31,.08,coat,0,12)
   disc(0,0,.096,.258,.022,quilt,0,10)
   for(let i=0;i<24;i++){
    const a=i*PI/12,b=.17+.038*ran(),w=.078+ran()*.01
    const p=(r,y,d,h,c)=>B(r*sin(a),r*cos(a),y,w,d,h,c,0,0,a)
    p(.284,.078,.088,b-.074,tint(coat,.94+.099*ran()))
    p(.254,.112,.054,b-.096,tint(quilt,.885+.192*ran()))
    p(.28,b,.069,.022,quilt)
    if(frill)p(.318,b-.023,.057,.048,tint(quilt,.79+.208*ran()))
    else p(.309,b+.01,.018,.022,coat)
   }
  })
 }
 bed(-.342,-.054,0x503141,0x754c5c,true)
 bed(.333,.016,0x965639,0xdfc39a,false)
 for(let k=0;k<14;k++){
  const z=(k-6.5)*.023,w=.39*sqrt(1-(z/.167)**2)
  B(-.394,z-.034,.106,w,.024,.061,0x47312e)
  for(let i=-3;i<=3;i++){
   let x=-.394+i*w/7,h=.273-i*i*.0075-2.75*z*z
   let col=i>1&&z<.057?0xf5eedb:i===-3||z<-.093?0x2f2627:sin(i*2.5+k*1.07)+.44*cos(k*.6+i)>.44?0xad5930:0x52362d
   B(x,z-.034,.154,w/7+.002,.025,h-.14,col)
  }
 }
 // The tortoiseshell curls into the plum cushion with its back to the passage.
 at(-.193,-.106,-.418,()=>{
  B(0,.019,.147,.136,.131,.117,0xf6e8cf)
  B(.006,-.009,.22,.146,.113,.071,0xffefda)
  B(-.024,-.014,.268,.079,.118,.033,0xb36539)
  B(.028,.013,.249,.082,.102,.059,0x302527)
  B(.009,.075,.193,.051,.021,.068,0x372727)
  for(let s of duo)for(let j=0;j<4;j++)B(s*(.047+j*.004),.011,.287+j*.013,.045-.009*j,.047-.009*j,.016,s<0?0xde9152:0x3b3131)
 })
 B(-.677,.459,.003,.227,.412,.071,0x9b9281)
 B(-.677,.459,.074,.235,.411,.021,0x563c2c)
 for(let z of [.37,.546])littleBowl(-.677,z,.096,.088,0xf1e9cf,z>.45?5:2)
 B(-.369,.284,.021,.036,.029,.014,0xb77c4c,0,0,-.19)
}

