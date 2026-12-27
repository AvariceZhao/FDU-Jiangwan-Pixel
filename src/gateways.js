// Quayside twin gate, six numbered entrances and two entrances to the residence park.
// The two iron leaves turn around real hinges, so a visitor can walk through from either side.
function jwEntrances(){
 const creamStone=0xe6c79b,highlight=0xffebc2,sill=0xb49172,brown=0x61493e,blueSteel=0x293d4c,bronze=0xb98740,blue=0x174878
 current.swing=[]
 function shifting(x,z,y,k,draw){
  let [u,v]=dot(x,z),ang=A,save=[X,Z,A,Y,aa,bb,boxes,part]
  X=Z=A=Y=bb=part=0;aa=1;boxes=[];draw()
  const mesh=blocksMesh(boxes)
  mesh.layers.set(1);mesh.frustumCulled=true;mesh.computeBoundingSphere()
  mesh.position.set(u,y,v);mesh.rotation.y=ang;world.add(mesh)
  current.swing.push({mesh,angle:ang,k})
  ;[X,Z,A,Y,aa,bb,boxes,part]=save
 }
 function flowerBox(x,z,w,c=0x638e43){
  B(x,z,.02,w,1.13,.32,sill,stone);B(x,z,.29,w+.09,1.23,.089,highlight)
  B(x,z,.38,w-.2,.91,.417,tint(c,.79),pine)
  lineOf(ceil(w/.45),w-.25,(t,s)=>B(x+t,z,.67,s+.04,.85,vary(.23,.48),tint(c,vary(.87,1.2)),pine))
  soft(x,z,w+.21,1.25)
 }
 function pillar(x,z,w,h,c=creamStone,top=false){
  B(x,z,0,w,w,h,c,c===creamStone?stone:fired)
  B(x,z,0,w+.13,w+.13,.47,brown,stone)
  B(x,z,.43,w+.176,w+.176,.14,sill)
  B(x,z,h-.25,w+.14,w+.14,.15,sill)
  B(x,z,h-.115,w+.25,w+.25,.174,highlight)
  if(top){B(x,z,h+.075,.35,.35,.26,blueSteel);B(x,z,h+.29,.46,.46,.39,0xffeac5,bulb);B(x,z,h+.676,.285,.285,.087,0xfff4cf,bulb)}
  cover(x,z,w,w)
 }
 function plate(n,x,z,y=1.61){
  B(x,z,y-.677,.68,.108,1.354,highlight)
  B(x,z+.059,y-.645,.62,.076,1.29,blue)
  lettering(x,z+.116,y+.384,'江湾校区',.51,.126,ivory,false,false)
  lettering(x-.057,z+.117,y-.036,String(n),.49,.606,ivory)
  lettering(x+.181,z+.117,y-.162,'号',.156,.16,ivory)
  B(x,z+.127,y-.432,.435,.018,.013,gold)
  lettering(x,z+.119,y-.523,'校门',.25,.098,milk)
 }
 function lattice(x,z,w,k=1,h=1.26){
  at(x,z,0,()=>{
   let n=ceil(w/.23)
   for(let i=0;i<=n;i++){
    const X=(i/n-.5)*w
    B(X,0,.147,.043,.056,h-.12,blueSteel)
    if(i<n){
     const col=k===1?0x656d70:0x203344
     for(let s of duo)overheadBar(X,.012,.24+(s+1)*.3,X+w/n,.012,.24+(1-s)*.3,.037,col)
    }
    if(i%2===0)B(X,0,.073,.107,.281,.146,0x20262b)
   }
   for(let y of [.233,h-.09])B(0,0,y,w,.096,.086,blueSteel)
   B(w*.5,0,.086,.32,.27,h,blueSteel)
   B(w*.5,.146,.91,.217,.038,.135,0xf9c446,bulb)
  })
 }
 function forecourt(w,d,z){
  rect(...dot(0,z),w,d,'#ccbd9f',A,.52)
  for(let i=0;i<6;i++)rect(...dot(0,z-d/2+(i+1)*d/7),w-.2,.14,'#a39478',A)
 }
 function kiosk(x,z,w=3.72,d=3.84,h=3.4,style=0){
  let c=[creamStone,0xac5943,0x989683,0x985343][style]
  at(x,z,0,()=>{
   B(0,0,0,w,d,h-.11,c,stone)
   B(0,0,.01,w+.21,d+.21,.32,brown,stone)
   B(0,0,.489,w+.1,d+.1,.38,sill,stone)
   B(0,0,.867,w+.195,d+.195,.117,highlight)
   for(let i=0;i<4;i++)at(0,0,i*H,()=>{
    let t=(i%2?w:d)/2,r=(i%2?d:w)-.665
    B(0,t,1,r,.09,h-1.41,0x39637b,pane,.77)
    for(let q=-2;q<=2;q++)B(r*q/4,t+.067,.973,.079,.129,h-1.302,blueSteel)
    for(let y of [1,h-.924,h-.378])B(0,t+.06,y,r,.167,.101,blueSteel)
   })
   for(let s of duo)for(let v of duo)pillar(s*(w/2-.142),v*(d/2-.142),.418,h-.085,c)
   B(0,0,h-.28,w+.296,d+.27,.311,highlight)
   if(style===1){
    B(0,0,h-.17,w+.12,d+.15,.66,blue)
    lettering(0,d/2+.118,h+.178,'复旦大学',2.67,.552,ivory,false,true,true)
    hip(w+.66,d+.66,h+.49,.68,0x31506a,.13,5)
   }else{
    B(0,0,h,w+.549,d+.551,.172,style===2?0x979896:highlight)
    B(0,0,h+.18,w+.341,d+.366,.15,sill)
    B(0,0,h+.294,w-.08,d-.055,.054,0x687077,roofFelt)
   }
   cover(0,0,w,d)
  })
 }
 function wordStone(x,z,w=5.25,h=2.24,sub=true){
  B(x,z,0,w+.29,.874,.246,sill,stone)
  B(x,z,.24,w,.651,h-.24,0x323a43,stone)
  B(x,z,h-.045,w+.06,.693,.081,0x555052)
  for(let i of [-1,1])B(x+i*w*.264,z+.327,.25,.019,.014,h-.25,0x292f32)
  lettering(x,z+.367,h*.614,'复旦大学',w*.864,w*.221,0xffdb81,false,true,true)
  if(sub)lettering(x+w*.252,z+.365,.49,'江湾校区',w*.291,w*.069,0xffda87,false,true,true)
  cover(x,z,w,.859)
 }
 function doorWing(s){
  // The shallow arch over the pedestrian lane has two stone borders.
  at(s*7.389,0,H,()=>{
   B(0,0,4.951,6.63,3.36,1.57,creamStone,stone)
   at(0,0,0,()=>vault(6.61,1.69,3.361,creamStone,stone,9),3.31)
   for(let j of duo)at(0,j*1.7,0,()=>{
    at(0,0,0,()=>archTrim(6.62,1.69,.179,.186,highlight,0,11),3.31)
    for(let y of [5.45,6.26,6.54])B(0,0,y,6.42,.191,.121,highlight)
    lineOf(13,6.32,x=>B(x,0,5.72,.14,.086,.344,sill))
   })
   B(0,0,6.57,6.631,3.54,.176,highlight)
  })
  for(let v of duo)at(s*7.389,v*4.917,0,()=>{
   const w=3.487
   B(0,0,.02,w,w,7.44,creamStone,stone)
   B(0,0,0,w+.1,w+.1,1.01,brown,stone)
   B(0,0,7.37,3.144,3.144,1.94,creamStone,stone)
   for(let [y,size,h,c] of [[.21,3.738,.18,brown],[.97,3.64,.128,sill],[3.149,3.708,.22,sill],[3.395,3.94,.128,highlight],[7.14,3.65,.226,sill],[7.44,3.858,.189,highlight],[7.77,3.489,.105,highlight],[9.286,3.54,.171,sill],[9.46,3.696,.105,highlight],[9.56,3.182,.159,0x866756]])B(0,0,y,size,size,h,c)
   for(let j=0;j<4;j++)at(0,0,j*H,()=>{
    B(0,1.755,1.051,1.44,.088,1.06,0x32506a,pane,.92)
    for(let i=0;i<7;i++)B(0,1.754,2.1+i*.099,1.434*sqrt(1-((i+.42)/7)**2),.088,.1,0x32506a,pane,.92)
    at(0,1.8,0,()=>archTrim(1.45,.701,.119,.129,sill,0,7),2.12)
    B(0,1.792,.96,1.74,.219,.105,highlight)
    for(let k of duo){
     B(.78*k,1.8,1.06,.12,.186,1.087,sill)
     B(1.596*k,1.736,1.129,.18,.17,5.936,highlight)
     B(1.118*k,1.628,7.939,.453,.202,1.276,sill,stone)
     B(1.118*k,1.628,9.052,.57,.29,.127,highlight)
    }
    for(let i=-1;i<=1;i++){
     B(i*.472,1.75,3.807,.272,.063,3.045,0x345366,pane,.421)
     B(i*.472+.18,1.769,3.784,.072,.109,3.179,sill)
     B(i*.472,1.807,1.094,.042,.055,i===0?1.646:1.19,blueSteel)
    }
    for(let y of [2.047,4.278,5.338,6.399])B(0,1.806,y,1.42,.048,.047,blueSteel)
    for(let i=-3;i<=3;i++){
     let width=sqrt(12.74-i*i)
     B(0,1.619,8.22+(i+3)*.112,width*.24,.117,.115,bronze)
     B(0,1.69,8.28+(i+3)*.094,width*.19,.073,.097,0x234354,pane,.084)
    }
    for(let k of duo)B(0,1.748,8.602-(k>0?.323:.022),k<0?.667:.043,.06,k<0?.051:.672,blueSteel)
   })
   for(let j=0;j<4;j++)B(0,0,9.678+j*.119,2.911-j*.58,2.911-j*.58,.124,j===0?brown:0x6d6255,roof)
   cover(0,0,3.65,3.65)
  })
  // Side wicket, ironwork and paired hinges.
  for(let n=0;n<=10;n++)B(s*(3.34+n*.221),5.934,.156,.052,.101,3.06,blueSteel)
  for(let y of [.29,1.07,2.77,3.12])B(4.472*s,5.934,y,2.317,.106,.093,blueSteel)
  pillar(s*3.34,5.934,.235,3.838,blueSteel)
  shifting(s*3.294,5.94,0,-s,()=>{
   const ink=0x263543,loop=0x9f7642
   const height=q=>3.06+.876*ease(q)
   for(let j=0;j<=18;j++){
    let f=j/18,x=-s*3.265*f,y=height(f)
    B(x,0,.19,.049,.063,y-.121,ink)
    B(x,0,y+.09,.063,.078,.124,ink)
    if(j>0)overheadBar(x,0,y,x+s*.182,0,height(f-1/18),.088,ink)
    if(j%3===0)B(x,0,.21,.093,.116,y-.226,ink)
   }
   for(let y of [.18,.35,.94,2.484,2.733])B(-s*1.63,0,y,3.29,.116,.061,ink)
   let p=-s*.86
   for(let i=-5;i<=5;i++){
    let hw=sqrt(31-i*i)
    B(p,0,1.29+(5+i)*.072,.153*hw,.157,.08,loop)
    B(p,.04,1.348+(5+i)*.061,.126*hw,.111,.066,ink)
   }
   B(p,.112,1.329,.675,.036,.682,ink,73)
  })
 }
 for(let j=0;j<jwGates.length;j++){
  const [x,z,a,left,right]=jwGates[j],id='gate'+(j+1)
  stamp(id,x,z,a*rad,()=>{
   reserve(x,z,left+right,j===0?38:13,A)
   if(!j){
    jwMainSquare()
    for(let s of duo)doorWing(s)
    by[id].view=[...dot(0,30.4),...dot(0,3.94)]
    by[id].h=10.38;by[id].size=63
   }else if(j===1){
    kiosk(-9.145,-1.96,3.593,4.463,3.31);plate(2,-7.265,.371)
    for(let s of duo)for(let t of [.24,2.33])B(-9.073+2.208*s,t,0,.098,.094,3.309,blueSteel)
    B(-9.073,1.22,3.213,4.763,2.751,.103,0x566469)
    for(let i=-5;i<=5;i++)B(-9.073+i*.448,1.22,3.31,.052,2.814,.111,0x8c9997)
    B(12.604,1.44,.02,7.798,.621,1.99,0x8b3d37,fired)
    for(let t=0;t<6;t++)B(12.604,1.432,.31+t*.334,7.807,.675,.042,0x5d332e)
    at(12.155,2.013,0,jwGranite)
    for(let x of [10.64,15.6])tree(x,-.7,8.62,.223)
    // jwGateApproach adds the hinged barriers and both pedestrian lanes.
    by[id].view=[...dot(3.758,17.511),...dot(5.779,1.66)]
    by[id].size=45
   }else jwSideGate(j+1,{kiosk,lattice,plate,pillar,wordStone,flowerBox,shifting})
  })
 }
}
function jwOpenGates(){
 let g=jwGates[0],t=walkState?ease(clamp((19-hypot(walkState.x-g[0],walkState.z-g[1]))/8.4,0,1)):0
 for(let {mesh,angle,k} of current.swing)mesh.rotation.y=angle+k*t*H
}



