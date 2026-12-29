// Weeping willows from the Jiangwan shore survey. The sun lake samples
// follow the original bank normals, moved onto the grass (the new water
// plane has a vertical lip, so the old overhang left trunks over water).
function jwWillows(){
 const hold=seed
 // Register the attachment height before the stems and fine tips are
 // sorted into separate detail levels. No extra draw calls or geometry.
 const joints=current.willowJoints=new Map()
 function hang(root,x,z,...args){
  joints.set(jwWillowKey(...dot(x,z)),Y+root)
  B(x,z,...args)
 }
 // Optional fourth value is the direction of a path or viewing gap. Only
 // shoots hanging over that approach are pruned; the lake side stays long.
 const sun=[
  [990.453,512.78,8.28,-.625],[1009.038,544.404,9.878],[1014.423,554.331,8.241],
  [1021.328,565.983,9.426],[1028.175,575.711,7.81],[1040.176,590.249,8.142],
  [1049.833,599.894,8.553],[1054.978,603.266,8.795],[1076.155,607.36,8.737],
  [1091.683,601.713,8.041],[1101.25,597.055,8.332],[1135.447,588.012,9.127],
  [989.755,558.149,7.123,3.065],[981.07,535.483,8.79],[966.367,512.907,7.967],[907.301,446.685,4.699,2.412]
 ]
 const moon=[
  [737.77,1053.796,7.153],[741.677,1055.481,6.193],[746.215,1057.726,7.499],
  [780.532,1062.494,6.986],[783.609,1060.545,8.265],[787.335,1058.096,7.319],
  [793.11,1055.357,8.097],[796.742,1053.377,7.639],[800.289,1052.238,6.517],
  [803.959,1051.04,6.88],[802.158,1053.579,8.455],[807.368,1052.146,7.529],
  [812.018,1051.617,7.983],[819.167,1052.814,7.194],[825.887,1053.826,8.166],
  [831.853,1053.726,6.236],[839.813,1055.139,6.858],[845.421,1057.266,7.682]
 ]
 const pond=[
  [871.184,773.438,7.42],[873.994,760.611,6.948],[883.718,751.696,6.144],
  [892.492,742.071,7.138],[895.758,739.156,8.651],[906.61,741.366,6.355],
  [919.973,754.245,7.867],[922.329,761.16,6.448],[915.45,779.59,7.523],
  [914.26,800.476,6.41],[902.777,809.219,5.994],[875.816,805.808,7.977],
  [872.442,793.473,5.873,.803]
 ]
 function willow(x,z,h,n,opening){
  seed=(Math.imul(round(x*100),140117843)^Math.imul(round(z*100),18754291))>>>0
  const phi=ran()*TAU,w=h*.048,bark=pick([0x635039,0x5e4933,0x6a5239])
  const tx=x+.045*h*cos(phi),tz=z+.045*h*sin(phi),trunk=h*.386
  jwFallSite(x,z,h*.312,.425,'willow')
  busy.push([x,z,h*.36]);treeCount++
  soft(tx,tz,h*.541,h*.509,phi,.317);soft(x,z,w*1.83,w*1.64,phi,.87)
  B(x,z,-.037,w,w,h*.184,bark,0,0,phi)
  B(x,z,.002,w*1.372,w*1.256,h*.054,tint(bark,.86),0,0,phi-.163)
  overheadBar(x,z,h*.146,tx,tz,trunk,.801*w,bark)
  // The upper fork and a few fine naked switches survive leaf fall.
  const wood=0x725c43
  for(let sign of duo){
   const u=tx+sign*cos(phi+.98)*h*.11,v=tz+sign*sin(phi+.98)*h*.11
   overheadBar(tx,tz,trunk-.092,u,v,h*.68,w*.412,bark)
   overheadBar(u,v,h*.68,u-.082*h,v+sign*.053*h,h*.88,w*.214,wood)
   B(u,v,h*.64,.289*h,.303*h,h*(sign>0?.311:.257),sign>0?0xd3dbbc:0xbacbb5,65,.437,phi)
  }
  B(tx-.044*h,tz,h*.82,h*.265,h*.228,h*.171,0xe6e8bc,65,.406,phi+.817)
  // Wider primary boughs, an irregular scalloped skirt, then sparse fine
  // sprays. Their tips descend independently, leaving gaps for backlight.
  for(let i=0;i<n;i++){
   const a=phi+i*TAU/n+vary(-.134,.134),c=cos(a),s=sin(a)
   const lane=opening!=null&&cos(a-opening)>(n===8?.656:-.191)
   const reach=h*vary(.312,.391),y=max(lane?2.52+h*.218:0,h*vary(.637,.747))
   const u=tx+c*reach*.478,v=tz+s*reach*.478,k=y-.124*h
   const p=tx+reach*c,q=tz+reach*s
   overheadBar(tx,tz,trunk-h*.036,u,v,k,w*.419,bark)
   overheadBar(u,v,k,p,q,y,w*.257,wood)
   overheadBar(u,v,k,u+c*reach*.328-s*h*.096,v+s*reach*.328+c*h*.096,y+h*.083,w*.142,wood)
   if(i%2)overheadBar(p,q,y,p+.157*c,q+.157*s,y-h*vary(.153,.302),.033,wood)
   const main=tint(0xd8e1c3,vary(.821,1.029)),tone=vary(.392,.461)
   hang(y,p-.079*h*c,q-.079*h*s,y-.113*h,h*.234,h*.253,h*.221,main,65,tone,-a)
   hang(y,p-.032*h*c,q-.032*h*s,y-.218*h,h*.141,h*.186,h*.258,tint(main,.894),65,tone-.012,-a+.124)
   for(let j=-1;j<=1;j++){
    const off=(j*.074+vary(-.014,.014))*h,out=h*vary(-.04,.015)
    const px=p+c*out-s*off,pz=q+s*out+c*off
    const tip=max(lane?2.48+.138*(1+sin(a*9+j*4)):.423,h*vary(.068,.315)),root=y-h*vary(.025,.092)
    const bottom=lerp(tip,root,vary(.227,.466)),g=h*vary(.042,.068)
    hang(root,px,pz,bottom,g,g*1.088,root-bottom,tint(main,vary(.8,1.037)),65,tone,-a-.155*j)
    hang(root,px+.316*g*c,pz+.316*g*s,tip,.567*g,.436*g,bottom-tip+.044,
      pick([0x527936,0x5e852e,0x70903b,0x799f44]),jwLeafTips,3.034+.177*ran(),-a+j*.239)
    if(j===0||ran()<.28)hang(root,px+.467*g*c+.319*g*s,pz+.467*g*s-.319*g*c,bottom-.075,
      .238*g,.294*g,(root-bottom)*.723+.052,pick([0x89a642,0x749537,0x93ac4d]),jwLeafTips,.391,-a+.394)
    // The lotus pond has a lens among these boughs. Staggered edge shoots
    // give the curtain little gaps, light flecks and a less regular hem.
    if(n===8&&j!==0){
     const length=(root-tip)*(.49+.204*sin(8*a+j*2))
     hang(root,px+(.409*c-.594*j*s)*g,pz+(.409*s+.594*j*c)*g,
       root-length,g*.371,g*.494,length+.031,j>0?0x7e9d36:0x628937,jwLeafTips,3.127+.06*j,-a+j*.454)
    }
   }
  }
 }
 for(let [x,z,h,opening] of sun)willow(x,z,h,7,opening)
 for(let [x,z,h] of moon)willow(x,z,h,6)
 for(let [x,z,h,opening] of pond)willow(x,z,h,8,opening)
 seed=hold
}
