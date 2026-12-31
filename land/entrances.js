// Each threshold uses its own building axes. Distances and UVs are in
// metres. The paving, dropped edge and adjacent grass share the same lip.
function jwPavedYard(site,x,z,a){
 const {hypot,max,min,sin,cos,PI}=Math
 const c=cos(a*jwDegree),s=sin(a*jwDegree)
 function pt(u,v,h=.063,i=u,j=v){return [x+c*u-s*v,z+s*u+c*v,h,i,j]}
 function pave(ps,color=0xc9beb0,v=0,h=.063){
  const points=ps.map(([u,w,y=h])=>pt(u,w,y))
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(ps.map(([u,w])=>new T.Vector2(u,w)),[]))
   site.tri(points[i],points[j],points[k],color,91,v)
  // Close the exposed ends of a slab where a grass return or the kerb
  // stops short. The vertical faces are not walking surfaces.
  if(v===6||h>.079)return
  if(jwArea(ps)<0)points.reverse()
  for(let i=0;i<points.length;i++){
   const a=points[i],b=points[(i+1)%points.length]
   site.quad(a,b,[b[0],b[1],-.004],[a[0],a[1],-.004],0x928574,88,0,false)
  }
 }
 // Orient a row of slabs along a survey line, even at the crooked street end.
 function panel(x0,z0,x1,z1,hw,col,k=2,y=.068){
  const dx=x1-x0,dz=z1-z0,l=hypot(dx,dz),w=dx*hw/l,d=dz*hw/l
  site.quad(pt(x0+d,z0-w,y,0,0),pt(x1+d,z1-w,y,l,0),
   pt(x1-d,z1+w,y,l,hw*2),pt(x0-d,z0+w,y,0,hw*2),col,91,k)
 }
 // A granite edging, with a real riser, chamfer, top and a short return.
 // Cross-sections use a shared mitre, cut down over the length of a ramp.
 function edge(ps,side=1,loop=false,bank=.76,rim=null,join=null){
  const n=ps.length
  function normal(i){
   if(!loop)i=max(0,min(n-2,i))
   const [u,v]=ps[(n+i)%n],[j,k]=ps[(i+1)%n],r=side/(hypot(k-v,j-u)||1)
   return [(v-k)*r,(j-u)*r]
  }
  let prev,m=0
  const palette=[0x918978,0xd9d2c4,0xc2bba9,0x978e7d]
  for(let i=0;i<n+(loop?1:0);i++){
   const [u,v,t=1]=ps[i%n],[p,q]=normal(i-1),[r,h]=normal(i)
   const den=max(.49,1+p*r+q*h),dx=(p+r)/den,dz=(q+h)/den
   if(i)m+=hypot(u-ps[i-1][0],v-ps[i-1][1])
   const row=[[0,-.009],[0,.012+.139*t],[.018,.014+.154*t],[.166,.014+.154*t],[.166,.011+.112*t]]
   if(bank)row.push([bank,-.017])
   const atJoin=join&&t===0
   if(atJoin)row.splice(1,5,[0,.003],[.016,.003],[.18,.003],[.18,.003],[.285,0])
   const nx=atJoin?join[3]:dx,nz=atJoin?join[4]:dz
   const verts=row.map(([d,y],j)=>j===5?pt(u+nx*d,v+nz*d,y):pt(u+nx*d,v+nz*d,y,m/1.016,d))
   if(rim&&i<n)rim.push(verts[4].slice(0,3))
   if(prev)for(let j=0;j<row.length-1;j++){
    let a=prev[j],b=prev[j+1],c=verts[j+1],d=verts[j]
    if(j===4){
     a=a.slice(0,3);d=d.slice(0,3)
     site.quad(a,b,c,d,0x8aba59,91,6)
    }else if(join&&j===3&&(atJoin||ps[i-1][2]===0)){
     // At the road the riser tapers to a single point.
     const tri=atJoin?[a,b,d]:[a,c,d]
     if(side<0)tri.reverse()
     site.tri(...tri,palette[j],89,j+1,false)
    }else if(side>0)site.quad(a,b,c,d,palette[j],89,j+1)
    else site.quad(d,c,b,a,palette[j],89,j+1)
   }
   if(!loop&&!atJoin&&(i===0||i===n-1)){
    const raw=[...verts.slice(0,4),pt(u+dx*.166,v+dz*.166,-.009,m/1.016,.166)]
    // Fan from the front foot on both ends, including a lowered arris.
    if((i===0)===(side===1))raw.splice(1,4,...raw.slice(1).reverse())
    for(let j=2;j<raw.length;j++)site.tri(raw[0],raw[j-1],raw[j],0x998e7e,89,1,false)
   }
   prev=verts
  }
 }
 function well(x,z,r,ground=.135){
  const ring=(d,y)=>Array.from({length:16},(_,i)=>[x+cos(i*PI/8)*d,z+sin(i*PI/8)*d,y])
  edge(ring(r,1),1,true,0)
  const rim=ring(r-.159,.121),loam=ring(r-.306,ground)
  for(let i=0;i<rim.length;i++){
   const j=(i+1)%rim.length
   site.quad(pt(...rim[i]),pt(...rim[j]),pt(...loam[j]),pt(...loam[i]),0x798d4c,91,6)
   site.tri(pt(...loam[i]),pt(...loam[j]),pt(x,z,ground+.051),0x76513a,91,5)
  }
 }
 // Interrupt just the roadside edge the forecourt meets. A short aperture
 // leaves the opposite kerb, existing markings and pedestrian cuts alone.
 function mouth(path,left,right,lo,hi){
  const holes=current.courtOpenings??=new Map()
  const tests=holes.get(path)||[]
  tests.push((u,v)=>{
   const i=c*(u-x)+s*(v-z),j=c*(v-z)-s*(u-x)
   return i>=left&&i<=right&&j>=lo&&j<=hi
  })
  holes.set(path,tests)
 }
 function group(fn){at(x,z,-a*jwDegree,fn)}
 return {pt,pave,panel,edge,well,mouth,group}
}

function jwYardPalm(x,z,h,r,twist){
 at(x,z,twist,()=>{
  const bark=[0x71503b,0x75533b,0x5e4334,0x836044],hair=[0x866543,0x765437,0x92764a]
  const leaves=[0x435d31,0x35562a,0x608438,0x557939,0x394d29,0x687f34]
  const count=ceil(h/.43),width=h>8?.334:.276
  for(let i=0;i<count;i++){
   const t=i/count,d=width*(1+.12*cos(i*2.2)+.315*(1-t)**7)
   B(0,0,t*h,d,d,h/count+.013,bark[i%4],6,0,i*.792)
  }
  for(let i=0;i<11;i++)at(0,0,i*2.399,()=>{
   B(.221,0,h-.655-.414*cos(i*2.874),.213,.191,.795,hair[i%3],6,0,.364*cos(i))
  })
  // Folded fan leaves, a short stiff petiole, then progressively drooping
  // blades. Palms keep their old leaves when the deciduous trees shed theirs.
  for(let j=0;j<19;j++)at(0,0,j*2.39996,()=>{
   const lift=j<6?1.079:j<13?.448:-.181,phi=lift+.156*cos(j*1.49)
   let u=0,v=h+r*(.127*cos(j*3.1)-.028)
   for(let i=0;i<4;i++){
    const slope=phi-[0,.093,.478,1.033][i],w=[.38,.271,.26,.179][i]*r
    const X=u+w*cos(slope),Z=v+w*sin(slope),d=[.058,.262,.396,.194][i]*r
    B((u+X)*.5,0,(v+Z)*.5-.051*r,w+.049*r,d,.102*r,leaves[(j*5+i)%6],overheadSteel,slope)
    if(i===2)for(let k of duo)B((u+X)*.5,.191*r*k,(v+Z)*.5-.084*r,w*1.31,.114*r,.072*r,leaves[(j+4)%6],overheadSteel,slope-.215,k*.367)
    if(i===3)for(let k of duo)B(X-.041*r,.129*r*k,Z-.054*r,.17*r,.067*r,.063*r,leaves[(j+2)%6],overheadSteel,slope-.274,k*.246)
    u=X;v=Z
   }
  })
  soft(0,0,r*1.2,r*1.2,0,.7)
 })
}

function jwMaterialCourt(site){
 // On the materials building axis the parallel granite nosings bow away
 // from the doors. Use the same arc for walking and for every exposed edge.
 const bow=jwPavedYard(site,1290,432,13).pt
 const point=(x,v,y)=>bow(x,v,y,x,v)
 const riser=p=>[p[0],p[1],p[2],p[3],p[2]]
 const radius=6.481,half=3.772,run=.367,rise=.141,segments=16
 for(let j=0;j<4;j++){
  const front=15.636-j*run,h=.063+(j+1)*rise
  let prev
  for(let i=0;i<=segments;i++){
   const x=half*(2*i/segments-1)
   const v=front-radius+Math.sqrt(radius*radius-x*x),start=j===3?11.92:v-run
   const row=[point(x,start,h),point(x,v-.057,h),point(x,v,h),point(x,v,h-.041),point(x,v,h-rise)]
   if(prev){
    const tread=i%3===0?0xbeb8ac:0xbab5a9
    site.quad(prev[1],row[1],row[0],prev[0],tread,91,0)
    site.quad(prev[2],row[2],row[1],prev[1],0xd2c9b8,91,2)
    for(let k=2;k<4;k++)
     site.quad(riser(prev[k+1]),riser(row[k+1]),riser(row[k]),riser(prev[k]),k===2?0xb9b6ae:0x847f78,91,2,false)
   }
   if(i===0||i===segments){
    const side=p=>[p[0],p[1],p[2],p[4],p[2]]
    const [a,b,c,d]=[point(x,start,.054),point(x,v,.054),row[2],row[0]].map(side)
    if(i===0)site.quad(a,b,c,d,0xa09788,91,2,false)
    else site.quad(d,c,b,a,0xa09788,91,2,false)
   }
   prev=row
  }
 }
 const {pave,edge,pt,panel,mouth,group}=jwPavedYard(site,1287.71,441.99,13)
 // Four unequally spaced planting beds in front of the materials building.
 // The gate road cuts diagonally across the granite grid.
 const end=u=>29.83-u*.133,base=0xc4b9aa
 pave([[-17.82,-.52],[17.8,-.52],[17.8,15.34],[19.73,15.86],[19.73,end(19.73)],[-19.91,end(-19.91)],[-19.91,14.86],[-17.82,14.86]],base)
 mouth(8,-6.43,6.43,28.48,32.66)
 for(const s of duo){
  const x=s<0?-19.91:19.73,U=s<0?-17.82:17.8
  const L=s<0?14.86:15.86
  edge([[U,0,.3],[U,L-1.39],[U,L-.63,0]],-s)
  edge([[x,19.9,0],[x,20.57],[x,end(x)-.742],[x,end(x),.41]],-s)
  // Each aisle finishes in a contrasting course of stone.
  panel(s*5.77,1.41,s*5.77,end(s*5.77),.174,0x8a8274)
  panel(s*5.47,1.41,s*5.47,end(s*5.47),.053,0xe0d7c5)
  const b=end(s*5.9),t=end(x)
  pave([[s*5.9,b],[x,t],[x,t+.631,.093],[s*7.75,end(s*7.75)+.617,.092],[s*5.9,b+.552,.033]],0xaea89b,2)
 }
 for(const [x,u] of [[-5.9,-3.04],[-3.04,5.9]]){
  const ramp=(i,t,y)=>[i,end(i)+t,y]
  pave([ramp(x,0,.063),ramp(u,0,.063),ramp(u,1.42,.007),ramp(x,1.42,.007)],0xb7aa9a,2)
 }
 const beds=[[-11.034,7.54,15.59,8.73],[11.006,7.54,15.59,8.4],[-11.034,21.48,26.8,12.85],[11.006,18.63,23.96,9.72]]
 for(const [x,l,r] of beds){
  const loop=(w,d=.001)=>[[x-w+.176,l+d],[x+w-.176,l+d],[x+w,l+.176+d],
   [x+w,r-.176-d],[x+w-.176,r-d],[x-w+.176,r-d],[x-w,r-.176-d],[x-w,l+.176+d]]
  edge(loop(2.008),1,true,0)
  const roots=loop(1.838,.162),top=loop(1.24,.754)
  for(let i=0;i<8;i++){
   const j=(i+1)%8
   site.quad(pt(...roots[i],.122),pt(...roots[j],.122),pt(...top[j],.219),pt(...top[i],.219),0x88a64e,91,6)
  }
  pave(top,0x7e9948,6,.219)
 }
 for(const v of [6.34,16.4,27.75]){
  panel(-5.417,v,5.417,v,.144,0xaf9d87)
  panel(-5.417,v+.222,5.417,v+.222,.061,0xded4bf)
 }
 // Short reflector cones on the paving separate parked cars from walkers.
 group(()=>{
  for(const [i,[x,l,r,h]] of beds.entries()){
   jwYardPalm(x,(l+r)*.5,h,i===2?2.16:1.737,i*1.58)
   for(let s of duo)for(let j=0;j<6;j++){
    const z=l+.681+j*(r-l-1.362)/5
    const green=0x648632+(j*73%13)*0x010101
    B(x+s*1.266,z,.151,.864,(r-l)/5.644,.486+.043*sin(j),green,2)
    B(x+s*1.29,z,.455,.76,(r-l)/6.352,.241+.058*cos(j),tint(green,1.111),2)
   }
   for(let u of duo)for(let j=-1;j<=1;j++)jwBoxwood(x+j*.762,u>0?r-.746:l+.746,.134,.483,.556,0x87a440)
  }
  for(const s of duo){
   for(let j=0;j<4;j++){
    const x=s*6.93,v=9.47+6.153*j
    B(x,v,.063,.311,.314,.046,0x37394a,6)
    for(let [dy,w,z,col] of [[0,.185,.126,0x2c4276],[.126,.147,.177,0xf4e9d4],[.303,.112,.103,0x2f497c],[.406,.081,.146,0xebe4cd]])
     B(x,v,.108+dy,w,w,z,col,6)
   }
   // Reverse some cars within their bays, leaving the centre of the court open.
   for(let i=0;i<4;i++){
    // The gate service van occupies the south-east end bay lengthways.
    if(s===1&&i===3)continue
    const x=s*16.236,z=(i<2?5.01:s>0?20.93:21.39)+(i%2)*2.719
    const flip=(i+(s>0))%3===0
    at(x,z,(flip?-1:1)*s*PI/2+.023*sin(14*i+s),()=>{
     jwCampusCar([0x454750,0xeee7db,0x282934,0x92999d,0x842f32,0x43454f,0xe2dcd5,0x252833][i+(s>0?4:0)],(i+(s>0))%3,true)
    },.063)
    B(s*16.132,z-1.326,.064,4.96,.064,.011,0xe5dfc8,6)
    B(s*13.811,z,.064,.101,2.673,.011,0xe5dfc8,6)
    for(const k of duo)B(s*14.283,z+k*.69,.063,.166,.398,.108,0x595857,6)
   }
   // White forked lighting column and two shallow floodlights.
   const X=11*s,V=s<0?26.135:23.27
   B(X,V,.187,.276,.266,.566,0x979e9b)
   B(X,V,.643,.119,.126,5.858,0xe0dbcb)
   for(const k of duo){
    overheadBar(X,V,5.614,X+k*.963,V,6.091,.072,0xd8d3c6)
    B(X+k*.96,V,6.042,.638,.226,.099,0xa2aaac,6)
    B(X+k*.96,V,6.017,.577,.217,.038,0xffedcc,4,.804)
   }
   const [u,v]=dot(X,V);lamps.push([u,6.013,v,6.13])
  }
 })
}


function jwZhihuaCourt(site){
 // Set the origin at the toe of the ten existing steps. The side branch
 // stops in the round landing and the three tree wells flank the long walk.
 const {pt,pave,panel,edge,well,mouth,group}=jwPavedYard(site,762.230764,671.481532,21.099)
 const end=u=>21.431-.341*u,stone=0xd0c1ac,brick=0xbc785d
 const brickEnd=u=>end(u)-1.247
 const l=2.91,r=8.91
 pave([[-l,-.66],[l,-.66],[l,end(l)-1.34],[-l,end(-l)-1.34]],stone)
 pave([[-l,end(-l)-1.34],[l,end(l)-1.34],[l,end(l)+.133,.008],[-l,end(-l)+.133,.008]],0xb2a79a,2)
 pave([[l,-.55],[r,-.55],[r,brickEnd(r)],[l,brickEnd(l)]],brick,3)
 // Underlay the dropped end of the street pavement. The live kerb
 // runs up on top of this wedge and slants away from the brick axis.
 for(const [a,b] of [[l,3.365],[3.365,4.782],[4.782,r]]){
  const crown=u=>.008+min(1,(u-l)/1.88)*.036
  pave([[a,brickEnd(a)],[b,brickEnd(b)],[b,end(b),crown(b)],[a,end(a),crown(a)]],0xb7ad9e,2)
 }
 // Follow the entire connecting walk to the tactile tiles at the
 // arcade. The last half metre meets the low edge by the tactile tiles.
 const widths=[[r,.063],[16.022,.063],[18.379,.058],[19.284,.058],[19.789,.047]]
 const rows=widths.map(([x,h])=>[pt(x,-.395,h),pt(x,2.281,h)])
 const close=(a,b)=>site.quad(a,b,[b[0],b[1],-.004],[a[0],a[1],-.004],0x928574,88,0,false)
 for(let j=1;j<rows.length;j++){
  const [a,b]=rows[j-1],[c,d]=rows[j]
  site.quad(a,c,d,b,0xc9bba6,91,2)
  close(a,c);close(d,b)
 }
 close(...rows[rows.length-1])
 pave([[-15.68,10.688],[-l,10.688],[-l,13.364],[-15.68,13.364]],0xcdbfa9)
 const centre=jwLocal(738.35,675.51,762.230764,671.481532,21.099)
 const circle=r=>Array.from({length:32},(_,i)=>[centre[0]+cos(i*PI/16)*r,centre[1]+sin(i*PI/16)*r])
 const disk=circle(6.815),nucleus=circle(6.474)
 pave(disk,0xaa9480,2,.069)
 pave(nucleus,0xcebfae,0,.077)
 pave(circle(1.49),0xa3755d,3,.084)
 pave(circle(1.296),0xd6c0a6,0,.092)
 // Terminate each edging before a branch instead of running it across.
 edge([[-l,2,0],[-l,2.71],[-l,9.91],[-l,10.688,0]],1)
 edge([[-l,13.364,0],[-l,14.053],[-l,21.224],[-l,end(-l),0]],1)
 for(const [j,s] of [[10.688,-1],[13.364,1]]){
  edge([[-14.357,j,0],[-13.72,j],[-3.828,j],[-l,j,0]],s)
  panel(-14.462,j-s*.108,-l,j-s*.108,.082,0x928271)
 }
 edge([[r,2.281,0],[r,3.022],[r,17.08],[r,brickEnd(r),.572]],-1)
 panel(l-.114,.162,l-.114,end(l)-1.43,.108,0x9e8e79)
 panel(-l+.114,.162,-l+.114,end(-l)-1.43,.108,0x9e8e79)
 for(const u of [l+.28,r-.235])panel(u,2.461,u,brickEnd(u)-.015,.082,0xd8c7aa)
 for(const z of [2.415,10.686,13.367,18.75])panel(-l+.225,z,l-.225,z,.083,0xb8ab98,2)
 mouth(12,-3.36,3.36,19,23.72)
 const trees=[[3.587,4.19,6.82,.426],[3.586,10.47,8.26,.263],[3.58,17.36,7.68,.367]]
 for(const [u,v] of trees)well(u,v,1.04)
 return ()=>group(()=>{
  for(const [u,v,h,k] of trees)tree(u,v,h,k,{planted:true,trunk:.538,crown:.84,clearance:.637})
  // Shallow, open slots along the step catch runoff just ahead of the stair.
  B(0,.474,.064,5.123,.112,.015,0x4e5052,6)
  for(let i=-25;i<=25;i++)B(i*.099,.474,.079,.021,.103,.009,0x989180,6)
 })
}

function jwPoolApron(site){
 // The pool opens on the concave side of the arena. Fan the last course
 // into the curved wall and taper the other end down to the track road.
 const {pt,pave,edge,panel,mouth,group}=jwPavedYard(site,692,877,-43.56)
 const line=u=>u< -1.181?-16.001-.2067*(u+1.181):u<3.043?-16.001-.251*(u+1.181):-17.061-.3162*(u-3.043)
 const Z=(u,t)=>line(u)+t
 const apron=[[-5.656,Z(-5.656,1.66)],[5.654,Z(5.654,1.66)],[6.384,-4.914],[7.731,-4.226],[7.875,-.184],[6.403,.362],
  [4.422,.907],[2.944,1.185],[.947,1.384],[-.552,1.407],[-2.564,1.274],[-4.581,.929],[-6.112,.536],[-6.333,-3.194],[-5.011,-4.047]]
 pave(apron,0xc8c0b1)
 for(const [l,r] of [[-5.656,-1.181],[-1.181,3.043],[3.043,5.654]]){
  for(const [a,h,b,k,col] of [[-.079,.006,.221,.019,0xa09889],[.221,.019,1.66,.063,0xc1b7a7]]){
   pave([[l,Z(l,a),h],[r,Z(r,a),h],[r,Z(r,b),k],[l,Z(l,b),k]],col,2)
  }
 }
 mouth(210,-6.21,6.21,-19.58,-13.91)
 for(const s of duo){
  const u=s<0?-5.656:5.654,t=s<0?-5.011:6.384,z=s<0?-4.047:-4.914
  const y=Z(u,1.66)
  edge([[u,line(u),0],[u,y],[t,z],...(s<0?[[-6.333,-3.194],[-6.112,.118,.72]]:[[7.731,-4.226],[7.875,-.343,.72]])],-s)
  panel(u-s*.212,y+.131,t-s*.212,z-.013,.17,0x938e84)
  panel(u-s*.482,y+.177,t-s*.482,z-.015,.07,0xe7dfd1)
 }
 // The two transverse bands terminate at the inner arris of the slanting
 // border. Cut each end to its own mitre so neither stone crosses the other.
 function joint(s,v){
  const u=s<0?-5.656:5.654,t=s<0?-5.011:6.384,z=s<0?-4.047:-4.914
  const y=Z(u,1.66)+.177,m=(t-u)/(z-.015-y)
  return pt(u-s*(.482+.07*Math.hypot(1,m))+m*(v-y),v,.068)
 }
 for(const [a,b,c] of [[-5.522,-5.346,0x8b8276],[-5.285,-4.947,0xb5ab9d]]){
  site.quad(joint(-1,a),joint(1,a),joint(1,b),joint(-1,b),c,91,2)
 }
 // A few parked cycles stay on the two margins of the track entrance.
 // Wheel contact is on the flat stones, inside the two inlaid bands.
 group(()=>{
  for(const [u,v,a,id,motor] of [
   [-3.423,-6.292,162,0,false],[-3.524,-7.086,176,2,true],
   [-3.588,-7.896,168,3,false],[-3.65,-8.698,171,4,false],
   [-3.674,-10.261,158,2,true],[-3.728,-11.179,167,9,true],
   [4.035,-12.968,19,15,true],[4.078,-13.877,6,3,false],
   [4.311,-14.706,13,6,true]
  ])parkJW(u,v,.063,-a*jwDegree,id,motor,-1,false)
 })
 // Cast covers visible in the broad stone court; concentric lips leave
 // the tile bed visible right up to the frame.
 for(const [u,v] of [[-2.08,-6.282],[2.507,-10.995]]){
  const p=(i,r,h)=>{const a=i*Math.PI/8;return pt(u+Math.sin(a)*r,v+Math.cos(a)*r,h)}
  for(let i=0;i<16;i++){
   site.quad(p(i,.358,.064),p(i+1,.358,.064),p(i+1,.318,.07),p(i,.318,.07),0x776e62,6,0,false)
   site.tri(p(i,.318,.07),p(i+1,.318,.07),pt(u,v,.07),0x68645e,6,0,false)
  }
  for(let k=-3;k<=3;k++){
   const l=Math.sqrt(.271**2-(k*.068)**2)
   const z=v+k*.068
   site.quad(pt(u-l,z-.01,.073),pt(u+l,z-.01,.073),pt(u+l,z+.01,.073),pt(u-l,z+.01,.073),0x999186,6,0,false)
  }
 }
}

// Both wings turn about the centre of the gym. Use each door's own
// tangent for the landing, nosings, side faces and the two end posts.
function jwGymStoops(site){
 for(const [pool,axis,reach,rise] of [[true,135,35.823,.063],[false,-45,30.662,.058]]){
  const angle=axis-1.524,d=reach*Math.SQRT2-(pool?20.817:29.454)
  const x=715.015-d*Math.sin(angle*jwDegree),z=897.617+d*Math.cos(angle*jwDegree)
  const {pt,group}=jwPavedYard(site,x,z,angle)
  // Sized to a whole number of stone slabs on each riser. Tile axes are
  // independent of both the surrounding plaza and the diagonal lobby.
  function step(w,a,b,y,base,col,n){
   const at=(u,v,h)=>pt(u,v,h,(u/w+.5)*7*1.18,(v-a)/(b-a)*n*.4)
   const p=(u,v,h)=>at(u*w*.5,v,h)
   const top=(s,t,h,k,c)=>site.quad(p(-1,s,h),p(1,s,h),p(1,t,k),p(-1,t,k),c,91,2)
   top(a,b-.112,y,y,col)
   top(b-.112,b-.094,y,y,0x847f75)
   top(b-.094,b-.064,y,y,col)
   top(b-.064,b-.046,y,y,0x847f75)
   top(b-.046,b-.014,y,y,col)
   top(b-.014,b,y,y-.012,0xdad3c0)
   site.quad(p(1,b,y-.012),p(-1,b,y-.012),p(-1,b,base),p(1,b,base),0x8c867d,88,0,false)
   for(const s of [-1,1]){
    const row=[p(s,a,0),p(s,b,0),p(s,b,y-.012),p(s,b-.014,y),p(s,a,y)]
    if(s>0)row.reverse()
    site.quad(row[0],row[1],row[2],row[3],0x9e978a,88,0,false)
    site.tri(row[0],row[3],row[4],0x9e978a,88,0,false)
   }
   if(a<0)site.quad(p(-1,a,y),p(1,a,y),p(1,a,0),p(-1,a,0),0x938574,88,0,false)
   if(a>0)for(const s of [-1,1]){
    const u=s*(w/2-.125)
    const end=[at(u,a,y),p(s,a,y),p(s,a,0),at(u,a,0)]
    if(s<0)end.reverse()
    site.quad(...end,0x938574,88,0,false)
   }
  }
  step(7.331,-.714,2.534,.163,pool?.129:.108,0xcac1af,7)
  if(pool){
   step(7.581,2.534,2.982,.129,.096,0xc1bbad,1)
   step(7.831,2.982,3.43,.096,rise,0xb8b3a6,1)
  }else step(7.581,2.534,2.986,.108,rise,0xbfb7a5,1)
  if(pool)group(()=>{
   for(const s of [-1,1]){
    const u=4.251*s
    B(u,3.047,.063,.364,.37,.202,0x847f76)
    B(u,3.047,.253,.267,.272,.523,0xbfb8ad)
    B(u,3.047,.687,.277,.286,.052,0x9a907e)
    B(u,3.047,.739,.245,.245,.037,0x726959)
    B(u,3.047,.776,.294,.298,.057,0xded5bd)
   }
  })
 }
}

function jwCampusAprons(site){
 const state=seed
 seed=2865
 jwMaterialCourt(site)
 jwPoolApron(site)
 jwGymStoops(site)
 const plant=jwZhihuaCourt(site)
 seed=state
 return ()=>{const saved=seed;seed=3026;plant();seed=saved}
}

// Life Sciences. The southern forecourt and the east portico share a
// brick bond but their fans, frontages and access roads have different axes.
function jwBiologyGround(site){
 const {PI,cos,sin,hypot,atan2,min,max,abs}=Math
 const saplings=[]
 const origin=[1002.965,411.261,-26.227]
 const brick=0xad6350,flank=0x986954,band=0xe2c79e,ash=0xc3b59f,riser=0x94826e,grass=0x95b968
 for(const south of [true,false]){
  const base=south?origin:[...jwWorld(...origin,45.718,-22.609),origin[2]-80.513]
  const plan=id=>jwSurvey.pads[id][1].map(p=>jwLocal(...p,...base))
  const pt=(x,z,h,u=x,v=z)=>[...jwWorld(...base,x,z),h,u,v]
  const fill=(ps,h,c,m=3)=>site.fill(ps.map(([x,z])=>[...jwWorld(...base,x,z),x,z]),h,c,91,m)
  const h=south?.068:.063,cz=south?17.678:12.422
  const pad=plan(south?314:319)
  // Offset each surveyed road by its half-width. Use the intersections of
  // those lines as mitres, including the change of bearing by the name stone.
  const [,width,trace]=jwSurvey.paths[south?9:2]
  const stations=(south?[5,6,7,8,9]:[2,1]).map(i=>jwLocal(...trace[i],...base))
  const joints=[],line=[]
  for(let i=1;i<stations.length;i++){
   const [x,z]=stations[i-1],[u,v]=stations[i],m=(v-z)/(u-x),b=z-m*x-width*.5*hypot(1,m)
   if(i>1)joints.push((line[i-2][1]-b)/(m-line[i-2][0]))
   line.push([m,b])
  }
  const road=x=>{
   let i=0
   while(x>joints[i])i++
   return line[i][0]*x+line[i][1]
  }
  const throat=south?null:plan(320)
  const left=south?pad[9][0]:throat[0][0],right=south?pad[5][0]:throat[1][0]
  const front=x=>south?road(x)-.277:12.519
  const middle=(left+right)/2,heading=atan2(road(right)-road(left),right-left)/jwDegree
  // Suppress the through-kerb on this side only. Each cut already has
  // 1.45 m of line extension and a 1.88 m round end in jwKerbs.
  current.kerbCuts.push([...jwWorld(...base,middle,road(middle)),base[2]+heading+90,right-left-6.06])
  const breaks=(a,b)=>south?joints.filter(x=>x>a&&x<b).reverse().map(x=>[x,front(x)]):[]
  const rim=south?[[left,front(left)],...pad.slice(10),...pad.slice(0,5),[right,front(right)]]:pad.slice().reverse()
  if(!south)for(const p of [rim[0],rim[rim.length-1]])p[1]=front()
  // Tile between successive arcs. The inlay replaces the bricks beneath
  // it. Its radial joints stay perpendicular to the band even at the tips.
  const count=south?4:3
  let inner=[]
  for(let i=1;i<=count;i++){
   const r=.136+(south?3.685:3.281)*i,n=i*13+8
   const arc=radius=>{
    const start=PI-atan2(front(-radius)-cz,radius),end=2*PI+atan2(front(radius)-cz,radius)
    return Array.from({length:n+1},(_,j)=>{
     const t=start+(end-start)*j/n,x=radius*cos(t)
     return [x,j===0||j===n?front(x):cz+radius*sin(t)]
    })
   }
   const a=arc(r-.127),b=arc(r+.127)
   const x0=inner.length?inner[0][0]:0,x1=inner.length?inner[inner.length-1][0]:0
   fill([...a,...breaks(x0,a[n][0]),...inner,...breaks(a[0][0],x1)],h,brick)
   let m=0
   for(let j=1;j<=n;j++){
    const d=m+hypot(a[j][0]-a[j-1][0],a[j][1]-a[j-1][1])
    const crown=(k,s)=>pt((a[k][0]+b[k][0])*.5,(a[k][1]+b[k][1])*.5,
                           k===0||k===n?h:h+.004,s,.2)
    const p=crown(j-1,m),q=crown(j,d)
    site.quad(pt(...a[j-1],h,m,.073),pt(...a[j],h,d,.073),q,p,band,91,2)
    site.quad(p,q,pt(...b[j],h,d,.327),pt(...b[j-1],h,m,.327),band,91,2)
    m=d
   }
   inner=b.reverse()
  }
  fill([...rim,...breaks(inner[0][0],rim[rim.length-1][0]),...inner,...breaks(rim[0][0],inner[inner.length-1][0])],h,flank)
  // A continuous skirt follows the perimeter of the brickwork. The
  // neighbouring lawn rises behind the stone and rolls off at the roots.
  function verge(ps,wide,offset=.184,fade=false){
   let m=0,prev
   const normal=j=>{
    const [x,z]=ps[j],[u,v]=ps[j+1],l=hypot(u-x,v-z)
    return [(v-z)/l,(x-u)/l,l]
   }
   for(let i=0;i<ps.length;i++){
    const [x,z,grade=h]=ps[i],[a,b,l]=normal(max(0,i-1)),[c,d]=normal(min(i,ps.length-2))
    if(i)m+=l
    const q=1+a*c+b*d,dx=(a+c)/q,dz=(b+d)/q
    const at=(r,y)=>pt(x+r*dx,z+r*dz,y,m/1.016,r)
    const scale=min(1,i,ps.length-1-i)
    const tip=grade+(fade&& !scale?0:.013)+(south?.041:.083)*scale
    const row=[at(0,grade),at(.009,tip-.012),at(.021,tip),at(offset,tip),at(offset+.009,tip-.013),
               at(offset+.014,grade*.66),at(offset+.149,(south?.076:.127)*scale-.003),
               at(offset+wide*.53,(.147+.029*sin(m*.76))*scale-.003),at(offset+wide,-.004)]
    if(prev)for(let j=1;j<row.length;j++){
     const turf=j>=6
     site.quad(prev[j-1],prev[j],row[j],row[j-1],turf?grass:j===3?ash:j===2?0xd7cebd:riser,
               turf?91:89,turf?6:j===3?3:j===2?2:1)
    }
    prev=row
   }
  }
  const walk=2.4
  if(south)verge(rim,.76)
  else{
   // The flagstone walk (320) runs all the way to the gutter. Return
   // the verge around both re-entrant corners without overlapping stones.
   // Open the two returns to the public walk. Both shoulders dip to
   // the walk level, with the same kerb section on either side.
   const gate=x=>x<0?[18.88,21.32]:[18.4,20.85]
   const side=x=>[[x,front(x)],[x,15.733],[x,gate(x)[0]-.68],[x,gate(x)[0],.058]]
   verge([...side(left).reverse(),...rim,...side(right)],1.29,.184,true)
   for(const x of [left,right]){
    const [a,b]=gate(x)
    const edge=[[x,b,.058],[x,b+.53],[x,road(x)-walk],[x,road(x)-.244,.036]]
    verge(x<0?edge.reverse():edge,1.29,.184,true)
    site.quad(pt(x,a,h),pt(x,b,h),pt(x,b,.046),pt(x,a,.046),riser,89,1,false)
   }
   fill([[left,front(left)],[right,front(right)],[right,road(right)-walk],[left,road(left)-walk]],h,0xd0bfa4,0)
   // The courtyard path shares its west edge with the footway and
   // keeps the surveyed round head by the trees at its east end.
   const [,w,path]=jwSurvey.paths[88],half=w/2,way=path.map(p=>jwLocal(...p,...base))
   const join=jwSurvey.paths[87][2]
   way[0]=jwLocal(...join[join.length-1],...base)
   const leftEdge=[],rightEdge=[]
   const norm=j=>{
    const [x,z]=way[j],[u,v]=way[j+1],len=hypot(x-u,z-v)
    return [(v-z)/len,(x-u)/len]
   }
   for(let i=0;i<way.length;i++){
    const [x,z]=way[i],[a,b]=norm(max(0,i-1)),[c,d]=norm(min(i,way.length-2))
    const scale=half/(1+a*c+b*d),dx=scale*(a+c),dz=scale*(b+d)
    rightEdge.push([x+dx,z+dz])
    leftEdge.unshift([x-dx,z-dz])
    if(i===way.length-1)for(let j=1;j<10;j++){
     const t=j*PI/10
     rightEdge.push([x+dx*cos(t)-dz*sin(t),z+dz*cos(t)+dx*sin(t)])
    }
   }
   const link=[...rightEdge,...leftEdge]
   site.fill(link.map(p=>jwWorld(...base,...p)),h,0xc5bdae,91,0)
   // Hold the shared four vertices of the driveway at its actual 58 mm.
   // The old approach fell to 6 mm here, leaving a step across the path.
   const joinery=[[1018.85,388.58],[1018.97,388.84],[1019.04,390.44],[1019.22,390.47]]
   const fit=([x,z])=>[...jwLocal(x,z,...base),.058]
   verge([fit(joinery[0]),...link,fit(joinery[3])],.435,.133,true)
   const centre=[1020.24,389.361,.061]
   const edge=[...joinery.map(([x,z])=>[Math.fround(x),Math.fround(z),.058]),
      [...jwWorld(...base,...link[link.length-1]),h],[...jwWorld(...base,...link[0]),h]]
   for(let j=0;j<edge.length;j++)site.tri(centre,edge[j],edge[(j+1)%edge.length],0xc5bdae,91,0)
   // Two short rows of trees flank the approach below the portico.
   for(let s of [-1,1])for(let j of [2,3]){
    const u=s*(10.91+.971*cos(j*4.26)),v=6.678+4.509*j
    const [x,z]=jwWorld(...base,u,v)
    if(j===3&&s<0)continue
    const radius=j===2?1.574:.791
    if(!jwGrass(x,z,radius)||site.cover(x,z,radius)!==0)continue
    const peak=pt(u,v,.192)
    let last
    for(let k=0;k<=10;k++){
     const t=k*PI/5,r=radius*(.937+.059*sin(3*t+j))
     const point=pt(u+r*cos(t),v+r*sin(t),-.008)
     if(last)site.tri(peak,last,point,grass,91,6)
     last=point
    }
    saplings.push([x,z,6.989+.891*cos(3*j),.256+.143*j+.13*s])
   }
  }
  const xs=[left,...joints.filter(x=>x>left&&x<right),right]
  const profile=[[south?.277:walk,h],[.244,south?.064:.036],[.224,south?.058:.034],[.022,.026],[0,.011],[-.168,.007]]
  for(let i=1;i<xs.length;i++){
   const x=xs[i-1],u=xs[i]
   const edge=(x,j)=>{
    const v=road(x)-profile[j][0]
    return pt(x,v,profile[j][1],x,j<2?v:.359-profile[j][0])
   }
   for(let j=1;j<profile.length;j++)site.quad(edge(x,j-1),edge(u,j-1),edge(u,j),edge(x,j),
     j===1?(south?brick:0xd0bfa4):j===3?0xd1bda2:j===5?0x918b81:riser,91,j===1?(south?3:0):2)
  }
  if(!south)continue
  // A shallow, planted crescent holds the existing stone and the maples.
  let prior,first
  const centre=pt(0,16.917,.244)
  for(let i=0;i<=37;i++){
   const a=i*PI/36,c=cos(a),d=sin(a)
   const bed=(r,y)=>pt(r*c,17.528+.066*r*c-(r+.065)*d+(r-3.555)*.806,y,a*3.44,r-3.23)
   const row=i===37?first:[bed(3.555,.015),bed(3.549,.278),bed(3.536,.291),bed(3.36,.291),bed(3.351,.22)]
   if(prior){
    for(let j=1;j<row.length;j++)site.quad(prior[j-1],prior[j],row[j],row[j-1],j===3?ash:riser,91,2)
    site.tri(prior[4],row[4],centre,grass,91,6)
   }else first=row.map(p=>[p[0],p[1],p[2],PI*3.44+7,p[4]])
   prior=row
  }
  // Match the 914 mm threshold to the 68 mm paving with one continuous
  // diagonal grade on each side, flanked by low stone cheeks.
  const run=hypot(3.916,6.01),c=6.01/run,d=3.916/run
  for(const s of [-1,1]){
   const xy=(t,q)=>[s*(6.625+3.916*t+q*c),1.604+6.01*t-q*d]
   const deck=(t,q)=>pt(...xy(t,q),.914-.846*t,t*run,q)
   const head=[[4.8415*s,.884],[6.913*s,.884],xy(0,1.078),xy(0,-1.078),[6.009*s,2.664],[4.8415*s,2.664]]
   fill(head,.914,0xddc9b0,0)
   for(let j=0;j<head.length-1;j++){
    if(j===2)continue
    const [x,z]=head[j],[u,v]=head[j+1],l=hypot(x-u,z-v),nx=s*(v-z)*.005/l,nz=s*(x-u)*.005/l
    site.quad(pt(x,z,.914),pt(u,v,.914),pt(u+nx,v+nz,h),pt(x+nx,z+nz,h),riser,91,2)
   }
   site.quad(deck(0,-1.078),deck(0,1.078),deck(1,1.078),deck(1,-1.078),0xdecbb6,91,0)
   for(const k of [-1,1]){
    const row=[[1.078,0],[1.081,.173],[1.094,.187],[1.228,.187],[1.24,.173],[1.244,.119],[1.25,null]]
    const stone=(t,j)=>{
     const [q,v]=row[j]
     return pt(...xy(t,k*q),v===null?.034:.914-.846*t+v,t*run,q-1.04)
    }
    for(let j=1;j<row.length;j++)site.quad(stone(0,j-1),stone(1,j-1),stone(1,j),stone(0,j),j===3?0xe7d2b5:j>=5?0xb39b84:ash,91,2)
    for(const t of [0,1]){
     const a=pt(...xy(t+.001*(2*t-1),1.078*k),.034)
     for(let j=1;j<row.length;j++)site.tri(a,stone(t,j-1),stone(t,j),riser,91,2,false)
    }
   }
  }
 }
 return function plantBiology(){
  const near=(current.groveTrees||[]).filter(([x,z])=>abs(x-1051)<22&&abs(z-366)<24)
  const save=seed
  try{
   seed=3320319
   for(let [x,z,h,c] of saplings){
    if(near.some(([a,b,,,r])=>hypot(a-x,b-z)<r+1.51))continue
    const y=site.level(x,z)
    at(x,z,0,()=>tree(0,0,h,c,{planted:true,crown:.831,trunk:.49}),y-.036)
    near.push(current.groveTrees[current.groveTrees.length-1])
    let last
    for(let i=0;i<=8;i++){
     const a=i*PI/4+c,r=.514+.075*sin(a*3),u=x+cos(a)*r,v=z+sin(a)*r
     const point=[u,v,site.level(u,v)-.009]
     if(last)site.tri(last,point,[x,z,y+.079],0x805d42,91,5,false)
     if(i===2||i===5||i===7)overheadBar(x,z,y+.11,u,v,point[2]+.015,.046,0x684c33)
     last=point
    }
   }
  }finally{seed=save}
 }
}

// South drive, Interdisciplinary Building 1. The through road curves as it
// passes the court, so the two kerb returns stop at different stations.
function jwFusionGround(site){
 const {sin,cos,PI,hypot,atan2,max,min}=Math
 const X=1156.137,Z=516.823,A=-7.073*jwDegree,c=cos(A),s=sin(A)
 const pt=(u,v,y,U=u,V=v)=>[X+c*u-s*v,Z+s*u+c*v,y,U,V]
 const line=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z)||1;return [x/l,z/l]}
 const grass=0x85ad51,bed=0x8e8878,asphalt=0x777779
 const h=.008,w=7.251,r=3.204,n=30.793,t=41.522
 const lane=jwSurvey.paths[64],path=lane[2].slice(5,14).map(([x,z])=>jwLocal(x,z,X,Z,-7.073))
 // Match the inside mitres of the north kerb of path 64.
 const edge=path.slice(1,-1).map((p,i)=>{
  const [a,b]=line(path[i],p),[u,v]=line(p,path[i+2]),f=lane[1]*.5/(1+a*u+b*v)
  return [p[0]+(b+v)*f,p[1]-(a+u)*f]
 })
 function road(x){
  let i=1
  while(i<edge.length-1&&x>edge[i][0])i++
  const [a,b]=edge[i-1],[u,v]=edge[i]
  return b+(v-b)*(x-a)/(u-a)
 }
 const gate=pt(0,road(0),0),[dx,dz]=line(pt(-8,road(-8),0),pt(8,road(8),0))
 current.kerbCuts.push([gate[0],gate[1],atan2(dx,-dz)/jwDegree,14.52])

 // Ashlar blocks with a channel, upright face, chamfer, cap and soil face.
 // The UV distance follows the actual arc length around each round end.
 function stone(row,side,loop){
  let last,len=0
  const m=row.length
  for(let i=0;i<m+Number(loop);i++){
   const p=row[i%m],prev=row[loop?(i+m-1)%m:max(0,i-1)],next=row[loop?(i+1)%m:min(m-1,i+1)]
   const [u,v]=line(prev,p),[a,b]=line(p,next)
   const f=side/(1+u*a+v*b)
   const x=-(v+b)*f,z=(u+a)*f
   if(i)len+=hypot(p[0]-prev[0],p[1]-prev[1])
   const section=[[-.25,.009],[0,.014],[0,.127],[.019,.146],[.206,.146],[.206,.108]]
   if(!loop)section.push([.651,.153],[1.136,.108],[1.704,-.004])
   const q=section.map(([d,y],j)=>{
    if(!loop&&j>=5){
     const taper=min(1,max(0,(p[1]-26)*.87))
     y=(y+.004)*taper-.004
    }
    // The main road has a slightly narrower cap. Match its outer profile,
    // covering the dropped ends of the continuous survey kerb.
    if(!loop&&Math.abs(p[0])>=10){
     d=[-.275,0,0,.016,.18,.18,.64,1.06,1.72][j]
     y=[.012,.014,.125,.141,.141,.116,.104,.092,-.002][j]
    }
    const U=p[0]+x*d,V=p[1]+z*d
    return j>=6?pt(U,V,y):pt(U,V,y,len/1.016,d)
   })
   if(last)for(let j=0;j<q.length-1;j++){
    const a=last[j],b=q[j],d=q[j+1],e=last[j+1]
    const col=[0x97958b,0xa29e93,0xe1ddd0,0xd5d1c6,bed][j]
    if(j>=5){
     const tile=p=>[p[0],p[1],p[2]]
     site.quad(tile(a),tile(b),tile(d),tile(e),0xa6c86b,91,6)
    }else if(side>0)site.quad(e,d,b,a,col,89,j,j!==1&&j!==4)
    else site.quad(a,b,d,e,col,89,j,j!==1&&j!==4)
   }
   last=q
  }
 }
 const drives=[]
 for(const side of [-1,1]){
  const P=side*w,Q=side*10.042
  const front=road(P),tail=road(Q)+.005
  const row=[[side*8.33,20.91],[side*8.33,25.95],[P,27.51],[P,34],[P,front-3.52]]
  for(let j=1;j<=8;j++){
   const k=j/8
   row.push([P+(Q-P)*k*k,front-3.52*(1-k)**2+(tail-front)*k*k])
  }
  drives.push(row.slice())
  for(const x of [side*10.262,...edge.map(v=>v[0]).filter(x=>x*side>10.262&&x*side<12.094),side*12.094])row.push([x,road(x)+.005])
  stone(row,-side,false)
 }
 const apron=[...drives[0],...edge.filter(([x])=>x>-10.042&&x<10.042).map(([x,z])=>[x,z+.005]),...drives[1].reverse()]
 site.fill(apron.map(([u,v])=>pt(u,v,0).slice(0,2)),h,asphalt,91,1)

 // Bevel the exposed threshold down to the apron. The ends tuck behind
 // the posts, leaving the full 4.75 m opening clear of a vertical step.
 for(const [z,Z,y,Y,color] of [[21.194,21.352,.117,.117,0xc9bba1],[21.352,22.207,.117,h,0xb9ac95]]){
  site.quad(pt(-2.736,z,y),pt(2.736,z,y),pt(2.736,Z,Y),pt(-2.736,Z,Y),color,91,2)
  for(const side of [-1,1]){
   const x=2.736*side
   site.quad(pt(x,z,y),pt(x,Z,Y),pt(x+side*.38,Z,h),pt(x+side*.38,z,h),0x9d958a,91,2)
  }
 }

 // The raised central island is a 6.41 m by 17.14 m capsule (pad 274).
 // Half-round ends share their vertices with the two straight runs.
 const ring=[]
 for(let sign of [-1,1]){
  const center=sign<0?n:t
  for(let j=0;j<=20;j++){
   const a=PI*j/20
   ring.push([sign*r*cos(a),center+sign*r*sin(a)])
  }
 }
 stone(ring,1,true)
 const turf=(u,v)=>{
  const d=hypot(u,v-min(t,max(n,v)))
  const y=.116+(.096+.025*sin(v*1.74+u*.84)+.021*cos(v*1.17-u))*(1-(d/(r-.204))**2)
  return pt(u,v,y)
 }
 for(let sign of [-1,1]){
  const center=sign<0?n:t
  for(let j=0;j<20;j++){
   const p=(i,q)=>turf(sign*q*cos(i*PI/20),center+sign*q*sin(i*PI/20))
   site.tri(turf(0,center),p(j,1.5),p(j+1,1.5),grass,91,6)
   site.quad(p(j,1.5),p(j,r-.204),p(j+1,r-.204),p(j+1,1.5),grass,91,6)
  }
 }
 for(let a of [-1,1])for(let j=0;j<8;j++){
  const v=n+(t-n)*j/8,V=n+(t-n)*(j+1)/8
  for(const [u,U] of [[0,1.5],[1.5,r-.204]])site.quad(turf(u*a,v),turf(U*a,v),turf(U*a,V),turf(u*a,V),grass,91,6)
 }

 // A straight arrow on the inbound lane and a split arrow on the exit.
 // Each yellow/black module has a short ramp, flat crown and a ramp down.
 function paint(ps){site.fill(ps.map(([u,v])=>pt(u,v,0).slice(0,2)),.015,0xeeeada,6,0,false)}
 const x0=(r+w)*.5
 paint([[-.077,1.014],[.077,1.014],[.077,-.254],[.242,-.19],[0,-1.033],[-.242,-.19],[-.077,-.254]].map(([x,z])=>[x0+x,43.78+z]))
 for(const side of [-1,1]){
  paint([[0,-1.006],[.076,-1.006],[.076,-.216],[.431,.229],[.572,.149],[.474,1.006],[.173,.251],[.297,.292],[0,-.052]].map(([x,z])=>[-x0+side*x,43.46+z]))
  const x=side*x0
  const ramp=[[-.176,h],[-.071,.051],[.071,.051],[.176,h]]
  for(let i=0;i<9;i++){
   const a=x+(i-4.5)*.412,b=a+.412,color=i%2?0xf9c743:0x393d42
   for(let j=1;j<ramp.length;j++){
    const [u,y]=ramp[j-1],[v,Y]=ramp[j]
    site.quad(pt(a,41.444+u,y),pt(b,41.444+u,y),pt(b,41.444+v,Y),pt(a,41.444+v,Y),color,6,0)
   }
   if(i===0||i===8){
    const end=ramp.map(([v,y])=>pt(i?b:a,41.444+v,y))
    if(!i)end.reverse()
    site.quad(...end,0x303037,6,0,false)
   }
   const m=(a+b)*.5
   site.quad(pt(m-.019,41.426,.054),pt(m+.019,41.426,.054),pt(m+.019,41.462,.054),pt(m-.019,41.462,.054),0x353539,6,0,false)
  }
 }
 // Utility covers sit on the local grade, including the inset turf panels.
 function cover(x,z,d,square=false){
  const m=square?4:12
  const disk=(a,y,col)=>{
   const row=Array.from({length:m},(_,i)=>{
    const t=2*PI*i/m+(square?PI*.25:0)
    return pt(x+cos(t)*a,z+sin(t)*a,0).slice(0,2)
   })
   site.fill(row,y,col,91,1)
   if(a===d&&y>.03)for(let j=0;j<m;j++){
    const p=row[j],q=row[(j+1)%m]
    site.quad([...p,y],[...q,y],[...q,y-.076],[...p,y-.076],0x58554c,91,1,false)
   }
  }
  const sample=(u,v)=>site.level(...pt(u,v,0))
  const y=max(sample(x,z),sample(x+d,z),sample(x-d,z),sample(x,z+d),sample(x,z-d))+.004
  disk(d,y,0x68635b)
  disk(d-.032,y+.004,square?0xaaa08b:0x90897c)
  for(const s of [-1,1]){
   const u=x+d*s*.54
   site.quad(pt(u-.015,z-.044,y+.007),pt(u+.015,z-.044,y+.007),pt(u+.015,z+.044,y+.007),pt(u-.015,z+.044,y+.007),0x59534b,6,0,false)
  }
 }
 for(const [x,z,d,q] of [[-.78,29.44,.283],[.058,30.18,.285],[-.54,40.24,.344,true],[.26,43.08,.261],[-.388,43.782,.255],[6.477,26.52,.411,true],[-1.355,45.374,.313]])cover(x,z,d,q)

 // Low annular lanterns stand in pairs just behind the outer kerbs.
 at(X,Z,-A,()=>{
  for(const side of [-1,1])for(const z of [30.241,42.317]){
   const x=side*(w+.728),y=3.594,post=0x778182
   B(x,z,.01,.338,.338,.227,0xaca99e,6)
   B(x,z,.231,.168,.174,.319,0x556062)
   B(x,z,.523,.093,.096,y-.521,post)
   for(let i=0;i<3;i++){
    const a=2*PI*i/3
    overheadBar(x,z,y-.20,x+.258*sin(a),z+.258*cos(a),y,.033,post)
   }
   for(let i=0;i<8;i++){
    const a=PI*(i+.5)/4,u=x+.253*sin(a),v=z+.253*cos(a)
    B(u,v,y,.239,.088,.058,0xffefc3,4,.88,a)
    B(u,v,y+.057,.255,.105,.055,post,6,0,a)
   }
   const [u,v]=pt(x,z,y)
   lamps.push([u,y,v,4.623])
  }
 })
}

// North portal of the John Ling Building. The flat limestone head and its
// splayed reveals sit in the wall, not on posts out in the forecourt.
function jwEnvironmentPortal(){
 const wall=0xe6ddcb,cut=0xc5b9a8,metal=0x343942,bright=0xbec1be
 const H=.501
 B(0,.94,0,11.334,.385,4.13,wall,12)
 for(const s of duo){
  B(s*2.929,1.20,0,1.029,.29,3.83,wall,12)
  B(s*5.104,1.20,0,1.118,.29,3.83,wall,12)
  B(s*2.374,1.254,H,.302,.141,3.04,cut,6,0,-s*.58)
  B(s*3.995,1.236,.729,1.097,.208,2.751,metal)
  B(s*3.995,1.349,.804,.993,.052,2.604,0x486071,14,.49)
  B(s*3.995,1.392,1.541,1.015,.023,.046,0x5189a5)
  for(let i=0;i<4;i++){
   const y=1.135+.383*i
   B(2.929*s,1.369,y,.571,.043,.339,s>0&&i===1?0xcbb17d:0xbcc2c3,6)
   if(s<0&&i===3){
    for(let j of duo)B(2.929*s+.143*j,1.398,y+.098,.075,.025,.109,0x465982,6)
   }else for(let j=-1;j<=1;j++)B(2.929*s,1.396,y+.164+j*.049,.323-.061*j,.013,.017,0x6e7376)
  }
  B(2.215*s,1.582,H,.085,.085,.943,bright)
  B(2.215*s,1.582,H,.195,.195,.059,0x84878a,6)
 }
 // Four glass leaves, paired pull handles, blue bands and a continuous transom.
 B(0,1.173,H,4.616,.068,2.918,metal)
 for(let i=-1.5;i<2;i++){
  const x=1.118*i
  B(x,1.229,H+.076,1.063,.058,2.253,0x3c5360,14,.317)
  B(x,1.228,H+2.407,1.065,.057,.452,0x354957,14,.164)
  B(x,1.274,H+.047,1.104,.054,.112,0x8b8d8c,6)
  B(x,1.292,H+1.127,1.08,.027,.085,0x378ac2)
  if(Math.abs(i)<1){
   B(i*.328,1.39,H+.786,.039,.045,.893,bright,6)
   for(let s of duo)B(i*.328,1.333,H+1.224+s*.39,.038,.158,.036,bright)
  }
 }
 for(let j=-2;j<=2;j++)B(1.118*j,1.271,H,.051,.081,2.914,metal)
 for(let j=0;j<6;j++)B(0,1.212+j*.051,3.396+j*.066,4.666+j*.267,.114,.069,cut,6)
 B(0,1.199,3.791,11.36,.538,.824,wall,12)
 B(0,1.315,3.782,11.41,.341,.056,0xaa9f8c,6)
 B(0,1.395,4.562,11.49,.239,.138,0xf2ecde,6)
 lettering(0,1.49,4.207,'林太珏环境楼',3.807,.535,0x983328)
}

function jwEnvironmentCourt(site){
 const {sin,cos,hypot,max,min,abs}=Math
 const base=[...jwWorld(1273,502,13,0,-7),193]
 const {pt,mouth,group}=jwPavedYard(site,...base)
 const h=.063,pale=0xcac2b5,dark=0x595756,slate=0x9f978b,trim=0xd1c9b9
 const vertex=([x,z,y=h,u=x,v=z])=>pt(x,z,y,u,v)
 const quad=(a,b,c,d,col,v=0,k=91,solid=true)=>site.quad(vertex(a),vertex(b),vertex(c),vertex(d),col,k,v,solid)
 function tile(ps,col=pale,v=0){
  const vs=ps.map(vertex)
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(ps.map(p=>new T.Vector2(...p)),[]))
   site.tri(vs[a],vs[b],vs[c],col,91,v)
 }
 // The street turns by eleven degrees alongside the beds. Offset its actual
 // polyline, preserving all mitres so the last bed can't creep into traffic.
 const [,width,trace]=jwSurvey.paths[8],knots=[],lines=[]
 for(let i=17;i>10;i--){
  const [x,z]=jwLocal(...trace[i],...base),[u,v]=jwLocal(...trace[i-1],...base)
  const m=(v-z)/(u-x),b=z-m*x-width*.5*hypot(1,m),prev=lines.at(-1)
  if(prev)knots.push((prev[1]-b)/(m-prev[0]))
  lines.push([m,b])
 }
 const rim=x=>{
  let i=0
  while(x>knots[i])i++
  return lines[i][0]*x+lines[i][1]
 }
 // Meet each adjoining lane square to the tangent at the final survey point.
 function cap(id,i,j){
  const [,w,p]=jwSurvey.paths[id]
  const [x,z]=jwLocal(...p[i],...base),[a,b]=jwLocal(...p[j],...base)
  const t=.5*w/hypot(x-a,z-b)
  return duo.map(s=>[x+s*t*(z-b),z-s*t*(x-a),.058])
 }
 const [f0,f1]=cap(32,16,15),[g0,g1]=cap(42,1,0),[w0,w1]=cap(33,4,5),[t0,t1]=cap(226,16,15)
 const start=g0[0],end=9.628
 mouth(8,start-.265,20.39,12.1,19.47)
 // Pads 147–153. Each strip is a separate course laid in the surface,
 // including the cross strip at the van, so nothing fights at distance.
 const strips=[-9.374,-8.736,-.919,-.205,.205,.919,8.736,9.374]
 const stops=[-36.68,...strips,end,20.621,...knots.filter(x=>x> -36.68&&x<end),-12.66,-36.25,-35.07,-29.523,-28.239,-24.375,-23.136,-10.39,-9.455,-8.06,7.85,9.01].sort((a,b)=>a-b)
 const row=(a,d,y)=>[a,rim(a)-d,y]
 const profile=a=>{
  const p=traffic(a)
  return [[.769,h],[.196,.028+.092*p],[.022,.024+.096*p],[.004,.017+.087*p],[0,.011],[-.303,.008]].map(([d,y])=>row(a,d,y))
 }
 const stone=x=>strips.filter(u=>x>u).length%2?dark:pale
 const raised=(x,a,b)=>max(0,min(1,(x-a)/1.18,(b-x)/1.18))
 const traffic=x=>max(raised(x,-36.25,-28.239),raised(x,-24.375,-8.06),raised(x,7.85,22))
 for(let i=1;i<stops.length;i++){
  const x=stops[i-1],u=stops[i],mid=(x+u)*.5
  const c=stone(mid),bike=mid< -12.66,slab=bike?0xb3ac9f:c
  function course(a,b,col){
   quad([x,a],[u,a],[u,b],[x,b],col)
  }
  if(mid<end){
   course(.29,4.171,abs(mid)<1?pale:c)
   course(4.171,4.237,slate)
   course(4.237,7.794,c)
   course(7.794,8.446,mid< -8.736?dark:c)
   course(8.446,11.97,c)

   quad([x,11.97],[u,11.97],row(u,.769,h),row(x,.769,h),slab)
  }
  // Dropped granite threshold and a shallow channel. The raised edge returns
  // only behind the planting plinths, clear of both pedestrian approaches.
  const a=profile(x),b=profile(u)
  for(let k=0;k<5;k++)quad(a[k],b[k],b[k+1],a[k+1],[slab,trim,0xe3decd,slate,0x938c80][k],2)
 }
 // The narrow return by Gate 2 keeps the existing hedge, path and lantern.
 const left=-36.68
 tile([[left,.29],[left,7.794],[-39.01,7.794],f1,[-39.065,.29]])
 tile([f1,[-39.01,7.794],[left,7.794],[left,8.446],[-39.054,8.446],f0])
 tile([[-39.054,8.446],[left,8.446],[left,11.97],[-37.042,11.97],[-37.408,10.535],f0])
 tile([[-37.042,11.97],[left,11.97],[left,rim(left)-.769],g0,g1],0xb3ac9f)
 tile([[left,rim(left)-.769],[left,rim(left)+.303,.008],[start,rim(start)+.303,.008],g0],slate,2)
 // The west aisle shares its street edge with the existing bike bay (pad 127).
 const lawnEnd=[26.32,6.377,.058],corner=[12.88,6.14]
 tile([[end,.29],[38.951,.29],w0,w1,[41.79049,4.68877,.058],[40.05083,4.71067,.058],[37.308,4.923,.058],[31.423,5.615,.058],lawnEnd,[26.32,5.984],corner,[12.88,10.07],[end,10.422]])
 tile([[12.88,8.367],t0,t1,[12.88,10.07]])
 bank([corner,[26.32,5.984],lawnEnd,t0,[12.88,8.367]],.163,.192,0x8ca854)
 bank([[end,10.422],[12.88,10.07],t1,[20.321,9.992],[20.621,rim(20.621)-.769],[end,rim(end)-.769]],.163,.223,0x91ad5c)
 // Three risers, a broad landing and one continuous side ramp. The sloping
 // handrails and collision surface are calculated from the same endpoints.
 const deck=h+.438,R=5.1375,toe=R+5.936,near=1.351,far=3.112
 quad([-R,.79,deck],[R,.79,deck],[R,far,deck],[-R,far,deck],0xb4aa99)
 quad([R,near,deck],[toe,near,h],[toe,far,h],[R,far,deck],0xaaa294,2)
 for(const z of [near,far]){
  const p=[[R,z,deck],[toe,z,h],[toe,z,0],[R,z,0]]
  if(z===far)p.reverse()
  quad(...p.map(([x,z,y])=>[x,z,y,x,y]),0x867c71,2,91,false)
 }
 for(let i=0;i<3;i++){
  const z=far+.376*i,y=deck-.146*i
  quad([-R,z,y-.146,-R,y-.146],[R,z,y-.146,R,y-.146],[R,z,y,R,y],[-R,z,y,-R,y],0x796f67,2,91,false)
  if(i<2)quad([-R,z,y-.146],[R,z,y-.146],[R,z+.376,y-.146],[-R,z+.376,y-.146],0xa19585,2)
  for(let s of duo){
   const p=[[s*R,i?z-.376:.766,y],[s*R,z,y],[s*R,z,h],[s*R,i?z-.376:.766,h]]
   if(s===-1)p.reverse()
   quad(...p.map(([x,z,y])=>[x,z,y,z,y]),0x84796b,2,91,false)
  }
 }

 // Retaining walls have a foot, a bevelled coping and a separate soil line.
 // Work inward from one closed boundary so every grass edge meets its stone.
 function bank(ps,top,crown,colour){
  const n=ps.length,tall=top>.28
  const normal=i=>{
   const [x,z]=ps[i],[u,v]=ps[(i+1)%n],m=hypot(u-x,v-z)
   return [(z-v)/m,(u-x)/m]
  }
  const middle=ps.reduce(([x,z],[a,b])=>[x+a/n,z+b/n],[0,0])
  const inset=ps.map(([x,z],i)=>{
   const [a,b]=normal((n+i-1)%n),[u,v]=normal(i),m=max(.42,1+a*u+b*v)
   return [(a+u)/m,(b+v)/m]
  })
  const section=[[0,.024],[.004,top-.036],[.013,top-.024],[.015,top],[.133,top],[.136,top-.042]]
  const colors=[tall?0xb1a899:0x9a9181,0x918779,0xccc5b6,0xdad4ca,0x8b826d]
  const row=(i,d)=>section.map(([w,y])=>[ps[i][0]+inset[i][0]*w,ps[i][1]+inset[i][1]*w,y,d/1.016,w+.011])
  let length=0
  for(let i=0;i<n;i++){
   const j=(i+1)%n,a=row(i,length)
   length+=hypot(ps[i][0]-ps[j][0],ps[i][1]-ps[j][1])
   const b=row(j,length)
   for(let k=0;k<5;k++)quad(a[k],b[k],b[k+1],a[k+1],colors[k],k+1,89)
   const l=a[5].slice(0,3),r=b[5].slice(0,3)
   site.tri(vertex(l),vertex(r),pt(...middle,crown),colour,91,6)
  }
 }
 const saved=seed
 seed=322874
 group(()=>{
  // Keep the automatic grove outside all paving, including the two side aisles.
  reserve(...dot(-13.1,8.478),51.49,16.67,A)
  reserve(...dot(25.51,3.285),25.53,6.393,A)
  for(let j=0;j<3;j++){
   const z=far+.376*j,y=deck-.146*j
   B(0,z-.017,y-.039,2*R+.02,.079,.044,0xbfb6a5,6)
   B(0,z-.087,y+.001,2*R-.018,.019,.005,0x6b665e)
  }
  for(const z of [near+.133,far-.068]){
   for(let i=0;i<=5;i++){
    const x=R+(toe-R)*i/5,y=deck+(h-deck)*i/5
    B(x,z,y,.043,.043,.937,0xb3b4ae,6)
    B(x,z,y,.132,.132,.044,0x828582)
   }
   for(let y of [.226,.455,.692,.929])
    overheadBar(R,z,deck+y,toe,z,h+y,y>.8?.052:.026,0xc7c8c4)
  }
  // Red department marker standing on the left, just clear of the car.
  at(-4.934,4.126,0,()=>{
   B(0,0,h,2.641,.427,.374,0xa81c26,6)
   B(0,.032,h+.373,2.333,.253,.053,0x861e24)
   lettering(0,.236,.248,'环境科学与工程系',2.316,.242,0xfff9e7)
   B(-.172,0,h+.388,1.598,.305,.686,0x8e2326,6)
   lettering(-.402,.18,.947,'复旦',.928,.469,0xfff9e7)
   lettering(.128,.182,.631,'环境',.921,.444,0xfff9e7)
   B(.421,-.005,.763,.112,.345,.276,0xcc1526)
   B(.421,-.005,1.039,.035,.345,.078,0xcc1526)
   for(let s of duo)B(.421+s*.133,-.005,1.039,.231,.345,.133,0xc91a2d)
  })
  // Contrasting strips run to the lip of the steps. Four shallow chevrons.
  for(let side of duo)for(let j=0;j<2;j++)for(let s of duo){
   const x=side*(j?9.054:.562),z=j?(side<0?13.433:13.221):8.652
   B(x,z+.177*s,h+.003,.51,.091,.009,0xeab93e,6,0,s*side*.766)
  }
  // Gate-side planted plinths. The young tree nearest the opening is
  // staked, while the two mature crowns shade the parked cycles.
  for(let i=0;i<3;i++){
   const x=[-12.738,-19.834,-31.861][i],r=3.355,lo=x-r,hi=x+r
   const slope=(rim(hi)-rim(lo))/(2*r),z=.5*(rim(hi)+rim(lo))-1.541
   const p=(x0,t)=>[x+x0,z+x0*slope+t]
   bank([p(-r,-1.263),p(r,-1.263),p(r,1.263),p(-r,1.263)],.427,.448,0x72943c)
   at(x,z,-Math.atan(slope),()=>{
    tree(0,0,[4.237,9.082,8.617][i],[.429,.58,.32][i],{planted:true,crown:i?.93:.742,trunk:i?.523:.358})
    if(!i)for(let j=0;j<3;j++)at(0,0,j*2.0944,()=>{
     overheadBar(.771,0,-.085,.067,0,1.388,.064,0x68503e)
     overheadBar(.52,0,.417,-.26,.451,.417,.045,0x4c392a)
    })
    for(const s of duo)for(let j=0;j<12;j++){
     const u=-2.933+j*.533,v=s*(.72+.1*sin(j*11))
     B(u,v,-.073,.457,.381,.108+.037*cos(j),j%3?0x699238:0x567b31,2,0,.135*sin(j+1))
    }
   },.436)
  }
  for(let j=0;j<14;j++){
   const x=(j<4?-34.503:-26.66)+j*.688,z=rim(x)-4.079+.068*cos(17*j)
   parkJW(x,z,h,-(1.58+.085*sin(71*j)),j%6,j%4===1,-1,false)
  }
  // Brushed steel camera pole at the first bed.
  const pole=-9.013,v=rim(pole)-.565
  B(pole,v,.065,.208,.2,.621,0x898479,6)
  B(pole,v,.653,.088,.086,2.632,0xc1bfb5,6)
  B(pole,v,3.25,1.147,.109,.072,0x9d9990,6)
  for(let s of duo){
   B(pole+s*.352,v,3.034,.068,.086,.254,0x383838)
   B(pole+s*.42,v,2.981,.159,.341,.122,0x55534f,6,0,s*.772)
   B(pole+s*.42,v,3.091,.184,.415,.051,0xd4d0c4,6,0,s*.772)
  }
  // White MPV noses in toward the red marker, not along the street.
  at(-5.84,7.649,Math.PI+.057,()=>{
   const first=boxes.length,c=0xe8e9e6,tyre=0x222630,glass=0x263039,silver=0xa7adb1
   B(0,0,.211,1.634,4.363,.303,tyre)
   B(0,-.023,.575,1.828,4.697,.323,c,6)
   B(0,-.071,.874,1.803,4.46,.171,c)
   B(0,-.336,1.034,1.741,3.971,.551,glass)
   // Raked front and rear glass, framed by stepped white pillars.
   for(let j=0;j<6;j++){
    const z=1.615-j*.136
    B(0,z,1.035+.095*j,1.757-j*.017,.207,.101,0x3a4850)
    for(const s of duo)B((.862-.009*j)*s,z,1.04+.095*j,.055,.22,.115,c,6)
    B(0,-2.346+.03*j,1.029+.093*j,1.694-.049*j,.108,.103,glass)
   }
   B(0,-.558,1.57,1.663,3.483,.123,c,6)
   B(0,-.575,1.681,1.489,3.199,.077,c,6)
   B(0,-2.242,1.617,1.606,.361,.073,c,6)
   B(0,-2.374,1.574,.673,.059,.056,0x931a2c)
   B(0,1.973,.939,1.719,.581,.109,c,6)
   B(0,2.283,.663,.767,.184,.214,tyre)
   B(0,-2.367,.398,1.626,.134,.213,c,6)
   B(0,-2.391,.694,.562,.039,.186,silver)
   B(0,-2.42,.717,.461,.02,.138,0x2964a1,6)
   B(0,-2.34,.906,.116,.064,.112,silver)
   B(0,-2.404,1.097,.676,.035,.032,tyre)
   for(let s of duo){
    B(.828*s,-.292,.294,.213,2.13,.362,c,6)
    B(.798*s,2.068,.329,.215,.471,.334,c,6)
    B(.798*s,-2.083,.346,.22,.522,.319,c,6)
    B(.907*s,0,.392,.036,2.124,.044,silver)
    B(.878*s,-.473,1.105,.063,2.974,.422,0x30383d)
    for(let z of [-1.005,.192])B(.91*s,z,1.041,.029,.078,.576,0x1c252b)
    B(.903*s,-.229,.477,.019,.021,.562,0xb6bbbe)
    B(.872*s,-1.909,1.037,.084,.386,.596,c,6)
    B(.833*s,-2.173,.994,.116,.29,.593,c,6)
    B(.926*s,1.249,1.053,.217,.183,.143,c,6)
    for(let z of [-.449,.008])B(.924*s,z,.877,.031,.222,.042,0xb1b8bb)
    B(.606*s,-2.372,.795,.502,.054,.169,0x981632)
    B(.633*s,-2.403,.847,.334,.02,.063,0xe2d6c6,6)
    B(.902*s,-2.152,.792,.043,.398,.198,0xac2133)
    B(.652*s,-2.458,.475,.205,.02,.041,0xb92d37)
    B(.663*s,2.257,.801,.428,.185,.153,0xffe6ad,6)
    for(let z of [-1.467,1.467])at(.868*s,z,Math.PI*.5,()=>{
     jwWheel(0,.344,.197,0,true,false)
     B(0,0,.222,.27,.22,.251,silver,6)
     for(let j=0;j<4;j++)B(0,0,.328,.428,.223,.032,0xd7d8d2,-1,j*.7854)
    })
   }
   const [x,z]=dot(0,0)
   current.rideBounds.set(first,{end:boxes.length,o:{x,z,w:.957,d:2.442,c:cos(A),s:sin(A),top:h+1.758,base:h+.108,kind:0,n:0}})
  },h)
  // Clipped hedges, soil and lamps at both stone wings.
  for(let s of duo){
   const a=12.832*s,b=36.172*s
   bank([[min(a,b),1.33],[max(a,b),1.33],[max(a,b),2.926],[min(a,b),2.926]],.174,.196,0x768644)
   for(let i=0;i<34;i++){
    const x=(12.832+.685*(i+.5))*s,y=.657+.042*sin(i*5.2)
    B(x,2.091,.182,.698,1.145,y,i%3?0x476d35:0x52773c,2)
    B(x,2.113,.158+y,.676,1.063,.146+.047*cos(i*1.953),i%5?0x668941:0x72934c,2)
    B(x+.121*sin(i),2.692,.487,.449,.152,.178+.103*sin(7*i),i%4?0x5b7f33:0x63893d,2,0,.225*sin(i))
   }
   for(let i=0;i<4;i++){
    const x=s*(13.24+i*7.27),z=3.567
    B(x,z,h,.132,.132,.311,0x495053,6)
    B(x,z,.343,.075,.075,2.187,0x565957,6)
    for(let j=0;j<4;j++)B(x,z,2.491+.089*j,.156+.06*j,.156+.06*j,.09,0xffefd1,4,.649)
    B(x,z,2.846,.403,.403,.069,0x676b63,6)
    const [u,v]=dot(x,z)
    lamps.push([u,2.736,v,3.71])
   }
  }
 })
 seed=saved
}

// Chemistry, south forecourt. The dark stone wheel crosses path 6. Its
// centre and radius come from survey pad 174; the 16 rays run between the
// four warm stone rings, continuing the centre line of the glass doors.
function jwChemistryApron(site){
 const {sin,cos,asin,acos,hypot,min,max,abs,PI}=Math
 const X=1283,Z=385.45,A=12.15*jwDegree,c=cos(A),s=sin(A)
 const pt=(u,v,y=0,U=u,V=v)=>[X+c*u-s*v,Z+s*u+c*v,y,U,V]
 const xy=(x,z)=>pt(x,z).slice(0,2)
 const paver=0x696761,rose=0xd2b596,verge=0xa7c869,coping=0xcac4b5
 const R=9.573,cz=16.173,top=.052
 // Follow the original 58 mm sidewalk around both curves. The short
 // apron shares its world-space UVs with the long east pavement.
 const returnEdge=[[1338.73,352.83],[1338.91,352.97],[1340.09,353.23],[1342.04,356.26],
  [1341.29,359.82],[1341.1,359.95],[1340.95,360.23],[1334.58,389.8],[1334.61,390.13],
  [1334.72,390.32],[1333.96,393.84],[1330.91,395.82],[1330.63,395.77],[1330.41,395.85],
  [1330.27,396.08]].map(q=>q.map(Math.fround))
 const arc=(z,start)=>Array.from({length:9},(_,i)=>{
  const a=start+i*PI/16
  return xy(47.529+3.516*sin(a),z+3.516*cos(a))
 })
 site.fill(returnEdge.concat([xy(48.443,.443),xy(48.443,.011),xy(47.51,.011)],
  arc(-3.654,0),[xy(51.122,-3.77),xy(51.122,-39.69)],arc(-39.8,PI*.5),
  [xy(47.5,-43.618)]),.058,0xc5bdae,91,0)
 site.quad(pt(47.5,.011,.138),pt(48.443,.011,.138),pt(48.443,.011,.046),
  pt(47.5,.011,.046),0xa79d87,89,1,false)
 site.quad(pt(48.443,.011,.138),pt(48.443,3.823,.138),pt(48.443,3.823,.046),
  pt(48.443,.011,.046),0xa79d87,89,1,false)
 const unit=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z)||1;return [x/l,z/l]}
 function tile(a,b,d,e,col,k=0,solid=true){site.quad(a,b,d,e,col,91,k,solid)}
 function sheet(u,v,x,z,y,col,k=0,Y=y){
  tile(pt(u,v,y),pt(x,v,y),pt(x,z,Y),pt(u,z,Y),col,k)
 }
 function discPoint(t,r){
  return pt(sin(t)*r,cz-cos(t)*r,top-.021*(r/R)**2)
 }
 const cuts=[1.861,2.157,3.19,3.514,7.182,7.544,9.001,9.321,R]
 const sector=PI/8
 for(let j=0;j<16;j++){
  const row=r=>{
   const t=j*sector,d=asin(.129/r)
   return [-d,d,sector/3,sector*2/3,sector-d].map(u=>discPoint(t+u,r))
  }
  let prev
  for(let i=0;i<cuts.length;i++){
   const q=row(cuts[i])
   for(let k=0;k<4;k++){
    if(!i)site.tri(pt(0,cz,top),q[k],q[k+1],paver,91,0)
    else tile(prev[k],prev[k+1],q[k+1],q[k],i%2||!k&&i<8?rose:paver)
   }
   prev=q
  }
  const rim=row(R+.11)
  for(let k=0;k<4;k++){
   const level=p=>[p[0],p[1],.002,p[3],p[4]]
   tile(prev[k],prev[k+1],level(rim[k+1]),level(rim[k]),0x726e64,1)
  }
 }

 // Straight stone inlays line up with the portico. Ease the walk down at
 // its southern end and keep the entire door opening flush.
 const xs=[0,2.151,2.413,3.994,4.188,4.80]
 const zs=[.116,2.14,2.321,4.45,4.631,6.76,6.941,8.073]
 const sill=z=>z<4.64?.076-.002*z:max(.027,.067-.021*(z-4.631))
 for(const sign of [-1,1])for(let j=1;j<zs.length;j++){
  const a=zs[j-1],b=zs[j]
  for(let i=1;i<xs.length;i++)sheet(xs[i-1]*sign,a,xs[i]*sign,b,sill(a),j%2===0||i%2===0?rose:paver,0,sill(b))
 }

 // Reproduce the mitres of the existing surveyed carriageway. Only the
 // two stretches passing across the plaza are dropped, independently of
 // the four footpath mouths further along the street.
 const lane=jwSurvey.paths[6],path=lane[2].map(([x,z])=>jwLocal(x,z,X,Z,12.15))
 function edge(side){
  const pts=path.slice(1,-1).map((p,i)=>{
   const [a,b]=unit(path[i],p),[u,v]=unit(p,path[i+2]),f=side*lane[1]*.5/(1+a*u+b*v)
   return [p[0]-(b+v)*f,p[1]+(a+u)*f]
  })
  const at=x=>{
   let i=1
   while(i<pts.length-1&&x>pts[i][0])i++
   const [u,z]=pts[i-1],[v,Z]=pts[i]
   return z+(Z-z)*(x-u)/(v-u)
  }
  current.kerbCuts.push([...xy(0,at(0)),102.15,side>0?14.65:13.89])
  return at
 }
 const north=edge(-1),south=edge(1)
 // Set the top UV along each bend so adjacent blocks share the same
 // chamfer and the joint on the face falls directly below the cap seam.
 function stones(row,side,bank){
  let prev,len=0
  const inside=[]
  for(let i=0;i<row.length;i++){
   const p=row[i],a=row[max(0,i-1)],b=row[min(row.length-1,i+1)]
   const [u,v]=unit(a,p),[w,d]=unit(p,b),m=side/(1+u*w+v*d)
   const x=-(v+d)*m,z=(u+w)*m
   if(i)len+=hypot(p[0]-a[0],p[1]-a[1])
   const dist=abs(p[0]),merge=dist>10.2&&p[1]>11
   const y=merge?.013:.041,H=merge?.141:.158
   const section=[[-.22,y-.002],[0,y],[0,H-.017],[.017,H],[.192,H],[.192,.106]]
   const seam=i===row.length-1
   if(seam)section.splice(0,6,[-.275,.009],[0,.011],[0,.122],[.016,.138],[.18,.138],[.18,.112])
   if(bank){
    if(seam)section.push([1.06,.088],[1.39,.043],[1.72,-.002])
    else section.push([.519,.137],[.946,.105],[1.348,-.004])
   }
   const q=section.map(([r,h])=>pt(p[0]+x*r,p[1]+z*r,h,len/1.016,r))
   inside.push(q[5].slice(0,2))
   if(prev)for(let k=0;k<section.length-1;k++){
    const a=prev[k],b=q[k],c=q[k+1],e=prev[k+1]
    const col=[0x989389,0x9e998e,0xddd8c9,coping,0x898477][k]
    if(k>=5)tile(a.slice(0,3),b.slice(0,3),c.slice(0,3),e.slice(0,3),verge,6)
    else if(side>0)site.quad(e,c,b,a,col,89,k,k!==1&&k!==4)
    else site.quad(a,b,c,e,col,89,k,k!==1&&k!==4)
   }
   prev=q
  }
  return inside
 }
 // Each fillet is tangent to the stone wheel and to the appropriate side
 // of the road. Widen the verge at the foot of the curved grass bank.
 for(const side of [-1,1])for(const sign of [-1,1]){
  const street=side>0?south:north,rad=1.562
  let t=side>0?2:1,cx,cy
  for(let i=0;i<4;i++){
   cx=sign*(R+rad)*sin(t)
   cy=street(cx)+side*(rad-.008)
   t=acos((cz-cy)/(R+rad))
  }
  let row=[],start=PI
  if(side<0){
   const bend=.581
   start=acos((cz-9.52-bend)/(R+bend))
   const corner=sign*(R+bend)*sin(start)
   row.push([sign*22.843,north(sign*22.843)-.21],[sign*22.843,9.99],
    [sign*22.77,9.74],[sign*22.59,9.587],[sign*22.39,9.52],[sign*14.631,9.52])
   for(let k=0;k<8;k++){
    const a=PI+(start-PI)*k/8
    row.push([corner-sign*bend*sin(a),9.52+bend+bend*cos(a)])
   }
  }
  const n=side<0?5:18
  for(let i=0;i<=n;i++){
   const a=start+(t-start)*i/n
   row.push([sign*R*sin(a),cz-R*cos(a)])
  }
  for(let i=1;i<=8;i++){
   const a=t+((side>0?PI:0)-t)*i/8
   row.push([cx-sign*rad*sin(a),cy+rad*cos(a)])
  }
  for(const x of [11.07,11.36])row.push([sign*x,street(sign*x)])
  const inside=stones(row,sign*side,side>0)
  if(side<0){
   const a=sign*22.843
   if(sign<0)inside.push(xy(-17.203,north(-17.203)-.179))
   site.fill(inside,.112,verge,91,6)
   // A shallow, offset crest makes the two strips planted beds.
   const peak=pt(15.77*sign,10.735,.184)
   for(const [x,z,u,v] of [[11.64,9.744,22.8,9.744],[22.8,9.744,22.8,north(a)-.595],[22.8,north(a)-.595,11.64,north(sign*11.64)-.595],[11.64,north(sign*11.64)-.595,11.64,9.744]])
    site.tri(peak,pt(sign*x,z,.107),pt(sign*u,v,.107),verge,91,6)
  }
  const throat=row.filter(([x,z])=>abs(x)<11.99&&(side>0?abs(x)>8.5:z>9.52&&abs(x)>7.4))
  const [a,b]=throat[0],[u,v]=throat[throat.length-1]
  const verts=throat.concat([[u,v-side*.37],[a-sign*1.202,street(a)-side*.314],[a-sign*1.202,b]])
  site.fill(verts.map(([x,z])=>xy(x,z)),.012,0x99968e,91,1)
 }

 // Parking bays set back from the through walk. The west end joins the
 // existing bicycle strip and the last two segments of survey path 43.
 const saved=seed
 seed=610791
 at(X,Z,-A,()=>{
  for(const sign of [-1,1]){
   // The walk sinks below the apron at the curve, leaving all four rings unbroken.
   sheet(sign*4.8,6.82,sign*8.89,9.52,.028,0xb9ac98)
   tile(pt(sign*8.89,6.82,.028),pt(sign*9.72,6.82,.071),pt(sign*9.72,9.52,.052),pt(sign*8.89,9.52,.028),0xb9ac98)
   sheet(sign*9.72,6.82,sign*22.843,9.52,.071,0xb9ac98,0,.052)
   sheet(sign*22.843,.087,sign*29.212,9.52,.068,0xc7bca9)
   const from=sign*22.843,to=sign*29.212
   tile(pt(from,9.52,.068),pt(to,9.52,.068),pt(to,north(to)-.171,.108),pt(from,north(from)-.171,.108),0xc7bca9)
   sheet(sign*29.212,3.744,sign*30.346,6.831,.069,0xbcb19f)
   // Deflect the eastern edge around two existing street trees. The
   // western walk narrows at the marked crossing instead of blocking it.
   const path=sign<0?[[29.212,8.443],[45.829,8.443],[46.533,8.528],[46.91,8.731],[47.163,9.071],[47.257,9.418],[47.257,10.786]]:
    [[29.212,8.443],[34.923,8.443],[35.271,8.358],[35.972,7.674],[36.199,7.604],[37.159,7.604],
     [37.416,7.685],[38.081,8.345],[38.323,8.443],[46.783,8.443],[47.457,8.128],[48.448,8.128]]
   const walk=path.map(([x,z])=>[sign*x,z])
   let prev=null
   for(let i=0;i<walk.length;i++){
    const [x,z]=walk[i],a=walk[max(0,i-1)],b=walk[min(i+1,walk.length-1)]
    const [u,v]=unit(a,[x,z]),[w,d]=unit([x,z],b)
    const m=sign*.163/(1+u*w+v*d),p=x-m*(v+d),q=z+m*(u+w)
    const ramp=sign<0?min(1,max(0,(z-9.41)/1.38)):0
    const r=1-ramp
    const row=[pt(x,6.82,.066),pt(x,z,.049*r+.005*ramp),pt(x,z,.128*r+.005*ramp),pt(p,q,.128*r+.005*ramp),
     pt(p,q,.108*r),pt(p,north(p)-.183,.11*r)]
    if(prev){
     const [l,j,k,h,o,e]=prev
     if(i<walk.length-1||sign>0)tile(l,row[0],row[1],j,0xc5b79f)
     if(sign>0)tile(k,row[2],row[1],j,0x9d9788,2,false)
     else tile(j,row[1],row[2],k,0x9d9788,2,false)
     tile(k,row[2],row[3],h,coping,2)
     tile(o,row[4],row[5],e,verge,6)
    }
    prev=row
   }
   for(const far of [false,true]){
    const lo=far?30.346:4.8,hi=far?(sign<0?40.221:48.443):22.843
    const L=hi-lo
    sheet(lo*sign,3.826,hi*sign,6.82,.073,0xa58071,3)
    sheet(sign*lo,6.645,sign*hi,6.831,.076,0xb4a697,2)
    for(let u=lo+.23;u<hi;u+=.935)B(sign*u,5.327,.076,.041,2.242,.009,0xeddbc0,6)
    const start=lo,span=hi-start
    sheet(sign*start,far?.011:2.459,sign*hi,3.823,.138,verge,6)
    if(!far)sheet(sign*7.39,.011,sign*hi,2.459,.138,verge,6)
    B(sign*(start+hi)*.5,3.784,.068,span,.109,.097,0xcbbda9,6)
    B(sign*(start+hi)*.5,3.153,.138,span,1.078,.421,0x3a5f2d,2)
    for(let i=0;i<span/.82;i++){
     const a=start+.82*i
     const u=sign*(a+min(.82,hi-a)/2)
     B(u,3.14,.352,min(.841,hi-a+.028),1.126+.063*sin(i*2.5),.313+.061*sin(1.71*i),i%3?0x557c34:0x4c6d30,2)
    }
    const roots=far?[33.343,39.57,45.796]:[9.318,14.965,20.612]
    for(const u of roots)if(u<hi-.69){
     const z=far?1.834:1.927
     at(sign*u,z,0,()=>tree(0,0,6.669+.74*cos(u*2.95),u===14.965||u>38?.317:.439,{trunk:.449,crown:.61,planted:true}),.119)
     B(sign*u,z,.139,.811,.805,.021,0x68543a,6)
    }
    // Recessed louvred service units in the planting strip.
    for(const a of far?[34.6]:[16.197,19.322])for(const t of [-1,1]){
     const x=sign*(a+t*.526)
     B(x,1.023,.133,.925,1.039,1.008,0x888279,6)
     B(x,1.533,.226,.771,.072,.814,0x4a4846,6)
     for(let j=0;j<6;j++)B(x,1.58,.308+j*.123,.787,.056,.054,0xaaa79b,6)
     B(x,1.011,1.141,.977,1.096,.077,0xb3aea2,6)
    }
    for(let i=0;i<Math.floor(L/.943);i++){
     if(i===7||i===13||far&&i%4===0||!far&&i===0)continue
     const u=lo+.534+i*.935,v=5.239+.151*sin(10.51*i+19.4*sign)
     const motor=i%4===1||i%7===0,id=motor?(i*5+(sign<0?3:0))%18:i%9===7?4:i%3===0?0:i%3===1?3:2
     parkJW(sign*u,v,.073,(87+10*sign+7*cos(19.682*i))*jwDegree,id,motor,-1,false)
    }
   }
  }
  // 08:05, south door. The box tricycle is parked nose-in on the
  // right and a pair of extinguishers sits opposite, under the awning.
  at(2.91,4.527,-.085,()=>{
   const rubber=0x313239,white=0xedece3
   B(0,0,.523,1.378,1.707,.141,rubber)
   B(0,0,.664,1.433,1.681,1.19,white,6)
   B(0,0,1.854,1.485,1.729,.062,0xbdbfbf,6)
   B(0,.853,1.118,.027,.024,.693,0xa3a3a4,6)
   for(const t of [-1,1]){
    at(t*.665,-.027,PI/2,()=>jwWheel(0,.259,.137,0,true,false))
    B(t*.698,.845,.667,.033,.042,1.196,0x757778,6)
    B(t*.337,.873,.55,.503,.038,.084,0xb63534,6)
    B(t*.349,.859,.672,.604,.042,.065,0xd3c8b4,6)
    B(t*.488,.849,1.719,.139,.028,.044,0xa3a1a1,6)
    B(t*.727,-.221,.699,.019,.189,.04,0xcba553,6)
   }
   B(0,.87,1.621,.357,.059,.036,0x7f8285,6)
   B(0,.889,1.56,.055,.047,.092,0x737773,6)
   at(0,-1.724,PI/2,()=>jwWheel(0,.242,.106,white,true,false))
   overheadBar(0,-1.724,.242,0,-1.524,1.025,.055,rubber)
   overheadBar(0,-.591,.451,0,-1.654,.34,.087,0x3d414a)
   B(0,-1.54,.983,.766,.075,.067,rubber)
   B(0,-1.018,.414,.074,.087,.291,rubber)
   B(0,-1.028,.704,.371,.31,.076,0x3e4046)
   soft(0,-.321,1.7,2.496,0,1.81)
  },.064)
  for(let i=0;i<2;i++){
   const x=-2.706-.236*i,z=3.115
   for(let j=0;j<2;j++)B(x,z,.073,.175,.157,.569,0xbb2132,6,0,j*PI/4)
   B(x,z,.642,.14,.138,.087,0x8b251f,6)
   B(x,z,.729,.049,.041,.087,0x62615a,6)
   B(x,z,.816,.204,.065,.029,0x292723,6)
   B(x,z+.082,.301,.099,.017,.207,0xf2edce,6)
  }
  // The 12 existing cycles stand on their own pad. Lay a flush connection
  // between its southern lip, the retained end of path 43 and the zebra.
  // Follow the centimetre stations shared by path 43 and the
  // bicycle pad. Lower the outer stones towards the crossing; the
  // upstream blocks drain at the same grade as the back of the kerb.
  const station=(x,z,h)=>pt(...jwLocal(x,z,X,Z,12.15),h)
  const a=station(1229.13,379.52,.058),b=station(1228.20,382.35,.058),pad=-47.257
  const k=pt(pad,6.82,.066),r=pt(pad,9.418,.049)
  const cut=pt(-50.669,9.146,.058),foot=station(1227.86,383.91,.058)
  tile(a,pt(pad,4.071,.064),k,b,0xb7ab9e)
  site.tri(pt(a[3],4.071,.064),pt(pad,4.071,.064),a,0xb7ab9e,91)
  tile(b,k,r,cut,0xb7ab9e)
  const join=pt(-52.10,north(-52.10)-.171,.104)
  tile(b,cut,join,foot,0xb7ab9e)
  const low=pt(cut[3],north(cut[3])+.063,.004)
  site.tri(cut,low,join,0xb7ab9e,91)
  tile(cut,r,pt(pad,north(pad)+.063,.004),low,0xc4b69d)
  sheet(pad,4.071,-40.21,6.82,.064,0xb7ab9e,0,.066)
  B(-43.326,4.157,.058,6.158,.145,.071,0xc6c2ac,6)
 })
 seed=saved
}

// North Dining Hall. The entrance film (26:17–26:54) shows a shallow
// granite gutter turning into the feed road. Keep the bicycle bays and
// the straight flight above them in the same local frame as jwStreet.
function jwNorthApron(site){
 const {hypot,sin,cos,min,max,sqrt,PI}=Math
 const {pt,pave,panel,edge,mouth,group}=jwPavedYard(site,886.992,351.611,-49)
 const road=0x797c7f,stone=0xc1b9aa,foot=0xb4afa5,mark=0xe2decd,gold=0xd5a447
 const quad=(a,b,c,d,col,v=0,k=91,walk=true)=>site.quad(pt(...a),pt(...b),pt(...c),pt(...d),col,k,v,walk)
 // The three custom returns replace only the verge immediately beside
 // the forecourt. Keep the opposite footpath and the dormitory crossing.
 mouth(46,-25,27.676,18.1,28.2)
 mouth(46,26,30,-18.82,19.394)
 // The pavers at the residence entrance run flush with this bend.
 mouth(46,31.46,35.46,9.048,24.23)
 mouth(47,-4,4,26.8,40.78)
 // Sweep the stone invert, front arris, cap and actual soil shoulder on
 // the bisector. Row entries are x,z,pavement,top,bank width and crest.
 function verge(line,side){
  function normal(i){
   i=max(0,min(i,line.length-2))
   const [u,v]=line[i],[x,z]=line[i+1],w=side/hypot(x-u,z-v)
   return [(v-z)*w,(x-u)*w]
  }
  let prev,m=0
  for(let i=0;i<line.length;i++){
   const [u,v,y=.055,h=.176,w=1.48,peak=.193,rim=.002]=line[i]
   const [p,q]=normal(i-1),[r,s]=normal(i),scale=1/(1+p*r+q*s),dx=(p+r)*scale,dz=(q+s)*scale
   if(i)m+=hypot(u-line[i-1][0],v-line[i-1][1])
   const cross=(d,t)=>[u+dx*d,v+dz*d,t,m/.924,d-.166]
   const row=[cross(0,y),cross(.166,y-.004),cross(.166,h-.016),cross(.184,h),cross(.338,h),
    cross(.338,max(.001,h-.031)),cross(.338+(w-.338)*.41,peak),cross(w,rim)]
   if(prev)for(let j=0;j<7;j++){
    const c=[0xb9b2a7,0x978c80,0xe1dbcd,stone,0x8f8274,0x82a14e,0x8baa57][j]
    let a=prev[j],b=row[j],d=row[j+1],e=prev[j+1]
    if(j>4)quad(a.slice(0,3),b.slice(0,3),d.slice(0,3),e.slice(0,3),c,6)
    else if(side>0)quad(e,d,b,a,c,j,89,j!==1&&j!==4)
    else quad(a,b,d,e,c,j,89,j!==1&&j!==4)
   }
   prev=row
  }
 }
 const join=[[3.627,35.94,.039,.054,.806,.041],[3.627,34.52,.051,.139,1.746,.162],
  [3.627,32.692,.055,.177,2.244,.202],[3.633,30.23],[3.68,29.52],[3.84,28.91],[4.1,28.4],
  [4.45,27.97],[4.91,27.65],[5.47,27.42],[6.14,27.27],[6.89,27.22]]
 for(const s of [-1,1]){
  const arm=join.map(([x,z,h])=>[s*x,z,h??.055])
  // The dark shared apron ends at 27.101. Close the paved crossing level
  // with its top, falling gently through the gap to the perimeter loop.
  pave([...arm,[6.89*s,27.101,.055],[0,27.101,.055],[0,32.692,.055],[0,34.52,.051],[0,35.94,.039]],road,1)
  pave([[0,35.94,.039],arm[0],[s*3.627,s<0?39.914:40.771,.005],[0,40.365,.005]],road,1)
 }
 const right=[...join,[8.132,27.22,.055,.188,1.487,.218],[8.799,27.232,.055,.184,.896,.158],
  [9.163,27.3,.055,.168,.745,.164],[9.452,27.49,.055,.156,.649,.133],[9.623,27.79,.052,.146,.62,.124],
  [9.703,28.15,.052,.147,.918,.155],[9.703,29.656,.052,.141,1.44,.181],[9.703,30.44,.046,.114,1.64,.133],
  [9.703,31.339,.013,.051,1.46,.083]]
 verge(right,1)
 const rightLip=right.slice(join.length-1)
 pave([...rightLip,[9.853,31.339,.013],[9.853,27.101,.055],[6.89,27.101,.055]],road,1)
 const turn=[[-18.61,27.217,.055,.174,2.213,.284],[-20.931,27.184,.053,.166,2.104,.245],
  [-22.693,26.892,.05,.166,2.286,.184],[-24.346,26.171,.048,.181,2.483,.273],
  [-25.711,25.064,.044,.184,2.652,.251],[-26.656,23.605,.041,.182,2.481,.299],
  [-27.302,21.906,.038,.18,2.579,.312],[-27.485,20.197,.036,.177,2.637,.274]]
 const shore=v=>v< -11.575?-29.45852-(11.575+v)*.022132:
  v<1.997?-29.90425+(1.997-v)*.032843:-29.90425-(v-1.997)*.036266
 const strand=[18.24,16.137,13.283,11.19,9.24,6.036,3.697,1.997,-.664,-3.294,-5.736,-8.697,-11.575,-14.867,-18.481,-21.271]
 const bank=strand.map((v,i)=>{
  const t=i===0||i===15?.002:.078
  return [-27.485,v,.036,.178,-27.485-shore(v)-.16,.267+.058*sin(v*.707),t]
 })
 const bankLine=[...join.map(([x,...rest])=>[-x,...rest]),...turn,...bank]
 pave([[-6.89,27.22,.055],...turn,[-27.485,18.24,.036],[-25.891,18.24,.068],[-24.466,18.24,.052],[-22.448,21.858,.032],[-19.9,21.858,.055],
  [-19.9,27.101,.055],[-6.89,27.101,.055]],road,1)
 // This curb eases down to the existing granite at the western access
 // ramp. Its rail posts and both threshold faces stay in place.
 pave([[-24.466,18.24,.052],[-24.09,18.24,.074],[-22.976,18.24,.125],[-22.448,18.24,.172],[-22.448,21.858,.032]],foot,0)
 // River elevations follow the shoreline kinks, with the ashlar face
 // slightly forward of the continuous retaining wall beneath the water.
 let cap,run=0
 for(let i=0;i<bank.length;i++){
  let [x,v,,,,,y]=bank[i],u=shore(v)
  if(cap)run+=hypot(u+.16-cap[0][0],v-cap[0][1])
  const lip=(r,h)=>[u+r,v,h,run,r-.152-h]
  const row=[lip(.16,y),lip(.16,y+.028),lip(-.083,y+.028),lip(-.101,y+.01),lip(-.101,-.142),
   lip(-.053,-.142),lip(-.053,-.947),lip(-.07,-.947),lip(-.07,-1.345)]
  if(cap)for(let j=0;j<8;j++){
   const c=[0x887e6d,0xc7bca7,0xdfd0b9,0xb9a791,0x83715c,0x988774,0x776d5d,0x636554][j]
   quad(cap[j],row[j],row[j+1],cap[j+1],c,2,91,false)
  }
  cap=row
 }
 // Service lane and side landing. Follow the left wall as far as its
 // corner, where the landing falls continuously to meet the rear court.
 let prev
 for(const [v,t] of [[18.24,0],[16.276,.61],[15.644,1],[9.313,1],[3.3,1],[-1.82,1],[-8.076,1],[-13.439,1],[-15.74,.47],[-17.199,0]]){
  const p=(x,h)=>[x,v,h,v+.17,x+24.466]
  const row=[p(-27.485,.036),p(-25.891,.068),p(-24.466,.052),p(-24.267,.049),
   p(-24.267,.065+t*.082),p(-24.245,.078+t*.086),p(-24.09,.078+t*.086),p(-24.09,.074+t*.082),
   p(-23.061,.081+.09*t),p(-23.043,.091+.08*t),p(-23.003,.091+.08*t),p(-22.976,.125+.162*t),p(-22.952,.141+.166*t),p(-22.448,.172+.141*t)]
  if(prev)for(let i=0;i<row.length-1;i++){
   const c=[road,road,foot,0x867e73,0xe3d9c9,stone,0x908870,0xbcb4a6,0x888073,0x554f46,0x91897b,0xe4d9c6,0xcac2b5][i]
   const k=i<2||i===7||i===12?91:89,v=i<2?1:i===2||i===7||i===12?0:i===3||i===10?1:3
   quad(prev[i],prev[i+1],row[i+1],row[i],c,v,k)
  }
  prev=row
 }
 // The four piers under the rear overhang share the finished floor
 // level, not the lower delivery court. Bring the landing under their feet.
 group(()=>{
  B(1.8635,-14.477,.006,48.623,2.074,.47,0xbcbaaf,12,-.785)
  for(let i=0;i<2;i++){
   const v=-15.514-i*.414,y=.476-i*.146
   B(1.8635,v-.207,.004,48.623,.414,y-.15,0xb5b2a6,12,-.824)
   B(1.8635,v-.011,y-.146,48.623,.03,.141,0x968d80)
   B(1.8635,v+.004,y-.04,48.623,.097,.044,0xd8d0c2,6)
  }
 })
 const rear=[[-27.485,-21.271,.036],[-26.41,-21.992,.039],[-24.58,-22.213,.04],
  [-16,-22.213,.048],[-9,-22.213,.051],[2.07,-22.213,.051],[14.3,-22.213,.05],[23,-22.213,.042],
  [25.433,-22.213,.023,.117,1.762,.162],[26.397,-22.39,.005,.046,.954,.041],[26.806,-22.39,.005,.024,.974,.027]]
 verge([...bankLine,...rear.slice(1)],-1)
 pave([...rear,[26.397,-17.199,.069],[-22.448,-17.199,.172],[-24.466,-17.199,.052],[-27.485,-17.199,.036]],road,1)
 // Slot drain under the last tread. Each row shares the same fall as
 // the service court, with a lower channel bed and short cross ties.
 const deck=(x,z,h=0)=>[x,z,.172-(x+22.448)/48.623*(.103-.003*(z+17.199)/.857)+h]
 const strips=[[-17.199,0],[-16.639,0],[-16.616,.005],[-16.616,-.034],[-16.524,-.034],[-16.524,.005],[-16.501,0],[-16.342,0]]
 for(let i=1;i<strips.length;i++){
  const p=strips[i-1],q=strips[i],c=[foot,0xa3a29b,0x65635d,0x403f38,0x65635d,0xa3a29b,foot][i-1]
  quad(deck(-22.448,...p),deck(-22.448,...q),deck(26.175,...q),deck(26.175,...p),c,2,i===1||i===7?91:6)
 }
 for(let i=0;i<54;i++){
  const a=i*.899-22.438,b=a+.063
  quad(deck(a,-16.616,.004),deck(a,-16.524,.004),deck(b,-16.524,.004),deck(b,-16.616,.004),0x706e67,0,6,false)
 }
 const tail=[[23.154,31.316,.011,.064,1.106,.069],[23.154,30.052,.052,.164,1.191,.198],
  [23.154,28.547,.052,.164,1.111,.174],[23.301,27.961,.055,.165,.879,.153],
  [23.621,27.558,.055,.169,.791,.142],[24.153,27.318,.055,.177,1.074,.169],
  [24.76,27.223,.055,.168,1.262,.187],[25.421,27.121,.055,.144,1.081,.163],
  [25.964,26.932,.055,.126,1.529,.128],[26.462,26.603,.032,.102,1.678,.096],
  [26.877,26.427,.017,.068,1.795,.061],[27.319,26.287,.005,.023,1.994,.028]]
 verge(tail,1)
 pave([...tail,[26.872,26.1,.055],[23.147,26.1,.055],[23.147,31.316,.011]],road,1)
 // Pick up the inside edge of the existing gutter round the bend.
 // Leave the final two rows of parked scooters on their own level pads.
 pave([[26.872,26.1,.055],tail[tail.length-1],[28.441,25.928,.007],[28.784,25.728,.009],
  [29.471,25.327,.009],[30.157,24.927,.009],[31.61,23.7,.009],[32.856,22.234,.009],
  [33.848,20.5,.009],[34.437,18.644,.009],[34.617,17.422,.009],
  [34.063,17.422,.006],[30.471,17.422,.026],[29.1715,17.422,.053],[26.872,17.422,.049]],road,1)
 pave([[34.063,-17.199,.004],[34.1665,-17.199,.005],[34.1665,-9.113,.006],[34.829,-9.113,.003],
  [34.83,-7.736,.009],[34.83,-6.289,.002],[34.861,-1.956,.002],[34.873,-.513,.009],
  [34.899,.93,.002],[35.2525,.952,.008],[35.2525,9.1,.008],[35.005,9.105,.002],
  [35.03,11.029,.009],[35.049,12.472,.009],[34.898,15.509,.009],[34.617,17.422,.009],
  [34.063,17.422,.006],[34.063,-13.245,.006]],road,1)
 // At the residential court a flush granite channel follows the
 // boundary between the service drive and the apron. Match the two
 // measured edges, including the extra joints through the bend.
 {
  const gutter=[
   [35.005,9.105,.003,35.282,9.171,.004],
   [35.03,11.029,.009,35.308,11.03,.004],
   [35.049,12.472,.009,35.327,12.378,.004],
   [34.898,15.509,.009,35.181,15.38,.004],
   [34.652,17.179,.009,34.907,17.168,.004],
   [34.617,17.422,.009,34.833,17.617,.005],
   [34.437,18.644,.009,34.699,18.515,.005],
   [34.345,18.935,.009,34.625,18.963,.004],
   [33.934,20.228,.009,34.207,20.281,.004],
   [33.848,20.5,.009,34.075,20.584,.004],
   [33.68,20.794,.009,33.928,20.921,.004],
   [32.974,22.028,.009,33.234,22.134,.004],
   [32.856,22.234,.009,32.881,22.626,.004],
   [31.61,23.7,.009,31.632,24.025,.004],
   [31.323,23.942,.009,31.51,24.147,.003]
  ]
  let prev,m=0
  for(const [u,v,y,x,z,h] of gutter){
   if(prev)m+=hypot(x-prev[1][0],z-prev[1][1])/.714
   const row=[[u,v,y+.001,m,-.261],[x,z,h+.001,m,0]]
   if(prev)quad(prev[0],prev[1],row[1],row[0],0xcac3b6,0,89)
   prev=row
  }
 }
 // Short, slightly raised side walk between two scooter bays. Drop
 // both ends into the parking surface, preserving the marked boxes.
 const side=[[28.41,-11.189,.278],[28.41,-9.956,.832],[28.41,-8.747,1],[28.41,4.7,1],[28.41,6.31,.617],[28.41,7.204,.278]]
 edge(side,1,false,0)
 function apron(x,X,z,Z,h,H,c,k=0){
  quad([x,z,h],[X,z,h],[X,Z,H],[x,Z,H],c,k)
 }
 for(let i=1;i<side.length;i++){
  const [,,a]=side[i-1],[,,b]=side[i]
  apron(26.175,28.244,side[i-1][1],side[i][1],.011+.112*a,.011+.112*b,foot)
 }
 apron(26.175,26.8495,-13.245,-11.189,.055,.042,foot,2)
 apron(26.175,26.8625,7.204,15.644,.042,.076,foot,2)
 apron(26.648,26.8625,15.644,16.117,.076,.067,foot,2)
 pave([[26.175,-13.245,.055],[29.1715,-13.245,.053],[29.1715,-17.199,.024],
  [30.471,-17.199,.004],[34.063,-17.199,.004],[34.1665,-17.199,.005],[34.1665,-18.8,.006],
  [28.802,-18.8,.006],[26.807,-18.792,.006],[26.806,-22.171,.006],
  [26.806,-22.39,.005],[26.397,-17.199,.069],[26.175,-17.199,.069]],road,1)
 // Crosshatching and twin groups of short white bars are on the same
 // fall as the asphalt. Both stop before the two outer rows of wheels.
 const height=x=>x<29.1715?.053:x<30.471?.053-(x-29.1715)*.027/1.2995:.026-(x-30.471)*.02/3.592
 for(let [x,u] of [[29.1715,30.471],[30.471,34.063]]){
  quad([x,-13.245,height(x)],[u,-13.245,height(u)],[u,17.422,height(u)],[x,17.422,height(x)],road,1)
  quad([x,-13.245,height(x)],[u,-13.245,height(u)],[u,-17.199,u===29.1715?.024:.004],[x,-17.199,x===29.1715?.024:.004],road,1)
 }
 apron(28.41,29.1715,-11.189,7.204,.053,.053,road,1)
 const bar=(x,z,y)=>[x,z,max(.006,height(x))+y]
 for(const s of [-1,1]){
  for(const [x,u] of [[28.686,29.1715],[29.1715,30.471],[30.471,31.652],[31.652,34.063],[34.063,34.641]]){
   const v=t=>-4.166+s*(t-31.652)*1.235,d=s===1?.009:.015
   quad(bar(x,v(x)-.169,d),bar(x,v(x)+.169,d),bar(u,v(u)+.169,d),bar(u,v(u)-.169,d),gold,1,91,false)
  }
  for(let j=0;j<10;j++){
   const x=28.807+j*.624,a=x-.136,b=x+.136,z=-4.166+s*4.789
   quad(bar(a,z-.697,.008),bar(b,z-.697,.008),bar(b,z+.697,.008),bar(a,z+.697,.008),mark,1,91,false)
  }
 }
 for(const z of [-12.404,2.84,7.66,12.48])panel(31.817,z-.913,31.817,z+.913,.062,gold,1,.028)
 for(const x of [-16.734,-11.763,-6.792,6.619,11.59,16.561,21.532])panel(x-.935,23.934,x+.935,23.934,.06,gold,1,.063)
 // Replace the old rectangular patch with one continuous finish up to
 // the surveyed wheel pads. Cut around the thin lip of the shared-bike bay.
 pave([[-19.9,20.7225],[26.872,20.7225],[26.872,26.1],[23.147,26.1],[23.147,27.05],
  [9.853,27.05],[9.853,27.101],[-19.9,27.101]],road,1,.055)
 for(const [a,b] of [[-19.9,-18.595],[25.682,26.872]])apron(a,b,18.353,20.7225,.055,.055,road,1)
 // Stone thresholds opposite the first-floor entrance and the outdoor
 // escalator. The white edge stops at the final blue cone in the film.
 for(const [a,b] of [[-11.401,-8.012],[-3.545,3.717],[8.602,11.522],[17.178,25.682]]){
  apron(a,b,18.353,18.437,.055,.055,foot,1)
  pave([[a,18.437],[b,18.437],[b,20.7225],[a,20.7225]],0xb8b6ae,0,.068)
  panel(a+.019,20.623,b-.015,20.623,.056,mark,1,.076)
 }
 const arrow=[[1.753,34.13],[1.753,33.064],[1.085,32.661],[1.035,32.835],[.739,32.32],[1.338,32.345],
  [1.18,32.489],[1.828,32.864],[2.476,32.489],[2.318,32.345],[2.917,32.32],[2.621,32.835],[2.571,32.661],
  [1.903,33.064],[1.903,34.13]]
 pave(arrow.map(([x,z])=>[x,z,.063-max(0,z-32.692)*.00219]),0xd9d5c6,1)
 for(let z of [29.433,33.471])panel(0,z-.838,0,z+.838,.064,gold,1,z<30?.063:.062)
 // Flush iron drains sit against the stone channel. Run the bars across
 // the short dimension and pick up the height at the centre of each lid.
 const level=(x,z)=>site.level(...pt(x,z))
 group(()=>{
  for(const [x,z,a] of [[-10.453,26.937,0],[6.736,26.964,0],[24.652,26.914,0],[-27.249,9.941,PI/2],
   [-27.249,-7.753,PI/2],[-24.724,-1.734,PI/2],[-12.391,-21.973,0],[29.513,2.034,PI/2]]){
   const y=level(x,z)
   at(x,z,a,()=>{
    B(0,0,y-.008,.702,.356,.018,0x373f41,6)
    for(let i of [-1,1])B(0,i*.161,y+.009,.703,.033,.008,0x555855,6)
    for(let i=-6;i<=6;i++)B(i*.055,0,y+.009,.028,.295,.008,0x5c6260,6)
   })
  }
  for(const [x,z] of [[11.984,24.487],[-17.593,22.655],[-26.103,14.536],[2.893,-19.207]]){
   const y=level(x,z)
   for(let i=0;i<12;i++){
    const a=i*PI/6,b=(i+1)*PI/6
    const lid=(r,t,h)=>[x+cos(t)*r,z+sin(t)*r,y+h]
    const rim=t=>lid(.356,t,level(x+.356*cos(t),z+.356*sin(t))-y+.006)
    const l=rim(a),r=rim(b)
    quad(l,r,lid(.315,b,.017),lid(.315,a,.017),0x474e4c,0,6,false)
    quad(l,r,lid(.356,b,-.009),lid(.356,a,-.009),0x363937,0,6,false)
    site.tri(pt(...lid(.315,a,.017)),pt(...lid(.315,b,.017)),pt(x,z,y+.017),0x626562,6,0,false)
   }
   for(let i=-3;i<=3;i++)B(x,z+i*.067,y+.017,sqrt(.298*.298-(i*.067)**2)*2,.014,.004,0x454847,6)
   for(let s of [-1,1])B(x+s*.184,z,y+.021,.035,.072,.006,0x323633,6)
  }
  // Low Y-head fittings and red standpipe seen beside the turning curb.
  for(let [x,z,a,limit] of [[25.493,29.668,-.42],[9.3721,40.4995,-6.03*jwDegree,true],[-28.334,5.445,PI/2],[-28.271,-13.561,PI/2]]){
   // The 20 sign shares a Y lamp, between the grass verge and kerb.
   // The road-side post is anchored 0.932 m behind the stone face.
   const y=limit ? .0915 : level(x,z)
   at(x,z,a,()=>{
    const metal=0x4a5759
    B(0,0,y-.048,.247,.247,.119,metal)
    B(0,0,y,.141,.141,.664,0x636967)
    B(0,0,y+.643,.088,.092,2.619,metal)
    B(0,0,y+3.23,.135,.135,.103,0x606866)
    for(let s of [-1,1])overheadBar(.018*s,0,y+3.303,.301*s,0,y+3.593,.047,metal)
    B(0,0,y+3.577,.562,.562,.052,0xffedc2,4)
    B(0,0,y+3.624,.666,.666,.052,metal)
    B(0,0,y+3.675,.428,.428,.049,0x596869)
    if(limit)at(0,0,PI*.468,()=>{
     for(let k=-7;k<=7;k++){
      const t=y+2.725+.057*k,w=.841*sqrt(1-(k/7.54)**2)
      B(0,.068,t-.0285,w,.038,.057,0x899393,6)
      B(0,.100,t-.0285,w,.027,.057,0xb4302b,6)
      if(Math.abs(k)<6)B(0,.12,t-.0285,.648*sqrt(1-(k/5.714)**2),.02,.057,0xfffbf0,6)
     }
     for(let e of [-1,1])B(0,.012,y+2.712+e*.139,.428,.091,.03,0x949894,6)
     lettering(0,.137,y+2.731,'20',.385,.341,0x1e2827)
    })
   })
   const [u,v]=pt(x,z)
   lamps.push([u,y+3.601,v])
  }
  const x=8.668,z=28.689,h=level(x,z)
  B(x,z,h-.061,.5,.51,.107,0x938c7d)
  B(x,z,h+.041,.197,.197,.603,0xbc3125)
  for(let dy of [.083,.589])B(x,z,h+dy,.263,.265,.065,0x8c3226)
  B(x,z,h+.653,.213,.213,.037,0xbf442c)
  B(x,z,h+.69,.107,.107,.046,0xad3930)
  B(x,z,h+.362,.452,.145,.144,0xb53429)
  for(let s of [-1,1])B(x+s*.207,z,h+.356,.052,.16,.156,0x77241e)
 })
 // The planted strip is narrowest by the service court. Alternate low
 // shrubs and open reeds to leave views of the ground-floor glazing.
 const start=seed
 seed=8774301
 const bush=(u,v,r,h)=>{
  const [x,z]=pt(u,v)
  jwBoxwood(x,z,level(u,v)-.071,r,h)
 }
 for(let [x,z,n,dx,dz,r,h] of [[-18.27,28.411,13,.745,0,.569,.77],[23.923,28.857,4,.681,0,.54,.639],
  [10.915,32.041,4,0,.866,.651,.673],[-28.392,-17.941,5,0,.866,.491,.646],
  [-28.431,-8.59,4,0,.854,.532,.782],[-28.645,1.357,3,0,.778,.545,.584],
  [-28.786,11.606,6,0,.882,.621,.866],[-19.776,-23.544,6,1.321,0,.842,.969],
  [8.006,-23.638,5,1.071,0,.803,.893]]){
  for(let i=0;i<n;i++)bush(x+i*dx+.053*sin(i*9.3),z+i*dz+.063*cos(i*2.37),r+.073*sin(i*1.41),h+.057*cos(i*3.292))
 }
 for(const [x,z,h,c] of [[-28.276,-11.437,6.74,.194],[-28.647,-4.144,6.02,.544],[-28.901,7.66,7.43,.213],
  [-29.047,18.534,8.04,.421],[-25.212,27.43,6.16,.148],[-8.463,-24.451,8.048,.459],[16.579,-24.117,7.943,.191]]){
  const [u,v]=pt(x,z)
  tree(u,v,h,c,{planted:true,crown:.786,trunk:.427})
 }
 group(()=>{
  for(let i=0;i<67;i++){
   const z=-19.144+i*.555+.225*sin(i*1.87),x=shore(z)+.516+.165*sin(i*3.753),y=level(x,z)
   const h=.162+.297*(.5+.5*cos(i*2.512))+.174*sin(z*.71)**2
   const n=i%4===1?3:i%4===3?7:4
   for(let k=0;k<n;k++){
    const a=k*2.401+i*1.41,t=.182+1.047*k/n,len=h*(1.04-.554*k/n),w=.043+.022*cos(i*.172),r=.5*len*sin(t)
    B(x+cos(a)*r,z-sin(a)*r,y-(1-cos(t))*len*.5-.024,w,w*.61,len,k<2?0x608438:0x89a44e,38,-t,a)
   }
   if(i%4===3){
    const r=.913*h*sin(.182),a=i*1.41
    B(x+cos(a)*r,z-sin(a)*r,y+.856*h,.056,.054,h*.346,0x9d6e33,38,-.182,a)
   }
  }
 })
 seed=start
}

// Back drive at the NE return of Life Sciences. Use the tangent of the
// first run of road 2 so the east end meets its stone lip squarely.
function jwBioShelter(site){
 const {sin,cos,hypot,atan2,PI}=Math
 const base=[1043.75,315.44,-atan2(12.64,34.11)/jwDegree]
 const {pt,group,edge,mouth}=jwPavedYard(site,...base)
 const asphalt=0x818286,slab=0xc5bdae
 function strip(a,b,c,v=1){
  for(let i=1;i<a.length;i++)site.quad(pt(...a[i-1]),pt(...a[i]),pt(...b[i]),pt(...b[i-1]),c,91,v)
 }
 // Incoming path 7 and outgoing path 2 have different tangents. The
 // west edge of the pavement stays level across the bike shelter.
 // Snap exactly to the survey's centimetre grid, including the angle
 // of the two ends. Align the tile joints in world coordinates too.
 function join(x,z,u,v){
  const [i,j]=jwLocal(x,z,...base),[p,q]=jwLocal(u,v,...base)
  return [(i+p)/2,(j+q)/2,atan2(q-j,p-i),.058,.058,hypot(p-i,q-j)*.5]
 }
 function footpath(rows){
  let last,s=0
  for(let i=0;i<rows.length;i++){
   const [x,z,ang=0,h=.108,e=h,r=1.16]=rows[i]
   if(i)s+=hypot(x-rows[i-1][0],z-rows[i-1][1])
   const at=(r,y,stone=false)=>stone?pt(x+r*cos(ang),z+r*sin(ang),y,s/1.016,r):pt(x+r*cos(ang),z+r*sin(ang),y)
   const section=(d,y)=>[at(r*d,.058,true),at((r+.017)*d,y,true),at((r+.14)*d,y,true),at((r+.14)*d,-.009,true)]
   const row=[at(-r,.058).slice(0,3),at(r,.058).slice(0,3),section(-1,h),section(1,e)]
   if(last){
    site.quad(last[0],last[1],row[1],row[0],slab,91,0)
    for(let j=2;j<=3;j++)for(let k=0;k<3;k++){
     const p=last[j],q=row[j],color=[0xd6cdc0,0xbdb6aa,0x918778][k]
     if(j===2)site.quad(p[k],p[k+1],q[k+1],q[k],color,89,k+1)
     else site.quad(p[k],q[k],q[k+1],p[k+1],color,89,k+1)
    }
   }
   last=row
  }
 }
 footpath([join(1032.67,310.51,1034.17,308.74),[-7.23,-8.01,-.31],[-7.04,-7,-.03],
  [-7.14,-6,.242],[-7.77,-4.13,.331],[-8.17,-2.8,.176],[-8.285,-1.97,0,.108,.08],
  [-8.285,-1.1,0,.108,.058],[-8.285,4.19,0,.108,.058],[-8.285,5.48,0,.058]])
 footpath([[-8.285,10.34,0,.058],join(1038.72,329.04,1040.89,328.23)])
 // Flush rails end against the main runs where the outer lip drops away.
 for(const [x,z,a,,,r] of [join(1032.67,310.51,1034.17,308.74),join(1038.72,329.04,1040.89,328.23)]){
  for(const d of [-1,1]){
   const cap=(v,h)=>pt(x+d*v*cos(a),z+d*v*sin(a),h)
   const p=[cap(r,.058),cap(r+.14,.058),cap(r+.14,-.009),cap(r,-.009)]
   if((d>0)!==(z<0))p.reverse()
   site.quad(...p,0x978c7c,88,0,false)
  }
 }
 // Unbroken dropped crossing. The small height change is taken up on
 // the road side, while the tiles and the garage side meet at 58 mm.
 mouth(2,-3.84,-2.83,5.10,10.63)
 const cross=[[-3.194,.012],[-4.06,.058],[-4.39,.058],[-6.43,.058],[-6.985,.058],[-9.585,.058]]
 strip(cross.map(([x,y])=>[x,5.48,y]),cross.map(([x,y])=>[x,10.34,y]),asphalt)
 const deck=[[-4.06,.117],[-4.39,.112],[-6.43,.112],[-6.985,.058]]
 strip(deck.map(([x,y])=>[x,-1.10,y]),deck.map(([x,y])=>[x,5.14,y]),0xafa9a0,2)
 strip(deck.map(([x,y])=>[x,5.14,y]),deck.map(([x])=>[x,5.48,.058]),0x9c968c,2)
 // The exposed end turns back into turf under the low eave.
 for(let i=1;i<deck.length;i++){
  const [u,y]=deck[i-1],[v,h]=deck[i]
  site.quad(pt(u,-1.1,-.009),pt(v,-1.1,-.009),pt(v,-1.1,h),pt(u,-1.1,y),0x837c71,88,0,false)
 }
 site.quad(pt(-4.06,-1.1,.117),pt(-4.06,5.14,.117),pt(-4.06,5.14,-.009),pt(-4.06,-1.1,-.009),0x857e74,88,0,false)
 const north=[[-9.585,5.48],[-10.74,5.38],[-11.97,5],[-13.51,4.1],[-15.45,2.91],
  [-17.05,2.41],[-24.57,1.71],[-29.83,1.66],[-31.56,1.91],[-32.9,2.64],[-33.97,3.83],[-34.36,5.41],[-34.6,8.41],[-35.17,14.74],[-35.05,15.92],[-34.69,16.31],[-30.67,16.67]]
 const south=[[-9.585,10.34],[-9.86,10.52],[-10.01,10.91],[-10.01,19.91],[-10.32,20.18],
  [-14.26,20.18],[-14.57,19.85],[-14.64,10.04],[-14.92,8.8],[-15.46,8.14],[-16.47,7.56],
  [-24.71,6.82],[-26.73,6.82],[-28.34,7.35],[-29.09,8.06],[-29.41,9.12],[-30.1,16.2]]
 // Shared slab triangulation, including the bend and the short loading
 // apron beside the building. The openings stay clear of upright kerbs.
 site.fill([...north,...south.slice().reverse()].map(([x,z])=>[...jwWorld(...base,x,z),x,z]),.058,asphalt,91,1)
 north[0].push(.286);north[1].push(.78)
 south[0].push(.286);south[1].push(.44);south[2].push(.66)
 const rim=[...north,...south.slice().reverse()]
 edge(rim,1,false,.61)
 edge([[-6.985,10.34,.286],[-6.42,10.34,.73],[-4.81,10.34,.73],[-4.16,10.34,.25]],1,false,.59)
 // Narrow shade strips get their own crowned turf and tree soil, set back
 // from both paving runs. Painted bases stop at the first branching point.
 function plane(x,z,h,r){
  const trunk=.53
  let last
  for(let i=0;i<=10;i++){
   const a=i*PI/5,dx=cos(a),dz=sin(a)
   const xy=(d,y)=>pt(x+dx*d,z+dz*d,y)
   const row=[xy(.43+.042*cos(3*a),.111),xy(.62+.035*cos(3*a),.098),xy(r,-.012)]
   if(last){
    site.tri(pt(x,z,.166),last[0],row[0],0x7c5238,91,5)
    for(let j=1;j<=2;j++)site.quad(last[j-1],last[j],row[j],row[j-1],0x88af50,91,6)
   }
   last=row
  }
  at(x,z,0,()=>{
   tree(0,0,h,.52,{trunk,planted:true,crown:.863})
   const size=Math.round(h*.084*4)*.25*trunk+.024
   B(0,0,.018,size,size,1.243,0xe1e0cf,6)
  },.093)
 }
 const saved=seed
 seed=330724
 group(()=>{
  reserve(...dot(-6.70,2.94),5.76,12.73,A)
  reserve(...dot(-12.31,12.71),4.59,14.86,A)
  reserve(...dot(-21.68,4.40),20.44,5.73,A)
  reserve(...dot(-32.11,10.15),6.2,12.48,A)
  plane(-5.46,11.61,8.68,1.03)
  plane(-13.11,1.36,10.83,2.32)
  plane(-21.74,-.59,11.33,2.11)
  plane(-30.10,-.75,9.82,2.10)
  // The line of blue cones and caution stripes lies along the building.
  const white=0xe8e4cc,cobalt=0x224e6b
  for(let i=0;i<4;i++){
   const x=-10.398,z=11.64+i*2.55
   B(x,z,.058,.346,.337,.044,0x303740)
   for(let j=0;j<6;j++){
    const size=.229-.03*j
    B(x,z,.102+j*.09,size,size,.09,j===2||j===4?white:cobalt)
   }
   if(i>0){
    overheadBar(x,z,.595,x,z-1.275,.383,.018,white)
    overheadBar(x,z-1.275,.383,x,z-2.55,.595,.018,white)
   }
  }
  const paint=0xe2d18a
  for(let d of duo)B(-13.48+d*.729,15.285,.059,.061,8.14,.007,paint,6)
  for(let i=0;i<7;i++)B(-13.48,11.89+i*1.14,.059,1.748,.087,.007,paint,6,0,.629)
  // Formed sheet over arched light-gauge hoops. Cantilevered posts
  // are set against the main road, leaving the pavement side open.
  const dark=0x465663,steel=0x7d8e9b,cap=0xc2ccd1
  const roof=[[-7.04,2.51],[-6.36,2.71],[-5.68,2.79],[-5.04,2.75],[-4.43,2.60],[-3.87,2.32]]
  for(let i=1;i<roof.length;i++){
   const [x,y]=roof[i-1],[u,h]=roof[i]
   B((x+u)*.5,2.01,(y+h)*.5-.026,hypot(x-u,y-h)+.012,6.32,.052,i%2?0xa7b8bf:0xacbdc7,-1,atan2(h-y,u-x))
   for(let j=-3;j<=3;j++)overheadBar(x,2.01+1.048*j,y-.003,u,2.01+1.048*j,h-.003,.065,j%3?steel:cap)
  }
  for(const [x,y] of [roof[0],roof[2],roof[5]])B(x,2.01,y-.118,.083,6.39,.134,dark,6)
  for(const z of [-.87,2.01,4.89]){
   B(-4.32,z,.111,.332,.33,.183,0x8c8981,6)
   B(-4.32,z,.288,.231,.228,.037,dark)
   B(-4.32,z,.316,.111,.126,2.159,steel,6)
   B(-4.32,z,.417,.119,.14,.28,dark)
   B(-4.32,z,1.057,.116,.137,.069,0xe9e6d2)
   overheadBar(-4.32,z,1.75,-5.34,z,2.417,.072,dark)
   overheadBar(-4.32,z,2.40,-6.98,z,2.407,.091,steel)
   for(const [x,y] of roof.slice(1,5))B(x,z,2.422,.037,.063,y-2.45,dark)
  }
  // Small return on the gutter and a downpipe behind the last post.
  B(-3.815,2.01,2.231,.035,6.37,.071,steel)
  B(-3.832,2.01,2.201,.134,6.37,.039,steel)
  B(-4.193,4.888,.127,.062,.065,1.887,steel)
  overheadBar(-4.193,4.888,2.011,-3.883,4.888,2.216,.065,steel)
  for(const y of [.438,.851])B(-4.32,2.01,y,.046,5.73,.042,steel)
  for(let i=0;i<7;i++){
   const z=-.454+.826*i
   for(const side of duo){
    const v=z+.092*side
    overheadBar(-4.91,v,.121,-4.49,v,.493,.026,steel)
    B(-4.49,v,.109,.027,.027,.391,steel)
   }
   B(-4.49,z,.481,.031,.212,.04,cap)
   if(i!==2&&i!==4)parkJW(-5.61+(i%3)*.046,z,.112,.023*(i-3),[1,2,3,7,8,5,4][i],false,-1,false)
  }
 })
 seed=saved
}


// Lane 2 looking south. Positive offsets are against Life Sciences.
// The cycle strip is the east extension of the sidewalk at 58 mm.
// The greenhouse lane is narrower than the laboratory streets. Put
// fixtures on the finished walk and leave the drop-off lane clear.
function jwGreenhouseCourts(site,car){
 const {pt,group}=jwPavedYard(site,834.822,425.4508,-44.142)
 const zinc=0xa0a7a4,dark=0x434948
 const saved=seed
 seed=67052
 group(()=>{
  const level=(u,v)=>site.level(...dot(u,v))
  function bollard(x,z){
   const y=level(x,z)-.006
   B(x,z,y,.184,.184,.071,0x555e61,6)
   B(x,z,y+.066,.108,.108,.741,0x747e82,6)
   B(x,z,y+.582,.124,.124,.105,0xe3bb5c,6)
   B(x,z,y+.778,.131,.131,.067,zinc,6)
  }
  for(const x of [-29.587,-22.681,-19.328,-12.591,-6.611])bollard(x,10.484)
  for(const x of [7.582,11.214])bollard(x,13.605)
  // Individual slotted galvanised gratings share one level datum.
  function drain(a,b,z){
   const cells=Math.round((b-a)/1.04),dx=(b-a)/cells
   for(let i=0;i<cells;i++){
    const u=a+dx*(i+.5)
    B(u,z,.05,dx-.006,.206,.013,dark,6)
    for(let j=-4;j<=4;j++)B(u+j*dx/9,z,.062,.039,.166,.009,0x888e90,6)
   }
   for(const side of duo)B((a+b)*.5,z+side*.094,.061,b-a,.023,.013,zinc,6)
  }
  drain(-30.084,-3.201,10.818)
  drain(7.389,11.426,12.804)
  for(const x of [-26.81,-24.136,-17.756,-14.757]){
   const z=9.841
   site.fill([[-.832,-.228],[-.691,-.328],[.697,-.328],[.832,-.24],
    [.832,.24],[.681,.331],[-.697,.331],[-.832,.232]].map(([u,v])=>dot(x+u,z+v)),
    .0608,0x9e9589,91,0,false)
   B(x,z,.464,1.724,.637,.065,0x667073,6)
   for(const side of duo){
    B(x+side*.716,z,.055,.062,.528,.416,dark,6)
    B(x,z+side*.29,.372,1.587,.035,.098,0x7a8587,6)
   }
   for(let i=-1;i<=1;i++){
    const u=x+.532*i,r=Math.cos(u*1.73)
    B(u,z,.519,.321,.319,.216,0x9e5938,6)
    B(u,z,.724,.364,.359,.062,0xbf7954,6)
    B(u,z,.779,.293,.292,.019,0x4c392d,6)
    B(u,z,.798,.072,.062,.239,0x586f42,6)
    B(u-.074,z,.87,.264,.247,.167,i?0x4f8a42:0x669c46,2)
    B(u+.095,z,.928,.211,.201,.194+.085*r,0x74a854,2)
   }
  }
  // The exposed soil slots stop at the middle block. No pots inside it.
  for(const x of [-24.15,-21.72,-19.29,-16.86,-14.43,-4.49,-2.28,.15]){
   const z=-7.346,w=x===-4.49?1.273:1.746
   B(x,z,-.012,w,1.016,.462,0x945f42,6)
   B(x,z,.448,w+.053,1.078,.09,0xb67851,6)
   B(x,z,.538,w-.127,.881,.043,0x584632,6)
   for(let j=-1;j<=1;j++){
    const u=x+j*w*.276
    B(u,z,.571,w*.314,.683,.345,0x45724c,2)
    B(u-.035,z,.861,w*.239,.537,.241+.111*cos(u*7.77),j?0x759a5e:0x8aa654,2)
   }
  }
  // The removed pots left two notches around the turning head. Reuse
  // the roadway vertices in world coordinates for a flush, tiled lip.
  const infill=[
   [833.66,415.86,4],[833.54,415.78,9],[832.39,416.9,9],[832.45,417.02,4],
   [831.94,417.58,4],[831.79,417.47,11],[831.51,417.77,15],[831.22,418.06,22],
   [830.93,418.35,31],[830.64,418.65,41],[830.98,418.97,30],[831.32,419.29,21],
   [831.69,418.94,4],[831.69,418.92],[831.68,418.93],[831.64,418.53],
   [831.71,418.06],[831.90,417.63],[831.93,417.60],[831.89,417.57,5.5],
   [831.90,417.56,5.5],[831.94,417.59],[832.46,417.02],[832.43,416.97,6],
   [832.44,416.96,6],[832.47,417.01],[833.64,415.87],[833.60,415.85,5.5],
   [833.61,415.84,5.5],[833.66,415.87]
  ].map(([x,z,h=4])=>[Math.fround(x),Math.fround(z),h*.001])
  // Follow the measured fall of the two kerb drops. A generic earcut
  // joins collinear survey points and produces near-vertical spikes.
  const paving=[
   [0,28,29],[0,1,28],[1,27,28],[1,2,27],[2,26,27],[2,24,26],[2,23,24],
   [2,3,23],[3,22,23],[3,4,22],[4,21,22],[4,20,21],[4,5,20],[5,19,20],
   [5,6,19],[6,17,19],[6,7,17],[7,16,17],[7,15,16],[7,10,15],[7,8,10],
   [8,9,10],[10,14,15],[10,11,14],[11,12,14],[12,13,14],[17,18,19],[24,25,26]
  ]
  for(const [i,j,k] of paving)site.tri(infill[i],infill[j],infill[k],0xc5bdae,91,0)
  // Ramp stripes and contact shadows follow the same triangulated
  // profile as the wearing surface. Wheels rest on either side of it.
  function ribbon(x,w,stations,color,kind,offset){
   let l,r
   for(const [v,s=1] of stations){
    const point=u=>pt(u,v,level(u,v)+offset)
    const a=point(x-s*w),b=point(x+s*w)
    if(l)site.quad(l,r,b,a,color,kind,1,false)
    l=a;r=b
   }
  }
  for(let j=0;j<=5;j++){
   const x=13.671+2.798*j
   ribbon(x,.043,[[-12.185],[-9.276],[-9.148],[-9.063],[-8.98],[-8.707],[-8.294],[-7.971]],0xefece4,88,.006)
   if(j===5)break
   const cx=x+1.399
   for(const side of duo){
    const u=cx+side*.676
    B(u,-11.969,.056,.586,.144,.117,dark,6)
    B(u,-11.958,.118,.287,.143,.069,0xeab957,6)
   }
   if(j===2||j===4)continue
   const z=j===3?-10.107:-10.146
   ribbon(cx,.91,[[z-2.033,.836],[z-1.713],[-9.312],[-9.187],[-9.105],[-9.013],[-8.723],[z+1.72],[z+2.032,.802]],0x54565a,91,.0039)
   at(cx,z,0,()=>car([0xd7d5ca,0x303133,0,0xb3bdc3][j],j===3?2:0,true),.058)
  }
  for(const [x,z,h,t] of [[-26.82,17.651,6.734,.356],[-15.078,17.849,5.391,.532],[-6.813,17.549,6.911,.327]]){
   at(x,z,0,()=>tree(0,0,h,t,{planted:true,trunk:.687,crown:.861,soil:.446}),level(x,z)-.045)
  }
 })
 seed=saved
}

function jwWestParking(site){
 const {sin,cos,PI,hypot,atan2}=Math
 const lane=jwSurvey.paths[2][2]
 function place(m,v,fn){
  for(let i=1;i<lane.length;i++){
   const [x,z]=lane[i-1],[u,w]=lane[i],l=hypot(u-x,w-z)
   if(m>l){m-=l;continue}
   const c=(u-x)/l,s=(w-z)/l
   at(x+m*c-v*s,z+m*s+v*c,-atan2(s,c),fn)
   return
  }
 }
 const asphalt=.003,deck=.058
 const saved=seed
 seed=340012
 // The first small hatch has a short, steep rear window and red
 // corner lamps. The other cars share its chassis and wheel mesh.
 function car(col,body,graded=false){
  const hatch=body===0,tall=body===2,plain=body===1
  const tyre=0x292c31,trim=0x393d42,sill=tint(col,.73),light=tint(col,1.067)
  const steel=0xb2b8b7,glass=tall?0x374953:hatch?0x364955:0x435565
  const start=boxes.length,roof=tall?1.589:hatch?1.434:1.351
  const belt=tall?.959:.905,front=1.315,tail=plain?-1.426:-1.917
  soft(0,0,1.985,4.372,0,1.65)
  // Thin polygon under each parked car restores the occlusion lost
  // where the raised asphalt covers the static terrain contact pass.
  if(!graded)site.fill([[-.758,-2.035],[.758,-2.035],[.916,-1.711],[.916,1.732],[.726,2.032],[-.726,2.032],[-.916,1.732],[-.916,-1.711]].map(([x,z])=>dot(x,z)),Y+.0018,0x54565a,91,1,false)
  B(0,0,.173,1.466,3.961,.391,tyre,6)
  B(0,0,.274,1.733,1.965,.39,col,6)
  B(0,0,.231,1.74,1.954,.057,sill,6)
  B(0,0,.62,1.752,4.018,belt-.62,col,6)
  B(0,0,belt-.055,1.724,4.015,.075,light,6)
  B(0,1.59,belt+.018,1.52,.714,.044,col,6)
  if(plain)B(0,-1.659,belt+.017,1.582,.667,.054,light,6)
  for(const a of duo){
   B(0,a*1.884,.294,1.671,.387,.373,col,6)
   B(0,a*2.069,.364,1.505,.094,.403,col,6)
   B(0,a*2.117,.357,1.113,.03,.084,sill,6)
   B(0,a*2.126,.526,.521,.027,.177,trim,6)
   B(0,a*2.148,.54,.459,.021,.145,0x305889,6)
   // A blue plate and two studs, without identifying numbers.
   for(const k of duo)B(k*.188,a*2.159,.64,.019,.009,.015,steel,6)
   for(const j of [-.158,-.051,.021,.083,.146])B(j,a*2.161,.579,.037,.007,.054,0xa9bfcb,6)
   for(const b of duo){
    B(a*.776,b*1.324,.295,.149,.738,.351,tyre,6)
    const gap=graded?site.level(...dot(a*.808,b*1.324))-Y:0
    at(a*.808,b*1.324,PI/2,()=>jwWheel(0,.329,.187,tint(col,.96),true,false),gap)
    for(let n=0;n<3;n++)B(a*.913,b*1.324,.307+gap,.39,.023,.043,0x99a5a8,overheadSteel,n*PI/3,PI/2)
    B(a*.924,b*1.324,.295+gap,.023,.071,.072,0xbfc4bf,6)
    B(a*.865,b*.566,belt-.14,.049,.181,.036,sill,6)
    B(a*.869,b*.566,belt-.123,.049,.163,.027,light,6)
    B(a*.827,b*1.821,.37,.079,.262,.26,col,6)
    // Fold the painted fender over the two shoulders of the tyre.
    for(let e of duo)B(a*.829,b*(1.324+e*.266),.569,.256,.078,.101,col,overheadSteel,-b*e*.783,-PI/2)
    B(a*.888,b*1.314,.702,.024,.27,.019,light,6)
   }
   B(a*.87,-.209,.326,.018,.016,belt-.335,sill,6)
   B(a*.877,-1.032,.649,.012,.021,belt-.654,sill,6)
   B(a*.88,.397,belt-.021,.017,1.061,.039,trim,6)
   B(a*.88,plain?-.74:-.989,belt-.021,.017,plain?1.221:1.711,.039,trim,6)
   B(a*.866,1.797,.556,.026,.141,.035,0xe0ac63,6)
   B(a*.616,2.099,.475,.191,.042,.063,0xdad5c8,6)
   B(a*.606,-2.097,.476,.169,.04,.045,0x8a2e2c,6)
   B(a*.823,-1.922,.691,.115,.23,.117,0x8a2e2c,6)
   B(a*.862,.739,belt+.025,.166,.078,.046,trim,6)
   B(a*.954,.798,belt+.059,.152,.166,.105,col,6)
   B(a*.954,.71,belt+.065,.111,.021,.079,glass,6)
   B(a*.581,2.065,.697,.428,.121,.132,0xe4e2cf,6)
   B(a*.642,2.128,.714,.219,.018,.034,0xffefd4,6)
   B(a*.602,-2.078,.692,.411,.105,.144,0x982934,6)
   B(a*.729,-2.05,.767,.193,.149,hatch?.131:.096,0xb43a36,6)
   B(a*.578,-2.138,.704,.17,.018,.03,0xe4c4af,6)
  }
  B(0,-2.119,.79,.825,.037,.047,steel,6)
  B(0,-2.125,.815,.077,.051,.075,0xc3c6c6,6)
  B(0,2.09,.443,.953,.055,.307,tyre,6)
  for(let k=0;k<3;k++)B(0,2.128,.447+k*.109,.79,.026,.019,0x747c7e,6)
  // Taper the roof, rear quarter window, pillars and windscreen in
  // matching small courses. The driver's side remains fully modelled.
  const count=6,h=(roof-belt-.015)/count
  const rise=h*count,rake=tall?.268:hatch?.375:.765,nose=tall?.678:.844
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,y=belt+.016+h*j
   const a=tail+rake*t,b=front-nose*t
   const w=.831-.139*t
   B(0,(a+b)*.5,y,2*w,b-a,h+.001,tint(glass,.879+.223*t),6)
   for(const e of duo){
    B(e*w*.97,a+.051,y,.086,.079+rake/count,h+.002,col,6)
    B(e*w*.977,b-.033,y,.088,nose/count+.041,h+.003,light,6)
    B(e*w,-.267,y,.023,.099,h+.002,trim,6)
    if(!plain)B(e*w,-1.188,y,.022,.08,h+.002,trim,6)
   }
  }
  // Raked panes sit flush with the pixel stepped A and C pillars.
  // A narrow dark seal and a slate highlight break the reflections.
  function pane(side,slope,bottom){
   const len=hypot(rise,slope),tilt=atan2(rise,slope)
   function band(t,n,w,key,offset=0){
    const z=bottom+side*(t*slope-slope/(2*count)-.006-offset)
    B(0,z,belt+.013+rise*t-.012,len*n,w,.024,key,overheadSteel,tilt,-side*PI/2)
   }
   band(.5,1,1.272,tint(glass,.968))
   band(.171,.337,1.378,tint(glass,.86),.005)
   band(.806,.226,1.262,tint(glass,1.22),.006)
   band(.951,.083,1.265,trim,.008)
   band(.027,.079,1.501,trim,.012)
   if(side<0){
    for(let u of [-.28,.28])B(u,bottom+.019,belt+.033,.522,.023,.038,tyre,6,0,-.074)
   }else if(!plain){
    for(const t of [.36,.61])band(t,.019,1.203,0x526777,.01)
    B(-.106,bottom+slope*(.087/rise-.5/count)-.029,belt+.084,.747,.036,.032,tyre,6,0,-.023)
   }
  }
  pane(1,rake,tail)
  pane(-1,nose,front)
  const r=tail+(tall?.263:hatch?.337:.698),f=front-(tall?.612:.763)
  B(0,(f+r)/2,roof-.016,1.472,f-r,.087,col,6)
  B(0,(f+r)/2,roof+.066,1.334,f-r-.187,.05,light,6)
  if(!plain){
   B(0,r-.041,roof-.019,1.385,.202,.07,col,6)
   B(0,r-.15,roof-.037,.369,.028,.036,0xb32c30,6)
  }
  if(tall)for(let e of duo)B(e*.598,(f+r)/2,roof+.103,.051,f-r-.348,.051,steel,6)
  const [x,z]=dot(0,0)
  current.rideBounds??=new Map()
  current.rideBounds.set(start,{end:boxes.length,o:{x,z,w:1.034,d:2.169,c:cos(A),s:sin(A),top:Y+roof+.157,base:Y+.098,kind:0,n:part}})
 }
 // The interrupted white line seen alongside the wheels finishes
 // before the stone court and resumes after the entrance.
 function paint(m,u){
  const joint=hypot(lane[1][0]-lane[0][0],lane[1][1]-lane[0][1])
  if(m<joint&&u>joint){paint(m,joint-.024);paint(joint+.024,u);return}
  place((m+u)/2,1.008,()=>B(0,0,.004,u-m,.074,.007,0xc9c6b8,6))
 }
 function divider(m){
  place(m,2.03,()=>B(0,0,.004,.074,1.968,.007,0xd4d0c1,6))
 }
 paint(13.375,42.664)
 paint(65.77,80.583)
 for(const m of [13.375,18.256,23.144,28.036,32.943,37.777,42.664,65.77,70.705,75.644,80.583])divider(m)
 for(const [m,v,a,c,k] of [[15.934,2.104,.23,0xa9a9aa,0],[20.626,2.088,-.71,0xecece8,1],
  [25.526,2.161,.14,0x686d75,1],[30.479,2.106,-.52,0x858b8e,2],
  [35.37,2.119,.41,0xc6c8c7,1],[40.193,2.144,-.16,0xedece4,0],
  [68.147,2.09,-.16,0x565860,1],[73.166,2.137,.63,0xaba7a3,1]]){
  place(m,v,()=>at(0,0,PI*.5+a*rad,()=>car(c,k),asphalt))
 }
 // A single rubber cone protects the rear corner of the silver hatch.
 place(12.749,2.719,()=>{
  B(0,0,.004,.36,.357,.062,0x333740,6)
  for(let k=0;k<7;k++){
   const d=.251-.026*k
   B(0,0,.064+.079*k,d,d,.081,k===2||k===3?0xd6d6c6:0x2e4b50,6)
  }
  for(const a of duo)B(a*.031,0,.617,.014,.047,.074,0x353c41,6)
  B(0,0,.683,.07,.047,.019,0x353c41,6)
 })
 // Whitewashed plane trees on both sides. The measured mature trunks
 // stay in place, including the tree well where the walk narrows.
 function wash(t,r,a=0){
  const [x,z,,,,w]=t,y=site.level(x,z)
  if(r>.36&&r>w*.76&&site.cover(x,z,r)>=0){
   const rim=[],soil=[],root=[]
   for(let i=0;i<10;i++){
    const q=i*.2*PI+x,d=r*(.886+.112*sin(i*31.2+z)),u=cos(q)*d,k=sin(q)*d
    rim.push([x+u,z+k,site.level(x+u,z+k)-.007])
    soil.push([x+u*.82,z+k*.82,y+.056+.022*sin(x+i)])
    root.push([x+u*.56,z+k*.56,y+.119])
   }
   for(let i=0;i<10;i++){
    const j=(i+1)%10
    site.quad(rim[i],rim[j],soil[j],soil[i],i%3?0x849050:0x958051,91,6)
    site.tri(soil[i],soil[j],[x,z,y+.156],i%3?0x72533a:0x826647,88,0)
   }
   for(let i of [0,4,7]){
    const [u,k,p]=root[i],d=soil[i]
    overheadBar(x,z,y+.247,u,k,p,.104,0x674836)
    overheadBar(u,k,p,d[0],d[1],d[2],.074,0x755337)
   }
  }
  const top=1.171+.068*sin(x+z)
  B(x,z,y-.012,w+.023,w+.023,top,0xe5e4d9,87,0,a)
  B(x,z,y+top-.013,w+.018,w+.018,.049,0xdad8cb,87,0,a)
  B(x,z,y+.004,w+.027,w+.027,.128,0xb7ad98,87,0,a)
  at(x,z,a,()=>{
   const d=.094*sin(x)
   B(w/2+.006,d,y+top+.031,.008,w*.414,.031,0xdad9c7,87)
   B(-w/2-.005,-d,y+top+.03,.008,w*.36,.052,0xe5e3d6,87)
  })
 }
 const old=current.groveTrees||[]
 for(const [m,v] of [[24.15,6.27],[24.15,-6.17],[33.81,6.59],[62.79,6.26],
   [70.21,8.91],[77.05,-7.65],[82.11,-6.25],[82.11,6.34],[91.77,6.1]]){
  let x,z
  place(m,v,()=>{[x,z]=dot(0,0)})
  const t=old.find(t=>Math.abs(t[0]-x)<.12&&Math.abs(t[1]-z)<.12)
  if(t)wash(t,Math.min(.794,7.038-Math.abs(v)))
 }
 for(const [m,v,h] of [[17.81,5.26,10.63],[32.24,-5.76,11.32],[16.57,-5.45,9.68],
   [42.15,-5.57,10.28],[48.14,-5.58,10.68],[62.63,-5.486,10.92],
   [70.54,-5.52,11.17],[67.48,5.238,9.39],[76.63,5.455,10.83]]){
  let t
  place(m,v,()=>{
   const [x,z]=dot(0,0)
   if(site.cover(x,z,.56)<0||old.some(r=>hypot(x-r[0],z-r[1])<3.49))return
   at(0,0,0,()=>tree(0,0,h,.365+.092*sin(m),{planted:true,crown:.851,trunk:.484}),site.level(x,z)-.034)
   t=[old[old.length-1],Math.min(.794,7.038-Math.abs(v)),A]
  })
  if(t)wash(...t)
 }
 // The bend from the apartments to the animal centre. Several of the
 // whitewashed planes already sit in tree wells in the footway mesh.
 for(const [u,v,r,stake] of [
  [972.76,339.70,0],[979.54,330.89,.49],[984.43,322.07,.638,1],
  [989.19,311.76,0],[991.71,301.49,.627,1],[993.65,272.3,0],
  [975.52,308.08,0],[977.06,299.46,.452],[978.82,289.59,0],[979.53,270.98,.55]
 ]){
  const t=old.find(p=>hypot(p[0]-u,p[1]-v)<.043)
  if(!t)continue
  wash(t,r)
  if(!stake)continue
  const [x,z,,,,w]=t,y=site.level(x,z),wood=0x896a4c
  B(x,z,y+1.524,w+.085,w+.085,.096,0x524b42,6)
  for(let i=0;i<3;i++){
   const a=.26+i*PI*2/3,dx=cos(a),dz=sin(a)
   const x1=x+.775*dx,z1=z+.775*dz
   overheadBar(x1,z1,site.level(x1,z1)-.027,x+w*.52*dx,z+w*.52*dz,y+1.565,.064,wood)
  }
 }
 // Short roadside mast with two pale heads, between the limewashed trees.
 place(66.237,-5.118,()=>{
  const [x,z]=dot(0,0),y=site.level(x,z),enamel=0xd0d0c5
  B(0,0,y-.027,.31,.29,.123,0x9f9d8f,6)
  B(0,0,y+.084,.15,.15,.433,0xbcbeb7,6)
  B(0,0,y+.49,.096,.097,3.081,enamel,6)
  B(0,0,y+3.519,.109,.114,.873,0xd8d6cc,6)
  B(0,.446,y+4.108,.086,1.046,.092,0xb9bbb7,6)
  overheadBar(0,0,y+3.881,0,.776,y+4.122,.038,0xb0b0a4)
  for(let j of duo){
   const z=.581+j*.313
   B(0,z,y+4.18,.049,.073,.126,0x7a827e,6)
   B(0,z,y+4.289,.32,.149,.142,enamel,overheadSteel,-j*.134)
   B(j*.16,z,y+4.285,.035,.12,.102,0x434948,6)
   B(-j*.029,z,y+4.428,.34,.164,.027,0xb8bcb8,overheadSteel,-j*.134)
  }
 })
 // Separate clusters, with breaks at the old tree well and the turns.
 // Do not place bikes if a build has no corresponding hard standing.
 for(const [start,end,ids] of [
  [59.18,65.12,[17,2,0,3,0,1,3,11]],
  [67.33,74.61,[5,7,21,10,2,3,0,3,2]],
  [78.25,82.893,[17,13,9,7,19,3,0]]
 ]){
  for(let j=0;j<ids.length;j++){
   const m=start+(end-start)*j/(ids.length-1)+.037*sin(start+j*13)
   const v=-10.684+.08*sin(m*19.12)
   place(m,v,()=>{
    const [x,z]=dot(0,0)
    if(Math.abs(site.level(x,z)-deck)>.002)return
    const a=(j%4===3?-.5:.5)*PI+.106*sin(3.35*m)
    const k=ids[j],motor=k>=7
    parkJW(0,0,deck,a,k,motor,k===19?2:k===21?0:-1,false)
   })
  }
 }
 jwInsetParking(site,car)
 jwGreenhouseCourts(site,car)
 seed=saved
}

// Doors and footways approach the road at an angle. Ease only the
// stones on the entrance side. Keep the curb opposite uninterrupted.
function jwCourtOpenings(site){
 const {mouth}=jwPavedYard(site,0,0,0)
 // A final narrow granite course closes the gap below the entrance step.
 // The apron itself turns with the street at the west ends of these rows.
 for(const [x,z,d,y,s=0] of [
  [281.425,786.79,.11,.059],[296.185,786.79,.11,.059],
  [343.07,788.306,.116,.059],[360.155,788.306,.116,.059],
  [241.743,849.67,.111,.046,-.00354],[259.767,817.665,.022,.04,-.003],
  [256.503,849.67,.144,.009],[274.527,817.665,.245,.009]
 ]){
  const p=(u,v)=>[x+u,z+v,y+u*s,u,v]
  site.quad(p(-1.913,-d),p(-1.913,.019),p(1.913,.019),p(1.913,-d),0xb4aca0,89,3)
 }
 for(const [left,right] of [[278,287.1],[292.18,302.45],[310.82,314.115],[317.28,320.735],[325.823,334.366]])
  mouth(192,left,right,777.44,780.836)
 for(const x of [426.335,442.935,455.45]){
  mouth(188,x-1.113,x+1.113,852,853)
  mouth(185,x-1.113,x+1.113,860,861)
 }
 // Recessed stone under the two apron returns. Keep the underlay out of
 // the coverage test: the existing shoulder determines the visible seam.
 for(const [a,b] of [[415.65,420.075],[425.57,428.41]]){
  const u=(x,z,y)=>[x,z,y,x,z]
  site.quad(u(a,867.202,.0019),u(b,867.202,.0019),u(b,868.548,.042),u(a,868.548,.042),0xbab4a9,91,0,false)
 }
 mouth(193,256.812,264.632,810.528,814.58)
 mouth(194,236.553,243.547,842.728,845.839)
 mouth(211,703.633,706.939,839.714,842.265)
 mouth(149,816.44,826.55,1093.065,1105.627)
 mouth(8,1147.12,1152.78,478.504,481.03)
 // Short returns at footpaths perpendicular to the road and the door axes.
 // [survey lane, centre of the lowered section, half span in plan]
 for(const [lane,x,z,r] of [
  [3,1213.811,402.037,1.591],[8,1154.6,470.603,1.58],[11,874.977,668.896,1.468],
  [12,833.301,694.602,1.084],[48,946.448,299.588,1.255],[48,950.099,296.43,1.261],
  [48,968.887,316.807,1.015],[48,971.225,312.627,1.044],[61,1057.483,328.85,1.31],
  [62,1212.262,328.43,1.129],[71,1204.763,498.355,1.262],[71,1204.896,491.107,1.172],
  [96,1022.944,286.411,1.207],[103,833.084,453.468,0.991],[106,870.94,477.538,1.242],
  [119,828.38,585.663,1.387],[119,836.107,585.233,0.991],[120,868.323,543.606,0.88],
  [120,869.599,552.473,1.316],[126,765.575,888.685,1.527],[128,721.984,929.162,0.996],
  [141,764.612,896.948,1.132],[161,911.32,933.603,1.388],[161,925.209,928.885,1.522],
  [180,373.894,918.235,1.47],[182,288.052,866.433,2.161],[185,422.825,867.216,3.03],
  [187,387.109,831.637,1.315],[187,392.191,831.707,1.265],[187,398.146,831.862,1.265],
  [187,404.913,831.828,1.315],[191,318.458,803.162,1.213],[191,318.606,789.814,1.119],
  [191,324.972,802.666,1.213],[191,325.188,790.228,1.081],[192,304.47,779.36,1.413],
  [192,343.073,786.363,1.593],[193,260.34,816.783,1.373],[194,241.528,848.442,1.913],
  [195,278.339,862.008,1.517]
 ])mouth(lane,x-r,x+r,z-r,z+r)
}

// Low light wells at the windows and two beds outside the rear stairs.
function jwLawReturns(site){
 const saved=seed
 seed=218806
 const {group}=jwPavedYard(site,918,642,-57.892)
 group(()=>{
  for(const s of duo){
   const x=45.607*s
   for(let i=0;i<5;i++){
    const v=-46.514-i*2.378
    B(x,v,.014,.312,2.372,.296,0x896955,12)
    B(x,v,.31,.343,2.374,.083,0xbf9e80,6)
    B(45.158*s,v,.069,.586,2.37,.037,0x4a423d,6)
    for(let j=0;j<9;j++)B(45.158*s,v-.934+j*.233,.104,.542,.043,.039,0x79736b,6)
    for(const t of [0,1]){
     const z=v-1.16+t*1.19
     B(x,z,.39,.053,.051,.682,0x494a46)
     B(x,z,.389,.116,.108,.083,0x36363b,6)
    }
   }
   for(const y of [.683,1.058])B(x,-51.269,y,.062,11.894,.055,0x494841,6)
   for(const u of [32.47,36.02,39.67]){
    const z=-83.107+.186*cos(u)
    const [a,b]=dot(u*s,z)
    if(site.cover(a,b,.71)<0)continue
    at(u*s,z,0,()=>tree(0,0,5.98+.855*cos(u*2.05),.217,
     {planted:true,trunk:.592,crown:.768}),site.level(a,b)-.02)
   }
   for(let j=0;j<12;j++){
    const x=(30.399+j*1.061)*s,z=-84.144+sin(j*.884)*.232
    const [a,b]=dot(x,z)
    if(site.cover(a,b,.349)<0)continue
    jwBoxwood(x,z,site.level(a,b)-.052,.615,.52+.123*cos(2.31*j),j%3?0x4b6e37:0x648145)
   }
  }
 })
 seed=saved
}

// Animal centre. The small west porch opens onto a turn at the top
// of the ramp. Follow the annex wall, then turn out onto the drive.
function jwAnimalApproach(site){
 const {pt,pave,mouth,edge,group}=jwPavedYard(site,1024.364,267.909,24.141)
 const road=0x8a8b8a,granite=0xc7c0ae,metal=0x939a98
 // Replace the flat pad between the end of the parking and the steps.
 // Follow the outside of the existing apron on the left of the doors.
 const apron=[[-4.407,6.807],[-3.746,5.941],[5.31,6.07],[11.458,6.088],[11.466,5.147],
  [13.389,5.141],[13.389,9.009],[15.68,9.019],[15.68,16.119],[12.65,16.119],
  [12.995,12.403],[13.289,12.105],[13.601,11.544],[13.786,10.934],[13.789,10.267],
  [13.623,9.657],[13.282,9.08],[12.748,8.565],[12.487,8.187],[11.898,7.608],
  [11.158,7.212],[10.362,7.021],[9.541,7.053],[8.748,7.297],[8.148,7.65],
  [4.86,7.202],[.407,6.945],[-4.024,6.957]]
 site.fill(apron.map(([u,v])=>pt(u,v).slice(0,2)),.005,road,91,1)
 mouth(96,12.254,14.319,8.783,18.089)
 const a=13.532,b=15.651,rail=15.218,top=10.467,foot=16.115
 const y=z=>.318-.26*(z-top)/(foot-top)
 function face(q,r,s,t,c,k=91,v=2,solid=true){
  if(k!==89)return site.quad(pt(...q),pt(...r),pt(...s),pt(...t),c,k,v,solid)
  const axis=q[0]===s[0]?1:0
  const cut=p=>pt(...p,p[axis]/1.016,.14)
  site.quad(cut(q),cut(r),cut(s),cut(t),c,k,v,false)
 }
 // A narrow strip of edging fills the joint between the old footway
 // and the loading kerb. Drop it to drive level where the kerb ends.
 let prior
 for(const [u,v,y,x,w,h] of [
  [-4.979,2.854,.053,-4.995,2.876,.118],[-4.609,2.851,.053,-4.698,2.986,.118],
  [-4.342,2.851,.052,-4.589,3.139,.121],[-4.334,3.202,.052,-4.517,3.236,.121],[-4.085,3.499,.04,-4.45,3.399,.119],
  [-4.01,3.649,.046,-4.417,3.642,.102],[-3.949,3.899,.056,-4.411,3.916,.106],
  [-3.946,5.211,.054,-4.389,5.216,.106],[-3.946,5.676,.048,-4.38,5.801,.106],
  [-3.802,6.028,.056,-4.378,6.439,.12],[-3.64,6.103,.056,-4.266,6.662,.12],
  [-3.45,6.179,.064,-3.997,6.766,.12],[-3.31,6.18,.064,-3.336,6.76,.115],
  [.482,6.184,.063,.492,6.744,.106],[1.58,6.184,.065,1.58,6.807,.107],
  [3.385,6.183,.075,3.385,6.913,.107],[4.708,6.186,.081,4.78,6.998,.107],
  [4.994,6.273,.076,5,7.026,.107],[5.325,6.359,.075,5.332,7.072,.107],
  [5.812,6.359,.08,5.826,7.14,.104],[6.3,6.359,.084,6.35,7.207,.094],
  [6.761,6.359,.09,6.818,7.272,.06],[7.232,6.36,.092,7.265,7.335,.026],
  [7.72,6.36,.094,7.554,7.397,.003],[8.19,6.36,.088,7.763,7.389,.004],
  [8.671,6.36,.072,8.263,7.164,.004],[9.144,6.36,.054,8.77,6.736,.004],
  [9.601,6.36,.048,9.344,6.374,.004]
 ]){
  const p=pt(u,v,y).slice(0,3),q=pt(x,w,h).slice(0,3)
  if(prior)site.quad(prior[0],prior[1],q,p,0xc5bdae,91,0)
  prior=[p,q]
 }
 // The lowered edge runs across the whole bottom landing. The last
 // face follows the kerb as it starts to rise on the garden side.
 const row=[[12.669,12.642,.006],[13.277,13.277,.032],[a,a,.058],[b,b,.058]]
 for(let i=1;i<row.length;i++){
  const [u,x,h]=row[i-1],[v,z,H]=row[i]
  face([u,foot,h],[x,17.825,h],[z,17.825,H],[v,foot,H],granite,91,0)
  face([x,17.825,h],[x,17.825,-.007],[z,17.825,-.007],[z,17.825,H],0x968f83,89,1,false)
  if(i<row.length-1)face([u,foot,h],[v,foot,H],[v,foot,.003],[u,foot,.003],0x978e7e,89,1,false)
 }
 // The return fits between the support at 11.9 and the door sill.
 pave([[12.702,8.951],[13.434,8.951],[13.434,9.521],[b,9.521],
  [b,top],[12.702,top]],0xbab4a7,2,.318)
 // Same gradient for the side plates, deck and handrails. The walking
 // triangles share both end heights with their adjoining landings.
 face([a,top,.318],[a,foot,.058],[b,foot,.058],[b,top,.318],0xbcb4a1,91,2)
 const side=0x928979
 face([12.702,8.951,.318],[12.702,8.951,-.003],[12.702,top,-.003],[12.702,top,.318],side,89,1,false)
 face([12.702,top,.318],[12.702,top,-.003],[a,top,-.003],[a,top,.318],side,89,1,false)
 face([a,top,.318],[a,top,-.003],[a,foot,-.003],[a,foot,.058],side,89,1,false)
 for(const u of [a+.041,rail]){
  face([u-.031,top,.322],[u-.031,foot,.062],[u+.031,foot,.062],[u+.031,top,.322],metal,6,0,false)
 }
 group(()=>{
  for(const u of [a+.041,rail]){
   const z0=u===rail?9.621:top
   for(let k=0;k<7;k++){
    const z=z0+(foot-.124-z0)*k/6,h=Math.min(y(z),.318)
    B(u,z,h,.106,.118,.027,metal,6)
    B(u,z,h+.015,.051,.051,1.046,0xa8b0af,74)
   }
   for(const h of [.669,1.058]){
    if(z0<top)overheadBar(u,z0,.318+h,u,top,.318+h,.052,metal)
    overheadBar(u,top,.318+h,u,foot-.081,y(foot-.081)+h,.052,metal)
   }
  }
  // Return the handrails across the free edge of the top landing,
  // leaving the turn at the stair open.
  B(12.757,top,.316,.065,.065,1.064,metal,74)
  for(const h of [.987,1.376])overheadBar(12.757,top,h,a+.041,top,h,.054,metal)
 })
 // Rear lane of the animal centre. Leave the three short paved paths,
 // the forecourt opposite and the two gaps at the side lane open.
 function rear(nodes){
  const ps=[],rim=[]
  for(let i=0;i<nodes.length;i++){
   const a=nodes[i],b=nodes[i+1]
   ps.push(a)
   if(!b)break
   const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.24)
   for(let j=1;j<n;j++)ps.push(a.map((v,k)=>v+(b[k]-v)*j/n))
  }
  edge(ps,1,false,0,rim)
  let prev
  for(let j=0;j<ps.length;j++){
   const [x,z,t,u,v,end]=ps[j],p=rim[j],q=pt(u,v,end).slice(0,3)
   const row=[p],l=Math.hypot(u-x,v-z)
   for(const f of [.34,.73]){
    const a=Math.sin(Math.PI*f)*(.019+.013*Math.sin(1.72*x+.846*z))
    const h=(1-f)*p[2]+f*end+a*Math.min(1,l*.57,t*2)
    row.push([p[0]*(1-f)+q[0]*f,p[1]*(1-f)+q[1]*f,h])
   }
   row.push(q)
   if(prev)for(let k=1;k<row.length;k++)
    site.quad(prev[k-1],prev[k],row[k],row[k-1],0x89ae51,91,6)
   prev=row
  }
 }
 // A shallower joint at each of the flagstone landings follows the wall.
 const bank=(x,z,t=.654,u=x,h=.038)=>[x,z,t,u,-18.57,h]
 rear([bank(-33.867,-22.487,.032,-33.35,-.009),bank(-32.982,-22.491,.654,-32.79,-.009),
  bank(-30.638,-22.503,.654,-30.5,-.009),bank(-29.663,-22.469),
  bank(-27.521,-22.394),bank(-26.629,-22.364,.035,-26.49,-.006)])
 rear([bank(-24.022,-22.272,.036,-23.726,-.008),bank(-23.077,-22.237),
  bank(-18.732,-22.077),bank(-17.879,-22.047,.029,-17.87,-.004)])
 rear([bank(-15.54,-21.966,.027,-15.54,-.006),bank(-14.716,-21.939),
  bank(-11.174,-21.813),bank(13.774,-21.626),bank(14.616,-21.62,.03,14.616,-.006)])
 const flank=(x,z,h=.654,u=29.84,v=z,y=.035)=>[x,z,h,u,v,y]
 rear([bank(16.831,-21.604,.031,16.835,-.004),bank(17.671,-21.598),
  bank(26.176,-21.534),bank(29.965,-21.271,.654,29.017),bank(30.489,-21.101,.654,29.271),
  bank(30.778,-20.795,.654,29.49),bank(31.005,-20.218,.654,29.666),
  bank(31.067,-19.25,.654,29.84),flank(31.064,-18.272),flank(31.008,-.567),
  flank(31.005,.102,.654,30.054),flank(30.945,18.896,.654,30.054),
  flank(30.941,20.161,.654,30.222,20.161,-.008),
  flank(30.935,22.882,.654,30.222,22.882,-.008),
  flank(30.932,23.731,.046,30.438,23.603,-.009)])
 // The other side returns to the diagonal footway before the bend.
 const apronRim=[]
 edge([[35.272,22.228,.052],[35.27,23.064,.648],[35.262,25.873,.648],[35.258,26.459,.076]],-1,false,0,apronRim)
 const shoulderBack=[[35.99,22.652],[35.985,23.158],[35.972,25.868],[35.969,26.45]]
 for(let j=1;j<apronRim.length;j++){
  const back=i=>pt(...shoulderBack[i],-.009).slice(0,3)
  site.quad(apronRim[j-1],back(j-1),back(j),apronRim[j],0x89ae51,91,6)
 }
 edge([[-34.318,-26.825,.047],[-33.514,-26.829,.657],[-30.607,-26.842,.657],
  [-29.524,-26.802,.657],[-28.685,-26.769,.045]],-1,false,.79)
 // Two short mitred stones meet the last lowered courses of the
 // main road at their outer and inner arrises. Keep the gutter clear.
 function toe(rows,side){
  const face=(a,b,c,d,color,k)=>side>0?site.quad(a,b,c,d,color,89,k,false):site.quad(d,c,b,a,color,89,k,false)
  let prev,m=.004
  for(const [x,z,u,v,h] of rows){
   if(prev)m+=Math.hypot(x-prev[4],z-prev[5])/1.016
   const p=pt(x,z,h,m,0),q=pt(u,v,h,m,.17),b=pt(x,z,-.004,m,0),r=pt(u,v,-.004,m,.17)
   if(prev){
    const [P,Q,B,R]=prev
    face(B,b,p,P,0x918978,1)
    site.quad(P,p,q,Q,0xc2bba9,89,3)
    face(Q,q,r,R,0x978e7d,4)
   }
   prev=[p,q,b,r,x,z]
  }
 }
 toe([[30.932,23.731,30.766,23.73,.0211],[30.931,23.956,30.749,23.806,.018],
  [30.88,24.069,30.717,23.844,.016],[30.814,24.091,30.682,23.84,.013],
  [30.5628,23.9842,30.6374,23.8203,.007]],-1)
 toe([[35.258,26.459,35.424,26.46,.0257],[35.258,26.535,35.436,26.519,.02],
  [35.292,26.641,35.467,26.579,.015],[35.335,26.713,35.505,26.626,.012],
  [35.4454,26.7983,35.5557,26.6557,.007]],1)
 // Iron covers sit on the asphalt, outside the three footway splays.
 for(const [x,z] of [[33.149,11.315],[-30.417,-24.819]]){
  const point=(a,r,h)=>pt(x+Math.cos(a)*r,z+Math.sin(a)*r,h)
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,b=a+Math.PI/8
   site.quad(point(a,.421,.006),point(b,.421,.006),point(b,.359,.009),point(a,.359,.009),0x5d5b54,6,0,false)
   site.tri(point(a,.359,.009),point(b,.359,.009),pt(x,z,.009),0x383b3d,6,0,false)
  }
  for(let j=-5;j<=5;j++){
   const u=x+.06*j,r=.954*Math.sqrt(.115-.0036*j*j)
   site.quad(pt(u-.014,z-r,.011),pt(u+.014,z-r,.011),pt(u+.014,z+r,.011),pt(u-.014,z+r,.011),0x696965,6,0,false)
  }
 }
 // A grout margin follows the outside of the 14 cm rim of path 99.
 // The rounded paving and its raised stones stay completely exposed.
 const reveal=[[-26.677,-20.985],[-26.677,-19.515],[-23.775,-19.515],
  [-23.775,-20.985],[-23.834,-20.985],[-23.857,-20.726],[-24.067,-20.264],
  [-24.57,-19.821],[-25.178,-19.669],[-25.543,-19.705],[-25.916,-19.855],
  [-26.242,-20.122],[-26.451,-20.424],[-26.612,-20.985]]
 site.fill(reveal.map(([u,v])=>pt(u,v).slice(0,2)),.096,0xa99e8f,91,2)
 // A narrow grass median separates the inner and outer service lanes.
 // The plinth and fence finish before the two drive-through openings.
 const strip=[[35.29,14.086],[35.393,-19.313],[35.316,-20.575],[35.394,-20.786],
  [35.969,-20.941],[36.262,-20.919],[36.464,-20.736],[36.819,-20.018],
  [37.066,-19.077],[37.246,-16.571],[37.15,-8.375],[37.522,5.463],
  [37.481,8.111],[37.26,10.698],[37.063,11.871],[36.405,14.073],
  [36.3,14.229],[35.971,14.278],[35.446,14.256]]
 pave(strip,0x85a653,6,.097)
 edge(strip.map(([x,z])=>[x,z,.646]),1,true,0)
 // The narrow verge belongs to the service lane, not the walking
 // route around the nose. Ease the two ends down to the paving.
 const shoulder=[[-7.734,-26.125,.04],[-6.85,-26.119],[26.409,-25.865],[30.547,-25.582],
  [31.089,-25.474],[32.382,-25.035],[32.856,-24.808],[33.356,-24.376],[35.194,-24.893],
  [35.864,-24.963],[37.667,-24.806],[38.077,-24.627],[38.45,-24.356],
  [39.455,-23.436],[39.896,-22.844],[40.506,-21.605],[40.655,-21.222],
  [41.05,-19.535],[41.253,-16.612],[41.168,-8.366],[41.531,5.476],
  [41.484,8.379],[41.231,11.287],[40.999,12.652],[40.156,15.539],
  [39.861,16.154],[39.067,17.244],[38.71,17.624],[38.269,17.888],
  [37.778,18.042],[36.434,18.271],[35.283,18.263],[35.282,19.127,.407],[35.282,19.454,.049]]
 edge(shoulder.map(([u,v,h=.672])=>[u,v,h]),-1,false,.769)
 group(()=>{
  const x=36.042
  for(let i=0;i<=6;i++){
   const z=-20.251+i*5.486
   B(x,z,.09,.178,.178,2.057,0x736962,74)
   B(x,z,2.147,.201,.201,.035,metal,6)
   if(i===6)break
   B(x,z+2.743,.091,.143,5.481,.576,0xbbae99,12)
   B(x,z+2.743,.665,.192,5.481,.041,0xd3ccb9,6)
   for(const h of [.708,1.951])B(x,z+2.743,h,.065,5.484,.057,0x363b3b,6)
   for(let j=1;j<=20;j++)B(x,z+5.486*j/21,.717,.049,.045,1.297,0x414444,6)
  }
 })
 // Keep the bike row clear of the last car slot and the corner column.
 // Heights along the yellow lines follow the survey's sloping pavers.
 group(()=>{
  const ground=(u,v)=>site.level(...dot(u,v))
  const line=(u,v)=>pt(u,v,ground(u,v)+.004)
  const paint=0xd4bd77
  let tail
  for(let j=0;j<=13;j++){
   const u=-3.526+.784*j,v=5.923
   const p=line(u,v),q=line(u,v-.057)
   if(tail)site.quad(tail[0],tail[1],q,p,paint,6,0,false)
   tail=[p,q]
   for(const w of [3.83,4.842])
    site.quad(line(u-.022,w),line(u-.022,w+1.012),line(u+.022,w+1.012),line(u+.022,w),paint,6,0,false)
   if(j===13)break
   const x=u+.392+.041*Math.cos(j*2.17),z=4.765+.154*Math.sin(j*4.511)
   const a=(j%4===1?268+4*Math.cos(j):91+5*Math.sin(j*2))*jwDegree
   const y=.5*(ground(x+.525*Math.cos(a),z+.525*Math.sin(a))+ground(x-.525*Math.cos(a),z-.525*Math.sin(a)))
   parkJW(x,z,y,-a,2+j*7,j!==5,j%3===1?-1:(j+1)%4,true)
  }
  const x=-4.142,z=3.414
  B(x,z,.015,.099,.099,2.694,metal,74)
  B(x,z,.044,.189,.188,.11,0x8a8c85)
  B(x,z+.063,2.173,.571,.065,.631,0xeeede7,6)
  B(x,z+.102,2.193,.53,.021,.59,0x286495,6)
  lettering(x,z+.134,2.488,'P',.42,.497,0xf5f4ea)
  B(x,z+.063,1.949,.565,.057,.177,0xd6d3c8)
 })
}

// Interdisciplinary I. From the north arch to the threshold of the
// existing return drive, all paving, tread heights and planting share
// the building axes. The north and south aprons outside remain intact.
function jwFirstCourt(site){
 const {cos,sin,PI,min,max,hypot}=Math
 const X=1156.137,Z=516.823,A=-7.073
 const {pt,group}=jwPavedYard(site,X,Z,A)
 const level=(u,v)=>site.level(...pt(u,v))
 const stone=0xc5bdae,cream=0xd4cebd,skirt=0x857b6b
 const r=3.802,z0=3.628,mouth=-7.332,step=15.686
 const hw=r/2,axis=1.751,park=3.581,end=-3.417
 function tile(a,b,c,d,col=cream,k=0,world=false){
  const p=q=>world?pt(...q).slice(0,3):pt(...q)
  site.quad(p(a),p(b),p(c),p(d),col,91,k)
 }
 function slab(l,t,h,b,y,Y=y,col=stone){
  tile([l,t,y],[h,t,y],[h,b,Y],[l,b,Y],col,0,true)
 }
 function rim(a,b,y,Y=y,side=1){
  if(side<0)return rim(b,a,Y,y)
  const d=-.004
  const p=pt(...a,y,.18,.14),q=pt(...b,Y,.18+hypot(a[0]-b[0],a[1]-b[1]),.14)
  const f=pt(...a,d,.18,.14),g=pt(...b,d,q[3],.14)
  site.quad(p,q,g,f,skirt,89,1,false)
 }
 function inlay(l,t,h,b,y,col){
  site.quad(pt(l,t,y),pt(l,b,y),pt(h,b,y),pt(h,t,y),col,6,0,false)
 }
 // Keep the two strips of measured paving under the side arches. Join
 // their inside edges and run transverse stone courses to the courtyard.
 tile([-2.826,-25.793,.062],[2.826,-25.823,.062],[2.826,-15.683,.063],[-2.826,-15.683,.063],stone,0,true)
 slab(-3.091,-15.689,3.091,-9.777,.064,.064)
 slab(-8.238,-9.778,8.238,-9.294,.065,.065)
 slab(-10.668,-9.294,10.668,mouth,.065,.065)
 for(const s of [-1,1]){
  for(const u of [2.765,7.139])inlay(s*u-.043,-23.716,s*u+.043,u>3?-12.206:-15.934,.069,0x897968)
  for(const z of [-23.716,-15.934,-12.206,-8.199])
   inlay(0,z-.063,s*7.182,z+.063,.071,0x877966)
  const x=2.716*s
  inlay(x-.255,-24.093,x+.255,-23.821,.074,0x4f5553)
  for(let j=-4;j<=4;j++)inlay(x+j*.053-.011,-24.088,x+j*.053+.011,-23.826,.078,0xa7a49a)
  rim([s*10.668,mouth],[s*park,mouth],.065,.065,s)
  // Left and right parking aprons end before the first pair of lights.
  tile([s*hw,mouth,.065],[s*park,mouth,.065],[s*park,end,.066],[s*hw,end,.066],cream)
  rim([s*park,mouth],[s*park,end],.065,.066,s)
  rim([s*park,end],[s*hw,end],.066,.066,s)
 }
 // Run the paving up to the measured slope of the south portico. A
 // shallow rise inside the arch meets the old sill at exactly .117.
 slab(-7.744,step,7.744,16.15,.065,.064)
 slab(-2.736,16.15,2.736,19.642,.064,.064)
 slab(-2.736,19.642,2.736,21.194,.064,.117)
 for(const s of [-1,1]){
  rim([s*hw,step],[s*7.744,step],.065,.065,s)
  inlay(2.51*s-.048,15.71,2.51*s+.048,19.566,.069,0x988671)
  // Two lower stone thresholds finish flush with the existing asphalt.
  slab(3.681*s,20.536,8.112*s,20.923,.061,.062)
  slab(3.681*s,20.923,8.112*s,21.194,.062,.008,0xb9ac95)
 }
 inlay(-2.61,16.221,2.61,16.36,.068,0x998977)
 // The roundel and the straight walk share all points of their joint.
 // Each half arch spans eight edges of a 48-sided stone ring.
 const arc=(j,R,y)=>[R*sin(j*PI/24),z0-R*cos(j*PI/24),y]
 for(const s of [-1,1]){
  const z=s<0?mouth:step
  for(let j=-4;j<4;j++){
   const p=arc(j,r,.071),q=arc(j+1,r,.071)
   if(s>0){p[1]=2*z0-p[1];q[1]=2*z0-q[1]}
   tile([p[0],z,.065],[q[0],z,.065],q,p)
  }
  const corner=z0+s*r*cos(PI/6)
  for(const t of [-1,1]){
   const x=t*hw,p=t*axis
   tile([x,z,.069],[p,z,.069],[p,corner,.075],[x,corner,.075],0xaba597,2)
   rim([x,z],[x,corner],.069,.075,-s*t)
  }
 }
 const ring=[[r,.071],[r-.038,.08],[r-.166,.08],[r-.185,.082],
  [2.115,.091],[2.032,.093],[.852,.099],[.745,.101],[.304,.106]]
 for(let j=0;j<48;j++){
  const p=(i,t=j)=>pt(...arc(t,...ring[i]))
  for(let k=1;k<ring.length;k++){
   const col=k===1?0xc7beaa:k===2||k===5||k===7?0x998d78:k===4?0xe0d6c2:0xd7cdb9
   site.quad(p(k-1),p(k-1,j+1),p(k,j+1),p(k),col,91,1)
  }
  site.tri(p(8),p(8,j+1),pt(0,z0,.109),0xafa184,91,1)
  if(j%2===0){
   const e=.052
   const v=(R,h,w)=>pt(...arc(j+w*e/R,R,h))
   site.quad(v(2.115,.096,-1),v(2.115,.094,1),v(r-.17,.087,1),v(r-.17,.087,-1),0xb8ac99,6,0,false)
  }
  if(j%24>=4&&j%24<20)rim(arc(j,r).slice(0,2),arc(j+1,r).slice(0,2),.071)
 }
 // Progressively rounded turf from the edge of the stone to the
 // oblique wings. Stop just behind each projecting bay plinth.
 for(const s of [-1,1]){
  let last
  function section(z,inset){
   const front=z<9.225?9.298:11.418,outer=front-.1578*z
   const row=[]
   for(const f of [0,.038,.174,.422,.661,.849,1]){
    const x=inset+(outer-inset)*f
    const y=.021+min(1,(z-mouth)*1.8,(step-z)*1.8)*sin(PI*f)*(.064+.018*sin(1.011*x+z*.836)+.015*cos(z*1.479-x))
    row.push(pt(x*s,z,y).slice(0,3))
   }
   if(last)for(let i=1;i<row.length;i++)site.quad(last[i-1],last[i],row[i],row[i-1],0x85ad52,91,6)
   last=row
  }
  for(let j=0;j<=4;j++)section(mouth+(end-mouth)*j/4,park-.008)
  // The short recess follows the back, then the end, of the bike row.
  section(end+.017,hw-.007)
  const start=z0-r*cos(PI/6)
  for(let j=1;j<=4;j++)section(end+(start-end)*j/4,hw-.007)
  for(let j=5;j<=20;j++){
   const [u,v]=arc(j,r-.007)
   section(v,u)
  }
  for(const v of [8.027,9.187,9.228,9.59,10.654,11.723,12.81,13.78,14.745,step])section(v,hw-.007)
 }

 // Narrow planted returns between the angled wings and the existing
 // stone curb. The walk retains the complete curved head of its kerb.
 function verge(rows,f,s){
  let last
  for(const [z,l,h] of rows){
   const r=f-.1578*z,mid=(l+r)*.5
   const row=[[l,z,h],[mid,z,h+.014],[r,z,h*.83]].map(([x,v,y])=>pt(s*x,v,y).slice(0,3))
   if(last)for(let j=1;j<=2;j++)site.quad(last[j-1],last[j],row[j],row[j-1],0x84a952,91,6)
   last=row
  }
 }
 for(const s of [-1,1]){
  const stripe=(rows,f)=>verge(rows,f,s)
  stripe([[-24.45,8.583,0],[-24.191,8.436,.047],[-21.664,7.974,.064],
   [-16.058,7.97,.062],[-13.662,7.976,.068],[-13.228,8.115,.063],
   [-12.874,8.539,.048],[-12.749,8.675,.004]],7.087)
  stripe([[step,7.931,.021],[15.882,8.223,.048],[16.092,8.353,.061],
   [16.58,8.356,.053],[17.152,8.355,.038],[18.326,8.333,.008]],11.418)
 }
 // Fit every stepping stone to the local turf, including the shaded
 // soil at its foot. Sample the ground before the stone contributes.
 function tread(x,z,d,phase,col){
  const rows=[]
  let h=level(x,z)
  for(let n=0;n<8;n++){
   const a=PI*n/4+.1*sin(phase)
   const p=r=>[x+r*cos(a),z+r*sin(a)]
   const a1=p(d-.014),b=p(d),c=p(d+.026),y=level(...b)
   rows.push([a1,b,y,pt(...c,level(...c)+.002)])
   h=max(h,y)
  }
  h+=.026+.004*sin(phase)
  const verts=rows.map(([a,b,y,c])=>[pt(...a,h),pt(...b,h-.012),pt(...b,y+.003),c])
  for(let n=0;n<8;n++){
   const a=verts[n],b=verts[(n+1)%8]
   site.tri(a[0],b[0],pt(x,z,h),col,91,1)
   site.quad(a[0],b[0],b[1],a[1],0xbdb39f,91,1)
   site.quad(a[1],b[1],b[2],a[2],skirt,88,0,false)
   site.quad(a[2],b[2],b[3],a[3],0x608245,91,6,false)
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<11;j++)tread(s*(4.02+j*.416),z0+.42*sin(j*.221),.175,j,j%2?0xd6d1b5:0xddd9c3)
  for(let j=0;j<19;j++){
   const v=-5.891+j*1.157
   tread(s*(8.413-.166*v+.367*sin(j*.87)),v,.215,j,0xc8c0af)
  }
  for(let i=0;i<4;i++){
   const x=s*1.544,z=-3.683+5.432*i,y=level(x,z)+.005
   const p=j=>pt(x+.084*cos(j*PI/4),z+.084*sin(j*PI/4),y)
   for(let j=0;j<8;j++)site.tri(p(j),p(j+1),pt(x,z,y),0x656459,6,0,false)
  }
 }
 group(()=>{
  for(const s of [-1,1]){
   for(const t of [-1,1]){
    const x=2.515*s,z=3.149+t*6.257
    const h=level(x,z)+.024
    slab(x-.184,z-.184,x+.184,z+.184,h)
    B(x,z,h-.066,.367,.367,.065,skirt,6)
    B(x,z,h,.209,.209,.401,0x515854,6)
    B(x,z,h+.392,.094,.094,1.912,0x465550,6)
    B(x,z,h+2.248,.272,.272,.086,0x566760,6)
    B(x,z,h+2.333,.219,.219,.301,0xf0e7ce,4,.88)
    B(x,z,h+2.611,.32,.32,.078,0x515752,6)
    for(const k of [-1,1])B(x+.118*k,z,h+2.306,.024,.049,.34,0x48504e,6)
    const [u,v]=pt(x,z)
    lamps.push([u,h+2.48,v,3.58])
   }
   for(let j=0;j<4;j++){
    const x=s*(2.708+.035*sin(8.9*j)),z=-6.657+j*.923
    const a=((s<0?178:0)+5*cos(j))*jwDegree
    const height=t=>level(x+t*cos(a),z+t*sin(a))
    parkJW(x,z,(height(-.525)+height(.525))/2,-a,j===1?(s<0?0:3):j+(s+1)*3,j!==1,-1,true)
   }
  }
 })
 return ()=>group(()=>{
  const saved=seed
  seed=457167
  for(const s of [-1,1])for(let i=0;i<2;i++){
   const x=s*(5.474-1.143*i),v=i?11.572:-3.69,h=3.691+.366*sin(3*s+i)
   at(x,v,0,()=>tree(0,0,h,i?.34:.71,{planted:true,trunk:.688,crown:.919,soil:.385}),level(x,v)-.018)
   for(let j=0;j<7;j++){
    const b=.897*j,xx=x+1.083*cos(b),z=v+1.01*sin(b),w=.593+.121*cos(b)
    at(xx,z,0,()=>bush(0,0,w,[0x699544,0x527544,0x749944][j%3]),level(xx,z)-.042)
   }
  }
  seed=saved
 })
}

// The low annex beside the animal centre. This bank runs from the
// window plinth to the existing kerb around the bend, clear of the ramp.
function jwAnimalVerge(site){
 const {pt,group}=jwPavedYard(site,1024.364,267.909,24.141)
 const {sin,cos}=Math
 let prev
 for(const [u,front] of [[15.007,21.721],[15.712,21.676],[16.46,21.643],[17.954,21.586],
   [18.391,21.603],[19.443,21.644],[21.126,21.711],[22.383,21.76],[23.783,21.971],
   [25.51,22.232],[26.321,22.458],[27.762,22.859],[28.602,23.093],[29.765,23.626],
   [30.166,23.813],[30.568,23.931]]){
  const row=[]
  for(const f of [0,.24,.51,.79,1]){
   const v=19.018+(front-.753-19.018)*f
   const y=u<15.1||u>30.32?-.004:.039+.024*f+.027*sin(f*Math.PI)+.009*cos(u*2.03+v)
   row.push(pt(u,v,y).slice(0,3))
  }
  if(prev)for(let i=1;i<row.length;i++)site.quad(prev[i-1],prev[i],row[i],row[i-1],0x89ae51,91,6)
  prev=row
 }
 // Louvered housing beneath the first arch, a hand below the
 // projecting sill. Each slat has a sloping face and a narrow edge.
 group(()=>{
  const x=18.183,z=20.163
  // The grass is thinner at the edges of the low concrete pad.
  const rim=(u,v)=>pt(u,v,site.level(...pt(u,v))+.003)
  for(const s of [-1,1]){
   const a=x+s*1.203,b=x+s*1.311
   let p,q
   for(const v of [19.46,19.65,19.995,20.328,20.579,20.836]){
    const r=rim(a,v),t=rim(b,v)
    if(p)site.quad(p,q,t,r,0x687742,91,6,false)
    p=r;q=t
   }
   site.quad(rim(x,20.836),rim(x,20.949),rim(b,20.949),q,0x687742,91,6,false)
  }
  B(x,z,.015,2.463,1.418,.107,0x625d51,6)
  B(x,z,.117,2.361,1.281,1.061,0x1b2227,6)
  for(let j=0;j<14;j++){
   const h=.158+j*.075
   site.quad(pt(x-1.184,20.861,h-.017),pt(x+1.184,20.861,h-.017),
    pt(x+1.184,20.802,h+.014),pt(x-1.184,20.802,h+.014),0x4a5861,6,0,false)
   B(x,20.856,h-.033,2.379,.021,.017,0x67747c,6)
   for(const s of [-1,1])B(x+s*1.191,z,h-.014,.048,1.358,.024,0x49535b,6)
  }
  for(const j of [-1,0,1])B(x+j*1.188,20.861,.121,.047,.041,1.069,0x454d52,6)
  B(x,z,1.158,2.438,1.433,.037,0x485158,6)
  B(x,z,1.194,2.467,1.464,.041,0xa5aaa4,6)
  // The white tube comes out of the window jamb and turns down into
  // the cover. Two collars meet the last segment on either side.
  const tube=(a,b)=>overheadBar(...a,...b,.061,0xe6e3d7,jwTube)
  B(18.588,19.296,2.284,.124,.136,.129,0x707b7c,6)
  let p=[18.588,19.345,2.354]
  tube(p,[18.588,19.255,2.354])
  for(let i=1;i<=14;i++){
   const t=i/14,q=[18.588+.08*t,19.345+1.065*t*t*t*(10-15*t+6*t*t),2.354-1.122*t]
   tube(p,q)
   p=q
  }
  B(18.668,20.41,1.229,.126,.124,.044,0x606e73,6)
  B(18.668,20.41,1.261,.082,.088,.043,0xc2c4bc,6)
 })
 group(()=>{
  const prior=seed
  seed=726237
  for(const [u,v,h] of [[15.938,20.715,5.552],[20.224,20.947,4.908],[23.858,20.964,4.839],[27.232,21.415,4.568]]){
   const y=site.level(...pt(u,v))
   at(u,v,0,()=>tree(0,0,h,.173+.024*sin(u),{planted:true,crown:.574,trunk:.312,soil:.387,clearance:.207}),y-.035)
  }
  seed=prior
 })
}

// The trees displaced by the service wing stand in the open ground
// behind it, above the meadow and clear of the diagonal footway.
function jwAnimalGrove(site){
 const {pt,group}=jwPavedYard(site,1024.364,267.909,24.141)
 const prior=seed
 seed=571263
 group(()=>{
  for(const [x,z,h,t] of [[54.526,-17.248,10.349,.572],[57.842,-4.031,6.405,.197],
    [59.684,-12.544,7.761,.195],[53.614,-12.39,8.124,.061]]){
   const y=site.level(...pt(x,z))
   at(x,z,0,()=>tree(0,0,h,t,{planted:true,trunk:.626,crown:t<.124?.879:.924,soil:.517}),y-.048)
  }
 })
 seed=prior
}

// Keep the two displaced small trees in the lawn behind the north wing.
function jwAnimalNorthTrees(site){
 const {pt,group}=jwPavedYard(site,1024.364,267.909,24.141)
 const prior=seed
 seed=294002
 group(()=>{
  for(const [x,z,h,t] of [[-16.61,-39.07,5.735,.318],[-8.745,-39.24,5.572,.482]]){
   const y=site.level(...pt(x,z))
   at(x,z,0,()=>tree(0,0,h,t,{planted:true,trunk:.626,crown:.924,soil:.517}),y-.048)
  }
 })
 seed=prior
}

// The access walks turn behind two raised, chamfered hedges (11-01).
// Local x runs outwards on either side, v runs from the door toward the drive.
function jwMathGarden(site){
 const {pt,group}=jwPavedYard(site,1065.251,577.712,7.679)
 const {cos,sin,hypot,ceil,min,max}=Math
 const sides=[-1,1],steel=0xc7c6bb
 function side(s,a,b,c,d,tone,v=2){
  if(s>0)site.quad(d,c,b,a,tone,91,v,false)
  else site.quad(a,b,c,d,tone,91,v,false)
 }
 function ramp(s){
  const z=v=>-13.818-v,deck=(x,v,h,u,w)=>pt(s*x,z(v),h,u,w)
  const toe=s>0?6.863:8.117
  // The steeper crossfall at the kerb is retained up to the first rail.
  const path=[[toe,6.115],[10.32,6.115],[11.93,4.505],[11.93,3.51],[9.94,1.52],[4.48,1.52]]
  const tangent=[],length=[0]
  // At each 45-degree turn the inside rail shortens by tan(pi/8)
  // times the half-width. Use that distance for a gentler inside grade.
  const turn=.6*(Math.SQRT2-1)
  for(let j=1;j<path.length;j++){
   const u=path[j][0]-path[j-1][0],v=path[j][1]-path[j-1][1],d=hypot(u,v)
   tangent.push([v/d,-u/d])
   length.push(length[j-1]+d-(j>1?turn:0)-(j<path.length-1?turn:0))
  }
  const run=length[path.length-1]
  const rows=path.map(([x,v],i)=>{
   const [a,b]=tangent[max(0,i-1)],[c,d]=tangent[min(tangent.length-1,i)]
   const k=1/(1+a*c+b*d),dx=(a+c)*k,dv=(b+d)*k
   const h=.053+1.134*length[i]/run
   return (r,e=0)=>[x+r*dx,v+r*dv,h+e,length[i],r+.58]
  })
  const map=p=>deck(...p)
  const band=(a,b,c,d,t,v,solid=true)=>site.quad(map(a),map(b),map(c),map(d),t,91,v,solid)
  const foot=(x,v)=>[x,v,site.level(...deck(x,v,0))+.0018,-.478,6.695-v]
  const a=foot(toe-.478,6.715),b=foot(toe-.478,5.515)
  band(a,b,rows[0](.6),rows[0](-.6),0xafa798,0)
  for(const d of sides){
   const p=d>0?b:a,q=rows[0](d*.6)
   const foot=t=>[t[0],t[1],-.01]
   side(-s*d,map(foot(p)),map(foot(q)),map(q),map(p),0x85685a)
  }
  for(let j=1;j<rows.length;j++){
   const p=rows[j-1],q=rows[j]
   band(p(-.6),p(.6),q(.6),q(-.6),0xb7ab9c,0)
   for(const sign of sides){
    const outside=sign*.6,inside=sign*.508
    const P=p(outside),Q=q(outside)
    const face=(a,h)=>[a[0],a[1],h,a[3],h]
    const wall=(a,b,c,d,color)=>side(-s*sign,map(a),map(b),map(c),map(d),color)
    wall(face(P,-.012),face(Q,-.012),face(Q,Q[2]+.042),face(P,P[2]+.042),0x836858)
    band(p(outside,.042),q(outside,.042),q(inside,.042),p(inside,.042),0xc8bca7,2)
    wall(p(inside,.042),q(inside,.042),q(inside),p(inside),0x947665)
    if(j===1)wall(p(inside),p(outside),p(outside,.042),p(inside,.042),0x906d5c)
   }
  }
  function rail(sign){
   // The handrail and the edge of the walk share the same pitch and mitres.
   // The bottom of the double rail curls back clear of the door and bins.
   const line=rows.map(row=>row(.542*sign))
   const tube=(a,b,d)=>overheadBar(a[0]*s,z(a[1]),a[2],b[0]*s,z(b[1]),b[2],d,steel,jwTube)
   const up=(p,h)=>[p[0],p[1],p[2]+h]
   for(let j=1;j<line.length;j++){
    const p=line[j-1],q=line[j],n=ceil(hypot(q[0]-p[0],q[1]-p[1])/1.71)
    for(const h of [.563,.853])tube(up(p,h),up(q,h),.042)
    for(let i=j===1?0:1;i<=n;i++){
     const a=p.map((v,k)=>v+(q[k]-v)*i/n)
     tube(up(a,.023),up(a,.866),.035)
    }
    // Inclined bars are omitted from the box collision stream.
    const [x0,z0]=map(p),[x1,z1]=map(q),l=hypot(x1-x0,z1-z0)
    ;(current.walkExtras??=[]).push({x:(x0+x1)/2,z:(z0+z1)/2,w:l/2,d:.022,
     c:(x1-x0)/l,s:(z0-z1)/l,base:p[2],top:q[2]+.861,n:0,kind:6})
   }
   const p=line[0]
   let a=up(p,.853)
   for(let i=1;i<=5;i++){
    const f=Math.PI*i/5,b=[p[0]-.145*sin(f),p[1],p[2]+.708+.145*cos(f)]
    tube(a,b,.041);a=b
   }
  }
  for(const sign of sides)rail(sign)

  // A clipped yellow-green border follows the level changes at the foot of
  // each ramp. It peels away at the mitre, stopping before the side walk.
  const rim=x=>s>0?7.019+.057*max(0,x-7.3):7.056+.0066*x
  const start=toe+.053,span=11.568-start,n=ceil(span/.461),w=span/n
  const end=(p,h)=>[p[0],p[1],h,p[3],h]
  let prev
  for(let i=0;i<=n;i++){
   const x=start+i*w,v=rim(x),lo=6.74-max(0,x-10.568)*.944
   const row=[deck(x,lo,.086),deck(x,(lo+v)/2,.131+.016*cos(x*4.5)),deck(x,v,.119)]
   if(i){
    for(let j=0;j<2;j++)site.quad(prev[j],row[j],row[j+1],prev[j+1],j?0x739743:0x769647,91,6)
    for(const j of [0,2])side(s*(j-1),end(prev[j],-.006),end(row[j],-.006),row[j],prev[j],0x766444,5)
    const u=x-w*.5,b=rim(u)-.139,k=.5+.5*cos(i*7.722+s)
    B(u*s,z(b),.105,w+.021,.249,.137+.065*k,tint(0x748f3b,.833+.218*k),2)
    B(u*s,z(b+.013),.208+.06*k,w*.877,.209,.096+.032*k,tint(0x97ac47,.879+.155*k),2)
   }
   if(i===0||i===n)for(let j=0;j<2;j++)side(i?-s:s,end(row[j],-.006),end(row[j+1],-.006),row[j+1],row[j],0x766444,5)
   prev=row
  }

  // The raised bed follows the inside edge of the four turns. It narrows
  // under the bevels so the glass doors and both rails stay unobstructed.
  const bed=[[5.891,5.475],...rows.slice(1,5).map(row=>row(.64).slice(0,2)),[5.891,2.16]]
  const core=deck(8.347,3.842,1.162)
  let m=0
  for(let j=0;j<bed.length;j++){
   const [x,v]=bed[j],[u,w]=bed[(j+1)%bed.length],n=m+hypot(u-x,w-v)
   const p=(t,h)=>deck(x,v,h,t,h),q=(t,h)=>deck(u,w,h,t,h)
   side(s,p(m,-.012),q(n,-.012),q(n,1.103),p(m,1.103),0x825f4e)
   side(s,p(m,1.103),q(n,1.103),q(n,1.16),p(m,1.16),0xb99d7e)
   site.tri(p(m,1.16),q(n,1.16),core,0x654830,91,5)
   m=n
  }
  for(let j=0;j<5;j++){
   const v=2.535+j*.633,l=5.982,r=min(11.207,v+7.083,15.098-v)
   const n=ceil((r-l)/.787),w=(r-l)/n
   for(let i=0;i<n;i++){
    const x=l+w*(i+.5),f=.5+.5*sin(x*32.614+j*2.313+s*3.6)
    const h=.317+.112*f+.03*min(j,4-j)
    B(s*x,z(v),1.134,w+.013,.663,h,tint(0x385934,.932+.24*f),2)
    B(s*(x+.063*cos(f*38)),z(v-.028),1.097+h,w*.935,.582,.085+.058*f,tint(0x54783c,.885+.263*f),2)
   }
  }
 }
 // The four condenser plinths, the two low vents and the east steps interrupt
 // the low border. Keep a full clear strip along the existing kerb.
 function verge(s){
  const a=44.831*jwDegree,c=cos(a),d=sin(a)
  const pos=(u,v)=>[s*(14.96+(29.031-u)*c-(12.842+v)*d),-(29.031-u)*d-(12.842+v)*c]
  const point=(u,v,h)=>pt(...pos(u,v),h,u,v)
  const start=s>0?3.038:.127,end=s>0?16.31:15.881
  let prev
  for(let i=0;i<=26;i++){
   const t=i/26,u=start+t*(end-start),f=(i===0||i===26)?0:1
   const h=.08+.012*sin(u*1.667),w=1.187-.0059*u-.17*(1-f)
   const low=point(u,.012,-.014),lip=point(u,w,.121+.015*f)
   const row=[low,point(u,.247,.047),point(u,.611,h),point(u,.913,.117),lip,point(u,w,-.008)]
   if(prev)for(let j=0;j<5;j++){
    const soil=j<2
    if(j===4)side(s,prev[j],row[j],row[j+1],prev[j+1],0x7f795e,5)
    else site.quad(prev[j],row[j],row[j+1],prev[j+1],soil?0x6b6a44:0x81ab4c,91,6)
   }
   if(!f)for(let j=2;j<6;j++)site.tri(low,row[j-1],row[j],0x725d44,91,5,false)
   prev=row
  }
  const runs=s>0?[[4.234,5.788],[6.975,9.373],[10.362,11.54],[12.564,14.097]]:[[.443,15.634]]
  for(const [l,r] of runs){
   const n=ceil((r-l)/.653),w=(r-l)/n
   for(let j=0;j<n;j++){
    const u=l+(j+.5)*w,f=.5+.5*cos(u*7.33+s),v=.658+.061*sin(u*6.43)
    B(...pos(u,v),.056,w+.022,.447+.065*f,.242+.069*f,tint(0x52783a,.79+.257*f),2,0,s*a)
    B(...pos(u+.058*cos(u),v+.043),.242+.068*f,.677*w,.342,.135+.049*f,tint(0x84a842,.85+.239*f),2,0,s*a)
   }
  }
 }
 group(()=>{
  for(const s of sides){ramp(s);verge(s)}
 })
}

// Carriageway and the fan below the SCMS flight share the very same
// perimeter, including the short straight segment near the west turn.
function jwMathCourt(site){
 jwMathGarden(site)
 const {edge,pave}=jwPavedYard(site,1065.251,577.712,7.679)
 const corner=i=>[...jwMathJoins[i].slice(1,3),0]
 const west=[corner(0),[-11.662,7.124,.73],[-9.125,6.317,.83],[-8.427,6.261,.68]]
 const east=[[8.429,6.148,.87],[8.502,6.535,.65],corner(1)]
 const bank=[[5.63638,8.20846],[1.85844,9.52509],[-.61469,10.19153],
  [-3.06633,10.64318],[-5.3869,10.79462],[-6.1893,10.68082],[-8.28918,9.92463],[-10.35598,8.74018]]
 at(1065.251,577.712,-7.679*jwDegree,()=>{
  const fan=[...west,[-8.39,6.751],[8.399,6.751],...east,...bank]
  site.fill(fan.map(([x,z])=>dot(x,z)),.003,0x8a8b8a,91,1)
  edge(west,-1,false,.611,null,jwMathJoins[0])
  edge(east,-1,false,.353,null,jwMathJoins[1])
  // The linework under the two sloping shoulders runs into the east bed.
  // Close the small triangular hollow up to the hedge, below both lips.
  pave([[8.613,6.194,-.004],[8.701,6.675,.001],[8.921,6.582,.008],
   [9.392,6.333,.002],[9.262,5.986,-.004],[8.91,6.214,.036]],0x8aba59,6)
  const saved=seed
  seed=578419
  for(const [x,z,h] of [[-11.062,5.294,4.18],[10.39,3.678,4.697]]){
   at(x,z,0,()=>tree(0,0,h,.194,{planted:true,crown:.876}),site.level(...dot(x,z)))
  }
  seed=saved
  jwMathPorchGarden(site)
 })
}

// Lake-facing entrance. The beds are different widths. Low clipped
// hedges turn with the kerbs, below the taller planting beside the stairs.
function jwMathPorchGarden(site){
 const {cos,sin,hypot,atan2,ceil,PI}=Math
 const ground=(x,z)=>site.level(...dot(x,z))
 function border(path,c,h,d){
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],L=hypot(u-x,v-z),n=ceil(L/.427),yaw=atan2(z-v,u-x)
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,a=x+t*(u-x),b=z+t*(v-z),y=ground(a,b)
    const p=1.206*a+2.415*b,k=.5+.5*sin(6.71*p),height=h*(.817+.308*k)
    B(a,b,y-.064,L/n+.018,d,height,tint(c,.794+.161*k),2,0,yaw)
    B(a+.049*cos(p),b+.036*sin(p),y+height-.087,(.771+.194*k)*L/n,.865*d,.41*h,tint(c,.951+.183*k),2,0,yaw+.152*sin(p*6.3))
    if(k>.461)B(a+.101*cos(yaw),b-.101*sin(yaw),y+height-.051,.13,.173,.382*h,tint(c,1.211),2,0,yaw-.124)
   }
  }
 }
 border([[-8.59,5.831],[-9.132,5.907],[-11.732,6.727],[-12.547,6.764],[-13.129,6.171],[-14.93,4.442]],0x72933d,.228,.241)
 border([[8.714,5.971],[9.537,6.057],[10.672,5.526],[15.648,2.842],[17.102,1.947]],0x86a239,.232,.247)
 for(const s of [-1,1]){
  border([[s*8.738,.781],[s*11.432,.806],[s*12.33,.868],[s*15.238,.873],[s*21.158,-5.006]],0x719142,.345,.391)
 }
 // A small collar and three inward-leaning stakes on each existing tree.
 for(const [x,z,h,r] of [[-11.062,5.294,1.184,.139],[10.39,3.678,1.278,.156]]){
  const y=ground(x,z)
  for(let j=0;j<3;j++){
   const a=j*2*PI/3+.277,u=cos(a),v=sin(a),i=x+.546*u,k=z+.546*v
   overheadBar(i,k,ground(i,k)-.027,x+r*u,z+r*v,y+h+.051,.046,0x826042)
  }
  B(x,z,y+h-.044,2*r,2*r,.081,0x503d2c,6)
 }
 // A shallow turf shoulder under each group of shrubs stops short of
 // the tree roots, inspection covers and paving. The outside ring sinks
 // just below the existing grass so there is no floating cut edge.
 function shoulder(x,z,w,d,rise){
  const pt=(i,r,h)=>{
   const a=i*PI/6,f=r*(.936+.097*sin((i%12)*2.61+x))
   const [u,v]=dot(x+w*f*cos(a),z+d*f*sin(a))
   return [u,v,h]
  }
  const heart=pt(0,0,rise)
  for(let k=0;k<12;k++){
   const p=pt(k,.576,rise*.868),q=pt(k+1,.576,rise*.868)
   site.quad(pt(k,1,-.022),pt(k+1,1,-.022),q,p,0x719644,91,6,false)
   site.tri(p,q,heart,0x608041,91,6,false)
  }
 }
 shoulder(-11.96,3.297,1.112,1.817,.134)
 shoulder(-9.584,3.164,.951,2.119,.113)
 shoulder(9.513,2.187,.908,1.119,.137)
 shoulder(11.308,2.617,.836,1.427,.106)
 function shrub(x,z,r,h,c){
  const y=ground(x,z),a=x*.586+z*1.537
  at(x,z,a,()=>{
   B(0,0,0,.081,.074,.38*h,0x5c4431,6)
   B(0,0,.123*h,r*1.467,r*1.496,.683*h,tint(c,.881),2)
   for(let k=0;k<6;k++){
    const a=k*PI/3,t=.5+.5*sin(x*5.47+k*2.141),d=r*(.621+.054*t)
    B(d*cos(a),d*sin(a),h*(.199+.072*t),.649*r,.913*r,h*(.418+.14*t),tint(c,.83+.242*t),2,0,-a)
   }
   for(let k=0;k<3;k++){
    const a=k*2*PI/3+x*.641,d=.339*r,f=.5+.5*sin(a*.736+x*7)
    B(d*cos(a),d*sin(a),h*.615,.811*r,.927*r,h*(.182+.14*f),tint(c,.983+.162*f),2,0,-a)
   }
   B(.113*r,.06*r,.697*h,.773*r,.758*r,.244*h,tint(c,1.131),2,0,.173+x*.127)
   soft(0,0,1.861*r,1.723*r,0,.473)
  },y)
 }
 for(const q of [
  [-11.647,5.703,.537,.924,0x426339],[-12.34,4.717,.39,.644,0x3d653c],[-12.91,4.139,.375,.632,0x3c5e35],
  [-12.262,3.638,.531,.929,0x5b7f3c],[-11.537,2.59,.551,.895,0x568540],[-9.383,3.805,.592,.831,0x446a31],[-10.537,5.604,.349,.476,0x4d7039],[-9.418,5.279,.408,.664,0x536f36],
  [8.949,5.455,.337,.503,0x7a443a],[9.744,5.022,.568,.981,0x618633],[10.704,4.456,.396,.665,0x668832],
  [11.314,3.426,.497,.841,0x526e35],[11.668,2.564,.396,.724,0x5a8139],[10.985,2.327,.428,.792,0x426537],[9.416,1.786,.388,.749,0x577739],[9.281,2.548,.403,.688,0x53733b]
 ])shrub(...q)
 // A narrow, multi-stemmed shrub rises behind the burgundy mound.
 const y=ground(9.081,4.648)
 for(const s of [-1,1]){
  overheadBar(9.081,4.648,y,9.081+s*.146,4.604,y+1.736,.053,0x765035)
  B(9.081+s*.121,4.61,y+1.136,.405,.546,.773,s<0?0x537637:0x759347,2,0,s*.244)
 }
 B(9.103,4.594,y+1.743,.535,.521,.473,0x789942,2,0,.294)
 for(let i=0;i<6;i++){
  const a=i*2.513,u=9.081+.253*cos(a),v=4.619+.231*sin(a),k=.754+.201*i
  overheadBar(9.081,4.648,y+k-.247,u,v,y+k+.078,.028,0x735136)
  B(u,v,y+k,.351,.284,.326,tint(0x789a49,.783+.071*i),2,0,a)
 }
 // The iron covers in the grass have a pale concrete surround.
 for(const [x,z,r] of [[-12.543,5.626,.225],[-10.038,5.652,.168],[12.406,2.923,.206],[12.991,2.858,.24],[11.162,4.855,.193],[17.735,-.517,.221]]){
  const h=ground(x,z)+.038
  const point=(i,d,y)=>[...dot(x+d*cos(i*PI/6),z+d*sin(i*PI/6)),y]
  for(let i=0;i<12;i++){
   const p=point(i,r,h),q=point(i+1,r,h),u=point(i,r*.801,h+.005),v=point(i+1,r*.801,h+.005)
   site.quad(p,q,point(i+1,r,-.012),point(i,r,-.012),0x928676,91,2,false)
   site.quad(p,u,v,q,0xc8beac,91,2,false)
   site.tri(u,v,[...dot(x,z),h+.005],0x575955,91,2,false)
  }
  for(const d of [-.442,.442])B(x+r*d,z,h+.005,.061,.022,.009,0x343732,6)
 }
 const lid=ground(-12.326,6.225)
 B(-12.326,6.225,lid-.024,.564,.459,.067,0x978e7b,6)
 B(-12.326,6.225,lid+.043,.521,.418,.011,0xc0baa8,6)
 for(const d of [-.159,.159])B(-12.326+d,6.225,lid+.054,.078,.023,.006,0x6c6156,6)
}

// The three outdoor lightwells have unequal clear widths. The east one
// in particular has to stay behind the base of the narrower cross wing.
function jwChemistryLightwells(site){
 const {pt,edge,group}=jwPavedYard(site,1283,385.45,12.15)
 const {sin,cos}=Math,mid=-21.727
 const beds=[[-37.55,-21.3435],[-9.8765,9.8765],[21.3435,37.167]]
 const centers=beds.map(([a,b])=>(a+b)/2)
 const w=6.397,d=6.783,k=.41
 for(let id=0;id<3;id++){
  const [left,right]=beds[id],x=centers[id]
  const rect=(u,v)=>[[x-u,mid-v],[x+u,mid-v],[x+u,mid+v],[x-u,mid+v]]
  const cut=[[k-w,-d],[w-k,-d],[w,k-d],[w,d-k],[w-k,d],[k-w,d],[-w,d-k],[-w,k-d]]
  const lawn=cut.map(([i,j])=>[x+i,mid+j,.829])
  const area=rect((right-left)/2-.068,8.626)
  const apron=rect((right-left)/2-.391,8.303)
  const top=([u,v])=>pt(u,v,.058,u*.91,v*.91)
  // Continuous channel at the projecting plinth. The paving is a ring
  // with the bed cut out of it, so no flat slab continues under the soil.
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   site.quad(top(area[i]),top(area[j]),top(apron[j]),top(apron[i]),0xa29b8d,91,2)
  }
  const point=([u,v])=>new T.Vector2(u,v),all=apron.concat(lawn).map(top)
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(apron.map(point),[lawn.map(point)]))
   site.tri(all[a],all[b],all[c],0xccc5b6,91,2)
  edge(lawn,1,true,0)
  // The 45-degree mitre uses the exact inside vertices of the edging.
  const a=w-.166,b=d-.166,t=k-.166*(2-Math.SQRT2)
  const coords=r=>[-r,...Array.from({length:9},(_,i)=>(r-t)*(i-4)/4),r]
  const xs=coords(a),zs=coords(b)
  const grass=(i,j)=>{
   const u=xs[i],v=zs[j],f=(1-(u/a)**2)*(1-(v/b)**2)
   const y=.011+.112*.829+f*(.116+.046*cos(.632*u-.49*v+id)+.026*sin(v*1.22+id))
   return pt(x+u,mid+v,y)
  }
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
   const ring=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]]
    .filter(([u,v])=>u>0&&u<10||v>0&&v<10).map(([u,v])=>grass(u,v))
   if(ring.length===3)site.tri(...ring,0x84b353,91,6)
   else site.quad(...ring,0x84b353,91,6)
  }
 }
 return ()=>{
  // Leave the two existing deciduous trees in place. Their soil and
  // buttresses use the regular terrain sampler and the seasonal tree tile.
  for(const t of current.groveTrees){
   if(t[0]<1250||t[0]>1326||t[1]<347||t[1]>381)continue
   const [x,z]=jwLocal(t[0],t[1],1283,385.45,12.15)
   if(Math.abs(z-mid)<5.5&&centers.some(c=>Math.abs(x-c)<5.2))t.soil=.77
  }
  group(()=>{
   const pockets=[
    [[-2.35,-4.39],[-1.04,2.71],[3.85,1.19],[2.34,-2.05],[.78,.41],[1.72,-4.55]],
    [[-4.43,4.64],[-2.79,-5.33],[-4.32,3.59],[-3.08,.96],[-4.44,.24],[-.78,-2.76]],
    [[1.12,-1.73],[-3.27,-5.08],[4.95,-2.19],[-2.74,3.74],[-4.7,-3.29],[4.09,2.93]]
   ]
   pockets.forEach((points,i)=>points.forEach(([u,v],j)=>{
    const x=centers[i]+u,z=mid+v,m=1.01+.196*sin(x*2+z)
    at(x,z,.62*sin(x),()=>bush(0,0,m,[0x659447,0x537f50,0x759f42][(i+j)%3]),site.level(...pt(x,z))-.049)
   }))
  })
 }
}

// Staked tree at the existing stone well on the northeast corner.
function jwChemistrySapling(site){
 const {pt,group}=jwPavedYard(site,1283,385.45,12.15)
 const x=53.023,z=-44.11,prior=seed
 const pin=(u,v)=>site.level(...pt(x+u,z+v))
 const sides=14,spoke=i=>2*Math.PI*i/sides
 const root=pt(x,z,.098),rim=[]
 for(let i=0;i<sides;i++){
  const t=spoke(i),u=.843*cos(t),v=.583*sin(t)
  rim.push(pt(x+u,z+v,pin(u,v)-.008))
 }
 for(let i=0;i<sides;i++)site.tri(root,rim[i],rim[(i+1)%sides],0x86ac52,91,6)
 seed=582401
 group(()=>at(x,z,0,()=>{
  tree(0,0,4.853,.449,{planted:true,trunk:.257,crown:.412,soil:.351})
  B(0,0,1.456,.151,.149,.073,0x554d40,6)
  for(let j=0;j<3;j++){
   const a=.14+j*2*Math.PI/3,c=cos(a),s=sin(a),u=.69*c,v=.558*s
   overheadBar(u,v,pin(u,v)-.09,.054*c,.054*s,1.502,.052,0x9b7a4e)
  }
 },.057))
 seed=prior
}

// Environmental science, south court. The paving survey contains two
// narrow planting beds, three open lawns and four small islands at the
// ends of the wings. Take the inner boundary from the actual mitres.
function jwEnvironmentRim(site,ring){
 if(ring.length!==16&&ring.length!==17)return
 const [x,z]=ring[0]
 if(x<1225||x>1308||z<508||z>547)return
 let left=Infinity,right=-Infinity,lo=Infinity,hi=-Infinity
 for(const [a,b,h,rise,bank] of ring){
  if(!bank||rise!==10||h!==.058)return
  const [u,v]=jwLocal(a,b,1273,502,13)
  left=Math.min(left,u);right=Math.max(right,u)
  lo=Math.min(lo,v);hi=Math.max(hi,v)
 }
 const inner=left> -20.5&&right<20.5
 const hedge=inner&&lo>13.53&&hi<18
 const open=inner&&lo>20.92&&hi<39.37
 const wing=lo>24&&hi<28.85&&(left>23.79&&right<40.2||left> -39.7&&right< -23.79)
 if(!hedge&&!open&&!wing)return
 const rim=[]
 ;(site.envRims??=[]).push({rim,hedge,open,u:(left+right)/2,v:(lo+hi)/2})
 return rim
}
function jwEnvironmentOpenLawn(x,z){
 if(x<1243||x>1290||z<517||z>546)return false
 const [u,v]=jwLocal(x,z,1273,502,13)
 return Math.abs(u)<20.35&&v>21&&v<39.3
}
function jwEnvironmentLawns(site){
 const {sin,cos,abs}=Math
 const pt=(u,v)=>jwWorld(1273,502,13,u,v)
 const beds=site.envRims||[]
 for(const {rim,hedge,open,u,v} of beds){
  const [x,z]=pt(u,v)
  // From the upright kerb to the soil cap the surfaces share every
  // vertex. The long grassy pockets swell more gently near their ends.
  let row=rim
  for(const scale of hedge?[.986]:open?[.914,.706,.481,.229]:[.776,.405]){
   const inner=rim.map(([a,b])=>{
    const X=x+(a-x)*scale,Z=z+(b-z)*scale
    const swell=.108+.021*cos(X*.527+Z*.353)+.017*sin(Z*.678-X*.352)
    const y=hedge?.156:.127+(1-scale*scale)*(open?swell:.036)
    return [X,Z,y]
   })
   for(let i=0;i<row.length;i++){
    const j=(i+1)%row.length
    site.quad(row[i],row[j],inner[j],inner[i],hedge?0x789a4c:0x88b658,91,6)
   }
   row=inner
  }
  if(hedge)site.fill(row.map(([X,Z])=>[X,Z]),.156,0x765239,91,5)
  else{
   const centre=[x,z,open?.235+.021*cos(x*.527+z*.353)+.017*sin(z*.678-x*.352):.163]
   for(let i=0;i<row.length;i++)site.tri(row[i],row[(i+1)%row.length],centre,0x88b658,91,6)
  }
 }
 delete site.envRims
 return ()=>{
  const prior=seed
  seed=297153
  // A slim flared lantern with a small stepped footing. Keep the two
  // pairs at the far end on the lawn side of the loop path.
  function lantern(u,v,h){
   const [x,z]=pt(u,v),y=site.level(x,z)
   at(u,v,0,()=>{
    B(0,0,-.065,.435,.435,.166,0x989082,6)
    B(0,0,.082,.297,.297,.18,0x646a66,6)
    B(0,0,.203,.112,.112,h-.213,0x817e70,6)
    B(0,0,h-.167,.216,.216,.214,0x514f4b,6)
    for(let j=0;j<4;j++){
     const d=.251+j*.107
     B(0,0,h+.021+j*.078,d,d,.081,0xfbe4a9,4)
    }
    B(0,0,h+.329,.714,.714,.087,0x96988d,6)
    B(0,0,h+.412,.527,.527,.052,0xb0aa9b,6)
    soft(0,0,.51,.51,0,.79)
   },y)
  }
  at(1273,502,-13*jwDegree,()=>{
   for(const side of [-1,1]){
    for(const v of [16.979,24.244,35.37,43.394])lantern(19.631*side,v,3.327)
    for(const u of [4.536,12.661])lantern(u*side,21.451,3.164)
   }
   // Boxwood follows the long axes of the beds, with six planting
   // gaps for the young trees. Both the foliage and stems sit on soil.
   for(const {hedge,u,v} of beds)if(hedge){
    const side=Math.sign(u),width=16.015,roots=[6.275,12.388,18.501]
    for(let j=0;j<26;j++)for(let k=-1;k<=1;k++){
     const t=width/26,X=u+side*(j-12.5)*t,Z=v+.994*k
     if(k===1&&j===25||!k&&roots.some(r=>abs(abs(X)-r)<.583))continue
     const h=.369+.036*sin(X*27.493+k*3.271)+.019*cos(Z+17.133*X)
     const shade=.965+.077*sin(X*5.638+Z*13.84)
     B(X,Z,.144,t+.008,1.008,h,tint(k?0x546e2b:0x637933,shade),2)
    }
    for(let j=0;j<3;j++){
     const x=side*roots[j],z=15.752,h=3.935+.853*sin(j*4.121)
     at(x,z,side*.197,()=>{
      tree(0,0,h,.476+.084*j,{planted:true,trunk:.361,crown:.641,clearance:.196})
      for(let k=0;k<3;k++)at(0,0,k*2.094395,()=>{
       overheadBar(.712,0,-.009,.048,0,1.389,.053,0x765342)
       overheadBar(.371,0,.713,-.1855,.321,.713,.037,0x70543b)
      })
      B(0,0,1.339,.186,.186,.098,0x493e35,6)
     },.156)
    }
   }
  })
  seed=prior
 }
}
