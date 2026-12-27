// Branches stay put throughout the year. Each crown grows from its own
// permanent fork, with a repeatable bud / leaf-retention phase per spray.
function jwKeepSummerShape(mesh){
 const src=mesh.instanceMatrix.array,phase=new Float32Array(mesh.count)
 for(let i=0;i<mesh.count;i++){
  const j=i*16,a=Math.imul(round(src[j+12]*17),1597334677)^Math.imul(round(src[j+14]*29),2246822519)^Math.imul(round(src[j+13]*37),3266489917)
  phase[i]=(a>>>0)/4294967296
 }
 mesh.userData.summer=src.slice()
 mesh.userData.flush=phase
}
function jwResizeCrowns(){
 // Keep the maximum (summer) bounds for culling. Only the leaves change
 // buffers, never the wood, paths, obstacles or trajectories.
 if(season!==3)for(const mesh of current.batches){
  const {summer,flush}=mesh.userData
  if(!summer)continue
  const mat=mesh.instanceMatrix,m=mat.array
  const {tone,code}=mesh.geometry.attributes
  m.set(summer)
  if(season!==1)for(let i=0;i<flush.length;i++){
   const j=i*16,q=season===0?.398+.307*flush[i]:.834-.33*flush[i]
   // Retain the root of hanging willow sprays when the leaves thin.
   const h=summer[j+5],kind=tone.array[i*4+3],v=code.array[i*3+1]
   const hanging=(kind===65||kind===38)&&v<2.6&&h>3.5*max(abs(summer[j]),abs(summer[j+8]))
   // The redwoods keep a narrow taper along the leader. Ginkgo fans
   // grow upwards from the tip of each twig, willow catkins hang down.
   const spire=kind===65&&v>.775&&v<.84
   const vertical=hanging?.65+.35*q:spire?.796+.204*q:q
   m[j]*=q;m[j+2]*=q;m[j+8]*=q;m[j+10]*=q
   m[j+5]=h*vertical
   const anchor=hanging?.5:kind===65&&v>.57&&v<.77?-.32:0
   m[j+13]+=anchor*h*(1-vertical)
  }
  mat.needsUpdate=true
 }
 current.canopySeason=season
}
function jwGroveMeshes(put){
 const tiles=new Map()
 for(const tree of current.groveTrees||[]){
  const key=floor(tree[0]/136)+128*floor(tree[1]/136)
  if(!tiles.has(key))tiles.set(key,[])
  tiles.get(key).push(tree)
 }
 const stats={bare:0,broadleaf:0,branches:0,crowns:0}
 // Pack by tile and detail level. Only draw the fork tips close up.
 for(const trees of tiles.values()){
  const bins=Array.from({length:10},()=>[])
  for(const [x,z,y,h,r,s,bark,v,groundY] of trees){
   const deciduous=v>=.24,leafLayer=deciduous?5:0
   stats.broadleaf++
   if(deciduous)stats.bare++
   let state=Math.imul(round(x*61),2654435761)^Math.imul(round(z*61),1597334677)
   const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   const phi=rnd()*TAU,spread=.847+.25*rnd(),n=h>10?6:5
   const slant=rnd()*.256-.128,side=rnd()>.5?1:-1
   const dark=tint(bark,.815),tip=tint(bark,1.12)
   function branch(a,b,g,l,col){
    const dx=b[0]-a[0],dz=b[1]-a[1],dy=b[2]-a[2]
    bins[l+2].push((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,
     hypot(dx,dz,dy)+g*.65,g,g,col,overheadSteel,atan2(dy,hypot(dx,dz)),atan2(-dz,dx),0)
    stats.branches++
   }
   function tuft(p,w,depth,height,col,angle,l){
    bins[leafLayer+l].push(...p,r*w,r*depth,h*height,col,1,v,angle,0)
    stats.crowns++
   }
   const point=(a,d,t)=>[x+r*d*cos(a),z+r*d*sin(a),y+t*h]
   const fork=point(phi,0,.396),knee=point(phi,.104,.656),top=point(phi+.736,.13,.91)
   branch(fork,knee,s*.666,-2,dark)
   branch(knee,top,s*.32,0,bark)
   if(h>7.5)for(let i=0;i<3;i++){
    const a=phi+i*2.0944
    branch([x,z,groundY+.72*s],[x+s*cos(a)*1.08,z+s*sin(a)*1.08,groundY+.025*s],s*.33,1,dark)
   }
   tuft(knee,1.37,1.27,.401,0xd6d9ce,phi,0)
   tuft(top,.91,.94,.202,0xfcfff6,phi+.337,0)
   for(let i=0;i<n;i++){
    const a=phi+side*i*2.39996+rnd()*.322,t=i/(n-1)
    const b=a+.42*(rnd()-.5),d=(.839-.254*t)*spread
    const base=point(phi,0,.249+.153*t)
    const mid=point(a,.493*d,.426+.155*t+.075*rnd())
    const root=point(b,d,.527+.232*t+.085*rnd())
    const crown=point(b+.152+slant,d+.115+.11*rnd(),.635+.202*t+.079*rnd())
    branch(base,mid,s*(.493-.117*t),i<3?-1:0,dark)
    branch(mid,root,s*.263,i<3?-1:0,bark)
    branch(root,crown,s*.147,1,tip)
    const f=point(a-.481+slant,d*.97,.60+.164*t+.066*rnd())
    branch(mid,f,s*.182,1,bark)
    if(deciduous){
     branch(root,point(b+.349+slant,d+.166,.604+.214*t),s*.095,2,tip)
     branch(f,point(a-.625+slant,d+.125,.672+.171*t+.081*rnd()),s*.093,2,tip)
     branch(f,point(a-.417,d*.848,.716+.19*t),s*.085,2,tip)
     branch(crown,point(b+.095+slant,d+.19+rnd()*.087,.747+.202*t),s*.076,2,tip)
    }
    tuft(root,.86+.21*rnd(),.85+.231*rnd(),.274+.068*rnd(),i%2?0xe3e8dc:0xd5d8cf,b,0)
    tuft(crown,.513+.157*rnd(),.58,.145+.062*rnd(),i%2?0xf1f4e9:0xfffef5,b+.36,1)
    tuft(f,.536,.597,.17,0xe6ebdf,a-.37,2)
    if(i<3){
     const p=point(a+i*1.39,.467,.815+.086*rnd())
     branch(knee,p,s*.181,1,bark)
     tuft(p,.746,.725,.196,0xf6faed,a,1)
    }
   }
  }
  // A single instanced draw per group, ordered by descending visual size.
  // Reducing the draw range does not reallocate buffers or change the tree.
  for(const base of [0,5]){
   const count=[],arr=[]
   for(let i=base;i<base+5;i++){
    for(const a of bins[i])arr.push(a)
    count.push(arr.length/11)
   }
   if(arr.length)put(base?4:0,arr,30).userData.grove=count
  }
 }
 current.groveTrees=null
 current.treeSeasons=stats
 jwLeafField()
}

function jwGroveDetail(mesh,cam,shadowPass){
 const {grove,deciduous}=mesh.userData
 let detail
 if(shadowPass)detail=season===3?3:2
 else if(walkState){
  const b=mesh.boundingBox,{x,z}=cam.position
  const dx=max(0,b.min.x-x,x-b.max.x),dz=max(0,b.min.z-z,z-b.max.z)
  const d2=dx*dx+dz*dz
  if(cam.far<=800&&d2>530*530){mesh.visible=false;return}
  detail=d2<64*64?4:d2<121*121?3:d2<214*214?2:d2<360*360?1:0
 }else{
  const unit=view.span/D
  detail=unit<.071?4:unit<.151?3:unit<.329?2:unit<.853?1:0
 }
 // Far summer crowns hide thin branches. Keep the frame of every bare
 // tree visible on the winter map, even at the full campus extent.
 if(season===3)detail=max(detail,2)
 if(season===1&&detail===4)detail=3
 if(deciduous)detail=min(detail,2)
 mesh.count=grove[detail]
 mesh.visible=mesh.count>0
}

// Mark only tree sprays as seasonal, even when they share the ivy shader.
const jwLeafTips=86
function jwFallSite(x,z,r,tone){
 ;(current.leafSites??=[]).push([x,z,r,tone])
}
function jwLeafField(){
 // Red = concentration, green = parent tree's autumn palette. The downwind
 // side gets a longer drift. Draw individual leaves in world space, so no
 // mesh per leaf is needed and the pattern is stable across view changes.
 const size=mobile?768:1280,scale=size/1536,data=new Uint8Array(size*size*2)
 for(let [x,z,r,t] of current.leafSites||[]){
  x=(x-96+.37*r)*scale-.5;z=(z+96+.103*r)*scale-.5
  const rx=(2.13*r+1.26)*scale,rz=rx*.83
  const warm=t>.76?.85:t>.47?.14:.44
  for(let j=max(0,floor(z-rz));j<min(size,ceil(z+rz));j++){
   const dz=(j-z)/rz
   for(let i=max(0,floor(x-rx));i<min(size,ceil(x+rx));i++){
    const dx=(i-x)/rx,a=1-dz*dz-dx*dx
    if(a<=0)continue
    const k=2*(i+j*size),w=round(225*a*a)
    if(w>data[k])data[k+1]=round(255*warm)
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
void jwLitter(inout vec3 c){
 vec2 drift=texture2D(tLeafFall,(wp.xz+vec2(-96.,96.))/1536.).rg;
 float pix=max(fwidth(wp.x),fwidth(wp.z));
 if(drift.r<.008)return;
 vec2 p=wp.xz*3.22,cell=floor(p);
 float m=hash(floor(wp.xz*vec2(.68,1.56)));
 float cover=drift.r*(.35+.98*m);
 vec3 amber=mix(vec3(.847,.523,.127),vec3(.731,.278,.094),drift.g);
 c=mix(c,amber,.103*drift.r);
 float fade=1.-smoothstep(.048,.209,pix);
 float take=hash(cell+.335);
 if(fade<.004||take>.66*cover)return;
 float u=hash(cell+51.1),v=hash(cell+111.9);
 vec2 a=fract(p)-.5+(vec2(u,v)-.5)*.46;
 float spin=6.283185*hash(cell+705.);
 vec2 d=vec2(cos(spin),sin(spin));
 vec2 b=floor((vec2(dot(a,d),dot(a,d.yx*vec2(-1.,1.)))*(11.+u*5.))+.5);
 float y=b.y,x=abs(b.x);
 bool fan=u>.48&&drift.g<.42;
 bool blade=fan?y>=-1.&&y<=2.&&x<=y+1.&&x<3.&&!(x<.5&&y>1.):
  y>=-2.&&y<=3.&&x+abs(y-.5)*.82<=2.55;
 bool stem=x<.5&&y>=-3.&&y<0.;
 if(blade||stem){
  float hue=hash(cell+208.29)*.72+.42*drift.g;
  vec3 leaf=hue<.41?vec3(1.,.783,.143):hue<.68?vec3(.99,.515,.084):
   hue<.854?vec3(.773,.278,.098):vec3(.557,.216,.113);
  leaf*=.84+.23*v+y*.051;
  if(stem||(!fan&&x<.5))leaf*=.753;
  c=mix(c,leaf,fade);
 }else if(abs(y)<3.&&x<3.&&b.x>0.)c*=1.-.093*fade;
}
`}
