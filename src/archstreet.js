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
   const length=south?9.456:6.792
   // Stop short of both sets of parked bikes. Line up the apron with the
   // first stair and leave the two approaches to each stair unobstructed.
   B(7.677*s,10.858+length*.5,0,8.344,length,.043,warm,12,-1.384)
   rect(...dot(s*7.657,9.176),8.325,3.377,'#bda08d',A)
   const long=south?19:6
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
 function verge(){
  // The slab path next to Zhihua meets the tactile strip by the kerb cut.
  B(-13.014,20.573,0,16.139,2.717,.033,0xc8ac96,12,-1.294)
  for(let [x,z,l] of [[-11.973,19.137,9.618],[-11.725,22.009,9.72]]){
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
  end(true);at(0,0,PI,()=>end(false));verge()
  reserve(...dot(0,6.814),24.012,46.656,A)
 })
}
