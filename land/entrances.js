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
 function edge(ps,side=1,loop=false,bank=.76){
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
   const verts=row.map(([d,y],j)=>j===5?pt(u+dx*d,v+dz*d,y):pt(u+dx*d,v+dz*d,y,m/1.016,d))
   if(prev)for(let j=0;j<row.length-1;j++){
    let a=prev[j],b=prev[j+1],c=verts[j+1],d=verts[j]
    if(j===4){
     a=a.slice(0,3);d=d.slice(0,3)
     site.quad(a,b,c,d,0x8aba59,91,6)
    }else if(side>0)site.quad(a,b,c,d,palette[j],89,j+1)
    else site.quad(d,c,b,a,palette[j],89,j+1)
   }
   if(!loop&&(i===0||i===n-1)){
    const raw=[...verts.slice(0,5),pt(u+dx*.166,v+dz*.166,-.009,m/1.016,.166)]
    if((i===0)===(side===1))raw.reverse()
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
  panel(-5.596,v,5.596,v,.144,0xaf9d87)
  panel(-5.596,v+.222,5.596,v+.222,.061,0xded4bf)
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
 const {pave,panel,edge,well,mouth,group}=jwPavedYard(site,762.230764,671.481532,21.099)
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
 pave([[r,-.395],[12.661,-.395],[12.661,2.281],[r,2.281]],0xc9b49e,2,.071)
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
 const {pave,edge,panel,mouth,group}=jwPavedYard(site,692,877,-43.56)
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
 panel(-4.89,-4.883,5.857,-4.883,.169,0xb5ab9d)
 panel(-4.896,-5.192,5.846,-5.192,.088,0x8b8276)
 group(()=>{
  // The existing door sill is at 153 mm. Two broad stone treads meet it.
  B(.468,-1.74,.058,7.721,1.543,.043,0xaca69a,12,-.97)
  B(.468,-1.536,.093,7.494,1.116,.047,0xd2cabc,12,-.91)
  for(const s of duo){
   const u=.47+4.116*s
   B(u,-2.017,.063,.364,.37,.202,0x847f76)
   B(u,-2.017,.253,.267,.272,.523,0xbfb8ad)
   B(u,-2.017,.687,.277,.286,.052,0x9a907e)
   B(u,-2.017,.776,.294,.298,.057,0xded5bd)
  }
 })
}

function jwCampusAprons(site){
 const state=seed
 seed=2865
 jwMaterialCourt(site)
 jwPoolApron(site)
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
  function verge(ps,wide,offset=.184){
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
    const tip=grade+.013+(south?.041:.083)*scale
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
   const side=x=>[[x,front(x)],[x,15.733],[x,19.278],[x,road(x)-walk],[x,road(x)-.244,.036]]
   verge([...side(left).reverse(),...rim,...side(right)],1.29)
   fill([[left,front(left)],[right,front(right)],[right,road(right)-walk],[left,road(left)-walk]],h,0xd0bfa4,0)
   // Path 88 passes under the link beside the eastern entry. Its first
   // 2.5 m are shared with 87. Taper to the preceding slab at that end,
   // and carry the raised edge around the circular end by the trees.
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
   fill(link,h,0xd4c8b4,0)
   verge(link,.435,.133)
   const [a,b]=norm(0),[x,z]=jwLocal(...path[0],...base)
   site.quad(pt(...link[0],h),pt(...link[link.length-1],h),
             pt(x-half*a,z-half*b,.006),pt(x+half*a,z+half*b,.006),0xd4c8b4,91,0)
   // Two short rows of trees flank the approach below the portico.
   for(let s of [-1,1])for(let j of [2,3]){
    const u=s*(10.91+.971*cos(j*4.26)),v=6.678+4.509*j
    const [x,z]=jwWorld(...base,u,v)
    const radius=j===2?1.574:2.153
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
