// Partition once. Nearby pedestrians use the exact same oriented boxes as the scene.
// Splitting tiny trim from silhouettes avoids drawing sub-pixel railings across the entire island.
let walkState=null,walkCam=new T.PerspectiveCamera(62,1,.074,720)
walkCam.layers.enableAll();camera.layers.enableAll()
const walkKey=(x,z)=>floor(x/10)+floor(z/10)*4096
// The campus batches use rigid unit cubes with world-space instance
// matrices. Select the facing side of each pair for the eye and the sun.
// Moving models and custom geometries retain their original indices.
const jwPairFlag=new T.Float32BufferAttribute(new Float32Array(24).fill(1),1)
const jwPairIndex=(()=>{
 const all=new T.BoxGeometry().index.array,order=new Uint16Array(36)
 for(const [i,face] of [0,2,4,1,3,5].entries())order.set(all.subarray(face*6,face*6+6),i*6)
 return new T.Uint16BufferAttribute(order,1)
})()
// Render the thin sports-fence panels together after opaque surfaces.
// Each diagonal family covers a fraction of a pixel. Integrate both bands
// separately so grazing angles never turn a strand into a row of dots.
function jwSportsWire(){
 return new T.ShaderMaterial({
  uniforms:uni,defines:{JW_FACE_PAIRS:1},vertexShader:vs,
  transparent:true,depthWrite:false,
  fragmentShader:`
flat in vec4 vc;
flat in vec2 id;
flat in vec2 panelSize;
varying vec2 st;
varying vec3 vn;
varying vec3 wp;
uniform vec3 ambient,sunColor,sunDir;
uniform float haze;
void main(){
 if(panelSize.x<.09||abs(vn.y)>.1)discard;
 vec2 q=st*panelSize*mix(3.16,5.45,id.y);
 vec2 grid=vec2(q.x+q.y,q.x-q.y);
 vec2 w=max(fwidth(grid),vec2(.0001));
 vec2 reach=.5*w-abs(fract(grid)-.5);
 vec2 cover=(clamp(reach+.036,vec2(0.),w)-clamp(reach-.036,vec2(0.),w))/w;
 cover*=1.-smoothstep(vec2(.157),vec2(.483),w);
 float a=cover.x+cover.y-cover.x*cover.y;
 if(a<.005)discard;
 vec3 lit=vc.rgb*(ambient+sunColor*(.37+.38*abs(dot(vn,sunDir))));
 gl_FragColor=vec4(lit,a*exp(-.028*haze*distance(cameraPosition,wp)));
}`
 })
}
function buildWalkWorld(arr){
 const wire=[]
 const tiles=new Map(),cells=current.walkCells=new Map(),batches=current.batches=[]
 function obstacle(o){
  const {x,z,w,d,c,s}=o,dx=abs(c)*w+abs(s)*d+.74,dz=abs(s)*w+abs(c)*d+.74
  for(let i=floor((x-dx)/10);i<=floor((x+dx)/10);i++)
   for(let j=floor((z-dz)/10);j<=floor((z+dz)/10);j++){
    let id=i+j*4096
    if(!cells.has(id))cells.set(id,[])
    cells.get(id).push(o)
   }
 }
 const frame=current.avenueFrame
 let rideEnd=0
 const kinds=new Set()
 for(let i=0;i<arr.length;i+=11){
  let x=arr[i],z=arr[i+1],y=arr[i+2],w=arr[i+3],d=arr[i+4],h=arr[i+5],kind=arr[i+7],a=arr[i+9],n=arr[i+10]
  let alpha=kind===35||kind===45||kind===52||kind===53||kind===57||kind===61||kind===62||kind===67||kind>=37&&kind<=39||kind===16||kind===17
  let longest=max(w,d,h),mid=w+d+h-longest-min(w,d,h),area=mid*longest
  let level=kind===87?0:alpha?3:area<.37&&mid<.45?2:area<2.5&&mid<1.27?1:0
  if(frame&&i>=frame.start&&i<frame.end)level=frame.levels[(i-frame.start)/11]??level
  // Winter trees lose their canopy in the shadow and reflection passes too.
  const drops=kind===65||kind===59||(kind===1||kind===56)&&arr[i+8]>=.24||kind===jwLeafTips
  const fence=kind===35&&arr[i+8]>=0&&d<.05
  const key=(floor(x/124)+128*floor(z/124))*8+(drops?4:0)+level
  let bucket=fence?wire:tiles.get(key)
  if(!bucket){bucket=[];tiles.set(key,bucket)}
  // Tile only offsets. The source records stay intact until upload.
  bucket.push(i)
  kinds.add(kind)
  let bike=current.rideBounds?.get(i)
  if(bike){obstacle(bike.o);rideEnd=bike.end}
  if(i<rideEnd)continue
  if(kind<0||kind===jwLeafTips||kind===24||kind===45||kind===16||kind===17||kind===37||kind===38||kind===39||kind===62||kind===65||kind===67||kind===70||kind===77||kind===78||y-h/2>18||y+h/2<-.85||w+d<.134)continue
  obstacle({x,z,w:w/2,d:d/2,c:cos(a),s:sin(a),top:y+h/2,base:y-h/2,n,kind})
 }
 for(const extra of current.walkExtras??[])obstacle(extra)
 current.kinds=[...kinds].sort((a,b)=>a-b)
 // Dense details occur in pockets (atriums, parked cycles).
 // Refine only those tiles, leaving the already compact campus draw list alone.
 function put(key,arr,span=124,offsets=null){
  const level=key&3
  if(span>=31&&level>=2&&offsets&&offsets.length>2688){
   const side=span*.5,bins=[[],[],[],[]]
   for(const i of offsets){
    const k=(floor(arr[i]/side)&1)+2*(floor(arr[i+1]/side)&1)
    bins[k].push(i)
   }
   for(const list of bins)if(list.length)put(key,arr,side,list)
   return
  }
  const m=blocksMesh(arr,mainMat,offsets)
  m.geometry.setIndex(jwPairIndex)
  m.geometry.setAttribute('pairedFace',jwPairFlag)
  m.matrixAutoUpdate=false;m.matrixWorldAutoUpdate=false
  // Compute the exact bounds of the tilted unit cubes while the static
  // matrices are hot, instead of transforming eight corners per instance.
  const ma=m.instanceMatrix.array
  let x=Infinity,y=Infinity,z=Infinity,u=-Infinity,v=-Infinity,w=-Infinity
  for(let i=0;i<ma.length;i+=16){
   const a=.5*(abs(ma[i])+abs(ma[i+4])+abs(ma[i+8]))
   const b=.5*(abs(ma[i+1])+abs(ma[i+5])+abs(ma[i+9]))
   const c=.5*(abs(ma[i+2])+abs(ma[i+6])+abs(ma[i+10]))
   const dx=ma[i+12],dy=ma[i+13],dz=ma[i+14]
   x=min(x,dx-a);y=min(y,dy-b);z=min(z,dz-c);u=max(u,dx+a);v=max(v,dy+b);w=max(w,dz+c)
  }
  if(key&4)jwKeepSummerShape(m,offsets)
  // A folded fan stays between its summer box and the branch end.
  // The supporting twig can belong to a different batch.
  const tips=m.userData.fans
  if(tips)for(let i=0;i<tips.length;i+=3)if(tips[i+2]){
   x=min(x,tips[i]);y=min(y,tips[i+2]);z=min(z,tips[i+1])
   u=max(u,tips[i]);v=max(v,tips[i+2]);w=max(w,tips[i+1])
  }
  m.boundingBox=new T.Box3(V(x-.002,y-.002,z-.002),V(u+.002,v+.002,w+.002))
  m.boundingSphere=m.boundingBox.getBoundingSphere(new T.Sphere())
  m.frustumCulled=true
  if(level>=2)m.layers.set(1)
  if(level===2)m.layers.enable(2)
  m.userData.level=level;m.userData.deciduous=!!(key&4)
  world.add(m);batches.push(m)
  return m
 }
 for(let [key,bucket] of tiles)put(key,arr,124,bucket)
 if(wire.length)put(3,arr,0,wire).material=jwSportsWire()
 current.avenueFrame=null
 jwGroveMeshes(put)
 // Only one phase of the pond goes through the view and its mirror.
 if(current.pondForms){
  current.pondBlocks=current.pondForms.map(group=>group.map(arr=>put(3,arr)))
  current.pondForms=null
 }
 if(current.peonyForms){
  current.peonyBlocks=current.peonyForms.map((arr,i)=>put(i?3:2,arr))
  current.peonyForms=null
 }
}
// Do this *after* the reflection. A dry bank behind us can still be seen in
// a puddle. The next frame always sets visibility from the full list again.
const trimMatrix=new T.Matrix4(),trimClip=new T.Frustum()
function trimWorld(cam){
 trimClip.setFromProjectionMatrix(trimMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 // Test the same farthest box corner as Frustum.intersectsBox.
 const planes=trimClip.planes
 for(const m of current.mapLOD?.items||current.batches)if(m.visible){
  const a=m.boundingBox.min,b=m.boundingBox.max
  for(let i=0;i<6;i++){
   const p=planes[i],n=p.normal
   if(n.x*(n.x>0?b.x:a.x)+n.y*(n.y>0?b.y:a.y)+n.z*(n.z>0?b.z:a.z)+p.constant<0){
    m.visible=false;break
   }
  }
 }
}
function lodView(cam,shadowPass=false){
 if(current.meadow)current.meadow(cam,shadowPass)
 const visibleTrim=walkState||view.span/D<.53,visibleMid=walkState||view.span/D<1.45
 // Panning and orbiting do not change map detail. Restore the full list
 // before the reflection, then clip against the new camera as usual.
 if(walkState||shadowPass)current.mapLOD=null
 else{
  const grove=jwMapGroveDetail(view.span/D),last=current.mapLOD
  if(last&&last.season===season&&last.grove===grove&&last.visibleTrim===visibleTrim&&last.visibleMid===visibleMid){
   for(const m of last.items)m.visible=true
   return
  }
  current.mapLOD={season,grove,visibleTrim,visibleMid,items:[]}
 }
 for(let mesh of current.batches){
  const l=mesh.userData.level
  mesh.geometry.drawRange.count=18
  if(season===3&&mesh.userData.deciduous){mesh.visible=false;continue}
  if(mesh.userData.grove){jwGroveDetail(mesh,cam,shadowPass);continue}
  if(shadowPass){mesh.visible=l<(shadowPass==='near'?3:2);continue}
  if(walkState&&cam.far>800){mesh.visible=l<2;continue}
  if(walkState){
   let b=mesh.boundingSphere,r=b.radius+[530,260,130,210][l],d=cam.position.distanceToSquared(b.center)
   mesh.visible=d<=r*r
  }else mesh.visible=l===0||l===1&&visibleMid||l===3&&visibleMid||l===2&&visibleTrim
 }
 // Wet pavement copies source.count even from hidden meshes. Keep its
 // local reflection in season without undoing distance or shadow culling.
 if(current.pondBlocks)for(let q=0;q<4;q++)for(let m of current.pondBlocks[q]){
  m.count=q===season?m.instanceMatrix.count:0
  if(!m.count)m.visible=false
 }
 if(current.peonyBlocks)for(let i=0;i<3;i++){
  const m=current.peonyBlocks[i]
  const active=i===0?season===0:i===1?season!==3:season===3
  m.count=active?m.instanceMatrix.count:0
  if(!active)m.visible=false
 }
 if(current.mapLOD)for(const m of current.batches)if(m.visible)current.mapLOD.items.push(m)
}
function onCampus(x,z){return jwInside(current.border,x,z)}
function inTile(o,x,z,r=.25){
 let dx=x-o.x,dz=z-o.z
 return abs(dx*o.c-dz*o.s)<o.w+r&&abs(dx*o.s+dz*o.c)<o.d+r
}
function bridgeLevel(x,z,y,normal=null){
 if(!jwBridge(x,z))return -1
 if(normal)normal.set(0,1,0)
 return max(0,jwGroundHeight(x,z))
}
function landAt(x,z,previous=null,r=.245,skipWater=false){
 if(!onCampus(x,z)||!skipWater&&jwWater(x,z,r))return null
 let base=(typeof yardLevels==='function'?yardLevels(x,z):null)??jwGroundHeight(x,z),level=base
 const cells=current.walkCells.get(walkKey(x,z))
 if(!cells)return base
 const step=previous===null?base+.58:previous+.365
 let ceiling=1e3
 for(let o of cells){
  if(o.top<level-.01||!inTile(o,x,z,r))continue
  if(o.top<=step+.01){if(inTile(o,x,z,.058))level=max(level,o.top)}
  else if(o.base<ceiling)ceiling=o.base
 }
 if(ceiling<level+1.89||previous!=null&&abs(previous-level)>.62)return null
 return level
}
function cameraBlock(x,z,y,r=.23){
 const cells=current.walkCells.get(walkKey(x,z))
 if(cells)for(let o of cells)if(o.top>y-r&&o.base<y+r&&inTile(o,x,z,r))return true
 return false
}
function safeLanding(x,z,r){
 // The first probe can step onto a raised platform. Test it once more using
 // the normal stride threshold so a bordering wall cannot trap the walker.
 const y=landAt(x,z,null,r)
 if(y==null||landAt(x,z,y,r)==null||cameraBlock(x,z,y+1.59))return null
 return [x,z,y]
}
function nearGround(x,z,reach=32,r=.27){
 const here=safeLanding(x,z,r)
 if(here)return here
 for(let d=.43;d<reach;d+=.42){
  for(let k=0;k<12+d*1.75;k++){
   const a=k*2.399963,u=x+d*cos(a),v=z+d*sin(a)
   const point=safeLanding(u,v,r)
   if(point)return point
  }
 }
 return null
}
function resolveArrivals(){
 for(let p of spots){
  let [x,z,u,v]=p.view
  let q=nearGround(x,z)
  p.start=q||nearGround(p.x,p.z,120)
  if(!p.start)throw Error('没有可步行位置 '+p.name)
  p.heading=atan2(u-p.start[0],p.start[1]-v)
  const look=max(1,hypot(u-p.start[0],v-p.start[1]))
  p.pitch=clamp(atan2((p.h<3?p.h*.58:min(12,p.h*.401))-1.58-p.start[2],look),-.5,.385)
  if(p.id==='cats')p.pitch=-.501
  if(p.id==='plaza')p.pitch=.149
  p.regularView=jwSight(p.id)
 }
}
function nearestPlace(x,z){
 let best=Infinity,item
 for(let p of spots){
  const d=min(hypot(x-p.x,z-p.z),hypot(x-p.start[0],z-p.start[1])+2.4)
  if(d<best){item=p;best=d}
 }
 return [item,best]
}



// The glazed atria are open wells in the walking mesh. Use surveyed ceiling
// footprints for precipitation, snow cover, and the bounce from indoor fittings.
const jwRoomsLit=[
 [918,642,71.824,-4.53,4.53,-85.5,-46.67,.39,15.71],
 [918,642,71.824,-20.54,-4.5,-71.121,-59.18,.39,4.71],
 [918,642,71.824,4.43,28.91,-72.81,-55.69,.38,15.66],
 // The stairs and the two reading galleries extend past the atrium glazing.
 [918,642,71.824,5.317,28.222,-76.897,-72.77,.68,8.209],
 [918,642,-57.892,-8.54,8.54,-62.308,-44.081,3.36,16.683],
 [793.194,662.402,21.099,10.621,36.564,-8.04,7.981,1.45,20.46],
 [793.194,662.402,21.099,36.471,43.51,-11.54,-3.44,1.7,5.45],
 [793.194,662.402,21.099,36.49,50.21,-3.45,3.45,1.43,5.91],
 [793.194,662.402,21.099,-30.45,-9.98,-8.033,9.065,1.457,20.756],
 [793.194,662.402,21.099,-36.12,-29.49,-5.74,.621,1.59,5.59],
 [793.194,662.402,21.099,-58.28,-38.8,-9.62,6.92,1.55,8.58],
 [793.194,662.402,21.099,-10.05,10.75,-4.92,4.92,5.88,20.23],
 [1142.45,358.41,-7,-12.65,6.47,-29.34,-6.85,-.1,16.72],
 [1142.45,358.41,-7,-5.13,5.13,-7.12,-.13,-.1,5.012],
 [1142.45,358.41,-7,-17.45,-14.51,-9.26,-1.47,.14,3.15],
 [886.992,351.611,-49,-17.32,17.32,-13.454,13.454,.23,12.98],
 [362.246,880.195,209.366,-2.63,2.63,-3.36,.312,.26,3.133],
 [362.246,880.195,209.366,-2.916,2.916,.11,2.369,.314,3.718],
 [412.765,954.84,-24.402,-4.527,4.527,-8.91,.171,.19,4.101],
 [911.8674,305.6247,-49,-10.83,10.59,-9.794,.398,.039,3.073],
 [715.015,897.617,-1.524,-20.38,-7.65,-40.2,-14.58,3.865,7.83],
 [715.015,897.617,-1.524,-6.24,42.86,-42.91,-10.97,-.034,16.934],
 [715.015,897.617,-1.524,-42.915,-10.98,-6.28,42.81,-.034,16.934],
 // The gym foyer follows two quarter-circle bays, below the plant deck.
 [715.015,897.617,-1.524,-35.17,30.04,-35.17,30.04,-.034,11.61,true],
 [706.914,742.609,196.149,-5.244,5.244,-4.97,.02,.594,6.14],
 [1227.489,487.176,90,-5.609,5.609,-2.949,2.98,.141,3.15]
].map(([x,z,a,l,r,b,f,lo,hi,curved=false])=>{
 const c=cos(rad*a),s=sin(rad*a),u=(l+r)*.5,v=(b+f)*.5
 const w=(r-l)*.5,d=(f-b)*.5
 return {x:x+u*c-v*s,z:z+u*s+v*c,w,d,lo,hi,c,s:-s,bound:w+d+.04,curved,du:u,dv:v}
})
// Most instances lie well outside any atrium. Index the same conservative
// bounds once, retaining the exact rotated test on candidate rooms.
const jwRoomTiles=new Map()
for(const b of jwRoomsLit){
 for(let i=floor((b.x-b.bound)/48);i<=floor((b.x+b.bound)/48);i++)
  for(let j=floor((b.z-b.bound)/48);j<=floor((b.z+b.bound)/48);j++){
   const key=i+j*4096
   if(!jwRoomTiles.has(key))jwRoomTiles.set(key,[])
   jwRoomTiles.get(key).push(b)
  }
}
function jwInterior(x,z,y){
 const nearby=jwRoomTiles.get(floor(x/48)+floor(z/48)*4096)
 if(!nearby)return false
 for(let i=0;i<nearby.length;i++){
  const b=nearby[i]
  if(abs(x-b.x)>b.bound||abs(z-b.z)>b.bound||y<b.lo||y>b.hi)continue
  if(!inTile(b,x,z,.02))continue
  if(b.curved){
   // Light stops at the inner side of the lintel, not at the far
   // corner of a rectangular room. Keep both arena roofs outside.
   const u=(x-b.x)*b.c-(z-b.z)*b.s+b.du,v=(x-b.x)*b.s+(z-b.z)*b.c+b.dv
   if(u< -10.43&&v>=-7.14||v< -10.43&&u>=-7.14)continue
   if((30.662-u)**2+(30.662-v)**2<29.98**2||(35.823+u)**2+(35.823+v)**2<21.34**2)continue
  }
  return true
 }
 return false
}
function jwBounce(x,z,y,w,d,h,k,v,c,s){
 if(k===1||k===2||k===5||k===7||k===13||k===49||k===24||y>21)return 0
 // A thick podium can start more than a metre below the lobby. Classify
 // a tiled slab at the walking surface, leaving outdoor aprons exposed.
 if(k===12&&v<-.1&&v>-10)y+=h*.5
 if(!jwInterior(x,z,y)){
  // Deep masonry blocks can front a room on one side and the street on
  // the other. A negative value encodes just the four lit local faces.
  if(k!==12||h<1.58||max(w,d)<1.12)return 0
  const u=w*.5+.038,t=d*.5+.038
  return -((jwInterior(x+c*u,z-s*u,y)?1:0)|(jwInterior(x-c*u,z+s*u,y)?2:0)|
           (jwInterior(x+s*t,z+c*t,y)?4:0)|(jwInterior(x-s*t,z-c*t,y)?8:0))
 }
 // The integer part selects a contact mask. Leave other materials alone.
 const slice=k===12&&v<-.1&&v>-10?jwFloorSlice(x,z,y,w,d,c,s):0
 return slice+(h>6||w*d>95?.58:.93)
}
