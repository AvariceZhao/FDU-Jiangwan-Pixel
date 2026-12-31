// 生活园区沿用原版的两套测绘坐标。花园按旧底图定位，街道从七号门向北量。
// 内容叠加在已有的门斗、底商和车棚上，保留原门扇和车位的通行边界。
function jwResidenceDetails(){
 const saved=seed
 const garden=(x,z)=>[((x+811)*180/272+24.25)/2.75,((z+2929)*180/272+28.25)/2.75]
 const avenue=(x,z)=>jwWorld(445.583,912.679,-60.634,x,z)
 const steel=0x45464a,coal=0x323437,warm=0xffe6a2
 function light(x,z,y,r){
  const [a,b]=dot(x,z)
  lamps.push([a,y,b,r])
 }
 function keep(x,z,w,d){reserve(...dot(x,z),w,d,A)}
 // 掌握树冠轮廓和分枝高度，留下人行道下方的视线。
 function canopy(x,z,h,r,i,lawn=false){
  const pit=h>9?1.67:1.33
  const v=[.168,.391,.27,.474,.522,.204,.345][i%7]
  tree(x,z,h,v,{planted:true,clearance:.69,trunk:.55,crown:r/(h*.351),soil:lawn?.53:0})
  // 人眼高度能看到冠下的分枝和零散小叶簇，主路中央保留天空。
  for(let k=0;k<7;k++){
   let a=TAU*k/7+i*1.42,b=r*(.521+.153*sin(i*4+k*17))
   let u=x+b*cos(a),w=z+b*sin(a),level=.37*h+.61-.499*cos(i*6+k*4)
   let size=r*(.406+.208*sin(k*5+i))
   overheadBar(x,z,h*.316+.387,u,w,level+.212,.083+h*.004,0x67442e)
   B(u,w,level-.102,size,size*.827,.319*size+.193,0xcad4ae,56,v)
   B(u+.45*cos(a),w+.45*sin(a),level-.214,size*.447,size*.513,.283,0xc5d7a4,56,v)
  }
  // Use the measured pavement cut where there is one. Elsewhere the rim
  // height follows the slope of the kerb, after the ground pass.
  if(lawn)return
  ;(current.residenceWells??=[]).push([...dot(x,z),-A,pit])
 }
 // 高腰油漆灯杆和弯起的短挑臂。灯在道路一侧，树在杆后。
 function lightPost(x,z,y,angle=0){
  at(x,z,angle,()=>{
   B(0,0,.026,.287,.287,.223,coal)
   B(0,0,.207,.203,.203,.946,coal)
   B(0,0,1.134,.126,.126,y-1.246,0x6c736b)
   for(let a of [1.065,1.14])B(0,0,a,.216,.214,.027,0xbbb9a4)
   overheadBar(0,0,y-.242,.212,0,y-.077,.104,0x6c736b)
   overheadBar(.212,0,y-.077,.58,0,y,.104,0x6c736b)
   B(.724,0,y-.069,.587,.272,.127,coal)
   B(.738,0,y-.116,.492,.239,.058,0xffefb3,4)
   light(.737,0,y-.116,4.1)
   keep(0,0,.748,.748)
  })
 }
 // The same centre serves the lamp mesh, the halo and the baked pool.
 function courtLamp(x,z){
  const fixture=[x,.496,z,1.653]
  lamps.push(fixture)
  keep(x,z,.471,.471)
  ;(current.jwLateGround??=[]).push(site=>{
   const y=site.level(x,z)
   fixture[1]=y+.496
   own('village',()=>at(x,z,0,()=>{
    B(0,0,-.051,.171,.171,.118,coal)
    B(0,0,.06,.134,.134,.333,0xd4d5ce,6)
    B(0,0,.369,.172,.172,.055,coal)
    B(0,0,.417,.126,.126,.158,warm,4)
    for(const u of duo)for(const v of duo)B(u*.072,v*.072,.418,.016,.016,.166,coal)
    B(0,0,.574,.203,.203,.032,steel,6)
    B(0,0,.602,.147,.147,.032,0x60605d,6)
    B(0,0,.632,.083,.083,.021,steel,6)
   },y))
  })
 }
 // Four loose benches and the four on the oval share blackened timber
 // planks and twin stone supports. Read both actual foot grades after
 // the garden paths, rather than extrapolating across the low kerb.
 function courtSeat(w){
  const [x,z]=dot(0,0),a=A
  cover(0,0,w+.078,.622)
  ;(current.jwLateGround??=[]).push(site=>own('village',()=>at(x,z,a,()=>{
   const foot=w*.358,grade=u=>site.level(...dot(u,0)),seat=Math.max(grade(foot),grade(-foot))+.436
   for(const t of duo){
    const u=foot*t,low=grade(u)-.052
    B(u,0,low,.236,.397,seat-.103-low,0x565253,12)
    B(u,0,seat-.111,.257,.455,.058,0x393336)
   }
   for(let j=0;j<4;j++){
    const v=.122*(j-1.5)
    B(0,v,seat-.058,w,.109,.058,[0x675048,0x745a4b,0x705547,0x6c4f40][j],6)
    if(j===0||j===3)for(const t of duo)B(t*foot,v,seat-.001,.024,.024,.006,0xa09889,6)
   }
  })))
 }
 // The slope, two rock groups and plum-coloured spreading maple flank
 // the west garden fork, outside the paving and the raised tree collars.
 function oldGardenBank(site){
  own('village',()=>at(364,841,-29.366*rad,()=>{
   const ground=(u,v)=>site.level(...dot(u,v))
   // Separate saplings occupy the lawn on either side of the path.
   const before=seed
   seed=76411
   tree(-24.962,11.643,5.192,.526,{planted:true,soil:.37,crown:1.137,trunk:.51})
   tree(-33.338,4.796,6.858,.198,{planted:true,soil:.45,crown:1.258,trunk:.65})
   seed=before
   const point=(x,z,y)=>[...dot(x,z),y]
   const outline=[[-18.16,10.75],[-17.672,10.327],[-16.412,9.989],[-15.143,9.736],[-14.646,9.339],[-14.12,8.77],[-13.37,8.321],[-12.414,9.222],[-11.217,10.656],[-11.143,11.634],[-12.24,12.268],[-13.55,12.531],[-14.207,11.735],[-15.442,11.709],[-16.784,12.203],[-17.754,11.737]]
   const cx=-14.523,cz=10.631
   const ring=(f,y)=>outline.map(([u,v],i)=>point(cx+(u-cx)*f,cz+(v-cz)*f,y*(1+.083*cos(i*1.319))))
   const hilltop=point(cx,cz,.516)
   const low=ring(1,-.018),mid=ring(.732,.173),cap=ring(.38,.418)
   for(let i=0;i<outline.length;i++){
    const j=(i+1)%outline.length
    site.quad(low[i],low[j],mid[j],mid[i],0x8fb45d,91,6)
    site.quad(mid[i],mid[j],cap[j],cap[i],0x89b059,91,6)
    site.tri(cap[i],cap[j],hilltop,0x8bb259,91,6)
   }
   function rock(x,z,w,d,h,a){
    const y=ground(x,z),top=point(x+w*.113,z+d*.106,y+h)
    const band=(s,t)=>Array.from({length:7},(_,i)=>{
     const k=i*TAU/7+a,r=s*(1.+.123*sin(i*2.823+a))
     return point(x+r*w*cos(k),z+r*d*sin(k),y+t*h+.093*h*cos(i*1.83+a))
    })
    const foot=band(.89,-.74),edge=band(1,.237),rim=band(.61,.767)
    for(let i=0;i<7;i++){
     const j=(i+1)%7
     site.quad(foot[i],foot[j],edge[j],edge[i],0x5b5a54,88,0,false)
     site.quad(edge[i],edge[j],rim[j],rim[i],0x807974,88,0,false)
     site.tri(rim[i],rim[j],top,0x99928b,88,0,false)
    }
   }
   rock(-14.23,10.723,.594,.34,.253,.2)
   rock(-14.757,10.416,.275,.212,.167,.51)
   rock(-22.947,3.164,.665,.513,.783,.69)
   rock(-22.235,3.03,.43,.32,.504,.43)
   rock(-22.836,3.683,.41,.277,.271,.56)
   function shrubs(x,z,r,h,n,colour){
    for(let i=0;i<n;i++){
     const u=x+cos(i*2.316)*r*(.48+.52*cos(i*.901)),v=z+sin(i*2.316)*r*.574
     const y=ground(u,v),size=h*(.79+.219*sin(i*3.8427))
     B(u,v,y-.092,size*.744,size*.811,size*.666,colour,2)
     B(u+.017,v,y+size*.501,size*.637,size*.582,size*.364,tint(colour,1.151),2)
    }
   }
   shrubs(-16.35,10.56,.851,.365,6,0x809947)
   shrubs(-12.586,10.802,.833,.472,7,0x698e42)
   shrubs(-22.931,2.174,1.059,.776,7,0x507434)
   shrubs(-24.843,1.102,1.824,1.441,7,0x426939)
   shrubs(-24.125,11.673,1.037,.707,8,0x6f8b44)
   shrubs(-26.323,12.274,1.022,.781,6,0x52783e)
   // Exposed branch forks survive winter. Only the fine tapering leaf
   // sprays use the existing deciduous material and its seasonal culling.
   const mx=-21.867,mz=4.401,wood=0x583b2f
   at(mx,mz,0,()=>{
    B(0,0,-.04,.122,.137,.274,wood,87)
    overheadBar(0,0,.167,.091,-.048,.989,.09,wood)
    overheadBar(.091,-.048,.989,-.084,.09,1.617,.069,wood)
    for(let i=0;i<8;i++){
     const a=i*TAU/8+.37,r=1.194+.249*cos(i*3.291),x=r*cos(a),z=r*sin(a),y=1.743+.18*sin(i*3.693)
     const p=[x*.491,z*.569,y-.275]
     overheadBar(.09,-.046,.967,...p,.045,wood)
     overheadBar(...p,x,z,y,.029,wood)
     overheadBar(...p,x*.635-.126*sin(a),z*.514+.187*cos(a),y+.164,.024,wood)
     B(x*.934,z*.935,y-.129,.838,.793,.287,i%2?0x99505b:0x9e4952,38,2.353)
     B(x*.636,z*.612,y+.042,.773,.713,.293,i%2?0xab5052:0x924354,38,2.46)
     B(x*1.076,z*1.061,y-.205,.505,.407,.219,0x833745,38,2.471)
     B(x*1.156+.175*sin(a),z*1.118-.236*cos(a),y-.241,.419,.394,.188,0x9e4051,38,2.466)
    }
    B(0,0,1.648,1.114,1.12,.537,0x903744,38,2.411)
    B(-.125,.106,2.124,.778,.674,.193,0xa4515a,38,2.492)
   },ground(mx,mz))
  }))
 }
 // 花园原先被旧版一块矩形铺地压住。重绘该处绿地，仍使用测绘的三条入口步道。
 function greenCourt(){
  const poly=[[4.82,-126.75],[24.49,-126.75],[29.6,-118.11],[27.21,-85.01],[4.91,-83.7]].map(([u,v])=>avenue(u,v))
  pen.save()
  jwClip(poly)
  fill(poly,'#a3bf6a')
  for(let i=0;i<92;i++){
   let u=4+ran()*25,v=-127+ran()*45
   rect(...avenue(u,v),1+ran()*4,1+ran()*3,i%3?'#90ba578f':'#c4d57670',60.634*rad)
  }
  jwRoadPaint(jwSurvey.paths.filter(r=>r[2].some(([x,z])=>x>320&&x<406&&z>812&&z<884)))
  pen.restore()
  const [cx,cz]=garden(634,518)
  // Early stem reservation, late ground sampling.
  at(364,841,-29.366*rad,()=>{
   keep(-21.867,4.401,.431,.431)
   jwFallSite(...dot(-21.867,4.401),1.651,.855)
  })
  ;(current.jwLateGround??=[]).push(oldGardenBank)
  at(cx,cz,14.844*rad,pergola)
  // The surveyed branches now meet in a single mitred walk at the oval.
  let i=0
  for(let [u,v,h,r] of [[519,440,9.91,4.349],[617,474,8.219,3.483],[596,494,7.115,3.139],[584,539,7.225,3.211],[606,548,9.418,4.271],[632,459,10.776,4.225],[682,537,8.217,3.558],[659,552,7.219,2.917],[659,598,11.427,4.634],[713,605,9.579,4.621],[693,556,9.28,4.196]]){
   canopy(...garden(u,v),h,r,++i,[617,596,584,606,659].includes(u))
  }
  // Bollards sit just off each path. The crossing light belongs on
  // the garden side of the avenue, away from the narrow centre strip.
  for(const [u,v] of [[493.52,448.88],[541.76,504.5],[553,492],[582.52,505.16],[596,524],
   [656.15,494.61],[683.95,508.49],[649,547],[620,571],[638.32,591.52],[542.54,529.1],
   [523,517],[575.26,525.21]])courtLamp(...garden(u,v))
  for(let [u,v,deg] of [[522,461,53],[586.22,521.922,157.366],[677.242,485.847,58.2],[646,583,109]]){
   at(...garden(u,v),-deg*rad,()=>{
    courtSeat(2.087)
   })
  }
 }
 function pergola(){
  keep(0,0,16.5,11.581)
  // The ellipse is dressed by jwCourtPavingBands.
  // 砖砌泵房的三面百叶、一侧检修门及四坡小屋顶。
  B(0,0,.068,3.983,3.141,2.543,0xe0b99b,11)
  B(0,0,.076,4.017,3.163,.906,0x935d4b,11)
  B(0,0,2.467,4.074,3.189,.21,0x625953)
  B(0,0,2.576,4.473,3.816,.194,0x6c6b66)
  for(let i=0;i<6;i++){
   let p=(i+.29)/6
   B(0,0,2.766+.1*i,4.473-2.534*p,3.816*(1-p),.106,i%2?0x656a6c:0x575960,5)
  }
  B(0,0,3.341,2.03,.166,.096,0x85847b)
  cover(0,0,4.21,3.31)
  for(let s of duo)for(let side of [0,1]){
   at(side?s*2.012:0,side?0:s*1.593,side?s*H:s>0?0:PI,()=>{
    if(s>0&&side){
     B(.233,0,.077,1.391,.122,2.326,0x59473b)
     B(.233,.073,.112,1.272,.073,2.187,0x806a55)
     B(-.28,.153,1.096,.036,.043,.27,0xc2b697)
    }else{
     let w=side?2.72:3.611
     B(0,0,1.76,w,.086,.73,0x28292b)
     for(let i=-4;i<=4;i++)B(0,.082,2.103+i*.078,w,.073,.042,0x565448)
     for(let i=-1;i<=1;i++)B(i*w*.487,.094,1.744,.064,.061,.765,steel)
    }
   })
  }
  const oil=0x303435,high=2.974
  const arc=(a,t)=>[(3.17+2.408*t)*cos(a),(2.389+1.589*t)*sin(a)]
  function leaves(x,z,y,w,t){
   B(x,z,y,w,.87*w,w*.476,tint(0x538238,.723+t),38,2+t)
   B(x+w*.265,z+w*.248,y+w*.223,.584*w,.727*w,w*.483,tint(0x78a545,.691+t),38,2+t)
  }
  for(let j=0;j<16;j++){
   let a=(j+.5)*PI/8,b=a+PI/8,gap=[0,3,4,7,8,15].includes(j)
   let [u,v]=arc(a,0),[x,z]=arc(a,1)
   // 三处不设外柱。横档沿内柱的切线收起，让游人能完整绕行。
   for(let [p,q] of gap?[[u,v]]:[[u,v],[x,z]]){
    B(p,q,.102,.154,.163,2.913,oil)
    B(p,q,.068,.225,.224,.188,0x78634f)
   }
   if(!(j%2)||!gap)overheadBar(x,z,high,u,v,high,.126,oil)
   for(let i=0;i<=5;i++){
    let y=high+.067*(i%2)
    overheadBar(...arc(a,i/5),y,...arc(b,i/5),y,i===0||i===5?.133:.057,oil)
   }
   if(!gap){
    const [e,f]=arc(b,0)
    for(let i=1;i<=5;i++)overheadBar(u,v,.344+i*.419,e,f,.344+i*.419,.06,oil)
   }
   let prev=[u,v,.101]
   for(let i=1;i<=11;i++){
    let h=.089+i*.267,tx=u+.158*sin(i*1.062),tz=v+.151*cos(i*1.062)
    overheadBar(...prev,tx,tz,h,.061-.002*i,0x6e4c32)
    if((i+j)%3===1)leaves(tx,tz,h-.113,.257+ran()*.198,.251+.24*ran())
    prev=[tx,tz,h]
   }
   for(let i=0;i<([2,3,4].includes(j)?2:12);i++){
    let [x,z]=arc(a+(b-a)*ran(),ran())
    leaves(x,z,high-.091+ran()*.143,.323+ran()*.456,.201+.322*ran())
   }
   // The grape arbour has a heavy outer curtain on the west bend, and
   // a thinner run of wire and sleeves over the pump-house louvres.
   if(!gap){
    const l=j===5||j===6?8:j===9||j===14?5:3
    let p=[x,z,high-.038]
    for(let i=0;i<l;i++){
     const q=[x+.161*sin(i*1.317+j),z+.147*cos(i*.87-j),high-.128-i*.142]
     overheadBar(...p,...q,.033,0x705138)
     leaves(q[0],q[1],q[2]-.116,.482-.026*i,.218+.113*cos(i+j))
     p=q
    }
    if(j===5||j===6){
     for(let i=1;i<6;i++){
      const [u,v]=arc(a+(i/6)*(b-a),1+.052*sin(i*4.196))
      leaves(u,v,high-.334+.138*cos(i*1.98),.664+.118*sin(i*2.271),.165+.121*cos(i+j))
     }
    }
   }
   if(j>0&&j<6){
    const [e,f]=arc(b,0),m=[(u+e)/2,(v+f)/2,high-.143]
    overheadBar(u,v,high,...m,.014,0xb2afa4)
    overheadBar(...m,e,f,high,.014,0xb2afa4)
    if(j===2||j===4){
     B(m[0],m[1],high-.261,.027,.025,.129,oil)
     B(m[0],m[1],high-.294,.068,.072,.049,0xa4ada4)
     B(m[0],m[1],high-.458,.052,.054,.167,0xedeeda,4)
    }
   }
   if([0,2,5,8,10,13,14].includes(j)){
    const x=4.133*cos(a),z=3.131*sin(a)
    overheadBar(x,z,3.086,x+.119,z,2.752,.026,0x898e42)
    for(let i=0;i<16;i++){
     let r=.103*(1-i/16)
     B(x+.119+cos(i*2.4)*r,z+sin(i*2.4)*r,2.725-i*.018,.077,.072,.079,[0x98aa46,0xb4c15e,0x8c9944,0x77913a][i%4],39)
    }
   }
  }
  for(let a of [.691,2.347,3.949,5.423])at(7.214*cos(a),5.043*sin(a),-a-H,()=>{
   courtSeat(2.286)
  })
 }

 // 七号门至宿舍区的双排行道树，保留16号楼正前方的通道。
 function mainLane(){
  const trace=[[0,-9.48],[.038,-37.889],[.195,-57.534],[.136,-80.106],[.08,-129.249],[.054,-159.696],[.511,-170.089]].map(([x,z])=>dot(x,z))
  track(trace,7.477,'#696d71',null,true)
  for(let s of duo)for(let [a,b] of [[-11.12,-57.41],[-68.447,-81.99],[-121.08,-145.749],[-150.47,-166.158]]){
   let x=.11+3.75*s
   B(x,(a+b)*.5,.001,.161,a-b,.111,0xb9ad99)
   for(let u=a-.6;u>b;u-=1.31)B(x,u,.103,.169,.039,.012,0x756959)
  }
  const south=[-13.52,-26.38,-35.09,-45.23,-54.29,-73.44,-84.51,-94.41,-102.44,-122.77,-129.06,-141.31,-152.43,-163.44]
  const north=[-10.08,-20.93,-32.623,-41.568,-49.89,-73.64,-85.73,-93.07,-104.71,-113.338,-126.77,-138.85,-171.482]
  for(let s of duo){
   for(let [i,z] of (s<0?south:north).entries()){
    let x=s*(z<-60?5.49+.88*ran():6.151+.289*ran())
    if(z<-111&&z>-141&&s===1)x+=.927
    if(z<-68&&z>-112&&s<0)x=-4.56
    if(z===-73.44)z=-71.29
    // Move the last tree off the flared garage entrance, onto the lawn.
    const lawn=z===-171.482
    if(lawn){x=13.025;z=-157.62}
    canopy(x,z,10.24+ran()*2.11,4.12+ran()*.95,i+3,lawn)
   }
   const poles=s<0?[-23.241,-42.881,-58.107,-70.976,-86.868,-103.053,-124.693,-147.262,-168.017]:[-19.832,-36.071,-51.272,-79.368,-98.618,-119.983,-137.602,-169.81]
   for(const v of poles){
    const mouth=v===-169.81
    lightPost(mouth?11.521:s*(v<-62?4.493:4.733),mouth?-168.27:v,4.239+.265*ran(),s<0?0:PI)
   }
  }
  for(let [x,z,h,r] of [[-12.686,-3.142,11.468,4.236],[17.057,-2.084,10.089,4.718],[22.819,-2.355,11.125,4.817],[32.853,-2.788,10.198,4.319],[-28.067,7.088,6.233,2.253],[-43.185,7.376,5.846,1.898],[-57.902,5.57,8.507,3.35]]){
   canopy(x,z,h,r,round(abs(x)))
  }
  for(let [u,v,w,d,h,a] of [[-17.104,8.484,14.672,1.755,.737],[-39.021,8.576,25.634,1.285,.707],[17.939,6.917,14.951,1.798,.716],[32.94,6.551,11.889,1.706,.776],[-11.645,-9.086,12.938,1.363,1.21,90],[16.718,-4.836,6.818,1.839,1.059],[-8.867,-29.779,13.154,1.86,.694,90],[-8.929,-49.766,12.445,1.781,.619,90],[8.307,-28.075,10.866,1.417,.871,90],[8.638,-42.76,13.527,1.875,.868,90],[7.894,-82.531,22.016,1.89,.732,90],[-4.524,-78.386,11.003,.858,.642,90]]){
   at(u,v,(a||0)*rad,()=>{
    B(0,0,0,w,d,.153,0x786547)
    B(0,0,.111,w-.054,d-.092,.696*h,0x43652c,2)
    lineOf(ceil(w/.987),w-.162,(x,p,i)=>{
     B(x,.036*sin(i*3),h*.59,p*1.064,d*.997,h*(.461+.214*ran()),i%3?0x62863d:0x709a4b,2)
    })
    keep(0,0,w,d)
   })
  }
  for(let [x,z] of [[-25.193,7.609],[-53.417,7.463],[26.005,6.555]]){
   lightPost(x,z,7.311,-H)
   overheadBar(x,z,6.293,x,z+1.431,7.163,.095,0x898881)
   overheadBar(x,z+1.431,7.163,x,z+2.655,7.304,.092,0x898881)
   B(x,z+2.779,7.239,.29,1.061,.148,steel)
   B(x,z+2.91,7.156,.237,.781,.084,warm,4)
   light(x,z+2.872,7.157,5.193)
  }
  // 光面沥青的指向箭头、端点留白和两道橡胶减速带。
  for(let z=-14;z>-170;z-=6.68){
   if(abs(z+63.53)<5.94||abs(z+115.31)<4.64)continue
   B(.081,z,.003,.142,2.824,.009,0xf3c65c,6,-48)
  }
  keep(0,-87,9.31,166.41)
 }
 function numberedHall(){
  light(0,.521,2.896,1.153)
  // 16号楼一层的深色护窗、迎新海报与门廊的暖灯。
  for(let i of [-3,-2,2,3]){
   const x=3.461*i
   B(x,-.869,.615,2.578,.052,2.095,0x53676d,51,-(abs(i)===2?.796:.38))
   B(x,-.822,.554,2.729,.195,.094,0x9c8067)
   for(let y of [.695,2.641])B(x,-.821,y,2.576,.068,.055,0x493c34)
  }
  for(let s of duo){
   const x=-1.479+s*.495,y=1.376+(s<0?.068:0)
   B(x,.327,y+.406,.651,.009,.207,0xfff5dc)
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    let u=x-.266+j*.317,t=y+.421+i*.088
    let col=(i+j)%2?0xc64739:0x458798
    B(u,.338,t,.068,.012,.074,col)
    B(u,.346,t+.028,.039,.008,.021,0xfdf5ed)
    B(u+.142,.339,t+.047,.177,.009,.016,0x564c44)
    B(u+.127,.339,t+.017,.143,.011,.014,0xb18c67)
   }
   for(let j of [0,1])B(x+(j-.5)*.518,.327,y+.871,.083,.016,.026,0xf2db9d)
  }
  // 后墙的告示框与玻璃上方的金属闭门器。
  B(.026,-3.257,1.272,1.118,.05,.892,0x94795a)
  B(.026,-3.227,1.326,1.009,.022,.784,0xe9dcc2)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*.227
   B(x,-3.207,1.467,.212,.018,.411,0xfff8db)
   B(x,-3.193,1.834,.188,.013,.038,j%2?0x9d4330:0x497680)
  }
  for(let x of [-2.182,-.871,.742]){
   B(x,.327,2.437,.298,.048,.072,steel)
   B(x+.154,.347,2.494,.237,.037,.024,0xa8aeaa)
  }
  for(let x of [-1.919,1.919]){
   B(x,1.25,3.656,.899,.281,.077,0x464343)
   B(x,1.25,3.637,.822,.226,.037,0xffeda6,4)
   light(x,1.25,3.64,2.765)
  }
  for(let s of duo){
   B(3.151*s,.391,.131,.134,.154,3.465,0xcab095)
   B(3.151*s,.392,.032,.258,.277,.466,0x7d6555)
   overheadBar(3.151*s,.391,3.527,3.151*s,.036,3.821,.117,0xb69e81)
  }
  for(let [z,y] of [[2.295,.381],[2.648,.229]]){
   for(let k=0;k<3;k++)B(0,z-.06-k*.043,y+.006,5.669,.021,.005,0x756860)
  }
 }
 function shopFronts(){
  const front=-3.984
  const run=[-42.695,-37.411,-32.214,-26.869,-21.049,-15.435]
  for(let k=0;k<5;k++){
   let x=(run[k]+run[k+1])*.5,w=run[k+1]-run[k],W=w-.824
   at(x,front,0,()=>{
    if(k===3||k===4){
     B(0,.546,3.105,w-.291,.011,.802,k===3?0xecdaba:0x18649d,71)
     B(0,-3.279,.822,W-.066,.016,1.897,k===3?0xb1a78e:0xbca675,71)
    }
    B(0,.414,2.992,W+.078,.086,.052,0xffdf9e,4)
    light(0,.49,2.925,3.273)
    B(0,-.038,2.53,W,.105,.072,steel)
    B(0,.009,.827,W,.096,.054,steel)
    for(let i=0;i<5;i++){
     let u=(i-2)*W*.2
     B(u,.016,2.372,W*.198,.037,.026,0x9b9d8a)
     if(i!==0)continue
     // 玻璃内侧的小告示。不可读的两块黑牌沿用原图的图案，不添加店名。
     B(u,.011,2.019,.367,.022,.092,k===4?0xffefd3:0x8d492d)
     for(let l=0;l<5;l++)B(u,.011,1.708+l*.052,l===4?.186:.292,.02,.02,k===4?0xffdb9d:0x73564b)
    }
    for(let s of duo){
     let u=s*(w*.5-.831)
     overheadBar(u-.377,.701,4.957,u-.513,.149,5.305,.045,0x766d62)
     B(u-.262,.774,4.788,.125,.023,.104,0x4d5753)
     B(u-.249,.795,4.851,.088,.015,.028,0xfbb444)
     B(u+.116,.788,4.706,.376,.031,.388,0x575b61)
     for(let j=0;j<5;j++)B(u+.116,.809,4.741+j*.07,.37,.026,.022,0x9c9c98)
     for(let y of [1.091,2.47])B(s*(W*.5-.047),.038,y,.062,.137,.078,0x948980)
    }
    if(k===3){
     // 剪刀与蓝黄纸页的招牌图案。
     for(let s of duo){
      B(-2.321,.61,3.531,.51,.048,.05,0x5f4933,-1,s*1.056)
      B(-2.321+s*.148,.622,3.241,.103,.041,.111,0x5f4933)
      B(-2.321+s*.148,.648,3.269,.055,.015,.056,0xf6e8d2)
      B(.304,.621,3.444+s*.089,.329,.043,.129,s>0?0x3582ac:0xe49c29,-1,-.476)
      B(s*2.238,.214,1.724,.158,.117,1.166,0xf5f3de,71)
     }
     // 图文柜台后，错层的彩纸和一台复印机。
     B(1.527,-2.489,.421,.711,.693,1.062,0xa7aba9)
     for(let i=0;i<4;i++)B(1.527,-2.12,.458+i*.206,.615,.071,.164,0xe1dbcb)
     B(1.527,-2.459,1.492,.784,.692,.107,ink)
     B(1.549,-2.482,1.596,.676,.587,.097,0xf3eee0)
     for(let i=0;i<5;i++)B(1.232+.019*sin(i),-1.778,1.41+i*.047,.497,.412,.046,[0x64abb9,0xf2cb7b,0xf0e7cf][i%3])
    }else if(k===1||k===2){
     for(let y of [1.159,1.786]){
      B(.009,-2.579,y,3.378,.391,.064,0x91613e)
      for(let j=0;j<7;j++){
       let u=(j-3)*.438
       B(u,-2.558,y+.062,.239,.251,.272+.122*((j+1)%2),[0xb56a46,0xebc291,0x809383][(j+k)%3])
       B(u,-2.422,y+.141,.189,.015,.071,0xede2c4)
      }
     }
    }else{
     // 两端店铺的货架，前排冷柜的小价签有各自的颜色。
     B(1.311,-1.688,1.394,.728,.453,.317,0x586056)
     for(let j=0;j<5;j++){
      B(.986+j*.159,-1.666,1.701,.124,.183,.214,[0xf79638,0x70b293,0xfce396,0xd14e36,0xf4e7ca][j])
      B(.981+j*.159,-1.563,1.754,.081,.016,.067,0xfff8d4)
     }
    }
   })
  }
  // 沿街两种铺地、一道排水边沟。车位和人行通道分列。
  B(-31.54,-.558,.004,33.784,3.756,.041,0xd0b49d,12,-1.133)
  B(-31.54,4.03325,.004,33.784,5.0665,.039,0xbfaf98,12,-1.11)
  // The grate sits in the joint. Do not run the pink paving beneath the bays.
  B(-31.54,1.41,-.002,33.784,.18,.037,0x514944,6)
  for(let s of [-1,1])B(-31.54,1.41+s*.076,.029,33.784,.028,.018,0x928c81,6)
  const pitch=33.784/34
  for(let i=0;i<34;i++){
   const x=-48.432+pitch*i
   for(let t=0;t<8;t++)B(x+pitch*(t+.5)/8,1.41,.032,pitch/8-(t?.039:.061),.124,.014,i%3?0x8a847a:0x938a7f,6)
  }
  for(let [x,z,n] of [[-20.736,3.628,10.46],[-34.719,3.621,9.42],[-42.701,3.656,4.523]])for(let s of duo){
   B(x,z+1.141*s,.047,n,.068,.012,0xfff0d1)
  }
  for(let [x,z,n] of [[-44.031,3.793,4],[-38.106,3.591,7],[-31.439,3.5,2],[-24.981,3.643,7],[-17.652,3.621,3]]){
   for(let j=0;j<n;j++){
    const v=3.657+.087*sin(x*3+j*24)+.126*(z-3.66)
    parkJW(x+j*.865,v,.044,(95-10*cos(j*1.691+x))*rad,j+2,j%3!==0,-1,false)
   }
  }
  keep(-31.54,1.422,37.286,10.759)
 }
 // 晾晒草坪。按原先四排杆位保留空绳，棉被用错落的布片表现下垂和折痕。
 function linenCourt(){
  function poles(x,z,n,items){
   for(let i=0;i<=n;i++){
    const v=z-i*3.562
    B(x,v,.017,.119,.119,2.228,0xb4b3ae)
    B(x,v,.035,.147,.147,1.129,0x969992)
    B(x,v,1.131,.156,.157,.071,0xb36550)
    B(x,v,2.194,.146,.143,.119,0xd4cdc1)
    if(i===n)break
    for(let k=0;k<4;k++){
     const y=t=>2.082+.079*(t/2-1)**2
     overheadBar(x,v-k*.8905,y(k),x,v-(k+1)*.8905,y(k+1),.016,0x92775c)
    }
    if(!items[i])continue
    const [w,h,c,speck]=items[i]
    for(let k=0;k<9;k++){
     const a=(k-4)/9,u=x-.061+.052*sin(k*2.42),b=v-1.781+a*w,top=2.113+.123*a*a
     const y=top-h+.053*cos(k*3.651),d=w/9+.014
     B(u,b,y,.105,d,top-y,tint(c,.892+.084*sin(3.77*k)))
     B(u+.01,b,y-.007,.125,d,.041,0xc2b39c)
     if(speck){
      B(u,b,y+.038,.124,d,.511,0xdbc7a7)
      for(let j=0;j<2;j++)B(u+.065,b,y+.132+.201*j+.043*(k%2),.023,.062,.066,0x745a46)
     }
    }
    for(let s of duo)B(x,v-1.781+s*w*.364,2.057,.081,.049,.133,0x9e7947)
   }
   keep(x,z-n*1.781,.68,n*3.562+.51)
  }
  poles(-7.552,-119.885,3,[[1.321,1.27,0xededeb],null,[1.657,1.424,0xe2b039,true]])
  poles(-9.887,-120.529,2,[null,[.632,1.252,0xcfcfbc]])
  poles(-8.462,-148.019,4,[[.874,1.026,0xedeee8],null,[1.537,1.258,0xacb2b3]])
  poles(-6.837,-149.49,4,[null,[1.224,1.394,0xe5e4d8]])
  // Leave space for the floor and retaining walls before planting the lawn.
  keep(7.501,-158.325,7.247,23.67)
  ;(current.jwLateGround??=[]).push(site=>own('village',()=>at(445.583,912.679,60.634*rad,()=>{
   avenuePaint(site)
   const edge=[[9.851,-170.748,.06],[10.692,-170.185,.52],[10.898,-169.817,.75],
    [10.911,-168.689,.89],[10.709,-168.307,.7],[10.556,-168.12,.068]]
   // Share the road survey's exact centimetre points along the bend.
   const flare=[[303.58,828.42],[301.46,827.1],[299.71,825.7],[298.16,823.96],[297.07,822.53],[297.2011,822.3511],
    ...[[5.68854,-171.91043],[7.564,-171.701],[8.111,-171.56],...edge,[4.326,-168.12],[4.106,-167.53],[4.067,-166.71]].map(([u,v])=>dot(u,v))]
   site.fill(flare,.003,0x8a8b8a,91,1)
   jwPavedYard(site,...jwVillageAxis).edge(edge,-1,false,.29)
   at(7.441,-168.12,0,()=>parking(site))
  })))
 }
 function parking(site){
  const y=jwVillageGrade,white=0xd9dbd2,cap=0x694735,paint=0xdfb453
  const grade=(x,t)=>[...dot(x,t),y(t),x,t]
  // Traction strips occupy sections of the slab rather than hovering
  // above it. The two narrow side channels share every change in pitch.
  function span(l,r,a,b,col){
   site.quad(grade(l,a),grade(r,a),grade(r,b),grade(l,b),col,91,1,false)
  }
  let t=0
  function course(end,col){
   span(-2.713,2.713,t,end,col)
   for(const s of duo){
    span(s*2.713,s*2.905,t,end,0x6a6965)
    span(s*2.905,s*3.115,t,end,0xa6a498)
   }
   t=end
  }
  const top=0xa19d90
  course(.527,top)
  course(.609,0x58564d)
  course(.765,0x414446)
  course(.831,0x696865)
  course(1.16,top)
  for(let i=0;i<3;i++){
   course(1.38+i*.57,top)
   course(1.57+i*.57,i===1?coal:paint)
  }
  course(3.30,top)
  for(let j=0;j<35;j++){
   const t0=3.519+j*.396
   course(t0,tint(0xa39d8e,.996-.0087*j))
   course(t0+.063,tint(0x77766c,.966-.008*j))
  }
  course(17.35,0x797567)
  course(19.58,0x6f6b60)
  course(19.798,0x343637)
  course(20.58,0x67625b)
  for(let i=-19;i<=19;i++)B(.137*i,.688,.002,.033,.16,.009,0x81817e,6)
  const offset=3.115,L=20.54
  for(const s of duo){
   const x=s*offset
   // Each white panel continues below grade. Weather caps follow the
   // parapet in shallow steps, with a continuous brass handrail above it.
   const height=t=>.592+.872*t/L
   for(let i=0;i<20;i++){
    const p=L*(i+.5)/20,h=height(p),side=i===0||i===19
    B(x,p,-2.642,.369,L/20,h+2.642,side?0x7e4a3d:tint(white,.981+.021*cos(i)),12)
    B(x,p,h,.406,L/20,.083,cap,6)
    B(x,p,h+.083,.421,L/20-.007,.041,0x986e57,6)
    if(i%2===0){
     B(x,p,h+.115,.103,.096,.059,0x785f44,6)
     B(x,p,h+.153,.044,.045,.363,0x887456,6)
    }
   }
   B(x,L-.123,height(L)-.025,.048,.048,.553,0x887456,6)
   overheadBar(x,.381,height(.381)+.506,x,L-.104,height(L-.104)+.506,.053,0x796143)
   const breaks=[0,1.16,3.3,17.35,19.58,20.39]
   for(let j=1;j<breaks.length;j++){
    const t=breaks[j-1],v=breaks[j]
    overheadBar(s*2.884,t,y(t)+.029,s*2.884,v,y(v)+.029,.084,0x737068)
   }
   for(const z of [-.471,1.072]){
    const u=s*2.528
    B(u,z,.002,.175,.175,.048,0x626461,6)
    B(u,z,.05,.095,.095,.878,0xaa9468,6)
    B(u,z,.714,.102,.102,.021,0xf9e2a0,6)
    B(u,z,.902,.103,.103,.031,0xd5c4a3,6)
   }
  }
  // End the public portion of the drive at a recessed shutter. From
  // the avenue the white return conceals the opening below street level.
  const bed=y(20.44)
  B(0,20.58,.022,6.564,.356,1.475,0xd9d9d1,12)
  B(0,20.58,1.494,6.638,.407,.097,cap,6)
  B(0,20.548,bed-.174,6.214,.241,.251-bed,0x303335,6)
  for(const side of duo){
   const x=side*2.758
   B(x,20.252,bed-.145,.361,.496,.298-bed,0x9e9a8a,12)
   for(let j=0;j<6;j++){
    B(x,19.989,bed+.074+j*.268,.341,.04,.27,j%2?0x4a4540:paint,6)
   }
  }
  for(let i=0;i<17;i++)B(0,20.396,bed+i*.129,5.127,.078,.119,tint(0x585b5c,.831+.137*cos(i*.26)),6)
  B(0,20.202,-.149,5.825,.476,.267,0x6a6561,6)
  B(0,19.962,-.145,1.163,.034,.056,0xffedc8,4)
 }
 // The slab here is 3 mm above datum, including the separate cycle lane.
 // Keep the paint below the top of a shoe, and bolt each cushion to it.
 function avenuePaint(site){
  const dark=0x35383a,white=0xfbf2e1
  function arrow(x,z,s,scale=1){
   const p=[[0,-1.21],[.488,-.391],[.101,-.575],[.101,1.139],
    [-.101,1.139],[-.101,-.575],[-.488,-.391]]
   site.fill(p.map(([u,v])=>dot(x+s*scale*u,z+s*scale*v)),.012,white,91,1,false)
  }
  for(const z of [-12.84,-31.342,-49.596,-80.451,-99.326,-135.162,-165.41])
   for(const s of duo)arrow(s*1.78,z,s)
  for(const v of [-75.914,-96.513])arrow(-7.851,v,1,.806)
  function cushion(x,z,w,n){
   const step=w/n,section=[[-.21,.003],[-.156,.032],[-.072,.055],[.072,.055],[.156,.032],[.21,.003]]
   // Roll both ends down across the last two modules, leaving the
   // channel beside the stone free for drainage.
   function taper(u){return min(1,max(0,(w*.5-abs(u))/(2*step)))}
   function point(u,j){
    const [v,h]=section[j]
    return [...dot(x+u,z+v),.003+(h-.003)*taper(u),u,v]
   }
   for(let i=0;i<n;i++){
    const l=i*step-w/2,r=l+step
    const col=i%2?0xe0ac32:dark
    for(let j=1;j<section.length;j++)site.quad(point(l,j-1),point(r,j-1),point(r,j),point(l,j),col,91,1)
    if(i>=2&&i<n-2&&i%2===0)for(const t of duo)B(x+(l+r)*.5+t*.079,z,.054,.033,.035,.005,0x7e7974,6)
   }
  }
  for(const z of [-24.07,-113.04])cushion(.071,z,7.07,23)
  cushion(-7.603,-86.985,4.272,13)
  // Recessed cast-iron lids. The annular lip and plate meet at a bevel.
  for(const z of [-28.72,-72.94,-98.941,-145.87]){
   function p(i,r,h){
    const angle=TAU*i/20
    return [...dot(.881+r*cos(angle),z+r*sin(angle)),h]
   }
   for(let i=0;i<20;i++){
    site.quad(p(i,.351,.003),p(i+1,.351,.003),p(i+1,.321,.014),p(i,.321,.014),0x6e6b60,91,1,false)
    site.tri(p(i,.321,.014),p(i+1,.321,.014),p(i,0,.014),0x494747,91,1,false)
   }
   for(let i=-3;i<=3;i++){
    const w=.481-.026*i*i
    B(.881,z+i*.064,.013,w,.021,.005,0x77736b,6)
   }
  }
 }
 seed=481472
 own('village',()=>{
  greenCourt()
  at(445.583,912.679,60.634*rad,()=>{
   mainLane()
   shopFronts()
   linenCourt()
  })
  at(359.674,884.765,-29.366*rad,()=>at(0,-5.2435,PI,numberedHall))
 })
 seed=saved
}

// The first bay between the dormitory avenue and the bicycle lane is
// only 1.52 m deep. A single apron links both garden entrances to it.
function jwVillagePassage(site){
 // Roll the cycle bay at No. 16 down to both street corners. The outer
 // granite course follows the splay and stays clear of the centre line.
 function bikeApron(lo,hi,front){
  jwPavedYard(site,445.583,912.679,-60.634).mouth(181,-11,-9,lo-.11,hi+.11)
  const pt=(x,z,y)=>[...jwWorld(445.583,912.679,-60.634,x,z),y,z-lo,x-front]
  // Match the outdoor walk's actual boundary stations and riser heights.
  const edge=[pt(-12.7,lo,.058),pt(-12.0034,-105.9164,.058),pt(-11.341,-105.922,.058),
   pt(-11.0185,-105.9199,.046),pt(-10.6683,-105.9907,.033),pt(-10.318,-106.0616,.021),
   pt(-10.061,-106.015,.0112),pt(-9.8708,-105.9805,.004)]
  let prior
  function band(row,stone=true){
   if(prior)for(let i=0;i<4;i++){
    const trim=stone&&i>1
    site.quad(prior[i],row[i],row[i+1],prior[i+1],trim?i===2?0xd0c6b3:0xa89e8d:0xb7aa92,91,trim?2:0)
   }
   prior=row
  }
  band(edge.slice(3))
  for(const z of [lo+.37,lo+.98,lo+1.57,lo+1.94,hi-1.94,hi-1.57,hi-.98,hi-.37,hi]){
   const d=Math.min(z-lo,hi-z),t=Math.min(1,d/1.94)
   const x=front-(z<lo+2?1.47:1.55)*(1-t*t*(3-2*t)),h=.017+.025*Math.min(1,d/1.14)
   const row=[pt(-12.7,z,.042),pt(-10.68,z,.042),pt(x-.34,z,h),pt(x-.19,z,.004+(h-.004)*.89),pt(x,z,.004)]
   if(z===lo+.37)for(let i=0;i<3;i++)site.tri(edge[i],edge[i+1],row[0],0xb7aa92,91,0)
   band(row)
  }
  // Carry the inner paving up to the adjoining tiled bay behind the kerb.
  for(const [x,z,y] of [[-9.901,-68.982,.045],[-9.73,-66.94,.045],[-9.687,-66.44,.004]])
   band([pt(-12.7,z,y),pt(-10.68,z,y),pt(x-.34,z,y),pt(x-.19,z,y),pt(x,z,.004)],false)
 }
 bikeApron(-105.916,-70.9725,-8.4)
 // Four corners at the actual asphalt edges. Stop short of the tree well.
 const front=[[344.350,859.900],[353.760,865.166]]
 const back=[[343.620,861.220],[352.997,866.544]]
 function tile(t,w,y){
  const p=front.map(([x,z],j)=>[x+(back[j][0]-x)*w,z+(back[j][1]-z)*w])
  return [p[0][0]+(p[1][0]-p[0][0])*t,p[0][1]+(p[1][1]-p[0][1])*t,
    y,t*10.44,w*1.74]
 }
 // The west end itself opens onto the cross street. Remove the 20 cm
 // stub ramp and blend both bases beneath the paving into the asphalt.
 jwPavedYard(site,445.583,912.679,-60.634).mouth(183,-5.3,-3.51,-114.32,-113.89)
 track([[344.24,860.71],[353.29,865.80]],2.13,'#999995')
 // Two 1:12 cross falls meet a shallow crown. At the west return, the
 // top of the whole section is flush with the end of the cross street.
 let last
 for(const [t,h] of [[0,.004],[.057,.043],[.964,.043],[1,.011]]){
  const row=[tile(t,0,.004),tile(t,.317,h),tile(t,.683,h),tile(t,1,.004)]
  if(last)for(let i=0;i<3;i++)site.quad(last[i],row[i],row[i+1],last[i+1],0xc5bdae,91,0)
  last=row
 }
 for(let i=0;i<3;i++){
  const a=last[i],b=last[i+1]
  site.quad(a,b,[b[0],b[1],-.003],[a[0],a[1],-.003],0x928879,89,4,false)
 }
 // A 161 mm granite strip runs along the avenue. Drop just the ends
 // that meet the two oblique paths, including the shared north approach.
 function curb(x,a,b,ramp){
  const stations=ramp?[[a,.009],[a+.56,.112],[b-.56,.112],[b,.009]]:
    [[a,.009],[a+.56,.112],[b,.112]]
  let last
  const tones=[0x9f9786,0xd6cfc1,0xb9ad99,0xcfc4b3,0x8e8571]
  for(const [z,h] of stations){
   const pt=(dx,y)=>[...jwWorld(445.583,912.679,-60.634,x+dx,z),y,(z+94.48)/1.31,dx]
   const row=[pt(-.0805,0),pt(-.0805,h*.89),pt(-.067,h),pt(.067,h),pt(.0805,h*.89),pt(.0805,0)]
   if(last)for(let j=0;j<5;j++)site.quad(last[j],row[j],row[j+1],last[j+1],tones[j],89,j<3?j+1:j===3?2:4,j>0&&j<4)
   last=row
  }
 }
 curb(-3.64,-109.348,-106.188,true)
 curb(-3.64,-104.601,-94.48,false)
 curb(3.86,-111.92,-108.758,true)
 curb(3.86,-104.484,-94.48,false)
}
