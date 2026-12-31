// Split-ring luminaires along the research drives. A continuous steel
// collar carries two cantilevers. Only their lower diffusers emit light.
function jwSplitLantern(x,z,a,base=.09,pool=5.51){
 at(x,z,a,()=>{
  const steel=0x9ca9ab,body=0xc5cdcc,rim=0x545f60
  B(0,0,-.104,.357,.357,.177,0x91928c,6)
  B(0,0,.073,.301,.301,.026,steel,6)
  for(let i of duo)for(let j of duo)B(.118*i,.118*j,.099,.029,.029,.036,0x616663,6)
  B(0,0,.098,.194,.194,.829,steel,6)
  B(0,0,.927,.214,.214,.058,body,6)
  B(0,0,.985,.164,.164,.049,steel,6)
  B(0,0,1.034,.112,.112,2.663,body,6)
  B(0,0,3.697,.147,.147,.123,rim,6)
  for(let s of duo){
   overheadBar(0,0,3.765,s*.235,0,4.062,.061,rim)
   const mid=s*H
   ring(0,0,4.05,.342,.135,.066,rim,6,5,mid-1.323,mid+1.323)
   ring(0,0,4.023,.343,.101,.027,0xffebc9,4,5,mid-1.306,mid+1.306)
  }
  B(0,.099,.326,.102,.024,.262,0x7a8887,6)
  lamps.push([X,Y+4.034,Z,pool])
  soft(0,0,.56,.56)
 },base)
}

// Roadside planting, groves and lake banks. No random sequence depends on an earlier building.
function jwGarden(){
 const prior=seed
 seed=231196
 const cell=14,index=new Map(),near=(x,z)=>floor(x/cell)+floor(z/cell)*2048
 function cache(x,z,w,d,c=1,s=0,round=false){
  const sx=w*abs(c)+d*abs(s)+6,sz=w*abs(s)+d*abs(c)+6,rec={x,z,w,d,c,s,round}
  for(let i=floor((x-sx)/cell);i<=floor((x+sx)/cell);i++)for(let j=floor((z-sz)/cell);j<=floor((z+sz)/cell);j++){
   let k=i+j*2048
   if(!index.has(k))index.set(k,[])
   index.get(k).push(rec)
  }
 }
 function free(x,z,r){
  let a=index.get(near(x,z))
  if(a)for(let m of a){
   let u=x-m.x,v=z-m.z
   if(m.round?u*u+v*v<(m.w+r)**2:abs(u*m.c-v*m.s)<m.w+r&&abs(u*m.s+v*m.c)<m.d+r)return false
  }
  return true
 }
 // Express centre north of Gate 2, charging bays and sorting kiosks.
 // Register their footprints before planting, as the final survey runs later.
 for(const [x,z,w,d,a] of [
  [1310.32,456.3,4.38,2.96,-13],[1310.53,459.64,3.26,1.55,-13],
  [977.79,245.68,3.67,1.58,-49],[398.3,917.32,3.7,1.76,150.634],
  [293.22,843.4,2.06,1.03,-121.916],[381.16,839.035,1.88,.99,105.46]
 ])reserve(x,z,w*2,d*2,a*rad)
 // Recessed pickup bays beside the gate, before trees and grass grading.
 reserve(1335.832,476.818,3.14,1.151,70*rad)
 reserve(992.54,199.17,3.755,2.349,162*rad)
 reserve(442.39,897.40,3.227,7.948,60.634*rad)
 reserve(377.394,927.771,2.74,1.014,150.634*rad)
 // Dormitory exercise bays and garden notice case.
 for(const [x,z,w,d,a] of [
  [932.5842,312.7128,5.33,2.44,49],[937.111,305.7828,1.87,.457,49],
  [353.1385,849.1281,5.32,2.44,-29.366],[364.4916,854.564,6.68,6.13,-29.366]
 ])reserve(x,z,w,d,a*rad)
 for(let row of blocks)cache(...row)
 for(let [x,z,r] of busy)cache(x,z,r,r,1,0,true)
 for(let p of spots){
  let [x,z,tx,tz]=p.view
  cache(x,z,1.7,1.7)
  let length=min(26,hypot(x-tx,z-tz)),a=atan2(tx-x,tz-z)
  cache(x+.5*length*sin(a),z+.5*length*cos(a),.96,.51*length,cos(a),sin(a))
 }
 // Preserve the sight lines of survey cameras at the science buildings as well.
 for(const key of ['15-plaza','13-arcade','13-crown','13-columns','13-glass','16-stone']){
  const {x,z,yaw:a}=viewStation(key),[u,v]=viewsJW[key][1],len=hypot(u-x,v-z)
  cache((x+u)*.5,(z+v)*.5,1.83,len*.5+1.41,cos(-a),sin(-a))
 }
 // The shuttle stop shares a paved forecourt with the two crossings.
 cache(849.72,711.02,13.61,6.17,1,0)
 cache(856.81,721.04,4.88,11.93,cos(.179),-sin(.179))
 cache(848.56,718.33,3.9,3.6,1,0)
 // Keep the designed avenues, but don't seed extra trees between a lens and its subject.
 for(const key in viewsJW){
  const {x,z,y,yaw:a}=viewStation(key)
  if(y>13)continue
  const [u,v]=viewsJW[key][1],len=min(16.5,hypot(u-x,v-z)*.79)
  cache(x+sin(a)*len*.5,z-cos(a)*len*.5,1.27,len*.5+1.63,cos(a),-sin(a))
 }
 cache(1081.9656,744.8873,22,29,cos(57.892*rad),sin(57.892*rad))
 for(let j=0;j<boxes.length;j+=11){
  let x=boxes[j],z=boxes[j+1],w=boxes[j+3]*.5,d=boxes[j+4]*.5,h=boxes[j+5],top=boxes[j+2]+h*.5
  if(top>.47&&top-h<6.7&&w+d>1.3&&w*d>.086)cache(x,z,w,d,cos(boxes[j+9]),sin(boxes[j+9]))
 }
 // Protect meadow and equipment court. The wild area south of the library is intentionally open.
 // Keep the lotus-pool sightline to the distant clock tower.
 cache(877.75,732,1.30,19.7,cos(.083),sin(.083))
 cache(918,642,30.57,30.57,1,0,true)
 // Reserve the curved shuttle arcade corner and its curb approach.
 cache(852.5,714.0,7.2,7.2,1,0,true)
 cache(856.8,722.2,6.4,6.4,1,0,true)
 cache(845.5,710.2,6.2,6.2,1,0,true)
 cache(876.6,695.0,2.4,2.4,1,0,true)
 // Reserve Wave 3.5 landmarks: Black Swan Habitat, Treehouse Pods, Library letter benches,
 // Tan Jiazhen bust.
 cache(1198.5,632.0,4.6,4.0,1,0,true)
 cache(1142.0,581.5,3.2,3.2,1,0,true)
 cache(923.5,797.5,3.2,3.2,1,0,true)
 cache(1003.8,631.5,5.5,9.5,cos(18*rad),sin(18*rad))
 cache(990.5,386.5,2.6,2.6,1,0,true)
 // Reserve Wave 4 landmarks: Wu Zhengkai memorial, Motto boulder, Track dugouts/scoreboard/fitness
 cache(926.5,763.5,3.2,3.2,1,0,true)
 cache(878.5,760.5,3.2,2.2,1,0,true)
 cache(672.6,818.0,2.8,2.8,1,0,true)
 cache(676.0,834.0,2.8,2.8,1,0,true)
 cache(673.2,844.5,3.4,2.2,1,0,true)
 cache(692.0,869.5,3.8,2.0,cos(18*rad),sin(18*rad))
 cache(673.2,809.5,2.4,2.4,1,0,true)
 // Reserve Wave 5 dining patios, dorm fitness, village ping-pong & courtyard fixtures
 cache(756.5,726.0,6.5,4.2,cos(35*rad),sin(35*rad))
 cache(877.0,367.0,5.2,3.5,cos(49*rad),sin(49*rad))
 // Reserve Wave 7: Env tensile umbrellas and Law stele
 cache(1265.0,530.0,3.0,3.0,1,0,true)
 cache(1277.5,532.5,3.0,3.0,1,0,true)
 cache(898.5,637.5,1.8,1.2,1,0,true)
 // Open bank seen across the boulder on the winter walk. The only trees
 // here are the aligned dawn redwoods surveyed on the actual bank.
 cache(785.9,990.57,12.73,13.39,1,0)
 cache(785.27,1009.94,11.43,11.526,1,0)
 cache(706,1073,109,28,cos(.046),-sin(.046))
 // The open lawn has two planted rows at the street, with a low flower border.
 // A procedural second layer here would put trees in the paved walk or through it.
 cache(1166.8,423.6,40.8,36.1,cos(.074),sin(.074))
 cache(1166.9,465.27,48.6,3.17,cos(.082),sin(.082))
 cache(1097,353,33.7,22,cos(.26),sin(.26))
 // The inner court is planted as part of its own paving pass.
 cache(1156.231,517.581,3.824,7.061,cos(7.073*rad),sin(7.073*rad))
 for(let [x,z,h] of current.jwPlanters){
  if(h===1.75){
   jwBoxwood(x,z,.136,.999,1.189)
   // Keep the other rows deterministic when replacing the old four-tier sapling.
   ran();ran();ran();treeCount++
  }else tree(x,z,h,.248+ran()*.05,{trunk:.69,crown:.762,planted:true})
 }
 const handcrafted=typeof jwGinkgo==='function'
 if(handcrafted)jwGinkgo()
 for(let [x,z,h] of current.jwAvenueTrees||[]){
  // Consume the original avenue tree's random sequence, so the replacement
  // doesn't relocate unrelated plantings around the rest of the campus.
  if(handcrafted){for(let j=0;j<(h>11?16:12);j++)ran()}
  else tree(x,z,h,ran()<.75?.578:.643,{trunk:.66,crown:.86,planted:true})
  cache(x,z,2,2,1,0,true)
 }
 // Tree variants are derived from the peg position. Skipping one for a new
 // shop or an open view must not move every subsequent tree on the island.
 const altPalette=[.13,.19,.248,.309,.392,.54,.671,.759,.861,.965]
 function planted(x,z,h,t=null,trim=false,junction=false){
  const sz=.244*h,pad=trim?.98:clamp(sz*.544,.55,1.96)
  if(!onCampus(x,z)||!jwGrass(x,z,pad)||jwWater(x,z,.31)||!free(x,z,sz*.897))return false
  const next=seed
  seed=(Math.imul(round(x*61),2654435761)^Math.imul(round(z*61),1597334677))>>>0
  const o={trunk:.626,crown:trim?.87:1,planted:true}
  if(t==null)t=ran()<.18?.061:pick(altPalette)
  tree(x,z,h,t+vary(0,.039),o)
  cache(x,z,trim?sz*.79:sz,sz,1,0,true)
  if(h>8.2&&ran()>.78){
   let col=0x604b30,k=h*.17
   for(let i of duo)overheadBar(x,z,h*.246,x+i*k,z+k*i*.71,h*.497,.168,col)
  }
  seed=next
  return true
 }
 const pegs=[]
 function lantern(x,z,rot){
  if(!onCampus(x,z)||!jwGrass(x,z,.244)||!free(x,z,.573))return
  // Reserve the planting space at the survey peg before resolving
  // the finished footway. The seeded planting order stays unchanged.
  cache(x,z,1.05,1.05,1,0,true)
  for(const [u,v,p,q] of returns)if(abs(u-x)<.12&&abs(v-z)<.12){
   x=p;z=q;break
  }
  pegs.push([x,z,rot])
 }
 // Move bases behind the lowered crossings, the north drive and the
 // garden parking bays. The last peg avoids the tree well by the glasshouse.
 const returns=[
  [690.27,729.36,690.5,727.86],[695.52,700.31,695.28,702.71],
  [1004.72,227.56,1005.68,226.36],[1097.5,495.85,1097.98,497.41],
  [1247.31,567.73,1247.08,568.956],[827.53,456.46,828.61,455.38]
 ]
 current.roadLanterns=pegs
 // Set lamps first, leaving the shafts visible under tree canopies.
 for(let row of roads)if(row.type>=1&&!row.deck){
  const side=pick(duo)
  jwPathSample(row.ps,row.w>8?33.32:29,(x,z,dx,dz,i)=>{
   const step=side*(row.w*.5+(row.type===2?3.39:1.897))
   lantern(x+dz*step,z-dx*step,atan2(dx,dz))
  })
 }
 for(let row of roads)if(!row.deck){
  let wide=row.type>=1,gap=wide?9.66:13.34,tag=pick([.26,.31,.34,.59,.789,.21,.56,.15,.28])
  for(let s of duo){
   jwPathSample(row.ps,gap,(x,z,dx,dz,i)=>{
    if(!wide&&ran()<.44)return
    let pad=s*(row.w*.5+(row.type===2?4.73:wide?2.98:3.6)+vary(-.29,.33))
    let h=wide?vary(8.053,11.746):vary(5.387,8.57)
    planted(x+dz*pad,z-dx*pad,h,ran()>.69?null:tag,true)
   })
  }
 }
 // Sample the original pegs so a bank repair does not shift every tree
 // downstream. planted() tests grass and water on the corrected terrain.
 for(let ring of jwSurvey.rings){
  jwPathSample(jwClosed(ring),7.58,(x,z,dx,dz,k)=>{
   const a=ran()*3,b=pick([.31,.19,.32,.421,.21,.16,.085])
   const height=vary(6.55,11.69)
   for(let s of duo){
    let l=s*(4.65+a)
    if(planted(x+dz*l,z-dx*l,height,b,true))break
   }
  })
 }
 // Pockets of deciduous colour contrast with deep-green evergreens on the western river.
 const copses=[[716,412,32,225,.24],[840,513,71,112,.383],[572,657,39,222,.32],[507,887,31,109,.16],[744,808,36,52,.942],[847,822,36,67,.192],[942,773,69,63,.24],[996,807,52,56,.835],[965,929,42,110,.421],[850,967,33,68,.754],[753,1110,162,46,.28],[523,1113,144,38,.883],[640,1016,56,36,.234],[1172,645,59,86,.208],[1246,579,76,40,.967],[1210,253,156,41,.206],[1160,197,152,42,.234],[911,185,63,65,.202],[814,319,57,125,.27],[442,776,74,51,.314],[247,853,98,98,.176]]
 for(let [x,z,w,d,t] of copses){
  for(let i=0;i<w*d/45;i++){
   let a=ran()*TAU,r=sqrt(ran())
   planted(x+w*r*cos(a),z+d*r*sin(a),vary(7.193,13.95),ran()<.7?t:null)
  }
 }
 // Keep the middle of the sports green open. Irregular clusters follow the canopy in the plan.
 for(let i=0;i<16591&&treeCount<5580;i++){
  let x=vary(136,1526),z=vary(55,1288)
  if(!onCampus(x,z)||!jwGrass(x,z))continue
  if(((x-799)/36)**2+((z-804)/74)**2<1||hypot(x-969,z-855)<30||x>1124&&x<1216&&z>383&&z<465)continue
  let falloff=sin(x*.073+cos(z*.104)*.56)+sin(z*.091+x*.03)+cos(x*.132-z*.076)
  if(falloff<-.987&&ran()<.897)continue
  planted(x,z,vary(5.18,11.62),ran()<.437?.258+ran()*.214:null)
 }
 // bush() has a second lobe offset towards the west. Keep its actual
 // footprint and a hand-width margin off the stone, including mixed edges.
 const deferred=[]
 function vergeFree(x,z,r){
  const test=current.gardenCover
  if(!test)return true
  for(let i=0;i<=5;i++)for(let j=0;j<=5;j++){
   const u=x+r*(.221*i-.66),v=z+r*(.213*j-.5)
   if(test(u,v,.135)<0)return false
  }
  return true
 }
 for(let i=0;i<3315;i++){
  let x=vary(130,1512),z=vary(63,1282)
  if(!jwGrass(x,z,.944)||!onCampus(x,z)||!free(x,z,1.61))continue
  const r=vary(1.56,3.087)
  const next=seed,color=pick([0x698e40,0x557f3e,0xa4bd48,0x6e9741,0x34764e,0x6a9136])
  if(vergeFree(x,z,r)){
   if(!jwEnvironmentOpenLawn(x,z))bush(x,z,r,color)
  }
  else deferred.push([x,z,r,color])
  seed=next
  cache(x,z,r*.52,r*.51)
 }
 // Replant displaced shrubs last so one changed verge cannot shift all
 // later clusters. Keep the original no-plant masks and camera sight lines.
 for(const [x,z,r,color] of deferred)for(let i=0;i<32;i++){
  const a=x+z+i*2.399963,d=r*1.32+.134*i,u=x+d*cos(a),v=z+d*sin(a)
  if(!onCampus(u,v)||!jwGrass(u,v,.81*r)||!free(u,v,.71*r)||!vergeFree(u,v,r))continue
  bush(u,v,r,color)
  cache(u,v,r*.66,r*.57)
  break
 }
 seed=prior
}
