// Model the contours of larger lawns between the surveyed paths. The raster
// here is a grass/water mask, not a height texture. Every raised point is a
// vertex of the same triangular surface used by the renderer and walker.
function jwMeadows(cover){
 const {floor,ceil,min,max,cos,sin,abs,hypot}=Math
 const {n,k,ox,oz,grass,wet}=jwAtlas,stride=5,metres=stride/k,N=ceil(n/stride)
 // An open vertex supports six triangles. Across a bank the buried
 // vertices sit above the lake, so test all six spokes plus half a metre
 // before emitting the meadow or sampling its walkable height.
 const reach=stride+1,row=reach*n,diag=row-reach
 const open=new Uint8Array(N*N),heights=new Float32Array(N*N)
 const x0=ox+.5/k,z0=oz+.5/k
 heights.fill(-.067)
 // Erode the meadow by one half-cell so that a berm cannot cut across a
 // narrow gravel track. Borders are eased back into the surrounding grade.
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){
  const q=(j*n+i)*stride
  if(!grass[q])continue
  let ok=1
  for(let t=q-3*n;t<=q+3*n;t+=n){
   if(!(grass[t-3]&grass[t-2]&grass[t-1]&grass[t]&grass[t+1]&grass[t+2]&grass[t+3])){ok=0;break}
  }
  if(ok&&(wet[q-reach]|wet[q+reach]|wet[q-row]|wet[q+row]|wet[q-diag]|wet[q+diag]))continue
  open[i+j*N]=ok
 }
 function exclude(x,z,w,d,c,s){
  w+=1.52;d+=1.52
  const u=abs(w*c)+abs(d*s),v=abs(w*s)+abs(d*c)
  const i0=max(1,ceil((x-u-x0)/metres)),i1=min(N-2,floor((x+u-x0)/metres))
  const j0=max(1,ceil((z-v-z0)/metres)),j1=min(N-2,floor((z+v-z0)/metres))
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   if(!open[i+j*N])continue
   const dx=x0+i*metres-x,dz=z0+j*metres-z
   if(abs(dx*c-dz*s)<=w&&abs(dx*s+dz*c)<=d)open[i+j*N]=0
  }
 }
 // The designed terraces, concourses, sunken lawns and bridge landings
 // already have their own grades. Preserve even an oblique building corner.
 for(const p of blocks)exclude(...p)
 for(let [x,z,a,w] of current.kerbCuts)exclude(x,z,1.93,w*.5+.46,cos(a*jwDegree),-sin(a*jwDegree))
 for(let [x,z,a,w,d] of jwSpans)exclude(x,z,w*.5+4.15,d*.5+.5,cos(a*jwDegree),-sin(a*jwDegree))
 for(let i=0;i<boxes.length;i+=11){
  const w=boxes[i+3],d=boxes[i+4],h=boxes[i+5],y=boxes[i+2],k=boxes[i+7]
  if(min(w,d)<.48||w*d<2.1||y-h*.5>.47||y+h*.5<.01||k<0||k===87||k===1||k===2)continue
  exclude(boxes[i],boxes[i+1],.5*w,.5*d,cos(boxes[i+9]),sin(boxes[i+9]))
 }
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){
  const q=i+j*N
  if(!open[q])continue
  const x=x0+i*metres,z=z0+j*metres
  if(cover&&cover(x,z,1.29)!==0||jwBridge(x,z,-1.64))continue
  const core=open[q+1]+open[q-1]+open[q+N]+open[q-N]
  const side=open[q+N+1]+open[q+N-1]+open[q-N+1]+open[q-N-1]
  const w=(core*2+side)/12
  // Broad swells follow the streams; shorter folds break up the ridgeline
  // in an eye-level view. Taper even an isolated pocket to a shallow mound.
  const broad=sin(x*.105+z*.162)+.64*cos(x*.221-z*.083)+.54*sin(z*.37+x*.264)
  const pocket=.022*sin(z*.72-x*.49)+.016*cos(z*.54+x*.741)
  let height=.065+(.178+.073*broad)*w*w+pocket*w
  // A raised sample also supports the two diagonal faces across the
  // corner of a paving cut. Follow all six spokes of this triangular
  // grid and ease the outer shoulder below the 58 mm walking surface.
  if(cover){
   const r=.786*metres
   if(cover(x-r,z)<0||cover(x+r,z)<0||cover(x,z-r)<0||cover(x,z+r)<0||
    cover(x-r,z+r)<0||cover(x+r,z-r)<0)height=min(height,.043)
  }
  heights[q]=height
 }
 // Keep one shared set of compact attributes. Tiles only store indices and
 // bounds, so a street view can discard whole lawns behind the camera.
 const index=new Uint32Array(N*N)
 let count=1
 for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){
  const q=i+j*N
  if(open[q]|open[q+N]|open[q+1]|open[q+N+1]){
   index[q]=index[q+1]=index[q+N]=index[q+1+N]=1
  }
 }
 for(let i=0;i<index.length;i++)if(index[i])index[i]=count++
 const p=new Float32Array(3*count),normal=new Int8Array(3*count)
 const uv=new Float32Array(2*count),tone=new Uint8Array(4*count),code=new Uint8Array(2*count)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const q=i+j*N
  const a=index[q]
  if(!a)continue
  const x=x0+i*metres,z=z0+j*metres
  const nx=(heights[q-1]??0)-(heights[q+1]??0),nz=(heights[q-N]??0)-(heights[q+N]??0)
  const norm=127/hypot(nx,2*metres,nz)
  p[a*3]=x;p[a*3+1]=heights[q];p[a*3+2]=z
  normal[a*3]=Math.round(nx*norm);normal[a*3+1]=Math.round(2*metres*norm);normal[a*3+2]=Math.round(nz*norm)
  tone[a*4+3]=92
  uv[a*2]=(x-current.cx)/current.texSize+.5;uv[a*2+1]=.5-(z-current.cz)/current.texSize
 }
 const attrs={position:new T.BufferAttribute(p,3),normal:new T.BufferAttribute(normal,3,true),
  uv:new T.BufferAttribute(uv,2),tone:new T.BufferAttribute(tone,4),code:new T.BufferAttribute(code,2)}
 const size=88
 for(let r=0;r<N-1;r+=size)for(let t=0;t<N-1;t+=size){
  const indices=[]
  for(let j=r;j<min(r+size,N-1);j++)for(let i=t;i<min(t+size,N-1);i++){
   const q=i+j*N
   if(!(open[q]|open[q+N]|open[q+1]|open[q+N+1]))continue
   const a=index[q],b=index[q+1],c=index[q+N],d=index[q+N+1]
   if(open[q]|open[q+N]|open[q+1])indices.push(a,c,b)
   if(open[q+1]|open[q+N]|open[q+1+N])indices.push(b,c,d)
  }
  if(!indices.length)continue
  const g=new T.BufferGeometry()
  for(let k in attrs)g.setAttribute(k,attrs[k])
  g.setIndex(indices)
  g.boundingBox=new T.Box3(V(x0+t*metres,-.1,z0+r*metres),V(x0+(t+size)*metres,.6,z0+(r+size)*metres))
  g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere())
  const tile=new T.Mesh(g,terrainMat)
  tile.layers.set(1);world.add(tile)
 }
 return jwMeadowSampler(x0,z0,metres,N,heights)
}

function jwMeadowSampler(x0,z0,size,n,heights){
 return function(x,z){
  const a=(x-x0)/size,b=(z-z0)/size,i=Math.floor(a),j=Math.floor(b)
  if(i<0||j<0||i>=n-1||j>=n-1)return 0
  const q=i+j*n,u=a-i,v=b-j
  const h=u+v<1?heights[q]*(1-u-v)+heights[q+1]*u+heights[q+n]*v:
    heights[q+n+1]*(u+v-1)+heights[q+1]*(1-v)+heights[q+n]*(1-u)
  return Math.max(h,0)
 }
}
