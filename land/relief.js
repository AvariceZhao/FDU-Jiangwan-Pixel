// The plan uses x,z,h. Keep horizontal coordinates in survey order through
// the layout and convert to GPU positions once, at the geometry boundary.
function jwRelief(){
 const {floor,min,max,abs,hypot}=Math
 const bins=new Map(),key=(x,z)=>x+z*4096
 let f=facets,meadow=null
 // Register load-bearing triangles only. Sampling a sloping paving stone
 // uses precisely the diagonal used by the terrain mesh, including mitres.
 function bearing(a,b,c,kind){
  const dx=b[0]-a[0],dz=b[1]-a[1],ux=c[0]-a[0],uz=c[1]-a[1]
  const det=dx*uz-dz*ux
  if(abs(det)<1e-7)return
  const x=min(a[0],b[0],c[0]),z=min(a[1],b[1],c[1])
  const u=max(a[0],b[0],c[0]),v=max(a[1],b[1],c[1])
  const entry=[a[0],a[1],a[2],uz/det,-ux/det,-dz/det,dx/det,b[2]-a[2],c[2]-a[2],kind]
  for(let i=floor(x/6);i<=floor(u/6);i++)for(let j=floor(z/6);j<=floor(v/6);j++){
   const k=key(i,j)
   if(!bins.has(k))bins.set(k,[])
   bins.get(k).push(entry)
  }
 }
 function level(x,z){
  let y=current.kerbIndex?jwKerbLevel(x,z):0
  if(meadow)y=max(y,meadow(x,z))
  const list=bins.get(key(floor(x/6),floor(z/6)))
  if(list)for(const a of list){
   const dx=x-a[0],dz=z-a[1],u=dx*a[3]+dz*a[4],v=dx*a[5]+dz*a[6]
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)y=max(y,a[2]+u*a[7]+v*a[8])
  }
  return y
 }
 function surface(a,b,c,d,color,k,v,solid){
  const ux=b[0]-a[0],uy=b[2]-a[2],uz=b[1]-a[1]
  const vx=c[0]-a[0],vy=c[2]-a[2],vz=c[1]-a[1]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  if(d){
   const wx=d[0]-a[0],wy=d[2]-a[2],wz=d[1]-a[1]
   nx+=vy*wz-vz*wy;ny+=vz*wx-vx*wz;nz+=vx*wy-vy*wx
  }
  const l=hypot(nx,ny,nz)
  if(l<1e-9)return
  const reverse=ny< -1e-9,s=(reverse?-1:1)/l,base=f.p.length/3
  const r=(color>>16&255)/255,g=(color>>8&255)/255,blue=(color&255)/255
  for(let i=0;i<(d?4:3);i++){
   const p=i===0?a:i===1?b:i===2?c:d
   f.p.push(p[0],p[2],p[1])
   f.n.push(nx*s,ny*s,nz*s)
   f.c.push(r,g,blue,k)
   f.uv.push(p[3]??p[0],p[4]??p[1])
   f.code.push(0,v)
  }
  if(reverse){
   f.i.push(base,base+2,base+1)
   if(d)f.i.push(base,base+3,base+2)
  }else{
   f.i.push(base,base+1,base+2)
   if(d)f.i.push(base,base+2,base+3)
  }
  if(solid&&abs(ny)>.025*l){
   const kind=k===91&&v===6?1:-1
   bearing(a,b,c,kind)
   if(d)bearing(a,c,d,kind)
  }
 }
 function tri(a,b,c,color,k=88,v=0,solid=true){surface(a,b,c,null,color,k,v,solid)}
 function quad(a,b,c,d,color,k=88,v=0,solid=true){surface(a,b,c,d,color,k,v,solid)}
 function fill(ps,h,color,k=88,v=0,solid=true){
  const top=ps.map(([x,z,u,w])=>[x,z,h,u,w])
  const vs=ps.map(([x,z])=>new T.Vector2(x,z))
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(vs,[]))tri(top[a],top[b],top[c],color,k,v,solid)
 }
 // The measured turf and paving supersede the older half-metre survey
 // mask. Consult only the topmost triangle. A footprint straddling two
 // different finishes is left clear, including the narrow stone inlays.
 function cover(x,z,r=0){
  const list=bins.get(key(floor(x/6),floor(z/6)))
  let kind=0,top=-Infinity
  if(list)for(const a of list){
   const dx=x-a[0],dz=z-a[1],u=dx*a[3]+dz*a[4],v=dx*a[5]+dz*a[6]
   if(u< -1e-6||v< -1e-6||u+v>1.000001)continue
   const y=a[2]+u*a[7]+v*a[8]
   if(y>top||y===top&&a[9]<kind){kind=a[9];top=y}
  }
  if(r>0&&kind>=0&&(list||x%6<r||x%6>6-r||z%6<r||z%6>6-r)){
   if(cover(x-r,z)!==kind||cover(x+r,z)!==kind||cover(x,z-r)!==kind||cover(x,z+r)!==kind)return -1
   if(kind===1){
    const d=r*.70710678
    if(cover(x-d,z-d)!==1||cover(x+d,z-d)!==1||cover(x+d,z+d)!==1||cover(x-d,z+d)!==1)return -1
   }
  }
  return kind
 }
 const site={tri,quad,fill,level,cover}
 // Reserve the planted medians before the general garden pass.
 jwLibraryWalk(site)
 jwBridgeWalk(site)
 jwFusionGround(site)
 const plantBiology=jwBiologyGround(site)
 const plantAprons=jwCampusAprons(site)
 const plantPhysics=jwEarthBeds(site)
 return function finishRelief(){
  if(current.libraryEdges){
   const [north,south]=current.libraryEdges
   fill([...north,[922.7267,582.6406],...south.reverse()],.006,0x89898b,91,1)
   current.libraryEdges=null
  }
  meadow=jwMeadows(site.cover)
  if(plantPhysics)plantPhysics()
  if(plantBiology)plantBiology()
  plantAprons()
  jwGroundFlora(site)
  current.reliefLevel=level
  f=null
 }
}
