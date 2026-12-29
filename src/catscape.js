// Low plants, dead leaves and the clear curved canopy in the caretaker's corner.
function jwCornerUnderstory(){
 const saved=seed;seed=882219
 // A little ivy grows up through the pipe guard. Its roots are on the far side
 // of the bars and the tips at the top lean back into the courtyard.
 for(const [x,z,a,width,count] of [[-9.731,10.873,0,1.317,17],[-10.462,10.176,-H,1.16,14]]){
  at(x,z,a,()=>{
   for(let i=0;i<count;i++){
    const u=(i/(count-1)-.5)*width, h=vary(.7,1.709)
    const lean=vary(-.131,.173)
    overheadBar(u,0,.149,u+lean*.52,.026,h*.613,.012,0x534836)
    overheadBar(u+lean*.52,.026,h*.613,u+lean,-.04,h,.011,0x46492b)
    for(let j=0;j<13;j++){
     let t=(j+.63)/13,dx=.067*(j%2?-1:1)
     let y=.149+(h-.149)*t,f=vary(.056,.071)
     let leafX=u+lean*t+dx, leafZ=vary(-.057,.048)
     let c=pick([0x263923,0x334b22,0x38542c,0x3e5420,0x1e3823])
     B(leafX,leafZ,y,f*2.3,.079,f,tint(c,vary(.574,1.027)),38,-.36,(j%2?0:PI)+vary(-.8,.8))
     if(j%4===0)B(leafX,leafZ,y-.037,.13,.154,.133,tint(c,.66),38,2.239)
    }
   }
  })
 }
 function grass(t,v,r){
  const m=vary(.676,1.32)
  for(let i=0;i<5;i++){
   const a=i*2.4,sz=vary(.034,.078)*m
   const u=sin(a)*r,z=cos(a)*r
   B(-t+u*.35,v+z*.35,.149,r*1.13,.044,sz*.66,pick([0x576e29,0x513d2d,0x5a6b36,0x3b5022]),77,.873,a)
   B(-t+u*.52,v+z*.52,.143+sz*.497,r+.012,.023,.017,pick([0x5f8c32,0x618642,0x8e9948,0x668e3b]),38,-.615,a+H)
  }
 }
 for(let i=0;i<123;i++){
  let t=vary(5.091,10.377),v=vary(9.206,10.76)
  if(!jwInside(courtPipeBed,t,v)||abs(t-5.768)<.439&&abs(v-9.757)<.314||abs(t-5.137)<.154&&abs(v-9.676)<.147||abs(t-9.62)<.443&&abs(v-10.16)<.404)continue
  if(i%3===0||v>9.964)grass(t,v,vary(.038,.103))
  B(-t,v,.148,vary(.073,.255),.096,.004,tint(i%2?0x564739:0x627135,vary(.767,1.08)),77,.94,vary(0,PI))
 }
 for(let j=0;j<19;j++)grass(5.3+j*.073,9.258+.078*j/18,vary(.042,.075))
 // Leaf litter is anchored to the soil. Nothing can drift onto the food mat.
 for(let i=0;i<102;i++){
  let t=vary(8.45,10.762),v=vary(9.559,10.812)
  if(!jwInside(courtPipeBed,t,v))continue
  let a=vary(0,TAU),l=vary(.036,.108),c=pick([0x72532c,0x826337,0x624f21,0x534432,0x6d652e,0xa68145])
  B(-t,v,.153+ran()*.004,l,l*.41,.006,c,77,.432,a)
  B(-t+cos(a)*l*.42,v-sin(a)*l*.42,.155,l*.376,l*.233,.007,tint(c,.82),77,.227,a+.293)
 }
 seed=saved
}
// Single curved strip of transparent vinyl. Bright bindings on the ends keep
// the hood legible from a low angle without hiding the two bowls inside.
function jwFeedingHood(){
 const pos=[],idx=[]
 let last=null
 for(let i=0;i<=14;i++){
  let th=PI*i/14,z=.196*cos(th),y=.032+.221*sin(th)
  pos.push(-.329,y,z,.329,y,z)
  if(i){
   let a=2*i;idx.push(a-2,a-1,a,a-1,a+1,a)
   for(let s of duo)overheadBar(.33*s,last.z,last.y,.33*s,z,y,.0047,0xb8c4ca)
  }
  last={z,y}
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx)
 const clear=new T.MeshBasicMaterial({color:0xc0dbed,opacity:.138,side:T.DoubleSide,transparent:true,depthWrite:false})
 const hood=new T.Mesh(geo,clear)
 hood.rotation.y=A;hood.position.set(X,Y,Z);hood.layers.set(1);world.add(hood)
 for(let s of duo){
  B(0,s*.196,.031,.667,.012,.01,0x5e6665)
  for(let t of duo)B(t*.298,s*.178,.024,.023,.021,.011,0x97383a)
 }
 B(0,.009,.253,.647,.0015,.002,0xbac9c9)
 B(-.217,-.162,.156,.124,.0027,.003,0xb1c5c8)
}
