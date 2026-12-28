// Shaohua Avenue uses the survey pegs already laid out by jwShaohua.
// The bare trunks, branch forks and leaf sprays share their endpoints.
// Material 65 lets both the scene and the shadow pass shed just the foliage.
function jwGinkgo(){
 const trees=current.jwAvenueTrees
 if(!trees?.length)return
 const [x0,z0,angle]=jwGates[0],turn=angle*rad
 const local=(x,z)=>jwLocal(x,z,x0,z0,-angle)
 const poles=[]
 for(let [x,y,z] of lamps){
  if(abs(y-4.21)>.001)continue
  const [u,v]=local(x,z)
  if(abs(abs(u)-5.863)<.01&&v< -10&&v> -153)poles.push([u,v])
 }
 const east=[-18.051,-36.136,-54.157,-72.178,-89.631,-119.921,-139.166]
 const lights=poles.concat(east.map(z=>[12.521,z]))
 // Keep the leader, forks and leaf pairs together as detail changes.
 // The temporary indices follow the original block offsets until batching.
 const frame=current.avenueFrame={start:boxes.length,levels:[],tips:[]}
 function mark(level,root){
  const i=(boxes.length-frame.start)/11
  frame.levels[i]=level
  if(root)frame.tips[i]=[...dot(root[0],root[1]),Y+root[2]]
 }
 function plant(u,v,h){
  const inner=abs(u)<9,bank=u>11
  // Local seed protects the other plantings when an individual tree changes.
  let state=(Math.imul(round(u*978),215179)^Math.imul(round(v*500),485111))>>>0
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const phase=TAU*rand(),diameter=.199+.018*(h-8)+.039*rand()
  const radius=inner?1.827+.335*rand():bank?1.967:2.331+.144*cos(v)
  jwFallSite(...dot(0,0),radius,.659,'ginkgo')
  const y=inner?.136:bank?.15:.043
  const bark=rand()>.53?0x685447:0x65574e
  const hue=.582+.145*rand()**1.66
  const near=lights.filter(([x,z])=>hypot(x-u,z-v)<4.15).map(([x,z])=>[x-u,z-v])
  const close=(x,z,dx,dz)=>near.some(([a,b])=>abs(x-a)<dx+.365&&abs(z-b)<dz+.366)
  const limb=(a,b,w,c=bark,level=2)=>{
   mark(level)
   overheadBar(...a,...b,w,c)
  }
  function spray(x,z,base,w,d,height,facing,shade,tone,root,level){
   const dx=.5*(w*abs(cos(facing))+d*abs(sin(facing)))
   const dz=.5*(d*abs(cos(facing))+w*abs(sin(facing)))
   if(base<4.474&&close(x,z,dx,dz))base=4.474
   // Keep an unobstructed channel along the centre, even at full leaf.
   if(inner&&abs(u+x)<4.339+dx)x=Math.sign(u)*(4.339+dx)-u
   mark(level,root)
   B(x,z,base,w,d,height,tint(0xfbfdf8,shade),65,clamp(tone,.579,.751),facing)
  }
  const trunk=(t)=>[.296*max(0,t-.25)*cos(phase),.275*max(0,t-.25)*sin(phase),y+h*t]
  // The first piece also supplies a narrow collision volume. The sloped
  // timber above the pedestrian's head tapers to a single leader.
  mark(0)
  B(0,0,.017,diameter,diameter,y+h*.324-.017,bark,0,0,.187*sin(phase))
  B(0,0,y-.005,diameter*1.275,diameter*1.244,.213,tint(bark,.761),0,0,.177)
  limb(trunk(.303),trunk(.569),diameter*.69,tint(bark,.925),0)
  limb(trunk(.569),trunk(.778),diameter*.466,bark,0)
  limb(trunk(.778),trunk(.934),diameter*.226,tint(bark,.903),0)
  for(let i=0;i<5;i++){
   let a=phase+i*TAU/5,r=.251+.096*rand()
   limb([r*cos(a),r*sin(a),y+.026],[.049*cos(a),.049*sin(a),y+.253+rand()*.17],.066+.026*rand(),tint(bark,.65+.203*rand()))
  }
  if(!inner&&!bank)B(0,0,.004,.771,.793,.041,0x534536,6,0,phase)
  B(0,0,y-.004,.678,.599,.019,0x4c392c,6,0,phase)
  soft(0,0,radius*1.635,radius*1.588,phase,.293)
  soft(0,0,.593,.627,0,.875)

  // Low spreading limbs, a crown of narrower fans, then upright tips.
  // Split into two forks per tier to leave pockets of sky between them.
  const count=inner?12:10
  for(let j=0;j<count;j++){
   const t=j/(count-1),a=phase+j*2.399+.229*sin(j*8.17+phase)
   const slope=.114*rand()-.062,r=radius*(.803+.377*rand())*(1-.572*t*t)
   const start=trunk(.281+.424*t+.023*sin(phase))
   const head=y+h*(.46+.409*t+slope)
   const branch=(az,len,alt)=>{
    const x=r*len*cos(az),z=r*len*sin(az)
    const limit=(close(x,z,.95,.89)?4.916:3.674)+.131*sin(a+az)
    return [x,z,max(alt,limit)]
   }
   const tip=branch(a+.096,.919,head)
   const side=branch(a+(j%2?-.513:.543),.867,head+h*(.086*rand()-.029))
   const mid=[cos(a)*r*.48,sin(a)*r*.48,lerp(start[2],tip[2],.528)]
   // Three low forks keep the aerial silhouette broad.
   // Keep their companion shoots at medium distance.
   const tier=j<3?0:1,sideTier=j<4?1:2
   limb(start,mid,.067-.035*t,bark,tier)
   limb(mid,tip,.045-.024*t,tint(bark,.936),tier)
   limb(mid,side,.031-.014*t,tint(bark,.835),sideTier)
   const f=(.953+.157*rand())*clamp(h/8.532,.903,1.166)*(1-.26*t)
   const tinting=hue+.035*(.561-t)+.034*(rand()-.5)
   const bright=.867+.129*t+.086*rand()
   const spin=-a+.268*sin(phase+j)
   const tipX=tip[0]+.316*cos(a+.327),tipZ=tip[1]+.316*sin(a+.327)
   // Step apart the main spray and the upward-facing twig. The lower
   // forks stay visible from underneath, especially on the bare winter trees.
   // The lower spray can be raised above a lantern. Keep its support.
   if(j<5||j%2===0)limb(mid.map((m,i)=>lerp(m,tip[i],.671)),
    [tipX,tipZ,tip[2]+f*(.558+.243*sin(phase+1.566*j))],.024-.009*t,tint(bark,.843),near.length&&tip[2]-.136<4.474?tier:2)
   spray(tip[0],tip[1],tip[2]-.136,1.128*f,1.618*f,(.793+.126*sin(a))*f,spin,bright,tinting,tip,tier)
   spray(side[0],side[1],side[2]-.081,.903*f,1.059*f,.637*f,spin+.689,bright-.059,tinting+.027,side,sideTier)
   spray(tipX,tipZ,tip[2]+.393*f,.797*f,.993*f,.652*f,spin-.374,bright+.102,tinting-.032,tip,tier)
   if(inner&&j%2===0){
    const az=a+.709
    spray(side[0]+.427*cos(az),side[1]+.427*sin(az),side[2]+.36*f,.688*f,.596*f,.437*f,spin,bright+.084,tinting-.021,side,2)
   }
  }
  // Interior and summit sprays join the tall forks. Their larger central
  // blocks keep the tree line legible in the far aerial level of detail.
  const hscale=h*.119
  for(let j=0;j<3;j++){
   let p=trunk(.549+j*.136),r=1.857-.16*j
   spray(p[0],p[1],p[2],r,r*.938,1.601*hscale,phase+j*.78,.783+j*.074,hue+.01,p,0)
  }
  const top=trunk(.927)
  spray(top[0],top[1],top[2],.739,.869,h*.091,.74+phase,1,hue-.043,top,0)
  for(let j of duo){
   let a=phase+j*1.57
   limb(trunk(.817),[top[0]+.457*cos(a),top[1]+.457*sin(a),y+.943*h],.027)
  }
 }
 for(const [x,z,h] of trees){
  const [u,v]=local(x,z)
  busy.push([x,z,.199*h])
  treeCount++
  at(x,z,turn,()=>plant(u,v,h))
 }
 frame.end=boxes.length
 at(x0,z0,turn,()=>{
  // Bolt plates and split collars around the existing lantern and flag
  // shafts. Dress the cross arms without covering the two cloth banners.
  for(let s of duo){
   const row=poles.filter(([x])=>x*s>0).sort((a,b)=>b[1]-a[1])
   for(let [i,[x,z]] of row.entries()){
    B(x,z,.119,.344,.336,.041,0x58594f,6)
    B(x,z,.16,.268,.268,.042,0x727970,6)
    B(x,z,.684,.253,.253,.021,0x546160,6)
    B(x,z,1.47,.178,.18,.046,0xa1aaa8,6)
    B(x,z,4.069,.289,.273,.051,0x6e7c7b,6)
    B(x,z,4.105,.394,.394,.014,0xffeac0,4)
    B(x,z,4.319,.414,.414,.056,0x535959,6)
    for(let e of duo){
     B(x+e*.138,z+.132,.159,.031,.028,.023,0xb3b8b3,6)
     if(i%2!==1)continue
     B(x+e*.608,z,3.433,.052,.052,.052,0xb7bdb6,6)
     B(x+e*.314,z,2.716,.48,.02,.019,e*s<0?0x731d24:0x1c2e44,6)
    }
   }
   // Ends of the planting beds are set back from each crosswalk. Tuck
   // the drain up against the cut kerb, clear of the gravel strip.
   const cuts=[-9.985,-24.891,-42.912,-60.933,-78.954,-96.975,-114.996,-133.017,-152.126]
   for(let j=0;j<8;j++){
    const a=cuts[j]-(j===0?1.067:2.127),b=cuts[j+1]+(j===7?2.473:2.051)
    const z=(a+b)*.5
    B(s*5.123,z,.104,.024,a-b,.036,0x635a4d,6)
    for(let end of [a+.088,b-.088])B(s*7.199,end,.101,4.431,.035,.023,0x736b5e,6)
   }
  }
  // Cable loops and service boxes face the pedestrian side of the lake.
  for(const z of east){
   const u=12.521
   for(let [base,w,h] of [[.143,.286,.045],[1.165,.236,.043],[1.25,.191,.067],[1.316,.157,.051]])B(u,z,base,w,w,h,0x939d9b,6)
   B(u-.168,z,3.506,.276,.064,.043,0x99a39c,6)
   for(let i=0;i<4;i++)B(u-.342,z+.091,3.407+i*.044,.072,.013,.011,0x6e7470,6)
   for(let i=0;i<4;i++){
    const p=k=>[u-.349+k*.087,z,3.235+.012*k-.172*sin(PI*k/4)]
    overheadBar(...p(i),...p(i+1),.014,0x333738)
   }
  }
 })
}
