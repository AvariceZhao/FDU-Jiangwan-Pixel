
function life(t){
 if(typeof jwMarineTime==='function')jwMarineTime(reduce?0:t)
 if(typeof jwWaterlife==='function')jwWaterlife(reduce?0:t)
}
// Street furniture uses the same local bearings as the building surveys. A pad's
// edge markings, wheel heights and hedge are positioned relative to one origin.
function jwStreet(){
 const hold=seed;seed=92181
 const blue=0x2b709c,paint=0xe8e5d5,kerb=0xc0bcae
 function bank(x,z,a,n,scooter=false,h=.062,cloth=-1,detail=true){
  parkJW(x,z,h,-a*rad,n,scooter,cloth,detail)
 }
 function pad(x,z,w,d,h=.062,c=0x838988){
  B(x,z,.012,w,d,h-.012,c)
  reserve(...dot(x,z),w,d,A)
  for(let s of duo){
   B(x,z+s*(d*.5-.114),h,w-.181,.048,.009,paint)
   B(x+s*(w*.5-.105),z,h,.045,d-.18,.009,paint)
  }
 }
 function drain(x,z){
  B(x,z,.051,.691,.343,.026,0x454d54)
  for(let j=-5;j<=5;j++)B(x+j*.059,z,.077,.024,.311,.009,0x838483)
 }
 at(886.992,351.611,49*rad,()=>{
  let x=16.46,z=28.536,w=10.388,d=2.257,p=w/12
  // The green planter is behind the row, with a lowered approach on the street side.
  // A single paved shoulder links the marked bay to the asphalt and
  // extends behind its end markings as far as the planter.
  B(16.5,28.601,0,13.294,3.102,.052,0x858889,12,-26.5)
  pad(x,z,w+.225,d+.287,.062,0x9c9e99)
  B(16.5,30.682,0,13.26,1.216,.339,0xb9b1a6,12)
  B(16.5,30.053,.048,13.26,.076,.048,0x878177)
  for(let k=-7;k<=7;k++)B(16.5+.836*k,30.009,.337,.012,.024,.078,0x8c877b)
  B(16.5,30.672,.339,13.398,1.342,.075,0xd7cebc)
  B(16.474,30.655,.412,13.206,1.13,.049,0x6d6146)
  reserve(...dot(16.56,30.366),14.84,7.83,A)
  for(let j=0;j<32;j++){
   const u=10.119+j*.412,h=vary(.379,.582)
   B(u,30.642,.46,.514,.978,h,pick([0x538040,0x496e39,0x698d44,0x5e7935]),2)
   B(u,30.46,.378+h,.375,.528,vary(.106,.281),pick([0x6f9a41,0x6f974f,0x426c3c]),2)
   if(j%3!==2)B(u+.054*sin(9*j),30.197,.423+h*.51,.271,.275,h*.554,j%2?0x5f8344:0x72904a,2,0,.24*sin(7*j))
  }
  for(let i=0;i<12;i++){
   const u=x+(i-5.5)*p
   if(i)B(u-p/2,z-.947,.064,.043,.355,.01,paint,0,0,.105)
   bank(u+.021*sin(i*71),z+.072*sin(17*i),86+5*sin(34*i),i%2?3:0)
  }
  drain(15.73,26.933)
  // One uninterrupted asphalt strip across all four bays and the entrance.
  B(3.486,22.727,.006,46.772,8.748,.049,0x7d8181,12,-26.5)
  B(3.486,18.394,.055,46.772,.077,.006,paint)
  // The pair of street trees stands between the granite steps and the bikes.
  // Keep the braces inside the stone wells and out of the wheel tracks.
  const treesSeed=seed
  for(let [u,v,h,i] of [[-15.223,17.738,9.85,1],[7.387,17.692,10.12,2]]){
   B(u,v,.047,1.494,1.346,.096,0xb4ac9c,12)
   B(u,v,.143,1.378,1.217,.032,0x61553e)
   reserve(...dot(u,v),1.515,1.355,A)
   tree(u,v,h,.276,{planted:true,trunk:.418,crown:.753})
   B(u,v,.175,.414,.411,1.058,0xe4dfcd)
   B(u,v,1.233,.423,.422,.036,0xcac2a4)
   B(u,v,2.272,.466,.457,.107,0x383132)
   for(let j=0;j<3;j++){
    let a=j*TAU/3+i*.52,x=cos(a),z=sin(a)
    overheadBar(u+.645*x,v+.574*z,.156,u+.196*x,v+.196*z,2.32,.084,0x8c7757)
    overheadBar(u,v,2.645+j*.371,u+x*1.744,v+z*1.725,4.231+j*.246,.164,0x6e4832)
   }
  }
  seed=treesSeed
  for(let [x,z,h] of [[-12.713,29.259,9.96],[-6.968,34.361,9.93],[8.013,30.84,10.15],[15.997,32.433,8.544],[24.585,32.516,9.68],[7.865,36.705,10.45]]){
   tree(x,z,h,.307,{planted:true,crown:.847,trunk:.516})
   B(x,z,.062,.426,.428,1.059,0xe7e4d3)
   for(let dir of [-1,1])overheadBar(x+dir*.902,z-.074,.039,x,z,1.78,.093,0x745039)
  }
  for(let [u,v] of [[-3.472,29.59],[3.472,29.438],[3.469,33.551],[-3.452,37.401],[-12.144,21.371],[25.884,20.793]]){
   B(u,v,.054,.409,.409,.077,0x394448)
   for(let i=0;i<7;i++)B(u,v,.126+i*.092,.255-i*.025,.255-i*.025,.096,i%2?0xf3f0dc:blue)
  }
  for(let [l,r] of [[-18.124,-11.872],[-7.541,-4.016],[4.188,8.131],[11.993,16.707]]){
   pad((l+r)/2,19.53,r-l+.942,2.385,.062,0x7d8181)
   for(let i=0;i<=(r-l)/.761;i++){
    let key=33*i+l,code=floor(abs(key)),v=19.53+.197*sin(key)
    if(l===4.188&&i<4)code=[0,3,1,8][i]
    if(l===-7.541&&i>=3)code=i===3?98:0
    if(abs(l+i*.791-7.387)<1||abs(l+i*.791+15.223)<1)v=max(v,19.42)
    bank(l+i*.791,v,-85+9*sin(key*1.707),code,i%4===0||i%4===3)
   }
  }
  for(let [u,v,n,step,a] of [[28.017,7.743,11,.914,175],[28.004,-11.744,2,-.946,176],[35.321,-9.689,15,-.988,6],[36.407,1.156,11,.751,-5]]){
   pad(u,v+(n-1)*step*.5,2.309,n*abs(step)+.164)
   for(let j=0;j<n;j++)bank(u+.068*sin(j*3),v+j*step,a+9*cos(j*8.06),j+12,j%4!==2,.062,-1,false)
  }
 })
 // East apron of classroom A. The path to the steps remains open between the two rows.
 at(794,667,-21.099*rad,()=>at(24.199,-3.956,H,()=>{
  B(0,39.722,.027,8.544,26.737,.036,0xb09888,12,-.91)
  for(let s of duo){
   pad(3.171*s,33.103,2.592,3.492,.066,0xb29a8b)
   pad(3.069*s,46.399,2.428,14.777,.066,0xb29a8b)
   for(let i=0;i<4;i++)bank(s*(3.195+.074*i),32.179+.716*i,(s<0?-169:11)+9*cos(i*3.51),i*3+7,i!==2,.066,i===0?3:-1)
  }
  for(let [i,n] of [2,3,92,1,4,3,5,2,98,5,96,7,3,2,98,95,4].entries())
   bank(-3.226+.152*cos(i*7.8),39.982+.761*i+.025*sin(i*2),i===2?-173:-153+11.6*sin(i*5.16),n,![1,4,6,9].includes(i),.067,i===11?1:i===16?2:-1)
  for(let [i,n] of [92,4,5,91,2,98,6,3,1,5,95,1,92,5,3,8].entries())
   bank(2.945+.194*sin(i*2.72-.489),39.822+.704*i+.016*cos(i*5.1)-(i===5?.047:0),[4,8,11].includes(i)?177:5.2+4.26*sin(i*2.92),n,![2,6,9,10,13].includes(i),.067,i===1?4:i===7?6:-1)
  bank(2.639,51.126,-12.79,2,false,.067)
  bank(3.043,51.932,1.91,0,false,.067)
  bank(2.477,53.209,-7.87,121,true,.067)
 }))
 at(1244.96,478.989,85.54*rad,()=>{
  pad(0,0,2.724,24.386,.076)
  for(let i=0;i<15;i++)B(0,i*1.557-10.89,.076,2.135,.031,.01,kerb,0,0,.245)
  for(let j=1;j<32;j++)if(j!==15&&j!==14)bank(.063*cos(j*1.749),-11.048+j*.715,6+9*sin(j*1.31),j*3,false,.076,-1,false)
 })
 at(1228.378,376.52,-12.091*rad,()=>{
  pad(6.854,.161,15.664,2.306)
  for(let i=0;i<18;i++)if(i!==8&&i!==9)bank(i*.823+(i>9&&i<=11?-.526:0),.126*cos(i*31),77+sin(i*2.592)*12,i+8,i%4===0,.062,-1,false)
 })
 at(1172.113,460.763,2.412*rad,()=>{
  pad(3.413,0,8.141,2.428,.064)
  for(let i=0;i<9;i++)if(i!==3)bank(i*.838,.062*sin(i*5),78+7*sin(i),i+4,i===7,.064)
 })
 for(let [x,z,a,arr] of [
  [1226.638,477.364,-85.54,[[-.174,-2.38,-16,1,true],[.211,-1.29,18,0,true],[.017,4.952,16,3,true],[.02,6.466,-19,2,true]]],
  [1138.121,388.989,-9.911,[[0,0,-7,0]]],
  [1210.9165,351.2809,1.018,[[0,0,-14,0],[-.354,-.921,7,4],[.005,-1.891,6,5]]],
  [1200.145,462.351,-66.822,[[.027,0,-1,3,true,.061,14]]],
  [1206.961,458.556,174.151,[[.024,1.234,14,5],[-.125,2.25,-7,2]]],
  [1221.413,482.487,104.63,[[0,0,9,2,true,.057,1]]]
 ])at(x,z,-a*rad,()=>arr.forEach(r=>bank(...r)))
 if(typeof jwPeonies==='function')jwPeonies()
 seed=hold
}


// Six groups of peonies form an arc in the alumni grove. Leaves stay after the spring flowers fall.
function jwPeonies(){
 const saved=seed
 seed=6175511
 const clusters=[[974.92,737.15,1.12,1.49],[975.8,740,1.3,1.66],[977.25,742.65,1.33,1.62],[979.71,745.15,1.68,1.4],[982.03,747.46,1.55,1.3],[984.2,749.63,1.36,1.39]]
 // Winter shoots use the same root positions as the living bush. Branch
 // heights and buds come from the planting angle, never the bloom seed.
 function resting(x,z,h,a){
  const k=.5+.5*sin(9.2*a+z),r=.06+.07*k,t=h*(.46+.28*k)
  const b=a+1.31,u=x+r*cos(b),v=z+r*sin(b),y=t*.55
  const stem=k>.45?0x765037:0x634433,tip=k>.71?0xb45b43:0x944831
  overheadBar(x,z,.024,u,v,y,.026,stem)
  function fork(angle,reach,height,bud){
   let xx=u+reach*cos(angle),zz=v+reach*sin(angle)
   overheadBar(u,v,y,xx,zz,height,.016,stem)
   if(bud)B(xx,zz,height-.006,.026,.032,.04,tip,6,0,angle)
  }
  fork(a-.33,r*1.18,t,k>.18)
  if(k>.11)fork(a+2.55,r*.924,t*(.94+.14*sin(7*a)),k>.66)
  if(k>.62)fork(a+4.16,r*1.29,t*.76,false)
 }
 // Outer silk, folds, heart. A single cultivar per shoot keeps the centres
 // of white flowers warm and the darker ones a deeper carmine.
 const silk=[
  [0xf6cbdf,0xdd99bf,0xc479a0],[0xe13969,0xca2051,0x991842],
  [0xfff4e0,0xe5dfc5,0xd2be9e],[0xbb2354,0x991747,0x770f36],
  [0xf793b0,0xdb6b8f,0xb94473],[0xfce9e2,0xe1cfc9,0xc3afb0],
  [0xd7336c,0xc42159,0x8b1245]
 ]
 const leaves=[0x598b35,0x457531,0x639739,0x48782c,0x709c3e]
 function bloom(x,z,h,a,r,palette,detail){
  const bend=vary(.04,.21),yaw=a+vary(-.771,.771)
  // A negative pitch with the radial axis reversed raises each outer tip.
  // A slight tilt shared by all the whorls makes whole flowers nod.
  const rings=detail===2?[8,6,4]:detail?[7,5,3]:[6,4]
  for(let l=0;l<rings.length;l++){
   let n=rings[l]
   for(let j=0;j<n;j++){
    let b=a+TAU*j/n+l*1.671+vary(-.101,.101),shift=cos(b-yaw)*bend
    let k=(.615-.179*l)*r*vary(.86,1.083),pitch=.362+.343*l+shift+vary(-.127,.171)
    let len=r*(.953-.163*l)*vary(.86,1.106),w=r*(.627-.108*l)*vary(.904,1.198)*(8-l*2)/n
    let y=h+r*(.169+.144*l+vary(-.071,.062))+k*shift
    B(x+k*cos(b),z+k*sin(b),y,len,w,r*vary(.112,.177),tint(palette[l],vary(.944,1.068)),70,-pitch,PI-b)
   }
  }
  B(x,z,h+.318*r,.351*r,.317*r,.346*r,0xf8ab25,70,0,a)
  if(detail===2)B(x+.046*r,z-.067*r,h+.639*r,r*.244,r*.247,r*.105,0xffdb58,70,0,-a)
 }
 function shoot(x,z,h,a,detail){
  resting(x,z,h,a)
  B(x,z,.023,.018,.018,h-.003,0x47702e,38)
  // Alternate high and low sprays. The outer pair of blades spreads in
  // different directions from a shorter, shaded central leaflet.
  let count=detail===2?6:detail?5:4
  for(let j=0;j<count;j++){
   let b=a+2.39*j,t=j/(count-1),len=vary(.223,.344)*(1.074-t*.278)
   let shade=pick(leaves),y=h*(.225+t*.559),pitch=vary(.187,.46)
   for(let i=0;i<(detail&&j%2===0?3:2);i++){
    let dir=b+(i===1?.615:i===2?-.591:0),size=len*(i?.816:1),angle=pitch+(i?.106:0)
    let k=.45*size*cos(angle)
    B(x+cos(dir)*k,z+sin(dir)*k,y+.43*size*sin(angle),size,size*vary(.398,.6),.033,
      tint(shade,(.713+.29*t)*(i===1?.893:i===2?1.084:1)),38,-angle,PI-dir)
   }
  }
 }
 // One low bed follows the avenue. Join the two supporting points
 // of each oval along the curve, with a half-ellipse at either end.
 function earth(){
  const outline=[],last=clusters.length-1
  function point(i,side){
   const [x,z,w,d]=clusters[i]
   const [x0,z0]=clusters[max(i-1,0)],[x1,z1]=clusters[min(i+1,last)]
   const a=atan2(z1-z0,x1-x0)+side
   const b=w+.136,l=d+.131,dx=b*cos(a),dz=l*sin(a),r=hypot(dx,dz)
   outline.push([x+b*dx/r,z+l*dz/r])
  }
  for(let i=0;i<=last;i++)point(i,-PI/2)
  for(let i=1;i<9;i++)point(last,PI*(i/9-.5))
  for(let i=last;i>=0;i--)point(i,PI/2)
  for(let i=1;i<9;i++)point(0,PI*(i/9+.5))
  const rim=[],h=.031
  for(let i=0;i<outline.length;i++){
   const [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length]
   const d=hypot(x-u,z-v),n=Math.ceil(d/.452)
   for(let j=0;j<n;j++){
    const a=j/n,b=(.053*sin(7.83*i+5.3*j)-.112*sin(a*PI))/d
    rim.push([lerp(x,u,a)+b*(v-z),lerp(z,v,a)+b*(x-u)])
   }
  }
  face(rim.map(([u,v])=>[u,h,v]),[0,1,0],0x71563e,88)
  for(let i=0;i<rim.length;i++){
   const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length]
   const r=hypot(x-u,z-v),dx=(v-z)/r,dz=(x-u)/r
   face([[x,h,z],[u,h,v],[u,0,v],[x,0,z]],[dx,0,dz],0x594632,88)
   if(i%3===1)continue
   // A few two-tone fragments of turf soften the cut without closing
   // the bare gaps between the clumps or altering the walk path.
   const a=atan2(v-z,x-u),q=.048+.026*sin(1.82*i)
   const xx=lerp(x,u,.38),zz=lerp(z,v,.38)
   B(xx,zz,.005,r*.74,q+.064,.031,i%5?0x778a41:0x96a04e,77,1,a)
   B(xx+q*dx,zz+q*dz,.017,.051,q,.046,i%2?0x809742:0x94a956,77,1,a+.29)
  }
 }
 earth()
 const first=boxes.length
 for(let [bed,[x,z,w,d]] of clusters.entries()){
  reserve(x,z,w*2.06,d*2.08)
  let detail=bed===0?2:bed<3?1:0
  for(let j=0;j<26;j++){
   let a=j*2.39996,r=sqrt(j/26),u=x+cos(a)*w*r,v=z+sin(a)*d*r
   // Short stems around the apron, tall blooms in the bed's centre.
   let edge=clamp((hypot(u-973.3,v-737.2)-.69)*.843,0,1)
   let h=(vary(.438,.626)+.096*(1-r))*(.614+.386*edge),b=a+vary(-.63,.63)
   let palette=pick(silk),size=vary(.097,.139)*(.86+.14*edge)
   if(!bed&&(j===1||j===5||j===16))palette=silk[j===1?4:j===5?0:5]
   shoot(u,v,h,b,detail)
   bloom(u,v,h,b,size,palette,detail)
   if(j%4===1){
    // Smaller side flowers keep the gaps between the large double blooms.
    let l=b+1.016,xx=u+cos(l)*.179,zz=v+sin(l)*.179,hh=h*vary(.782,.966)
    B(xx,zz,.024,.015,.015,hh,0x4d7733,38)
    bloom(xx,zz,hh,l,.696*size,palette,0)
   }
  }
 }
 // Low shoots fill the gap between the first two clusters.
 for(let [u,v,h,c] of [[974.53,738.28,.419,4],[974.67,738.6,.538,2],[974.61,738.85,.41,6],
                         [974.88,739.13,.524,3],[974.84,739.66,.457,0],[974.77,738.13,.368,1]]){
  let a=sin(u*67+v)*PI
  shoot(u,v,h,a,1)
  bloom(u,v,h,a,.103,silk[c],1)
 }
 // Upload each group only once. Keep dormant wood, active foliage and
 // spring petals separate so the other seasons cost no vertex work.
 const flowers=[],leavesOnly=[],wood=[]
 for(let i=first;i<boxes.length;i+=11){
  const kind=boxes[i+7],group=kind===70?flowers:kind===38?leavesOnly:wood
  for(let j=0;j<11;j++)group.push(boxes[i+j])
 }
 boxes.length=first
 current.peonyForms=[flowers,leavesOnly,wood]
 // Three flowering trees frame the long sight line. Their branch tips turn
 // into leaves after spring. Both the trunk and its shadow stay off the path.
 for(let [x,z,h,t] of [[984.26,740.42,5.32,.832],[993.03,762.24,5.92,.931],[980.22,756.33,6.51,.106]]){
  if(!jwGrass(x,z,1.07)||!allows(x,z,.701,true))continue
  let r=h*.335
  busy.push([x,z,r]);treeCount++
  jwFallSite(x,z,r,t*.57+.217)
  soft(x,z,1.82*r,1.68*r,0,.29)
  B(x,z,0,.254,.233,h*.579,0x5c4535)
  for(let i=0;i<9;i++){
   let a=i*2.39996+t*2.59,k=r*(1.014-.094*i),y=h*(.526+.047*i)+vary(-.12,.13)
   let u=x+cos(a)*k,v=z+sin(a)*k
   overheadBar(x,z,h*(.292+.028*i),u,v,y,.104,0x654637)
   for(let s of duo){
    let b=a+s*.986,l=r*vary(.221,.418),xx=u+cos(b)*l,zz=v+sin(b)*l,yy=y+vary(.211,.721)
    overheadBar(u,v,y,xx,zz,yy,.061,0x765542)
    B(xx,zz,yy-.078,l*1.344,l*1.152,l*.658,tint(0xfff4ed,vary(.9,1.06)),59,t,-b)
    B(xx+l*.175,zz-l*.13,yy+l*.19,l*1.026,l*.861,l*.579,0xfffdf7,59,t,-b)
    for(let j=0;j<4;j++){
     let q=b+j*1.61,g=l*(.526+.103*sin(12*i+j)),w=l*(.47+.094*sin(9*q))
     let tone=t<.5?(j%2?0xffe9e3:0xfffbeb):(j%2?0xffaec0:0xffd6ce)
     B(xx+g*cos(q),zz+g*sin(q),yy+l*(.168+.231*sin(q*6)),w,w*.937,w*.704,tone,70,-.263,PI-q)
    }
   }
  }
 }
 seed=saved
}

