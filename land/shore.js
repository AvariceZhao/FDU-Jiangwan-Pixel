// The pond, tree island, moon lake stone and furniture use the positions
// of the corresponding Jiangwan survey objects. All levels are in metres.
function jiangwanShore(){
 const oldSeed=seed
 seed=7771539
 const rnd=ran,one=pick,pond=jwLotusY,gym=[715.015,897.617,-1.524]
 // Keep sightlines open from the grass, including in summer.
 for(const [x,z,w,d,a] of [[884.9,811.85,6.8,3.9,11],[897.83,740,7,3.3,2],[914.85,774.59,3.8,6.3,-21],[735.96,962.62,8.7,7,-5]])reserve(x,z,w,d,a*jwDegree)

 // Each scrolled leaf is cut along one radius, lifted at the edge and
 // carried by its own stalk. Keep the near leaves off the lotus corollas.
 const greens=[0x618638,0x698c38,0x52793c,0x337353,0x417947,0x7b983e,0x85973b,0x556a36]
 const stages=[[],[],[],[]]
 // Use the same rhizomes in all four seasons. A local phase leaves the
 // surveyed summer flower centres and the rest of the shoreline intact.
 const randomPhase=(x,z)=>((Math.imul(round(173*x),214807) ^ Math.imul(round(157*z),13427047))>>>0)/4294967296
 function piece(q,x,z,y,w,d,h,c,pitch=0,a=0){
  const [u,v]=dot(x,z)
  // The brace matrix handles both drooping and rising solid pieces.
  stages[q].push(u,v,pond+y,w,d,h,c,pitch?overheadSteel:77,pitch,A+a,part)
 }
 function stalk(q,u,b,v,h,gauge,c){
  piece(q,(u+v)*.5,0,(b+h)*.5,hypot(v-u,h-b)+.005,gauge,gauge,c,atan2(h-b,v-u))
 }
 function relic(x,z,w,h,a,phase){
  // Summer corollas leave a cupped seed head. Some split and collapse
  // into the water; the strongest ones overwinter at a lower angle.
  at(x,z,a,()=>{
   for(let q of [2,3]){
    const dry=q===3
    if(phase>(dry?.56:.953))continue
    const tip=phase<(dry?.155:.748)
    const b=h*(dry?.22+.44*phase:.52+.18*phase),t=h*(dry?.51+.215*phase:.89+.076*phase)
    const dx=h*(dry?.22+.341*phase:.073+.16*phase),p=w*(dry?.348:.39)
    const c=dry?0x755133:0x87612d
    stalk(q,0,-.012,.025,b,.016,c)
    stalk(q,.025,b,dx,t,.013,c)
    if(!tip)continue
    piece(q,dx,0,t+.008,p*1.14,p*1.11,.035,dry?0x59361e:0x715122)
    piece(q,dx,0,t+.031,p*1.87,p*1.61,.029,dry?0x905737:0xa67a39)
    piece(q,dx,0,t+.032,p*1.09,p*1.94,.026,dry?0x895335:0xa07232)
    for(let j=0;j<5;j++){
     let f=j*TAU/5
     piece(q,dx+p*.55*cos(f),p*.51*sin(f),t+.047,.012,.011,.005,dry?0x482813:0x6a471f)
    }
   }
  })
 }
 function pad(x,z,r,rise,raised){
  at(x,z,rnd()*TAU,()=>{
   const c=one(greens),phase=randomPhase(x,z),b=sin(x*18.27+z*.65)
   // A folded pair of tips rises ahead of the first open spring pads.
   if(raised&&phase<.41){
    const h=.097+rise*.32
    stalk(0,0,-.011,.019,h,.011,0x658332)
    stalk(0,.019,h,.031,h+.107,.027,0x7da843)
    stalk(0,.019,h+.011,-.005,h+.094,.021,0xa5c855)
   }
   if(raised&&phase>.54){
    const h=.095+.365*rise
    stalk(3,0,-.012,-.023,h,.014,0x7d5b36)
    stalk(3,-.023,h,-.097,h+.035*b,.012,0x8d6639)
    // A few brittle disks hang from a broken petiole in narrow strips.
    if(b>.26)at(-.097,0,.52*b,()=>{
     for(let j=-1;j<=1;j++){
      const t=h+.035*b,a=j*.971,d=.053+.01*j
      piece(3,d*cos(a),-d*sin(a),t-.029,.132,.047,.012,j?0x86502c:0xa06534,-.553,a)
      if(j!==1)piece(3,2*d*cos(a),-2*d*sin(a),t-.099,.101,.033,.012,0x79502e,-1.43,a)
     }
    })
   }
   for(let q of [0,1,2]){
    const young=q===0,late=q===2
    if(young&&(phase>.592||raised&&phase<.41)||late&&phase<.319&&!raised)continue
    const size=r*(young?.51+.241*phase:late?.648+.283*phase:1)
    const standing=raised&&!young
    const base=standing?rise*(late?.413+.394*phase:1):0
    const h=standing?.014:.013+.148*rise
    const y=standing?base-.004:-.004
    const tone=young?blendColor(c,0x89c84f,.442+.199*b):late?
      blendColor(phase>.54?0xab7733:0x88722e,b<-.29?0x774127:0x6a872a,.473+.287*b):c
    const put=(u,v,t,w,d,g,col,pitch=0,a=0)=>{
     if(q===1)B(u,v,pond+t,w,d,g,col,38,pitch,a)
     else piece(q,u,v,t+g*.5,w,d,g,col,pitch,a)
    }
    if(standing)put(0,0,-.012,.013,.014,base+.016,late?0x756331:0x6c8136)
    const curl=standing?(late?-.368:.286):young?.186:.113
    put(0,0,y,1.085*size,1.042*size,h,tone)
    let n=size>.238?9:7
    for(let i=0;i<n;i++){
     if(i===1&&size>.162||late&&sin(i*5.74+z*2.11)>.81)continue
     const a=i*TAU/n,lift=curl*(.719+.656*sin(a*2+.648*x))
     const span=size*(.762+.097*sin(x*3.442+i*6.876)),w=size*(n>8?.561:.653)
     const fill=tint(tone,.974-.109*cos(a)+(late?.205:.07)*sin(i*8.82))
     put(-size*.579*cos(a),size*.579*sin(a),y+.002+size*.193*lift,span,w,h,fill,-lift,a)
    }
    put(0,0,y+h,.135*size,.147*size,.009,tint(tone,1.44))
    if(size>.26)put(size*.083,-size*.293,y+h*.73+.004,.557*size,.039*size,.008,tint(tone,1.238),-curl*.068,-1.742)
   }
  })
 }
 function blossom(x,z,r,rise,tone,rot,lean,bud){
  const y=pond+rise
  // The measured centres are also used in the wide summer view from shore.
  B(x,z,pond-.012,.014,.014,rise+.018,0x546f31,39)
  at(x,z,rot,()=>{
   const white=tone===0xfff6db
   const flower=bud?.585:1
   B(0,0,y-.023,.599*r,.611*r,.032,0x7e9031,39)
   B(0,0,y,.391*r,.383*r,.562*r,0xd28829,39)
   B(0,0,y+.531*r,.454*r,.457*r,.17*r,0xffcf45,39)
   for(let tier=0;tier<3;tier++){
    const n=[8,7,5][tier]
    for(let i=0;i<n;i++){
     let a=tier*1.287+TAU*i/n,di=.079*cos(i*14+tier*.83+x),lift=lean*cos(a)
     // A square-cut base, an open lip and a pale, raised tip. The small
     // pitch changes keep petals separate around the golden seed head.
     let h=r*(.493+.221*tier+di+lift)*(bud?1.44:1)
     let reach=r*(1.018-.216*tier+di)*flower
     let w=r*(.584-.061*tier)*flower
     let shade=blendColor(white?0xe9d5b1:0xb63464,tone,.617+tier*.107+di)
     let fade=blendColor(white?0xfffcf1:0xfff7e8,tone,.434+.163*cos(a))
     const petal=(d,e,u,t,width,col)=>{
      let theta=atan2(t-e,u-d),m=(d+u)*.5,gauge=.126*r
      B(-m*cos(a),m*sin(a),y+(e+t-gauge)*.5,hypot(u-d,t-e)+.049*r,width,gauge,col,39,-max(.029,theta),a)
     }
     petal(.069*r,.018*r,reach*.743,h*.513,w,shade)
     petal(reach*.701,h*.481,reach*.93,h*.84,w*.74,fade)
     petal(reach*.921,h*.822,reach,h,w*.429,white?0xfff9e9:blendColor(tone,0xe95180,.393))
    }
   }
   for(let i=0;i<8;i++){
    let a=i*PI/4
    B(r*.224*cos(a),r*.224*sin(a),y+r*.411,.082*r,.082*r,.254*r,i%2?0xffdb69:0xfcb520,39)
   }
  })
 }
 const patches=[
  [895.363,771.239,1.13,26],[896.766,777.682,1.331,34],[900.661,778.818,.69,17],[908.764,772.417,.927,25],
  [895.163,748.233,1.377,33],[899.862,745.816,1.534,39],[886.91,805.941,1.583,41],[882.264,802.163,1.686,46],
  [887.591,803.989,.977,16],[909.126,793.101,1.132,27],[909.176,796.11,.747,13],[876.729,770.397,.793,21],[878.846,791.139,1.047,32]
 ]
 function lotus(){
  const s=seed,first=boxes.length
  // Five summer beds have separate bounds. The near flowers should not
  // pull the far bank into the reflection when looking across open water.
  const beds=stages[1]=[[],[],[],[],[]]
  function keep(x,z){
   const group=beds[z<760?0:z>798?1:x<882?2:x>904?3:4]
   for(let j=first;j<boxes.length;j++)group.push(boxes[j])
   boxes.length=first
  }
  let n=7272
  const random=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
  const flowers=[]
  for(const [x,z,count] of [[886.91,805.941,6],[882.264,802.163,7],[887.591,803.989,3],[896.766,777.682,6],[900.66,778.818,3],[909.1,793.101,5],[895.163,748.233,4],[899.862,745.816,6],[908.764,772.417,4],[876.729,770.397,4],[878.846,791.139,6]]){
   for(let j=0;j<count;j++){
    const a=2.399*j+random()*.26,k=.32+sqrt(j/count)*.974
    const X=x+cos(a)*k,Z=z+sin(a)*k,h=.337+random()*.362,w=.094+.065*random()
    const tone=random()<.51?0xfff6db:random()<.44?0xfdaaaf:0xffc4d6
    const rot=random()*6.28,lean=.211*(random()-.5)+.126*(random()-.5)
    if(jwWet(X,Z)&&!jwInside(jwSurvey.isle,X,Z)){
     blossom(X,Z,w,h,tone,rot,lean,j===1)
     keep(X,Z)
     flowers.push([X,Z,h,w])
     relic(X,Z,w,h,rot,randomPhase(X,Z))
    }
   }
  }
  for(const [x,z,r,n] of patches)for(let i=0;i<n;i++){
   const a=2.39996*i+.373*rnd(),k=r*sqrt((i+.52)/n),u=x+k*cos(a),v=z+k*sin(a)
   if(!jwWet(u,v)||jwInside(jwSurvey.isle,u,v))continue
   const raised=i<8&&rnd()>.381,w=.131+.181*rnd()
   let y=raised?.141+rnd()*.247:.014+rnd()*.052
   for(const [b,d,h,r] of flowers)if((u-b)**2+(v-d)**2<(w+r)**2)y=min(y,h-.123)
   pad(u,v,w,y,raised)
   keep(u,v)
  }
  current.pondForms=stages.map((arr,q)=>q===1?arr:[arr])
  // Isolate the pads from all other seed-driven planting on the campus.
  seed=s
 }
 // Outer leaves tilt in alternating directions from a common root.
 // Material 38 turns ochre in autumn, while 39 only flowers in summer.
 function tuft(x,z,y,h,tip,pondEdge=false){
  at(x,z,rnd()*6.28,()=>{
   const c=one([0x849543,0x9ba841,0x65983f,0x678a42,0x6c9e46])
   B(0,0,y,h*.072,h*.063,h*.876,c,38)
   for(const s of [-1,1]){
    const b=h*(.35+rnd()*.359),a=s===1?0:PI
    jwReedBlade(0,0,y,b*1.324,h*.065,.227,a,s===1?0x91a147:0x658b3f)
    jwReedBlade(0,0,y,b*1.069,h*.059,.483,a+1.032,s===1?0xa7b655:c)
   }
   if(tip&&pondEdge){
    // A narrow straw stalk and its faded head remain along the bank.
    const u=.128*h
    stalk(3,0,y-pond,u,h*.867,.018,0x927043)
    stalk(3,u,h*.867,u*1.58,h*1.04,.044,0x9e7645)
    stalk(3,.018,.079,-.096,h*.592,.025,0x917345)
   }
   if(tip){
    B(0,0,y+h*.738,.027,.032,h*.51,0x8e8b38,38)
    B(0,0,y+h*1.143,.073,.079,h*.257,0xb16d37,38)
    B(0,0,y+h*1.391,.041,.04,h*.088,0xeac36d,38)
   }
  })
 }
 function margin(line,isle){
  const dir=isle?-1:1
  jwPathSample(jwClosed(line),isle?.487:.724,(x,z,dx,dz,t)=>{
   let a=atan2(-dz,dx),u=-dir*dz,v=dir*dx
   const d=isle?.223+rnd()*.16:.335+rnd()*.158
   // Wet, stepped toes sit beneath the grass lip. Their heights never
   // extend above the walking surface on the landward side of the cut.
   B(x+u*d*.47,z+v*d*.47,pond-.045,isle?.596:.847,d+.078,(isle?.705:.309)+rnd()*.101,one([0x898855,0x748848,0x758447,0x837746]),6,0,a)
   let off=d*(1.23+rnd()*.681),w=.273+rnd()*.392
   B(x+u*off,z+v*off,pond-.073,w,w*.849,.141+w*.338,one([0x7e7461,0x655e4f,0x635b4a,0x918468,0x595a43]),6,0,a+rnd()*.9)
   if(isle||rnd()<.363){
    let q=off+.365+rnd()*.418,r=.12+rnd()*.31
    B(x+u*q,z+v*q,pond-.071,r,r*.79,.134+r*.293,one([0x908064,0x907957,0x6c6d55]),6,0,a+rnd())
   }
   const vigour=.384+.259*sin(.429*t)+.153*cos(.936*t)
   if(rnd()<(isle?.68:vigour)){
    const count=rnd()<.42?2:1
    for(let i=0;i<count;i++){
     let q=off+i*.228,b=(rnd()-.5)*.65
     tuft(x+u*q+dx*b,z+v*q+dz*b,pond-.016,.598+rnd()*(isle?.74:.539),rnd()>.752,true)
    }
   }
  })
 }
 // Dawn redwoods are deciduous. Bare twigs stay in the scene through
 // winter and the wider outer sprays use the same seasonal layer as reeds.
 function redwood(x,z,h,r,start){
  const [a,b]=dot(x,z),trunk=.018*h+.026,span=h-start
  const bark=one([0x7b5033,0x76543f,0x846044,0x735039]),seedTone=.777+.058*rnd()
  jwFallSite(a,b,r,seedTone)
  busy.push([a,b,.876*r]);treeCount++
  cover(x,z,r*1.254,r*1.319,0,.26)
  // Keep the tapered leader behind its sprays at every map scale.
  B(x,z,.005,trunk,trunk,h*.338,bark,87)
  B(x,z,h*.318,trunk*.736,trunk*.747,h*.27,bark,87)
  B(x,z,h*.545,trunk*.55,trunk*.521,h*.246,tint(bark,.91),87)
  B(x,z,h*.755,trunk*.33,trunk*.31,h*.202,bark,87)
  overheadBar(x,z,h*.945,x+.038*r,z-.022*r,h*1.015,.042,bark)
  B(x,z,.008,trunk*1.43,trunk*1.48,.445,tint(bark,.916))
  for(let i=0;i<6;i++){
   const t=i/6,y=start+span*t,w=r*(.99-.835*t),d=span*(.197-.032*t)
   // A narrow inner spray keeps a readable taper in a distant map view.
   B(x,z,y,w*1.46,w*1.438,d*1.166,tint(0xe8ece2,.786+.172*t),65,seedTone)
   for(let side of [-1,1]){
    // Twigs stay up through the winter. Opposite branches have different
    // twists and tips, so the outlines don't collapse to a repeated cross.
    const a=i*2.373+.262*sin(x+2*z)+.357*side+.38*cos(x-i)
    const dx=side*w*cos(a),dz=side*w*sin(a),q=sin(z+i*2.29+x*1.51+side)
    const l=1.06+.169*q, y0=y+.086*d*(1+.75*side), y1=y0+(.18+.102*q)*d
    const ex=x+dx*.678*l,ez=z+dz*.678*l
    const scale=.84-.28*t
    overheadBar(x,z,y0,ex,ez,y1,(.044+.028*(1-t))*scale,bark)
    const bend=side*.187*q
    const tx=x+(dx-bend*dz)*l,tz=z+(dz+bend*dx)*l,ty=y1+.4*d
    overheadBar(ex,ez,y1,tx,tz,ty,.045*scale,bark)
    overheadBar(x+.427*l*dx,z+.427*l*dz,lerp(y0,y1,.63),x+l*(.711*dx+.224*dz),z+l*(.711*dz-.224*dx),y1+(.58-.122*q)*d,.052*scale,bark)
    overheadBar(x+.509*dx*l,z+.509*dz*l,lerp(y0,y1,.75),x+.522*dx*l-.366*dz,z+.522*dz*l+.366*dx,y1+.182*d,.038*scale,bark)
    overheadBar(ex,ez,y1,x+l*(.802*dx-.174*dz),z+l*(.802*dz+.174*dx),y1+.487*d,.032*scale,tint(bark,1.157))
    if(i<4){
     // Anchor both small shoots on the actual sloping limbs. The outer
     // limb also bends sideways, most visible when the foliage falls.
     overheadBar(lerp(x,ex,.256),lerp(z,ez,.256),lerp(y0,y1,.256),x+.367*dx,z+.367*dz,y1+.357*d,.03,bark)
     overheadBar(lerp(ex,tx,.48),lerp(ez,tz,.48),lerp(y1,ty,.48),x+dx*l*1.07,z+dz*l*1.07,y1+.161*d,.03,bark)
    }
    const c=one([0x3d7e49,0x418c50,0x599d4f,0x5c9f57,0x4f925c])
    B(x+dx*.639,z+dz*.639,y+.13*d,w*.756,w*.782,d*.679,tint(c,.868+.195*t),jwLeafTips,2.682+.263*rnd())
   }
  }
  B(x,z,h-.028*h,.176*r,.17*r,h*.048,0xf1f5eb,65,seedTone)
 }
 function moonRedwoods(){
  const bank=[[-80.125,78.811],[-75.514,76.548],[-70.171,73.293],[-65.262,70.205],[-60.398,67.115],[-55.717,64.095],[-51.234,62.125],[-46.902,60.397],[-42.443,59.073],[-38.096,57.781],[-33.731,57.489],[-29.5,57.336],[-25.178,57.508],[-20.69,57.962],[-16.177,58.77],[-12.139,59.132],[-8.47,60.435],[-4.317,61.842],[-.297,63.801],[3.457,65.399],[7.289,67.309],[11.006,68.341],[13.473,69.153],[19.168,69.951],[24.138,68.399],[28.918,67.966],[33.4,67.208],[37.84,67.346],[41.967,68.704],[45.792,69.921],[49.772,71.978],[55.273,77.713],[58.678,82.124],[60.151,86.716],[61.659,91.52],[62.111,96.345],[63.794,101.998],[65.217,107.064],[67.13,112.412],[68.656,117.154],[71.477,122.869],[74.686,127.153],[79.053,130.346]]
  const young={19:[8.012,1.632],20:[7.389,1.894],21:[7.181,2.021],22:[7.443,1.913],23:[6.918,1.734],25:[6.564,1.337],26:[6.446,1.384],27:[7.867,1.447]}
  for(let i=0;i<bank.length;i++){
   if(i===24)continue
   let [x,z]=bank[i],q=i*3.773
   let h=(9.212+1.461*sin(q)+.951*cos(.42*q))*(i<15?1.04:i>=28?1.292:1)
   let r=1.542+.263*cos(q*2.38)+.217*(i>27?1.127:.741)
   if(young[i])[h,r]=young[i]
   if(i===23)z+=.311
   if(i===25){z-=.568;x+=.863}
   if(i===26){z-=.124;x-=.356}
   if(i===27){x-=2.103;z+=.861}
   if(i===28){x-=.862;z+=1.117;r+=.511}
   redwood(x,z,h,r,max(2.03,min(h*.254,2.639+.556*sin(i*1.392))))
  }
  redwood(22.723,69.457,5.131,1.196,2.016)
 }
 function islandTrees(){
  const x=902.224,z=770.873
  reserve(x,z,13.618,15.992)
  at(x,z,0,()=>{
   for(const p of [
    [-.508,-4.016,10.626,1.659,3.364],[1.383,-4.636,10.981,2.043,3.896],[3.14,-2.754,10.272,1.818,3.678],
    [-1.949,-1.147,11.746,1.982,3.516],[.653,-1.57,13.412,1.952,4.361],[2.08,.162,12.082,2.052,4.433],
    [-3.573,2.21,9.495,1.938,3.727],[-1.361,1.357,10.643,2.162,3.867],[.226,3.964,11.15,1.978,3.969],[-2.649,3.686,8.846,1.588,3.124]
   ])redwood(...p)
   function azalea(u,v,r,h){
    let c=one([0x749644,0x65964e,0x458357,0x599c47])
    B(u,v,.012,1.39*r,1.377*r,h*.66,0x47834f,2)
    B(u,v,h*.452,r*.979,r*.961,h*.589,c,2)
    for(let i=0;i<7;i++){
     let a=i*.89,b=r*(.22+rnd()*.448),s=.203+rnd()*.164
     B(u+b*cos(a),v+b*sin(a),h*(b>r*.482?.532:.859),s,s*.876,s*.813,one([0xff7d81,0xe75f7a,0xffc3aa]),37,rnd())
    }
   }
   for(let i=0;i<jwSurvey.isle.length;i+=3){
    const [a,b]=jwSurvey.isle[i]
    azalea((a-x)*.783,(b-z)*.783,.678+rnd()*.619,.426+rnd()*.591)
   }
   for(const p of [[3.319,-3.758,1.687,1.692],[3.846,-2.731,1.901,1.001],[2.926,2.082,1.224,.648],[-3.849,2.212,1.054,.729],[.812,-5.338,.927,.469],[-3.578,1.028,.784,.456]])azalea(...p)
  })
 }
 jwPlace('lotusPond',()=>{
  lotus()
  margin(jwSurvey.rings[1],false)
  margin(jwSurvey.isle,true)
  islandTrees()
 })

 // The Moon Lake stone is assembled from the same eroded volume as the
 // realistic map. Its crevices and through-holes cast real shadows.
 function karst(){
  const s=.08,W=50,H=jwKarst.length
  cover(0,0,3.767,1.748,0,1.18)
  const masks=jwKarst.map(row=>Array.from({length:W},(_,i)=>parseInt(row.slice(i*6,i*6+6),16)))
  function inside(i,j,k){return i>=0&&i<W&&j>=0&&j<H&&k>=0&&k<24?masks[j][i]>>k&1:0}
  function shade(i,j,k,d){
   let depth=0
   for(let r of [1,2,3]){
    const ahead=k+d*r
    depth+=(inside(i-1,j,ahead)+inside(i+1,j,ahead)+inside(i,j-1,ahead)*1.4+inside(i,j+1,ahead)*.6)/12
   }
   const y=H-1-j
   const grain=.034*cos(i*71+j*91+k*65)+.028*sin(i*3.85+j*4.156+k*.093)
   const vein=sin(y*3.177+.42*i-.64*k+.68*sin(i*1.364-y*.67))
   const cool=sin(.173*i-.22*y+.33*k)>.6
   const pale=.873+.135*min(1,y/17)+(vein>.842?.084:0)
   const coat=y<4?0x998974:y<9?0xb8aa92:cool?0xc3c3b8:0xd3c9b9
   return tint(coat,clamp(pale+grain-depth*.376,.46,1.106))
  }
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const mask=masks[j][i]
   if(!mask)continue
   const x=(i-24.5)*s,y=(H-j-1)*s
   for(let k=0;k<24;){
    if((mask>>k&1)===0){k++;continue}
    let front=k
    while(k<24&&mask>>k&1)k++
    const mid=front+floor((k-front)*.5)
    const block=(a,b,c)=>B(x,((a+b)*.5-12)*s,y,s,(b-a)*s,s,c,6)
    if(k-front<3)block(front,k,shade(i,j,front,-1))
    else{
     block(front,mid,shade(i,j,front,-1))
     block(mid,k,shade(i,j,k-1,1))
    }
   }
  }
  // Short grass and gravel collect at the foot of the stone without
  // spilling onto the paved pedestrian route running past it.
  for(let i=0;i<96;i++){
   const a=i*2.39996,r=.49+sqrt(rnd())*.858,x=1.91*r*cos(a),z=1.019*r*sin(a)
   if(abs(x)<.824&&abs(z)<.412)continue
   if(i%4===0){
    let w=.071+rnd()*.191
    B(x,z,-.009,w,w*.841,w*.32,one([0x8d806b,0x998c76,0x766d5b]),6,0,a)
   }else tuft(x,z,.002,.067+rnd()*.127,false)
  }
 }
 function smaller(w,d,h){
  // Voxel slices through four neighbouring limestone boulders. The shifting
  // ellipse centres preserve the slope of the weathered faces and break up
  // the profile against the far bank.
  cover(0,0,w*1.493,d*1.269)
  for(const [u,v,y,r,t] of [[0,0,.266,.682,.661],[-.637,-.125,.141,.476,.371],[.398,.127,.382,.521,.561],[.893,-.252,.037,.312,.331]]){
   let base=one([0xa29987,0xb9ab90,0xafa694,0xa49b86])
   let top=one([0xc4b8a4,0xc9bfa9,0xc5b9a8,0xd5cbba])
   const ht=h*(y+t*.906),n=ceil(ht/.147),pitch=(ht+.023)/n
   at(u*w,v*d,u*.944,()=>{
    for(let j=0;j<n;j++){
     let dy=((j+.45)*pitch-.021-y*h)/(t*h),k=sqrt(max(.07,1-dy*dy))*.925
     let cx=(-.187+.127*u)*w*r*dy,cz=(.171-.213*v)*d*r*dy
     let tint0=blendColor(base,top,clamp(.237+.837*dy,0,1)),b=-.027+j*pitch
     for(let l=-2;l<=2;l++){
      let range=sqrt(1-(l/2.52)**2)
      let scale=1+.078*cos(2.711*l+1.19*j+u*7.903)+.051*sin(3.81*u-.89*j)
      let c=tint(tint0,(.867+j/n*.139)*(.985+.041*sin(6*l+j*8.1+2.398)))
      B(cx+.054*r*sin(j+l),cz+l*.391*d*r*k,b,w*r*k*range*scale*1.988,.402*d*r*k,pitch+.001,c,6)
     }
    }
   })
  }
 }
 function bankLight(x,z){
  const h=3.922
  let [a,b]=dot(x,z)
  if(jwWet(a,b))return
  B(x,z,0,.114,.11,h,0x76796c)
  // Sink the footing into both bare soil and the raised verges.
  B(x,z,-.03,.39,.393,.163,0x7c756b,6)
  B(x,z,.104,.215,.218,.245,0x67695e,6)
  B(x,z,h-.199,.214,.217,.213,0x534f48)
  for(let i=0;i<4;i++)B(x,z,h+.084*i,.245+.123*i,.245+.123*i,.084,0xfff7d9,bulb,.815)
  B(x,z,h+.327,.746,.732,.115,0x9a9786,6)
  B(x,z,h+.435,.537,.539,.057,0xccc4b0,6)
  lamps.push([a,h+.164,b,5.32])
  reserve(a,b,.926,.924)
 }
 function litterBins(){
  cover(0,0,1.041,.536)
  // A low base supports both receptacles, including on the bank slope.
  B(0,0,-.028,.974,.401,.205,0x535b59,6)
  for(let side of [-1,1]){
   const u=.233*side,c=side<0?0x268496:0x46504d
   B(u,0,.172,.443,.427,.671,c)
   B(u,0,.799,.461,.433,.11,0x293331)
   B(u,0,.936,.491,.469,.078,c,6)
   for(let s of [-1,1]){
    B(u,.22*s,.742,.346,.034,.114,0x1e2925)
    B(.487*side,.19*s,-.026,.036,.036,1.078,0x616663)
    B(u,.218*s,.357,.29,.018,.043,0xe9eedf)
    if(side<0){
     B(u,.218*s,.581,.084,.016,.055,0xd4eeeb)
     for(let i of [-1,1])B(u+.065*i,.218*s,.49,.069,.016,.092,0xd4eeeb)
    }else for(let y of [.494,.555,.616])B(u,.218*s,y,.178,.016,.028,0xe0eada)
   }
  }
 }
 function bench(x,z,deg){
  at(x,z,-deg*jwDegree,()=>{
   cover(0,0,1.851,.659)
   for(let s of [-1,1]){
    const u=s*.71,iron=0x40443b
    for(let k of [-1,1])overheadBar(u,.249*k,.011,u,.19*k,.491,.071,iron)
    overheadBar(u,-.243,.457,u,-.379,.989,.071,iron)
    overheadBar(u,.263,.399,u,-.261,.434,.075,iron)
    B(.742*s,.113,.463,.044,.057,.219,iron)
    B(.742*s,-.107,.657,.056,.464,.057,iron)
   }
   for(let k=0;k<4;k++){
    B(0,.129*(k-1.5),.464,1.843,.117,.045,k%2?0x9e7046:0xb17d4f,6)
    B(0,-.245-.032*k,.523+.115*k,1.828,.043,.108,k%2?0x8c6240:0x9c6a42,6)
   }
  })
 }
 bench(922.356,779.192,97)
 bench(896.426,818.442,158)
 at(gym[0],gym[1],-gym[2]*jwDegree,()=>{
  moonRedwoods()
  // Keep the five eastern plinths inside the grass. The narrow bend needs
  // 0.83 m to its centre posts and the wider north-south verge 0.93 m.
  for(let p of [[64.221,33.988],[58.263,51.936],[74.093,70.513],[94.831,74.182],[109.811,51.115],[128.931,31.012],[70.294,96.738],[99.236,131.616],[126.48,116.824],[145.371,112.697],[132.092,-35.981],[137.868,6.347],[146.875,63.789],[148.654,84.894]])bankLight(...p)
  at(19.117,67.696,-187.824*jwDegree,karst)
  for(const [x,z,w,d,h,a] of [
   [-1.327,51.132,1.352,.861,1.149,-13.3],[14.136,49.018,1.019,1.237,1.493,-22.741],
   [48.771,48.244,1.483,1.221,1.142,73.192],[30.619,59.113,.693,.591,1.351,-11.217],
   [43.761,62.402,1.938,1.17,1.131,4.78],[72.918,95.381,1.789,1.348,1.564,72.312],[88.822,101.154,2.024,.959,.938,9.228]
  ])at(x,z,-a*jwDegree,()=>smaller(w,d,h))
  for(let [x,z,a] of [[130.72,-64.566,180],[65.772,23.84,104],[84.66,75.192,-5],[145.294,49.348,91],[74.717,-55.299,4]])at(x,z,-a*jwDegree,litterBins)
 })
 // Only the vegetated stretches receive large tufts. Leave wood decks
 // and the clear apron leading to each crossing free on both sides.
 jwPathSample(jwClosed(jwSurvey.rings[0]),1.374,(x,z,dx,dz,t)=>{
  const moon=x>630&&x<789&&z>952&&z<1028
  const sun=x>1030&&x<1187&&z>565&&z<621||x>1094&&x<1163&&z>709&&z<742
  if(!moon&&!sun||jwBridge(x,z,-1.83)||hypot(x-765.019,z-975.693)<8.45||rnd()>(moon?.69:.47)+.242*sin(t*.23))return
  const n=1+floor(rnd()*3.31)
  for(let i=0;i<n;i++){
   let w=.48+rnd()*.632,q=(rnd()-.5)*1.743
   let u=x+q*dx-w*dz,v=z+q*dz+w*dx
   if(!jwWet(u,v)||jwBridge(u,v,-1.6))continue
   let width=.384+rnd()*.655,h=.212+rnd()*.287
   B(u,v,-1.475,width,width*.833,h*.89,one([0x8c826c,0x7f755e,0x92846a,0x736f56]),6,0,atan2(-dz,dx)+rnd()*.42)
   if(i===0||rnd()<.433)tuft(u,v,-1.467+h*.608,.844+rnd()*1.054,rnd()>.574)
  }
 })
 jwPlace('sunLake',jwMoorings)
 if(typeof jwWillows==='function')jwWillows()
 if(typeof jwSouthBank==='function')jwSouthBank(gym,redwood)
 seed=oldSeed
}

// Three boats along the Shaohua quay. The plan, sizes and cleat locations
// come from the Jiangwan survey. Vertical dimensions use the local waterline.
const jwBoats=[
 [20.117,-10.516,1.941,4.33,.456,0x48a7b1,0x205c67],
 [20.354,-16.153,2.467,6.577,.685,0x708371,0x414843],
 [19.947,-22.532,1.331,3.245,.387,0xe1ddc7,0x20535b]
]
const jwLakeY=-1.32
function jwMoorings(){
 at(1081.9656,744.8873,57.892*jwDegree,()=>{
  reserve(...dot(20.421,-16.417),3.178,16.477,57.892*jwDegree)
  // The cleats are outside the promenade, under its chains.
  for(let [,z,,l] of jwBoats)for(let s of [-1,1]){
   let v=z+s*(.271*l+.604)
   B(18.856,v,-.997,.076,.254,.438,0x4e524d)
   for(let k of [-1,1])B(18.901,v+.086*k,-.764,.053,.031,.046,0xa9a28e)
   B(18.878,v,-.652,.113,.124,.279,0x494b45)
   B(18.892,v,-.393,.153,.308,.073,0x69675a)
   B(18.934,v,-.511,.093,.067,.119,0x856b4b)
  }
 })
}
function jwHull(w,l,t,paint,keel){
 const gun=0x91a09e,light=0xc4bdab
 // Station widths follow the blunt stern and the narrowing bow. Keep
 // the centre of each thwart open below it, down to the stepped floor.
 const stations=[[-1,.187],[-.978,.361],[-.956,.54],[-.916,.666],[-.877,.786],[-.844,.876],[-.759,.929],[-.693,.973],[-.64,1],[.909,.976],[.955,.936],[1,.902]]
 function side(x,z,a,b){
  B(x,z,-.171,a*.83,b,.292,keel)
  B(x,z,.064,a,b,t-.159,paint)
  B(x,z,t-.106,a+.009,b,.101,keel)
  B(x,z,t-.005,a+.016,b,.051,gun,6)
  B(x,z,t+.046,a+.012,b,.016,paint,6)
 }
 for(let i=0;i<stations.length-1;i++){
  const [a,q]=stations[i],b=stations[i+1][0]
  const z=l*(a+b)*.25,d=l*(b-a)*.5+.001,r=q*w*.5
  const g=min(w*.071,r*.42),r1=i?stations[i-1][1]*w*.5:r
  B(0,z,-.24,1.793*r,d,.346,keel)
  B(0,z,.105,1.708*r,d,.012,tint(keel,1.192),6)
  for(let s of [-1,1]){
   side((r-g*.5)*s,z,g,d)
   if(i&&abs(r-r1)>.018){
    const p=min(r,r1),h=abs(r-r1)
    side(s*(p+h*.5-g*.5),a*l*.5,h+.016,.027)
   }
  }
 }
 for(let s of [-1,1]){
  const d=s<0?.057:.111,r=s<0?.183:.935
  side(0,s*(l-d)*.5,w*r,d)
  for(let sign of [-1,1]){
   const x=s*.436*w,z=l*(sign>0?.303:-.271)
   B(x,z,t+.028,.092,.101,.112,gun)
   B(x,z,t+.117,.076,.213,.044,light,6)
   B(x,z,t+.093,.111,.121,.048,0x747d77)
  }
 }
}
function jwPunt(tender){
 const y=tender?.371:.417,deck=tender?0xb2b3a8:0x63bbc0,panel=tender?0x848d82:0x367d83
 for(let i=-1;i<=1;i++){
  let z=i*(tender?.699:.887),top=tender?y-.009:y-.007,w=tender?1.075:1.689,d=tender?.251:.318
  B(0,z,top-.131,w-.023,d+.031,.057,panel)
  B(0,z,top-.088,w,d,.088,deck,6)
  for(let s of [-1,1]){
   B(s*(w*.5-.079),z,.111,.062,d-.074,top-.19,panel)
   B(s*(w*.5-.091),z,top-.002,.033,.038,.011,0xd6dacd,6)
  }
 }
 if(!tender)B(0,-1.658,y-.079,1.256,.487,.092,0x69b8bd,6)
 const z=tender?1.692:2.248,k=tender?.782:1
 B(0,z-.102*k,y-.169*k,.313*k,.301*k,.493*k,0x2b3435)
 B(0,z,y+.104*k,.423*k,.517*k,.259*k,0x374342)
 B(0,z,y+.358*k,.347*k,.441*k,.097*k,0x48504e,6)
 B(0,z,y+.164*k,.432*k,.527*k,.038*k,0x999d94,6)
 overheadBar(0,z,y+.136*k,-.272*k,z-.399*k,y+.157*k,.041*k,0x202726)
 overheadBar(0,z+.009,y-.116*k,0,z+.091,-.101,.086*k,0x232a2c)
}
function jwHarvester(){
 const y=.713,steel=0xb6b4ac,satin=0x82908e,iron=0x343d3c
 B(0,0,y-.355,2.042,5.116,.331,0x68786a)
 B(0,.473,y-.076,1.864,3.956,.872,0x978f7c)
 B(0,.473,y+.756,1.843,4.116,.067,0xbeb59e)
 B(0,.473,y+.821,1.721,3.916,.032,0x5b5750)
 for(let s of [-1,1]){
  const u=.966*s
  for(let i=-1;i<=4;i++){
   B(u,i*.628,y-.046,.075,.063,.88,steel)
   B(u+s*.071,i*.628,y+.031,.173,.093,.081,0x313431)
  }
  for(let h of [.099,.659,.882])B(u,.366,y+h-.027,.059,4.254,.057,steel)
  for(let z of [-1.387,-.211,1.671,2.673]){
   const x=u+.284*s
   const rim=t=>[x,z+.197*cos(t),y+.026+.222*sin(t)]
   for(let j=0;j<10;j++)overheadBar(...rim(j*PI/5),...rim((j+1)*PI/5),.106,j>5?0x232826:0x343a39)
   overheadBar(u,z,y+.522,x,z,y+.186,.027,iron)
  }
  overheadBar(u,.412,y+.852,u-.19*s,.913,y+1.419,.037,satin)
  overheadBar(u,-3.52,y+.193,u,-2.124,y+1.072,.167,steel)
  overheadBar(u,-2.143,y+1.054,u,.412,y+1.266,.161,steel)
  overheadBar(u,-1.937,y+.651,u,-.193,y+1.221,.072,0x858277)
  overheadBar(u,-1.151,y+.921,u,-.162,y+1.241,.048,0xd5d7ce)
  for(let z of [-3.52,-2.124,.412]){
   let h=z< -3?.217:z>0?1.249:1.054
   B(u,z,y+h-.063,.374,.127,.125,satin)
   B(u,z,y+h-.028,.431,.061,.059,iron)
  }
 }
 for(let j=0;j<15;j++){
  const q=j/14,z=-3.571+1.588*q
  B(0,z,y+.116+.94*q,1.783,.093,.062,j%2?iron:0x565d52)
 }
 for(let j of [0,1])B(0,-3.512+j*1.411,y+.138+.883*j,1.911,.122,.122,iron)
 B(0,.648,y+.843,1.693,1.067,.436,0x503b3d)
 B(0,.669,y+1.186,1.448,.956,.338,0x955962)
 B(0,.672,y+1.456,1.352,.976,.292,0x713f49)
 for(let s of [-1,1])overheadBar(-.761*s,.199,y+1.755,.828*s,.202,y+.933,.025,0xbca78d)
 for(let j=0;j<5;j++)B(0,2.471,y+.208+j*.089,1.87,.062,.036,0x84715b)
 B(0,2.514,y+.463,1.876,.262,.31,0x8e5549)
}
function setupMarine(){
 if(!current||current.jwMarine||flat)return
 const frame=new T.Group(),boats=[],saved=[X,Z,A,Y,aa,bb,boxes,part]
 frame.position.set(1081.9656,jwLakeY,744.8873)
 frame.rotation.y=57.892*jwDegree
 // Use separate batches so the three moored boats roll about their own
 // centre of flotation. Their geometry is never added to walkable cells.
 try{
  X=Z=A=Y=bb=part=0;aa=1
  for(let i=0;i<jwBoats.length;i++){
   const [x,z,w,l,t,c,k]=jwBoats[i]
   boxes=[]
   jwHull(w,l,t,c,k)
   if(i===1)jwHarvester()
   else jwPunt(i===2)
   const mesh=blocksMesh(boxes)
   mesh.layers.set(1)
   mesh.frustumCulled=true;mesh.computeBoundingSphere()
   mesh.position.set(x,0,z)
   mesh.name=['日湖 · 蓝色小艇','日湖 · 作业船','日湖 · 白色小艇'][i]
   boats.push(mesh)
   frame.add(mesh)
  }
  boxes=[]
  for(let i=0;i<24;i++)B(0,0,0,.2,.031,.031,i%4===1?0x896d4f:0x67533f,6)
  const ropes=blocksMesh(boxes)
  ropes.layers.set(1);ropes.frustumCulled=false
  frame.add(ropes)
  world.add(frame)
  current.jwMarine={frame,boats,ropes,end:V(),m:new T.Matrix4()}
  jwMarineTime(0)
  ropes.computeBoundingSphere();ropes.boundingSphere.radius+=.36
  ropes.frustumCulled=true
 }finally{
  ;[X,Z,A,Y,aa,bb,boxes,part]=saved
 }
}
function jwMarineTime(t){
 const marine=current?.jwMarine
 if(!marine)return
 const {boats,ropes,end,m}=marine
 const wind=reduce?0:1+.187*(rain?wxPower:0)
 // Low-amplitude moored motion: the heavier machine responds more slowly.
 for(let i=0;i<3;i++){
  const mesh=boats[i],[x,z,w,l,y]=jwBoats[i]
  const k=(i===1?.58:1)*wind,a=t*(i===1?.97:1.237)+i*1.92
  mesh.position.set(x+.011*k*sin(.68*a),k*(.025*sin(a)+.009*sin(2.18*a)),z+.023*k*cos(.762*a))
  mesh.rotation.set(k*.008*sin(.833*a),k*.004*cos(.623*a),k*.019*sin(.967*a+.6))
  mesh.updateMatrix()
  for(let s of [-1,1]){
   end.set(-w*.436,y+.13,l*(s<0?-.271:.303)).applyMatrix4(mesh.matrix)
   let x0=end.x,y0=end.y,z0=end.z
   const v=z+s*(.271*l+.604)
   for(let j=0;j<4;j++){
    let f=(j+1)*.25
    const x1=lerp(end.x,18.935,f),y1=lerp(end.y,-.454-jwLakeY,f)-.067*4*f*(1-f),z1=lerp(end.z,v,f)
    const dx=x1-x0,dy=y1-y0,dz=z1-z0,span=hypot(dx,dz),len=hypot(span,dy)
    const c=dx/span,b=-dz/span,h=dy/len,k=span/len,r=.028
    m.set(dx,-r*c*h,r*b,(x1+x0)*.5,dy,r*k,0,(y1+y0)*.5,dz,r*b*h,r*c,(z1+z0)*.5,0,0,0,1)
    ropes.setMatrixAt(8*i+(s>0?4:0)+j,m)
    x0=x1;y0=y1;z0=z1
   }
  }
 }
 ropes.instanceMatrix.needsUpdate=true
}

// AUTO-GENERATED KARST PROFILE — node land/survey.cjs --stone
const jwKarst=[
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003c00003e00003e00003c00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000800001e00007e00007e00003e00003e00000800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003e0000ff0001ff0001ff0000ff00007e00003e00000c00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000e00000f00001f80001fe0001ff0001ff0003ff8003ff8003ff0003ff0003fe0001fe00001e00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000580000f80003f80007fc0007fe0007ff0003ff8003ff8003ff800fff800fff8007bf00039f0001df00007f00003e00001800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000100001fc0003fe0003ff0007ff800fffc00fffc00fffc00fffc00fffc01fffc01fffc01fffc00fffc007ff0003ef0000ff00003e00001c00001c00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000400001fc0003fe0003ff0007ff800fffc00fffe00fffe00fff801fffc01fffc01fffe01fffe01fffe01fffe00fff800fff0007fe0003fe0003fe0003fe0001fe0001fe00001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000001fc0003fe0003ff0003ff8007ffc00fffe01fffe01ffff01fff801fff801fffc01fffc01fffe03ffff03ffff03fffc03fff001ffe000ffc0007fe0003ff0003ff0001ff0001ff00007c00001800000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000200000380000ff0003ff8003ff8007ffc00fffe00fffe01ffff01ffff03ffff03fff803fff801fff801fffc01fffe03fffe07fffc03fff803ffe001ffe000fff0007ff8003ff8003ffc003ffc001ff8001fe00000c00000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000003800003e00007fc000ffc003ffc003ffc00fffc00fffe00fffe00fffe01ffff03ffff03ffff03fff801ffe001ffe000fff000fffe03fffe03fffe01fffc01fffc00fffc00fffc007ffc00fffc007ffe007ffe003ffc003ff0001fe0001fc00003000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000007c00007e00003f00001fe0000de00001c00000c00841c00e71c00fffe007ffe007fff003fff807fff81ffff80fffe00fff007fff007fff807fffe03fffe01fffe01fffe00fffe00fffe00fffc00fffe00fffe00fffe007ffe003ff8003ff0001ff0000fc00003800000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000060000cf0000cf0000000000000000000000000000000000000000000008000004000007fed003fff003fff803fff807fff807fff807fff827ffd87fffc07fffc07fffe07ffff01ffff00ffff00fffe00fffe00fffe00fffe007ffe007ffc003ffc001ff8001ff8000ff00003c00000000000000000000000000000000000000000000000000",
 "00000000000000000000300000fe0001ff0001ff8001e7800327c0071ec0070e60038ff00b0ff00f47f00e30f00e30f006b87003fe7001fff001fff001fff007fff007fff807fff84ffff87ffff87ffff0fffff07ffff01ffff00ffff00fffe00fffc00fffc007ffc007ffc003ffc001ff8000ff8000ff80007f80007e00000600000000000000000000000000000000000000000000",
 "00000000000000780000fc0001ff0003ff8007ff801fffc017ffc007ffe007fff007fff017fff01ffff80ffff807fff803fff803fff801fff001fff001fff007fff00ffff81ffff87ffff87ffff87ffff87ffff07ffff01ffff00ffff00fffe00fffc007fe0007fc00037c00003c00002000002000003080007800003a00000c00000000000000000000000000000000000000000000",
 "000000001000007c0003fe0007ff0007ff001fff801fff8017ff8017ffe007fff037fff837fff81ffff81ffff80ffff807fff803fff803fff801fff001fff00ffff00ffff03ffff83ffff83ffff83ffff87ffff03ffff00ffff00ffff00fffc00ffbc0007800010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000180003fe0007fe0007ff000fff001fff001fff001ffe0037fe0037ff8037fff83ffffc1ffffc3ffff81ffff807fff803fff803fff803fff00ffff00ffff00ffff01ffff83ffff83ffff83ffff03ffff01ffff01ffff00fffe00fffe00fffe001e400018000000000000000000000000000000000000400001c00001e00007800007800007800003000000000000000000000",
 "000000001c0003fe0007ff0007ff800fff800fff801fff801fff001fff001fff803fffd01ffffc3ffff81ffff807fff803fff803fff807fff00ffff007fff007fff007fff007fff01ffff81ffff81ffff81ffff81ffff80ffff00fffe00fffe001ffe000ffe000ffc0007f80007f80007fc0003fe0003fe0003fe0003fc0000f0000010000fc0000fe0000fe00007c00006000004000",
 "000000003c0003ff0007ff0007ff8007ff800fff800fffc00fff001fff001fffc01fffe01ffff81ffff81ffff80ffff803fff03fffc01fffc00fffc007ffc003ffe001fff0013ff0001ff8003ff80e7ff80ffff80ffff80ffff007ffe005ffe000ffe0007fc0003f80003f80003f80007fc0003fc0003fe0003fc0011f8000028000000000000003fe0003fe0000fe00007c00002000",
 "000000000c0001fe0003ff0003ff0007ff0007ff00073e00021e00041e000e3f001effc01ffff01ffff80ffff80ffff01fffc01fffc01fffc00fffc003ffc003fff001fff8009ff8000ff0000ff0001ff8001ff807fff807fff807fff003ffe0007fc0007f80003f80003f80003f80003f80003fc0003fc0007f8001ff8000838000000002000003fe0001fe0000fe00007c00000000",
 "000000001000007e0000ff0000ff00006f00000e00000e00000e00000e00001e00081c000e1ca00ffff80ffff80ffff81fffc01fffc00fffc00fffe001ffe003fff003ffe801ffe0007fe0003ff0001ff0001ff803fff803fff807fff007ffe000ff80003f00003f00003f00003f80007f80007fc000ffc003ff8003ff8003ff8001ff8001fe0001fe0001fc00001c00000000000000",
 "000000000000000800003c00002400000000000000000c00000e00007e0001fe000000000000000ffff807fff80ffffc0ffff80fffe00fffe000004000000000000001e38001ffc001ffc000ffe0007fe0007ff001fff001fff001fff0003ff0001f80001f00003f00003f00003f80007fc006ffc003ffc003ff8001ff8001ff8000ff0000fc00000800000000000000000000000000",
 "000000000000000000000000000000000000000000000000007e0001ff0001ff0000ff80060ff007fff807fff807fffc07fff807f8e000000000000000000000000001e08001ffc001ffc001ffc000ffe000ffe0001fe00007f00003f00001f0000370000f00007f00007f80007fc000ffe007ffe003ff0001ff0001ff0000fe00007800000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000ff0003ff8003ffe007fff007fff801fff801fff801fff8004000000000000000000000000000000140007fe0007fe000ffe000ffc000ffc0000fc00003e00003f00001f80007f803df9803ff8001ff8000ffe001ffe003ff8001fe0000fc00007000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000400000ff8001ffc003ffe001fff000fff800fff801fff801a000000000000000000000000000000180003fe0003fe0003fe000ffe000ffe0007fe00007f00003f80007f803fffc03fffc03ffc801ffc001ff80003e00001e00000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000200000780000ffc000ffe0007fe0007fe000ffe000c0c0000800000c00000400000600000fc0003fe0001ff0001ff003fff001fff000fff8007ff8003ff803fffc07fffc07fffc03ff8001ff8000fe00000800000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000003c00007f80007fc0007fc0007fc00001c000058001ff8001ffc000ffc0007fe0003ff0033ff0031ff003fff803fff803fffc03fff803fff007fff007fff007ffc003fb0000f000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000001c00007f00007f80003fc00000c00001c0001fc001ffc000ffe0003fe0003ff003fff003fff803fff803fffc03fffc03fff003fff003ffe001ff8000f900006000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003d00003fc00001c00003c0000fe001ffe001ffe0007fe0007fe003fff003fff803fff801fff801fff003ffe003ffc0007f00007f00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001800003f00001fc0001fe0003fe003ffe003ffe001ffe001ffe003ffe003fff001ffe000ffe0007fc001ffc001ff00000f00001e00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000800003e00007fc003ffe003ffe007ffe007ffe007ffe003ffe003ffe003ffe001ffe000ffe0007fe0007fc001ff80019f00001f00005f00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001fe0003ff8003ffe003ffe003ffe007fff007fff007ffe003ffe000ffc000ffc000ffe0007fe0003fe001ffc001ff8000ff80007f80000c00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001fe0003ff0003ffc003ffe007ffe007fff007fff007fff003ffe001ffe0003fe000ffe0047fe0007ff000fff000ffe000ffc000ff8000fe00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000fc0001ff0001ff8001ffc003ffc003ffe007fff003fff003fff003ffe003ffe007ffe007ffe0077ff0017ff000f7e001ffc001ff80007800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
 "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000fe0001ff8001ff8001ffc001ffe003ffe003fff003fff003ffe003ffe003ffe003ffe0003fe0001fe000ffc000f900007800006000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
]

// A reed blade leans away from its root. B tilts about the centre.
function jwReedBlade(x,z,y,h,w,pitch,angle,c){
 const r=.5*h*sin(pitch)
 B(x+r*cos(angle),z-r*sin(angle),y+.5*h*(cos(pitch)-1),w,w*.493,h,c,38,-pitch,angle)
}
