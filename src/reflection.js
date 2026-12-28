// One reflected view for the dominant visible water level or a wet road. The scene, lighting,
// season and camera projection are shared with the direct view. Only the
// receiver needs a reflection texture. Propagate no mirror into the next pass.
let jwMirror
function jwWaterGL(){return `
uniform sampler2D tWaterScene;
uniform vec3 skyDir;
uniform vec4 jwSurface;
uniform mat4 jwProjection;
uniform vec4 jwSkylight;
vec3 jwSurfaceTint(vec3 base){
 vec4 q=jwProjection*vec4(wp,1.);
 if(q.w<=0.)return base;
 vec2 uv=q.xy/q.w*.5+.5;
 float edge=max(abs(uv.x-.5),abs(uv.y-.5));
 if(edge>.5)return base;
 bool basin=wp.y>.295;
 // Quantised horizontal distortion keeps the edges of the reflected façades
 // recognisable. The short wave fragments follow the shore in world space.
 float frame=jwSurface.z;
 vec3 ray=normalize(wp-cameraPosition);
 float angle=abs(ray.y);
 vec2 tile=floor(wp.xz*(basin?23.:2.41));
 float band=floor(uv.y*jwSurface.w);
 float phase=frame*.73+tile.y*.63+tile.x*.231;
 float ripple=mix(.49*sin(band*1.165+.55*frame),sin(phase)*.65+.35*sin(phase*.471+band*.84),smoothstep(.013,.197,angle));
 vec2 offset=(vec2(ripple*.55,1.27*ripple)+
  (hash(vec2(band,floor(uv.x*53.)))-.5)*vec2(.92,1.64))*(basin?.62:1.0);
 uv+=offset*(.72+wet)*(.46+.54*smoothstep(.007,.162,angle))/jwSurface.w;
 vec4 source=textureLod(tWaterScene,uv,0.);
 float fresnel=(1.-angle)*(1.-angle);
 vec3 sky=mix(hazeCol,jwSkylight.rgb,min(1.,angle*1.47));
 // Short broken tracks point at the same sun or moon visible in the walk sky.
 vec3 r=normalize(ray*vec3(1.,-1.,1.)+vec3(.017*ripple,.147*ripple,0.));
 float shine=dot(r,skyDir);
 float gleam=.254*smoothstep(.984,.999,shine)+.927*step(.9983,shine);
 sky+=mix(vec3(1.,.873,.538),vec3(.715,.861,.981),night)*gleam*jwSkylight.a;
 vec3 image=mix(sky,source.rgb,source.a);
 float strength=mix(.245,.691,fresnel);
 if(!basin&&abs(wp.y+.923)<.01){
   // The shaded lotus pond has a darker bed than the two open lakes.
   base*=vec3(.72,.884,.821);
   strength=mix(.393,.844,fresnel);
 }
 if(basin)strength=.708;
 else if(wp.y>-.06)strength+=.108;
 float wave=.5+.5*ripple;
 float depth=basin?smoothstep(2.11,2.27,length(wp.xz-vec2(918.,642.))):0.;
 // Reflected windows stay luminous even after the blue in the lake darkens.
 image*=mix(vec3(.82,.94,.948),vec3(.925,.958,.98),night);
 float banding=sin(floor(wp.z)*2.+time);
 base-=vec3(.016,.067,.071)*.294*banding*step(.001,night);
 vec3 result=mix(base,image,strength*(.925+.087*wave)*mix(.83,1.,source.a));
 result+=vec3(.031,.039,.036)*(wave-.4)*(1.-night*.74);
 result*=1.-.255*depth;
 return mix(base,result,jwSurface.y*(1.-smoothstep(.463,.499,edge))*(1.-.407*ice));
}

uniform vec3 jwPaving;
// Sample a coarse drainage pattern at fixed world grid points. The deep,
// clear centres and the broken, grainy edges should stay put when panning.
float jwPoolNoise(vec2 p){
 vec2 i=floor(p),t=fract(p);
 t=t*t*(3.-2.*t);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),t.x),
            mix(hash(i+vec2(0.,1.)),hash(i+1.),t.x),t.y);
}
vec3 jwPavement(vec3 base,float k,float v,vec3 c){
 // Glass centre and bearing from jwLectureGlass; retain the wet edge where
 // the east apron meets the lower road just behind the last pair of cycles.
 mat2 axis=mat2(.35998,.93296,-.93296,.35998);
 vec2 porch=axis*(wp.xz-vec2(842.664,681.543));
 bool endTile=k==20.&&abs(porch.x)<4.3&&porch.y>26.5&&porch.y<29.;
 bool east=jwPaving.y==1.&&(abs(wp.y-.0645)<.0018||endTile);
 bool shop=jwPaving.y==2.&&abs(wp.y-.077)<.0004;
 bool yard=jwPaving.y==3.&&abs(wp.y-.066)<.0004;
 // The apron has two parking pads flush with the stone course. Exclude
 // turf, paint, drainage covers, cycle parts and all indoor surfaces.
 if(k==20.){
  if(c.g>c.r*1.069&&c.g>c.b*1.086||abs(c.r-c.g)>.168||abs(c.r-c.b)>.224)return base;
 }else if(!(k==12.&&v<-.1)&&!(east&&k==0.)&&!(k==6.&&c.r>.46&&abs(c.r-c.g)<.115))return base;
 bool local=east||shop||yard;
 float coverage=local?jwPaving.x:wet;
 if(coverage<=0.)return base;
 if(east&&endTile)coverage*=1.-smoothstep(26.76,29.,porch.y);
 vec3 delta=cameraPosition-wp;
 float d2=dot(delta,delta);
 if(d2>676.)return base;
 coverage*=1.-smoothstep(264.,676.,d2);
 float grazing=1.-abs(delta.y)*inversesqrt(max(.001,d2));
 vec2 cell=floor(wp.xz*19.);
 float grain=hash(cell)-.5;
 float strip=hash(floor(wp.xz*vec2(8.,25.)))-.5;
 float depth=jwPoolNoise((cell+.5)*.018)+.12*grain+.062*strip;
 if(yard){
  // Low point just along the parking aisle, in the west wing's own frame.
  vec2 p=mat2(-.96584,.25912,.25912,.96584)*(wp.xz-vec2(1122.89418,342.16265));
  vec2 u=(p-vec2(8.622,7.931))*vec2(.783,1.16);
  depth=max(depth*.88,.832-.14*dot(u,u)+grain*.173);
 }
 float pool=smoothstep(.523,.613,depth);
 float lip=max(0.,1.-abs(depth-.557)*20.);
 float film=.81-.194*pool+.078*grain+.041*strip;
 vec3 stone=base*film;
 if(east)stone*=mix(vec3(.91,.86,.84),vec3(.873,.625,.435),night);
 if(shop)stone*=vec3(.593,.568,.626);
 if(yard)stone=base*(.949-.172*pool+.08*grain);
 float strength=(.061+.106*grazing+.255*pool);
 if(east)strength=(.155+.123*grazing+.238*pool);
 if(shop)strength=.144+.156*grazing+.124*pool;
 if(yard)strength=(.033+.056*grazing+.141*pool);
 strength*=.93+.184*grain+.111*strip;
 vec3 sheen=mix(base,hazeCol,.425);
 if(jwPaving.z>.0){
  vec4 q=jwProjection*vec4(wp,1.);
  vec2 uv=q.xy/max(.001,q.w)*.5+.5;
  float margin=max(abs(uv.x-.5),abs(uv.y-.5));
  if(margin<.499){
   // Keep shop lights broad and granular on tar. Smoother stone and
   // standing water return a sharper image of the façade and bicycles.
   float rough=(shop?1.43:.73)*(.917-.434*pool+.391*wet);
   float jitter=hash(vec2(floor(uv.x*73.),floor(uv.y*jwSurface.w)))-.5;
   uv+=vec2(.006*grain,.009*strip+.019*jitter)*rough;
   vec4 view=textureLod(tWaterScene,uv,0.);
   if(east||shop){
    vec2 stepUV=vec2(.0021,.0051)*rough;
    view=view*.54+(textureLod(tWaterScene,uv+stepUV,0.)+textureLod(tWaterScene,uv-stepUV,0.))*.23;
   }
   vec3 sky=mix(hazeCol,jwSkylight.rgb,1.-grazing);
   vec3 image=mix(sky,view.rgb,view.a);
   float lit=smoothstep(.481,.892,dot(image,vec3(.34,.56,.1)))*night;
   image+=vec3(.764,.817,.731)*lit*(1.08+.58*strip);
   // A luminous entrance is wider than an individual glint in the rough
   // tiles. Spread light only where the mirror ray intersects those panes.
   if(east&&night>.01){
    vec2 ray=axis*delta.xz;
    float t=porch.y/max(.001,ray.y);
    vec2 hit=vec2(porch.x-ray.x*t,wp.y+delta.y*t-3.36);
    vec2 penumbra=smoothstep(vec2(1.63,1.23),vec2(3.4,2.13),abs(hit));
    float aperture=(1.-penumbra.x)*(1.-penumbra.y);
    image+=vec3(.99,.94,.81)*aperture*night*(.69+.54*pool+.33*strip)*smoothstep(.118,.51,view.r);
   }
   sheen=mix(sheen,image,1.-smoothstep(.453,.499,margin));
  }
 }
 vec3 result=mix(stone,sheen,strength);
 result+=vec3(.045,.047,.051)*lip*(.28+.72*grazing)*(1.-.62*night);
 return mix(base,result,coverage);
}
`}

function jwPavingGL(){return 'if(jwPaving.x>0.&&jwSurface.y>=0.&&top>.99&&hall<.01&&water<.5&&wp.y>-.009&&wp.y<.161)base=jwPavement(base,k,v,c);'}
// Only the named rainy-day lenses retain a film of water on a clear day.
// Everywhere else the weather controls it. Keep the lake plane if visible.
function jwRoadReceiver(cam,q,shore){
 const paving=q.paving,m=cam.matrixWorld.elements,p=cam.projectionMatrix.elements
 paving.set(0,0,0)
 if(!walkState||cam.isOrthographicCamera||cam.far>800||m[13]<.29||m[13]>5.1||skyType===3)return null
 const shot=walkState.shot||''
 const lens=/^(plate\/(a|afront)|6-(east|entry))$/.test(shot)?1:
   /^(plate\/shop|21-(kfc|shop))$/.test(shot)?2:
   /^(plate\/(court|hvac|lawn|bikes|door|pipematch)|13-yard([1-4]|-(apron|corner|door|threshold)))$/.test(shot)?3:0
 const amount=(lens?1:uni.wet.value)*clamp(5.1-m[13],0,1)*(1.-uni.ice.value)
 if(amount<.02||isUnderRoof())return null
 const h=lens===1?.066:lens===2?.077:lens===3?.066:.078
 const high=min(1,(m[9]+abs(m[1]/p[0])-(m[13]-h)/26)*p[5]/max(.01,m[5]))
 if(high<-.96)return null
 paving.set(amount,lens,0)
 if(shore||amount<.19)return null
 if(!lens&&jwAtlas){
  // No extra view for an open lawn in rain. The atlas is already in memory.
  let road=false
  for(let d=2;d<16&&!road;d+=6)for(let s=-1;s<=1;s++){
   const u=m[12]+d*(s*m[0]*.68/p[0]-m[8]),v=m[14]+d*(s*m[2]*.68/p[0]-m[10])
   const id=jwIndex(u,v)
   if(id>=0&&!jwAtlas.grass[id]&&!jwAtlas.wet[id]){road=true;break}
  }
  if(!road)return null
 }
 paving.z=1
 const road=q.road
 road.h=h;road.high=high
 return road
}

// Static campus batches span 124 m. A wet tile only needs silhouettes near
// the pedestrian. Copy a small, all-direction neighbourhood on entering a
// patch and reuse it through turns. Moving glass leaves stay in the scene.
function jwRoadBlocks(q,x,z){
 let m=q.local
 if(!m){
  const n=mobile?8192:12288,geo=new T.BoxGeometry()
  // These are the same rigid boxes as the main view. The reflected eye
  // keeps a right-handed basis. This layer never draws into the shadow map.
  geo.setIndex(jwPairIndex)
  geo.setAttribute('pairedFace',jwPairFlag)
  geo.setDrawRange(0,18)
  for(let [name,d] of [['tone',4],['code',3]])geo.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(n*d),d).setUsage(T.DynamicDrawUsage))
  m=q.local=new T.InstancedMesh(geo,mainMat,n)
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false
  m.layers.set(1);m.visible=false
  world.add(m)
 }else if(q.localSeason===season&&(x-q.localX)**2+(z-q.localZ)**2<10.24)return
 const {tone,code}=m.geometry.attributes,matrix=m.instanceMatrix
 let n=0
 for(let source of current.batches){
  if(season===3&&source.userData.deciduous)continue
  const l=source.userData.level,s=source.boundingSphere,r=l===0?66:l===1?27:18
  if((s.center.x-x)**2+(s.center.z-z)**2>(s.radius+r)**2)continue
  // The sphere reaches beyond the corners of long blocks. Only inspect a
  // batch if the road's horizontal search disc can reach its footprint.
  const box=source.boundingBox,dx=max(0,box.min.x-x,x-box.max.x),dz=max(0,box.min.z-z,z-box.max.z)
  if(dx*dx+dz*dz>r*r)continue
  const a=source.instanceMatrix.array,b=source.geometry.attributes.tone.array,c=source.geometry.attributes.code.array
  for(let j=0,i=0;j<source.count;j++,i+=16){
   const d2=(a[i+12]-x)**2+(a[i+14]-z)**2
   if(d2>r*r)continue
   const y=a[i+13],kind=b[j*4+3]
   if(y<.045||y>28)continue
   const w=abs(a[i])+abs(a[i+2]),h=abs(a[i+5]),d=abs(a[i+8])+abs(a[i+10]),size=w*h+h*d+w*d
   if(c[j*3+2]>.1&&size<1.67&&kind!==3&&kind!==4&&kind!==71)continue
   if(size<(d2+y*y)*(mobile?.001:.00049)&&kind!==4&&kind!==71)continue
   if(n>=matrix.count)break
   for(let k=0;k<16;k++)matrix.array[n*16+k]=a[i+k]
   for(let k=0;k<4;k++)tone.array[n*4+k]=b[j*4+k]
   for(let k=0;k<3;k++)code.array[n*3+k]=c[j*3+k]
   n++
  }
 }
 for(let attr of [tone,code,matrix]){
  attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true
 }
 m.count=n;q.localX=x;q.localZ=z;q.localSeason=season
}
function jwMirrorInit(){
 const panel=new T.WebGLRenderTarget(2,2,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true})
 const surface=new T.Vector4(0,0,0,1),projection=new T.Matrix4(),blue=new T.Vector4()
 const paving=V(),road={h:0,i:6,amount:1,left:-1,right:1,low:-1,high:0}
 Object.assign(uni,{tWaterScene:{value:null},jwSurface:{value:surface},jwProjection:{value:projection},jwSkylight:{value:blue},jwPaving:{value:paving}})
 const levels=[-1.32,jwLotusY,-.84,0,.24,.322].map((h,i)=>({h,i,hits:0,prox:0,rays:Array.from({length:5},()=>[0,0,-1])}))
 jwMirror={panel,surface,projection,blue,paving,road,levels,hidden:[],map:new T.OrthographicCamera(),eye:new T.PerspectiveCamera(),key:'',origin:V(),look:V(),last:-700,count:0,bounds:new T.Matrix4(),frustum:new T.Frustum()}
 stage.addEventListener('webglcontextrestored',()=>{jwMirror.key=''})
}
function jwSurfaceLevel(x,z){
 const r=(x-918)**2+(z-642)**2
 if(r<4.999)return 5
 if(!jwWet(x,z))return -1
 if(x>872&&x<921&&z>740&&z<813)return 1
 if(x>1065&&x<1088&&z>752&&z<808)return 2
 if(x>986&&x<1002&&z>710&&z<731)return 4
 if(x>930&&x<961&&z>607&&z<654&&r<42*42)return 3
 return 0
}
// Skip the extra pass inside the blocks, at the gates or on land behind a
// raised bank. Reject a receiver only when all five sampled sectors are hidden.
function jwHiddenShore(m,level){
 const x=m[12],y=m[13],z=m[14]
 for(const [u,v,dist] of level.rays){
  if(dist<0)continue
  let blocked=false
  const dx=u-x,dz=v-z,dy=level.h-y
  const n=max(2,ceil(hypot(dx,dz)/1.72))
  for(let i=1;i<n-1;i++){
   let t=i/n,a=x+dx*t,b=z+dz*t,h=y+dy*t
   if(h<-.036&&!jwWet(a,b)){blocked=true;break}
   let batch=current.walkCells.get(walkKey(a,b))
   if(batch)for(let o of batch)if(o.top>h+.07&&o.base<h-.07&&o.kind!==1&&o.kind!==2&&o.w*o.d>1.48&&inTile(o,a,b,-.062)){blocked=true;break}
   if(blocked)break
  }
  if(!blocked)return false
 }
 return true
}
// Project a sparse screen-space grid to the planes. Exterior tiles are tested
// at their actual water height, which matters looking out from a low footway.
function jwReceiver(cam,mirror){
 const ortho=cam.isOrthographicCamera,p=cam.projectionMatrix.elements,m=cam.matrixWorld.elements
 if(ortho?view.span>475:cam.far>800||jwInterior(m[12],m[14],m[13]))return null
 const levels=mirror.levels
 const ux=1/p[0],uy=1/p[5]
 let best=null,score=0
 for(const o of levels){
  o.hits=0;o.prox=1e5
  o.left=o.low=1;o.right=o.high=-1
  if(!ortho)for(let r of o.rays)r[2]=-1
  if(!ortho){
   if(m[13]<o.h+.04||o.i===5&&hypot(m[12]-918,m[14]-642)>38||o.i===4&&hypot(m[12]-994,m[14]-721)>74||
      o.i===3&&hypot(m[12]-954,m[14]-632)>62||o.i===2&&hypot(m[12]-1076,m[14]-780)>83||
      o.i===1&&hypot(m[12]-895,m[14]-777)>109)continue
  }
  const nx=10,ny=ortho?7:12
  for(let j=-ny;j<=ny;j++){
   const sy=j/ny*uy,den=ortho?m[9]:m[9]-sy*m[5]
   if(den<.0001)continue
   const t=(m[13]-o.h+(ortho?sy*m[5]:0))/den
   if(t<cam.near||!ortho&&t>(o.i?94:224))continue
   const a=ortho?1:t,x=m[12]-m[8]*t+m[4]*sy*a,z=m[14]-m[10]*t+m[6]*sy*a
   for(let i=-nx;i<=nx;i++){
    const s=i/nx*ux*a,u=x+m[0]*s,v=z+m[2]*s
    if(jwSurfaceLevel(u,v)!==o.i)continue
    o.hits+=1-.37*abs(i)/nx
    o.left=min(o.left,i/nx);o.right=max(o.right,i/nx)
    o.low=min(o.low,j/ny);o.high=max(o.high,j/ny)
    o.prox=min(t,o.prox)
    if(!ortho){
     let ray=o.rays[floor((i+nx)*5/(nx*2+1))]
     if(t>ray[2]){ray[0]=u;ray[1]=v;ray[2]=t}
    }
   }
  }
  const weight=o.hits*(o.i===5?3.2:o.i===3?1.31:1.)
  if(weight>score){best=o;score=weight}
 }
 const minimum=!ortho&&best?.i===0?15:1.81
 if(!best||score<=minimum||!ortho&&best.i!==5&&best.i!==3&&jwHiddenShore(m,best))return null
 best.amount=clamp((score-minimum)*.125,0,1)*(ortho?clamp((475-view.span)/180,0,1):1)
 return best
}
function jwReflect(cam){
 const q=jwMirror
 if(!q)return
 const {panel,surface,projection,blue,hidden}=q
 const shore=jwReceiver(cam,q),road=jwRoadReceiver(cam,q,shore)
 const candidate=shore||road
 if(!candidate){surface.y=0;return}
 const {h,i,amount}=candidate,ortho=cam.isOrthographicCamera
 const limit=road?(mobile?376:644):(mobile?526:868)
 const w=rt.width,l=rt.height,k=min(.83,limit/max(w,l)),pw=round(k*w),pl=round(k*l)
 const p=cam.projectionMatrix.elements,e=cam.matrixWorld.elements
 const key=[pw,pl,i,h,season,round(minutes/1.8),skyType,round(wxPower*10),ortho,ortho?'map':p[5]].join('/')
 blue.set(...rgb(skyData.c[0]),clamp(1.-skyData.cloudy*1.45,0,1))
 const t=reduce?0:floor(stepTime*11.)
 surface.set(h,amount,t/11,pl)
 if(q.key===key){
  const refresh=road?.21:max(.063,min(.247,candidate.prox*.045))
  // During map panning and zooming the previous projection stays accurate,
  // since all objects share the same parallel view rays. Track the look-at
  // point so small orbits around nearby buildings can also reuse the image.
  const delta=ortho?(view.x-q.origin.x)**2+(view.y-q.origin.y)**2+(view.z-q.origin.z)**2:cam.position.distanceToSquared(q.origin)
  const changed=1-(q.look.x*e[8]+q.look.y*e[9]+q.look.z*e[10])
  const scale=abs(p[5]/q.zoom-1)
  if(road&&delta<1.21&&changed<.016&&stepTime-q.last<(mobile?.168:.112))return
  const same=ortho?delta<(view.span*.057)**2&&scale<.052:delta<refresh*refresh
  const similar=changed<(ortho?min(.00042,view.span*.0000028):min(.0019,.0072/(p[0]*p[0])))
  const settle=(delta>1e-7||changed>1e-8||scale>.00001)&&stepTime-q.last>.157
  const boat=i===0&&current.jwMarine&&(ortho?hypot(view.x-1079,view.z-719)<view.span*1.55+12:hypot(e[12]-1079,e[14]-719)<54)
  if(same&&similar&&!settle&&(reduce||i!==5&&!boat||stepTime-q.last<(i===5?.195:.232)))return
 }
 const eye=ortho?q.map:q.eye
 // Reflection in Y reverses the handedness of the basis. Reverse image Y
 // as well so the ordinary face culling and all normal directions still hold.
 eye.matrixAutoUpdate=eye.matrixWorldAutoUpdate=false
 eye.matrixWorld.copy(cam.matrixWorld)
 const b=eye.matrixWorld.elements
 b[1]*=-1;b[4]*=-1;b[6]*=-1;b[9]*=-1;b[13]=2*h-e[13]
 eye.position.setFromMatrixPosition(eye.matrixWorld)
 eye.matrixWorldInverse.copy(eye.matrixWorld).invert()
 eye.near=cam.near;eye.far=cam.far
 eye.projectionMatrix.copy(cam.projectionMatrix)
 const border=.897
 eye.projectionMatrix.elements[0]*=border;eye.projectionMatrix.elements[5]*=border
 eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
 projection.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
 eye.layers.enableAll()
 if(pw!==panel.width||pl!==panel.height)panel.setSize(pw,pl)
 // Restrict drawing to the sampled receiver rectangle. Its guard band
 // covers the small camera rotations resolved from the previous projection.
 const margin=mobile?.166:.126
 const lx=max(0,(candidate.left*border+1)*.5-margin),hx=min(1,(candidate.right*border+1)*.5+margin)
 const ly=max(0,(1-candidate.high*border)*.5-.135),hy=min(1,(1-candidate.low*border)*.5+.135)
 panel.scissor.set(floor(lx*pw),floor(ly*pl),ceil((hx-lx)*pw),ceil((hy-ly)*pl))
 panel.scissorTest=true
 const cx=1/(hx-lx),cy=1/(hy-ly)
 q.bounds.set(cx,0,0,(1-hx-lx)*cx,0,cy,0,(1-hy-ly)*cy,0,0,1,0,0,0,0,1)
 q.frustum.setFromProjectionMatrix(q.bounds.multiply(projection))
 const old=renderer.getRenderTarget()
 try{
  // The player, bird sprites and navigation markers belong to the direct view.
  for(let m of [current.passers?.mesh,current.student?.model,current.student?.shadow,typeof trailMesh!=='undefined'&&trailMesh]){
   if(m?.visible){m.visible=false;hidden.push(m)}
  }
  if(road){
   jwRoadBlocks(q,e[12],e[14])
   for(let m of world.children)if(m.visible&&(m.material===terrainMat||m.userData.level!=null)){
    m.visible=false;hidden.push(m)
   }
   q.local.visible=true
  }else for(let mesh of current.batches)if(mesh.visible){
   const l=mesh.userData.level,s=mesh.boundingSphere
   const limit=ortho?view.span*(l<=1?1.87:.92):l===0?291:l===1?151:28
   if((s.center.x-(ortho?view.x:e[12]))**2+(s.center.z-(ortho?view.z:e[14]))**2>(s.radius+limit)**2||
     !q.frustum.intersectsSphere(s)||ortho&&l>=2&&view.span>120){mesh.visible=false;hidden.push(mesh)}
  }
  surface.y=-1;uni.tWaterScene.value=null
  renderer.setRenderTarget(panel)
  renderer.render(world,eye)
  q.count++;q.last=stepTime
  if(ortho)q.origin.set(view.x,view.y,view.z)
  else q.origin.copy(cam.position)
  q.look.set(e[8],e[9],e[10]);q.key=key;q.zoom=p[5]
 }finally{
  if(q.local)q.local.visible=false
  for(let m of hidden)m.visible=true
  hidden.length=0
  renderer.setRenderTarget(old)
  surface.y=amount;uni.tWaterScene.value=panel.texture
 }
}
