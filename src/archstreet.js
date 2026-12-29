// The two approaches of the teaching arcade share a surveyed centre line.
// The mirrors, boxwood beds and parked bicycles are supplied by jwWaymarks.
function jwArchStreet(){
 const chalk=0xeee9dc,blue=0x186594,slate=0x333941
 function channel(s,v){
  B(s*3.18,v,0,.304,.931,.027,0x292e32)
  for(let k of duo)B(s*3.18+k*.136,v,.025,.024,.938,.019,0x656768)
  for(let j=-6;j<=6;j++)B(s*3.18,v+j*.071,.023,.26,.027,.022,0x767777)
 }
 function end(south){
  for(let s of duo){
   const warm=0xbc9d89
   const length=south?9.456:5.22
   // Stop short of both sets of parked bikes. Line up the apron with the
   // first stair and leave the two approaches to each stair unobstructed.
   if(south&&s<0){
    // Join the Zhihua return along the whole north edge of its paving.
    B(-7.677,15.04,0,8.344,8.364,.043,warm,12,-1.384)
    B(-4.6675,19.768,0,2.325,1.092,.043,warm,12,-1.384)
   }else B(7.677*s,10.858+length*.5,0,8.344,length,.043,warm,12,-1.384)
   rect(...dot(s*7.657,9.176),8.325,3.377,'#bda08d',A)
   const long=south?11:0
   for(let i=0;i<long;i++){
    const y=south&&i>=7&&i<=9?.047:south&&i===10?.08:.132
    B(s*3.467,12.636+i*.983,0,.198,.972,y,i%3===1?0xc7b9a7:0xbfb39e,6)
   }
   // Narrow white edge stripe, ribbed gutter and painted arrows.
   B(2.781*s,7.555,0,.074,9.447,.018,chalk,6)
   // Keep the recessed portion flush with the existing bicycle tyres.
   rect(...dot(3.179*s,4.683),.356,3.366,'#8d8c86',A)
   B(3.179*s,9.249,0,.356,5.748,.029,0x8d8c86,6)
   for(let i=0;i<3;i++)B(s*(3.055+i*.106),9.319,.029,.027,5.884,.013,0x646561,6)
   B(1.561*s,10.613,0,.125,1.632,.022,chalk,6)
   for(let j of duo)B(1.561*s+.141*j,9.961,0,.127,.56,.024,chalk,6,0,31*j*rad)
   // Stainless blue-and-white separation posts. The opening at x=0
   // accommodates both the survey centre and the older offset path.
   for(let u of [.853,2.132]){
    const x=u*s,z=14.643
    B(x,z,0,.257,.258,.092,0x25587c)
    B(x,z,.091,.168,.166,.063,0x306f98)
    B(x,z,.145,.105,.105,.653,blue)
    for(let y of [.371,.594,.764])B(x,z,y-.043,.114,.114,.086,0xe0e8e3,6)
    B(x,z,.805,.113,.114,.047,0x326c91)
    soft(x,z,.31,.27,0,1.29)
   }
   const x=3.301*s
   B(x,14.93,0,.191,.19,.138,slate)
   B(x,14.93,.126,.155,.155,.945,slate)
   B(x,14.93,.823,.174,.174,.192,0xdce2e1,bulb,.87)
   B(x,14.93,1.044,.182,.182,.042,slate)
   if(south)channel(s,21.829)
   channel(s,13.368)
  }
  for(let i=0;i<5;i++)B(0,1.358+i*3.44,0,.107,1.966,.019,0xe2b857,6)
  // Black rubber speed cushion with a pair of narrow lead-in ribs.
  for(let i=-10;i<=10;i++){
   const c=i%3===0?0xe0bc5d:0x373938
   B(i*.259,11.707,0,.257,.266,.054,c,6)
   for(let s of duo)B(i*.259,11.924+s*.047,0,.257,.083,.031,c,6)
  }
  for(let i=-6;i<=6;i++){
   B(.436*i,7.778,0,.263,.721,.025,0xe2decb,6)
   B(.436*i,7.346,0,.288,.056,.019,0xb6ad92,6)
  }
 }
 // On the north side the two granite returns follow the curve of the
 // approach. Keep the road surface and the two stair landings continuous.
 function northCourt(){
  const save=seed
  seed=179654
  const light=0xc5bfb2,side=0x9f9a8e,flat=0x948f84
  const pt=([x,z],y)=>{let [u,v]=dot(x,z);return [u,y,v]}
  const top=(p,y,c,k=6)=>face(p.map(q=>pt(q,y)),[0,1,0],c,k)
  function wall(p,q,h,g,c){
   let u=pt(p,h),v=pt(q,g),x=v[2]-u[2],z=u[0]-v[0],l=hypot(x,z)
   face([u,v,pt(q,0),pt(p,0)],[x/l,0,z/l],c,6)
  }
  // Miter at the sampled road tangents. The upper and lower stones
  // share their joints, including the return into the cross street.
  function stone(p,s){
   let outer=[],a
   for(let i=0;i<p.length;i++){
    let q=p[i],r=p[i+1]||q,t=p[i-1]||q
    function norm(u,v){
     let x=v[1]-u[1],z=u[0]-v[0],l=hypot(x,z)
     return [s*x/l,s*z/l]
    }
    let [x,z]=i?norm(t,q):norm(q,r),[u,v]=i+1<p.length?norm(q,r):[x,z]
    let d=1+x*u+z*v,h=q[2]??.138
    const move=w=>[q[0]+(x+u)*w/d,q[1]+(z+v)*w/d]
    let b=[move(-.275),q,move(.016),move(.18),h]
    outer.push(b[3])
    if(i){
     let g=a[4]
     const skin=(j,k,f,m,c)=>face([pt(a[j],f(g)),pt(b[j],f(h)),pt(b[k],m(h)),pt(a[k],m(g))],[0,1,0],c,6)
     skin(0,1,()=>.009,()=>.011,flat)
     skin(1,2,y=>y-.016,y=>y,0xb5ad9f)
     skin(2,3,y=>y,y=>y,light)
     // Hairline joints separate the long runs of bevelled granite.
     let count=round(hypot(q[0]-t[0],q[1]-t[1])/.98)
     for(let j=1;j<count;j++){
      let f=j/count,m=lerp(g,h,f)
      let l=lerp(a[2][0],b[2][0],f),r=lerp(a[2][1],b[2][1],f)
      stroke(l,r,lerp(a[3][0],b[3][0],f),lerp(a[3][1],b[3][1],f),m-.002,.015,.006,0x89847b,6)
     }
     if(s>0){
      wall(b[1],a[1],h-.016,g-.016,side)
      wall(a[3],b[3],g,h,side)
     }else{
      wall(a[1],b[1],g-.016,h-.016,side)
      wall(b[3],a[3],h,g,side)
     }
    }
    a=b
   }
   return outer
  }
  function bend(p,x,z,u,v){
   let [a,b]=p[p.length-1]
   for(let i=1;i<=7;i++){
    let t=i/7,k=1-t
    p.push([k*k*a+2*k*t*x+t*t*u,k*k*b+2*k*t*z+t*t*v])
   }
  }
  for(let s of duo){
   let near=x=>s>0?-25.22345+.020874*x:-25.19555+.065226*x
   let far=x=>s<0?-18.07044+.065226*x:x<8.92819?-18.1119+.020874*x:-17.92553-.01254*(x-8.92819)
   let p=s>0?[[6.15424,-47.60035],[4.29863,-32.20153],[3.8491,-27.69]]:[[-.47878,-48.39965],[-2.34263,-32.93247],[-2.89589,-27.38]]
   let u=.978+3.357*s-.09964*(near(.28+3.353*s)+32.567),v=.28+5.546*s
   bend(p,u,near(u),v,near(v))
   p.push(...(s>0?[[8.95781,-25.03647],[11.95543,-25.07405]]:[[-10.22264,-25.86233],[-11.67276,-25.99639]]))
   let outside=stone(p,s)
   if(s>0){
    // The brown square runs right up to the gutter and wraps round
    // the three grates. Set the rear overrun on the lawn side.
    let edge=[14.214,-46.609],rear=[11.787,-27.682]
    let court=outside.concat([rear,edge])
    top(court,.117,0x846550)
    for(let i=outside.length-1;i<court.length;i++)wall(court[(i+1)%court.length],court[i],.117,.117,0x736459)
   }else{
    // Match the actual grass below the trees, including winter colour.
    let lawn=outside.concat([[-11.74,-29.24],[-8.29,-49.293]])
    fill(lawn.map(([x,z])=>dot(x,z)),'#82a856')
    top(lawn,.106,0xffffff,20)
    for(let i=outside.length-1;i<lawn.length;i++)wall(lawn[i],lawn[(i+1)%lawn.length],.106,.106,0x786848)
   }
   // Lower the stone at the stair approach, keeping the gutter intact.
   let q=[[s*3.368,-12.15],[s*3.368,-16.08]]
   bend(q,s*3.368,far(s*3.368),s*5.348,far(s*5.348))
   q.push([s*6.16,far(s*6.16),.048],[s*8.703,far(s*8.703),.048])
   if(s>0)q.push([8.92819,-17.92553,.077])
   q.push([s*9.4,far(s*9.4),.138])
   q.push(...(s>0?[[12.04457,-17.96461]]:[[-10.78136,-18.77367],[-12.32724,-18.91657]]))
   let path=stone(q,-s)
   // Clip the curved return to the straight edge of the existing landing.
   const seam=-16.078,[,first,next]=path
   const x=lerp(first[0],next[0],(seam-first[1])/(next[1]-first[1]))
   const apron=[[x,seam],...path.slice(2),[s*11.849,seam]]
   ;(current.archAprons??=[]).push([s,apron.map(([x,z])=>dot(x,z))])
   // Follow the southward drift of the centre line after the paving ends.
   let last=s>0?[2.84474,30.98523]:[-3.82994,30.69477]
   stone([[s*3.368,22.957],[last[0]+.13,last[1]-2.983],last],s)
  }
  function pit(z,height,tone){
   at(5.461,z,0,()=>{
    // Cream perforated plates with a fine dark backing. Crossed ribs
    // leave real holes without an individual block for each opening.
    B(0,0,.127,2.124,2.124,.012,0x615d4b)
    B(0,0,.138,1.495,1.495,.012,0x776449)
    rect(...dot(0,0),1.461,1.461,'#82a746',A)
    top([[-.739,-.739],[.739,-.739],[.739,.739],[-.739,.739]],.158,0xffffff,20)
    for(let i=0;i<4;i++)at(0,0,H*i,()=>{
     for(let j=0;j<=3;j++)B(-.153,.758+.096*j,.139,1.81,.043,.018,0xe3decd,6)
     for(let j=0;j<=18;j++)B(-1.037+.098*j,.902,.139,.049,.325,.016,0xf0ebd9,6)
     for(let j=0;j<4;j++){
      let x=-.53+.343*j
      B(x,.427+.142*sin(j*7+i),.157,.062,.108,.049+.038*cos(j+i),j%2?0x829544:0x78903b,2)
     }
    })
    tree(0,0,height,tone,{planted:true,trunk:.349,crown:.808,clearance:.38})
   })
  }
  // Measured from the tangent on the north approach, positive X is
  // camera-left when looking towards the arch.
  at(.978,-32.567,-.119925,()=>{
   // The paving joints run parallel to the road, not the world axes.
   B(7.493,-5.451,0,7.903,20.143,.124,0x89674f,12,-24)
   B(11.394,-5.451,.124,.102,20.143,.014,0x746458,6)
   for(let i=1;i<8;i++)B(3.54+i*.977,-5.451,.123,.013,20.132,.006,0x6f5441,6)
   for(let j=1;j<24;j++)B(7.44,-15.522+j*.84,.123,7.802,.014,.006,0x765a47,6)
   for(let j=0;j<3;j++)pit(2.979-j*5.613,[8.67,9.87,10.38][j],[.426,.365,.422][j])
   // Drain channels sit inside the flat stones.
   for(let [x,z] of [[3.201,-6.736],[3.251,2.358],[-3.201,-2.447]])at(x,z,z>0?.0206:0,()=>{
    B(0,0,.011,.256,.686,.005,0x31353a,6)
    for(let k of duo)B(k*.116,0,.016,.021,.686,.008,0x716e68,6)
    for(let j=-5;j<=5;j++)B(0,j*.065,.016,.211,.029,.007,0x666661,6)
   })
   // Short capped lantern between the first two tree wells.
   at(3.951,-.491,0,()=>{
    B(0,0,.124,.235,.229,.106,0x788286)
    B(0,0,.215,.179,.179,1.157,0x8d9697)
    B(0,0,1.341,.214,.214,.095,0xa3a9ac)
    B(0,0,1.429,.096,.096,2.918,0x889398)
    for(let y of [1.279,1.467,3.174])B(0,0,y,.139,.139,.037,0x616a6f)
    B(0,0,4.221,.226,.228,.089,0x566268)
    disc(0,0,4.303,.402,.064,0xffefc2,bulb,6)
    disc(0,0,4.367,.463,.079,0x51565b,6,9)
    B(0,0,4.445,.316,.312,.054,0x677276)
    soft(0,0,.482,.476)
    lamps.push([X,4.33,Z,4.59])
   })
   tree(-6.87,1.136,9.358,.277,{planted:true,trunk:.369,crown:.851,clearance:.33})
   tree(-6.176,-7.087,10.676,.314,{planted:true,trunk:.394,crown:.876,clearance:.48})
   // Roadside mast, the light service enclosure and its concrete base.
   at(-4.53,2.135,0,()=>{
    B(0,0,-.027,.29,.294,.247,0x817e72)
    B(0,0,.206,.157,.157,4.756,0xd4d4cf)
    B(0,0,2.464,.625,.298,.664,0xc6c8c4)
    B(0,-.156,2.481,.588,.025,.632,0xe8e8df)
    B(0,0,3.134,.674,.352,.039,0x717878)
    B(1.176,0,4.849,2.517,.102,.091,0xadaba1)
    for(let x of [1.884,2.327]){
     B(x,0,4.93,.073,.078,.148,0x525454)
     B(x,-.035,5.04,.117,.248,.128,0xc0c5bf)
     B(x,-.173,5.048,.096,.046,.106,0x232931)
    }
    B(-.516,-.304,-.027,.59,.51,.264,0x5e5c53)
    B(-.516,-.304,.236,.411,.354,.529,0xb6b4a1)
    B(-.516,-.304,.765,.461,.399,.047,0x737570)
    for(let i=0;i<5;i++)B(-.519,-.489,.38+i*.032,.191,.021,.014,0x666864)
   })
   for(let s of duo){
    let x=-8.198+s*.249,z=4.64
    B(x,z,-.028,.442,.401,.136,0x444a49,6)
    B(x,z,.102,.475,.433,.824,s>0?0x255892:0x31383b)
    B(x,z-.219,.763,.357,.031,.127,0x1b2022)
    B(x,z,.921,.49,.446,.091,0x626c70)
    B(x,z,1.011,.513,.483,.037,0xa9aaaa)
    B(x,z-.226,.619,.151,.018,.022,0xe0ded2,6)
    for(let t of duo)B(x+t*.048,z-.228,.455,.038,.018,.114,0xe0ded2,6,0,-t*.454)
    B(x,z-.228,.411,.118,.018,.031,0xe0ded2,6)
   }
   // Thin pole with the circular red traffic disc seen edge-on on the lawn.
   at(-6.372,5.644,H-.163,()=>{
    B(0,0,-.026,.061,.061,1.877,0xa6a7a1)
    B(0,0,-.014,.151,.151,.129,0x797b74,6)
    for(let j=-5;j<=5;j++){
     let w=.76*sqrt(1-(j/5.569)**2)
     B(0,0,1.753+j*.069,w,.048,.069,0xaba9a1)
     B(0,.029,1.76+j*.069,w-.062,.017,.066,0x914438,6)
    }
   })
   // The yellow line ends at the speed cushion before the turn.
   for(let i=0;i<5;i++)B(0,1.052-i*3.481,0,.101,1.673,.018,0xd6b35e,6)
   for(let j=-9;j<=9;j++){
    let c=j%3===1||j%3===-2?0xe5b44a:0x373939
    B(j*.252,3.285,0,.249,.291,.044,c,6)
    B(j*.252,3.285,.043,.242,.168,.016,c,6)
   }
   at(-1.808,4.703,0,()=>{
    const white=0xe3decb
    B(0,-.06,0,.104,1.398,.018,white,6)
    for(let s of duo)B(.112*s,.456,0,.115,.449,.019,white,6,0,-s*.561)
    stroke(0,-.493,-.41,-.071,0,.123,.019,white,6)
    stroke(-.41,-.071,-.86,-.071,0,.124,.019,white,6)
    for(let s of duo)B(-.704,-.071+s*.105,0,.398,.111,.021,white,6,0,-s*.535)
   })
  })
  reserve(...dot(1.618,-36.625),22.866,22.02,A-.119925)
  seed=save
 }
 function verge(){
  // The slab path next to Zhihua meets the tactile strip by the kerb cut.
  // The low coping returns on either side of the branch to Weiqi Road.
  // Keep the crossing open between the two end stones.
  for(const [left,right,z] of [[-16.709,-7.164,19.137],[-16.709,-9.642,22.009],[-7.171,-6.865,22.009]]){
   const x=(left+right)*.5,l=right-left
   B(x,z,0,l,.291,.266,0xb1997f,6)
   B(x,z,.076,l+.017,.314,.065,0x8f735d)
   B(x,z,.257,l+.012,.348,.058,0xe1c5a4,6)
  }
  B(-4.511,21.327,0,1.869,2.023,.056,0xa19783)
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)B(-3.805-.468*i,20.519+j*.404,.053,.453,.389,.017,(i+j)%3?0xc5bfb2:0xb7b3a6,6)
  B(-5.658,19.644,0,.343,5.39,.073,0xb6986b,6)
  for(let i=-2;i<=2;i++)B(-5.658+.066*i,19.644,.073,.033,5.394,.013,0xd8b985,6)
  for(let i=0;i<4;i++)B(-5.658,17.261+i*1.357,.073,.35,.023,.016,0x907c62)
  // Front of A: the trunk sits against the curved wing. Shorten branches
  // on the building side and let the crown expand towards the road.
  const x=12.527,z=15.214,bark=0x674531
  B(x,z,.006,1.576,1.892,.121,0x89745f,6)
  B(x,z,.12,1.497,1.817,.067,0x594837)
  B(x,z,.178,.302,.309,4.746,bark)
  jwFallSite(...dot(x-.528,z),2,.339)
  soft(x-.528,z,4.081,4.192,0,.29)
  for(let i=0;i<4;i++){
   const a=(i+.5)*H,dx=sin(a),dz=cos(a)
   overheadBar(x+.781*dx,z+.944*dz,.172,x+.148*dx,z+.148*dz,1.755,.059,0x87664b)
   B(x+.518*dx,z+.712*dz,.173,.701,.773,.465,i%2?0x35552c:0x486d35,2)
  }
  B(x,z,1.691,.367,.367,.081,0x534739)
  for(let i=0;i<9;i++){
   const a=TAU*i/9,u=x-1.033+1.092*cos(a),v=z+.261+1.223*sin(a)
   const y=3.502+.571*sin(i*3.39)+.247*cos(i)
   overheadBar(x,z,2.228+.161*(i%3),u,v,y+.498,.141,bark)
   overheadBar(lerp(x,u,.76),lerp(z,v,.76),y-.019,u-.171,v+.247,y+.996,.107,0x77533b)
   B(u,v,y-.232,1.021,1.124,1.527,0xcfdbca,1,.339)
   B(u-.064,v+.042,y+.437,1.248,1.145,1.647,0xd9e4ce,1,.339)
   B(u-.229,v+.064,y+1.701,1.064,1.068,.652,0xe8eed9,1,.339)
  }
  B(x-.863,z+.409,3.87,2.047,2.466,2.824,0xe8eddf,1,.339)
  B(x-.928,z+.452,6.593,1.381,1.701,.673,0xf6f8ee,1,.339)
  B(x-1.012,z+.394,7.227,.847,.936,.487,0xf6fae9,1,.339)
  busy.push([...dot(x,z),2.181]);treeCount++
 }
 at(793.194,662.402,-21.099*rad,()=>{
  // Replace the broad, offset map crossing with the two narrow ones
  // beneath the arches. Neither neighbouring junction is overpainted.
  rect(...dot(0,6.119),7.151,47.834,'#626973',A)
  for(let s of duo)rect(...dot(s*4.496,18.272),1.943,4.088,'#c9ad96',A)
  end(true);at(0,0,PI,()=>end(false));verge();northCourt()
  reserve(...dot(0,6.814),24.012,46.656,A)
 })
}
