// The terrace at the corner of 经三路. The trees nearest the rail frame the
// convenience store across the crossing. Keep a gap for the entrance walk.
function jwCrossGreen(){
 const old=seed;seed=414582
 // Hold the planting masks steady while the rest of the garden is seeded.
 // Move the whole tree afterwards, including shadows and fallen leaves.
 // Offsets across a number of close junctions are in metres.
 const shifts=new Map([
  [1166.732,[.23,.849]],[1110.493,[.927,-.215]],[1224.128,[1.189,-.27]],
  [1220.756,[-.392,.065]],[1207.08,[.426,.621]],[1206.738,[.467,-2.484]],
  [1206.299,[1.037,0]],[1205.58,[1.656,0]],[1176.63,[.058,1.317]],
  [1139.073,[.065,.515]],[1117.423,[.16,.487]],[1227.82,[2.331,.624]],
  [1112.623,[1.25,-.567]],[1120.607,[0,-.627]],[1128.436,[0,-.639]],
  [1136.246,[0,-.442]],[1173.725,[0,6.132]],[1181.331,[0,5.348]],
  [1188.493,[-1.387,4.909]],[1195.853,[.163,4.829]],[1203.266,[-.581,4.571]]
 ])
 const planted=[]
 function record(x,start,shade,fall){
  const delta=shifts.get(x)
  if(!delta)return
  const points=[busy[busy.length-1],...shadows.slice(shade)]
  if(current.leafSites.length>fall)points.push(current.leafSites[fall])
  planted.push([start,boxes.length,...delta,points])
 }
 current.alignCrossTrees=()=>{
  for(const [a,b,dx,dz,points] of planted){
   for(let i=a;i<b;i+=11){boxes[i]+=dx;boxes[i+1]+=dz}
   for(const p of points){p[0]+=dx;p[1]+=dz}
  }
  current.alignCrossTrees=null
 }
 function plane(x,z,h,sapling=false){
  const start=boxes.length,shade=shadows.length,fall=current.leafSites?.length||0
  const r=h*(sapling?.178:.342), trunk=h*(sapling?.021:.034), oak=pick([0x684a3b,0x674c37,0x634739,0x634939]), v=pick([.72,.658,.613,.46,.638,.677,.279])
  jwFallSite(x,z,r,v)
  busy.push([x,z,r*.82]);treeCount++
  at(x,z,ran()*TAU,()=>{
   const close=h>11
   disc(0,0,.035,min(.655,trunk*1.92),.057,0x6b5136,0,7)
   soft(0,0,r*2.13,r*2.25,0,.321);soft(0,0,trunk*3,trunk*3.32,0,1.36)
   B(0,0,.034,trunk,trunk,h*.363,oak)
   B(0,0,.099,trunk*.88,trunk*.87,h*.35,tint(oak,1.154),0,0,.731)
   for(let j=0;j<(close?11:5);j++){
    let a=j*2.399963,dx=cos(a),dz=sin(a)
    overheadBar(dx*trunk*.401,dz*trunk*.4,trunk*.82,dx*trunk*1.67,dz*trunk*1.67,.066,trunk*.16,oak)
    if(close)B(dx*trunk*.547,dz*trunk*.547,vary(.19,.872),.022,.023,vary(.943,2.76),tint(oak,vary(.736,1.26)))
   }
   if(sapling)for(let i=0;i<3;i++){
    let t=i*TAU/3
    overheadBar(.69*sin(t),.69*cos(t),.02,.066*sin(t),.066*cos(t),1.82,.073,0x9e7047)
    B(0,0,1.618+.089*i,trunk+.081,trunk+.08,.064,0x4f5542)
   }
   // The same limb skeleton is visible under the winter canopy.
   let N=sapling?4:7
   for(let j=0;j<N;j++){
    const a=j*TAU/N+vary(-.17,.17),s=sin(a),c=cos(a),base=vary(.202,.332)*h
    const level=h*vary(.517,.697), d=r*vary(.464,.746)
    const u=d*.438*s,w=d*.438*c,y=base+.47*(level-base)
    overheadBar(0,0,base,u,w,y,trunk*.575,oak)
    overheadBar(u,w,y,d*s,d*c,level,trunk*.372,oak)
    for(let k of duo){
     let b=a+vary(.262,.68)*k,rr=vary(.746,1)*r,tip=vary(.692,.861)*h
     const p=rr*sin(b),q=rr*cos(b),t=.65+(k*.121),by=lerp(y,level,t)
     overheadBar(lerp(u,d*s,t),lerp(w,d*c,t),by,p,q,tip,trunk*.183,oak)
     const branch=sin(2.954*j+k*1.6+x)*.076, y1=tip+h*(.117+branch*.54)
     const p1=p*(.89+branch),q1=q*(.941-branch)
     overheadBar(p,q,tip,p1,q1,y1,trunk*.118,tint(oak,.936))
     // Slender fork tips remain after leaf fall. Avoid one conical silhouette.
     const reach=b+k*(1.47+branch)
     overheadBar(p1,q1,y1,p1+r*.193*cos(reach),q1+r*.222*sin(reach),y1+.052*h,trunk*.058,oak)
     overheadBar(p,q,tip,p+r*.138*sin(b+.113),q+r*.182*cos(b+.113),tip+h*(.081-branch*.264),trunk*.092,tint(oak,.877))
     if(close||j%2===0)overheadBar(p1,q1,y1,p1+r*.173*cos(reach*.83),q1-r*.175*sin(reach*.83),y1+.093*h,trunk*.046,oak)
     B(p*.942,q*.942,tip-h*.071,r*.409,r*.389,.164*h,tint(0xe5ebdf,vary(.856,1.052)),65,v,b)
     B(p,q,tip-.14*h,r*.37,r*.314,.119*h,0xbcbfbc,65,v,b-.4)
    }
    B(d*s,d*c,level-.046*h,r*.868,r*.757,h*.277,0xc8cbbf,65,v,a)
    B(d*.72*s,d*.72*c,level+.091*h,r*.744,r*.82,.174*h,0xe8e5d8,65,v,a+.12)
    overheadBar(d*s,d*c,level,d*.483*s,d*.487*c,h*.886,trunk*.165,oak)
   }
   B(0,0,h*.562,r*1.112,r*1.141,h*.355,0xd7d9c3,65,v)
   B(0,0,h*.829,r*.787,r*.87,h*.186,0xe7ead9,65,v,.366)
  })
  record(x,start,shade,fall)
 }
 for(const p of [[1202.174,465.886,11.424],[1192.291,466.079,10.246],[1206.092,447.639,9.712],[1207.088,455.381,9.119],[1166.732,466.476,10.458],[1146.413,469.896,10.227],[1131.587,471.271,10.015],[1125.882,472.255,9.858],[1110.493,475.122,10.012],[1221.186,453.671,10.721],[1224.128,460.879,8.227],[1232.14,480.332,9.646],[1220.432,510.851,9.617],[1220.756,503.366,10.635],[1207.08,482.372,9.456],[1206.738,491.881,9.726],[1206.299,500.741,10.27],[1205.58,509.119,9.13]])plane(...p)
 for(let x of [1112.623,1120.607,1128.436,1136.246,1144.191,1173.725,1181.331,1188.493,1195.853,1203.266]){
  let z=473.27+max(0,1164.3-x)*.159-min(2.074,max(0,x-1164.3)*.0839)
  plane(x,z+6.279,10.236+sin(x*2.013)*.96)
 }
 for(let p of [[1211.288,396.412,7.48],[1210.752,407.898,7.661],[1210.167,415.719,8.222],[1209.814,423.224,7.224],[1209.337,431.344,7.97],[1209.184,439.446,6.617]])plane(...p,true)
 for(let [x,z,h] of [[1173.914,454.055,9.06],[1180.27,459.776,9.132],[1182.1,466.18,10.747],[1176.63,465.139,8.827],[1162.726,467.314,8.321],[1139.073,469.491,7.852],[1117.423,473.285,8.646],[1229.917,449.539,7.745],[1224.64,497.815,8.757],[1221.693,493.729,8.332],[1235.67,482.375,8.387],[1243.762,483.611,7.864],[1234.162,441.461,9.121],[1227.82,437.586,7.342],[1225.73,412.748,8.686],[1240.42,417.7,7.29]]){
  const start=boxes.length,shade=shadows.length,fall=current.leafSites.length
  jwPlazaTree(x,z,.013,h,h*.259,pick([.233,.358,.395,.725,.788]))
  record(x,start,shade,fall)
 }
 for(let [x,z] of [[1221.622,491.567],[1234.047,480.772],[1207.682,436.522],[1207.972,412.043],[1204.805,442.241],[1137.604,470.318],[1123.024,472.927],[1185.235,466.051],[1162.805,388.126],[1212.334,398.037],[1197.6,387.428],[1178.673,386.283],[1161.646,467.451]]){
  const steel=0x647378
  B(x,z,.03,.266,.266,.339,0x959890)
  B(x,z,.152,.173,.173,1.224,steel)
  B(x,z,.78,.109,.109,3.35,0x8f9c99)
  for(let i=0;i<3;i++)overheadBar(x,z,3.412,x+.369*sin(i*TAU/3),z+.369*cos(i*TAU/3),4.073,.045,steel)
  B(x,z,4.02,.591,.591,.067,0xffe8b7,4,.794)
  B(x,z,4.086,.636,.636,.116,steel)
  B(x,z,4.2,.394,.394,.039,0x829094)
  lamps.push([x,4.037,z,5.772])
 }
 for(let [a,b,c,d] of [[1180.581,448.076,1180.688,461.483],[1232.711,482.908,1231.591,485.903]]){
  let N=ceil(hypot(d-b,c-a)/.405)
  for(let i=0;i<N;i++){
   let x=lerp(a,c,i/N),z=lerp(b,d,i/N),h=.433+.096*sin(i*3.756)
   B(x,z,.053,.722,.729,h,i%3?0x556932:0x40522e,2)
   B(x-.082,z,h,.466,.453,.087,0x687a37,2)
   soft(x,z,1.081,.927)
  }
 }
 at(1155.173,458.07,8*rad,()=>{
  // A low crescent of yellow flowers with red tips.
  for(let i=0;i<49;i++){
   let x=(i/48-.5)*16.299,z=.023*x*x
   B(x,z,.009,.474,1.436,.062,0x634a37,0,0,-.046*x)
   for(let j=-1;j<=1;j++){
    let h=vary(.187,.378),u=x+vary(-.109,.109),v=z+.416*j+vary(-.147,.147)
    B(u,v,.04,.547,.518,h,abs(x)>5.711?0x643f34:j?0x5e782d:0x658636,2)
    for(let k=0;k<3;k++) B(u+vary(-.21,.21),v+vary(-.19,.19),h+.009,.143,.137,vary(.072,.135),abs(x)>5.711?k===1?0xad3e36:0x963c2f:k===1?0xffb619:0xffd12f,0)
   }
  }
 })
 // The 4.81 m gap in the terrace rail meets the limestone pads and a short
 // row of flush edge stones. End the paving at the lip of the carriageway.
 B(1198.014,464.371,.006,5.062,5.36,.052,0xb9ae9e,12,-1.91)
 for(let i=0;i<10;i++){
  const x=1195.745+.505*i
  B(x,467.039-.017*(x-1198),.006,.498,.209,.042,i%3?0xc6b9a5:0xb6a999,12)
  B(x,461.782-.01414*(i-4)*.505,.045,.498,.22,.041,0xc4b6a1,12,0,.01414)
 }
 // Interlocking rubber sections sit between the last dash and the stop bar.
 at(1214.499,457.23,-3.542*rad,()=>{
  B(0,0,.002,7.046,.31,.014,0x555650)
  for(let j=-24;j<=24;j++)B(j*.144,0,.015,.098,.291,.016,j%2?0x82817a:0x787771)
 })
 at(1205.66,471.44,2.618*rad,()=>{
  B(0,0,.002,.466,7.399,.043,0x3f3e3b)
  for(let j=-9;j<=9;j++){
   const t=j*.381
   B(0,t,.043,.369,.365,.034,j%2?0xffbe39:0x2a2e35,6)
   B(.081,t,.077,.05,.061,.012,0xd1b785,6)
  }
 })
 for(let [x,z] of [[1213.655,471.846],[1201.557,472.113],[1217.819,427.557]]){
  disc(x,z,.012,.334,.019,0x77736a,0,8)
  disc(x,z,.03,.291,.014,0x4a5351,0,8)
  for(let j=-3;j<=3;j++)B(x,z+.064*j,.043,.512-.044*abs(j),.018,.004,0x6f736d)
 }
 seed=old
}
