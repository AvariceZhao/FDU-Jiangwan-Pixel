// Branches stay put throughout the year. Each crown grows from its own
// permanent fork, with a repeatable bud / leaf-retention phase per spray.
// The hanging parts can land in different instance batches. Match their
// horizontal centres at the same precision as the instance matrices.
const jwWillowKey=(x,z)=>Math.fround(x)+4096*Math.fround(z)
function jwGrovePhase(x,z,y){
 const a=Math.imul(round(x*17),1597334677)^Math.imul(round(z*29),2246822519)^Math.imul(round(y*37),3266489917)
 return (a>>>0)/4294967296
}
const jwSpringScale=p=>.398+.307*p,jwAutumnScale=p=>.834-.33*p
function jwKeepSummerShape(mesh,offsets){
 const frame=current.avenueFrame
 const src=mesh.instanceMatrix.array,phase=new Float32Array(mesh.count)
 const joints=current.willowJoints,tone=mesh.geometry.attributes.tone.array
 for(let i=0;i<mesh.count;i++){
  const j=i*16,kind=tone[i*4+3]
  if(kind===65&&frame&&offsets&&offsets[i]>=frame.start&&offsets[i]<frame.end){
   const tip=frame.tips[(offsets[i]-frame.start)/11]
   if(tip){
    const roots=mesh.userData.fans??=new Float32Array(mesh.count*3)
    roots.set(tip,i*3)
    phase[i]=jwGrovePhase(...tip)
    continue
   }
  }
  if(joints&&(kind===65||kind===38)){
   const root=joints.get(jwWillowKey(src[j+12],src[j+14]))
   if(root!==undefined){
    const roots=mesh.userData.twigY??=new Float32Array(mesh.count)
    roots[i]=root
    phase[i]=(Math.imul(round(root*65536),2654435761)>>>0)/4294967296
    continue
   }
  }
  phase[i]=jwGrovePhase(src[j+12],src[j+14],src[j+13])
 }
 mesh.userData.summer=src.slice()
 mesh.userData.flush=phase
}
function jwResizeCrowns(){
 // Keep the original culling bounds through all seasons. Only the leaves change
 // buffers, never the wood, paths, obstacles or trajectories.
 if(season!==3)for(const mesh of current.batches){
  const {summer,flush,twigY,fans}=mesh.userData
  if(!summer)continue
  const mat=mesh.instanceMatrix,m=mat.array
  const {tone,code}=mesh.geometry.attributes
  m.set(summer)
  if(season!==1)for(let i=0;i<flush.length;i++){
   const j=i*16,fan=fans&&fans[i*3+2]
   const scale=season===0?jwSpringScale(flush[i]):jwAutumnScale(flush[i])
   // Paired fans overlap as they fold in. Preserve the original spread.
   const q=fan&&tone.array[i*4+3]!==1?lerp(scale,1,.1):scale
   const h=summer[j+5],kind=tone.array[i*4+3],v=code.array[i*3+1]
   // The stem, tip and fringe retract towards the same point at the same
   // rate. Thinning the whole strip independently would leave floating tips.
   const root=twigY?.[i]
   if(root){
    const width=kind===65?.70+.30*q:.47+.53*q,length=.45+.55*q
    m[j]*=width;m[j+2]*=width;m[j+8]*=width;m[j+10]*=width
    m[j+5]=h*length
    m[j+13]+=(root-summer[j+13])*(1-length)
    continue
   }
   // The redwoods keep a narrow taper along the leader. Ginkgo fans
   // grow upwards from the tip of each twig.
   const spire=kind===65&&v>.775&&v<.84
   const vertical=spire?.796+.204*q:q
   // At medium distance the thin redwood boughs are culled. Keep the
   // lateral sprays touching the central one. The centres are .639 w
   // apart and their smaller half widths add up to 1.097 w in summer.
   const radius=spire||kind===38&&v>=2&&v<3?max(.594,q):q
   m[j]*=radius;m[j+2]*=radius;m[j+8]*=radius;m[j+10]*=radius
   m[j+5]=h*vertical
   // Both sprays on a ginkgo fork contract towards the same attachment
   // point, including their horizontal offset from the branch.
   if(fan){
    m[j+12]=lerp(fans[i*3],summer[j+12],q)
    m[j+14]=lerp(fans[i*3+1],summer[j+14],q)
    m[j+13]=lerp(fans[i*3+2],summer[j+13],q)
    continue
   }
   const anchor=kind===65&&v>.57&&v<.77?-.32:0
   m[j+13]+=anchor*h*(1-vertical)
  }
  mat.needsUpdate=true
 }
 current.canopySeason=season
}
// Test the four horizontal axes of the two rotated blocks and their common
// vertical axis. A spray can hide its twig only when it is attached in BOTH
// spring and autumn. The summer matrix remains the largest possible shape.
function jwBudContact(a,b){
 const dx=a.x-b.x,dz=a.z-b.z
 if(abs(a.y-b.y)>min(a.h*a.spring+b.h*b.spring,a.h*a.autumn+b.h*b.autumn))return false
 const c=abs(a.c*b.c+a.s*b.s),s=abs(a.s*b.c-a.c*b.s)
 const bw=c*b.w+s*b.d,bd=s*b.w+c*b.d,aw=c*a.w+s*a.d,ad=s*a.w+c*a.d
 return abs(dx*a.c-dz*a.s)<=min(a.w*a.spring+bw*b.spring,a.w*a.autumn+bw*b.autumn)&&
        abs(dx*a.s+dz*a.c)<=min(a.d*a.spring+bd*b.spring,a.d*a.autumn+bd*b.autumn)&&
        abs(dx*b.c-dz*b.s)<=min(b.w*b.spring+aw*a.spring,b.w*b.autumn+aw*a.autumn)&&
        abs(dx*b.s+dz*b.c)<=min(b.d*b.spring+ad*a.spring,b.d*b.autumn+ad*a.autumn)
}
function jwGroveMeshes(put){
 current.willowJoints=null
 const tiles=new Map()
 for(const tree of current.groveTrees||[]){
  // The park shares the same branch and seasonal model, but uses larger
  // draw groups. It is scenery, so its trunks never enter the walk grid.
  const size=tree[9]?298:136
  const key=(tree[9]?16384:0)+floor(tree[0]/size)+128*floor(tree[1]/size)
  if(!tiles.has(key))tiles.set(key,[])
  tiles.get(key).push(tree)
 }
 const stats={bare:0,broadleaf:0,branches:0,crowns:0}
 // Pack by tile and detail level. Only draw the fork tips close up.
 for(const trees of tiles.values()){
  const bins=Array.from({length:11},()=>[]),extra=[[],[],[]]
  const town=!!trees[0][9],id=town?-1:0
  const ground=[],fringes=[[],[]],anchors=[]
  let groundCount=0
  for(const [x,z,y,h,r,s,bark,v,groundY,level,wall,roots] of trees){
   if(roots){ground.push(roots);groundCount+=roots.length/11}
   if(town){
    const conifer=v<.124,H=conifer?h*.61:level===2?h*.812:h*.412
    bins[0].push(x,z,H/2,s,s,H,bark,87,0,0,id)
    if(conifer){
     const hue=v<.062?0x287951:0x398353
     for(let i=0;i<4;i++){
      const d=r*(2.26-i*.437)
      bins[0].push(x,z,h*(.335+i*.188),d,d,h*.23,tint(hue,.82+i*.118),2,0,0,id)
     }
     bins[0].push(x,z,h*1.0055,r*.57,r*.57,h*.097,tint(hue,1.33),2,0,0,id)
     continue
    }
   }
   const deciduous=v>=.24
   stats.broadleaf++
   if(deciduous)stats.bare++
   let state=Math.imul(round(x*61),2654435761)^Math.imul(round(z*61),1597334677)
   const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   const phi=rnd()*TAU,spread=.847+.25*rnd(),n=town?4:h>10?6:5
   const slant=rnd()*.256-.128,side=rnd()>.5?1:-1
   const dark=tint(bark,.815),tip=tint(bark,1.12)
   function branch(a,b,g,l,col,early=false){
    const dx=b[0]-a[0],dz=b[1]-a[1],dy=b[2]-a[2]
    ;(early?extra:bins)[l+2].push((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,
     hypot(dx,dz,dy)+g*.65,g,g,col,overheadSteel,atan2(dy,hypot(dx,dz)),atan2(-dz,dx),id)
    stats.branches++
   }
   // Match each spray to visible wood or to a previous spray. A tall
   // tree keeps one outer fork in silhouette even at full campus scale.
   const buds=deciduous&&level!==2?[]:null
   let keepFork=h>9.75
   function tuft(p,w,depth,height,col,angle,l,support=l){
    if(!town&&support===1&&l===0){
     const q=jwGrovePhase(p[1],p[2],p[0])
     w*=.87+.128*q;depth*=1.008-.146*q;height*=.721+.24*q
    }
    let stage=l
    if(buds){
     const [x,z,y]=p
     const phase=jwGrovePhase(Math.fround(x),Math.fround(z),Math.fround(y))
     const bud={x,z,y,w:r*w,d:r*depth,h:h*height,c:cos(angle),s:sin(angle),
      spring:.499*jwSpringScale(phase),autumn:.499*jwAutumnScale(phase),stage:l}
     if(support>l){
      stage=support
      for(const b of buds)if(b.stage<=l&&jwBudContact(bud,b)){stage=l;break}
      if(stage===1&&l===0&&keepFork){keepFork=false;stage=-1}
     }
     bud.stage=max(l,stage)
     if(stage<3)buds.push(bud)
    }
    // Each leaf tier has two contiguous ranges, independent sprays first,
    // then sprays waiting for their twigs. Summer uses the entire tier.
    const bucket=deciduous?5+2*l+(stage>l?1:0):l
    bins[bucket].push(...p,r*w,r*depth,h*height,col,1,v,angle,id)
    stats.crowns++
    // Break up the large, flat undersides at eye level. Add stepped side
    // shoots just to the lowest tier on each load-bearing branch. The
    // parent's phase and point of attachment carry through the whole spray.
    if(!town&&support===1&&l===0){
     const a=cos(angle),b=sin(angle),dx=p[0]-x,dz=p[1]-z
     const W=r*w,D=r*depth,H=h*height
     const q=jwGrovePhase(p[0],p[1],p[2]),t=jwGrovePhase(p[2],p[0],p[1])
     const sign=q<.5?1:-1,sideways=abs(dx*a-dz*b)<abs(dx*b+dz*a)
     const face=(sideways?dx*b+dz*a:dx*a-dz*b)<0?-1:1
     function spray(u,vv,y,w,d,g,shade,tilt){
      const U=W*face*(sideways?vv:u),V=D*face*(sideways?u:vv)
      const px=p[0]+U*a+V*b,pz=p[1]+V*a-U*b,py=p[2]+H*y
      const sw=W*(sideways?d:w),sd=D*(sideways?w:d),sh=H*g
      if(py-sh*.5<groundY+2.19)return
      if(wall&&(px-x)*wall[0]+(pz-z)*wall[1]+wall[2]<hypot(sw,sd)*.5+.09)return
      fringes[+deciduous].push(px,pz,py,sw,sd,sh,tint(col,shade),1,v,angle+tilt,id)
      if(deciduous)anchors.push(...p)
      stats.crowns++
     }
     spray(.511+.058*t,.188*sign,-.186-q*.177,.38,.57,.461,1.089,.223)
     spray(.293,-sign*(.3+.113*t),-.441,.475,.367+q*.159,.286+t*.234,.928,-.216)
     spray(.072+.18*t,sign*.413,-.509+.149*q,.326,.421,.294+t*.167,.956,.36)
     if(t<.78)spray(.49,-sign*.376,.122,.382,.467,.584,1.106,-.297)
     if(q>.2)spray(-.18,sign*.16,-.48-.024*q,.392,.324,.338,1.064,.42)
    }
    return stage
   }
   const point=(a,d,t)=>{
    let u=r*d*cos(a),v=r*d*sin(a)
    if(wall&&t>.412){
     // Form the crown away from the eaves. Keep its trunk and root in
     // the original planting well, and leave the street-facing side full.
     const [dx,dz,gap]=wall
     const lean=max(0,r*.998-gap-.767*(u*dx+v*dz))*min(1,(t-.412)/.114)
     u+=lean*dx;v+=lean*dz
    }
    return [x+u,z+v,y+t*h]
   }
   if(level===2){
    // The last residential rows are seen through the atmospheric fade.
    // Two forks keep a readable winter silhouette without flat ground dots.
    tuft(point(phi,0,.76),1.46,1.45,.484,0xedeee2,phi,0)
    for(let side of [-1,1]){
     const end=point(phi,.563*side,.67+.078*side)
     branch(point(phi,0,.353+.093*side),end,s*.56,-2,bark)
     tuft(end,.962,1.13,.405,side>0?0xe6e9e0:0xd4dace,phi+.4*side,0)
    }
    continue
   }
   const fork=point(phi,0,.396),knee=point(phi,.104,.656),top=point(phi+.736,.13,.91)
   branch(fork,knee,s*.666,-2,dark)
   branch(knee,top,s*.32,deciduous?-2:0,bark,deciduous)
   tuft(knee,1.37,1.27,.401,0xd6d9ce,phi,0)
   tuft(top,.91,.94,.202,0xfcfff6,phi+.337,0)
   for(let i=0;i<n;i++){
    const a=phi+side*i*2.39996+rnd()*.322,t=i/(n-1)
    const b=a+.42*(rnd()-.5),d=(.839-.254*t)*spread
    const base=point(phi,0,.249+.153*t)
    const mid=point(a,.493*d,.426+.155*t+.075*rnd())
    const root=point(b,d,.527+.232*t+.085*rnd())
    const crown=point(b+.152+slant,d+.115+.11*rnd(),.635+.202*t+.079*rnd())
    const f=point(a-.481+slant,d*.97,.60+.164*t+.066*rnd())
    if(deciduous&&!town){
     branch(root,point(b+.349+slant,d+.166,.604+.214*t),s*.095,2,tip)
     branch(f,point(a-.625+slant,d+.125,.672+.171*t+.081*rnd()),s*.093,2,tip)
     branch(f,point(a-.417,d*.848,.716+.19*t),s*.085,2,tip)
     branch(crown,point(b+.095+slant,d+.19+rnd()*.087,.747+.202*t),s*.076,2,tip)
    }
    const near=tuft(root,.86+.21*rnd(),.85+.231*rnd(),.274+.068*rnd(),i%2?0xe3e8dc:0xd5d8cf,b,0,1)
    const trim=tuft(crown,.513+.157*rnd(),.58,.145+.062*rnd(),i%2?0xf1f4e9:0xfffef5,b+.36,1,2)
    tuft(f,.536,.597,.17,0xe6ebdf,a-.37,2,3)
    const normal=i<3?-1:0,stage=near<0?-2:near===1?-1:normal
    const early=stage<normal
    branch(base,mid,s*(.493-.117*t),stage,dark,early)
    branch(mid,root,s*.263,stage,bark,early)
    branch(root,crown,s*.147,trim===2?0:1,tip,trim===2)
    branch(mid,f,s*.182,1,bark)
    if(i<3){
     const p=point(a+i*1.39,.467,.815+.086*rnd())
     const held=tuft(p,.746,.725,.196,0xf6faed,a,1,2)
     branch(knee,p,s*.181,held===2?0:1,bark,held===2)
    }
   }
  }
  // A single instanced draw per group, ordered by descending visual size.
  // Reducing the draw range does not reallocate buffers or change the tree.
  let bounds
  for(const base of [0,5]){
   const count=[],parts=[],coarse=[]
   let length=0
   for(let i=base;i<(base?11:5);i++){
    parts.push(bins[i])
    length+=bins[i].length
    if(i<3){
     // Omit extra support twigs in summer, and once leaves have fallen.
     coarse.push(length/11)
     parts.push(extra[i])
     length+=extra[i].length
    }
    count.push(length/11)
    // Draw roots and seasonal grass only in the closest range, before
    // the fine twigs hidden by the summer crown. Reuse this tile's buffer.
    if(i===3){
     parts.push(...ground,fringes[0]);length+=groundCount*11+fringes[0].length
    }
    if(i===10){parts.push(fringes[1]);length+=fringes[1].length}
   }
   if(length){
    const arr=[].concat(...parts)
    const mesh=put(base?4:0,arr,30)
    mesh.userData.grove=base?[count[0],count[2],count[4],count[5],length/11]:count
    if(!base){bounds=mesh.boundingBox;mesh.userData.groveCoarse=coarse;mesh.userData.groveGround=groundCount+fringes[0].length/11}
    else {
     mesh.userData.groveSummer=[count[1],count[3],count[5]]
     mesh.userData.groveBounds=bounds
     if(anchors.length){
      const first=count[5],tips=mesh.userData.fans=new Float32Array(mesh.count*3)
      tips.set(anchors,first*3)
      for(let i=first;i<mesh.count;i++)mesh.userData.flush[i]=jwGrovePhase(tips[3*i],tips[3*i+1],tips[3*i+2])
     }
    }
    if(town)mesh.name=base?'校外季节树冠':'校外树木'
   }
  }
 }
 current.groveTrees=null
 current.treeSeasons=stats
 jwLeafField()
}

function jwMapGroveDetail(unit){
 return unit<.071?4:unit<.151?3:unit<.329?2:unit<.853?1:0
}
function jwGroveDetail(mesh,cam,shadowPass){
 const {grove,deciduous}=mesh.userData
 let detail
 if(shadowPass)detail=shadowPass==='near'?4:season===3?3:2
 else if(walkState){
  const b=mesh.userData.groveBounds||mesh.boundingBox,{x,z}=cam.position
  const dx=max(0,b.min.x-x,x-b.max.x),dz=max(0,b.min.z-z,z-b.max.z)
  const d2=dx*dx+dz*dz
  if(cam.far<=800&&d2>530*530){mesh.visible=false;return}
  detail=d2<64*64?4:d2<121*121?3:d2<214*214?2:d2<360*360?1:0
 }else detail=jwMapGroveDetail(view.span/D)
 // Far summer crowns hide thin branches. Keep the frame of every bare
 // tree visible on the winter map, even at the full campus extent.
 if(season===3)detail=max(detail,2)
 if(season===1&&detail===4&&!deciduous)mesh.count=grove[3]+mesh.userData.groveGround
 else if(deciduous&&season===1&&detail<4)mesh.count=mesh.userData.groveSummer[min(detail,2)]
 else if(!deciduous&&detail<3&&(season===1||season===3))mesh.count=mesh.userData.groveCoarse[detail]
 else mesh.count=grove[detail]
 mesh.visible=mesh.count>0
}

// Mark only tree sprays as seasonal, even when they share the ivy shader.
const jwLeafTips=86
function jwFallSite(x,z,r,tone,shape){
 // Reserve the ends of the palette for the two surveyed species so a
 // yellow broadleaf canopy doesn't automatically scatter ginkgo fans.
 const dye=shape==='ginkgo'?.97:shape==='willow'?.07:tone>.76?.77:tone>.47?.22:.44
 ;(current.leafSites??=[]).push([x,z,r,dye])
}
function jwLeafField(){
 // Red = concentration, green = leaf family and colour. The downwind
 // side gets a longer drift. Draw individual leaves in world space, so no
 // mesh per leaf is needed and the pattern is stable across view changes.
 const size=mobile?768:1280,scale=size/1536,data=new Uint8Array(size*size*2)
 for(let [x,z,r,dye] of current.leafSites||[]){
  x=(x-96+.37*r)*scale-.5;z=(z+96+.103*r)*scale-.5
  const rx=(2.13*r+1.26)*scale,rz=rx*.83
  // A transparent rim keeps clamp-to-edge samples from repeating an entire
  // leaf bed across the distant city when the camera passes the map edge.
  for(let j=max(1,floor(z-rz));j<min(size-1,ceil(z+rz));j++){
   const dz=(j-z)/rz
   for(let i=max(1,floor(x-rx));i<min(size-1,ceil(x+rx));i++){
    const dx=(i-x)/rx,a=1-dz*dz-dx*dx
    if(a<=0)continue
    const k=2*(i+j*size),w=round(225*a*a)
    if(w>data[k])data[k+1]=round(255*dye)
    data[k]=min(255,max(w,data[k])+.27*min(w,data[k]))
   }
  }
 }
 current.treeSeasons.leafSites=current.leafSites?.length||0
 current.leafSites=null
 const tex=new T.DataTexture(data,size,size,T.RGFormat,T.UnsignedByteType)
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 uni.tLeafFall.value?.dispose()
 uni.tLeafFall.value=tex
}
function jwLitterGL(){return `
uniform sampler2D tLeafFall;
void jwLitter(inout vec3 c,float snowCover){
 // One species per leaf, even where two canopies overlap. Sample the
 // centre of the cell so the shape can't change across its own blade.
 vec2 p=wp.xz*3.22,cell=floor(p);
 vec2 drift=texture2D(tLeafFall,((cell+.5)/3.22+vec2(-96.,96.))/1536.).rg;
 float pix=max(fwidth(wp.x),fwidth(wp.z));
 if(drift.r<.008||snowCover>.95)return;
 bool fan=drift.g>.861,willow=drift.g<.14;
 float warm=fan?.057:willow?.293:drift.g;
 float m=hash(floor(cell*vec2(.211,.484)));
 float cover=drift.r*(.35+.98*m);
 vec3 amber=mix(vec3(.847,.523,.127),vec3(.731,.278,.094),warm);
 // Let both the amber tint and the blades show through thin patches.
 float exposed=1.-smoothstep(0.,.95,snowCover);
 c=mix(c,amber,.103*drift.r*exposed);
 float fade=exposed*(1.-smoothstep(.048,.209,pix));
 float take=hash(cell+.335);
 if(fade<.004||take>.66*cover)return;
 float u=hash(cell+51.1),v=hash(cell+111.9);
 vec2 a=fract(p)-.5+(vec2(u,v)-.5)*.46;
 float spin=6.283185*hash(cell+705.);
 vec2 d=vec2(cos(spin),sin(spin));
 vec2 b=floor((vec2(dot(a,d),dot(a,d.yx*vec2(-1.,1.)))*(11.+u*5.))+.5);
 float y=b.y,x=abs(b.x);
 // A notched, two-lobed fan on Shaohua Avenue; a narrow bent blade
 // under the waterside willows. Both keep the existing pixel grid.
 if(willow&&y>=2.)x=abs(b.x-sign(v-.5));
 bool blade=fan?y>=-1.&&y<=3.&&x<=y+1.&&x<=5.-y&&!(x<.5&&y>=2.):
  willow?y>=-2.&&y<=3.&&x<=(abs(y-.5)<2.?1.:0.):
  y>=-2.&&y<=3.&&x+abs(y-.5)*.82<=2.55;
 bool stem=x<.5&&y>=-3.&&y<0.;
 if(blade||stem){
  float hue=hash(cell+208.29)*(fan?.49:.72)+.42*warm;
  vec3 leaf=hue<.41?vec3(1.,.783,.143):hue<.68?vec3(.99,.515,.084):
   hue<.854?vec3(.773,.278,.098):vec3(.557,.216,.113);
  if(willow)leaf=mix(vec3(.869,.716,.205),vec3(.645,.362,.076),hue);
  leaf*=.84+.23*v+y*.051;
  if(stem||(!fan&&x<.5))leaf*=.753;
  c=mix(c,leaf,fade);
 }else if(abs(y)<3.&&x<3.&&b.x>0.)c*=1.-.093*fade;
}
`}
