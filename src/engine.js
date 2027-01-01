import * as T from '../vendor/three.module.js'
const PI=Math.PI,H=PI/2,TAU=PI*2,{sin,cos,hypot,sqrt,min,max,round,floor,ceil,atan2,abs,pow}=Math,V=(...args)=>new T.Vector3(...args),clamp=(v,a,b)=>min(b,max(a,v)),lerp=(x,y,u)=>x+(y-x)*u,ease=t=>t*t*(3-2*t),$=s=>document.getElementById(s),$$=s=>[...document.querySelectorAll(s)]
let seed=1999
function ran(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function pick(a){return a[~~(ran()*a.length)]}
function vary(a,b){return a+(b-a)*ran()}
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const rgb=c=>[(c>>16)/255,(c>>8&255)/255,(c&255)/255],color=c=>V(...rgb(c)),hx=c=>'#'+c.toString(16).padStart(6,'0')
function tint(c,b){return (min(255,(c>>16)*b)<<16)+(min(255,((c>>8)&255)*b)<<8)+floor(min(255,(c&255)*b))}
const stage=$('gl'),sky=$('sky'),world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,4600),tiny=()=>innerWidth<705, mobile=matchMedia('(pointer:coarse)').matches,less=matchMedia('(prefers-reduced-motion)').matches
let renderer,shadow,sm,rt,post,quadCam,mainMat,depthMat,leafDepthMat,terrainMat,lightCam
let W=innerWidth,D=innerHeight,ratio,now=0,stepTime=0,dirty=true,frames=0,site=0,tod=0,season=2,rain=false,reduce=less,flat=false,current,spots,by,visible=true
const moods=[
 {name:'晨光',time:'08:30',sun:[-520,700,435],ambient:[.745,.784,.843],direct:[.355,.319,.262],sky:['#99d4df','#d9efdd','#fff1cc'],cloud:'#fffdf2',sky2:'#f9edcf'},
 {name:'正午',time:'12:00',sun:[-300,900,262],ambient:[.79,.814,.86],direct:[.303,.288,.243],sky:['#74c6ec','#b9e9f4','#eef8d9'],cloud:'#fffef7',sky2:'#dcf4f9'},
 {name:'黄昏',time:'17:40',sun:[630,386,438],ambient:[.685,.615,.722],direct:[.56,.389,.212],sky:['#959ccf','#f7bba9','#fce49b'],cloud:'#ffe4ca',sky2:'#f5ad80'},
 {name:'夜色',time:'20:00',sun:[-382,582,-468],ambient:[.223,.302,.447],direct:[.124,.148,.228],sky:['#0a2045','#173d66','#2d6a82'],cloud:'#a8b6dc',sky2:'#364571'}
]
const SS=['春','夏','秋','冬'],DATES=['04.05','07.15','11.12','01.12'],weather=()=>wNames[skyType]
let uni={
 tWalkShadow:{value:null},shadowPatch:{value:new T.Vector4()},
 shadowSlope:{value:0},tLampField:{value:null},tFloor:{value:null},
 floorXY:{value:jwFloorSlices.map(({x,z,span:s,u,v,n})=>V(x-s*(.5+u/n),z-s*(.5+v/n),n/(12*s)))},tLeafFall:{value:null},
 tTown:{value:null},tTownRange:{value:null},townFrame:{value:new T.Vector3()},
 tShadow:{value:null},tLetters:{value:null},tInlay:{value:null},tMainStone:{value:null},tLand:{value:null},tCourt:{value:null},depthMatrix:{value:new T.Matrix4()},texel:{value:1/3072},skyDir:{value:V()},sunDir:{value:V()},ambient:{value:V()},sunColor:{value:V()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:V()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},roaming:{value:0},preview:{value:0}
}
// Link while the CPU lays out the campus. Only the object types and the
// render target matter here. The empty geometry is never drawn or uploaded.
function jwPrepareMap(){
 const layout=new T.BufferGeometry(),scene=new T.Scene()
 scene.add(new T.InstancedMesh(layout,mainMat,1),new T.Mesh(layout,terrainMat))
 renderer.setRenderTarget(rt)
 try{renderer.compile(scene,camera)}
 finally{renderer.setRenderTarget(null)}
 // A revoked context can never complete its old shader links. Stop checking
 // those programs as soon as the context is lost or replaced.
 const gl=renderer.getContext(),khr=gl.getExtension('KHR_parallel_shader_compile')
 if(!khr)return
 const programs=renderer.info.programs,links=programs.map(p=>p.program)
 return new Promise(resolve=>{
  function check(){
   if(gl.isContextLost()||renderer.info.programs!==programs||
      links.every(p=>gl.getProgramParameter(p,khr.COMPLETION_STATUS_KHR)))resolve()
   else setTimeout(check,10)
  }
  check()
 })
}
// Cover the remaining first-frame uploads with the main shader's link time.
// On synchronous drivers the regular first render already does this work.
function jwWarmFirstFrame(){
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return
 try{
  renderer.initTexture(uni.tLand.value)
  renderer.compile(post,quadCam)
  renderer.setRenderTarget(rt)
  renderer.compile(world,camera)
 }catch(e){
  // Leave any unfinished work for the regular render path.
  if(DEBUG)console.warn(e)
 }finally{renderer.setRenderTarget(null)}
}
function initGPU(){
 try{
 if(DEBUG&&location.search.includes('flat'))throw Error('flat mode')
 let ctx=stage.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:false,antialias:false,powerPreference:"high-performance"})
 if(!ctx)throw Error('no WebGL2')
 renderer=new T.WebGLRenderer({canvas:stage,context:ctx,alpha:true,antialias:false,premultipliedAlpha:false})
 renderer.setClearColor(0,0)
 renderer.setPixelRatio(1)
 renderer.autoClear=true
 const N=min(renderer.capabilities.maxTextureSize,mobile?2048:4096)
 // Only the depth texture is sampled. R8 leaves the dummy colour attachment
 // one byte per texel and keeps the full-resolution depth map intact.
 shadow=new T.WebGLRenderTarget(N,N,{format:T.RedFormat,depthTexture:new T.DepthTexture(N,N,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 uni.texel.value=1/N
 uni.tWalkShadow.value=jwShadowPlaceholder()
 lightCam=new T.OrthographicCamera(-800,800,800,-800,5,3500)
 depthMat=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,vertexShader:jwSunVS,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'})
 depthMat.defaultAttributeValues.pairedFace=[0]
 leafDepthMat=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,defines:{JW_LEAF_CAST:1},
  uniforms:{quarter:uni.quarter},vertexShader:jwSunVS,fragmentShader:jwLeafShadowFS})
 Object.assign(leafDepthMat.defaultAttributeValues,{pairedFace:[0],tone:[0,0,0,0],code:[0,0,0]})
 let mat=d=>new T.ShaderMaterial({defines:d,uniforms:uni,vertexShader:vs,fragmentShader:fs})
 mainMat=mat({JW_FACE_PAIRS:1});terrainMat=mat({LANDING:1})
 mainMat.defaultAttributeValues.pairedFace=[0]
 quadCam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{buf:{value:null},depth:{value:null},invSize:{value:new T.Vector2()},unit:{value:1},bloom:{value:0},ao:{value:1},perspective:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:postFS,depthTest:false,depthWrite:false}))
 post.frustumCulled=false
 if(typeof jwMirrorInit==='function')jwMirrorInit()
 }catch(e){flat=true;if(DEBUG)console.log('Static',e.message)}
}
// Switching between orthographic and perspective views reuses the two
// framebuffers at this window size. Large photo exports are temporary.
const framebuffers=new Map()
let currentFrameSize=''
function resizeGPU(capture=0){
 if(flat)return
 ratio=capture||(walkState?min(mobile?1.32:1.47,max(1,devicePixelRatio),(mobile?1320:1840)/max(W,D)):min(mobile?1.55:1.65,max(1,devicePixelRatio),(mobile?1450:2290)/max(W,D)))
 let w=round(W*ratio),h=round(D*ratio)
 const samples=min(renderer.capabilities.maxSamples,walkState||mobile?2:4)
 const size=W+'x'+D+'/'+devicePixelRatio,mode=w+'x'+h+'/'+samples
 if(size===currentFrameSize&&rt?.width===w&&rt.height===h&&rt.samples===samples)return
 if(stage.width!==w||stage.height!==h)renderer.setSize(w,h,false)
 // Cap retained allocations on high-DPI / low-memory devices.
 const reuse=!mobile&&w*h<=2480000&&(navigator.deviceMemory||8)>4
 if(size!==currentFrameSize||!reuse){
  for(let f of framebuffers.values())if(f!==rt)f.dispose()
  framebuffers.clear();currentFrameSize=size
 }
 if(rt&&![...framebuffers.values()].includes(rt))rt.dispose()
 rt=framebuffers.get(mode)
 if(!rt){
  rt=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),samples,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  if(reuse&&!capture)framebuffers.set(mode,rt)
 }
 let u=post.material.uniforms
 u.buf.value=rt.texture;u.depth.value=rt.depthTexture;u.invSize.value.set(1/w,1/h)
}
function relight(update=true){
 if(flat)return
 if(current?.batches&&current.canopySeason!==season){jwResizeCrowns();update=true}
 let m=skyData||climate(),night=m.lights,s=m.v
 uni.night.value=night;uni.wet.value=rain?wxPower:0;uni.quarter.value=season
 uni.ice.value=snowDepth;uni.haze.value=skyType===4?.233+1.34*wxPower:skyType===2?.048+.204*wxPower:skyType===3?.107+.45*wxPower:skyType===1?.061*wxPower:0
 uni.hazeCol.value.set(...rgb(m.c[1]))
 uni.skyDir.value.copy(m.disk);uni.sunDir.value.copy(s);uni.ambient.value.copy(m.av);uni.sunColor.value.copy(m.dv)
 post.material.uniforms.bloom.value=night
 if(!update&&uni.tShadow.value)return
 walkShadowDirty=true
 let {cx,cz,radius}=current,cam=lightCam
 // Orthographic light. Convert an offset of one shadow texel on a plane
 // into normalized depth, using the projection's XY scale (1/radius).
 uni.shadowSlope.value=2*radius*radius*uni.texel.value/(cam.far-cam.near)
 cam.left=-radius;cam.right=radius;cam.top=radius;cam.bottom=-radius
 cam.position.set(cx,0,cz).addScaledVector(s,1510);cam.lookAt(cx,0,cz)
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 uni.depthMatrix.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 renderer.setRenderTarget(shadow)
 lodView(cam,true);world.overrideMaterial=depthMat
 cam.layers.set(0);renderer.render(world,cam)
 world.overrideMaterial=null
 renderer.setRenderTarget(null)
 uni.tShadow.value=shadow.depthTexture
 post.material.uniforms.bloom.value=night
 dirty=true
}
// The campus shadow is over 45 cm per texel, too coarse for branches,
// fence pickets or the curve under a portico. Keep its sun and z range,
// magnifying just the part near a walker. No new draws while turning.
function jwShadowPlaceholder(){
 const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
 depth.compareFunction=T.LessEqualCompare;depth.needsUpdate=true
 return depth
}
let walkShadow=null,walkShadowDirty=true
const walkSun=new T.OrthographicCamera(),sunPoint=V(),patchCenter=new T.Vector2()
function jwWalkLight(cam){
 const patch=uni.shadowPatch.value
 patch.z=0
 if(!walkState||cam.far>800||uni.night.value>=.99)return
 const {x,y,z}=cam.position
 if(jwInterior(x,z,y))return
 const r=38.4,N=min(mobile?1024:1536,renderer.capabilities.maxTextureSize),step=2*r/N
 if(!walkShadow){
  const depth=new T.DepthTexture(N,N,T.UnsignedIntType)
  depth.compareFunction=T.LessEqualCompare
  depth.magFilter=depth.minFilter=T.LinearFilter
  walkShadow=new T.WebGLRenderTarget(N,N,{format:T.RedFormat,depthTexture:depth,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  uni.tWalkShadow.value.dispose()
  uni.tWalkShadow.value=depth
  walkShadowDirty=true
 }
 // Snap in the light's plane. The 26 m outer blend + 11 m dead zone
 // fit entirely within the crop, including the PCF taps on its edge.
 const q=sunPoint.copy(cam.position).applyMatrix4(lightCam.matrixWorldInverse)
 if(walkShadowDirty||max(abs(q.x-patchCenter.x),abs(q.y-patchCenter.y))>11){
  const u=round(q.x/step)*step,v=round(q.y/step)*step
  walkSun.copy(lightCam)
  walkSun.left=u-r;walkSun.right=u+r;walkSun.top=v+r;walkSun.bottom=v-r
  walkSun.layers.enable(2)
  walkSun.updateProjectionMatrix();walkSun.updateMatrixWorld()
  const prev=renderer.getRenderTarget()
  renderer.setRenderTarget(walkShadow)
  lodView(walkSun,'near');trimWorld(walkSun)
  world.overrideMaterial=leafDepthMat
  renderer.render(world,walkSun)
  world.overrideMaterial=null
  renderer.setRenderTarget(prev)
  patchCenter.set(u,v);walkShadowDirty=false
 }
 const R=lightCam.right
 patch.set(.5+patchCenter.x/(2*R),.5+patchCenter.y/(2*R),R/r,1/N)
}
function paint(){
 if(flat){flatPaint();return}
 uni.time.value=stepTime;let cam=walkState?walkCam:camera
 jwWalkLight(cam)
 uni.roaming.value=walkState?(cam.far>2000?3:cam.far>800?2:1):0;lodView(cam);jwOpenGates();jwMoveEntries();if(typeof jwMoveEntrance==='function')jwMoveEntrance();if(typeof jwShopDoors==='function')jwShopDoors();lightUpdate(cam)
 if(typeof jwReflect==='function')jwReflect(cam)
 trimWorld(cam)
 renderer.setRenderTarget(rt);renderer.render(world,cam)
 const u=post.material.uniforms
 u.perspective.value=walkState?uni.roaming.value:(camera.near-1)/(1-camera.far)
 u.unit.value=walkState?2*Math.tan(walkCam.fov*PI/360)/rt.height:(camera.top-camera.bottom)/rt.height;u.ao.value=mobile?.8:1
 renderer.setRenderTarget(null);renderer.render(post,quadCam)
 frames++
}
const jwPairGL=`
  // A rigid box can show at most one face on each axis. Mirroring two
  // coordinates maps the positive face to BoxGeometry's opposite face,
  // retaining its winding, vertex order and original UVs. When the eye
  // lies inside a pair of planes, the selected face is back-face culled.
  if(pairedFace>.5){
    vec3 axis=mat3(instanceMatrix)*n;
    vec3 toEye=isOrthographic?vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z):cameraPosition-instanceMatrix[3].xyz;
    if(dot(axis,toEye)<0.){
      if(n.y>.5)p.yz=-p.yz;
      else p.xz=-p.xz;
      n=-n;
    }
  }
`
const jwHashGL=`float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}`
// Only use alpha rejection for the small cached shadow near a pedestrian.
// The whole-campus map keeps its inexpensive opaque caster pass.
const jwLeafShadowFS=`
varying vec2 st;
flat in vec2 panelSize;
flat in vec2 patchLeaf;
uniform float quarter;
${jwHashGL}
${jwLeafMaskGL()}
void main(){
 if(patchLeaf.x==1.||patchLeaf.x==2.)leafMask(patchLeaf.x,patchLeaf.y);
 gl_FragColor=vec4(0.);
}`
const jwSunVS=`
attribute float pairedFace;
#ifdef JW_LEAF_CAST
attribute vec4 tone;
attribute vec3 code;
varying vec2 st;
flat out vec2 panelSize;
flat out vec2 patchLeaf;
#endif
void main(){
  vec4 p=vec4(position,1.);
  #ifdef JW_LEAF_CAST
  patchLeaf=vec2(0.);st=uv;panelSize=vec2(1.);
  #endif
  #ifdef USE_INSTANCING
  #ifdef JW_LEAF_CAST
  if(tone.w==1.||tone.w==2.){
   patchLeaf=vec2(tone.w,code.y);
   panelSize=vec2(length(abs(normal.x)>.5?instanceMatrix[2].xyz:instanceMatrix[0].xyz),length(abs(normal.y)>.5?instanceMatrix[2].xyz:instanceMatrix[1].xyz));
  }
  #endif
  vec3 n=normal;
${jwPairGL}
  p=instanceMatrix*p;
  #endif
  gl_Position=projectionMatrix*(modelViewMatrix*p);
}`
const vs=`
#ifdef JW_FACE_PAIRS
attribute float pairedFace;
#endif
attribute vec4 tone;
attribute vec3 code;
flat out float hall;
// A face has a single material and object ID. Perspective interpolation can
// turn e.g. 20 into 19.999998 and skip the ground texture on individual pixels.
flat out vec4 vc;
varying vec3 vn;
varying vec3 wp;
flat out vec2 id;
varying vec2 st;
flat out vec2 panelSize;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  panelSize=vec2(1.);hall=fract(code.z);
  #ifdef USE_INSTANCING
  #ifdef JW_FACE_PAIRS
${jwPairGL}
  #endif
  if(tone.w==0.||tone.w==31.||tone.w==45.||tone.w==49.){
   panelSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
  }else if(tone.w==1.||tone.w==2.||tone.w==3.){
   panelSize=vec2(length(abs(normal.x)>.5?instanceMatrix[2].xyz:instanceMatrix[0].xyz),length(abs(normal.y)>.5?instanceMatrix[2].xyz:instanceMatrix[1].xyz));
  }else if(tone.w>=11.){
   panelSize=vec2(length(abs(normal.z)>.5?instanceMatrix[0].xyz:instanceMatrix[2].xyz),length(instanceMatrix[1].xyz));
  }else panelSize=vec2(1.);
  // 牌匾字贴只在局部正反面取字，不能把同一字挤进字贴的窄边。
  if((tone.w==16.||tone.w==17.)&&abs(normal.z)<.5)panelSize.x=-1.;
  if((tone.w==72.||tone.w==73.)&&n.z<.5)panelSize.x=-1.;
  if(code.z<0.){
    int face=n.x>.5?1:n.x<-.5?2:n.z>.5?4:n.z<-.5?8:0;
    hall=(int(-code.z)&face)!=0?.89:0.;
  }
  p=instanceMatrix*p;
  n=normalize(mat3(instanceMatrix)*n);
  #endif
  vec4 q=modelMatrix*p;
  wp=q.xyz;vn=normalize(mat3(modelMatrix)*n);vc=tone;id=code.xy;st=uv;
  #ifdef USE_INSTANCING
  // Project indoor paving onto the building axes. Adjacent slabs and
  // rotated quarter-turns use the same origin, including stair landings.
  // A cut-stone tread is local to the door, even at a rotated hall.
  // Count whole stones on the top face and start at the outer nosing.
  // Curved paving and adjacent ground sections keep their world grid.
  if(tone.w==12.&&code.y==-11.&&n.y>.8){
   float rows=length(instanceMatrix[2].xyz)/.63;
   float cols=1.+2.*floor(length(instanceMatrix[0].xyz)*.42);
   st=vec2(position.x*cols+.5,(.5-position.z)*rows);
  }else if(tone.w==12.&&code.z>.01&&code.y<-.1&&code.y>-10.&&n.y>.8){
   vec2 axis=normalize(instanceMatrix[0].xz);
   st=mat2(axis.x,-axis.y,axis.y,axis.x)*wp.xz;
   // Stone top faces have no other use for the flat panel dimensions.
   panelSize.x=floor(code.z);
  }
  #endif
  gl_Position=projectionMatrix*viewMatrix*q;
}`
const fs=`
flat in vec4 vc;
flat in float hall;
varying vec3 vn;
varying vec3 wp;
flat in vec2 id;
varying vec2 st;
flat in vec2 panelSize;
uniform sampler2D tShadow;
uniform highp sampler2DShadow tWalkShadow;
uniform vec4 shadowPatch;
uniform float shadowSlope;
uniform sampler2D tLand;
uniform sampler2D tLetters;
uniform sampler2D tInlay;
#ifdef LANDING
uniform sampler2D tMainStone;
uniform sampler2D tTown;
#endif
uniform mat4 depthMatrix;
uniform vec3 hazeCol;
uniform float texel,night,wet,ice,haze,time,quarter,activeID,pickID,preview,roaming;
uniform vec3 ambient,sunColor,sunDir;
${jwHashGL}
float shade(vec3 p){
 // Compare each filter tap against its own point on the receiver. Using
 // the central depth for all nine taps drew diagonal bands on broad roofs.
 vec3 normal=normalize(vn);
 vec3 t=(depthMatrix*vec4(p+normal*.09,1.)).xyz*.5+.5;
 if(t.x<.001||t.y<.001||t.x>.999||t.y>.999)return 1.;
 float z=t.z-.000045;
 vec2 dz=(mat3(depthMatrix)*normal).xy*shadowSlope/max(.105,dot(sunDir,normal));
  // The near patch uses hardware linear depth comparison. Tilt its four
 // taps with the same plane as the coarse map, accounting for the zoom.
 float nearLight=0.,mixFar=1.;
 if(shadowPatch.z>0.){
  vec3 delta=cameraPosition-p;
  mixFar=smoothstep(15.*15.,26.*26.,dot(delta,delta));
  if(mixFar<1.){
   float nL=clamp(dot(normal,sunDir),0.,1.);
   vec3 q=(depthMatrix*vec4(p+normal*(.022+.042*(1.-nL)),1.)).xyz*.5+.5;
   q.xy=(q.xy-shadowPatch.xy)*shadowPatch.z+.5;
   q.z-=.000004;
   vec2 tilt=dz*(shadowPatch.w/(texel*shadowPatch.z));
   const vec2 a=vec2(.65,.23),b=vec2(-.23,.65);
   vec3 dx=vec3(a*shadowPatch.w,dot(a,tilt));
   vec3 dy=vec3(b*shadowPatch.w,dot(b,tilt));
   nearLight=.25*(textureLod(tWalkShadow,q+dx,0.)+textureLod(tWalkShadow,q-dx,0.)
                 +textureLod(tWalkShadow,q+dy,0.)+textureLod(tWalkShadow,q-dy,0.));
   if(mixFar==0.)return nearLight;
  }
 }
 vec2 co=t.xy/texel-.5;
 vec2 f=fract(co);vec2 uv=(floor(co)+.5)*texel;
 vec3 u=vec3(1.-f.x,1.,f.x);vec3 v=vec3(1.-f.y,1.,f.y);
 float l=0.;
 for(int i=0;i<3;i++){
   for(int j=0;j<3;j++){
    vec2 d=vec2(float(i-1),float(j-1));
    l+=step(z+dot(dz,d-f),textureLod(tShadow,uv+d*texel,0.).r)*u[i]*v[j];
   }
 }
 return mix(nearLight,l*.25,mixFar);
}
vec3 foliage(float t){
 if(quarter<.5) {
  if(t<.18)return vec3(.235,.633,.416);
  if(t<.365)return vec3(.54,.794,.365);
  if(t<.56)return vec3(.39,.752,.473);
  if(t<.66)return vec3(.971,.926,.805);
  if(t<.87)return vec3(1.,.683,.754);
  return vec3(1.,.814,.819);
 }else if(quarter<1.5){
  if(t<.16)return vec3(.135,.509,.382);
  if(t<.38)return vec3(.326,.648,.29);
  if(t<.66)return vec3(.476,.735,.304);
  if(t<.85)return vec3(.256,.576,.342);
  return vec3(.606,.772,.36);
 }else if(quarter<2.5){
  if(t<.155)return vec3(.21,.55,.402);
  if(t<.24)return vec3(.339,.599,.306);
  if(t<.33)return vec3(.838,.702,.241);
  if(t<.42)return vec3(.882,.507,.178);
  if(t<.5)return vec3(.791,.699,.297);
  if(t<.608)return vec3(.867,.761,.232);
  if(t<.768)return vec3(1.,.691,.136);
  if(t<.878)return vec3(.964,.448,.155);
  if(t<.97)return vec3(.826,.289,.198);
  return vec3(.744,.245,.207);
 }else{
  if(t<.18)return vec3(.165,.449,.349);
  if(t<.33)return vec3(.275,.503,.331);
  if(t<.50)return vec3(.452,.612,.514);
  if(t<.63)return vec3(.782,.497,.343);
  return vec3(.634,.72,.731);
 }
}
// Step the detail back as a panel approaches pixel size. The map and the
// walking camera share the same geometry, including the deep reveals.
float joint(float x,float halfWidth){
 float dd=max(.001,fwidth(x));
 return (1.-smoothstep(halfWidth,halfWidth+dd*.72,abs(fract(x+.5)-.5)))*(1.-smoothstep(.12,.43,dd));
}
// The rectangular landings and their curved returns share one world grid.
void jwPavingJoints(inout vec3 c,float v,bool room){
  // A negative value is the number of paving tiles per unit. Work on the
  // stone surface itself, with the joints fading below one screen pixel.
  vec2 grid=v==-11.?st:room?st*max(.94,-v)+.5:wp.xz*(-v)+vec2(.5,.154);
  float fw=max(fwidth(grid.x),fwidth(grid.y)),seam=v==-11.?.009:room?.011:.018;
  float mortar=max(joint(grid.x,seam),joint(grid.y,seam));
  float tone=hash(floor(grid))-.5;
  c*=1.+(1.-smoothstep(.16,.92,fw))*(room?.054*tone-.123*mortar:.089*tone-.195*mortar);
}
#ifdef LANDING
uniform highp sampler2D tCourt;
float sportStroke(float d,float r,float width){
 float aa=max(.0005,width);
 return max(0.,min(min(1.,2.*r/aa),(r+.5*aa-abs(d))/aa));
}
float sportBox(vec2 p,vec2 b,float r,vec2 px){
 return max(sportStroke(p.x-b.x,r,px.x)*step(p.y,b.y+r),sportStroke(p.y-b.y,r,px.y)*step(p.x,b.x+r));
}
// A stadium follows the same 80 x 136 drawing as its painted fallback.
// Different map stretches in the two axes need different pixel footprints.
bool trackSurface(inout vec3 base,int idx,vec2 p,vec2 dx,vec2 dy,vec2 size){
 vec2 units=vec2(40.,68.)/size;
 p*=units;
 vec2 q=vec2(p.x,p.y-clamp(p.y,-28.,28.));
 float r=length(q);
 vec4 spec=texelFetch(tCourt,ivec2(idx,260),0);
 float u=spec.x-r;
 if(u>spec.y*spec.z+.2)return false;
 vec4 rubber=texelFetch(tCourt,ivec2(idx,258),0);
 vec4 ink=texelFetch(tCourt,ivec2(idx,259),0);
 // Alpha stores how far each straight extends beyond its southern tangent.
 float apron=max(abs(p.x)-spec.x,max(28.-p.y,p.y-28.-(p.x<0.?rubber.a:ink.a)));
 float edge=max(min(-u,apron),u-spec.y*spec.z);
 if(edge>.2)return false;
 dx*=units;dy*=units;
 vec2 normal=q/max(.01,r);
 float radial=abs(dot(normal,dx))+abs(dot(normal,dy));
 vec2 px=abs(dx)+abs(dy);
 // A grazing ray can straddle a bend even when its first-order change is tiny.
 if(abs(p.y)+.5*px.y>28.)radial+=dot(px,px)/max(1.,8.*r);
 float tail=smoothstep(.06,.38,-u);
 float spread=mix(radial,max(px.x,px.y),tail);
 if(spread>.77)return true;
 float lane=clamp(floor(u/spec.y+.5),0.,spec.z);
 float stripe=sportStroke(u-lane*spec.y,lane==0.||lane==spec.z?.067:.048,radial);
 vec3 paint=ink.rgb;
 if(spec.w>.5&&abs(p.y)<25.){
  float side=p.y*sign(p.x),i=clamp(floor(u/spec.y),0.,spec.z-1.);
  float across=u-(i+.5)*spec.y,fine=1.-smoothstep(.14,.64,max(px.x,px.y));
  float start=sportStroke(side-20.662+i*2.298,.061,px.y)*sportStroke(across,.461*spec.y,px.x);
  float dash=sportStroke(side+23.196,.116,px.y)*sportStroke(across,.166*spec.y,px.x);
  float gold=sportStroke(side-19.85,.045,px.y)*sportStroke(across,.348*spec.y,px.x);
  stripe=max(stripe,max(max(start,dash),sportStroke(side+22.373,.079,px.y))*fine);
  paint=mix(paint,vec3(.875,.757,.518),gold*fine);
  stripe=max(stripe,gold*fine);
 }
 float aa=clamp(spread*.5,.001,.108);
 float cover=(1.-smoothstep(.083-aa,.083+aa,edge))*(1.-smoothstep(.21,.77,spread));
 vec3 fillCol=mix(rubber.rgb,rubber.rgb*vec3(1.16,1.1,1.),tail);
 base=mix(base,mix(fillCol,paint,stripe),cover);
 return true;
}
${typeof jwPlazaShader==='undefined'?'':jwPlazaShader()}
bool courtSurface(inout vec3 base){
 // Compute the footprint before choosing a court, including at the edges
 // of its index cells. No derivative ever runs inside a divergent loop.
 vec2 dx=dFdx(wp.xz),dy=dFdy(wp.xz);
 ivec2 coord=ivec2(clamp(floor(st*256.),vec2(0.),vec2(255.)));
 ivec4 list=ivec4(texelFetch(tCourt,coord,0));
 for(int i=0;i<4;i++){
  int idx=list[i];
  if(idx==0)break;
  vec4 fr=texelFetch(tCourt,ivec2(idx,256),0);
  vec3 bounds=texelFetch(tCourt,ivec2(idx,257),0).xyz;
  mat2 axis=mat2(fr.z,fr.w,-fr.w,fr.z);
  vec2 p=abs(axis*(wp.xz-fr.xy));
  if(any(greaterThan(p,bounds.xy+.019)))continue;
  vec2 px=abs(axis*dx)+abs(axis*dy);
  if(bounds.z==6.){
   if(trackSurface(base,idx,axis*(wp.xz-fr.xy),axis*dx,axis*dy,bounds.xy))return true;
   continue;
  }
  float scale=max(px.x,px.y);
  if(scale>.54&&roaming<.5)return true;
  float type=bounds.z;
  vec2 b=bounds.xy*vec2(type==2.?.704:type==3.?.626:.848,.822);
  vec3 border=texelFetch(tCourt,ivec2(idx,258),0).xyz;
  vec3 fillCol=texelFetch(tCourt,ivec2(idx,259),0).xyz;
  vec3 keyCol=texelFetch(tCourt,ivec2(idx,260),0).xyz;
  vec3 paint=type==4.?vec3(.882,.871,.79):vec3(.986,.987,.901);
  // The small pitch has its own mowing direction and two penalty arcs.
  // Keep its paint on the terrain texture in both camera modes.
  if(type==5.){
   vec2 touch=bounds.xy*vec2(.896,.878);
   float chalk=clamp(touch.x*.0036,.036,.055);
   float ink=sportBox(p,touch,chalk,px);
   vec3 turf=border;
   if(p.x<touch.x+chalk&&p.y<touch.y+chalk){
    float z=(axis*(wp.xz-fr.xy)).y;
    float band=clamp(floor((z/touch.y+1.)*6.),0.,11.);
    turf=mix(fillCol,keyCol,mod(band,2.));
    ink=max(ink,sportStroke(p.y,chalk,px.y));
    float r0=length(p),pixel=max(.002,dot(p,px)/max(.02,r0));
    ink=max(ink,sportStroke(r0-.247*touch.x,chalk,pixel));
    ink=max(ink,sportStroke(r0,.144,scale));
    vec2 q=vec2(p.x,max(.0,touch.y-p.y));
    vec2 area=touch*vec2(.535,.269);
    ink=max(ink,sportBox(q,area,chalk,px));
    ink=max(ink,sportBox(q,touch*vec2(.257,.097),chalk,px));
    float d0=length(q-vec2(.0,.202*touch.y));
    ink=max(ink,sportStroke(d0,.135,scale));
    vec2 ray=vec2(q.x,abs(q.y-.202*touch.y));
    ink=max(ink,sportStroke(d0-.206*touch.x,chalk,dot(ray,px)/max(.02,d0))*step(area.y,q.y));
    vec2 corner=abs(touch-p);
    float d1=length(corner);
    ink=max(ink,sportStroke(d1-.462,chalk,dot(corner,px)/max(.02,d1)));
   }
   float fibre=(hash(floor(wp.xz*19.))-.5)*(1.-smoothstep(.026,.158,scale));
   base=mix(mix(turf,paint,ink)*(.99+.07*fibre),base,smoothstep(.114,.54,scale));
   return true;
  }
  float r=clamp(b.x*.0064,.032,.049);
  float line=sportBox(p,b,r,px);
  vec3 result=border;
  if(p.x<b.x+r&&p.y<b.y+r){
   result=fillCol;
   line=max(line,sportStroke(p.y,r,px.y));
   if(type==2.){
    float single=b.x*.751,service=b.y*.586;
    line=max(line,sportStroke(p.x-single,r,px.x));
    line=max(line,sportStroke(p.y-service,r,px.y)*step(p.x,single));
    line=max(line,sportStroke(p.x,r,px.x)*step(p.y,service));
    line=max(line,sportStroke(p.x,r,px.x)*step(b.y-.176,p.y));
   }else if(type==3.){
    line=max(line,sportStroke(p.y-b.y*.312,r,px.y));
   }else{
    // Normalise the arcs for the compressed footprints on the hand map.
    vec2 ratio=vec2(7.5,14.)/b;
    vec2 u=p*ratio,v=px*ratio;
    float lane=2.45,ft=8.2;
    float circle=length(u);
    if(circle<1.8||(u.x<lane&&u.y>ft))result=keyCol;
    line=max(line,sportStroke(circle-1.8,r*ratio.x,dot(u,v)/max(.1,circle)));
    line=max(line,sportStroke(u.x-lane,r*ratio.x,v.x)*step(ft,u.y));
    line=max(line,sportStroke(u.y-ft,r*ratio.y,v.y)*step(u.x,lane));
    vec2 foul=vec2(u.x,u.y-ft);
    float fdist=length(foul),fwidth0=dot(abs(foul),v)/max(.1,fdist);
    if(foul.y<=0.||fract(atan(foul.y,max(.0001,foul.x))*4.46)<.523)
     line=max(line,sportStroke(fdist-1.8,r*ratio.x,fwidth0));
    if(u.y>ft&&u.y<12.94&&abs(u.x-2.516)<.09){
     float gap=mod(12.96-u.y+.55,1.1)-.55;
     line=max(line,sportStroke(gap,r*ratio.y,v.y));
    }
    vec2 arc=vec2(u.x,u.y-12.425);
    float radius=length(arc),radial=dot(abs(arc),v)/max(.1,radius);
    float range=arc.y> -1.415?sportStroke(u.x-6.6,r*ratio.x,v.x):sportStroke(radius-6.75,r*ratio.x,radial);
    line=max(line,range);
    if(arc.y<0.)line=max(line,sportStroke(radius-1.25,r*ratio.x,radial));
    if(arc.y>=0.&&arc.y<.39)line=max(line,sportStroke(u.x-1.25,r*ratio.x,v.x));
   }
  }
  float fine=(1.-smoothstep(.024,.146,scale))*(hash(floor(wp.xz*21.))-.5);
  result=mix(result,paint,line)*(.99+fine*.053);
  base=roaming>.5?result:mix(result,base,smoothstep(.114,.54,scale));
  return true;
 }
 return false;
}
#endif

${jwMaterialGL()}
${jwTownAirGL()}
${jwLitterGL()}
void jwRainFinish(inout vec3 c,bool lawn){
 float rem=hash(floor(wp.xz*vec2(.46,1.14)));
 c=mix(c,mix(c,c.bgr,.227)*(.80+rem*.135),wet);
 if(!lawn){
   vec2 a=wp.xz*.276;
   float phase=fract(hash(floor(a))*162.+time*1.34);
   float r=length((fract(a)-.5)*vec2(.77,1.06));
   if(rem>.52&&abs(r-.37*phase)<.032)c+=vec3(.26,.34,.39)*(1.-phase)*wet;
 }
}
// Raised tree beds and the neighbouring meadow share the same snow pattern.
float jwGrassSnow(inout vec3 c){
 vec2 tile=floor(wp.xz*7.);
 float clump=hash(floor(tile*.14))*.26+hash(floor(tile*.33))*.14+hash(tile)*.08;
 float cover=(.49+.48*smoothstep(.061,.34,clump))*ice;
 c=mix(c,vec3(.87,.94,.978)*(.89+.11*c.g),cover);
 return cover;
}
// Base turf, raised lawns and dry tree beds follow one seasonal palette.
float jwTurf(inout vec3 c){
 if(roaming>.5){
   // At grazing angles a whole metre of cut grass should not resolve as
   // a single bright square. Blend three sizes of small, irregular tufts.
   float d=distance(wp,cameraPosition);
   float m=1.-smoothstep(14.,72.,d);
   vec2 field=wp.xz+vec2(.36,.817)*wp.y;
   float pitch=length(fwidth(field));
   float tuftCell=hash(floor(field*1.14))-.5;
   float tip=hash(floor(field*vec2(17.,19.)))-.5;
   float leaf=hash(floor(field*vec2(7.36,5.92)))-.5;
   float scatter=(.144*tip+.102*leaf)*(1.-smoothstep(.052,.267,pitch));
   float textureAmt=1.+scatter+.041*tuftCell;
   c*=mix(vec3(1.),vec3(.832,.896,.837)*textureAmt,m);
 }
 if(quarter<.5)c*=vec3(.962,1.09,1.16);
 else if(quarter<1.5)c*=vec3(.801,.99,1.12);
 else if(quarter>2.5)c=mix(c,vec3(1.052,.891,.625)*(.77*c.g+.184),.785);
 if(ice>0.)return jwGrassSnow(c);
 return 0.;
}
${typeof jwWaterGL==='function'?jwWaterGL():''}
void main(){
 ${typeof jwWaterGL==='function'?'if(jwSurface.y<0.&&wp.y<=jwSurface.x+.002)discard;':''}
 vec3 c=vc.xyz,n=normalize(vn);
 float k=vc.w,v=id.y;
 float l=max(0.,dot(sunDir,n));
 float sh=preview>.5?1.:shade(wp);
 float top=max(0.,n.y);
 float lumin=0.;
 float sn=0.;
 float water=0.;
 // Keep the original grass classification through winter tint and rain.
 bool lawn=false;
 float win=0.;
 #ifdef LANDING
 // Both sides of the surveyed outline receive the same season, wetness,
 // lighting, grass detail and water glints, right up to the shared edge.
 if(k==20.||k==80.||k==90.||k==92.){
   vec4 val=k==80.?jwTownSurface(st):texture2D(tLand,st);
   c=val.rgb;
   if(k==92.)c*=1.+.096*smoothstep(0.,.29,wp.y);
   if(k==90.&&(c.g<c.r*1.048||c.g<c.b*1.103))c=vec3(.66,.783,.438);
   float snowCover=.36*ice;
   bool court=false;
   if(k==20.){
    // The rubber aprons between the white lines are part of the court too.
    court=v<-.75||courtSurface(c);
    // Fill the unlined run-offs up to the physical edge of each court.
    if(v<0.&&!court){c=vc.rgb;court=true;}
    if(v< -1.5)c=vc.rgb;
    ${typeof jwPlazaShader==='undefined'?'':'if(v>-.25||v<-.75)jwPlazaStone(c);'}
   }
   if(court){
     if(ice>0.)c=mix(c,vec3(.885,.944,.979)*(.976+.024*val.g),.916*ice);
   }else if((c.g>c.r*1.075&&c.g>c.b*1.1)||(c.g>c.r*1.019&&c.g>c.b*1.25)){
     lawn=true;
     snowCover=jwTurf(c);
   }else if(c.b>c.r*1.28&&c.b>c.g*.93&&c.g>c.r*1.28&&abs(c.b-c.g)<.121){
     water=1.;vec2 w=floor(wp.xz*(roaming>.5?vec2(8.2,2.5):vec2(.4,.68)));
     float q=hash(vec2(floor((w.x+floor(w.y*.8))/4.),w.y));
     c+=vec3(.042,.056,.045)*(q-.44)*(roaming>.5?.58:1.);
     if(q>.945){
      float glint=roaming>.5?.81*step(.758,fract(length(wp.xz-cameraPosition.xz)*2.94))*(1.-smoothstep(18.,56.,length(wp-cameraPosition))):1.;
      c+=vec3(.33,.23,.16)*glint*(.5+.5*sin(time*1.57+q*381.+w.y));
     }
     if(ice>0.)c=mix(c,vec3(.56,.792,.883),.44*ice);
   }else if(ice>0.)c=mix(c,vec3(.932,.948,.954)*c.g*1.16,snowCover);
   if(roaming>.5&&water<.5){
     float blade=court?0.:step(c.r*1.13,c.g)*step(c.b*1.13,c.g);
     vec2 cell=floor(wp.xz*3.6);
     float pat=hash(cell)-.5;
     float fall=1.-smoothstep(12.,68.,distance(wp,cameraPosition));
     c+=(pat*(.043+blade*.058)+.017*(hash(floor(wp.xz*1.55))-.5))*fall;
     if(blade<.5&&!court){
       vec2 grains=floor(wp.xz*11.32);
       float age=.075*(hash(floor(cell*.44))-.5)+.058*(hash(grains)-.5);
       float dark=step(abs(c.r-c.b),.14);
       c*=1.+fall*age-.063*dark;
     }
   }
   if(quarter>1.5&&quarter<2.5&&!court&&water<.5)jwLitter(c,snowCover);
   if(wet>0.)jwRainFinish(c,lawn);

 }else if(k==91.){
   // The masonry is laid out in metres on each face. Keep joints narrow
   // across the returns and fade the aggregate before it starts to shimmer.
   vec2 fw=fwidth(st);
   float footprint=max(fw.x,fw.y);
   float detail=1.-smoothstep(.028,.19,footprint);
   float fleck=hash(floor(st*25.))-.5;
   float mottle=hash(floor(st*6.1))-.5;
   if(v>5.5&&v<6.5){
     lawn=true;
     float cover=jwTurf(c);
     c*=1.+(.124*mottle+.107*fleck)*detail+.064*(hash(floor(st*2.4))-.5)*(1.-smoothstep(.18,.76,footprint));
     if(quarter>1.5&&quarter<2.5)jwLitter(c,cover);
   }else{
     if(v>4.5&&v<5.5){
       c*=1.+(.27*fleck+.203*mottle)*detail+.171*(hash(floor(st*1.4))-.5)*(1.-smoothstep(.2,1.2,footprint));
       c+=vec3(.132,.095,.044)*smoothstep(.42,.49,fleck)*detail;
     }else if(v>.5&&v<1.5){
       c*=1.+(.167*fleck+.081*mottle)*detail+.068*(hash(floor(st*1.43))-.5)*(1.-smoothstep(.23,1.12,footprint));
     }else{
       bool brick=v>2.5&&v<3.5;
       vec2 size=v<.5?vec2(.87,.58):v<2.5?vec2(1.18,.40):brick?vec2(.248,.12):v>6.5?vec2(.81,.54):vec2(1.2);
       vec2 unit=st/size;
       // Measure the horizontal derivative before offsetting alternate rows.
       float row=joint(unit.y,(brick?.0038:.0047)/size.y);
       float even=joint(unit.x,.0047/size.x);
       float odd=joint(unit.x+.5,.0047/size.x);
       float shift=brick?mod(floor(unit.y),2.):0.;
       float line=max(row,mix(even,odd,shift));
       float bed=hash(floor(unit+vec2(.5*shift,0.)))-.5;
       float keep=1.-smoothstep(.15,.88,max(fw.x/size.x,fw.y/size.y));
       c*=1.+(brick?.268:.132)*bed*keep+(.108*fleck+.087*mottle)*detail;
       if(brick)c=mix(c,vec3(.441,.363,.317),.59*line);
       else c*=1.-.318*line;
       if(v>6.5){
         // Grey cross bands meet the centre of each stair. Thin dark
         // reveals on their sides stop at the service walk.
         float u=abs(abs(st.x)-20.087);
         float e=max(.012,fw.x);
         float crossBand=1.-smoothstep(-.04,.04,-st.y-94.77);
         float rim=1.-smoothstep(e*.51,e*1.6,abs(u-.414));
         c=mix(c,c.bgr*vec3(1.26,1.038,.753),
          crossBand*(1.-smoothstep(.392-e*.6,.392+e*.6,u)));
         c*=1.-.29*crossBand*rim*detail;
       }
     }
     sn=ice*top*(v>.5&&v<1.5?.434:.697);
     if(top>.89&&quarter>1.5&&quarter<2.5)jwLitter(c,sn);
   }
   if(wet>0.)jwRainFinish(c,lawn);
 }else if(k==89.){
   // One saw cut runs over the top, chamfer and front face. The flat
   // channel has staggered joints and a band of grit at the foot of the kerb.
   float s=st.x,across=st.y;
   bool pan=v<.5,walk=v>4.5;
   float u=pan?s+.42:walk?s*2.:s;
   float gap=joint(u,walk?.009:.0064);
   if(walk)gap=max(gap,joint((across-.18)/.44,.011));
   float block=hash(vec2(floor(u),walk?floor((across-.18)/.44):pan?7.:2.));
   float fw=max(fwidth(u),fwidth(across));
   float nearField=1.-smoothstep(.038,.23,fw);
   float grain=hash(floor(vec2(s*29.5,(across+wp.y)*32.)))-.5;
   float stain=hash(floor(vec2(s*6.,(across+wp.y)*7.)))-.5;
   c*=1.+(block-.5)*.138*(1.-smoothstep(.13,1.04,fw))-.38*gap;
   c*=1.+nearField*(.144*grain+.099*stain);
   if(pan)c*=.73+.27*smoothstep(0.,.135,-across);
   else if(v<1.5)c*=.71+.29*smoothstep(.012,.109,wp.y);
   else if(walk)c*=.84+.16*smoothstep(.18,.317,across);
   sn=ice*top*(walk?.667:pan?.443:.801);
   if(top>.95&&quarter>1.5&&quarter<2.5)jwLitter(c,sn);
   if(wet>0.){
    if(top>.93)jwRainFinish(c,false);
    else c*=1.-.213*wet;
   }
 }else if(k==35.){
   // Football netting. Fade distant strands independently on either axis.
   vec2 width=fwidth(st);
   vec2 strand=clamp(.48*width,.025,.145)*(1.-smoothstep(vec2(.185),vec2(.36),width));
   if(all(greaterThanEqual(abs(fract(st+.5)-.5),strand)))discard;
 }else if(k==88.){
   // Exposed soil stays dark. Break up the crust at two scales, fading
   // the finer crumbs before they become sub-pixel in the wide view.
   vec2 q=wp.xz*12.;
   float fw=length(fwidth(q));
   float crumb=hash(floor(q*2.7));
   float clod=hash(floor(q*.73));
   float fleck=smoothstep(.89,.982,crumb)*(1.-smoothstep(.16,.8,fw));
   c*=1.+(clod-.5)*.49*(1.-smoothstep(.48,2.,fw))+(crumb-.5)*.31*(1.-smoothstep(.16,.8,fw));
   c+=vec3(.183,.129,.067)*fleck;
   c*=1.-.24*wet;
   if(top>.95){
    float snowCover=0.;
    if(ice>0.)snowCover=jwGrassSnow(c);
    if(quarter>1.5&&quarter<2.5)jwLitter(c,snowCover);
   }
 }else if(k==12.&&v<-.1&&top>.8){
   vec2 a=wp.xy*vec2(.486,1.14);
   c*=1.+(1.-smoothstep(.23,1.03,max(fwidth(a.y),fwidth(a.x))))*(hash(floor(a))-.5)*.071;
   jwPavingJoints(c,v,false);
   sn=top*.87*ice;
 }else if(k==10.&&quarter>2.5)c=mix(vec3(.71,.602,.393),vec3(.82,.91,.955),ice);
 #else
 if(k==70.){
   if(quarter>.5)discard;
   c*=1.+.123*step(.581,hash(floor(wp.xz*58.)));
 }else if(k==87.){
   // Small upright streaks of rough bark become visible when leaves fall.
   vec2 q=st*max(vec2(1.),floor(panelSize*vec2(16.,3.7)+.5));
   float closeUp=1.-smoothstep(.23,1.2,length(fwidth(q)));
   float ridge=hash(vec2(floor(q.x),floor(q.y*.37)));
   float grain=hash(floor(q*vec2(1.97,1.32)));
   c*=mix(.785,1.,smoothstep(.0,.21,st.y))+closeUp*((ridge-.5)*.25+(grain-.5)*.168);
   if(v<-.5&&top<.5){
     float strand=wp.y*21.3+st.x*.29;
     float twine=1.-smoothstep(.08,.55,fwidth(strand));
     c*=.97+(.13*hash(floor(q*vec2(1.,3.3)))-.172*joint(strand,.097))*twine;
   }
   sn=ice*(top*.875+.024);
 }else if(k==1.||k==2.){
   if(k==1.)c=foliage(v)*c;
   c=canopyInk(c,n,k,v,top);
   if(ice>0.)sn=(top>.7?.96:.115)*ice;
 }else if(k==56.||k==59.||k==64.||k==65.){
   // Broken-up leaf sprays sit on real forked twigs. Use a fixed grid in
   // object space so the highlights stay anchored while the viewer turns.
   vec2 p=st*max(vec2(1.),floor(panelSize*5.7+.5));
   float f=(1.-smoothstep(.16,.95,max(fwidth(p.x),fwidth(p.y))));
   float chip=hash(floor(p)+floor(v*91.));
   float vein=hash(floor(.49*p+.15));
   float rim=abs(n.y)>.5?.99:mix(.865,1.026,st.y);
   // Select the input once so the compiler only inlines one seasonal palette.
   float dye=k==59. ? v*.57+.217 : k==65.&&quarter<.5 ? v*.55+.083 : v;
   vec3 leafColour=k==64.?vec3(1.):foliage(dye);
   if(k==65.){
     if(quarter>2.5)discard;
     if(quarter>1.5&&v>.555&&v<.768)
       leafColour=mix(vec3(.994,.863,.246),vec3(1.,.616,.079),smoothstep(.549,.767,v));
     vec2 edge=abs(st-.5);
     float fan=smoothstep(.551,.579,v)*(1.-smoothstep(.752,.77,v));
     if((edge.x+edge.y+chip*(.211+.069*fan)+vein*(.08+.025*fan))*f>1.063-.043*fan)discard;
   }
   if(k==59.&&quarter<.5)leafColour=mix(vec3(1.,.941,.899),vec3(.981,.67,.767),v*.648);
   c*=leafColour*rim*(1.+((chip-.5)*.215+(vein-.5)*.179)*f);
   if(quarter>=1.5&&quarter<2.5&&v>.475&&v<.775&&k!=65.)
     c=mix(c,c*vec3(.69,1.101,.743),f*step(.785,chip)*.713);
   sn=(top*.926+.066)*ice;
 }else if(k==3.){
   win=step(.46,v);
   if(top<.5&&min(panelSize.x,panelSize.y)>.33)
    jwPane(c,win,n,st,fract(v+.185),1.-smoothstep(.024,.25,length(fwidth(st))),1.);
   if(quarter>2.5)c*=vec3(1.11,1.16,1.17);
   c+=vec3(.058,.069,.074)*top;
 }else if(k==4.)lumin=1.;
 else if(k==5.||k==6.){
   if(v==-133.&&top>.54&&top<.73){
     // A small print of the same land survey, in a pale enamel frame.
     vec2 xy=(st-vec2(.341,.5))*vec2(1.587,1.074);
     vec2 u=clamp(xy+vec2(.5),0.,1.);
     vec3 printCol=texture2D(tLand,vec2(.167,.163)+u*vec2(.717,.704)).rgb;
     if(max(abs(xy.x),abs(xy.y))<.5){
        c=mix(c,printCol,.94);
     }else if(st.x>.692&&st.x<.946&&st.y>.136&&st.y<.873){
       float row=floor(st.y*9.);
       float line=fract(st.y*9.);
       if(st.x<.739&&line>.164&&line<.837){
        c=row<3.?vec3(.35,.56,.68):row<6.?vec3(.426,.628,.35):vec3(.727,.468,.323);
       }else if(st.x>.758&&st.x<.902+.047*sin(3.6*row)){
        if(line>.45&&line<.596)c=vec3(.274,.327,.356);
        if(line>.248&&line<.317)c=vec3(.461,.503,.548);
       }
     }
   }else if(v==-135.){
     // Fine dressed granite without the deep seams of facade panels.
     vec2 p=abs(n.y)>.7?wp.xz:vec2(dot(vec2(n.z,-n.x),wp.xz),wp.y);
     float footprint=max(fwidth(p.x),fwidth(p.y));
     float coarse=hash(floor(p*19.))-.5;
     float grit=hash(floor(p*92.))-.5;
     c*=1.+.078*coarse*(1.-smoothstep(.019,.061,footprint))
          +.223*grit*(1.-smoothstep(.005,.019,footprint));
     c*=1.-.153*wet;
     sn=.82*top*ice;
   }else if(v==-132.){
     vec2 p=vec2(wp.x+.653*wp.z,wp.y-.42*wp.z);
     float broad=hash(floor(p*9.));
     float grain=hash(floor(p*42.));
     float fall=1.-smoothstep(5.,20.,distance(wp,cameraPosition));
     c*=1.+(broad-.5)*.12+(grain-.5)*.34*fall;
     float streak=1.-smoothstep(.015,.084,abs(sin(p.x*14.6+p.y*.27+sin(13.*p.y)*.07)));
     c*=1.-.108*streak*fall;
     c*=1.-.188*wet;
     sn=.89*top*ice;
   }else if(v==-48.&&top>.95){
     // Only the traffic lanes and paint continue the road across the river.
     if(ice>0.)c=mix(c,vec3(.932,.948,.954)*c.g*1.16,.36*ice);
     if(wet>0.){
       jwRainFinish(c,false);
       k=20.; // Wet asphalt still receives road reflections after darkening.
     }
   }else if(ice>0.)sn=(k==5.?(.10+top*.89):top*.885)*ice;
 }else if(k==7.){water=1.;if(quarter>2.5)c*=vec3(1.3,1.09,1.07);}
 else if(k==37.){
   // 春藤垂花，夏秋只留叶梢。
   if(quarter>2.5)discard;
   if(quarter>.5)c=foliage(.20+v*.36)*(.8+.21*v);
 }else if(k==77.){
   // Low tussocks hold their seed heads all winter along the Moon Lake bank.
   if(quarter>2.5)c=mix(c,vec3(.496,.457,.256),v*.566);
   else if(quarter>1.5)c=mix(c,vec3(.636,.527,.232),v*.384);
   sn=top*.67*ice;
 }else if(k==38.||k==39.){
   if(quarter>2.5||k==39.&&(quarter<.5||quarter>1.5))discard;
   if(k==38.&&v>=2.){
    // Irregular edges and light tips on the climbing ivy. At distance
    // the broken silhouette resolves to the colour of the whole clump.
    vec2 p=vec2(abs(n.x)>.7?wp.z:wp.x,abs(n.y)>.7?wp.z:wp.y)*vec2(7.5,9.25);
    float f=1.-smoothstep(.25,1.24,max(fwidth(p.x),fwidth(p.y)));
    // Hanging willow strips (3.x) can fray along the sides. Clipping
    // across their end would sever the tip from the stem above it.
    bool willow=v>=3.;
    float g=hash(floor(p)+(willow?v-1.:v)*11.);
    float edge=willow?(abs(n.y)>.5?0.:abs(st.x-.5)):max(abs(st.x-.5),abs(st.y-.5));
    if(f*edge>.386+.152*g)discard;
    c*=1.+f*.457*(g-.5);
    if(quarter>1.5)c=mix(c,vec3(.63,.258,.106),.297+.44*fract(v));
   }else if(quarter>1.5)c=mix(c,vec3(.62,.47,.25),.57);
 }else if(k==24.){
   // Stepped white jets. Water rests in the basin in winter.
   if(quarter>2.5)discard;
   float t=floor(time*12.);
   vec2 grid=floor(st*vec2(6.,28.));
   float f=hash(grid-vec2(0.,t+floor(v*43.)));
   float column=abs(st.x-.5);
   if(st.y>.86+.085*sin(t*.47+v*11.)+.1*f||column>mix(.18,.48,f)-.11*st.y)discard;
   water=1.;
   c*=.88+.25*f;
   lumin=.04+.23*f;
 }else if(k==8.){lumin=.18;}
 else if(k==10.){
   if(n.y>.95&&hall<.01){
    lawn=true;
    float snowCover=jwTurf(c);
    if(roaming>.5){
     float blade=hash(floor(wp.xz*3.6))-.5;
     float cut=hash(floor(wp.xz*1.55))-.5;
     c+=(blade*.097+cut*.037)*(1.-smoothstep(12.,68.,distance(wp,cameraPosition)));
    }
    if(quarter>1.5&&quarter<2.5)jwLitter(c,snowCover);
    if(wet>0.)jwRainFinish(c,true);
   }else if(quarter>2.5)c=mix(c,vec3(1.052,.891,.625)*(.77*c.g+.184),.785);
 }
 else if(k==11.||k==12.||k==46.||k==68.){
   // Horizontal brick courses, or larger ashlar panels.
   bool brick=k!=12.;
   // The red-brick halls use much finer, darker mortar. World-space courses
   // line up around corners, including the curves built out of separate voussoirs.
   vec2 face=vec2(abs(n.x)>.65?wp.z:wp.x,wp.y);
   vec2 a=face*(k==68.?vec2(2.616,6.632):brick?vec2(1.45,3.54):vec2(.486,1.14));
   float dd=max(fwidth(a.y),fwidth(a.x));
   if(brick)a.x+=.5*mod(floor(a.y),2.);
   float speckle=hash(floor(a))-.5;
   float t=1.-smoothstep(.23,1.03,dd);
   float grout=max(joint(a.x,brick?.024:.011),joint(a.y,brick?.048:.02));
   c*=1.+t*speckle*(brick?.22:.071)*(1.-top*step(.01,hall));
   if(k==68.){
     float weathered=hash(floor(a*vec2(.194,.126)))-.5;
     float pore=hash(floor(face*32.))-.5;
     float seam=max(joint(a.x,.026),joint(a.y,.037));
     c*=1.+.074*weathered*(1.-smoothstep(1.,3.,dd))+.124*pore*(1.-smoothstep(.04,.176,dd));
     c*=.923+.077*smoothstep(.11,1.69,wp.y);
     c=mix(c,vec3(.745,.676,.566),.293*seam*(1.-top));
    }else c=mix(c,brick?mix(c,vec3(.85,.79,.694),.27):c*.87,grout*(1.-top));
   if(k==12.&&abs(v+30.)<.01&&top>.8){
     // The red running bond apron follows the axis of the science buildings.
     vec2 block=mat2(.900319,.435231,-.435231,.900319)*wp.xz/vec2(.38,.18);
     float fw=max(fwidth(block.x),fwidth(block.y));
     block.x+=.5*mod(floor(block.y),2.);
     float mortar=max(joint(block.x,.019),joint(block.y,.039));
     float brickT=1.-smoothstep(.22,1.02,fw);
     c*=1.+brickT*((hash(floor(block))-.5)*.214-.29*mortar)+.062*(hash(floor(wp.xz*.811))-.5);
   }else if(k==12.&&v< -20.&&top>.8){
     // Fine aggregate on the cast apron has no tile joints.
     vec2 uv=wp.xz*15.64;
     float fine=(1.-smoothstep(.25,1.18,length(fwidth(uv))))*(hash(floor(uv))-.5);
     c*=1.+.081*fine+.054*(hash(floor(wp.xz*4.17))-.5);
   }else if(k==12.&&v<-.1&&top>.8){
     bool room=hall>.01&&v>-10.;
     if(room&&panelSize.x>0.){
       vec3 off=floorXY[int(panelSize.x)-1];
       c*=1.-.31*texture2D(tFloor,(wp.xz-off.xy)*off.z).r;
     }
     jwPavingJoints(c,v,room);
   }
   if(k==46.&&top<.5){
    // Two terracotta courses set into the grey brick of the Law School.
    float q=(wp.y-1.59)/1.536;
    float band=joint(q,.018);
    if(q>6.&&q<6.66)c=mix(c,vec3(.79,.502,.314),.76);
    band=max(band,joint(q-.661,.016)*step(6.,q)*step(q,7.));
    c=mix(c,vec3(.87,.825,.734),.785*band);
   }
   sn=top*.87*ice;
 }else if(k==49.){
   // Weathered roof membranes. At distant zoom the repair seams and
   // gravel disappear before the larger changes in colour.
   vec2 p=st*panelSize+vec2(id.x*.818,id.x*1.972);
   vec2 px=fwidth(p);
   float stepSize=max(px.x,px.y);
   vec2 a=p*vec2(.36,.86);
   a.x+=.48*mod(floor(a.y),2.);
   float nearFade=1.-smoothstep(.119,.639,stepSize);
   float farFade=1.-smoothstep(.362,1.693,stepSize);
   float mottle=hash(floor(a))-.5;
   float stain=hash(floor(p*vec2(.286,.256)))-.5;
   float fine=hash(floor(p*2.55))-.5;
   float seam=max(joint(a.y,.014),.48*joint(a.x,.011));
   float value=(stain*.076*farFade+(.123*mottle-.06*seam+.036*step(.46,abs(mottle)))*nearFade
       +fine*.128*(1.-smoothstep(.08,.32,stepSize)))*top;
   c*=1.+value;
   sn=ice*(.1+.89*top);
 }else if(k==50.&&v>1.5){
   // North court window pairs alternate with folded perforated screens.
   // Metal folds hold their contrast at street distance. The fine mesh
   // resolves only at close range and averages into the shadow beyond.
   float course=(wp.y-3.069)/2.424;
   float dx=fwidth(st.x),dy=fwidth(wp.y);
   float fold=st.x*8.;
   float phase=fract(fold);
   float f=1.-smoothstep(.014,.093,dx);
   float wire=1.-smoothstep(.009,.042,max(dx,dy));
   float rib=(phase-.5)*.122-joint(fold,.038)*.186;
   vec2 holes=abs(fract(vec2(st.x*32.,wp.y*32.))-.5);
   float dark=1.-smoothstep(.21,.379,max(holes.x,holes.y));
   float shadow=joint(course,.028);
   if(wp.y<3.069)shadow=step(wp.y,.424);
   c*=.918+f*rib+wire*(.055-.286*dark)-.224*shadow;
   sn=top*.72*ice;
 }else if(k==50.){
   // White ceramic screen on the ends of the south residences at Wujiang.
   vec2 p=vec2(abs(n.x)>.66?wp.z:wp.x,wp.y)*vec2(4.19,6.63);
   float fade=1.-smoothstep(.19,.89,max(fwidth(p.x),fwidth(p.y)));
   p.x+=.5*mod(floor(p.y),2.);
   vec2 q=abs(fract(p)-.5);
   float open=step(.66,hash(floor(p)));
   float slot=1.-smoothstep(.213,.353,max(q.x,.814*q.y));
   c*=.984+fade*(.016-.302*open*slot-.064*joint(p.y,.018));
   sn=top*.72*ice;
 }else if(k==54.&&v>1.5){
   // Paired bronze casements have their small vents at opposite ends.
   float u=st.x,y=st.y,side=step(.5,u),outer=min(u,1.-u);
   float grain=fract(v+side*.377);
   float rim=max(joint(u,.014),joint(y,.018));
   float lower=mix(.292,.239,step(2.1,panelSize.y));
   float sash=joint(outer-.132,.011)*step(lower,y);
   float frame=max(max(rim,sash),max(joint(y-lower,.016),joint(u-.5,.027)));
   float close=1.-smoothstep(.034,.182,fwidth(u));
   if(abs(n.y)>.5||panelSize.x<.6)frame=1.;
   vec2 cell=vec2(fract(u*2.),y);
   float blind=step(.72,grain)*step(.55,y)*close;
   c*=.897+.18*y+.078*step(lower,y);
   c=mix(c,vec3(.736,.74,.728),blind*.53);
   win=(1.-frame)*step(.524,grain)*(.898-.242*blind);
   if(frame<1.&&close>0.&&distance(cameraPosition,wp)<144.)jwPane(c,win,n,cell,grain,close,1.-frame);
   c=mix(c,vec3(.307,.268,.283),frame);
 }else if(k==51.||k==54.||k==55.){
   // Fangta residences. Aluminium sliding windows with transoms. Ground
   // floor bars fade below pixel size, keeping the far wall quiet on turns.
   float seed=abs(v),u=st.x,y=st.y;
   float count=k==55.?2.:max(2.,floor(panelSize.x*1.26+.54));
   float end=max(joint(u,.018),joint(y,.022));
   float divider=max(joint(u*count,.024)*(k==55.?1.-step(.743,y):1.),joint(y-.732,.015));
   float frame=max(end,divider);
   float fringe=mix(u,1.-u,step(.5,seed));
   float nearFade=1.-smoothstep(.041,.22,fwidth(u));
   float blind=step(.41,fract(seed*4.73))*smoothstep(.695,.748,fringe)*(1.-step(.724,y))*nearFade;
   vec3 linen=mix(vec3(.486,.578,.611),vec3(.861,.799,.713),fract(seed*5.12));
   c*=.874+.21*y+.15*step(.72,y);
   c=mix(c,linen*(1.-.169*joint(fringe*16.,.16)),blind*.89);
   vec3 metal=k==54.?vec3(.361,.201,.182):k==55.?vec3(.182,.199,.202):vec3(.74,.764,.746);
   c=mix(c,metal,.932*frame);
   float bars=step(v,-.001)*max(joint(u*floor(panelSize.x*5.7+.5),.066),max(joint(y-.277,.011),joint(y-.656,.011)));
   c=mix(c,vec3(.228,.205,.179),bars*.91);
   win=(1.-max(bars,frame))*step(.481,seed)*(.853-.243*blind);
 }else if(k==48.){
   // Glazed ivory facing tiles, finer than the ashlar plinth. Fade to a solid tone in plan view.
   vec2 grid=vec2(abs(n.x)>.66?wp.z:wp.x,wp.y)*vec2(2.994,5.116);
   float att=1.-smoothstep(.22,.819,max(fwidth(grid.y),fwidth(grid.x)));
   float grout=max(.66*joint(grid.x,.024),joint(grid.y,.034));
   c*=1.+att*(.057*(hash(floor(grid))-.5)-.213*grout)*(1.-top);
   sn=ice*top*.86;
 }else if(k==13.){
   float uv=abs(n.x)>.68?wp.z:wp.x;
   if(n.y>.9)uv=abs(v)>.5?wp.z:wp.x;
   float tile=uv*2.55;
   float d=fwidth(tile);
   c*=1.+(hash(vec2(floor(tile),floor(wp.y*1.18)))-.5)*.102*(1.-smoothstep(.18,.83,d));
   c*=1.+joint(tile,.081)*.118-joint(tile+.144,.054)*.16;
   sn=ice*(.10+.89*top);
 }else if(k==14.||k==15.){
   // Painted sash windows and continuous curtain walls have different mullions.
   bool sash=k==14.;
   vec2 m=max(vec2(1.),floor(panelSize/(sash?vec2(1.12,3.18):vec2(2.32,3.93))+.48));
   vec2 p=st*m;
   vec2 d=fract(p);
   float frame=max(joint(p.x,sash?.022:.018),joint(p.y,sash?.031:.029));
   if(sash)frame=max(frame,joint(p.y+.234,.014));
   float piece=hash(floor(p)+fract(v)*129.);
   float fade=1.-smoothstep(.10,.53,max(fwidth(p.x),fwidth(p.y)));
   c*=1.+fade*(.15*(piece-.5)+.105*floor(d.y*5.)*.25);
   c+=vec3(.023,.026,.025)*max(0.,n.z+.35);
   if(quarter>2.5)c*=vec3(1.1,1.14,1.16);
   c=mix(c,sash?vec3(.84,.877,.835):vec3(.226,.308,.328),frame*(sash?.78:.83));
   win=step(.52,fract(v+piece*.16))*(1.-frame)*(sash?.81:.57);
   if(abs(n.y)<.5&&panelSize.x>.182)jwPane(c,win,n,d,piece,fade,1.-frame);
 }else if(k==28.){
   // Steel laboratory casements, operable vent across the bottom.
   float rim=max(joint(st.x,.046),joint(st.y,.027));
   float f=max(rim,joint(st.y-.246,.024));
   c*=.945+.109*st.y+step(st.y,.235)*step(.55,v)*.211;
   c=mix(c,vec3(.252,.305,.33),f);
   win=(1.-f)*step(.57,v)*.82;
   jwPane(c,win,n,st,fract(v+.173),1.-smoothstep(.02,.36,length(fwidth(st))),1.-f);
 }else if(k==29.){
   float p=st.y*floor(panelSize.y*4.46+.6);
   float d=1.-smoothstep(.25,.77,fwidth(p));
   c*=1.+d*(.43*smoothstep(.31,.79,fract(p))-.21);
   c=mix(c,vec3(.79,.763,.695),max(joint(p,.109),joint(st.x,.045)));
 }else if(k==31.){
   // Glazed solar collectors on the sloped roofs of the east residences.
   if(n.y>.7){
    vec2 p=st*max(vec2(1.),floor(panelSize*vec2(.87,.726)+.5));
    float frame=max(joint(p.x,.046),joint(p.y,.042));
    float sizeFade=1.-smoothstep(.14,.68,fwidth(p.y));
    c+=vec3(.123,.107,.083)*st.x;
    c+=vec3(.078)*sizeFade*(hash(floor(p))-.5);
    c=mix(c,vec3(.148,.224,.269),.91*frame);
    c+=vec3(.164,.127,.131)*joint(p.y-.057,.018);
   }else c*=.62;
 }else if(k==76.){
   float q=max(joint(st.y-.75,.008),joint(st.x,.06));
   float blind=hash(floor(st*vec2(6.,1.)));
   float strip=step(.52,st.y)*step(.853,st.y)*step(st.y,.897);
   float edge=step(.17,st.x)*step(st.x,.83);
   c*=.819+floor(st.y*5.)*.058+blind*.071+q*.093;
   c+=vec3(.196,.195,.166)*strip*edge;
   win=v*(.823+.119*blind)+(.093+.091*strip);
 }else if(k==74.||k==75.){
   float slit=k==74.?st.x:st.y;
   float mask=1.-smoothstep(.085,.76,fwidth(slit));
   float shift=step(.53,dot(n,normalize(cameraPosition-wp)))*.08;
   float shine=metalFlute(fract(slit+shift));
   c*=mix(.915,shine,mask);
   if(k==75.)c+=.075*top;
 }else if(k==73.&&panelSize.x>0.){
   vec2 uv=vec2(.1313,.5883)+(st-.5)*vec2(.168,.4);
   float logo=texture2D(tInlay,uv).a;
   c=mix(c,vec3(.966,.734,.387),smoothstep(.119,.665,logo));
   lumin=logo*.593;
 }else if(k==72.&&panelSize.x>0.){
   float logo=texture2D(tInlay,st).a;
   float goldInk=smoothstep(.108,.68,logo);
   float fleck=hash(floor(st*vec2(289.,116.)));
   float bevel=texture2D(tInlay,st+vec2(.0013,-.003)).a;
   c=mix(vec3(.147,.145,.177)*(.911+.155*fleck+.066*st.y-.22*bevel),
     mix(vec3(.885,.637,.256),vec3(1.,.922,.593),.83*st.y+.29*(1.-bevel)),goldInk);
   lumin=goldInk*.932;
 }else if(k==16.||k==17.){
   float cell=floor(v+.5);
   // One byte of coverage per texel. CPU row zero is the top of the glyph.
   vec2 tx=(vec2(mod(cell,32.),floor(cell/32.))+clamp(vec2(st.x,1.-st.y),vec2(.029),vec2(.971)))*64./vec2(textureSize(tLetters,0));
   float glyph=texture2D(tLetters,tx).r;
   if(glyph<.36||panelSize.x<0.)discard;
   if(k==17.)lumin=.92;
 }else if(k==35.){
   // A negative variant is the finer square ball net. Keep all chain-link variants as diamonds.
   vec2 q=st*panelSize*mix(3.16,5.45,abs(v));
   if(v< -1.5){
     // Net coordinates follow the tapes continuously between both posts.
     bool tennis=v< -1.8;
     float dip=sin(st.x*3.14159265);
     float lo=tennis?0.:.064*(1.-dip);
     float hi=panelSize.y-(tennis?.157:.064)*dip;
     q=vec2(st.x*(tennis?68.:56.),6.*(st.y*panelSize.y-lo)/max(.01,hi-lo));
   }
   vec2 grid=v<0.?q:vec2(q.x+q.y,q.x-q.y);
   vec2 w=fwidth(grid);
   float farFade=1.-smoothstep(.089,.245,max(w.x,w.y));
   float edge=min(abs(fract(grid.x)-.5),abs(fract(grid.y)-.5));
   if(v< -1.5){
     if(q.y<0.||q.y>6.)discard;
     vec2 weight=clamp(.47*w,.034,.143)*(1.-smoothstep(vec2(.225),vec2(.48),w));
     vec2 strand=abs(fract(q)-.5);
     if(all(greaterThanEqual(strand,weight)))discard;
     edge=0.;farFade=1.;
   }else if(v<0.){
     vec2 weft=abs(fract(grid)-.5)/max(vec2(.029),w*.493);
     edge=.047*min(weft.x,weft.y);
     farFade=1.-smoothstep(.171,.203,max(w.x,w.y));
   }
   if(top>.1||panelSize.x<.05||edge>=.047*farFade)discard;
 }else if(k==52.){
   // Uprights between the brick piers. Reject edge faces and subpixel pickets.
   float px=st.x*max(2.,floor(panelSize.x*mix(4.06,5.13,v)+.5));
   float bar=1.-smoothstep(.149,.473,fwidth(px));
   if(abs(n.y)>.48||panelSize.x<.1||abs(fract(px)-.5)>.127*bar)discard;
   c*=.81+.23*st.y;
 }else if(k==18.){
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(2.57,.87)));
   float gap=max(joint(p.x,.101),joint(p.y,.054));
   c=mix(c*.73,c*1.24,gap);
   sn=top*.66*ice;
 }else if(k==45.){
   // Light wells. From inside, leave real openings between the glazing
   // bars. From the air, the same panels pick up the light of the sky.
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(.662,.626)+.5));
   vec2 d=abs(fract(p+.5)-.5);
   float edge=max(joint(p.x,.012),joint(p.y,.011));
   float bolt=(1.-smoothstep(.029,.055,length(d)))*(1.-smoothstep(.062,.29,fwidth(p.y)));
   if(n.y<-.5&&max(edge,bolt)<.43)discard;
   if(n.y<-.5)c=vec3(.42,.465,.493)-.14*bolt;
   else{
    float t=(hash(floor(p))-.5)*(1.-smoothstep(.21,.69,fwidth(p.x)));
    c=c*(.93+.057*t+.112*st.y)+.133*edge;
    sn=.85*top*ice;
    win=.308;
   }
 }else if(k==19.){
   vec2 p=st-vec2(.392,.5);
   float rad=length(p*vec2(1.5,1.));
   float vents=step(rad,.408)*.51+step(.72,st.x)*step(st.x,.924)*step(.16,st.y)*step(st.y,.84)*.27;
   c*=1.-vents*(1.-joint(st.y*9.,.09)*.43);
   sn=top*.83*ice;
 }
 if(quarter>1.5&&quarter<2.5&&k==0.&&hall<.01&&n.y>.95&&wp.y>.001&&wp.y<=.176&&min(panelSize.x,panelSize.y)>.61)jwLitter(c,.36*ice);
 #endif
 if(sn>0.&&hall<.01)c=mix(c,vec3(.964,.989,1.),sn);
 float ns=dot(n,vec3(-.25,1.,.53));
 float grad=dot(n,vec3(.064,.108,.033));
 vec3 a=ambient*(.921+grad);
 float lum=(l*.85+top*.09+.075)*sh;
 vec3 sun=lum*sunColor;
 vec3 light=a+sun;
 if(quarter>2.5)light*=vec3(.977,1.,1.035);
 // Indoor fixtures are cooler than the street lamps. Preserve face shading
 // while keeping the open galleries and the rooms visible after dusk.
 if(hall>.01){
   vec3 bounce=vec3(.947,.914,.84)*(.923+grad*1.31);
   light=mix(light,max(light,bounce),hall*(.705+.295*night));
 }
 if(night>.006&&wp.y<14.){
   float glow=texture2D(tLampField,(wp.xz+vec2(-96.,96.))/1536.).r;
   float level=(1.-smoothstep(2.8,14.,wp.y))*(1.-.78*hall);
   float amount=glow*night*level;
   light+=vec3(1.,.784,.447)*(.936+.093*n.y)*amount*(1.-.26*step(1110.,wp.x)*step(wp.x,1127.)*step(wp.z,358.)*step(337.,wp.z));
   if(k==74.||k==75.)light+=vec3(1.,.952,.825)*(.11+.168*glow)*night;
   if((k==20.||k==80.||k==92.||k==91.&&!lawn)&&water<.5){
     float hx=hash(floor(wp.xz*vec2(8.,5.)))-.49;
     float shine=amount*amount*(1.+wet*1.8)*(.823+.253*hx);
     c+=vec3(.18,.138,.073)*shine;
   }
 }
 vec3 base=c*light+vec3(.008,.012,.021)*(1.-sh);
 base=mix(base,c*(light*.65+vec3(.39,.38,.36)),water*.71*(1.-night));
 if((k==3.||k==14.||k==15.)&&night<.9)base+=vec3(.017,.046,.065)*(1.-night);

 if(night>0.){
   // The service court's glass is shaded by the pipe canopy. The doorway and
   // the ring lamp supply the local light. Keep the lit offices above them.
   if(wp.x>1112.&&wp.x<1125.&&wp.z>350.9&&wp.z<359.9&&wp.y<4.91)win*=.083;
   float e=night*(win+lumin);
   e*=1.+.44*(1.-smoothstep(.25,.85,night));
   vec3 bulb=mix(vec3(.984,.604,.197),vec3(1.,.943,.633),fract(v*6.7));
   base=mix(base,bulb,clamp(e,0.,1.));
   // Uplighting of the white east arch falls off near the soffit.
   if(k==34.){
     float facing=.66+.328*abs(n.x);
     float cone=.72+.23*exp(-.44*max(wp.y,0.))+.13*smoothstep(6.4,9.,wp.y);
     base=mix(base,c*vec3(1.,.942,.821)*facing*cone,night);
   }
   if(water>.1)base+=vec3(.016,.067,.071)*(.7+.36*sin(floor(wp.z)*2.+time));
 }
 // Backlit fascia panels use their own pigment at night.
 if(k==71.)base=mix(base,c*(.957+grad*.49),.35+.63*night);
 ${typeof jwWaterGL==='function'?'if(jwSurface.y>0.&&(water>.5||k==7.)&&top>.956&&k!=24.&&abs(wp.y-jwSurface.x)<.003)base=jwSurfaceTint(base);':''}
 if(!lawn){
  ${typeof jwPavingGL==='function'?jwPavingGL():''}
 }
 ${typeof jwDeckGL==='function'?jwDeckGL():''}
 if(id.x>.5&&preview<.5){
   if(abs(pickID-id.x)<.4)base=mix(base,vec3(1.,.88,.429),.18);
   else if(abs(activeID-id.x)<.4)base+=vec3(.027,.017,.004);
 }
 // Negative object IDs mark the non-interactive trees beyond the campus.
 if(k==80.||id.x<-.5)base=jwTownAir(base);
 if(roaming>.5){
   float dist=distance(cameraPosition,wp)*(roaming>2.5?.018:roaming>1.5?.103:1.);
   float ambientMist=.00161+.029*haze;
   if(hall>.5)ambientMist*=.17;
   float mist=1.-exp(-dist*ambientMist);
   mist=max(mist,smoothstep(275.,550.,dist));
   base=mix(base,hazeCol,mist*.97);
 }else if(haze>.01)base=mix(base,hazeCol,min(.34,haze*.52)*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(base,1.);
}`
const postFS=`
varying vec2 v;
uniform sampler2D buf,depth;
uniform vec2 invSize;
uniform float unit,bloom,ao,perspective;
float linearZ(float v){
 if(perspective>2.5)return .72/(1.-v*(1.-.72/3600.));
 if(perspective>1.5)return .72/(1.-v*(1.-.72/1450.));
 return perspective>.5?.074/(1.-v*(1.-.074/720.)):4599.*v*(1.+perspective);
}
float occ(vec2 uv,float z,float r){
 float d=z-linearZ(textureLod(depth,uv,0.).x);
 return clamp((d-.08)/(r*.94+.036),-1.,1.)*(1.-smoothstep(1.65*r+1.,5.*r+5.,abs(d)));
}
void main(){
 vec4 c=texture2D(buf,v);vec3 a=c.rgb;
 if(c.a<.001){
  if(perspective>.5){gl_FragColor=vec4(0.);return;}
  float da=texture2D(buf,v+vec2(0.,invSize.y*6.)).a;
  if(da>.12)gl_FragColor=vec4(.076,.216,.259,.18*da);
  else gl_FragColor=vec4(0.);
  return;
 }
 if(c.a<.99)a/=c.a;
 float z=linearZ(texture2D(depth,v).x);
 float px=perspective>.5?unit*z:unit;
 float o=0.;
 float r=clamp(2.83/px,2.8,10.);
 vec2 rot=vec2(1.,0.);
 for(int i=0;i<8;i++){
   float f=(float(i)+1.)/8.;
   float l=1.+r*f;
   vec2 q=invSize*rot*l;
   float x=occ(v+q,z,px*l)+occ(v-q,z,px*l);
   o+=max(0.,x)*(1.17-.39*f);
   rot=mat2(.383,.924,-.924,.383)*rot;
 }
 a*=1.-min(.34,o*.040*ao);
 if(bloom>.05){
   vec3 b=vec3(0.);
   for(int i=0;i<12;i++){
     vec2 p=v+invSize*rot*(1.+float(i)*.604);
     vec3 col=textureLod(buf,p,0.).rgb;
     b+=smoothstep(.785,.987,col.r)*col;
     rot=mat2(.3827,.9239,-.9239,.3827)*rot;
   }
   a+=b*.023*bloom*(1.-.56*smoothstep(.71,1.,a.r));
 }
 gl_FragColor=vec4(a,c.a);
}`
