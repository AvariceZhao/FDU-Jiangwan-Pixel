// Jiangwan's plaza and teaching court. The survey measures bearings clockwise
// on the plan. Keep those angles local and convert at the scene boundary.
function jiangwanMonuments(){
 const R=Math.PI/180, pair=[-1,1], axes=[0,90,180,270]
 const faceStone=0xe7cfaa, ash=0xeedbb8, creamEdge=0xffefd0, joint=0xc8a884,
       shade=0x9c7d65, rose=0x976953, umber=0x724c43, toe=0x553c37,
       metal=0x38424a, bronze=0x775032, goldLight=0xe5b05e, lead=0x566065,
       roofTop=0x555561, flash=0xb9b7ad, deep=0x293747, tile=12, felt=49, trim=6
 const glass=[0x426379,0x5e8795,0x436b7d,0x386178,0x6b929b,0x4f7488,0x507b8c]
 const turn=(x,z,bearing,fn)=>at(x,z,-bearing*R,fn)
 const orbit=(a,r,fn,out=false)=>turn(Math.sin(a*R)*r,-Math.cos(a*R)*r,a+(out?180:0),fn)
 const rectBlock=(x,z,y,w,d,h,c=faceStone,k=tile)=>B(x,z,y,w,d,h,c,k)
 const col=(i)=>glass[((i%glass.length)+glass.length)%glass.length]
 const seedAt=(i)=>((i*37+257)%101+101)%101/101
 const cap=(x,z,y,w,d,h,c=creamEdge)=>B(x,z,y,w,d,h,c,trim)
 function side(p,q,fn){
  const dx=q[0]-p[0],dz=q[1]-p[1]
  at((p[0]+q[0])/2,(p[1]+q[1])/2,-Math.atan2(dz,dx),()=>fn(Math.hypot(dx,dz)))
 }
 function repeat(n,w,fn){
  for(let i=0;i<n;i++)fn((i+.5-n/2)*w/n,w/n,i)
 }
 function line(x,z,y,w,h,d=.28,c=creamEdge){cap(x,z,y,w,d,h,c)}
 function sill(x,z,y,w){
  line(x,z+.11,y-.19,w+.45,.09,.34,shade)
  line(x,z+.15,y-.11,w+.54,.135,.42)
 }
 function roofPlate(x,z,w,d,h,parapet=.36,ink=roofTop){
  B(x,z,h-.08,w-.16,d-.16,.13,ink,felt)
  for(const s of pair){
   cap(x+s*(w-.26)/2,z,h-.02,.29,d,parapet,ash)
   cap(x,z+s*(d-.26)/2,h-.02,w-.55,.29,parapet,ash)
  }
 }
 function shell(x,z,w,d,h,b=2.92,c=faceStone,loft=0){
  cover(x,z,w,d)
  rectBlock(x,z,loft,w,d,h-.26-loft,c)
  rectBlock(x,z,0,w+.15,d+.15,b,umber)
  cap(x,z,.03,w+.26,d+.26,.25,toe)
  cap(x,z,b-.12,w+.3,d+.3,.15,rose)
  cap(x,z,h-.85,w+.32,d+.32,.16,joint)
  cap(x,z,h-.64,w+.59,d+.59,.2)
  cap(x,z,h-.44,w+.35,d+.35,.34,ash)
  roofPlate(x,z,w,d,h)
 }
 function equipment(x,z,y,n,a=0){
  turn(x,z,a,()=>{
   const w=n*1.94
   cap(0,0,y,w+.29,1.75,.1,lead)
   repeat(n,w,u=>{
    B(u,0,y+.09,1.73,1.21,.87,0xd8d4be,19)
    for(const s of pair){
     B(u+s*.391,0,y+.96,.63,.72,.065,metal)
     B(u+s*.391,0,y+1.025,.18,.21,.035,flash)
    }
   })
   B(0,-.77,y+.19,w+.36,.16,.15,flash)
  })
 }
 // Curves retain stepped outlines at any viewing distance. Each arch is a
 // set of stone courses with an actual void through the depth of the block.
 function soffit(x,z,y,r,d,c=ash,n=8){
  const h=r/n
  for(let i=0;i<n;i++){
   const a=r*Math.sqrt(1-((i+.46)/n)**2)
   for(const s of pair)rectBlock(x+s*(r+a)/2,z,y+i*h,r-a+.005,d,h,c)
  }
 }
 function moulding(x,z,y,r,w,d,c=creamEdge,n=8){
  // Follow each step with a short return. The crown spans both halves.
  const h=r/n
  let last=r
  for(let i=0;i<n;i++){
   const u=r*Math.sqrt(1-((i+.46)/n)**2)
   for(const s of pair)cap(x+s*(u+last+w)/2,z,y+i*h,last-u+w,d,h+.007,c)
   last=u
  }
  cap(x,z,y+r,2*(last+w),d,w,c)
 }
 function glazed(x,z,y,w,h,seed=0,cols=2,rows=2,paint=0){
  B(x,z+.035,y-.064,w+.186,.138,h+.13,deep)
  B(x,z+.12,y,w,.086,h,paint||col(seed),3,seedAt(seed))
  for(let i=1;i<cols;i++)B(x+w*(i/cols-.5),z+.177,y,.085,.068,h,metal)
  for(let j=1;j<rows;j++)B(x,z+.194,y+h*j/rows-.044,w,.066,.088,metal)
 }
 function fanlight(x,z,y,r,c,i,n=5){
  const h=r/n
  for(let j=0;j<n;j++){
   const d=r*Math.sqrt(1-((j+.46)/n)**2)
   B(x,z+.09,y+j*h,d*2,.16,h,c,3,seedAt(i))
  }
  for(const s of pair)overheadBar(x,z+.224,y,x+s*r*.68,z+.224,y+r*.69,.068,metal)
  B(x,z+.22,y,.083,.08,r,metal)
  B(x,z+.227,y-.065,r*2,.089,.091,metal)
 }
 function archWindow(x,z,y,w,h,i,slender=false){
  const r=w/2,h0=h-r,n=r>1.14?5:3
  glazed(x,z,y,w,h0,i,slender?1:2,Math.max(1,Math.round(h0/1.32)))
  fanlight(x,z,y+h0,r,col(i),i,n)
  moulding(x,z+.177,y+h0,r,.17,.27,ash,n)
  for(const s of pair)cap(x+s*(r+.09),z+.143,y,.17,.23,h0,ash)
  sill(x,z,y,w)
 }
 function roundel(x,z,y,r,full=false){
  const steps=full?4:2,unit=r/(steps+.5)
  for(let i=-steps;i<=steps;i++){
   const u=Math.sqrt(r*r-(i*unit)**2)
   cap(x,z+.07,y+(i-.5)*unit,2*u+.33,.22,unit,bronze)
   B(x,z+.192,y+(i-.5)*unit,2*u,.095,unit,full?0x95bdc3:0x87a6a7,3,.719)
  }
  const g=full?.094:.072
  for(let i=0;i<(full?4:2);i++){
   let t=i*(full?45:90)*R,dx=r*Math.cos(t),dy=r*Math.sin(t)
   overheadBar(x-dx,z+.257,y-dy,x+dx,z+.257,y+dy,g,metal)
  }
  if(full){
   cap(x,z+.291,y-r*.33,r*.73,.091,r*.66,bronze)
   B(x,z+.361,y-r*.25,r*.53,.07,r*.5,0xb6d2c0,3,.7)
  }
 }
 function door(x,z,y,w,h=3.26,leaves=4){
  const lintel=h-.67,l=w/leaves
  rectBlock(x,z+.084,y,w+.41,.36,h+.19,toe)
  B(x,z+.31,y,w,.13,h,0x315064,15,.793)
  B(x,z+.417,y+lintel,w,.119,.11,bronze)
  for(let i=0;i<=leaves;i++){
   const u=x+(i-leaves*.5)*l
   B(u,z+.396,y,.105,.124,h,metal)
   if(i%2)for(const s of pair){
    B(u+s*.161,z+.559,y+.64,.055,.067,1.23,goldLight)
    for(const h0 of [.71,1.78])B(u+s*.161,z+.482,y+h0,.062,.188,.058,bronze)
   }
  }
  for(const v of [.14,1.05])B(x,z+.426,y+v,w,.095,.069,v<.5?lead:0xcdb98e)
  cap(x,z+.25,y+h+.1,w+.56,.78,.19)
 }
 // back is the rear edge of a landing. The first step is furthest along +z.
 function flight(w,back,landing,n,depth,rise,b=.055,style=1,c=0xd1b493,sideAccess=false){
  const top=back+landing,foot=top+n*depth,h=b+n*rise
  B(0,back+landing/2,0,w,landing,h,c,tile,-1.15)
  for(let i=0;i<n;i++){
   const y=b+(i+1)*rise,v=foot-depth*(i+.5)
   rectBlock(0,v,0,w,depth,y-.032,c)
   cap(0,v+.012,y-.032,w+.026,depth+.024,.032,style===2?0xe3ba95:0xf2dbc0)
  }
  if(style)for(const s of pair){
   const u=s*(w/2+.13)
   if(!sideAccess){
    rectBlock(u,back+landing/2,0,.34,landing,h+.31,style===2?rose:joint)
    cap(u,back+landing/2,h+.31,.4,landing,.106,ash)
   }
   for(let i=0;i<n;i+=2){
    const len=Math.min(n-i,2),y=b+(i+len)*rise+.24
    rectBlock(u,foot-(i+len/2)*depth,0,.35,depth*len,y,style===2?rose:joint)
   }
   overheadBar(u,foot,b+.32,u,top,h+.32,.17,style===2?0xd9ae8b:creamEdge)
   if(style!==3)for(const [v,y] of [[foot-.094,b],[top+.062,h]]){
    rectBlock(u,v,0,.5,.51,y+.64,style===2?rose:faceStone)
    cap(u,v,y+.61,.59,.61,.111)
    cap(u,v,y+.721,.35,.35,.135,joint)
    cap(u,v,y+.856,.239,.239,.206,ash)
   }
   if(style===3){
    for(const [v,y] of [[foot,b],[top,h]])B(u,v,y+.238,.101,.103,.69,bronze)
    overheadBar(u,foot,b+.916,u,top,h+.916,.109,bronze)
   }
  }
  return {top,foot,h}
 }
 // A frieze sits on individual tangent planes. Keep the reading direction
 // unchanged when viewed from the lake on the opposite side of the wall.
 function curvedTitle(text,angle,r,y,pitch,size,out=false){
  Array.from(text).forEach((ch,i)=>{
   if(ch===' ')return
   const a=angle+(i-(text.length-1)/2)*pitch/(R*r)*(out?-1:1)
   orbit(a,r,()=>lettering(0,0,y,ch,pitch,size,0x693d2f,false,false,true),out)
  })
 }
 function planter(x,z,y,w=2.41,d=1.58){
  rectBlock(x,z,y,w,d,.56,rose)
  cap(x,z,y+.56,w+.12,d+.12,.152,ash)
  cap(x,z,y+.712,w-.144,d-.138,.097,0x564633)
  repeat(5,w-.43,(a,_,i)=>{
   const p=y+.793+.092*(i%3)
   B(x+a,z,p-.16,.556,d-.258,.382,0x648337,1,.52)
   for(const s of pair)B(x+a+.126*s,z+.296*s,p+.222,.217,.197,.177,
       [0xfb9375,0xffce65,0xfffbcd,0xe16455,0xf49f88][i])
  })
 }
 // A thin course around the surveyed outline closes the ends of the roof
 // strips. The two arc walls can have different radii and different centres.
 function polar(a,r){return [r*Math.sin(a*R),-r*Math.cos(a*R)]}
 function sector(a,b,r,n){
  return Array.from({length:n+1},(_,i)=>polar(a+(b-a)*i/n,r))
 }
 function hall(pts,h,plinth=2.88,b=0,paint=faceStone,readingHall=false){
  const area=pts.reduce((u,[x,z],i)=>{
   const q=pts[(i+1)%pts.length]
   return u+x*q[1]-z*q[0]
  },0)
  const inward=area>0?1:-1
  const rows=[...new Set(pts.map(p=>p[1]))].sort((a,b)=>a-b)
  const each=fn=>pts.forEach((p,i)=>fn(p,pts[(i+1)%pts.length]))
  for(let j=1;j<rows.length;j++){
   const a=rows[j-1],n=Math.ceil((rows[j]-a)/1.15),d=(rows[j]-a)/n
   if(d<.0001)continue
   for(let i=0;i<n;i++){
    const z=a+d*(i+.5),edges=[]
    each(([x0,z0],[x1,z1])=>{
     if((z0>z)!==(z1>z)){
      let slope=(x1-x0)/(z1-z0)
      edges.push([x0+slope*(z-z0),Math.abs(slope)*d*.5+.164])
     }
    })
    edges.sort((p,q)=>p[0]-q[0])
    for(let k=1;k<edges.length;k+=2){
     const left=edges[k-1][0]+edges[k-1][1],right=edges[k][0]-edges[k][1]
     let x=(right+left)/2,w=right-left
     if(w<=.025)continue
     if(b<1)cover(x,z,w,d,0,.15)
     if(!readingHall)B(x,z,b,w,d,h-b,roofTop,felt)
     else {
      // The radial skylights are open all the way to the reading floor.
      // Keep their recess inside the metal curb, including on coarse rows.
      let from=left
      const slab=(u,v)=>{
       B((u+v)/2,z,h-.264,v-u,d,.264,roofTop,felt)
       B((u+v)/2,z,h-.347,v-u,d,.083,0xf8e6c6)
      }
      for(const [s,r,near,far] of [[-1,67.67,5.8,18.11],[1,67.098,5.84,27.9]]){
       const lo=Math.max(-z*Math.tan(near*R),Math.sqrt(Math.max(0,(r-4.73)**2-z*z)))
       const hi=Math.min(-z*Math.tan(far*R),Math.sqrt(Math.max(0,(r+4.73)**2-z*z)))
       if(hi<lo+.083)continue
       const u=s<0?-hi:lo,v=s<0?-lo:hi
       if(v<=from||u>=right)continue
       slab(from,Math.min(right,u))
       from=Math.max(from,v)
      }
      slab(from,right)
     }
    }
   }
  }
  each((p,q)=>side(p,q,w=>{
   if(w<.001)return
   const s=inward
   const cut=readingHall&&Math.abs((p[0]+q[0])/2)<5.87
   const base=cut?4.8:b
   rectBlock(0,s*.63,base,w+.11,1.38,h-base-.27,paint)
   if(plinth>base){
    rectBlock(0,s*.232,b,w+.15,.77,plinth-b,umber)
    cap(0,s*.07,plinth-.153,w+.25,.53,.19,rose)
   }
   cap(0,s*.3,h-.73,w+.36,1.19,.17,joint)
   cap(0,s*.21,h-.56,w+.43,1.19,.179)
   cap(0,s*.564,h-.381,w+.34,1.59,.41,ash)
   cap(0,s*.092,h+.029,w+.27,.42,.257,creamEdge)
  }))
 }
 function roofVault(a,b,z,h,r,rib=null){
  const len=b-a,mid=(a+b)/2,n=8,dy=r/n
  for(let i=0;i<n;i++){
   const w0=r*Math.sqrt(1-(i/n)**2),w1=r*Math.sqrt(1-((i+1)/n)**2)
   for(const s of pair){
    B(mid,z+s*w0,h+i*dy,len,.082,dy+.043,i%2?0x739bb3:0x80acc1,3,.189)
    B(mid,z+s*(w0+w1)/2,h+(i+1)*dy,len,w0-w1+.031,.087,0x8ac1d4,45)
   }
  }
  const runs=Math.round(len/2.24)
  const pt=(x,v,y)=>{const [u,w]=dot(x,v);return [u,Y+y,w]}
  const bay=len/runs
  for(const s of pair){
   let v=z+s*(r+.107),y=h-.025
   for(let i=0;i<=n;i++){
    const w=z+s*(i===n?0:r*sqrt(1-i*i/(n*n))+.067)
    const q=h+(i===n?r+.173:(i+1)*dy+.119),l=hypot(v-w,q-y)
    const c=s*(q-y)/l,normal=[bb*c,abs(w-v)/l,aa*c]
    let u=lerp(v,w,.958),k=lerp(y,q,.958)
    for(let d=0;d<runs;d++){
     const x=a+bay*d,p=x+(d?.047:.096),j=x+bay-(d===runs-1?.096:.047)
     face([pt(p,v,y),pt(j,v,y),pt(j,u,k),pt(p,u,k)],normal,
       [0x89b0c4,0x93baca,0x8eb5c6,0x99bcca][(d*13+i*7+(i>>1))%4],3)
     let m=d?x-.047:x
     face([pt(m,v,y),pt(p,v,y),pt(p,u,k),pt(m,u,k)],normal,0xe5e6dc,6)
    }
    face([pt(b-.096,v,y),pt(b,v,y),pt(b,u,k),pt(b-.096,u,k)],normal,0xd9d9cc,6)
    face([pt(a,u,k),pt(b,u,k),pt(b,w,q),pt(a,w,q)],normal,0xcbd8d9,6)
    if(rib!=null){
     // A short lead collar closes the gap between the last glazed
     // segment and the set-forward fanlight above the east door.
     const end=(v,y)=>{
      const a=Math.atan2(y-16.627,Math.abs(v-z))
      return pt(47.702,z+s*4.786*cos(a),16.627+4.786*sin(a))
     }
     face([pt(b,v,y),end(v,y),end(w,q),pt(b,w,q)],normal,
      i%2?0xb8b9b2:0xc5c4b9,6)
    }
    v=w;y=q
   }
  }
  for(let j=0;j<=runs;j++){
   const x=a+len*j/runs
   for(const s of pair){
    let px=z+s*r,py=h
    for(let i=1;i<=6;i++){
     const xx=z+s*r*Math.cos(i*Math.PI/12),yy=h+r*Math.sin(i*Math.PI/12)
     overheadBar(x,px,py,x,xx,yy,j===0||j===runs?.226:.114,rib??0xe6e7d8)
     px=xx;py=yy
    }
   }
   B(x,z,h+r+.087,.122,r*.973,.073,0xe1e6db,trim)
  }
  if(rib!=null)for(let j=1;j<6;j++){
   const a=j*PI/6
   B(mid,z+r*cos(a),h+r*sin(a)-.058,len,.064,.071,rib)
  }
  for(const s of pair)cap(mid,z+s*r,h-.204,len+.21,.318,.411,flash)
 }
 function library(){
  const west=[-37.212,-62.858],corner=[-26.531,-43.868]
  const east=[26.326,-43.719],opposite=[49.756,-61.572]
  hall([...sector(-31.16,31.16,47.337,20),east,opposite,[47.553,-67.898],
    ...sector(34.851,-14.995,83.723,26),[-23.282,-82.896],[-25.964,-75.331],
    [-30.351,-67.446],[-20.593,-44.079],[-24.031,-42.994]],15.32,2.88,0,faceStone,true)
  hall([[-7.412,-82.076],...sector(-5.27,-15.064,86.518,5),[-24.406,-78.418]],15.36)
  hall([[-24.15,-83.5],[-25.75,-76.501],[-29.13,-70.97],[-37.27,-62.88],[-33.12,-63.39],[-24.56,-70.78],[-22.42,-82.94]],13.13)
  hall([[46.236,-67.614],[50.951,-69.886],[53.654,-68.326],[53.997,-63.854],[48.745,-60.868],[42.591,-63.871]],14.95)
  hall([[-34.817,-64.525],[-26.024,-45.833],[-21.422,-42.892],[-17.521,-48.942],[-29.254,-70.655]],12.35)
  hall([west,corner,[-19.394,-47.829],[-30.043,-68.18]],13.11,0,8.02)
  hall([[-42.34,-65.152],[-48.328,-78.816],[-43.6,-80.34],[-40.847,-89.752],[-27.053,-87.856],[-27.52,-78.21],[-31.42,-71.43]],9.25,1.27)
  for(const s of pair){
   orbit(32.606*s,46.798,()=>squareTower('library'))
   for(let i=0;i<4;i++)orbit(s*(9.05+4.968*(i+.5)),47,()=>libraryBay(i+(s>0?1:0)))
  }
  turn(0,-47,0,()=>libraryEntry(false))
  turn(0,-85.426,180,()=>libraryEntry(true))
  for(const s of pair){
   curvedTitle(s<0?'李兆基图书馆':'LEE SHAU KEE LIBRARY',s*18.583,46.503,11.733,s<0?1.535:.603,s<0?1.04:.687)
   orbit(29.91*s,47.05,()=>{
    rectBlock(0,-.22,0,2.42,1.074,14.92)
    for(const y of [1.197,7.074,11.052,12.362,14.583])line(0,.21,y,2.77,.187,.46)
   })
  }
  for(let i=0;i<14;i++)orbit(6.821+26.392*i/13,83.976,()=>lakeBay(i),true)
  for(let i=0;i<3;i++)orbit(-8.11-i*1.926,86.976,()=>lakeBay(i+1),true)
  curvedTitle('李兆基图书馆',28.368,84.636,11.934,1.328,.929,true)
  curvedTitle('LEE SHAU KEE LIBRARY',14.814,84.636,11.934,.664,.713,true)
  for(const [a,r] of [[4.926,83.97],[35.14,83.97],[-5.864,86.86],[-14.224,86.86]])orbit(a,r,()=>{
   rectBlock(0,-1.67,0,3.48,4.18,15.47)
   rectBlock(0,-1.66,0,3.54,4.39,2.92,umber)
   for(const h of [2.84,7.93,11.36,12.49,14.72,15.37])line(0,.369,h,3.74,.181,.65)
   glazed(0,.501,12.79,.713,1.526,1,1,2)
  },true)
  side(east,opposite,w=>{
   repeat(7,w-1.325,(x,p,i)=>{
    for(const s of pair){
     const u=x+s*p*.224
     glazed(u,.176,1.14,1.19,5.83,i+(s>0?2:0),1,5)
     glazed(u,.176,8.28,1.22,2.49,i+3,1,2)
    }
    glazed(x,.11,12.27,1.882,1.94,i,2,1)
    rectBlock(x-p*.47,.179,1.04,.487,.422,10.51,ash)
   })
   for(const h of [.87,7.314,7.78,11.16,11.504,14.552])line(0,.21,h,w+.42,.177,.54)
  })
  libraryAnnex(west,corner)
  libraryRoof()
  libraryFoyer()
  turn(16.77,-64.158,90,readingCourt)
  turn(-5.096,-65.185,-90,cloudRoom)
  welcomeBridge()
  for(const [u,v,a] of [[-48.567,-85.904,5.38],[74.697,-40.462,-129.716],[53.475,-66.009,-129.716]])
   turn(u,v,a,lanternTower)
  libraryFlag()
 }
 // Furniture shares a common floor datum. Open aisles, shelving, steps and
 // solid worktops remain separate objects for first-person collision.
 function palm(x,z,y,scale=1){
  const p=scale
  B(x,z,y,.446*p,.446*p,.459*p,0x99694b)
  B(x,z,y+.414*p,.527*p,.527*p,.113*p,0xd49864)
  B(x,z,y+.527*p,.454*p,.454*p,.041*p,toe)
  B(x,z,y+.545*p,.117*p,.126*p,.892*p,0x815639)
  for(let j=0;j<9;j++)turn(x,z,j*137.5,()=>{
   const h=y+(1.23+.151*(j%4))*p,c=[0x567738,0x799849,0x3f703b,0x749441,0x88a953][j%5]
   overheadBar(0,.033*p,h-.237*p,0,.426*p,h+.075*p,.072*p,c)
   B(0,.347*p,h,.214*p,.343*p,.133*p,c,1,.19)
   B(0,.544*p,h-.113*p,.199*p,.216*p,.141*p,c,1,.13)
   B(0,.663*p,h-.251*p,.104*p,.139*p,.175*p,c,1,.17)
  })
 }
 function chair(x,z,h,a,paint,soft=false){
  turn(x,z,a,()=>{
   const r=soft?.407:.243,b=soft?.341:.393
   for(const s of pair){
    B(s*r*.723,0,h,.072,1.36*r,b,soft?toe:bronze)
    if(soft)B(s*r,0,h+b,.136,2*r,.314,paint)
    else B(s*r*.788,r*.865,h+b,.052,.061,.446,bronze)
   }
   B(0,0,h+b,r*2,r*1.925,soft?.162:.084,paint)
   B(0,r*.865,h+.609,r*1.951,soft?.184:.069,soft?.334:.296,paint)
   if(soft)B(0,r*.87,h+.466,r*1.936,.187,.167,paint)
  })
 }
 function desk(x,z,h,w,d,c=0xe2be8e){
  for(const s of pair)B(x+s*(w*.5-.106),z,h,.091,d-.16,.709,bronze)
  B(x,z,h+.677,w-.123,d-.096,.049,0x875933)
  B(x,z,h+.726,w,d,.073,c)
 }
 function bookcase(x,z,h,w,a,n=5){
  turn(x,z,a,()=>{
   const shades=[0x544541,0xd5ad7d,0x376071,0x907841,0xa14842,0xe1ddbd,0x7f958e,0x476b67,0xb3683b,0xc79d66]
   B(0,0,h,w,.148,n*.35+.18,0x70402b)
   for(const s of pair)B(s*(w-.087)/2,.132,h,.089,.433,n*.35+.207,0xb08455)
   for(let i=0;i<=n;i++){
    const y=h+.104+i*.35
    B(0,.139,y,w+.055,.454,.061,0xc69159)
    if(i===n)break
    repeat(Math.ceil(w/.137),w-.194,(u,p,j)=>{
     const t=j+Math.round(z*23)+i*7+Math.round(x*5)
     if(seedAt(t*2)<.107)return
     B(u,.199,y+.061,p-.009,.244,.174+seedAt(t*3)*.098,shades[Math.floor(seedAt(t+4)*10)])
     if(seedAt(t*7)>.476)B(u,.323,y+.105+seedAt(t)*.069,p-.03,.017,.029,0xe6d8c1)
    })
   }
  })
 }
 function lampDrop(x,z,y,b,r=.217){
  B(x,z,y+.054,.036,.036,b-y-.054,metal)
  B(x,z,y+.082,r*1.202,r*1.202,r*.498,bronze)
  B(x,z,y,r*2,r*2,.091,metal)
  B(x,z,y-.081,r*1.587,r*1.587,.115,0xffeac6,4,.848)
  B(x,z,y-.141,r*.926,r*.926,.071,0xffefd6,4)
 }
 function libraryFoyer(){
  const y=.534
  B(0,-65.589,0,6.342,40.675,y,0xf1e8d8,tile,-1.093)
  B(0,-65.716,0,10.826,23.624,y,0xf1e8d8,tile,-1.093)
  for(const s of pair){
   B(s*2.759,-65.835,y,.074,39.406,.009,0x765c47)
   B(s*2.932,-65.835,y,.11,39.406,.011,0xb99160)
   rectBlock(s*4.257,-54.091,0,2.36,.277,4.531,ash)
   rectBlock(s*4.257,-77.229,0,2.36,.52,4.531,ash)
   for(const [z,a] of [[-49.983,0],[-81.431,180]]){
    turn(3.076*s,z,90*s,()=>{
     B(0,0,y,7.968,.13,2.941,0xe6d1ae,tile)
     B(0,.111,y,8.009,.137,.238,0x614636)
     for(const u of [-2.408,0,2.408]){
      B(u,.095,y+.819,.979,.14,1.593,0x724733)
      B(u,.179,y+.888,.866,.058,1.472,u===0?0x236056:0xffecd1)
      for(let j=0;j<4;j++)B(u,.22,y+1.102+j*.123,.667-(j%3)*.116,.035,.055,u===0?0xdad8b2:0xac7c49)
      B(u,.229,y+1.753,.651,.047,.426,u===0?0xe9be73:0x608691)
     }
    })
    for(const d of [-2.597,-.033,2.537])B(s*1.681,z+d,3.256,.306,.324,.071,0xffe9b2,4)
   }
   for(const u of [s*.798,s*2.197]){
    B(u,-51.317,y,.292,1.216,1.032,0xb9b4a5)
    B(u,-51.317,y+1.032,.336,1.234,.128,metal)
    B(u,-50.933,y+1.161,.191,.326,.033,0x63ae8c,4,.552)
    B(u,-51.067,y+.532,.339,.081,.443,0x54879a,15,.319)
   }
   for(const z of [-50.063,-78.821])B(0,z,y,5.937,.152,.012,bronze)
  }
  rectBlock(0,-65.64,4.68,10.816,23.481,.369,0xf5e3c4)
  for(const z of [-49.98,-81.482]){
   B(0,z,3.338,6.331,8.129,.133,0xd7be97)
   repeat(26,6.142,x=>B(x,z,3.272,.096,8.013,.107,0xaa7444))
   B(0,z-3.057,3.144,2.386,.287,.117,0xf7e5ae,4)
  }
  for(const z of [-54.63,-76.721])turn(0,z,z<-60?0:180,()=>{
   for(const s of pair){
    rectBlock(s*4.261,0,y,2.274,.61,4.23,ash)
    rectBlock(s*2.934,0,y,.557,.786,4.23,0xeee1c9)
    cap(s*2.934,.076,y,.664,.944,.877,0x533e37)
    cap(s*2.934,.072,4.179,.714,.888,.26)
    palm(s*4.206,1.047,y,1.19)
   }
   B(0,0,3.433,6.539,1.33,1.273,0xf0debf,tile)
   B(0,.72,3.501,3.938,.161,.693,0x754630)
   lettering(0,.835,3.862,z<-60?'日 湖':'中 心 广 场',2.569,.38,0xffe3a5)
   line(0,.144,4.518,10.781,.179,1.762)
  })
  for(const z of [-58.071,-65.337,-72.748]){
   ring(0,z,3.833,1.177,.116,.142,0x684837,0,20)
   ring(0,z,3.721,1.175,.132,.125,0xffedc6,4,20)
   for(const s of pair)B(s*1.171,z,3.919,.047,.048,.768,bronze)
   ring(0,z,y+.003,1.194,.113,.009,0xc19d71,0,20)
  }
  for(const z of [-57.186,-74.163])for(const s of pair)
   B(s*3.87,z,4.542,.294,2.897,.1,0xfff5cb,4)
  for(const [a,b] of [[-77.307,-71.021],[-59.353,-54.017]])
   rectBlock(-5.094,(a+b)/2,0,.321,b-a,4.781,ash)
  for(const [a,b] of [[-77.332,-71.231],[-57.108,-54.048]])
   rectBlock(5.377,(a+b)/2,0,.373,b-a,4.781,ash)
  turn(-4.794,-57.208,-90,()=>{
   B(0,0,.528,4.3,.29,3.652,0x2c544a)
   B(0,.203,2.231,3.81,.074,.045,goldLight)
   lettering(0,.226,2.854,'李兆基图书馆',3.583,.577,0xffe2ac,false,false,true)
   lettering(0,.226,2.471,'LEE SHAU KEE LIBRARY',3.46,.21,0xffe2ac)
   B(0,1.548,y,3.893,.856,1.02,0x825534)
   repeat(28,3.746,u=>B(u,1.994,y+.089,.067,.074,.872,0xc0935d))
   B(0,1.548,y+1.02,4.025,.936,.113,creamEdge)
   B(0,2.049,y+.38,1.765,.137,.399,0x284f47)
   lettering(0,2.144,y+.587,'咨询服务',1.47,.286,0xfff0c9)
   for(const u of [-1.073,1.073]){
    B(u,1.343,y+1.112,.089,.137,.339,metal)
    B(u,1.364,y+1.31,.739,.116,.447,metal)
    B(u,1.442,y+1.476,.143,.055,.117,flash)
   }
  })
  turn(4.732,-73.847,90,()=>{
   B(0,0,y,4.677,.628,3.753,0xb7875e)
   for(let i=0;i<3;i++){
    const x=(i-1)*1.362
    B(x,.392,y+.256,1.091,.289,2.428,0xf9ecd4)
    B(x,.61,y+.719,.855,.179,1.881,0x605342)
    B(x,.724,y+.798,.723,.112,1.714,[0x2c7778,0xad6344,0x658484][i])
    lettering(x,.81,y+1.667,['南中庭','云听书房','阅览区'][i],1.414,.318,creamEdge,true)
    B(x,.821,y+.449,1.156,.449,.132,0xf9ecd4)
   }
  })
 }
 // The photographed south court sits beneath the longer fan of roof glass.
 // Distances along this aisle run from the lobby (+z) to the moon gate (-z).
 function readingCourt(){
  const h=.534,patio=.844
  B(0,0,0,14.587,22.914,h,0xf5eada,tile,-1.313)
  // Two curved risers lead to the parasol tables. Each tread has its own
  // collision surface. Leave the carpeted entrance level by the columns.
  repeat(35,14.391,(x,d)=>{
   const last=x>2.133?1.877:7.721-2.889*Math.sin((x+1.506)*.286)
   for(const [step,dy,paint] of [[0,.155,0x3e3634],[1,.31,0xc9c4b3]]){
    const z=last-.415*step
    B(x,(z-11.424)/2,h,d,z+11.424,dy,paint,tile,-.603)
    B(x,z-.102,h+dy,d,.21,.024,0x534942)
    B(x,z-.157,h+dy+.024,d,.044,.012,0xb3a78d)
   }
  })
  for(const z of [-9.056,-5.518,-1.98,1.558,5.096,8.634]){
   const hi=z<2?7.189:z<4?1.966:z<7?-.136:-3.642
   B((hi-7.19)/2,z,patio,hi+7.19,.085,.011,0x5f5042)
  }
  for(const u of [-6.571,-2.785,1.807,6.491]){
   const z=7.121-2.889*Math.sin((u+1.506)*.286)
   B(u,(z-11.42)/2,patio,.072,z+11.42,.009,0x524640)
  }
  for(const z of [-7.022,.121]){
   ring(-1.056,z,patio+.004,.765,.107,.017,0x3f3a36,0,18)
   disc(-1.056,z,patio+.008,.693,.018,0xe3dcc0,0,12)
   for(let i=0;i<12;i++)turn(-1.056,z,i*30,()=>B(0,.487,patio+.027,.203,.063,.015,0xbca683))
  }
  // Three side steps and five at the end reach the higher lounge.
  B(4.741,-4.738,h,4.935,13.397,.805,0xb7ae98,tile,-.853)
  for(let i=0;i<5;i++){
   const y=h+(i+1)*.161,z=3.58-i*.36
   B(4.839,z,h,3.467,.361,y-h,0x40342d)
   B(4.839,z+.143,y,3.467,.059,.015,0xb0a282)
  }
  for(let i=0;i<3;i++){
   const y=patio+(i+1)*.165,x=1.472+i*.32
   B(x,-5.532,patio,.332,2.516,y-patio,0x473d33)
   B(x-.128,-5.532,y,.055,2.516,.016,0xb9a682)
  }
  B(4.839,3.98,h,3.475,.333,.017,0xb9a991,tile,-.74)
  for(const x of [-6.473,-3.422,3.422,6.473]){
   B(x,11.393,h,.742,.711,4.065,0xe8d6b8,tile)
   B(x,11.393,h,.814,.799,.839,0x504039)
   for(const [y,w,d] of [[.612,.926,.117],[1.323,.861,.093],[4.017,.83,.134],[4.15,.979,.167],[4.312,1.143,.211]])
    cap(x,11.393,y,w,w,d,y<2?0x504039:creamEdge)
  }
  rectBlock(0,11.538,4.436,14.696,.555,10.729,ash)
  for(const [h,w,c] of [[4.446,.841,ash],[4.687,.996,creamEdge],[8.073,.842,creamEdge],[11.484,.84,joint],[11.666,.97,creamEdge],[14.546,.917,creamEdge]])
   cap(0,11.427,h,14.471,w,.173,c)
  turn(0,11.17,180,()=>{
   for(const y of [4.961,8.436,12.142]){
    for(let i=-2;i<=2;i++)glazed(i*2.816,.022,y,1.56,2.132,i+6,2,3,0x77a2ad)
   }
   B(0,.404,3.78,4.451,.258,.629,0x2f594e)
   lettering(0,.568,4.095,'图书馆大厅',3.127,.411,0xffe9bd)
  })
  turn(0,11.73,0,()=>{
   B(0,.178,3.691,4.773,.283,.669,0x2e5549)
   lettering(0,.365,4.039,'南中庭',2.416,.536,0xffedbe)
  })
  moonCourt()
  readingGalleries()
  lounge()
 }
 function moonCourt(){
  const z=-11.47,y=8.293,r=2.997,th=.466
  // The square school seal belongs to a balcony behind a pierced wall.
  // Both apertures reveal a second, more distant row of dark window bays.
  rectBlock(0,z,y+r,14.582,th,15.098-y-r,ash)
  for(const s of pair){
   rectBlock(s*5.141,z,y-r,4.293,th,2*r,ash)
   rectBlock(s*6.743,z,.534,1.106,th,y-r-.534,ash)
   roundel(s*6.742,z+.237,2.097,.368)
   rectBlock(s*6.437,z-2.962,.526,.355,5.901,4.362,ash)
  }
  for(let i=0;i<14;i++){
   const t=r/14,span=r*Math.sqrt(1-((i+.5)/14)**2)
   for(const s of pair)for(const dir of pair){
    const level=y+(dir>0?i:-1-i)*t
    rectBlock(s*(span+r)/2,z,level,r-span+.002,th,t,ash)
    const out=r*Math.sqrt(1-(i/14)**2)
    cap(s*(out+span+.151)/2,z+.264,level,out-span+.155,.206,t,0xc6b59a)
    cap(s*(out+span+.437)/2,z+.304,level,out-span+.137,.262,t,creamEdge)
   }
  }
  for(const s of pair)cap(0,z+.234,s<0?y-r-.163:y+r,2.015,.248,.163,creamEdge)
  repeat(29,12.399,(x,w)=>{
   let base=3.983-.02562*x*x
   rectBlock(x,z,base,w+.002,th,y-r-base,ash)
   cap(x,z+.231,base,w+.002,.18,.139,creamEdge)
   cap(x,z+.238,base+.126,w+.003,.192,.069,joint)
  })
  for(const [h,c] of [[3.995,joint],[4.116,creamEdge],[4.921,creamEdge],[11.592,joint],[11.736,creamEdge],[11.984,shade],[14.711,creamEdge]])
   line(0,z+.276,h,14.47,.137,.29,c)
  cap(0,z+.403,3.952,1.838,.232,1.171,joint)
  cap(0,z+.525,4.013,1.642,.139,1.051,creamEdge)
  roundel(0,z+.557,4.549,.358)
  roundel(5.697,z+.206,10.562,.545,true)
  for(let i=-1;i<=1;i++)glazed(i*1.062,z+.227,12.712,.711,1.325,i+2,1,1)
  rectBlock(0,z-3.315,4.12,14.598,.374,10.991,0xac9676)
  for(const s of pair)rectBlock(s*7.119,z-1.66,4.124,.363,3.447,10.944,0xb59b72)
  for(const h of [4.658,8.63,12.722]){
   B(0,z-1.926,h-.392,14.282,3.097,.287,0xbda785,tile)
   for(let j=-4;j<=4;j++)glazed(j*1.329,z-3.071,h,.804,h>12?1.962:2.712,j+1,1,3,0x46626c)
  }
  rectBlock(0,z-1.086,y-.893,8.687,1.541,1.825,0xe5ceab)
  for(const h of [y-.994,y+.931]){
   line(0,z-1.041,h,8.792,.134,1.763,joint)
   line(0,z-.147,h+.063,8.817,.119,.194)
  }
  for(const [u,d,w,c] of [[-.194,.217,2.319,joint],[-.035,.168,2.177,ash],[.091,.134,2.035,creamEdge]])
   cap(0,z+u,y-w/2,w,d,w,c)
  for(let i=-7;i<=7;i++){
   const dy=.11*i,w=Math.sqrt(.836**2-dy**2)
   B(0,z+.178,y+dy-.055,w*2,.083,.111,0x914933,34)
   if(Math.abs(i)<=5)B(0,z+.223,y+dy-.055,Math.sqrt(.612**2-dy**2)*2,.042,.111,0xffe5bb,34)
  }
  lettering(0,z+.281,y+.049,'复旦',1.021,.544,0x803925,false,false,true)
  lettering(0,z+.277,y-.676,'1905',.806,.175,0xffeac1)
  lettering(0,z+.277,y+.685,'FUDAN',.845,.204,0xffeac1)
  B(0,z-2.901,0,12.74,5.941,.844,0xe1d3bf,tile,-1.19)
  rectBlock(0,z-3.008,4.048,12.697,5.826,.343,0xf5e8c9)
  rectBlock(0,z-5.822,0,12.772,.349,4.13,ash)
  for(let j=-3;j<=3;j++)glazed(j*1.133,z-5.619,.916,1.063,2.739,j+6,1,3,0x85a9b1)
  for(const s of pair){
   palm(s*4.951,z-4.781,.844,1.352)
   for(const v of [-1.392,-3.833])B(s*2.825,z+v,3.906,.158,.158,.146,0xffe7b7,4)
  }
 }
 function readingGalleries(){
  const W=7.192,Z=11.421,f=.844,second=4.903
  for(const s of pair)turn(s*W,0,s*90,()=>{
   for(const [h,c] of [[4.372,ash],[4.585,creamEdge],[4.728,joint],[8.078,ash],[11.545,joint],[11.763,creamEdge],[14.578,creamEdge]])
    line(0,.024,h,Z*2,.159,.681,c)
   repeat(5,2*Z,(x,p,i)=>{
    for(const t of pair){
     const u=x+t*(p/2-.203)
     rectBlock(u,-.042,.533,.49,.612,14.511,ash)
     rectBlock(u,.202,.536,.314,.341,10.633,0xf1dfc4)
     for(const h of [4.023,4.908,10.807])cap(u,.208,h,.419,.496,.168)
    }
    const pane=3.13
    for(const t of pair){
     const u=x+t*1.668
     rectBlock(u,-.041,.554,.392,.521,3.845,ash)
     line(u,.229,.831,.511,.217,.337,joint)
     line(u,.204,3.315,.537,.111,.346)
     cap(u,.229,1.024,.113,.242,2.291)
    }
    repeat(13,pane,(dx,w)=>{
     const low=3.388-.159*dx*dx
     rectBlock(x+dx,-.089,low,w,.522,4.451-low,ash)
     cap(x+dx,.191,low-.069,w,.229,.157,creamEdge)
    })
    B(x,.247,3.739,2.806,.113,.372,0x988874,18,.71)
    line(x,.269,4.191,pane+.22,.102,.288,0xf4e5d1)
    const k=x-p/2+.239
    B(k,.471,2.153,.276,.243,1.079,metal)
    for(let j=0;j<3;j++)B(k,.575,2.261+j*.281,.197,.144,.231,0xffe9c6,4,.861)
    roundel(k,.393,3.904,.188)
    if(s<0){
     // Both the ground and the reading balcony open through the masonry.
     B(x,-.011,4.618,3.837,.679,.285,0xe1cfad,tile,-1.1)
     rectBlock(x,-.081,4.903,3.83,.493,.845,ash)
     line(x,.011,5.732,3.807,.167,.726)
     for(const t of pair)rectBlock(x+1.639*t,-.017,5.761,.524,.516,2.337,ash)
     rectBlock(x,-.052,7.55,3.814,.605,.924,ash)
     lampDrop(x,-.467,6.946,7.669,.201)
     for(const t of pair)rectBlock(x+1.613*t,-.022,8.366,.648,.549,3.291,ash)
     soffit(x,-.016,9.775,1.362,.564,ash,6)
     moulding(x,.292,9.775,1.362,.183,.274,creamEdge,6)
     rectBlock(x,-.014,11.138,3.987,.574,.664,ash)
     repeat(11,2.813,(u,w)=>{
      const v=.638-.31*u*u
      B(x+u,v*.5-.171,8.306,w+.003,v+.516,1.092,0xead9b9,tile)
      cap(x+u,v*.5-.171,9.398,w+.009,v+.649,.141)
      cap(x+u,v*.5-.121,8.199,w+.009,v+.547,.132,joint)
     })
     lampDrop(x,-.296,10.27,11.719,.209)
     rectBlock(x,-.084,11.747,p,.519,3.441,ash)
     glazed(x,.133,12.494,1.489,1.824,i,2,2,0x72909a)
    }else{
     rectBlock(x,-.324,.533,p,.228,14.531,ash)
     rectBlock(x,-.092,4.619,p,.272,10.471,0xf0ddbb)
     glazed(x,-.216,.992,2.973,1.526,i+2,3,2)
     fanlight(x,-.211,2.517,.997,col(i+2),i+2)
     for(const t of pair){
      glazed(x+t*.932,.051,5.508,1.035,2.065,i+1,1,3)
      sill(x+t*.932,.124,5.508,1.021)
      archWindow(x+t*.957,.049,8.666,1.091,2.563,i+3,true)
      glazed(x+t*.914,.04,12.363,1.053,1.738,i,1,2)
     }
    }
    for(const t of pair)B(x+t*1.58,.475,14.831,.115,.147,.136,0xfff6dd,4)
   })
  })
  // The upper floor is continuous except for the run of the stairs.
  B(-9.971,0,0,5.601,22.971,f,0xd9c3a4,tile,-1.14)
  B(-9.009,0,second-.304,3.714,22.943,.304,0xe4d2af,tile,-1.14)
  rectBlock(-12.783,0,0,.311,22.928,15.11,0xdbc5a1)
  for(const s of pair)rectBlock(-9.958,s*11.461,0,5.942,.439,15.115,ash)
  for(const y of [8.206,11.805])B(-9.965,0,y,5.673,22.931,.303,0xdbc6a7,tile,-1.129)
  const start=4.827,run=.312,rest=.819,finish=start-run*24-rest
  for(const [a,b] of [[-11.483,finish],[start,11.484]])
   B(-11.772,(a+b)/2,second-.307,1.871,b-a,.307,0xe9d1b0,tile,-1.1)
  const riser=(second-f)/24
  for(let n=0;n<24;n++){
   const z=start-run*(n+.5)-(n>=12?rest:0),y=f+(n+1)*riser
   B(-11.731,z,y-.249,1.71,run+.018,.249,joint,tile)
   cap(-11.731,z+.015,y-.037,1.745,run+.02,.037)
   B(-11.731,z+.108,y,1.641,.026,.011,0x5d5147)
  }
  const landing=start-12*run
  B(-11.734,landing-rest/2,f+12*riser-.299,1.756,rest,.299,0xd5c4a8,tile,-.991)
  for(const t of pair){
   // The aisle side needs a post on every tread. The opposite side
   // runs against a solid wall and keeps its wider spacing.
   const x=-11.739+t*.816,spacing=t>0?1:2
   for(const i of [0,1]){
    const z=start-(12*run+rest)*i,y=f+12*riser*i
    for(const level of [.491,1.022])overheadBar(x,z,y+level,x,z-12*run,y+12*riser+level,.072,bronze)
    for(let j=0;j<=12;j+=spacing)B(x,z-run*j,y+j*riser-.021,.062,.072,1.074,metal)
   }
   B(x,landing-rest/2,f+12*riser+.977,.069,rest,.092,bronze)
  }
  railing([-10.817,start],[-10.817,finish],second)
  railing([-10.817,start],[-12.596,start],second)
  for(const h of [f,second]){
   for(const k of [-1,1]){
    const z=k*7.724
    for(const u of [-1.522,1.522]){
     // Keep the far end fixed. Leave room to turn at the foot of the
     // stairs and keep the upper shelf clear of the railing.
     const cut=k>0&&u<0?(h===f?1.33:.384):0
     bookcase(-12.49,z+u+cut/2,h,2.926-cut,-90)
    }
    bookcase(-9.443,k*11.128,h,2.74,k>0?180:0)
    desk(-9.346,z,h,1.323,.918)
    chair(-9.346,z+.734,h,3,0x528277)
    chair(-9.346,z-.734,h,177,0x528277)
   }
   for(let j=-3;j<=3;j++)B(-9.364,j*3.172,h+3.146,.232,1.926,.068,0xffeac2,4)
   turn(-12.594,h===f?4.443:-2.796,-90,()=>{
    // Keep the reading room sign above the rising handrail.
    const sign=h+(h===f?2.075:1.826)
    B(0,0,sign-.255,1.414,.132,.491,0x375850)
    for(const side of pair)B(0,.068,sign-.009+side*.218,1.376,.014,.018,0xcab282)
    lettering(0,.093,sign,h===f?'2F 阅览':'1F 大厅',1.291,.281,creamEdge)
   })
  }
  for(const z of [-9.096,-4.511,0,4.511,9.096]){
   turn(-12.611,z,-90,()=>{
    glazed(0,.012,9.026,2.633,2.154,3,3,2)
    if(Math.abs(z)>6)glazed(0,.012,5.383,2.274,2.147,2,3,2)
   })
   if(Math.abs(z)<8)palm(-8.071,z+1.938,second,.826)
  }
 }
 function bookStack(x,z,h,k=1){
  for(let i=0;i<k;i++){
   const y=h+i*.046
   B(x,z,y,.267,.184,.041,i%2?0x3e685d:0xab402d)
   B(x+.011,z+.008,y+.008,.247,.173,.026,0xffedbf)
  }
 }
 function tableRound(x,z,y,r=.565){
  B(x,z,y,.39,.394,.076,0x504137)
  B(x,z,y+.073,.089,.094,.601,bronze)
  disc(x,z,y+.67,r,.059,0xcf995f,0,8)
  disc(x,z,y+.729,r,.026,0xefd2a2,0,8)
  bookStack(x+.137,z+.158,y+.755,2)
 }
 function parasol(x,z,y){
  B(x,z,y,.081,.083,2.812,0xe7e4d4)
  B(x,z,y+2.813,.142,.142,.116,0xbb8c53)
  for(let j=0;j<6;j++){
   const w=2.611-.415*j
   B(x,z,y+2.335+.076*j,w,w,.079,j%2?0xfff0d0:0xfff8e5)
  }
  for(let a of axes)turn(x,z,a,()=>{
   overheadBar(0,0,y+2.678,1.278,1.278,y+2.287,.043,0xcdbe93)
   overheadBar(0,0,y+2.688,0,1.291,y+2.288,.053,0xccbf9f)
   overheadBar(0,0,y+2.078,0,.76,y+2.405,.044,0xd3c7ad)
  })
 }
 function trough(x,z,y,w,d,c=0x897861){
  B(x,z,y,w,d,.422,c,tile)
  B(x,z,y+.422,w+.063,d+.066,.072,0xcabfa2)
  B(x,z,y+.494,w-.083,d-.084,.041,0x534534)
  const n=Math.ceil(Math.max(w,d)/.343)
  repeat(n,Math.max(w,d)-.183,(u,p,i)=>{
   const h=.169+seedAt(i+17)*.224,xx=x+(w>d?u:0),zz=z+(w>d?0:u)
   B(xx,zz,y+.517,w>d?p:.397,w>d?.393:p,h,[0x779444,0x496d31,0x8a9c50][i%3],1,.134)
   B(xx+.064,zz-.123,y+.481+h,.246,.213,.153,[0x59793b,0x90a548,0x447740][i%3],1,.234)
  })
 }
 function lounge(){
  const patio=.844,high=1.339,h=.534
  // Six independent cream canopies sit between the aisle and the arches.
  const seats=[0x9c5235,0x3d7166,0x97a043,0xaf9775,0x6e7372,0xe4cfab]
  for(const [i,z] of [8.956,6.006,2.817,-.826,-4.794,-8.646].entries()){
   const x=-5.328+.108*Math.cos(i*15)
   tableRound(x,z,patio)
   parasol(x,z,patio)
   for(let j=0;j<4;j++){
    const a=(j*90+13+i*7)*R
    chair(x-Math.sin(a)*.824,z+Math.cos(a)*.824,patio,a/R+i*3,seats[(j+i)%6])
   }
   if(i===2||i===4){
    desk(-2.976,z,patio,1.153,.779)
    bookStack(-2.999,z+.141,patio+.8,2)
    for(const t of pair)chair(-2.968,z+t*.699,patio,t>0?0:180,seats[i+1])
   }
  }
  for(let j=0;j<3;j++){
   const z=-1.71+j*2.121
   desk(.977,z,patio,1.338,.736)
   bookStack(.984,z+.127,patio+.799,1+j)
   for(const t of pair){
    chair(.943,z+t*.613,patio,t>0?0:180,seats[(j+(t>0?1:3))%6])
    B(.979+t*.683,z-.481,patio,.055,.091,1.919,metal)
   }
   B(.979,z-.484,patio+1.848,1.491,.469,.123,metal)
   repeat(6,1.411,(u,p,i)=>B(.979+u,z-.47,patio+1.936,p,.487,.126+seedAt(j*8+i*2)*.171,seats[1+i%2],1,.26))
   for(const s of pair)lampDrop(.979+s*.474,z-.236,patio+1.592,patio+1.904,.147)
  }
  for(const [x,z,w,d,y] of [[2.582,2.083,.533,3.631,h],[6.881,2.841,.494,1.821,h],
      [2.312,-.973,.642,5.587,high],[2.312,-8.214,.635,2.803,high],[.995,4.139,1.957,.493,h],
      [-6.29,-10.909,1.569,.532,patio],[-6.327,10.793,1.291,.544,h]]){
   trough(x,z,y,w,d)
  }
  for(const [x,z,y] of [[2.597,3.822,h],[6.879,3.798,h],[2.359,-3.934,high],[2.359,-6.898,high],[-6.868,10.793,h],[2.072,4.142,h]]){
   B(x,z,y,.363,.349,.612,0x403731)
   B(x,z,y+.6,.289,.274,.456,0xffe4b5,4)
   for(let j=0;j<5;j++)B(x,z,y+.633+j*.086,.321,.327,.026,metal)
   B(x,z,y+1.061,.344,.347,.101,metal)
  }
  for(let i=0;i<3;i++){
   const z=-.257-i*3.423
   for(const t of pair)chair(5.854,z+t*.713,high,t>0?-1:181,i===1?0xc4cdba:0x97a99d,true)
   chair(3.192,z,high,87,i%2?0xe5d6bc:0x8f9b97,true)
   tableRound(5.119,z,high,.427)
  }
  palm(5.958,-9.932,high,2.705)
  palm(1.882,4.884,h,1.173)
  palm(-6.587,2.173,patio,.934)
  turn(1.003,-8.673,0,()=>{
   B(0,0,patio,2.624,1.013,1.019,0x755239)
   repeat(24,2.58,u=>B(u,.523,patio+.081,.051,.095,.832,0xab7547))
   B(0,0,patio+1.017,2.756,1.117,.11,0xeadabc)
   for(const s of pair)for(const t of pair)B(s*1.233,t*.433,patio,.063,.056,2.482,metal)
   B(0,0,patio+2.484,2.69,1.102,.153,metal)
   repeat(10,2.642,(x,p,i)=>B(x,.21,patio+2.63,p+.018,.501,.122+seedAt(i*7+2)*.221,i%2?0x60793e:0x84974d,1,.178))
   B(0,.442,patio+1.978,2.134,.098,.481,0x33564a)
   lettering(0,.517,patio+2.217,'咖 啡  COFFEE',1.897,.263,0xffe3a1)
   B(-.799,-.043,patio+1.127,.731,.713,.712,0xa69f91)
   B(-.799,.301,patio+1.214,.555,.128,.426,0x363137)
   for(const s of pair)B(-.797+s*.143,.386,patio+1.613,.082,.11,.215,metal)
   for(let i=0;i<4;i++)B(-.301+i*.142,.349,patio+1.128,.103,.109,.181,i%2?0xddd0a5:creamEdge)
   for(let j=0;j<3;j++){
    B(.722,.018,patio+1.149+.205*j,.836,.668,.043,0x644632)
    for(let i=0;i<4;i++)B(.441+.182*i,.206,patio+1.196+.205*j,.138,.192,.091,i%2?0xd08d43:0xf2c974)
   }
  })
 }
 function cloudRoom(){
  const h=.534,cedar=0xbf8854
  B(0,-7.714,0,11.949,15.601,h,0xe0c8a6,tile,-.976)
  rectBlock(0,-15.463,0,11.964,.427,4.724,cedar)
  B(0,-7.667,4.54,11.981,15.733,.24,0xefd5b4)
  repeat(46,11.82,x=>B(x,-7.661,4.374,.094,15.439,.247,0xb78757))
  for(const s of pair){
   const x=5.911*s
   rectBlock(x,-7.691,0,.328,15.617,4.581,0xf6ead0)
   rectBlock(4.872*s,0,0,2.107,.379,4.712,0xca9b69)
   rectBlock(3.583*s,0,0,.573,.312,4.586,0xa0693c)
   rectBlock(3.583*s,.024,h,.646,.451,.613,0x694937)
   for(const z of [-4.311,-9.283]){
    turn(5.678*s,z,s*90,()=>{
     B(0,.044,1.491,3.921,.155,2.238,0x785037)
     glazed(0,.142,1.568,3.743,2.093,s+5,5,2,0x7d9fa4)
     B(0,.264,1.376,4.132,.479,.138,cedar)
     B(0,.268,3.644,4.146,.413,.176,cedar)
    })
    desk(2.827*s,z,h,2.927,1.183)
    for(const t of pair){
     const u=2.827*s+t*.736
     lampDrop(u,z,3.017,4.442,.294)
     for(const k of pair){
      chair(u,z+k*.898,h,k>0?0:180,0x356a61)
      if(s*t*k>0)bookStack(u+.183,z+.303*k,h+.799,2)
      else{
       B(u,z+k*.266,h+.796,.558,.317,.037,0x535960)
       B(u,z+k*.099,h+.798,.557,.071,.373,0x454f54)
       B(u,z+k*.137,h+.841,.491,.032,.295,0xa4c6c9,3,.657)
      }
     }
     B(u,z,h+.799,.065,.065,.446,0x604638)
     B(u,z,h+1.248,.617,.171,.112,0x2b5d4d)
     B(u,z,h+1.22,.588,.155,.039,0xffe9ad,4)
    }
   }
   for(const z of [-1.887,-7.027,-12.17])B(s*5.119,z,4.271,.437,.724,.154,0xfff0bf,4)
   B(s*1.035,-7.195,h,.076,14.388,.012,0x976e45)
   palm(s*4.721,-1.396,h,1.169)
   for(const z of [-1.024,-12.107])B(s*4.911,z,3.877,.39,.396,.604,0xfffcdb,4)
   for(const k of [-1,1]){
    const x=(3.138+1.167*k)*s
    bookcase(x,-15.106,h,2.245,0,7)
    lampDrop(x,-14.142,3.133,4.37,.299)
   }
   chair(3.811*s,-12.629,h,s*54,0xe4dccc,true)
   chair(2.181*s,-12.741,h,s*-51,0xb7694a,true)
   tableRound(3.018*s,-11.893,h,.434)
  }
  B(0,-15.011,h,1.441,.514,3.981,cedar)
  lettering(0,-14.714,2.486,'云听书房',2.614,.594,0xffefca,true,true,true)
  B(0,.015,3.613,7.162,.367,.986,0xa16c46)
  B(0,.231,3.677,4.268,.156,.778,0x355f59)
  lettering(0,.341,4.076,'开 架 阅 读',3.515,.476,0xfff1cb)
 }
 // Fanlight bars are folded steel with a shallow rectangular section.
 // Keep stone archivolts stepped, like the other pixel buildings. Tangent
 // chords meet at the outer edge so the fine inner rings stay open.
 function leeArc(x,z,y,r,t,d,c,n,closed=false){
  const step=(closed?2:1)*PI/n,len=(2*r+t)*Math.tan(step*.5)+.002
  for(let i=0;i<n;i++){
   const a=(i+.5)*step
   B(x+r*cos(a),z,y+r*sin(a)-t/2,len,d,t,c,overheadSteel,a+PI/2)
  }
 }
 function leeGlass(z,y,r,c,v,n){
  const h=r/n
  for(let i=0;i<n;i++){
   const u=r*Math.sqrt(1-((i+.46)/n)**2)
   B(0,z,y+i*h,2*u,.105,h,c,3,v)
  }
 }
 // Square head, circular glazing bar and a single cross on both towers
 // and the two small lights in the spandrels of the main entrance.
 function leeEye(x,z,y,r){
  const w=2.24*r
  rectBlock(x,z+.035,y-w*.703,w*1.457,.165,w*1.406,ash)
  cap(x,z+.092,y+w*.554,w*1.408,.252,r*.189,joint)
  B(x,z+.134,y-w*.55,w*1.107,.154,w*1.1,0x69584c)
  B(x,z+.193,y-r,r*2,.117,r*2,0xb2c1be,3,.578)
  leeArc(x,z+.275,y,r*.915,r*.131,.063,metal,12,true)
  B(x,z+.283,y-r,.131*r,.081,r*2,metal)
  B(x,z+.288,y-.065*r,r*2,.08,.13*r,metal)
 }
 function leeTowerWindow(z,b,idx){
  const y=b+.402,spring=15.302,r=.824,c=[0x69909f,0x688590,0x587585,0x7394a0][idx]
  B(0,z+.099,y-.053,1.744,.127,spring-y+.055,deep)
  B(0,z+.183,y,r*2,.086,spring+r-y,c,3,seedAt(idx))
  soffit(0,z+.175,spring,.889,.244,faceStone,4)
  // Pairs of narrow transoms alternate with full-height stair glazing.
  for(const t of [.081,.139,.194,.222,.367,.501,.556,.612,.662,.754,.788,.817,.934,1])
   B(0,z+.251,y+(spring-y)*t-.023,1.676,.07,.046,metal)
  B(0,z+.256,y,.057,.072,spring-y+r,metal)
  for(const s of pair){
   cap(s*.861,z+.178,y-.012,.096,.278,spring-y+.1,joint)
   cap(s*.974,z+.197,y-.124,.159,.341,spring-y+.186,ash)
   cap(s*1.081,z+.229,y-.098,.061,.377,spring-y+.121,faceStone)
   cap(1.932*s,z+.257,spring-.19,1.52,.528,.171,joint)
   cap(1.945*s,z+.274,spring-.021,1.492,.532,.213,ash)
  }
  sill(0,z+.106,y,1.797)
  for(const s of pair){
   const u=s*.601
   for(const t of pair)cap(u+t*.326,z+.203,.761,.093,.237,1.989,joint)
   cap(u,z+.226,2.704,.788,.292,.188,ash)
   cap(u,z+.201,.738,.743,.299,.114,faceStone)
  }
  leeArc(0,z+.256,spring,.813,.072,.172,joint,7)
  moulding(0,z+.214,spring,.889,.218,.305,ash,4)
  moulding(0,z+.202,spring,1.102,.246,.461,faceStone,5)
 }
 function libraryBay(i){
  rectBlock(0,-.52,0,4.17,1.08,15.13)
  rectBlock(0,-.44,0,4.196,.97,1.31,umber)
  // The lower windows are three lights wide. The shadows under the
  // head and side reveals continue through to the surrounding stone.
  glazed(0,.08,1.04,2.79,5.82,i,1,1)
  for(const s of pair){
   B(s*.467,.251,1.046,.052,.07,5.821,metal)
   cap(s*1.404,.247,1.033,.083,.438,5.839,shade)
  }
  for(const y of [1.974,2.908,3.842,4.776,5.71,6.536])B(0,.261,y,2.8,.069,.054,metal)
  line(0,.311,6.853,2.811,.121,.593,shade)
  // Each half-round contains a second arch and just three short spokes.
  const r=1.06,y=7.804,spring=9.018,c=[0x7196a3,0x80a2ab,0x759ba7,0x7596a2,0x7796a3][i]
  B(0,.124,y-.057,2.221,.138,spring-y+.057,deep)
  B(0,.209,y,r*2,.086,spring+r-y,c,3,seedAt(i+4))
  soffit(0,.204,spring,r,.204,faceStone,4)
  moulding(0,.244,spring,r,.175,.286,ash,4)
  leeArc(0,.265,spring,1.026,.055,.096,metal,7)
  leeArc(0,.282,spring,.53,.049,.089,metal,5)
  for(const t of [PI*.25,PI*.5,PI*.75]){
   overheadBar(.53*cos(t),.293,spring+.53*sin(t),1.034*cos(t),.293,spring+1.034*sin(t),.054,metal)
  }
  for(const s of pair){
   cap(s*1.143,.242,y-.026,.166,.269,spring-y+.03,ash)
   B(s*.526,.271,y,.056,.081,spring-y,metal)
   cap(s*1.108,.264,spring-.094,.313,.337,.143,joint)
  }
  B(0,.273,y+.331,.049,.085,spring-y-.327,metal)
  for(const h of [y+.322,spring])B(0,.282,h-.032,r*2,.082,.064,metal)
  sill(0,.081,y,2.147)
  for(const s of pair){
   // Narrow cap over a single top light, two tall casements below.
   const u=s*.999
   glazed(u,.095,12.669,1.131,1.446,i+(s>0?2:0),1,1,0x81a1af)
   B(u,.281,12.669,.046,.067,.748,metal)
   B(u,.285,13.392,1.124,.073,.056,metal)
   cap(u,.16,14.139,1.278,.372,.105,joint)
   rectBlock(s*1.789,.28,1.31,.591,.824,5.707,ash)
   cap(s*1.789,.39,1.241,.713,.861,.198,joint)
   cap(s*1.789,.39,6.752,.713,.861,.245)
   rectBlock(s*1.79,.162,7.392,.49,.48,3.524)
  }
  // Continuous coping, sill and frieze; no posts across the glazing.
  for(const h of [.85,7.1,7.39,10.98,12.296,14.364,14.698,15.159])
   line(0,.206,h,4.232,h===14.698?.332:.155,.538,h===14.698?joint:creamEdge)
  rectBlock(0,.157,11.135,4.227,.51,1.161,ash)
  for(const y0 of [7.444,10.85,14.612])line(0,.438,y0,4.191,.086,.219,joint)
 }
 function leeFront(z,h){
  const spring=8.98,lo=h+3.401,outer=4.36,inside=3,steel=0x47494a
  const trimBar=(x,y,w,t,c=steel)=>B(x,z+.318,y-t*.5,w,.092,t,c)
  // The outer band is glazed, not solid. Its five joints radiate only
  // through the ring, then return to horizontal rails on each side.
  for(const s of pair){
   const x=3.897*s
   B(x,z+.133,lo,.955,.18,spring-lo,0x86a6ab,3,.341)
   for(const y of [4.511,5.204,5.888,6.573,7.268,7.955,8.539,spring])trimBar(x,y,.952,.049)
   cap(x,z+.243,lo-.137,1.107,.457,.183,ash)
  }
  leeGlass(z+.158,spring,outer,0x86a6ab,.341,14)
  moulding(0,z+.156,spring,outer,.39,.791,ash,14)
  moulding(0,z+.149,spring,4.748,.19,.634,joint,14)
  for(let j=1;j<6;j++){
   const t=j*PI/6,x=cos(t),y=sin(t)
   overheadBar(3.33*x,z+.319,spring+3.33*y,4.454*x,z+.319,spring+4.454*y,.061,steel)
  }
  for(let j=1;j<18;j++){
   const t=j*PI/18,x=cos(t),y=sin(t)
   overheadBar(4.436*x,z+.553,spring+4.436*y,4.767*x,z+.553,spring+4.767*y,.037,shade)
  }
  // Keep the central mullions dark against the lighter clerestory.
  // A single pane continues across the spring line. The glazing returns
  // mask its upper corners behind the stepped stone, preserving one
  // reflection instead of restarting the sky at every stone course.
  B(0,z+.205,lo,6.034,.101,spring+inside-lo,0x40596e,3,.538)
  for(let i=0;i<10;i++){
   const u=inside*Math.sqrt(1-((i+.46)/10)**2)
   for(const s of pair)B(s*(u+3.034)/2,z+.262,spring+i*.3,3.034-u,.06,.3,0x86a6ab,3,.341)
  }
  moulding(0,z+.388,spring,inside,.443,.738,creamEdge,10)
  moulding(0,z+.268,spring,inside-.084,.147,.481,joint,10)
  for(const s of pair){
   const post=(x,y,end)=>B(s*x,z+.311,y,.059,.088,end-y,steel)
   post(.548,lo,7.021)
   post(1.387,lo,11.651)
   post(2.242,lo,11.003)
   trimBar(s*1.959,spring,2.112,.068)
   for(const y of [5.391,6.232,7.929,9.839])trimBar(s*2.615,y,.774,.056)
   // Projecting stone frames and paired lower sidelights.
   for(const p of [-1,1]){
    cap(3.951*s+p*.389,z+.927,.759,.107,.173,1.926,joint)
    cap(6.098*s+p*.553,z+.781,.604,.114,.19,2.007,joint)
   }
   for(const y of [.658,2.594])cap(3.951*s,z+.924,y,.895,.192,.103,ash)
   cap(s*3.011,z+.539,h,.091,.407,8.472,shade)
   cap(s*3.357,z+.544,h,.107,.458,8.457,creamEdge)
   cap(s*4.895,z+.223,7.397,.138,.386,6.911,ash)
   cap(s*6.071,z+.201,13.493,1.094,.475,.135,joint)
   cap(s*6.071,z+.223,11.311,1.034,.419,.147,ash)
   leeEye(4.201*s,z+.037,13.092,.32)
  }
  trimBar(0,5.984,1.122,.062)
  trimBar(0,7.012,6.038,.067)
  trimBar(0,10.797,4.789,.066)
  B(0,z+.314,7.011,.069,.088,1.075,steel)
  B(0,z+.314,9.906,.069,.088,2.08,steel)
  // A pair of open rings linked by eight short stays. The background
  // remains the same uninterrupted pane, including at night.
  for(const [r,n] of [[.454,12],[.929,16]])leeArc(0,z+.339,spring,r,.06,.105,0x80715d,n,true)
  for(let i=0;i<8;i++){
   const x=cos(i*PI/4),y=sin(i*PI/4)
   overheadBar(.452*x,z+.337,spring+.452*y,.935*x,z+.337,spring+.935*y,.057,0x89735b)
  }
  // Frame the fixed transom and leaves without occupying their slide.
  cap(0,z+.33,h+2.875,5.86,.867,.147,shade)
  for(const s of pair){
   for(const x of [1.626,2.122])B(s*x,z+.723,h+2.318,.064,.089,.531,metal)
   B(s*1.914,z+.694,h+.036,.066,.078,2.206,steel)
  }
  // Two shadowed slots under the shallow central parapet.
  rectBlock(0,z-.189,14.406,15.044,.619,.854,ash)
  cap(0,z+.092,14.385,15.275,.439,.112,joint)
  cap(0,z+.127,14.521,15.309,.475,.127,creamEdge)
  for(const s of pair)B(s*2.737,z+.151,15.029,.803,.11,.093,shade)
 }
 function libraryEntry(rear){
  const z=rear?.1:1.1
  cover(0,z-4.06,15.04,8.12)
  for(const s of pair){
   rectBlock(s*5.341,z-4.06,0,4.358,8.12,15.84)
   rectBlock(s*5.36,z-4.06,0,4.47,8.23,2.926,umber)
   cap(s*5.36,z-4.06,2.814,4.621,8.315,.16,rose)
   cap(s*5.36,z-4.06,.072,4.635,8.271,.266,toe)
  }
  rectBlock(0,z-4.06,3.45,6.332,8.12,12.395)
  for(const [y,w,d,ink] of [[15.25,15.36,8.44,joint],[15.474,15.63,8.71,creamEdge],[15.704,15.39,8.47,ash]])
   cap(0,z-4.06,y,w,d,.243,ink)
  roofPlate(0,z-4.06,15.04,8.12,16.1)
  const h=rear?.634:.534
  if(rear){
   glazed(0,z+.14,h+2.93,8.72,8.98-h-2.93,4,7,4)
   fanlight(0,z+.14,8.98,4.36,col(4),4,11)
   moulding(0,z+.15,8.98,4.36,.39,.78,ash,11)
   moulding(0,z+.43,8.98,3,.45,.66,creamEdge,9)
   moulding(0,z+.27,8.98,4.756,.183,.47,joint,11)
  }else leeFront(z,h)
  for(const s of pair){
   const u=s*6.101
   cap(s*3.22,z+.43,h,.45,.66,8.98-h,ash)
   cap(s*4.548,z+.247,h,.386,.578,8.98-h)
   rectBlock(u,z+.23,2.89,2.572,.858,4.354,ash)
   rectBlock(u,z+.26,.11,2.663,.958,2.801,umber)
   glazed(u,z+.76,.697,.912,1.822,0,1,2)
   glazed(u,z+.701,3.59,.516,2.981,1,1,3)
   glazed(u,z+.143,8.1,.712,1.95,2,1,2)
   glazed(u,z+.143,11.432,.698,1.974,4,1,2)
   for(const t of [2.736,7.019,7.323])line(u,z+.581,t,2.826,.161,.62,t<3?toe:creamEdge)
   if(!rear){
    rectBlock(s*3.957,z+.507,.04,.94,.704,2.963,rose)
    glazed(s*3.957,z+.912,.834,.612,1.715,0,1,2)
   }
  }
  if(rear){
   for(const s of pair){
    const a=s*4.21
    for(const t of pair)cap(a+t*.46,z+.334,11.683,.092,.164,.991)
    for(let h of [11.663,12.576])cap(a,z+.324,h,1.03,.173,.103,ash)
    roundel(a,z+.341,12.14,.31)
   }
   // The projecting frames contain a recessed ring over a broad grid of panes.
   for(let s of pair){
    for(let i=0;i<3;i++){
     const x=s*(3.609+i*.304)
     cap(x,z+.361,h+3.197,.048,.171,6.493,joint)
    }
    for(let y of [7.239,7.381,14.314,14.625,15.118])cap(s*6.18,z+.366,y,2.712,.394,.084,ash)
    for(let y of [2.161,4.832,5.934,7.485,10.763,13.721]){
     cap(s*5.912,z+.475,y,2.14,.169,.058,joint)
    }
    for(let y of [9.923,10.929])B(s*5.922,z+.655,y,1.231,.134,.071,ash)
   }
  }
  if(rear)roundel(0,z+.401,8.789,.931,true)
  line(0,z+.36,h+3.031,5.858,.474,.78,ash)
  openDoor(0,z+.598,h,5.472,2.91,2.389)
  for(const s of pair){
   rectBlock(s*2.914,z+.246,h,.399,.836,3.149,joint)
   B(s*1.244,z-.033,h,.132,1.306,2.327,metal)
   B(s*1.179,z-.033,h+.097,.058,1.162,2.116,0x54839a,15,.173)
   B(s*1.12,z-.579,h+.668,.074,.057,.958,goldLight)
  }
  for(const s of pair)cap(s*2.811,z+.596,h,.263,.554,3.19,joint)
  line(0,z+.764,h+3.05,2.951,.38,.387,0xe3cfa9)
  lettering(0,z+.987,h+3.228,'李兆基图书馆',2.398,.367,0x634338,false,false,true)
  if(rear){
   for(const s of pair)rectBlock(s*5.86,-1.462,16.087,3.51,3.224,1.316,ash)
   for(const a of [-2,-1,0,1,2])cap(a*1.568,-.75,16.063,.29,1.048,1.163,ash)
   cap(0,-.74,17.226,15.47,1.163,.33)
  }
  if(rear)flight(5.906,.477,1.428,4,.378,.147,.046)
  else flight(7.17,1.726,1.041,3,.351,.119,.177)
 }
 function squareTower(type){
  const lib=type==='library',law=type==='law'
  const w=lib?5.22:law?5.94:4.7,h=lib?20.86:law?23:20.94,b=lib?3.28:law?4.34:1.56
  if(type!=='teaching')shell(0,0,w,w,h,b,ash)
  else{
   // Square, open-topped lanterns. The recessed ochre bed lies below
   // the four short slots on each face of their stone parapets.
   cover(0,0,w,w)
   rectBlock(0,0,0,w,w,h-1.078,ash)
   rectBlock(0,0,0,w+.15,w+.15,b,umber)
   cap(0,0,.03,w+.26,w+.26,.25,toe)
   cap(0,0,b-.12,w+.3,w+.3,.15,rose)
   B(0,0,h-1.095,w-.125,w-.125,.065,0x92785d,felt)
   for(let a of axes)turn(0,0,a,()=>{
    rectBlock(0,w/2-.212,h-1.119,w,.424,1.382,ash)
    cap(0,w/2-.066,h-.402,w+.27,.441,.127,joint)
    cap(0,w/2-.158,h+.218,w+.187,.503,.115,creamEdge)
   })
  }
  const t=lib?17.31:law?15.81:16.72
  cap(0,0,t,w+.47,w+.47,.266)
  cap(0,0,t-.225,w+.28,w+.28,.225,joint)
  cap(0,0,h-1.231,w+.291,w+.291,.166,joint)
  for(const a of axes)turn(0,0,a,()=>{
   const z=w/2
   if(lib){
    leeTowerWindow(z,b,a/90)
    for(const s of pair){
     glazed(.601*s,z+.113,.854,.473,1.825,a/90+1,1,2)
     rectBlock(1.961*s,z+.072,b+.108,.747,.455,t-b-.283,ash)
    }
    cap(0,z+.148,t-.425,w+.04,.492,.161,shade)
    line(0,z+.217,19.83,w+.236,.179,.463)
   }else{
    const low=law?5.97:5.354
    glazed(0,z+.068,low,1.48,t-low-.822,a/90+1,2,law?9:6)
    for(const s of pair){
     rectBlock(s*(w/2-.654),z+.136,b,.565,.525,t-b-.171,ash)
     cap(s*.921,z+.229,low-.146,.21,.46,t-low-.419)
     if(law)glazed(s*1.266,z+.12,low,.241,t-low-.834,3,1,6)
    }
    sill(0,z+.23,low,1.86)
    line(0,z+.256,t-.631,2.652,.243,.566)
    archWindow(0,z+.194,law?1.26:1.442,law?1.66:1.074,law?2.263:2.47,0,true)
    if(law){
     for(const s of pair){
      archWindow(s*.688,z+.147,16.61,.84,1.582,4,true)
      overheadBar(s*1.714,z+.36,b-.096,0,z+.36,b+1.131,.234,toe)
     }
     cap(0,z+.291,b+.173,.583,.263,.568,goldLight)
     repeat(10,w-.319,u=>cap(u,z+.154,h-1.031,.279,.332,.315))
    }
   }
   const y=law?19.698:h-2.242
   if(lib)leeEye(0,z+.037,y,.472)
   else{
    rectBlock(0,z+.036,y-.946,2.171,.254,1.904,joint)
    roundel(0,z+.164,y,law?.834:.605,law)
    if(type==='teaching'){
     for(let s of pair)overheadBar(-.429,z+.418,y-.429*s,.429,z+.418,y+.429*s,.048,metal)
     cap(0,z+.464,y-.195,.393,.069,.391,metal)
     B(0,z+.511,y-.146,.297,.059,.295,0xaabfc2,3,.75)
     // Deep recesses under the coping and a carved belt over the oculus.
     cap(0,z+.135,h-1.135,3.41,.189,.671,0xb79b79)
     repeat(4,3.132,u=>cap(u,z+.218,h-1.106,.561,.115,.608,0x917960))
     for(const s of pair){
      cap(s*1.588,z+.128,h-1.22,.252,.383,.85,ash)
      cap(s*.987,z+.172,y-1.052,.182,.344,1.984,0xe1c8a4)
      cap(s*1.707,z+.393,b+.231,.276,.108,t-b-.637,0xe7d1ab)
     }
     cap(0,z+.174,h-1.304,3.562,.295,.126,creamEdge)
     cap(0,z+.172,h-.479,3.597,.295,.116,ash)
     cap(0,z+.205,y-1.092,2.304,.463,.117,ash)
    }
   }
   for(const s of pair)rectBlock(s*(w*.5-.312),z+.053,t+.256,.348,.241,h-t-1.221)
  })
 }
 function law(){
  for(const s of pair){
   const shape=[...sector(11.414,44.39,46.689,10),[34.091,-32.776],[38.058,-32.902],
    [38.037,-34.826],[44.747,-35.055],[44.765,-58.405],[43.558,-58.405],[43.58,-75.294],
    [31.346,-75.294],[31.338,-44.051],...sector(34.792,9.282,54.175,8),[8.669,-46.229]]
   hall(shape.map(([x,z])=>[s*x,z]),16.65,3.45)
   shell(20.078*s,-55.58,22.789,16.974,13.19,3.432)
   rectBlock(27.1*s,-46.42,0,8.45,4.25,13.08)
   turn(s*38.133,-32.021,s*4.74,lawLantern)
   turn(s*34.93,-74.84,0,()=>hall(sector(22.5,337.5,6.85,7),15.24,3.45))
   lawArcade(s)
   lawReturn(s)
  }
  shell(0,-54.387,18.126,20.316,17.15,3.48,faceStone,16.632)
  turn(0,-44.216,0,lawEntry)
  turn(0,-75.932,0,lawDrum)
  const runs=[[-33.749,1.11,11,.304,.066],[-39.29,2.252,11,.299,1.331],[-43.946,1.726,10,.293,2.596]]
  for(const [z,d,n,t,b] of runs)flight(11.969,z,d,n,t,.115,b,2,0xc18c69,b===1.331)
  for(const s of pair)turn(2.443*s,-42.347,0,()=>guardian(s))
  lawRoof()
  lawInside()
 }
 function teachingA(){
  const front=10.974,end=46.454
  for(const s of pair){
   const outer=s<0?-12.078:12.178
   const inside=s<0?-7.866:7.866
   const slabs=s<0?[[front,11.486],[14.993,36.314],[43.562,end]]:[[front,end]]
   for(const [a,b] of slabs){
    rectBlock((a+b)/2,(inside+outer)/2,0,b-a,Math.abs(outer-inside),16.331,ash)
    cover((a+b)/2,(inside+outer)/2,b-a,Math.abs(outer-inside))
   }
   rectBlock(28.714,outer-s*.199,0,35.48,.411,16.374)
   rectBlock(28.714,outer-s*.093,0,35.48,.423,1.605,umber)
   turn(28.714,outer,s>0?0:180,()=>teachingWall(35.48,16.72,10,'side',x=>s>0&&Math.abs(x+11.082)<4.27))
   B(28.714,.05+s*8.295,16.265,35.48,7.679,.449,roofTop,felt)
   for(const [x0,z0,w,d] of [[28.714,outer,35.48,.275],[11.083,.05+s*9.143,.301,6.12],[46.315,.05+s*9.143,.319,6.12]])
    cap(x0,z0,16.686,w,d,.486,ash)
   equipment(18.149,.05+s*8.061,16.714,5)
   cap(26.161,.05+s*6.413,16.792,24.61,.117,.11,flash)
   for(const x of [13.934,17.841,21.691,29.683,36.717]){
    cap(x,.05+s*6.413,16.714,.18,.239,.091,lead)
    cap(x,.05+s*7.656,16.799,.109,2.475,.088,flash)
   }
   rectBlock(11.163,s*9.124+.046,0,.402,6.052,16.413)
   turn(10.937,.05+s*9.201,90,()=>teachingWall(5.71,16.709,2,'side'))
  }
  // The atrium and the eastern vestibule share one continuous floor.
  B(28.575,0,0,35.52,15.746,1.742,0xebddc8,tile,-1.148)
  cover(28.575,0,35.52,15.75,0,.37)
  rectBlock(41.343,5.681,1.742,9.899,4.728,14.68,ash)
  rectBlock(44.97,-5.681,1.742,2.92,4.728,14.68,ash)
  rectBlock(39.907,-7.528,5.842,7.431,8.493,10.581,ash)
  cover(39.907,-9.918,7.431,4.357)
  turn(39.886,-7.514,90,()=>classroom(8.086,7.063,true))
  rectBlock(41.343,0,5.874,9.865,7.193,10.492,ash)
  B(41.2,0,16.338,10.398,9.03,.384,roofTop,felt)
  turn(36.296,0,90,()=>{
   for(const s of pair){
    const base=s<0?4.679:1.742
    rectBlock(5.398*s,0,base,4.12,.411,16.735-base,ash)
    for(const y of [6.995,11.621])archWindow(5.472*s,.245,y,1.847,2.986,1)
    cap(3.141*s,.132,1.742,.339,.638,3.726,creamEdge)
   }
   B(0,.211,1.744,5.334,1.685,.013,0xb04c38)
   cap(0,.185,5.403,6.667,.583,.423,ash)
   for(const y of [6.991,11.527])for(let j=-1;j<=1;j++)archWindow(j*1.917,.178,y,1.172,2.692,j+1)
  })
  roofVault(6.525,46.33,.05,16.89,4.457,0x263749)
  turn(26.606,.05,-90,()=>{
   for(const s of pair)turn(s*9.671,19.407,0,()=>squareTower('teaching'))
   teachingEastDoor()
  })
  turn(17.618,13.183,0,()=>stairDrum(4.43,16.866,14))
  teachingCourt()
 }
 function zhihua(){
  turn(2.407,4.006,0,()=>{
   shell(-48.733,-13.112,32.386,6.226,16.314,1.46,faceStone,5.961)
   turn(-58.354,-1.171,90,lectureTerrace)
   shell(-48.746,10.345,32.411,7.514,16.318,1.46)
   shell(-35.513,-1.661,6.803,16.691,15.627,1.46,faceStone,5.867)
   for(const z of [-16.171,11.257])turn(-33.871,z,0,()=>squareTower('teaching'))
   turn(-28.026,9.235,0,zhihuaEntry)
   turn(-64.958,-1.169,90,()=>{
    door(0,.07,1.154,4.81,3.126)
    flight(4.895,.692,1.055,7,.331,.157,.055)
    rectBlock(0,.23,4.443,5.619,.662,.637,ash)
    cap(0,.295,4.978,5.949,.846,.215)
    for(const s of pair)glazed(s*1.289,.138,5.726,1.677,3.598,s,2,4)
   })
   turn(-19.941,9.541,0,()=>stairDrum(4.636,16.153,14))
   turn(-38.305,-.317,90,()=>{
    stairDrum(2.757,15.254,10)
    // D-shaped rain cap at the stair drum, against the return wing.
    const pts=[]
    for(let i=-3;i<=3;i++){
     let t=i*PI/6
     const [u,v]=dot(2.67*sin(t),2.67*cos(t))
     pts.push([u,Y+16.006,v])
     if(i===3)break
     let j=t+PI/6
     side([2.668*sin(t),2.668*cos(t)],[2.668*sin(j),2.668*cos(j)],w=>{
      rectBlock(0,0,15.166,w+.055,.217,.842)
      cap(0,0,15.985,w+.088,.251,.139,ash)
     })
    }
    face(pts,[0,1,0],roofTop,felt)
    cap(0,.007,15.612,5.307,.103,.397,0x80837d)
   })
   turn(-48.733,-16.225,180,()=>teachingWall(32.393,16.314,10,'north'))
   turn(-48.746,14.102,0,()=>teachingWall(32.407,16.318,10,'main'))
   turn(-64.943,-1.171,90,()=>{
    teachingWall(17.793,15.624,5,'terrace',x=>Math.abs(x)<3.149)
    for(const t of pair)turn(t*11.503,0,0,()=>teachingWall(6.471,16.312,2,'side'))
   })
   for(const [x,z,a,w] of [[-45.271,6.589,180,12.846],[-45.271,-9.999,0,12.846],
                           [-51.756,-1.17,-90,16.297],[-38.926,-1.652,90,16.699]]){
    turn(x,z,a,()=>teachingWall(w,15.639,Math.round(w/3.217),'inner',u=>a===0&&Math.abs(u)<2.042))
   }
   B(-45.308,-1.682,.024,12.989,16.842,.067,0xcabca8,tile,-1.283)
   equipment(-60.632,-13.684,16.364,3)
   equipment(-41.663,9.261,16.364,3)
   equipment(-54.613,-14.278,16.364,3)
   // Short insulated service runs follow the parapet returns.
   for(const z of [-11.287,11.24]){
    cap(-47.816,z,16.426,23.811,.111,.092,flash)
    for(const u of [-58.74,-52.08,-45.167,-38.82])cap(u,z,16.364,.115,.191,.062,lead)
   }
   cap(-52.29,-1.697,15.79,.118,15.762,.092,flash)
   for(const [u,v] of [[-11.287,-9.57],[11.24,6.169]]){
    cap(-52.29,v,15.794,.118,.118,.682,flash)
    cap(-52.29,(u+v)/2,16.422,.118,Math.abs(u-v),.092,flash)
    cap(-52.29,v,15.731,.192,.221,.077,lead)
   }
   cap(-52.29,-1.697,15.731,.192,.199,.066,lead)
   for(const x of [-58.74,-52.08,-45.167,-38.82]){
    cap(x,-13.02,16.405,.101,3.566,.091,flash)
    cap(x,10.64,16.398,.097,1.433,.091,flash)
   }
  })
  zhihuaHall()
  westPassage()
  turn(-55.947,2.081,180,lectureHall)
  roofVault(-29.106,-6.525,.14,16.5,4.217)
 }
 // Outside skin of the lantern above the teaching arcade. The previous
 // roof lining still spans the oculus, clear of the two end galleries.
 function arcadeLantern(){
  const base=6.396,crest=3.012,eave=17.378,ridge=20.404
  const white=0xf2f2e7,edge=0xbecdd2,gasket=0x85999e
  for(const a of axes)turn(0,0,a,()=>{
   const front=a%180===0
   const run=base-crest,rise=ridge-eave,l=hypot(run,rise)
   const normal=[bb*rise/l,run/l,aa*rise/l]
   function pane(u,t){
    const r=lerp(base,crest,t),[x,z]=dot(u*r,r)
    return [x,Y+lerp(eave,ridge,t),z]
   }
   // Each pane has a real inclination. The cross rails meet the hip
   // rafters on both edges, including the four corner seams.
   for(let j=0;j<3;j++){
    const t=j/3,k=t+1/3
    for(let i=-4;i<4;i++){
     let u=i/4,v=u+.25
     face([pane(u,t),pane(v,t),pane(v,k),pane(u,k)],normal,
      [0x98b8c7,0xa3c1cd,0xacc8d2,0xa2bcc7][(i+j*3+4)%4],3)
    }
    let r=lerp(base,crest,t)
    cap(0,r,eave+t*rise-.009,r*2,.076,.069,j?gasket:edge)
   }
   for(let i=-4;i<4;i++){
    let u=i/4
    overheadBar(u*base,base,eave+.065,u*crest,crest,ridge+.065,i===-4?.145:.092,white)
   }
   cap(0,base-.021,eave-.114,base*2+.11,.178,.143,white)
   cap(0,crest-.081,ridge-.085,crest*2+.123,.202,.352,0xb3bab9)
   cap(0,crest-.083,ridge+.254,crest*2+.188,.264,.079,white)
   if(front){
    // A lead gutter and white fascia let the roof bed directly into the cornice.
    cap(0,6.426,17.191,13.209,.594,.089,0x7b8788)
    cap(0,6.596,17.265,13.351,.222,.089,0xd2d3c8)
    for(let s of pair)cap(6.485*s,0,17.198,.179,12.912,.113,0xaab4b1)
   }else{
    // Tuck the end flashing behind each barrel's first outer rib.
    const east=a===270,r=east?4.457:4.217,z=east?-.05:.14,h=east?16.89:16.5
    for(let s of pair){
     let w=6.61-r-s*z
     rectBlock((6.61*s+z+r*s)/2,6.473,17.054,w,.326,.247,ash)
     cap((6.61*s+z+r*s)/2,6.548,17.283,w,.247,.084,flash)
    }
    for(let j=0;j<8;j++){
     const w=r*sqrt(1-j*j/64),y=h+j*r/8
     B(z,6.492,y,2*w,.094,r/8+.006,0x7ea3b3,45)
    }
    for(let s of pair)for(let j=0;j<6;j++){
     let b=j*PI/12,c=b+PI/12
     overheadBar(z+s*r*cos(b),6.395,h+r*sin(b),z+s*r*cos(c),6.395,h+r*sin(c),.147,white)
    }
   }
  })
  B(0,0,ridge-.053,5.972,5.973,.119,0x9ca8a9,49)
  for(let a of [0,90])turn(0,0,a,()=>{
   for(let s of pair)cap(s*2.803,0,ridge+.053,.068,5.659,.051,0x718286)
  })
 }
 // Stone reveals on the outer face only. The arch opening and both
 // porticoes retain the same clear widths, stairs and internal passages.
 function arcadeStone(){
  const stone=0xd3b996,reveal=0xb4977e,taupe=0x796459
  // Five concentric bands, with nineteen radial stone joints.
  const n=19,da=PI/n
  for(let j=0;j<n;j++){
   const a=(j+.5)*da,dx=cos(a),dy=sin(a)
   for(let [r,w,z,c] of [[3.631,.109,6.982,0xd3bda1],[3.75,.112,6.957,reveal],
       [3.877,.171,7.021,0xeed9b8],[4.056,.342,6.976,stone],[4.412,.158,7.023,0xe4c9a5]]){
    const d=r+w*.5
    B(d*dx,z,5.177+d*dy-w*.5,2*r*Math.tan(da/2)-.009,.169,w,tint(c,1+.024*sin(19.12*j+r)),overheadSteel,a-H)
   }
  }
  for(let t of pair){
   // Dark granite blocks separated by shadow gaps and dressed ledges.
   const p=t*4.202
   cap(p,6.953,0,1.155,.246,5.17,0x554339)
   for(let k=0;k<7;k++){
    let y=.542+k*.606
    rectBlock(p,7.013,y,1.132,.222,.583,[0x79645c,0x766059,0x806b61,0x745f54][k%4])
    cap(p,7.126,y+.014,1.114,.032,.03,0x958075)
   }
   for(let [y,w,h,c] of [[0,1.331,.377,0x57453e],[.377,1.244,.095,0x927e6c],
        [.472,1.177,.071,0x65534d],[4.782,1.214,.11,taupe],[4.892,1.393,.129,0xa18977],
        [5.021,1.421,.182,0xcbb294],[5.203,1.332,.086,0xdfc5a3]])cap(t*max(4.202,3.619+w*.5),6.992,y,w,.383,h,c)
   cap(4.908*t,6.729,5.162,.379,.247,5.293,stone)
   cap(4.91*t,6.883,5.272,.103,.094,5.22,ash)
   for(let y of [2.276,2.517,2.713,10.461,10.675,15.948]){
    cap(5.802*t,6.975,y,1.46,.294,.069,y<3?0x60483e:reveal)
    cap(5.802*t,7.003,y+.07,1.456,.19,.043,y<3?0xa38569:creamEdge)
   }
   for(let d of pair){
    cap(5.357*t+.616*d,6.975,12.978,.078,.109,1.397,stone)
    cap(5.357*t,6.975,13.682+.695*d,1.364,.132,.07,ash)
   }
   // Raised central tongue and sloping bevels on the keystone.
   overheadBar(.248*t,7.246,9.49,.524*t,7.246,10.633,.103,stone)
   overheadBar(.113*t,7.314,9.55,.231*t,7.314,10.578,.065,ash)
   cap(7.898*t,8.889,6.617,.312,.112,3.211,stone)
   for(let y of [6.247,9.936]){
    cap(7.896*t,8.764,y,3.353,.364,.077,reveal)
    cap(7.896*t,8.79,y+.073,3.421,.38,.061,ash)
   }
   for(let s of pair){
    cap(7.896*t+.579*s,6.716,12.208,.717,.181,.465,0xb69a84)
    cap(7.896*t+.579*s,6.823,12.338,.649,.074,.233,0x564e46)
   }
  }
  for(let j=-1;j<=1;j++){
   let u=j*2.819
   cap(u,6.311,11.523,.058,.087,4.081,0x3e403f)
   cap(u,6.317,14.306,2.091,.096,.066,0x454340)
   for(let s of pair){
    cap(u+s*1.041,6.342,11.488,.062,.185,4.133,0x635949)
    cap(u+s*1.086,6.416,11.488,.06,.187,4.136,0xb49b7e)
   }
   cap(u,6.512,11.389,2.171,.566,.127,0x9d8468)
   cap(u,6.546,11.498,2.192,.583,.047,ash)
  }
  for(let i=-1.5;i<=1.5;i++){
   let u=i*2.819
   cap(u,6.953,11.486,.403,.188,4.013,0xe5cba7)
   for(let s of pair)B(u+.224*s,6.938,11.486,.155,.144,4.011,ash,trim,0,s*.59)
   for(let y of [11.386,15.473])cap(u,6.964,y,.698,.334,.115,stone)
  }
  cap(0,7.273,9.491,.206,.121,1.219,stone)
  cap(0,7.214,10.689,1.068,.294,.232,ash)
  cap(0,7.244,10.921,1.186,.316,.075,creamEdge)
  cap(0,7.032,16.312,13.303,.097,.081,reveal)
  cap(0,7.011,16.643,13.475,.149,.059,stone)
 }
 function underpass(){
  for(const s of pair){
   for(const t of pair){
    rectBlock(s*5.077,t*4.832,0,2.922,3.571,10.42)
    rectBlock(s*5.077,t*4.832,0,2.953,3.693,2.53,umber)
    cover(s*5.077,t*4.832,2.98,3.62)
   }
   turn(s*6.855,0,s*90,()=>flight(5.608,.206,.391,10,.309,.166,.082,3))
   B(s*8.822,0,0,4.461,13.218,1.742,ash,tile,-.93)
   for(const t of pair){
    B(s*7.896,t*6.887,0,2.694,.69,1.742,ash,tile,-.93)
    rectBlock(s*8.804,t*5.379,5.204,4.633,2.501,11.519)
    B(s*8.733,t*5.496,16.631,4.557,2.115,.192,roofTop,felt)
   }
   rectBlock(s*8.684,0,5.514,4.262,8.338,.732,ash)
   B(s*8.684,0,10.404,4.262,8.338,.346,ash,tile,-1.083)
   turn(0,0,s>0?0:180,()=>{
    for(const t of pair)turn(t*7.896,6.655,0,()=>flight(2.694,.499,1.082,11,.321,.154,.048))
    soffit(0,5.4,5.177,3.616,2.434,faceStone,10)
    rectBlock(0,5.4,8.793,7.26,2.434,1.863)
    rectBlock(0,6.4,10.605,13.076,.43,.795)
    rectBlock(0,6.4,15.655,13.076,.43,1.27)
    for(const t of pair){
     rectBlock(t*5.36,6.357,10.11,2.46,.496,5.72)
     rectBlock(t*5.861,6.564,0,1.243,.582,16.748,ash)
     rectBlock(t*5.861,6.659,0,1.311,.719,2.553,umber)
     for(const y of [.246,2.429,2.631])line(t*5.861,6.762,y,1.511,.186,.734,y>2.6?rose:toe)
     for(const [u,w,c] of [[3.623,.179,shade],[3.824,.246,ash],[4.164,.439,joint],[4.495,.157,ash]]){
      rectBlock(t*(u+w/2),6.633,2.48,w,.518,2.702,c)
     }
     cap(t*4.025,6.763,5.01,1.426,.694,.258,creamEdge)
     rectBlock(t*5.357,6.669,12.888,1.235,.318,1.563,joint)
     rectBlock(t*5.357,6.81,13.043,.965,.225,1.266,ash)
     cap(t*5.357,6.826,12.836,1.526,.366,.173)
     turn(t*7.896,6.655,0,()=>{
      rectBlock(0,.867,5.206,3.348,2.293,5.742)
      cap(0,.862,5.138,3.367,2.305,.076,shade)
      // Pair of recessed return-air grilles set between the masonry fins.
      for(let side of pair){
       const x=side*.635
       rectBlock(x,2.014,6.541,.903,.148,3.277,deep)
       for(let k=0;k<15;k++)cap(x,2.105,6.627+k*.209,.891,.072,.097,0x534b42)
       for(let t of pair)cap(x+t*.491,2.102,6.439,.108,.233,3.458,ash)
       B(side*.676,1.502,5.036,.214,.222,.047,0xfff2c5,4,.874)
       for(let j=0;j<2;j++)cap(side*(.443+j*.64),1.997,10.987,.494,.315,.31,0x675a4b)
      }
      for(const [y,c] of [[5.426,ash],[6.296,shade],[6.439,creamEdge],[9.832,ash],[10.037,joint]]){
       cap(0,2.024,y,3.379,.462,.182,c)
      }
      for(const sign of pair){
       rectBlock(1.482*sign,.631,1.597,.296,1.689,3.638,ash)
       rectBlock(1.494*sign,.66,0,.337,1.746,2.114,umber)
       cap(1.491*sign,.671,2.094,.368,1.841,.191,rose)
      }
      cap(0,.998,10.562,3.626,2.284,.32)
      B(0,.327,5.029,.481,.666,.098,0xffedc7,4)
     })
    }
    for(let i=-1.5;i<=1.5;i++){
     const x=2.819*i
     rectBlock(x,6.413,11.267,.768,.623,4.602)
     rectBlock(x,6.738,11.312,.493,.42,4.45,ash)
     for(const y of [11.263,15.522])cap(x,6.693,y,.814,.689,.248)
    }
    for(let i=-1;i<=1;i++){
     const u=i*2.819
     glazed(u,6.091,11.497,2.098,4.157,i+1,2,3)
     turn(u,6.048,180,()=>{
      glazed(0,0,11.511,2.093,4.131,i+3,2,4,i===0?0xa6c6cc:0x78a1b6)
      for(const t of pair)rectBlock(t*1.294,.057,11.071,.421,.409,4.828,ash)
      sill(0,.174,11.437,2.178)
     })
    }
    for(const t of pair){
     cap(t*4.302,5.888,12.412,.291,.294,1.673,bronze)
     for(let i=0;i<4;i++)B(t*4.302,5.685,12.493+i*.399,.212,.188,.316,0xffecba,4)
    }
    for(const [r,g,z,c] of [[3.616,.198,6.716,ash],[3.817,.324,6.692,joint],[4.221,.386,6.739,creamEdge],
                             [3.481,.174,4.199,shade],[3.72,.184,4.078,ash]])
     moulding(0,z,5.177,r,g,.395,c,z>6?23:10)
    for(const y of [10.783,11.135,15.661,16.434,16.764])line(0,6.593,y,13.432,.192,.923,y===16.434?joint:creamEdge)
    rectBlock(0,6.841,9.448,.715,.617,1.477,ash)
    cap(0,7.049,9.696,.27,.307,1.235,joint)
    for(let j=0;j<5;j++){
     const w=.477+j*.139
     cap(0,7.088,9.547+.246*j,w,.472,.248,j===4?creamEdge:shade)
    }
    // The recessed joints are represented by the individual facing stones.
    // Fan of short radial ribs immediately inside the first arch.
    B(0,3.976,7.235,5.998,.088,.112,joint)
    for(let j=-4;j<=4;j++){
     let a=j*.241
     overheadBar(.311*j,3.985,7.257,3.438*sin(a),3.985,5.19+3.432*cos(a),.069,shade)
    }
    arcadeStone()
    cap(0,6.783,10.606,10.837,.433,.119,shade)
    turn(0,0,90,()=>{
     soffit(0,5.031,5.165,3.046,2.871,faceStone,9)
     rectBlock(0,5.031,8.204,6.128,2.871,2.191)
     for(const z of [3.63,6.478])moulding(0,z,5.165,3.052,.269,.297,shade,9)
     for(const t of pair){
      rectBlock(t*3.118,3.654,0,.298,.254,5.234,shade)
      cap(t*3.17,3.691,5.016,.605,.491,.251)
     }
    })
    turn(6.724,0,90,()=>{
     openDoor(0,0,1.742,5.628,3.411,2.612)
     cap(0,.11,4.791,3.261,.274,.588,umber)
     lettering(0,.285,5.083,s>0?'A教学楼':'智华楼',2.794,.493,0xffe0a4,false,false,true)
    })
   })
  }
  // The deck of the high crossing surrounds a real oculus. Standing under
  // the arch, the upper railing and ribs of the glass lantern are visible.
  for(let i=0;i<22;i++){
   const z=(i-10.5)*.59
   const gap=Math.abs(z)<3.223?Math.sqrt(3.223**2-z*z):0
   for(const s of pair)B(s*(6.63+gap)/2,z,10.256,6.63-gap,.591,.494,ash,tile,-1.378)
  }
  for(const [h,w,d,c] of [[9.991,.793,.388,joint],[10.279,.854,.217,creamEdge],[10.732,.213,.132,shade],
                           [11.058,.093,.078,metal],[11.345,.093,.067,metal],[11.714,.172,.11,bronze]])
   ring(0,0,h,3.421,w,d,c,trim,24)
  for(let i=0;i<24;i++)orbit(i*15,3.424,()=>B(0,0,10.758,.112,.11,1.038,metal))
  for(const s of pair){
   for(const t of pair)rectBlock(s*5.69,t*5.693,10.751,1.521,1.536,5.716,ash)
   for(let j=-3;j<=3;j++)cap(s*6.358,j*1.897,15.822,.378,.366,1.183,creamEdge)
   cap(0,s*6.521,16.849,13.491,.447,.391)
   cap(s*6.473,0,16.829,.426,13.272,.344)
  }
  for(let k=0;k<7;k++){
   const u=(k-3)*1.947,h=16.882+(3-Math.abs(k))*.508
   // Keep the oculus lining and the eaves under the two walkways.
   // The old west sheet projected beyond the fascia and above the new hip.
   const level=k===0?17.114:h,limit=6.396-(level+.267-17.378)*3.384/3.026
   const x=k===0?-5.615:u,w=k===0?1.508:1.953
   B(x,0,level,w,min(12.976,2*limit),.188,0x83abba,45)
   for(const s of pair){
    if(k!==3)B(x+(k===0?.726:.948)*s,0,level-.356,.128,min(12.998,2*limit),.571,flash)
    rectBlock(u,s*6.412,16.752,1.954,.456,min(.476,h-16.536),ash)
   }
  }
  cap(0,0,18.516,5.837,8.833,.356,ash)
  cap(0,0,18.856,6.164,9.055,.116)
  arcadeLantern()
 }
 const views={
  library:[0,-10.62,0,-47], law:[0,-10.64,0,-45], teachA:[76,.05,46,.05],
  teachArch:[0,34,0,0], zhihua:[-25.62,40,-25.62,13.24]
 }
 function locate(id,x,z,a,fn){
  own(id,()=>turn(x,z,a,()=>{
   const [u,v,p,q]=views[id]
   by[id].view=[...dot(u,v),...dot(p,q)]
   fn()
  }))
 }
 locate('library',918,642,71.824,library)
 locate('law',918,642,-57.892,law)
 locate('teachA',793.194,662.402,21.099,teachingA)
 locate('zhihua',793.194,662.402,21.099,zhihua)
 locate('teachArch',793.194,662.402,21.099,underpass)
 function lakeBay(i){
  const w=3.031
  rectBlock(0,-.548,0,w,1.178,15.266)
  rectBlock(0,-.438,0,w,.977,2.813,umber)
  glazed(0,.139,.92,1.74,6.49,i,2,7)
  line(0,.322,3.982,1.72,.282,.113,lead)
  archWindow(0,.174,8.475,1.581,2.371,i+2)
  glazed(0,.123,12.789,1.273,1.538,i+4,1,2)
  for(const s of pair){
   const u=1.202*s,d=(i%2?1:-1)===s?.747:.456
   rectBlock(u,d/2,0,.617,d,2.786,umber)
   rectBlock(u,d/2,2.786,.617,d,4.814,ash)
   cap(u,d/2+.05,2.786,.624,d+.102,.118,joint)
  }
  for(const h of [7.6,7.87,8.139,11.257,12.356,14.738,15.202])line(0,.26,h,w+.052,.163,.637)
  rectBlock(0,.221,11.416,w+.053,.636,.94,ash)
 }
 function libraryRoof(){
  // The two fan-shaped reading-room skylights have unequal runs. Their
  // radial crossbars stand proud of the stepped, blue-green glass.
  for(const [a,b,r,n] of [[-18.766,-4.936,67.67,13],[4.995,28.695,67.098,22]]){
   const da=(b-a)/n
   for(let i=0;i<n;i++)orbit(a+da*(i+.5),r,()=>{
    const width=(r+5.65)*2*Math.tan(da*R*.5)
    for(const s of pair)B(0,s*5.448,15.056,width,.783,.815,lead)
    for(const t of [-3.681,-1.839,0,1.839,3.681])B(0,t,15.744,width,.086,.128,lead)
    for(let j=-1;j<=1;j++)B(0,j*3.667,15.871,width,3.674,j===0?.599:.421,
     j===0?0x8cbdc7:j<0?0x6993ac:0x7aaab9,45)
    for(const s of pair)cap(0,s*5.526,16.266,width,.121,.14,flash)
   })
   for(let i=0;i<=n;i++)orbit(a+da*i,r,()=>{
    if(i===0||i===n)B(0,0,15.09,.843,11.62,.811,lead)
    const beam=i%4===1
    B(0,0,beam?15.437:15.747,beam?.165:.085,11.08,beam?.434:.124,metal)
    if(beam){
     B(0,0,15.354,.301,11.08,.096,lead)
     for(let j=-2;j<=2;j++){
      B(0,j*1.929,15.123,.158,.17,.239,metal)
      B(0,j*1.929,15.065,.148,.16,.067,0xfff6d7,4)
     }
    }
    cap(0,0,16.279,.104,11.36,.102,0xd6e5de)
    cap(0,0,16.467,.104,3.711,.084,0xd6e5de)
   })
  }
  rectBlock(0,-66.48,15.289,9.15,24.88,.884,joint)
  roofPlate(0,-66.48,9.15,24.88,16.229,.29)
  for(const s of pair){
   rectBlock(s*2.193,-54.166,15.32,4.242,4.12,1.423,ash)
   cap(s*2.193,-54.166,16.743,4.64,4.459,.204)
   for(let i=0;i<4;i++)equipment(s*2.052,-59.791-4.045*i,16.285,2)
   for(let j=0;j<3;j++)B((.323+j*.147)*s,-66.415,16.474,.1,20.59,.118,flash)
  }
  for(let i=-8;i<=12;i++)orbit(i*2.429,55.711,()=>{
   if(Math.abs(i)<3)return
   B(0,0,15.321,.076,10.998,.045,0x707281)
   if((i+8)%3===0){
    B(.291,1.163,15.326,.453,.473,.515,flash)
    cap(.291,1.163,15.841,.642,.667,.12)
   }
  })
  equipment(-17.875,-54.248,15.424,4,-18)
  equipment(21.807,-54.754,15.424,5,19)
  equipment(41.641,-60.994,15.412,3,-39)
  equipment(-33.2,-83.7,9.321,3,8)
  equipment(-40.713,-74.714,9.321,2,66.591)
  for(const x of [-12.107,14.234]){
   rectBlock(x,-75.324,15.322,6.987,4.1,1.387,ash)
   roofPlate(x,-75.324,7.026,4.177,16.868)
   B(x,-73.22,15.669,5.913,.134,.744,0x7a7f80,18)
  }
 }
 function welcomeBridge(){
  B(0,-38.864,0,9.76,9.17,.177,0xdebc9b,tile,-1.43)
  for(const s of pair){
   const x=4.051*s
   rectBlock(x,-39.31,.177,.426,7.39,.342,joint)
   cap(x,-39.31,1.061,.315,7.47,.143,ash)
   for(let i=0;i<=3;i++){
    const z=-42.871+i*2.375
    rectBlock(x,z,.162,.542,.55,1.051)
    for(const y of [.42,1.131,1.299])cap(x,z,y,.64,.658,.113)
    B(x,z,1.412,.157,.167,.136,bronze)
    B(x,z,1.486,.285,.285,.077,bronze)
    for(let k=-2;k<=2;k++){
     const s=.421*sqrt(1-(k/2.45)**2)
     B(x,z,1.682+k*.082,s,s,.083,0xfff0c4,4,.87)
    }
    for(let t of pair){
     cap(x,z+.286*t,.651,.319,.047,.306,joint)
     cap(x,z+.314*t,.706,.213,.033,.192,ash)
    }
    lamps.push([dot(x,z)[0],1.666,dot(x,z)[1],2.276])
    if(i===3)continue
    for(let s of pair){
     cap(x+s*.129,z+1.182,.541,.062,1.942,.454,joint)
     cap(x+s*.172,z+1.182,.601,.044,1.761,.329,ash)
     cap(x+s*.204,z+1.182,.647,.038,1.524,.235,0xdbc7ad)
    }
    for(let j=0;j<4;j++){
     const v=z+.521+.444*j
     cap(x,v,.484,.156,.165,.616,ash)
     cap(x,v,.743,.219,.224,.111,joint)
    }
   }
   planter(s*6.047,-35.631,.065)
   planter(s*6.297,-44.101,.065)
  }
 }
 function lanternTower(){
  // One tower stands alone, two engage the library. Each face has a narrow
  // stair light, above it round and rectangular windows alternate.
  hall(sector(22.5,337.5,3.024,7),17.166,3.676)
  hall(sector(22.5,337.5,2.704,7),19.257,0,17.064,ash)
  for(let j=0;j<8;j++)turn(0,0,j*45,()=>{
   for(const s of pair){
    rectBlock(.854*s,2.793,3.812,.735,.412,9.934,ash)
    cap(.397*s,2.868,3.997,.149,.306,9.34,joint)
   }
   glazed(0,2.886,1.151,.54,1.482,3,1,2)
   glazed(0,2.848,4.122,.585,8.921,j+1,1,8)
   if(j%2)roundel(0,2.894,15.517,.511)
   else glazed(0,2.891,14.926,.662,1.294,3,1,2)
   for(const s of pair)glazed(s*.379,2.644,17.527,.293,.779,j,1,1)
   for(const y of [.384,3.687,13.74,14.127,16.614])line(0,2.873,y,2.675,.169,.394,y<4?rose:creamEdge)
  })
 }
 function libraryFlag(){
  const x=21.368,z=-28.262
  rectBlock(x,z,0,.579,.579,.585,joint)
  cap(x,z,.523,.651,.651,.13)
  B(x,z,.641,.116,.116,18.612,0xb9b5a4)
  B(x,z,19.25,.211,.211,.154,goldLight)
  // A pleated five-star flag at the right pylon.
  for(let i=0;i<8;i++){
   let u=x+.238+i*.37,t=i/7
   B(u,z+.19*t+.09*Math.sin(8*t),17.174-.346*t,.381,.126,1.888,
     [0xe93529,0xd72824,0xe43025,0xf44a32][i%4])
  }
  for(const [u,y,r] of [[.548,18.421,.237],[1.004,18.886,.077],[1.204,18.601,.079],[1.19,18.291,.08],[.98,18.068,.08]]){
   B(x+u,z+.055,y-r*.273,r*1.91,.32,r*.572,0xffd352)
   B(x+u,z+.055,y-r*.743,r*.504,.323,r*1.852,0xffd352)
   for(const s of pair)B(x+u+s*r*.413,z+.053,y-r*.746,r*.529,.326,r*.524,0xffd352)
  }
 }
 function libraryAnnex(west,corner){
  // The emergency exits are recessed far enough for an open arcade.
  side(west,corner,w=>{
   const u=-w/2+.885,p=4.833
   for(let i=0;i<4;i++){
    let x=u+p*i
    rectBlock(x,-.475,0,.973,1.261,8.154)
    rectBlock(x,-.475,0,1.096,1.359,2.845,umber)
    for(const y of [.122,2.716,5.372])cap(x,-.445,y,1.153,1.473,.191)
    if(i===3)continue
    const a=x+p/2
    soffit(a,-.498,5.621,1.943,1.247,ash,6)
    moulding(a,.132,5.621,1.944,.286,.467,creamEdge,6)
    rectBlock(a,-.485,7.564,p,1.29,.585,ash)
    rectBlock(a,-2.847,0,p,.671,8.313,shade)
    door(a,-2.493,.141,3.334,3.266)
    B(a,-2.127,4.132,3.414,.184,1.354,0x4a758a,15,.671)
   }
   rectBlock(u+3*p+3.246,-.52,0,5.854,1.372,8.46)
   rectBlock(u+3*p+3.246,-.561,0,5.967,1.538,2.752,umber)
   for(const y of [1.073,4.219])glazed(u+3*p+3.251,.159,y,2.616,2.095,2,3,2)
   repeat(7,w-1.316,(x,_,i)=>glazed(x,.163,8.798,1.86,2.853,i,2,2))
   B(u+1.5*p,-3.025,13.124,14.696,4.215,.293,0x85b6c5,45)
   for(const y of [7.894,8.192,11.84,12.422])line(0,.18,y,w,.199,.649)
  })
  for(const [a,b] of [[[-27.053,-87.856],[-40.847,-89.752]],[[-48.328,-78.816],[-42.34,-65.152]]])side(a,b,w=>{
   archWindow(0,.122,1.393,4.237,6.413,2)
   for(const s of pair){
    const x=s*w*.319
    for(let i=0;i<2;i++)glazed(x,.144,1.693+i*3.46,1.872,2.416,i+2,2,2)
   }
   for(const y of [1.144,8.057,8.486])line(0,.166,y,w,.181,.465)
  })
  turn(-48.567,-85.904,0,()=>{
   for(let i=0;i<9;i++){
    const t=-12+i*11.9
    orbit(t+90,5.197,()=>{
     cap(0,0,7.564,1.762,5.266,.16,lead)
     B(0,0,7.724,1.766,5.249,.179,0x8fb6bb,45)
     cap(-.529,0,7.909,.083,5.238,.092,flash)
     if(i%2===0)rectBlock(0,-2.279,0,.363,.37,7.563)
    })
   }
  })
 }
 // Stone rings and bronze tracery share the centre of their glazing.
 // Radial spans are local to this elevation. Neither the plaza nor the
 // teaching arcade uses the proportions of the law building.
 function lawArch(y,r,w,z,d,c,n){
  const da=PI/n,t=Math.tan(.5*da)
  for(let i=0;i<n;i++){
   const a=(i+.5)*da,q=r+.5*w
   B(q*cos(a),z,y+q*sin(a)-.5*w,2*q*t+.003,d,w,tint(c,1+.029*sin(i*5.71+r)),overheadSteel,a-H)
  }
 }
 function lawRing(x,z,y,r,w,c,n=16){
  for(let i=0;i<n;i++){
   const a=i*TAU/n,b=a+TAU/n
   overheadBar(x+r*cos(a),z,y+r*sin(a),x+r*cos(b),z,y+r*sin(b),w,c)
  }
 }
 function lawWheel(x,z,y,r,wall=true){
  const iron=0x39434a
  if(wall){
   for(let i=-3;i<=3;i++){
    const w=2*r*sqrt(1-(i/3.5)**2)
    B(x,z,y+(i-.5)*r/3.5,w,.089,r/3.5+.004,0x74909b,3,.719)
   }
   lawRing(x,z+.069,y,r,.168,0x88705a,12)
  }else{
   // A lit central light behind the tracery preserves the warm night view.
   for(let i=-4;i<=4;i++){
    const w=1.915*r*sqrt(1-(i/4.5)**2)
    B(x,z+.071,y+(i-.5)*r/4.639,w,.077,r/4.639,0x72929f,3,.719)
   }
  }
  lawRing(x,z+.122,y,r*.951,.065,iron)
  lawRing(x,z+.123,y,r*.403,.053,iron,10)
  for(let i=0;i<8;i++){
   const a=PI*i/4,dx=r*cos(a),dy=r*sin(a)
   overheadBar(x+dx*.385,z+.119,y+dy*.385,x+dx*.972,z+.119,y+dy*.972,.048,iron)
  }
 }
 // Small returns take the window recess right back to its masonry.
 function lawRecess(x,z,y,w,h,i,cols=2,rows=2,paint=0){
  rectBlock(x,z-.149,y-.107,w+.353,.248,h+.264,y<3?0x5f453e:0xc8b098)
  glazed(x,z,y,w,h,i,cols,rows,paint)
  line(x,z+.049,y-.162,w+.454,.115,.462,y<3?0x816454:0xe1c29e)
 }
 function lawFanlight(z,y,r,c,v,n=8){
  for(let i=0;i<n;i++){
   const d=2*r*sqrt(1-((i+.44)/n)**2)
   B(0,z,y+i*r/n,d,.089,r/n+.006,c,3,v)
  }
 }
 // Four interlocking chords give the column an octagonal section.
 function lawShaft(x,z,y,r,h,c){
  for(let i=0;i<4;i++)B(x,z,y,2*r,.82843*r,h,c,tile,0,i*PI/4)
 }
 function lawArcade(s){
  // The two colonnades use six full arches each. Their last shallow
  // niches are interrupted by the square lanterns at the ends.
  for(let i=0;i<7;i++){
   const a=s*(13.834+(i+.5)*4.981-(i===6?.438:0))
   const w=i===6?3.412:4.101,r=i===6?.981:1.316
   orbit(a,46.689,()=>{
    if(i===6){
     rectBlock(.118*s,-.441,3.691,2.424,1.109,8.045,ash)
     rectBlock(.118*s,-.463,.087,2.397,1.137,3.607,umber)
     for(const y of [4.346,7.957])lawRecess(0,.174,y,.92,2.005,i,1,3)
    }else{
     // Thin rails continue into the shaded head of each bay. A second
     // frame stands behind the columns, at the actual plane of the glass.
     const tint=[0x39596c,0x3e6680,0x3a5866,0x436777][i%4]
     B(0,.205,3.513,2.892,.157,7.131,deep)
     B(0,.296,3.573,2.762,.084,6.973,tint,3,seedAt(i+2))
     lawFanlight(.298,10.492,r,tint,seedAt(i+2),6)
     for(const p of pair){
      cap(.472*p,.361,3.589,.043,.068,8.017,metal)
      cap(1.344*p,.37,3.579,.077,.073,6.943,metal)
     }
     for(let j=1;j<=7;j++)cap(0,.377,3.655+j*.986,j===7?2.604:2.804,.096,j===3?.093:.047,metal)
     cap(0,.378,11.181,2.187,.093,.043,metal)
    }
    glazed(0,.171,.611,1.84,1.887,i,2,2)
    line(0,.342,.473,2.076,.127,.298,toe)
    line(0,.312,2.519,2.121,.105,.258,0x886451)
    line(0,.694,3.321,w+.143,.41,1.873,toe)
    line(0,.785,3.725,w+.156,.136,1.828,0x86634e)
    // Arched intrados with a narrow lip, leaving a gap to the window.
    soffit(0,.878,10.491,r,1.347,faceStone,8)
    lawArch(10.491,r-.097,.209,1.342,.713,ash,9)
    rectBlock(0,.697,10.491+r,w+.021,1.558,12.273-10.491-r)
    for(const q of pair){
     cap(q*r,1.383,10.312,.365,.763,.23)
     cap(q*r,1.417,10.538,.302,.596,.093,joint)
    }
    rectBlock(0,.788,12.092,w+.05,1.579,1.073,ash)
    line(0,.899,11.973,w+.143,.146,1.711,joint)
    line(0,.924,13.168,w+.123,.174,1.628)
    rectBlock(0,.315,13.297,w+.104,.888,2.84)
    for(let j=-1;j<=1;j++)glazed(j*w*.271,.841,13.656,j?.44:1.452,1.573,i+1,j?1:2,2)
    for(let p of pair)cap(p*.806,1.012,13.46,.145,.386,1.984,ash)
    line(0,.936,15.284,w-.57,.116,.367,shade)
    line(0,.417,15.543,w+.132,.181,1.126,joint)
    line(0,.524,15.981,w+.085,.123,1.21)
    cap(0,.384,16.183,w+.133,1.06,.481,ash)
    line(0,.627,16.579,w+.231,.148,.937)
   })
   orbit(s*(13.834+i*4.981),46.689,()=>{
    rectBlock(0,.719,3.514,1.356,1.663,7.929,ash)
    rectBlock(0,.806,.077,1.632,1.756,3.223,0x6f5043)
    cap(0,.96,3.204,1.871,1.947,.416,toe)
    cap(0,.979,3.62,1.923,2.063,.173,0x835d4b)
    cap(0,.973,3.793,1.745,1.849,.129,joint)
    for(let j=0;j<4;j++)rectBlock(0,.876,3.921+j*.256,1.666-j*.083,1.86-j*.061,.25,j%2?0x8a6855:0x84604d)
    cap(0,1.771,3.901,.398,.177,1.069,0xc9ad8e)
    cap(0,1.862,3.963,.263,.046,.935,0xe1cbaa)
    cap(0,1.023,4.944,1.517,1.562,.23,joint)
    cap(0,1.065,5.174,1.424,1.496,.151,creamEdge)
    for(const t of pair){
     lawShaft(t*.331,1.552,5.303,.316,6.084,ash)
     cap(t*.331,1.582,5.282,.663,.668,.122,joint)
     cap(t*.331,1.582,11.261,.681,.664,.149,creamEdge)
     // A pair of small uplights on the projecting foot of the pier.
     cap(t*.421,2.007,3.746,.218,.203,.126,0x838783)
     B(t*.421,2.103,3.793,.152,.036,.077,0xffdeb3,4,.214)
    }
    cap(0,1.788,5.337,.051,.114,5.966,0xb39a7e)
    cap(0,.803,11.382,1.571,2.092,.224,ash)
    cap(0,.817,11.606,1.726,2.174,.359,0xdfc3a0)
    cap(0,.818,11.965,1.781,2.196,.093,creamEdge)
    rectBlock(0,.675,13.297,.672,1.357,3.361,ash)
    cap(0,.671,16.539,.912,1.46,.256)
   })
  }
  // Mount each glyph on its stone bay, allowing for the faceted frieze.
  const name=s<0?'廖凯原法学楼':'LEO KOGUAN LAW BUILDING',pitch=s<0?2.145:.623
  Array.from(name).forEach((ch,i)=>{
   if(ch===' ')return
   const a=s*28.765+(i-(name.length-1)/2)*pitch/(R*45.095)
   const bay=s*(13.834+(Math.floor((Math.abs(a)-13.834)/4.981)+.5)*4.981)
   orbit(bay,46.689,()=>lettering(45.103*sin((a-bay)*R),1.592,12.641,ch,pitch,s<0?1.013:.713,0x693d2f,false,false,true))
  })
 }
 function lawLantern(){
  const w=5.94,z=w*.5,t=15.81
  shell(0,0,w,w,23,4.34,ash)
  cap(0,0,22.717,w-.054,w-.054,.218,ash)
  cap(0,0,t,w+.47,w+.47,.266)
  cap(0,0,t-.225,w+.28,w+.28,.225,joint)
  cap(0,0,21.583,w+.56,w+.56,.185,joint)
  cap(0,0,21.755,w+.74,w+.74,.145)
  for(const a of axes)turn(0,0,a,()=>{
   // Slender paired lights and the spoke window are set into the ashlar,
   // with an outer hood proud of the continuous stone string course.
   glazed(0,z+.068,5.97,1.48,9.018,a/90+1,2,9)
   sill(0,z+.23,5.97,1.86)
   line(0,z+.256,15.179,2.652,.243,.566)
   rectBlock(0,z+.096,.053,2.816,.322,4.285,0x5e453f)
   line(0,z+.209,4.266,3.525,.167,.474,0x5c4034)
   lawRecess(0,z+.267,1.235,1.612,1.548,2,2,2)
   lawFanlight(z+.388,2.778,.824,0x436b7d,seedAt(2),5)
   lawArch(2.778,.811,.128,z+.357,.273,ash,9)
   cap(0,z+.44,2.685,.073,.069,.912,metal)
   cap(0,z+.44,2.739,1.686,.077,.074,metal)
   for(const s of pair)cap(s*.879,z+.323,1.143,.138,.388,1.682,ash)
   for(const s of pair){
    rectBlock(s*2.316,z+.136,4.34,.565,.525,11.299,ash)
    cap(s*.921,z+.229,5.824,.21,.46,9.421)
    glazed(s*1.266,z+.12,5.97,.241,9.006,3,1,6)
    overheadBar(s*1.714,z+.289,4.244,0,z+.289,5.471,.234,toe)
    overheadBar(s*1.568,z+.136,4.344,0,z+.136,5.46,.338,umber)
    rectBlock(s*2.664,z+.053,t+.256,.348,.241,5.473)
    lawShaft(s*1.792,z+.124,16.092,.167,3.365,faceStone)
    cap(s*1.792,z+.129,19.312,.406,.457,.147,joint)
    turn(s*.688,0,0,()=>{
     lawRecess(0,z+.058,16.366,.876,1.257,2,2,2,0x365677)
     lawFanlight(z+.169,17.619,.44,0x365677,seedAt(2),4)
     lawArch(17.619,.436,.152,z+.155,.272,joint,7)
     cap(0,z+.236,17.613,.864,.064,.05,metal)
     cap(0,z+.255,17.531,.061,.065,.507,metal)
     for(const t of pair)cap(t*.508,z+.14,16.286,.153,.262,1.339,faceStone)
    })
    cap(s*1.986,z+.083,19.469,2.175,.321,.325,faceStone)
   }
   for(let i=0;i<4;i++)B(0,z+.128,4.53,.527,.218,.551,0xc5a36a,overheadSteel,i*PI/4)
   lawArch(19.698,.917,.206,z+.152,.337,joint,10)
   lawArch(19.698,1.102,.299,z+.142,.472,ash,10)
   lawWheel(0,z+.223,19.698,.859)
   lawRing(0,z+.342,19.698,.559,.053,metal,12)
   repeat(10,w-.319,u=>cap(u,z+.154,21.887,.279,.332,.415))
  })
 }
 function lawEntry(){
  const y=11.556,b=3.746
  for(const s of pair){
   const x=s*8.32
   // Recessed roof behind each square cheek, visible from the towers.
   shell(x,-1.488,4.744,8.999,14.918,6.83)
   rectBlock(x,3.021,7.133,4.729,.42,6.292)
   rectBlock(x,2.848,14.75,4.719,.302,.968)
   cap(x,2.896,15.637,4.862,.421,.129,ash)
   for(let t of pair){
    rectBlock(x+2.19*t,-1.553,14.763,.323,8.983,.962)
    cap(x+2.19*t,-1.558,15.666,.417,8.988,.108,ash)
   }
   for(const a of [3.891,6.782,11.71,13.289,14.794])line(x,3.117,a,4.987,.169,.594,a<7?0x795b4b:creamEdge)
   cap(x,3.153,6.573,4.921,.503,.174,0x5c4339)
   for(const t of pair){
    glazed(x+t*.321,3.237,7.792,.372,3.537,3,1,4)
    rectBlock(x+t*1.962,3.132,7.109,.421,.576,4.611,ash)
    cap(x+t*.627,3.354,7.738,.181,.338,3.894,0xd9bd98)
    cap(x+t*2.063,3.127,4.021,.218,.477,2.57,0x704e40)
    cap(x+t*.927,3.339,11.681,.181,.397,1.707,ash)
   }
   cap(x,3.345,7.768,.138,.328,3.833,ash)
   cap(x,3.338,11.61,2.078,.392,.142,joint)
   cap(x,3.32,11.742,1.786,.228,1.529,0xdac1a1)
   cap(x,3.364,13.292,2.037,.458,.146,ash)
   lawWheel(x,3.461,12.514,.478)
   // The dark plinth wraps the larger circular window, with the lighter
   // band of masonry stepping back to meet the mullions above.
   turn(x,0,0,()=>lawArch(6.83,.781,.246,3.33,.521,0x775749,11))
   lawWheel(x,3.395,6.83,.751)
   for(let j=-1;j<=1;j++){
    glazed(x+j*1.271,3.025,13.811,.5,.595,2,1,1)
    cap(x+j*1.271,3.284,14.423,.769,.427,.117,joint)
   }
   rectBlock(s*5.283,.829,0,2.126,2.071,11.55)
   rectBlock(s*5.283,.942,0,2.194,2.257,6.489,umber)
   lawRecess(s*5.273,1.961,6.92,.386,3.418,1,1,4)
   lawRecess(s*5.293,2.032,4.927,.391,.898,2,1,2)
   cap(s*5.283,1.696,11.183,2.296,.966,.34)
   cap(s*5.284,1.878,6.389,2.277,.571,.214,0x765345)
  }
  rectBlock(0,.441,0,9.213,1.184,3.532,umber)
  rectBlock(0,.266,11.52,12.389,.851,5.152)
  // A single recessed plane of glass behind the two stone rings.
  // The horizontal and vertical tracery stops at the circular lights.
  B(0,.759,b+2.949,7.614,.082,y-b-2.948,0x7695a2,3,.362)
  lawFanlight(.759,y,3.78,0x7695a2,.362,20)
  for(let j=0;j<8;j++){
   const a=PI*j/8,q=a+PI/8
   overheadBar(3.659*cos(a),.817,y+3.659*sin(a),3.659*cos(q),.817,y+3.659*sin(q),.056,metal)
   overheadBar(2.479*cos(a),.827,y+2.479*sin(a),3.705*cos(a),.827,y+3.705*sin(a),.053,metal)
  }
  lawWheel(0,.759,y,.904,false)
  for(const s of pair){
   B(3.105*s,.759,b,1.367,.082,2.949,0x41677c,3,.425)
   for(let j=0;j<6;j++)cap(3.118*s,.839,b+.589+j*1.383,1.196,.057,.044,metal)
   for(let t of [2.67,3.592])cap(s*t,.841,b,.058,.063,y-b,metal)
   for(let j of [1,2]){
    const x=s*j*.849,h=y+sqrt(2.061**2-x*x)
    cap(x,.833,7.74,.051,.061,h-7.74,metal)
   }
   cap(1.473*s,.849,y-.025,1.161,.064,.048,metal)
   overheadBar(.609*s,.849,y+.606,1.484*s,.849,y+1.477,.05,metal)
  }
  cap(0,.841,7.653,.052,.057,3.057,metal)
  cap(0,.844,12.43,.052,.046,1.209,metal)
  for(const h of [8.021,8.597,10.079])cap(0,.832,h,4.111,.061,.052,metal)
  // Inner arch, tall outer reveal, dressed ring and projecting keystone.
  for(const [r,w,z,d,c,n] of [[2.054,.12,1.138,.592,joint,15],[2.158,.369,1.123,.74,ash,15],
   [2.52,.109,1.237,.644,creamEdge,15],[3.662,.227,1.073,.591,0xb19171,21],
   [3.878,.227,1.162,.762,0xd7b894,21],[4.084,.141,1.391,.694,shade,21],
   [4.217,.635,1.431,.926,ash,21],[4.839,.139,1.485,.933,joint,21],
   [4.971,.113,1.517,1.009,creamEdge,21]])lawArch(y,r,w,z,d,c,n)
  for(const s of pair){
   const x=s*2.356
   rectBlock(x,1.116,b,.621,.794,y-b,ash)
   cap(x,1.513,5.009,.087,.031,4.438,0xb19678)
   for(let t of pair)cap(x+.222*t,1.507,4.206,.062,.072,6.637,creamEdge)
   cap(x,1.559,9.514,.47,.063,.106,joint)
   cap(x,1.531,10.413,.552,.143,.148,joint)
   cap(x,1.566,10.61,.371,.153,.37,faceStone)
   cap(x,1.619,11.087,.651,.196,.158,joint)
   cap(x,1.414,11.245,.823,.897,.232,ash)
   cap(x,1.457,11.475,.919,.966,.122,creamEdge)
   cap(x,1.398,b,.795,.981,.352,0xc6a789)
   // Tall, deep-set side windows in the outer stone reveal.
   for(let [v,w,d,c] of [[3.778,.271,.616,joint],[4.055,.289,.752,0xccae8a],[4.524,.659,.937,ash]]){
    rectBlock(s*v,1.233,b,w,d,y-b,c)
    cap(s*v,1.31,y-.211,w+.142,d+.069,.231)
    cap(s*v,1.28,b,w+.141,d+.08,.347,0x916852)
   }
   for(let j=0;j<8;j++)cap(s*4.524,1.701,4.62+j*.907,.624,.031,.02,0xb0967b)
  }
  // The original pair opens on exactly the same axis. Only the fixed
  // sidelights and transom sit behind the sliding tracks.
  jwPairOfDoors(0,1.456,b,2.116,2.307)
  for(const s of pair){
   B(s*1.085,.641,b,.113,1.057,2.286,metal)
   B(s*1.021,.659,b+.11,.056,.928,2.106,0x608092,15,.407)
   B(s*.978,.287,b+.72,.066,.083,.825,goldLight)
   B(s*1.513,1.182,b,.903,.104,2.367,0x3f5869,15,.557)
   for(let x of [1.063,1.914])cap(s*x,1.231,b,.093,.138,2.87,metal)
   cap(s*1.507,1.238,b+1.158,.834,.07,.044,0xbbaca2)
   cap(s*1.987,1.21,b,.173,.517,3.094,0xc5a989)
   cap(s*1.293,1.266,b+2.36,.061,.118,.559,metal)
  }
  B(0,1.16,b+2.328,3.841,.103,.551,0x425e73,15,.61)
  cap(0,1.26,b+2.36,.058,.112,.522,metal)
  for(let h of [2.279,2.839])cap(0,1.242,b+h,3.822,.117,.09,metal)
  rectBlock(0,1.105,b+2.924,4.328,.656,1.095,ash)
  cap(0,1.367,6.642,4.215,.427,.109,0xb0967b)
  cap(0,1.279,7.739,4.283,.463,.114,creamEdge)
  lettering(0,1.448,7.188,'复旦大学法学院',3.412,.452,0x644130,false,false,true)
  // A hollow parapet shields the rooftop equipment from the plaza.
  rectBlock(0,1.279,16.265,17.886,.677,3.993)
  for(let j=-3;j<=3;j++){
   if(j){
    glazed(j*1.799,1.637,17.345,.57,.792,j+3,1,1)
    line(j*1.799,1.758,18.215,.948,.131,.314)
    cap(j*1.799,1.733,17.176,.807,.316,.097,joint)
   }else roundel(0,1.647,17.774,.351)
  }
  for(const y0 of [16.629,18.618,19.651,20.15])line(0,1.665,y0,18.39,.185,.719)
  repeat(28,17.943,x=>cap(x,1.692,19.004,.329,.543,.42,joint))
  cap(0,1.691,20.258,18.869,.918,.271)
  cap(0,1.579,20.523,18.691,.982,.174,faceStone)
  cap(0,1.855,15.236,.567,.508,1.822,shade)
  cap(0,1.947,16.15,1.051,.717,.948,ash)
  cap(0,2.351,15.772,.226,.146,1.491,joint)
  for(let s of pair)overheadBar(.171*s,2.167,15.307,.446*s,2.167,16.871,.202,faceStone)
 }
 function lawInside(){
  const f=3.746,mid=7.676,top=11.606
  B(0,-52.569,3.459,17.337,19.439,.287,0xf7edda,tile,-1.343)
  const limestone=0xf6e1bd,basalt=0x403633
  for(const s of pair){
   rectBlock(8.523*s,-55.803,3.404,.346,12.589,13.356,limestone)
   rectBlock(5.681*s,-47.336,3.409,.467,6.415,8.059,ash)
   rectBlock(5.804*s,-47.336,11.468,.225,6.415,5.211,ash)
   rectBlock(7.111*s,-50.183,3.422,3.076,.526,13.311,limestone)
   rectBlock(s*3.957,-44.217,3.442,4.021,.368,13.331,ash)
   rectBlock(s*3.282,-43.732,3.481,2.318,1.221,.267,rose)
   B(s*4.923,-50.281,f,.805,.828,7.637,0xf1e0c4,tile)
   for(const z of [-48.636,-45.611])turn(5.469*s,z,s*90,()=>{
    for(let i=0;i<3;i++){
     const h=f+i*3.93
     const offset=i===2?-.269:0
     B(0,.143+offset,h+.276,2.179,.275,3.17,0xb2906c)
     glazed(0,.324+offset,h+.376,1.936,2.932,4,3,3,0x718f98)
     cap(0,.282+offset,h+.145,2.407,.524,.174,0x775543)
    }
   })
   for(const z of [-47.315,-50.266,-53.214,-56.179,-59.104]){
    B(s*2.313,z,f,4.636,.182,.009,0xe0cfad)
    for(const u of [.616,3.445])B(s*u,z,f+.006,.241,.254,.012,basalt)
   }
   for(const u of [.616,3.445])B(s*u,-53.115,f,.188,16.043,.006,0xe0cfad)
   for(const z of [-51.303,-59.347]){
    const x=4.558*s
    rectBlock(x,z,f,.593,.613,7.569,limestone)
    rectBlock(x,z,f,.661,.673,.891,basalt)
    for(const h of [mid,top]){
     cap(x,z,h-.783,.723,.717,.197,faceStone)
     cap(x,z,h-.628,.853,.902,.195,creamEdge)
     cap(x,z,h-.41,.921,.947,.136,joint)
     B(x-.273*s,z,h-2.412,.273,.236,1.292,metal)
     for(let j=0;j<3;j++)B(x-.398*s,z,h-2.34+j*.378,.194,.161,.324,0xffedbd,4)
    }
   }
   if(s<0)B(0,-44.37,6.636,3.997,.735,10.027,ash,tile)
   turn(0,-44.562,180,()=>{
    glazed(s*1.229,.119,7.937,1.784,2.79,1,2,3)
    B(s*2.205,.277,7.934,.245,.275,3.286,0x7f5f47)
    glazed(s*1.229,.116,12.225,1.831,2.798,2,2,3)
   })
  }
  // Rear wall and lift doors under the two tall strips of glazing.
  rectBlock(0,-61.629,f,17.282,.791,13.034,limestone)
  for(const x of [-6.933,-3.784,0,3.784,6.933]){
   glazed(x,-61.227,8.039,1.719,2.581,1,3,3,0x496876)
   if(Math.abs(x)>2){
    B(x,-61.141,f,1.944,.193,2.855,0x684f38)
    for(const s of pair)B(x+s*.427,-61.024,f,.821,.146,2.516,0x9b9c98)
    B(x,-60.922,f+2.537,.531,.114,.213,0x232526)
    lettering(x,-60.835,f+2.643,'1F',.411,.191,0xf1ba72,false,true)
    B(x+1.234,-61.106,f+.772,.175,.164,.604,bronze)
    for(const h of [.953,1.103])B(x+1.234,-61.017,f+h,.089,.039,.066,creamEdge,4)
   }
  }
  // A small bronze ding beneath the school seal.
  B(0,-60.19,f,.906,.742,.709,0x424b46)
  cap(0,-60.19,f+.709,.983,.817,.101,0x344844)
  B(0,-59.808,f+.197,.657,.044,.309,0xcbac68)
  lettering(0,-59.765,f+.353,'法 学 院',.564,.122,0x644939)
  for(const s of pair){
   for(const t of pair)B(.199*s,-60.19+.111*t,f+.759,.069,.074,.343,0x284e47)
   B(.216*s,-60.19,f+1.329,.071,.207,.243,0x294b44)
  }
  for(const [y,w,d,h,c] of [[1.041,.526,.378,.298,0x28483e],[1.339,.607,.439,.065,0x426e5e],[1.154,.562,.402,.057,0x44715e]])
   B(0,-60.19,f+y,w,d,h,c)
  lettering(0,-61.184,f+2.349,'复旦大学法学院',2.647,.371,0x574338,false,false,true)
  lettering(0,-61.164,f+1.913,'SCHOOL OF LAW',2.142,.187,0x604630)
  for(let i=-5;i<=5;i++){
   const edge=Math.sqrt(.36*.36-(i*.065)**2)
   B(0,-61.168,f+3.057+i*.065,2*edge,.104,.066,0x674833,34)
   if(Math.abs(i)<=4)B(0,-61.109,f+3.057+i*.065,2*Math.sqrt(.293**2-(i*.065)**2),.048,.066,0xffe4bd,34)
  }
  lettering(0,-61.043,f+3.104,'复旦',.448,.244,0x60412c,false,false,true)
  for(const z of [-52.173,-55.312,-58.439]){
   turn(-8.291,z,-90,()=>{
    for(const h of [f,mid]){
     glazed(0,.115,h+.45,1.848,2.385,3,3,3,0x71949d)
     line(0,.208,h+.321,2.21,.127,.517,bronze)
     for(const s of pair)rectBlock(1.211*s,.233,h,.179,.378,3.512,ash)
    }
   })
  }
  for(const z of [-53.861,-57.382]){
   B(-3.517,z,f,1.342,1.977,.441,0x705a47)
   B(-3.517,z,f+.435,1.376,2.047,.131,0x473632)
   B(-3.517,z,f+.561,1.209,1.854,.093,0x56793f,1,.139)
   const x=-3.517,y=f+.651
   for(let i=0;i<13;i++){
    const w=.321-i*.007
    B(x,z+.014*i,y+i*.365,w,w,.366,i%3?0x715241:0x8b6d54)
    B(x,z+.014*i,y+i*.365,w+.021,w+.021,.049,0x5f4937)
   }
   for(let k=0;k<15;k++)turn(x,z+.169,k*137.5,()=>{
    const c=[0x54793f,0x385f38,0x648444,0x799249,0x336844][k%5],a=.177*(k%4)
    for(let j=0;j<6;j++){
     const h=y+4.582+.264*Math.sin(j*.684)+a-.063*j
     B(0,.091+j*.225,h,.274-.013*j,.291,.165,c,1,.192)
     if(j>0&&j<5)for(const s of pair)B(s*.177,.144+j*.221,h-.131,.191,.216,.183,c,1,.13)
    }
   })
   for(const t of pair){
    B(-2.914,z+t*.812,f,.302,.321,.626,basalt)
    B(-2.914,z+t*.812,f+.624,.216,.244,.429,0xffdeab,4)
    for(let i=0;i<5;i++)B(-2.914,z+t*.812,f+.712+.087*i,.252,.27,.026,metal)
   }
  }
  const decks=[[-8.422,-4.613,-61.342,-50.289],[-4.639,8.447,-61.295,-58.721],
               [-4.66,8.433,-52.842,-50.231],[-5.565,5.574,-50.247,-44.368]]
  for(const [x,u,z,v] of decks){
   B((x+u)/2,(z+v)/2,mid-.413,u-x,v-z,.413,0xf2e6d2,tile,-1.118)
   B((x+u)/2,(z+v)/2,top-.381,u-x,v-z,.381,0xf2e6d2,tile,-1.118)
  }
  B(0,-55.784,top-.381,9.229,5.891,.381,0xf3e1c3,tile,-1.086)
  for(const [p,q] of [[[-4.66,-52.849],[4.642,-52.849]],[[-4.66,-58.739],[4.642,-58.739]],
                      [[-4.606,-58.742],[-4.606,-52.867]],[[4.673,-58.721],[4.673,-52.867]]]){
   railing(p,q,mid)
   side(p,q,w=>{
    rectBlock(0,0,mid-.686,w,.38,.675,limestone)
    line(0,0,mid-.721,w+.079,.132,.483)
    for(const s of pair)B(0,s*.216,mid-.537,w*.41,.097,.331,0xb08651)
   })
  }
  for(let j=-3;j<=3;j++){
   const x=j*1.293
   B(x,-55.767,top-.436,1.275,5.699,.058,j%2?0xfff4d5:0xfffbe3,4,.731)
   B(x-.619,-55.767,top-.563,.068,5.821,.149,metal)
  }
  for(const z of [-58.693,-56.773,-54.831,-52.841])B(0,z,top-.592,9.311,.094,.151,metal)
  for(const level of [mid,top]){
   for(const z of [-46.735,-48.911,-51.353,-60.102]){
    for(const x of [-3.191,-1.13,1.13,3.191])B(x,z,level-.519,.196,.184,.164,0xffedc8,4)
   }
  }
  lawStairs()
  turn(-.574,-54.418,0,mockCourt)
 }
 function lawStairs(){
  const f=3.746,mid=7.676,top=11.606,south=-52.842,knee=-56.716,north=-58.722
  const left=5.739,right=7.417,axis=(left+right)/2
  repeat(24,3.427,(dx,w)=>{
   const k=Math.sqrt(1-(dx/1.721)**2)
   for(let i=1;i<=3;i++){
    const z=south+k*(1.786-.351*i),y=f+.152*i
    B(axis+dx,(z+south)/2,f,w,z-south,y-f,0x51433d)
    B(axis+dx,z-.067,y,w,.134,.016,0x29282c)
    if(i===3)B(axis+dx,(z+south-.167)/2,y,w,z-south-.167,.013,0xead7b4)
   }
  })
  for(const [level,a,b,n] of [[0,f+.456,mid,11],[1,mid,top,12]]){
   const rise=(b-a)/(2*n),run=(south-knee)/n,half=a+n*rise
   B(axis,(knee+north)/2,half-.336,3.398,knee-north,.336,0xe6d3b3,tile,-1.289)
   railing([axis-1.681,north],[axis+1.681,north],half)
   for(const s of pair){
    const x=s<0?left:right,y=s<0?a:half,z=s<0?south:knee
    for(let i=0;i<n;i++){
     const h=y+(i+1)*rise,v=z+s*run*(i+.5)
     B(x,v,h-.331,1.696,run+.005,.283,0xc1a682,tile)
     B(x,v-s*.014,h-.048,1.698,run+.021,.048,0xf2e5d0,tile,-1.001)
     B(x,v-s*run*.354,h,1.641,.023,.009,shade)
    }
    for(const t of pair){
     const u=x+t*.815
     for(const h of [.194,.731,1.035])overheadBar(u,z,y+h,u,z+s*run*n,y+h+n*rise,h>1?.104:.055,metal)
     for(let j=0;j<5;j++){
      const h=y+j*n*rise/5,v=z+s*n*run*j/5,p=v+s*n*run/5
      B(u,v,h,.067,.071,1.083,metal)
      overheadBar(u,v,h+.22,u,p,h+n*rise/5+.742,.043,metal)
      overheadBar(u,v,h+.742,u,p,h+n*rise/5+.22,.043,metal)
     }
     B(u,z+s*run*n,y+n*rise,.083,.096,1.09,metal)
    }
    const o=s<0?4.923:8.228
    railing([o,knee],[o,north],half)
   }
   if(!level)B(4.909,south,f,.285,.287,1.761,0x3c3432)
   const y=level?top:mid
   turn(8.289,-51.559,90,()=>{
    B(0,0,y+.782,1.311,.174,1.734,0x66472d)
    lettering(0,.131,y+1.946,level?'3F':'2F',.977,.552,creamEdge)
    lettering(0,.131,y+1.243,level?'模拟法庭':'回 廊',1.106,.263,0xffd797)
   })
  }
  turn(8.292,-51.601,90,()=>{
   B(0,0,f+1.052,1.286,.16,1.495,0x7d5031)
   lettering(0,.144,f+2.077,'1F',.851,.388,creamEdge)
   lettering(0,.144,f+1.492,'楼 梯',.885,.275,0xffd797)
  })
  for(const z of [-56.185,-54.325])turn(8.312,z,90,()=>{
   for(const y of [f,mid,top])glazed(0,.029,y+.54,1.234,2.997,1,2,3,0x587683)
  })
  railing([4.882,south],[6.564,south],top)
 }
 function mockCourt(){
  const f=11.606,W=4.927,D=6.577,ceiling=16.457
  const walnut=0x643624,polish=0x45291f,seat=0xa2363a,velvet=0x83232d,brass=0xf0c56f
  B(0,0,f,2*W,2*D,.017,0xb58966,tile,-1.062)
  B(0,0,ceiling,2*W+.328,2*D+.256,.316,0xf4d8ac)
  B(0,-D,f,2*W+.236,.289,5.074,walnut)
  for(const s of pair){
   B(s*W,0,f,.309,2*D+.134,5.074,walnut)
   B(s*(W+1.096)/2,D,f,W-1.096,.342,5.074,walnut)
   B(s*1.122,D,f,.198,.439,2.962,polish)
   turn(s*1.142,D-.44,0,()=>{
    B(0,0,f,.163,1.06,2.628,0x6b4029)
    B(-s*.096,0,f+.186,.072,.844,1.07,0xa17548)
    B(-s*.093,0,f+1.411,.086,.831,.94,0x72909a,3,.32)
    B(-s*.147,-.316,f+.843,.095,.063,.467,brass)
   })
   B(s*2.371,D+.194,f+.986,1.78,.157,1.517,polish)
   B(s*2.371,D+.304,f+1.073,1.571,.105,1.328,0xffe6b0)
   B(s*2.371,D+.399,f+2.013,1.462,.07,.27,0x99412e)
   for(let j=0;j<5;j++)B(s*2.371,D+.384,f+1.203+j*.135,1.1-(j%2)*.308,.066,.047,0x906143)
  }
  B(0,D,f+2.624,2.307,.342,2.46,walnut)
  B(0,D+.211,f+2.767,2.948,.221,.628,polish)
  lettering(0,D+.356,f+3.071,'模拟法庭',2.356,.421,0xffdda2)
  turn(0,D-.231,180,()=>{
   B(0,.047,f+2.787,.959,.157,.31,0x23443b)
   lettering(0,.151,f+2.948,'安全出口',.812,.2,0xd7f8c4,false,true)
   for(const s of pair){
    const x=2.948*s
    for(let i=0;i<5;i++)line(x,.069,f+.766+i*.739,3.197,.028,.093,0x946d52)
    B(x,.121,f+.326,2.168,.307,2.421,polish)
    B(x,.239,f+.328,1.909,.196,2.419,0x866341)
    for(let i=0;i<7;i++){
     const r=Math.sqrt(1-((i+.44)/7)**2)
     B(x,.121,f+2.739+.142*i,2.168*r+.073,.306,.144,polish)
     B(x,.239,f+2.739+.142*i,1.91*r,.191,.144,0x866341)
    }
    for(const u of [1.592,4.377]){
     rectBlock(u*s,.136,f,.536,.39,4.864,ash)
     cap(u*s,.186,f+4.312,.703,.478,.151)
     B(u*s,.396,f+2.467,.093,.193,.589,metal)
     B(u*s,.493,f+2.966,.187,.202,.091,bronze)
     B(u*s,.498,f+3.048,.348,.254,.131,0xffe29b,4)
    }
   }
   // Stepped swags form the scalloped valance above the auditorium.
   repeat(8,9.17,(x,p)=>{
    for(let i=0;i<6;i++){
     const w=(p-.023)*Math.sqrt(1-(i/6)**2)
     B(x,.677+i*.019,f+4.614-i*.098,w,.196,.112,[velvet,seat,0x7f2334][i%3])
    }
   })
   B(0,.617,f+4.598,9.657,.389,.237,walnut)
  })
  for(const s of pair)turn(s*W,0,s*90,()=>{
   repeat(4,12.728,(x,p,i)=>{
    for(const t of pair){
     const u=x+t*(p/2-.126)
     rectBlock(u,.227,f,.276,.445,4.863,ash)
     cap(u,.214,f+4.276,.355,.521,.244)
     B(u,.473,f+1.994,.116,.186,.788,polish)
     B(u,.536,f+2.696,.262,.236,.22,0xffe6af,4,.816)
    }
    B(x,.236,f+.417,p-.721,.227,3.713,0x5a3827)
    repeat(13,p-.787,(u,w,j)=>B(x+u,j%2?.379:.351,f+.412,w-.009,.161,3.611,j%2?0x845c3b:0x694b32))
    B(x,.293,f+4.127,p-.477,.389,.204,brass)
    if(i%2===0){
     B(x,.41,f+3.236,.413,.336,.657,0x37312b)
     for(let j=0;j<6;j++)B(x,.593,f+3.294+j*.09,.339,.063,.034,lead)
    }
   })
   line(0,.432,f+4.536,12.997,.169,.453,walnut)
  })
  // A brass balance stands proud of the walnut fluting between the benches.
  repeat(37,8.604,(x,w,i)=>B(x,-D+.239,f+.089,w-.056,.158,4.713,i%3?0x985437:0x82452f))
  B(0,-D+.355,f+.382,6.411,.164,3.968,0x8a472e)
  B(0,-D+.443,f+.463,6.256,.103,3.831,0x78422c)
  for(const s of pair){
   B(s*3.053,-D+.526,f+.537,.047,.063,3.67,brass)
   B(0,-D+.541,f+2.376+s*1.788,6.117,.067,.045,brass)
  }
  lettering(0,-D+.594,f+3.744,'模 拟 法 庭',3.726,.507,0xffedba,false,true,true)
  const base=f+1.687,v=-D+.612
  B(0,v,base,.076,.093,1.553,brass,34)
  B(0,v,base+.061,1.07,.092,.093,brass,34)
  B(0,v,base+1.181,3.332,.091,.083,brass,34)
  B(0,v,base+1.253,.183,.133,.171,brass,34)
  for(const s of pair){
   const x=s*1.326
   for(const t of pair){
    overheadBar(x,v,base+1.212,x+t*.466,v,base+.497,.046,brass)
    overheadBar(x+t*.493,v,base+.521,x+t*.286,v,base+.379,.077,brass)
    for(let j=0;j<8;j++){
     const k=(j+.5)/8
     B(x+t*.466*k,v+.024,base+1.158-.715*k,.041,.031,.084,brass,34)
    }
    B(x+t*.388,v+.027,base+.437,.143,.061,.091,brass,34)
   }
   B(x,v,base+.344,.61,.101,.089,brass,34)
  }
  for(const z of [-4.838,-2.043,.711,3.487,5.637]){
   B(0,z,ceiling-.214,9.721,.309,.231,walnut)
   for(const s of pair){
    B(s*2.122,z,ceiling-.267,2.508,.244,.103,0xffebbe,4)
    B(s*4.069,z,ceiling-.372,.216,.249,.201,bronze)
    B(s*4.069,z,ceiling-.441,.146,.191,.112,0xffeca7,4)
   }
  }
  for(const s of pair)B(s*3.347,0,ceiling-.148,.271,12.926,.158,walnut)
  B(0,-4.831,f,8.334,3.364,.164,0xb39372,tile,-1.189)
  B(0,-5.025,f+.164,8.069,2.982,.157,0xc6a582,tile,-1.131)
  for(const [z,y] of [[-3.208,f+.164],[-3.587,f+.321]])B(0,z,y,8.031,.124,.012,bronze)
  const stage=f+.321
  B(0,-4.258,stage,6.183,.824,1.039,walnut)
  B(0,-4.258,stage+1.039,6.307,.989,.114,polish)
  B(0,-4.258,stage+1.15,6.291,.98,.038,0x956342)
  for(let i=-2;i<=2;i++){
   const x=i*1.204
   B(x,-3.822,stage+.113,1.093,.094,.805,polish)
   B(x,-3.747,stage+.181,.957,.079,.647,walnut)
  }
  B(0,-3.675,stage+.259,2.348,.119,.541,0x633b23)
  lettering(0,-3.582,stage+.541,'审 判 席',1.926,.351,0xffe3a7,false,true)
  for(const x of [-1.579,0,1.579]){
   chair(x,-5.137,stage,180,0x6e3025,true)
   B(x,-5.532,stage+.442,.902,.173,1.032,0x55211d)
   B(x,-5.531,stage+1.465,.965,.218,.058,brass)
   trialMicrophone(x+.222,-4.263,stage+1.188)
   B(x-.134,-4.271,stage+1.189,.329,.328,.018,creamEdge)
  }
  for(const s of pair){
   palm(s*3.712,-4.639,stage,1.044)
   const x=2.246*s
   desk(x,-1.901,f,3.031,.813,0x543122)
   B(x,-1.531,f+.091,2.921,.103,.638,0x633929)
   B(x,-1.412,f+.192,1.234,.104,.482,polish)
   lettering(x,-1.339,f+.444,s>0?'被告席':'原告席',.967,.285,0xffe2aa,false,true)
   for(let j=-1;j<=1;j++){
    const u=x+j*.934
    chair(u,-1.133,f,0,0x372e29,true)
    trialMicrophone(u+.167,-1.889,f+.803)
    B(u-.133,-1.875,f+.798,.281,.326,.021,creamEdge)
    B(u-.329,-2.042,f+.806,.073,.083,.232,0x9cbece,3,.119)
    B(u-.329,-2.043,f+1.037,.069,.074,.053,0x38739d)
   }
   const bar=s*2.279
   B(bar,.019,f+.823,3.312,.125,.144,walnut)
   repeat(11,3.201,u=>B(bar+u,.019,f+.017,.064,.077,.827,0x77442b))
  }
  for(let j=0;j<5;j++){
   const z=.967+j*.968,h=f+.031+j*.06
   B(0,z-.004,f,8.348,.968,h-f,0xbb906f,tile,-1.04)
   for(const s of pair){
    const x=2.262*s
    B(x,z,h+.183,3.013,.228,.142,polish)
    repeat(5,3.126,(u,w,k)=>{
     B(x+u,z,h+.093,.088,.38,.338,metal)
     B(x+u,z,h+.384,w-.034,.492,.126,seat)
     B(x+u,z+.209,h+.413,w-.025,.147,.557,k%2?seat:0xb93941)
     B(x+u,z+.239,h+.969,w-.1,.135,.055,velvet)
     B(x+u+.291,z,h+.359,.069,.424,.347,polish)
     B(x+u+.291,z,h+.706,.082,.479,.058,0x7e472c)
    })
   }
  }
 }
 function trialMicrophone(x,z,h){
  B(x,z,h,.147,.189,.042,deep)
  overheadBar(x,z,h+.037,x,z+.047,h+.296,.031,metal)
  overheadBar(x,z+.043,h+.296,x,z+.153,h+.347,.05,metal)
  B(x,z+.153,h+.311,.066,.083,.063,0x27272b)
 }
 function lawDrum(){
  hall(sector(180/26,360-180/26,13.99,25),12.8,3.56)
  for(let i=-9;i<=9;i++)orbit(360*i/26,13.902,()=>{
   if(!i){
    rectBlock(0,.154,.09,3.7,.94,12.6)
    rectBlock(0,.258,.091,3.79,1.052,3.452,umber)
    archWindow(0,.801,.651,2.117,2.699,0)
    lawWheel(0,.667,8.627,.78)
    flight(2.309,.694,.517,4,.31,.141,.074,3)
   }else{
    lawRecess(0,.218,.679,1.86,2.117,i,2,2)
    glazed(0,.072,4.086,1.452,5.636,i+4,2,5)
    sill(0,.095,4.049,1.467)
    rectBlock(1.43,.144,3.608,.432,.43,7.687,ash)
    for(const t of pair)B(t*.793,.157,11.822,.276,.178,.456,shade)
   }
   for(const y of [3.432,10.151,11.426,12.37])line(0,.146,y,3.49,.148,.426)
  },true)
  // Raised quadrants framing a small octagonal garden on the drum.
  const y=12.84
  B(0,.96,y-.088,17.15,21.81,.21,0xbab199,tile,-1.48)
  for(const s of pair){
   rectBlock(8.481*s,1,y,.672,21.82,1.258)
   cap(8.481*s,1,y+1.258,.811,21.982,.153)
   rectBlock(0,11.421*s+1.498,y,17.39,.742,1.261)
   cap(0,11.421*s+1.498,y+1.261,17.796,.856,.151)
   for(const t of pair){
    for(const [u,v,w,d] of [[2.3,3.584,2.89,3.658],[6.652,3.112,2.419,4.778],[4.379,8.04,6.519,2.149]]){
     cap(s*u,t*v,y+.095,w+.254,d+.176,.257,0xd6bb91)
     B(s*u,t*v,y+.349,w,d,.241,0x7b9c47,1,.187)
     repeat(Math.floor(w/.72),w,(x,_,i)=>B(s*u+x,t*v,y+.529,.644,d*.76,.153+(i%2)*.159,0x89ac68,1,.416+i*.026))
    }
   }
  }
  for(let i=0;i<8;i++){
   turn(0,0,i*45,()=>cap(0,1.862,y+.136,1.723,.349,.114,0xdb9461))
  }
  for(let i=-8;i<=8;i++)if(Math.abs(i)>=3)orbit(i*360/26,13.273,()=>{
   B(0,0,y+.029,3.109,.796,.606,0x61843f,1,.461)
  })
 }
 function guardian(s){
  // Stone xiezhi. A square plinth with inset panels, seated hindquarters,
  // curling mane, two forepaws and the single swept horn over the brow.
  const y=3.746,fur=0x9d7e65,body=0xc5a483,high=0xe4c4a0,eye=0x483832
  for(const [b,w,d,h,c] of [[0,.762,.931,.113,shade],[.113,.688,.862,.089,body],
   [.202,.592,.773,.263,fur],[.465,.669,.845,.084,body],[.549,.736,.949,.079,high]])
   rectBlock(0,0,y+b,w,d,h,c)
  cap(0,.399,y+.239,.444,.048,.186,body)
  cap(0,.427,y+.263,.339,.036,.145,fur)
  for(const t of pair){
   B(t*.179,-.19,y+.622,.223,.432,.322,body)
   B(t*.202,-.154,y+.934,.188,.22,.156,high)
   B(t*.165,.212,y+.67,.135,.141,.398,high)
   B(t*.165,.269,y+.624,.204,.208,.122,body)
   for(let j=-1;j<=1;j++)B(t*.165+j*.063,.383,y+.626,.049,.078,.089,high)
  }
  B(0,-.03,y+.78,.382,.541,.424,body)
  B(0,.109,y+.967,.43,.4,.386,fur)
  for(let i=0;i<4;i++){
   B(.231*s,-.316+i*.066,y+.811+i*.111,.127,.196,.139,i%2?high:body)
   for(const t of pair)B(t*.218,.059+(i%2)*.057,y+1.004+.125*i,.157,.283,.131,i%2?body:fur)
  }
  B(0,.234,y+1.221,.496,.419,.398,body)
  B(0,.416,y+1.227,.349,.279,.22,high)
  B(0,.548,y+1.331,.241,.081,.083,fur)
  B(0,.561,y+1.256,.309,.031,.035,eye)
  for(const t of pair){
   B(t*.158,.451,y+1.456,.067,.046,.058,eye)
   B(t*.174,.421,y+1.514,.149,.078,.061,high)
   B(t*.235,.12,y+1.503,.117,.133,.17,body)
   B(t*.263,.084,y+1.663,.076,.099,.074,high)
  }
  for(let i=0;i<4;i++)B(0,.222-.062*i,y+1.604+.068*i,.139-.022*i,.137-.013*i,.103,high)
 }
 function lawRoof(){
  const trimZ=-53.606
  for(const s of pair){
   // A continuous trapezoidal light, cut to the curved wings. The caps
   // and the side walls follow the edge rather than ending in six steps.
   const left=11.425,right=29.171,rear=-60.856
   const pt=(t,k)=>{
    const u=left+(right-left)*t,v=rear+(6.008+6.361*t)*k
    return [s*u,v]
   }
   const pane=(t,k)=>{const [x,z]=dot(...pt(t,k));return [x,Y+13.707,z]}
   const curb=(a,b,d=.158)=>side(a,b,w=>B(0,0,13.219,w+.052,d,.516,lead))
   for(const t of [0,1]){
    curb(pt(t,0),pt(t,1))
    curb(pt(0,t),pt(1,t))
   }
   for(let i=0;i<6;i++){
    const u=i/6,v=(i+1)/6
    face([pane(u,0),pane(v,0),pane(v,1),pane(u,1)],[0,1,0],i%2?0x789dab:0x6e919e,45)
    cap(...pt(u,.5),13.704,.156,6.187+6.361*u,.157,flash)
   }
   cap(...pt(1,.5),13.704,.156,12.548,.157,flash)
   for(let j=0;j<=6;j++)side(pt(0,j/6),pt(1,j/6),w=>cap(0,0,13.719,w+.22,.088,.074,0xb7c8c7))
   for(let j=0;j<5;j++){
    const z=-56.619+1.961*j
    equipment(37.564*s,z,16.643,2)
    cap(37.564*s,z-.762,16.711,3.949,.142,.146,lead)
   }
   for(let j=-1;j<=1;j++)B((37.564+j*.25)*s,-43.67,17.143,.113,10.01,.129,flash)
   for(let j=0;j<4;j++)cap(37.564*s,-47.716+j*2.946,16.628,.774,.118,.518,lead)
   for(let j=0;j<6;j++)B(37.52*s,-61.14-j*2.312,16.649,11.37,.072,.054,0x74727b)
   for(let j=0;j<13;j++)orbit(s*(11.42+j*2.504),50.332,()=>{
    B(0,0,16.648,.066,6.65,.047,0x78757c)
   })
   rectBlock(s*8.676,trimZ,15.617,.763,21.764,4.65)
   cap(s*8.676,trimZ,19.651,.936,21.837,.185)
   cap(s*8.676,trimZ,20.258,1.229,21.949,.271)
   cap(s*8.676,trimZ,20.523,1.071,21.882,.174,faceStone)
   // Two weatherproof service rooms at the rear of the screened plant.
   const x=s*5.692,z=-60.875
   B(x,z,17.278,4.932,5.761,1.617,0xe1dfcf,tile)
   B(x,z,18.893,5.044,5.874,.116,0x434550,felt)
   for(let j=-2;j<=2;j++)cap(x+j*.895,z,19.009,.027,5.777,.021,0x727881)
   B(x+s*.951,z+2.907,17.29,.829,.11,1.416,metal)
   cap(x,z-.423,19.007,.48,.454,.127,flash)
   cap(x,z-.423,19.131,.271,.199,.054,metal)
  }
  rectBlock(0,-64.235,16.898,17.948,.617,3.367)
  cap(0,-64.209,19.651,18.124,.965,.185)
  cap(0,-64.209,20.258,18.759,1.063,.271)
  cap(0,-64.209,20.523,18.549,.953,.174,faceStone)
  B(0,trimZ,17.168,17.913,21.253,.126,0x555762,felt)
  // Three cooler banks between the transverse steel beams. Each bank
  // has its own supports, collector lines and twin rows of fan guards.
  for(let j=0;j<3;j++){
   const x=-3.733,z=-46.652-j*4.283,n=j===2?4:5
   cap(x,z,17.292,4.87,2.379,.333,metal)
   B(x,z,17.624,4.795,2.148,1.117,0xe3e0cd,19)
   for(const t of pair){
    cap(x,z+t*1.034,18.729,4.841,.092,.148,flash)
    repeat(n,4.491,u=>{
     const v=z+t*.452
     cap(x+u,v,18.735,.745,.746,.109,0x434854)
     cap(x+u,v,18.842,.876,.419,.03,lead)
     cap(x+u,v,18.872,.195,.199,.045,flash)
    })
   }
   cap(-.632,z-.447,18.04,1.708,.115,.167,flash)
   cap(-.632,z-.095,18.038,1.708,.115,.167,bronze)
  }
  for(const z of [-44.408,-48.759,-53.04,-57.434]){
   for(const x of [-7.822,-.612,3.253,7.811])cap(x,z,17.283,.211,.206,1.853,flash)
   cap(0,z,19.113,16.081,.214,.233,0xdcdace)
  }
  for(const x of [-7.822,-4.2,-.612,3.253,7.811])cap(x,-50.903,19.313,.187,13.435,.163,0xd2cfc3)
  for(let i=0;i<2;i++){
   const x=.988+i*3.829
   for(let j=0;j<3;j++){
    const u=x+j*.298,z=-57.564+j*.312,c=j===0?0xb06f51:0xd4d3c8
    for(const dx of [u,x+1.593-j*.298]){
     cap(dx,(z-44.352)*.5,18.031,.148,-44.352-z,.165,c)
     cap(dx,-44.352,17.289,.148,.168,.874,c)
    }
    cap((u+x+1.593-j*.298)*.5,z,18.031,1.74-j*.596,.148,.165,c)
   }
   for(let k=0;k<4;k++)cap(x+.775,-46.412-k*3.367,17.288,2.209,.175,.744,lead)
  }
 }
 function lawReturn(s){
  function bays(w,n,kind){
   repeat(n,w,(x,p,i)=>{
    if(kind==='court'){
     if(Math.abs(x)<3.38)return
     lawRecess(x,.093,3.751,1.818,6.596,i+4,3,7)
     for(const t of pair)cap(x+1.384*t,.036,3.532,.293,.324,6.875,ash)
     return
    }
    lawRecess(x,.212,.785,1.601,1.871,i+2,2,2)
    if(kind==='tall')lawRecess(x,.149,4.28,1.641,6.964,i+4,2,6)
    else for(const y of [4.37,8.638])lawRecess(x,.171,y,1.636,2.882,i,2,2)
    lawRecess(x,.162,13.09,1.567,2.116,i+1,2,2)
    if(i<n-1)rectBlock(x+p*.5,.154,3.423,.463,.378,8.77,ash)
   })
   const h=kind==='court'?[3.422,10.448,11.314,12.136]:[3.422,11.92,12.346]
   for(const y of h)line(0,.137,y,w+.048,.168,.461)
  }
  turn(s*44.759,-46.726,-90*s,()=>bays(22.508,7,'paired'))
  turn(s*43.572,-66.746,-90*s,()=>bays(16.538,5,'tall'))
  turn(s*31.364,-66.19,90*s,()=>bays(4.296,1,'paired'))
  turn(s*34.93,-74.84,0,()=>{
   for(let j=-2;j<=2;j++)turn(0,0,180+j*45,()=>{
    for(const t of pair){
     lawRecess(t*1.186,6.528,.872,1.432,1.953,j,2,2)
     for(const y of [4.338,8.894])lawRecess(t*1.186,6.471,y,1.512,2.937,j+1,2,3)
    }
    rectBlock(0,6.412,3.599,.388,.448,9.592,ash)
    for(const y of [3.54,12.442,13.324])line(0,6.41,y,5.45,.153,.577)
   })
  })
  turn(s*20.087,-64.087,180,()=>{
   // The smaller portal faces the garden on each side of the drum.
   // Leave the surveyed landings and the planted cheeks intact.
   bays(21.531,7,'court')
   const y=8.17,r=1.364
   for(const t of pair){
    rectBlock(t*2.998,.193,.113,.811,.628,10.291,ash)
    cap(t*2.998,.296,9.139,1.009,.739,.277,joint)
    cap(t*2.998,.246,9.404,.982,.753,.126)
    rectBlock(t*1.574,.323,3.532,.477,.738,4.668,ash)
    cap(t*1.578,.456,8.022,.634,.814,.216)
    cap(t*1.776,.691,3.547,.098,.117,4.494,joint)
   }
   glazed(0,.133,5.715,2.684,2.362,2,3,3,0x618090)
   lawFanlight(.251,y,r,0x618090,seedAt(2),9)
   lawArch(y,r,.247,.369,.715,0xcfb18e,12)
   lawArch(y,1.603,.217,.413,.783,ash,12)
   lawArch(y,1.811,.093,.497,.772,creamEdge,12)
   lawArch(y,.752,.042,.331,.069,metal,8)
   for(let i=1;i<4;i++){
    const a=PI*i/4
    overheadBar(.722*cos(a),.326,y+.722*sin(a),r*cos(a),.326,y+r*sin(a),.045,metal)
   }
   cap(0,.42,8.052,2.809,.53,.174,shade)
   cap(0,.462,7.998,2.915,.606,.112)
   cap(0,.692,9.507,.312,.414,.811,joint)
   for(const t of pair)overheadBar(.068*t,.788,9.618,.214*t,.788,10.31,.098,ash)
   rectBlock(0,.107,10.617,21.311,.36,.691,0xe1c6a1)
   roundel(0,.284,10.958,.213)
   for(let j=-3;j<=3;j++)if(j){
    cap(j*3.075,.319,10.739,.511,.128,.449,joint)
    cap(j*3.075,.388,10.823,.342,.058,.301,ash)
   }
   // Narrow stiles and centered glazed doors below the transom.
   B(0,.144,3.527,2.775,.404,2.425,deep)
   B(0,.378,3.562,2.668,.077,2.32,0x315064,15,.793)
   for(const t of pair){
    cap(1.316*t,.427,3.532,.089,.114,2.422,metal)
    cap(.853*t,.416,3.532,.072,.106,2.422,metal)
    cap(.116*t,.493,4.259,.042,.174,.835,bronze)
   }
   cap(0,.417,3.532,.076,.107,2.415,metal)
   for(const h of [3.603,5.722])cap(0,.423,h,2.719,.129,.093,metal)
   const high=flight(6.481,.331,1.167,21,.322,.148,.441,3,0xb89373)
   flight(13.519,high.foot,6.651,3,.654,.122,.075,0,0xc5a480)
   // Each flight steps down through three stone planting beds. Keep
   // the central stair clear all the way to the front of the landing.
   for(const t of pair){
    for(const [lo,hi,top,end,k] of [
     [.384,3.297,3.489,8.544,0],
     [3.297,5.909,2.663,8.456,1],
     [5.909,8.436,1.824,8.313,2]
    ]){
     const w=end-3.623,d=hi-lo,x=t*(3.623+w*.5),z=(lo+hi)/2
     rectBlock(x,z,.016,w,d,top-.016,0x855e50)
     cap(x,hi,top-.151,w+.055,.066,.061,0xab8167)
     cap(x,hi,top-.026,w+.143,.243,.133,0xc49e81)
     for(const j of pair)cap(x+j*(w*.5-.081),z,top-.021,.223,d,.143,0xb58f73)
     cap(x,z,top,w-.389,d-.29,.046,0x5b4a32)
     for(let j=0;j<6;j++){
      const u=x+(j-2.5)*(w-.467)/6
      const c=k===1?0x773c39:(j+k)%3?0x47703b:0x5f803d
      B(u,z,top+.029,.764,d-.544,.439,c,2)
      B(u+.081*t,z+.169,top+.425,.586,d-.973,.153+.133*seedAt(17*k+13*j),tint(c,1.17),2)
     }
    }
    planter(t*4.925,9.938,.441,2.513,1.938)
   }
   // Stone inlay from the rear walk continues across the three low steps.
   cap(0,high.foot+3.32,.441,.79,6.622,.006,0xc8baad)
   for(let j=0;j<3;j++)cap(0,high.foot+6.651+.654*(j+.5),.441-j*.122,.79,.653,.008,0xc8b9a5)
  })
 }
 // Radial joints on the half-round window surrounds. A dark, continuous
 // inner bed supports each stone; the light lip stands proud of the face.
 function teachingArch(z,base,r,w,d,n){
  const da=PI/n
  for(let j=0;j<n;j++){
   const a=(j+.5)*da,x=cos(a),y=sin(a)
   function archStone(q,h,len,t,v,c){
    B(x*q,z+v,base+y*q-h*.5,len,t,h,c,overheadSteel,a-H)
   }
   const t=Math.tan(da*.5)
   archStone(r+w*.5,w,2*(r+w)*t,d-.077,-.039,0xaa9079)
   archStone(r+w*.5,w,2*r*t-.013,.119,d*.5-.056,tint(ash,1+.038*sin(j*11.91)))
   archStone(r+w-.026,.116,2*(r+w)*t+.008,.12,d*.5+.037,creamEdge)
  }
 }
 function teachingWall(w,h,n,type,omit=()=>false){
  const inner=type==='inner',north=type==='north',terrace=type==='terrace'
  repeat(n,w,(u,p,i)=>{
   if(omit(u)||north&&Math.abs(u)<3.21)return
   const width=Math.min(1.896,p*.578)
   if(inner){
    for(let j=0;j<3;j++)glazed(u,.106,2.121+j*4.405,width,2.754,i+j,2,2)
   }else{
    glazed(u,.153,2.146,width,8.946,1+i,2,7)
    line(u,.352,6.112,width+.06,.253,.129,metal)
    if(!terrace)glazed(u,.163,12.346,width,2.415,i+4,2,2)
    sill(u,.157,12.326,width)
    line(u,.203,2.018,width+.251,.127,.547,joint)
    cap(u,.33,10.964,width+.117,.177,.158,shade)
    const x=u-p*.468
    cap(x,.371,1.584,.603,.126,.282,joint)
    cap(x,.37,1.866,.559,.149,.085,ash)
    cap(x,.387,1.951,.258,.096,9.137,0xe3c9a4)
    cap(x,.381,10.784,.56,.182,.255,ash)
    cap(x,.391,11.038,.649,.224,.115,creamEdge)
    cap(x,.212,.292,.034,.177,1.134,0x573d37)
   }
   rectBlock(u-p*.468,.136,1.558,.439,.482,h-2.421,ash)
   if(!inner)cap(u,.196,15.114,width+.163,.226,.365,0xc5aa89)
  })
  for(const y of [1.443,h-5.151,h-4.876,h-.858,h-.462,h-.182]){
   const c=y<2?rose:y>h-.6?creamEdge:joint
   if(north&&y>10&&y<12)for(const s of pair)line(s*(w/4+1.42),.163,y,w/2-2.732,.163,.564,c)
   else line(0,.163,y,w+.162,.163,.564,c)
  }
  if(inner)return
  cap(0,.143,.032,w+.127,.268,.243,toe)
  cap(0,.192,.275,w+.132,.208,.079,0x876355)
  cap(0,.235,1.361,w+.144,.309,.086,0x593c35)
  cap(0,.257,1.586,w+.165,.483,.101,0xc6a587)
  cap(0,.235,h-.65,w+.15,.401,.125,0xb39980)
  if(!north)return
  // The long wall facing the northern lawn is split by a tall recessed
  // arched bay (aerial sequence 00:24-00:28), not two more straight bays.
  const r=2.398,y=11.258
  glazed(0,.081,2.057,4.861,y-2.057,2,4,7,0x314d60)
  fanlight(0,.107,y,r,0x3e5f70,3,9)
  cap(0,.283,6.123,4.831,.185,.253,metal)
  cap(0,.323,10.976,4.842,.139,.166,metal)
  sill(0,.201,2.061,4.99)
  for(const s of pair){
   rectBlock(s*(r+.221),.388,1.583,.442,.829,y-1.583,ash)
   rectBlock(s*3.009,.254,1.583,.534,.594,13.523)
   cap(s*(r+.401),.825,1.687,.112,.128,y-1.687)
   for(const [v,w] of [[1.697,.606],[2.013,.494],[10.945,.67],[11.068,.758]])
    cap(s*(r+.214),.479,v,w,.926,.124,v===10.945?joint:creamEdge)
  }
  teachingArch(.406,y,r,.437,.83,15)
 }
 function stairDrum(r,h,n=14){
  hall(sector(180/n,360-180/n,r,n-1),h,1.503)
  for(let i=-Math.floor(n*.344);i<=Math.floor(n*.344);i++)turn(0,0,i*360/n,()=>{
   const w=2*r*Math.sin(Math.PI/n),v=r*Math.cos(Math.PI/n)+.078
   glazed(0,v+.061,2.443,w*.482,3.414,i,1,3)
   glazed(0,v+.096,8.416+(i%3)*.197,w*.506,3.749,i+1,1,3)
   for(const y of [1.497,7.183,h-3.24])line(0,v+.104,y,w+.156,.179,.389)
   rectBlock(0,v+.036,h-2.032,w*.588,.214,.652,shade)
   for(const s of pair)cap(w*.336*s,v+.101,h-2.244,.296,.37,1.404)
  })
 }
 function teachingEastDoor(){
  const cz=17.865,r=7.43,front=cz+r
  for(const s of pair){
   for(let i=0;i<6;i++){
    const a=s*(6.512+13.045*i)
    turn(0,cz,-a,()=>{
     if(i>1){
      rectBlock(0,r-.352,0,1.805,.948,5.34,umber)
      cover(0,r-.352,1.805,.948)
      cap(0,r+.111,.088,1.812,.11,.257,toe)
      cap(0,r+.105,1.39,1.817,.093,.147,rose)
     }
     rectBlock(0,r-.262,5.322,1.796,.788,4.987)
     if(i<2){
      glazed(0,r+.17,6.524,.786,2.826,i?6:3,1,2,col(i+3))
      for(let d of pair){
       rectBlock(.492*d,r+.249,6.467,.145,.405,3.093,0xdcc19b)
       cap(.592*d,r+.41,6.459,.058,.11,3.136,ash)
      }
      cap(0,r+.267,9.36,1.067,.349,.209,joint)
      cap(0,r+.33,9.517,1.154,.28,.112,ash)
      cap(.814*s,r+.242,6.399,.214,.428,3.389,ash)
     }else if(i===3){
      rectBlock(0,r+.169,7.344,1.553,.131,1.662,joint)
      roundel(0,r+.238,8.151,.617)
      cap(0,r+.304,8.998,1.685,.338,.136)
     }else if(i===5){
      glazed(0,r+.16,6.593,.822,2.754,4,1,2)
      sill(0,r+.121,6.584,.88)
     }
     if(i===2)cap(-s*.823,r+.274,5.371,.189,.279,4.354,ash)
     for(const [y,h,d,c] of [[5.294,.151,.397,shade],[6.13,.079,.409,joint],
          [6.209,.106,.542,ash],[6.319,.156,.737,creamEdge],[9.688,.137,.47,joint],
          [9.825,.378,.694,ash],[10.2,.134,.881,creamEdge]])
      line(0,r+.109,y,1.829,h,d,c)
    })
   }
   rectBlock(3.57*s,front+.112,0,.931,2.087,5.309,umber)
   rectBlock(3.63*s,front-.508,.023,1.084,2.643,5.163,umber)
   rectBlock(6.643*s,21.421,0,2.59,4.181,5.879)
   cap(6.643*s,21.421,5.867,2.841,4.442,.184)
   archWindow(6.632*s,23.572,1.134,.993,3.597,1,true)
   rectBlock(4.775*s,21.465,10.263,.794,.734,6.54,ash)
  }
  const fy=16.627
  for(let j=0;j<9;j++){
   const u=(j+.5)*r/9,w=2*Math.sqrt(r*r-u*u)
   B(0,cz+u,5.335,w-.206,r/9,4.736,faceStone,tile)
   cap(0,cz+u,10.033,w+.165,r/9,.354)
   B(0,cz+u,10.387,w+.044,r/9,.158,lead,felt)
  }
  // One continuous cap above the stepped drum. The visible lip and
  // the outer fronts of the stone courses meet at the same radius.
  {
   const pt=(x,z)=>{const [u,v]=dot(x,z);return [u,Y+10.556,v]}
   const edge=a=>pt(7.43*sin(a*R),cz+7.43*cos(a*R))
   const pts=[pt(-5.47,20.39),pt(5.47,20.39)]
   for(let j=5;j>=-5;j--)pts.push(edge(14.1*j))
   face(pts,[0,1,0],0x6b7272,felt)
  }
  // Open gallery. Each pier straddles a joint in the curved coping.
  const a=16.2,w=2*7.051*Math.tan(a*.5*R)
  for(let i=-5;i<=5;i++)if(i)turn(0,cz,-a*i,()=>{
   rectBlock(0,7.051,10.486,.556,.721,3.371,ash)
   cap(0,7.051,10.465,.655,.814,.186)
   cap(0,7.051,13.632,.641,.797,.176)
  })
  for(let i=-5;i<5;i++)turn(0,cz,-a*(i+.5),()=>{
   cap(0,6.985,10.523,w+.154,.908,.107,ash)
   if(i===-1||i===0)return
   cap(0,7.006,13.779,w+.057,.875,.465,ash)
   cap(0,7.05,14.241,w+.134,.951,.166)
   cap(0,7.05,14.408,w+.144,1.002,.077,lead)
  })
  glazed(0,21.177,10.553,8.126,6.073,4,6,3,col(3))
  rectBlock(0,20.466,10.37,9.329,1.307,6.261,ash)
  // Shallow reflected light high up, brighter clerestory over the door.
  for(let i=0;i<15;i++){
   const w=8.962*sqrt(1-((i+.436)/15)**2)
   B(0,21.304,fy+i*4.481/15,w,.16,4.481/15,0x719cb7,76,.173)
  }
  teachingArch(21.388,fy,4.394,.474,.751,21)
  // The December east-gate photograph shows a smaller arch and a
  // central medallion, with the openings to either side left clear.
  teachingArch(24.898,13.942,1.648,.305,.687,11)
  for(let s of pair)cap(s*1.783,24.879,13.591,.287,.687,.368,ash)
  cap(0,24.773,10.551,.091,.085,5.079,metal)
  for(let y of [11.184,13.935])cap(0,24.784,y,3.429,.094,.09,metal)
  for(let i=-3;i<=3;i++){
   const w=.801*sqrt(1-(i/3.52)**2)
   cap(0,24.86,13.541+.114*(i+3),w+.152,.151,.116,0x63543d)
   cap(0,24.962,13.541+.114*(i+3),w,.112,.116,0xb9a17b)
  }
  cap(0,25.029,13.756,.208,.051,.369,0x9c825d)
  for(let j=0;j<=12;j++){
   const a=j*PI/12
   overheadBar(cos(a)*.083,21.452,fy+.083*sin(a),cos(a)*4.415,21.452,fy+4.415*sin(a),.061,metal)
   if(j===12)break
   const b=a+PI/12
   for(let q of [2.625,3.627])
    overheadBar(cos(a)*q,21.463,fy+q*sin(a),cos(b)*q,21.463,fy+q*sin(b),.052,metal)
  }
  turn(0,front,0,()=>{
   B(0,-2.641,0,6.759,7.39,1.628,ash,tile,-1.218)
   const stairs=flight(7.438,.967,1.713,10,.331,.156,.067,1,0x928984)
   jwLectureGlass(stairs.h,stairs.top,stairs.foot)
  })
 }
 function openDoor(x,z,y,w,h,opening=2.39){
  jwPairOfDoors(x,z+.277,y,opening,h-.665)
  const pane=(w-opening)/2
  for(const s of pair){
   const u=x+(opening+pane)*s/2
   B(u,z,y,pane,.131,h,0x49718a,15,.557)
   for(const t of pair)B(u+(pane-.083)*t/2,z+.035,y,.096,.173,h,metal)
   B(u,z+.035,y+1.14,pane,.178,.089,0xcbb794)
   B(u-s*pane*.311,z+.136,y+.807,.073,.081,.92,goldLight)
  }
  B(x,z,y+h-.607,w,.18,.607,0x5a8395,15,.678)
  for(const a of [h-.657,h-.057])B(x,z+.013,y+a,w+.132,.219,.105,metal)
 }
 function railing(p,q,y,style='iron'){
  side(p,q,len=>{
   if(style==='A'||style==='B'){
    const a=style==='A',paint=0x3a312c,n=Math.max(1,Math.round(len/(a?1.213:1.358)))
    for(const b of [a?.099:.108,.959,1.048])
     B(0,0,y+b,len+.059,b>1?.109:.051,b>1?.069:.047,b>1?0x503527:paint)
    repeat(n,len,(x,w,i)=>{
     B(x-w/2,0,y,.052,.053,1.058,paint)
     if(a&&(i+Math.floor(n/2))%3!==0){
      for(const h of [.286,.504,.715])B(x,0,y+h,w,.042,.036,paint)
      return
     }
     const edge=Math.min(w*.425,.486)
     for(const s of pair){
      B(x+s*edge,.002,y+.092,.044,.048,.891,paint)
      overheadBar(x+s*edge,.008,y+.114,x-s*edge,.008,y+.941,.039,paint)
      if(a){
       B(x+s*(edge+.06),.007,y+.048,.034,.039,.901,paint)
       for(let j=0;j<5;j++)B(x+s*(edge+.026),.013,y+.163+.147*j,.098,.044,.028,paint)
      }
     }
     if(a){
      const r=Math.min(w*.25,.279)
      for(let j=0;j<10;j++){
       const alpha=j*Math.PI/5,beta=alpha+Math.PI/5
       overheadBar(x+r*Math.cos(alpha),-.029,y+.527+r*Math.sin(alpha),
         x+r*Math.cos(beta),-.029,y+.527+r*Math.sin(beta),.041,paint)
      }
     }else for(const h of [.373,.629])B(x,0,y+h,w,.039,.035,paint)
    })
    B(len/2,0,y,.052,.061,1.058,paint)
    return
   }
   for(const dy of [.105,.729,1.014])B(0,0,y+dy,len+.063,dy>1?.112:.063,dy>1?.086:.052,dy>1?0x6e432c:metal)
   const n=Math.ceil(len/1.084)
   repeat(n,len,(x,w)=>{
    B(x-w/2,0,y,.084,.091,1.047,metal)
    B(x,0,y+.101,.041,.062,.947,bronze)
    for(const s of pair)overheadBar(x,0,y+.697,x+w*s*.422,0,y+.181,.044,bronze)
   })
   B(len/2,0,y,.084,.092,1.059,metal)
  })
 }
 function galleryCrossing(a,b,h,which,style='A'){
  const x=(a+b)/2,w=b-a
  B(x,0,h-.301,w,9.37,.301,0xefe1c7,tile,-1.127)
  // A shallow stepped arch under each bridge spans the full atrium.
  for(let j=0;j<9;j++){
   const t=(j-4)/4,k=.142+t*t*.773
   rectBlock(x,(j-4)*1.039,h-.301-k,w,1.041,k,ash)
   for(const s of which)cap(x+s*w/2,(j-4)*1.039,h-.351-k,.17,1.041,.15,joint)
  }
  for(const s of which){
   const end=x+s*(w/2-.029)
   railing([end,-4.649],[end,4.649],h,style)
   cap(end,0,h-.329,.222,9.328,.173)
  }
  for(const z of [-3.111,-1.576,0,1.576,3.111]){
   const base=h-.532-(z/4.2)**2*.753
   B(x,z,base-.066,.199,.193,.184,0xb49f81)
   B(x,z,base-.081,.169,.155,.077,0xfff1ce,4)
  }
 }
 function galleryPier(x,z,tall){
  const s=Math.sign(z)
  for(const h of [6.246,10.75,16.004]){
   for(const [dh,w,height,c] of [[-.492,.623,.092,0xb89f78],[-.407,.662,.112,creamEdge],
    [-.295,.691,.081,joint],[-.218,.743,.142,ash],[-.076,.793,.092,creamEdge]])
    cap(x,z,h+dh,w,w,height,c)
   if(h>11)continue
   B(x,z-s*.291,h-1.767,.263,.144,1.703,0xeadbc2,tile)
   B(x,z-s*.351,h-1.428,.119,.098,1.529,0xf3e6cc)
   const base=h-2.622
   B(x,z-s*.354,base-.093,.184,.089,1.553,metal)
   for(let j=0;j<9;j++){
    const r=.161+j*.017
    B(x,z-s*.458,base+.151*j,r,r,.154,j%2?0x453933:0xffe7ac,j%2?0:4)
   }
   if(tall)cap(x,z-s*.393,base+1.376,.382,.359,.073,bronze)
  }
 }
 function sideCeiling(a,b,s,h,wing,limit=7.898){
  const y=h===10.75?(wing==='A'?16.067:15.777):h+4.136
  const w=b-a,d=limit-4.706
  B((a+b)/2,(4.706+limit)*.5*s,y-.147,w,d,.184,0xf7ecdf)
  const count=Math.max(1,Math.round(w/1.867))
  repeat(count,w,(offset,p,j)=>{
   const x=(a+b)/2+offset
   B(x,s*5.635,y-.203,.184,.183,.061,0x8e7a67)
   B(x,s*5.635,y-.225,.128,.129,.05,0xfff2cc,4)
   B(x-.5*p,s*(4.706+limit)*.5,y-.181,.053,d,.061,0xe2d8c4)
   if(limit<7.484)return
   if(j%3===1){
    B(x,s*6.598,y-.205,.816,.797,.107,0xb5aa95)
    B(x,s*6.598,y-.24,.704,.665,.067,0x706857)
    for(let t=-2;t<=2;t++)B(x,s*6.598+.115*t,y-.263,.554,.068,.044,0xc7bda9)
   }else if(wing==='A'){
    B(x,s*6.578,y-.207,.291,1.594,.091,0xc8beb1)
    B(x,s*6.578,y-.253,.214,1.507,.066,0xfff3da,4)
   }
  })
 }
 function vaultHead(start,end,south){
  const r=south?4.216:4.451,y=south?16.492:16.852,z=south?.142:.049
  turn(6.735,z,-90,()=>{
   fanlight(0,0,y,r,0x84b3cb,3,11)
   moulding(0,.146,y,r,.304,.341,creamEdge,11)
   moulding(0,.166,y,r*.483,.242,.467,ash,6)
   repeat(7,r*1.743,(x,w,i)=>{
    const h=Math.sqrt(Math.max(.1,r*r-x*x))-.126
    B(x,.178,y,.085,.084,h,0x425564)
   })
   B(0,0,y-.64,2*r+.203,.613,.714,ash,tile)
   cap(0,.191,y-.204,2*r+.372,.612,.19)
  })
  for(const x of [start,end]){
   B(x,z,15.538,2.298,r*2+.419,.862,0xf6e9d5)
   repeat(7,2*r,u=>{
    B(x,z+u,15.439,1.298,.291,.102,0xf9f0dd,4)
    B(x,z+u-.419,15.431,.116,.123,.12,0xfff7e8,4)
   })
  }
  for(const s of pair){
   B((start+end)/2,z+s*(r+.123),16.261,end-start+3.118,.622,.199,0xcab9a8)
   B((start+end)/2,z+s*(r+.105),16.448,end-start+3.118,.583,.195,0xf5ede2)
  }
 }
 function teachingCourt(){
  const west=13.308,east=34.204,pitch=(east-west)/7,F=1.742,first=10.806,last=36.456
  for(const s of pair){
   const z=4.659*s
   B(23.604,s*4.089,F,25.651,.072,.014,toe)
   B(23.604,s*6.971,F,25.651,.072,.014,toe)
   B(21.949,s*3.707,F,17.967,.214,.012,0xc3ad89)
   for(let j=0;j<=7;j++){
    const u=west+j*pitch
    rectBlock(u,z,F,.536,.562,14.653,0xf1debf)
    rectBlock(u,z,F,.635,.681,.913,0x4b3733)
    galleryPier(u,z,true)
   }
   for(const h of [6.246,10.75]){
    const out=s>0?7.887:7.304
    B((first+last)/2,(out+4.631)*.5*s,h-.295,last-first,out-4.631,.295,0xf2e7d6,tile,-1.127)
    if(s<0)for(const [a,b] of [[first,11.537],[14.937,last]])
     B((a+b)/2,-7.579,h-.295,b-a,.551,.295,ash,tile,-1.127)
    for(const [a,b] of [[west,19.611],[21.931,east]]){
     railing([a,z],[b,z],h,'A')
     rectBlock((a+b)/2,z,h-.654,b-a,.355,.655,ash)
     cap((a+b)/2,z,h-.731,b-a,.424,.154,joint)
     cap((a+b)/2,z,h-.913,b-a,.538,.188,creamEdge)
    }
   }
   for(const h of [F,6.246,10.75]){
    turn(23.528,s*7.828,s<0?0:180,()=>{
     for(let i=0;i<5;i++){
      const x=(i-2)*4.847
      if(s<0&&i===0)continue
      studyDoor(x,0,h,i+(s>0?3:0))
     }
     for(const [a,b] of (s>0?[[-12.75,12.73]]:[[-8.537,12.73]]))
      cap((a+b)/2,.044,h,b-a,.139,.212,bronze)
    })
    if(s<0){
     sideCeiling(first,15.082,s,h,'A',7.302)
     sideCeiling(15.082,last,s,h,'A')
    }else sideCeiling(first,last,s,h,'A')
   }
   rectBlock(10.935,s*5.976,1.742,.368,3.817,14.651,ash)
   rectBlock(10.946,s*3.466,1.742,.422,2.442,4.272,ash)
   rectBlock(10.946,s*3.488,10.75,.422,2.427,5.42,ash)
   cap(23.986,z,15.872,26.637,.542,.268)
   cap(23.986,z,16.121,26.637,.453,.249,joint)
   for(const x of [17.248,23.158,27.419])courtSeat(x,s*2.804)
  }
  for(const x of [12.973,20.432,21.666,29.945,34.418])B(x,0,F,.076,15.339,.012,toe)
  for(const x of [13.373,19.951,22.101,29.568])B(x,0,F,.224,7.363,.015,0xd4bea2)
  for(const h of [6.246,10.75]){
   galleryCrossing(10.752,west,h,[1])
   galleryCrossing(19.611,21.931,h,[-1,1])
   galleryCrossing(east,36.457,h,[-1])
  }
  rectBlock(10.936,0,6.246,.356,9.348,4.145,ash)
  rectBlock(6.979,0,6.246,.146,9.376,4.111,faceStone)
  rectBlock(10.941,0,14.891,.578,9.498,.664,0xf1e6ce)
  for(const h of [1.742,10.75]){
   cap(10.934,0,h+3.79,.563,9.311,.356)
   turn(10.949,0,-90,()=>{
    rectBlock(0,.26,h+3.079,3.068,.093,.469,bronze)
    lettering(0,.34,h+3.319,h>3?'连廊  智华楼':'经六路',2.211,.334,0xffedc1)
   })
   turn(11.115,0,90,()=>{
    lettering(0,.037,h+3.318,'A 教学楼',2.119,.351,0xffebbb)
   })
  }
  atriumStairs()
  vaultHead(12.116,35.389,false)
  birdScreen()
  vestibule()
 }
 // JA105 has a red presentation slide and a pull-down screen between the
 // boards. B103 has a side entrance, an offset projector and bench desks.
 function classroom(w,d,a){
  const f=1.753,W=w/2,D=d/2,ceiling=5.467,plaster=0xfff5e3
  const name=a?'JA105':'B103',bay=a?1.878:D-1.334
  B(0,0,0,w+.184,d+.177,f,0xd7d8d5,tile,-.913)
  rectBlock(0,-D,f,w+.145,.242,4.128,plaster)
  rectBlock(-W,0,f,.228,d+.139,4.132,plaster)
  if(a)rectBlock(W,0,f,.227,d+.14,4.144,plaster)
  else rectBlock(0,D,f,w+.144,.226,4.14,plaster)
  // Face the door surround and nameplate toward the circulation gallery.
  turn(a?0:W,a?D:0,a?0:-90,()=>{
   const r=a?W:D,clear=.782
   for(const [lo,hi] of [[-r,bay-clear],[bay+clear,r]]){
    rectBlock((lo+hi)/2,0,f,hi-lo+.032,.311,4.137,plaster)
    for(const s of pair)B((lo+hi)/2,s*.179,f,hi-lo,.086,.169,0x705649)
   }
   rectBlock(bay,0,f+2.876,1.603,.328,1.279,plaster)
   for(const s of pair){
    B(bay+s*.784,0,f,.127,.472,2.926,0x5b392a)
    B(bay,.01,f+2.213+(s>0?.624:0),1.627,.434,.091,0x613d29)
   }
   B(bay,0,f+2.271,1.449,.196,.567,0x9bafa9,3,.632)
   for(let k=-1;k<=1;k++)B(bay+k*.401,0,f+2.258,.054,.277,.583,0x5b392a)
   B(bay+.63,-.533,f,.089,1.178,2.243,0x7d5339)
   B(bay+.582,-.533,f+1.043,.04,.812,.942,0x86a29d,3,.617)
   B(bay+.521,-.942,f+.847,.139,.061,.157,goldLight)
   B(bay,.217,f+3.083,1.563,.198,.488,0x375769)
   lettering(bay,.349,f+3.334,name,1.29,.423,0xfff8e3)
   turn(bay,-.257,180,()=>{
    B(0,0,f+2.838,.722,.087,.264,0x325843)
    lettering(0,.069,f+2.975,'出口',.412,.199,0xc9f19e,false,true)
   })
   for(const x of a?[-2.691,-1.367,-.042]:[-2.065,-.824,.391]){
    for(const s of pair)turn(x,s*.16,s>0?0:180,()=>{
     B(0,.043,f+.944,.966,.128,1.966,0x714b34)
     glazed(0,.121,f+1.046,.784,1.776,2,2,4,0x96b2b9)
     line(0,.215,f+.911,1.047,.074,.268,bronze)
    })
   }
  })
  for(const s of pair){
   if(s>0&&!a)continue
   turn(W*s,0,s*90,()=>{
    repeat(3,d-.533,(x,p,i)=>{
     glazed(x,.119,f+.938,p*.757,1.927,i+4,2,3,s<0?0xa7c6ca:0x82999d)
     for(const t of pair)B(x+t*p*.401,.271,f+.854,.093,.137,2.097,0x6a4732)
     line(x,.195,f+.846,p*.865,.111,.365,0xb68f6a)
     B(x,.312,f+2.782,p*.854,.105,.266,0xe9d8bc)
     B(x,.364,f+2.767,p*.857,.068,.046,0xb2946d)
    })
   })
  }
  // Suspended acoustic ceiling with square lamps, air returns, a hanging
  // microphone and a projector with a distinct lens, grille and bracket.
  B(0,0,ceiling,w,d,.434,0xfcf5e8)
  for(const b of [0,90])turn(0,0,b,()=>{
   const span=b?d:w,n=Math.round(span/.599)
   for(let i=1;i<n;i++)B(span*(i/n-.5),0,ceiling-.023,.029,b?w:d,.026,0xb7b0a8)
  })
  for(const s of pair){
   for(let i=-2;i<=2;i++){
    const x=s*(a?2.059:1.646),z=i*(a?1.278:1.179)
    B(x,z,ceiling-.058,.634,.626,.052,0xa9a39c)
    B(x,z,ceiling-.091,.552,.553,.047,0xfffcf5,4,.771)
    for(const t of [-1,0,1])B(x+.148*t,z,ceiling-.097,.018,.524,.014,0xd4cfc9)
   }
   B(s*.676,1.424,ceiling-.077,.612,.699,.069,0xc6bdb1)
   for(let i=-2;i<=2;i++)B(s*.676,1.424+i*.114,ceiling-.103,.518,.059,.037,0x7d7261)
   B(s*.628,-D+.621,ceiling-.375,.027,.028,.349,0x776c63)
   B(s*1.133,-D+.621,ceiling-.423,2.196,.229,.105,0xb9b4a6)
   B(s*1.133,-D+.621,ceiling-.497,2.116,.167,.079,0xfff5d4,4)
  }
  B(0,1.041,ceiling-.452,.083,.094,.455,lead)
  B(0,1.041,ceiling-.552,.532,.417,.147,0xddded4)
  B(-.121,.816,ceiling-.529,.094,.077,.083,deep)
  B(-.121,.762,ceiling-.507,.057,.054,.044,0xc9f8fc,4)
  for(let i=0;i<6;i++)B(.022+.039*i,.835,ceiling-.511,.019,.047,.069,lead)
  B(-1.022,-D+1.676,ceiling-.624,.025,.027,.627,metal)
  B(-1.022,-D+1.674,ceiling-.784,.084,.074,.213,0x252528)
  const board=.836*w
  B(0,-D+.193,f+.829,board+.177,.153,2.478,0x746f64)
  B(0,-D+.267,f+.891,board,.089,2.344,0x263e35)
  for(const y of [.844,2.031,3.216])B(0,-D+.343,f+y,board+.116,.128,.072,0xc6c4b5)
  for(const k of [-.5,-.188,.188,.5])B(board*k,-D+.352,f+.843,.073,.109,2.441,0xe2ded1)
  B(0,-D+.421,f+.795,board+.226,.208,.063,0xb5b09e)
  const sx=a?.629:.819,pw=a?3.511:2.074
  B(sx,-D+.374,f+3.389,pw+.289,.207,.127,0xd4d5c9)
  B(sx,-D+.512,f+.901,pw+.126,.137,2.447,0x33322f)
  B(sx,-D+.599,f+.963,pw,.063,2.331,a?0xece1c8:0xe5ebeb)
  if(a){
   // The front projection and flag echo the campus photograph.
   B(sx,-D+.631,f+1.181,pw,.04,1.772,0xfff4d2,4,.113)
   for(let i=0;i<14;i++){
    const wt=.359+.103*i,ht=.164+.098*i
    B(sx-pw/2+.083+i*.123,-D+.663,f+1.181,.131,.039,wt*.171,0xd85b40)
    B(sx+pw/2-.083-i*.123,-D+.661,f+2.954-ht*.285,.131,.041,ht*.285,0xbc4439)
   }
   lettering(sx-.051,-D+.709,f+2.212,'铭记历史 青春扬帆',2.816,.314,0x9d3728)
   lettering(sx,-D+.706,f+1.719,'复旦大学',1.134,.241,0x7c3a2c)
   const u=-2.301
   B(u,-D+.404,f+1.492,1.403,.064,.951,0xcd382a)
   B(u-.719,-D+.416,f+1.331,.045,.065,1.119,0xe5d6be)
   for(let i=0;i<5;i++){
    const p=i*72*R,q=(i+2)*72*R
    overheadBar(u-.394+.152*Math.sin(p),-D+.451,f+2.174+.152*Math.cos(p),
        u-.394+.152*Math.sin(q),-D+.451,f+2.174+.152*Math.cos(q),.041,0xf3bd3d)
    for(let j=0;j<2;j++){
     const v=p+j*Math.PI/5,t=v+Math.PI/5
     overheadBar(u-.394+.192*Math.sin(v),-D+.451,f+2.174+.192*Math.cos(v),
      u-.394+.192*Math.sin(t),-D+.451,f+2.174+.192*Math.cos(t),.027,0xffd055)
    }
   }
  }else{
   B(sx,-D+.641,f+1.262,pw-.133,.036,1.601,0xd3dfde,4,.088)
   lettering(sx,-D+.69,f+2.211,'复旦大学',1.497,.361,0x28445b,false,false,true)
   lettering(sx,-D+.691,f+1.816,'FUDAN UNIVERSITY',1.403,.125,0x3d5969)
   for(const [i,str] of ['f(x) = x + 1','f(2) = 3'].entries())
    lettering(-1.897,-D+.464,f+2.841-i*.367,str,1.331,.205,0xd9e3cf)
  }
  const sy=f+.167,x=a?-1.514:-1.298,z=-D+1.191
  B(-.162,-D+1.022,f,w-1.351,1.842,.167,0xb3b2b2,tile,-.941)
  B(-.162,-D+1.939,sy-.104,w-1.324,.036,.084,0x8d8984)
  B(x,z,sy,1.968,.797,.943,0xd5d1bf)
  B(x,z,sy+.934,2.133,.937,.084,0xf9edd3)
  for(let i=-1;i<=1;i++){
   const u=x+i*.61
   B(u,z+.409,sy+.123,.564,.064,.744,0xe0dbc8)
   for(let j=0;j<5;j++)B(u,z+.449,sy+.218+j*.062,.326,.042,.031,0x9c9a8d)
   B(u-.177,z+.469,sy+.659,.05,.047,.146,lead)
  }
  B(x+.287,z+.017,sy+1.012,.533,.411,.036,metal)
  B(x+.287,z+.187,sy+1.032,.516,.038,.354,deep)
  B(x+.256,z+.212,sy+1.132,.076,.051,.089,flash)
  bookStack(x-.617,z+.079,sy+1.017,2)
  B(x-.379,z-.07,sy+1.016,.102,.106,.243,0xb5d6e3,3,.092)
  B(x-.379,z-.07,sy+1.26,.076,.077,.059,0x3067a9)
  const len=W-1.361,start=a?-1.29:-1.067,pitch=a?.923:.832
  for(let i=0;i<4;i++)for(const s of pair){
   const x=(.497+len/2)*s,z=start+i*pitch
   B(x,z,f+.741,len,.396,.058,0xefd3a3)
   B(x,z-.187,f+.789,len,.043,.042,0xd5ae78)
   B(x,z,f+.536,len,.357,.041,0xd6ae75)
   for(const t of [-1,0,1]){
    const u=x+t*(len/2-.174)
    B(u,z,f,.059,.062,.743,metal)
    B(u,z+.174,f,.137,.611,.049,metal)
    B(u,z+.421,f,.068,.067,.467,metal)
   }
   repeat(a?4:3,len,(dx,width,k)=>{
    const u=x+dx
    B(u,z+.413,f+.457,width-.064,.351,.062,0xc9a272)
    B(u,z+.563,f+.617,width-.072,.068,.273,0xe4bf83)
    for(const t of pair)B(u+t*(width*.36),z+.545,f+.449,.041,.063,.338,metal)
    if((k+3*i+(s>0?1:5))%7===0)bookStack(u,z,f+.799,1)
   })
  }
 }
 function studyDoor(x,z,y,i){
  B(x,z+.046,y,1.947,.138,3.129,0x54372b)
  B(x+.329,z+.149,y+.044,1.054,.105,2.292,0x854e33)
  B(x+.327,z+.228,y+.277,.75,.079,1.737,0x78442a)
  B(x-.132,z+.264,y+.957,.078,.094,.222,goldLight)
  B(x-.135,z+.321,y+1.002,.046,.067,.163,0xefbe79)
  B(x-.596,z+.171,y+.543,.515,.069,2.446,0xb8c5bd,3,.617)
  B(x+.315,z+.16,y+2.471,1.045,.071,.524,0xacc8c3,3,.751)
  for(let j=1;j<3;j++)B(x-.596,z+.239,y+.533+.82*j,.516,.072,.064,toe)
  B(x-.596,z+.233,y+.517,.046,.081,2.511,toe)
  B(x+.314,z+.212,y+2.432,.047,.066,.596,toe)
  B(x-.596,z+.208,y+.013,.555,.151,.578,0x6d4634)
  B(x+.319,z+.208,y+2.361,1.139,.121,.078,0x4f392e)
  B(x+1.324,z+.127,y+1.541,.487,.115,.207,bronze)
  B(x+1.324,z+.197,y+1.607,.268,.038,.065,0xffdf9b)
  if(i===2||i===4){
   B(x-1.798,z+.13,y+1.275,.891,.15,1.377,0x6c4231)
   B(x-1.798,z+.229,y+1.344,.775,.076,1.235,0xebe0c4)
   B(x-1.798,z+.276,y+2.279,.711,.046,.238,0xa8402d)
   for(let j=0;j<6;j++)B(x-1.816,z+.282,y+1.479+j*.127,.387+(j%3)*.115,.027,.043,0x776157)
  }
 }
 function hallDoor(x,z,h,notice){
  if(notice){
   B(x,z+.072,h+1.014,1.385,.144,1.625,0x685745)
   B(x,z+.172,h+1.073,1.261,.122,1.523,0xf9edcf)
   if(notice===1){
    B(x,z+.249,h+2.184,1.184,.043,.336,0x566c7c)
    for(let i=0;i<5;i++)B(x-.116,z+.27,h+1.276+.17*i,.886-(i%3)*.146,.041,.03,lead)
   }else for(let k=0;k<5;k++)B(x-.381+k*.192,z+.239,h+1.404,.082,.046,.689+seedAt(k)*.317,0x42606d)
   return
  }
  B(x,z+.057,h,2.063,.187,2.586,0x58392d)
  B(x,z+.155,h+.065,1.94,.142,2.337,0x493527)
  for(const s of pair){
   const u=x+s*.478
   B(u,z+.219,h+.078,.917,.091,2.284,0x84543b)
   B(u,z+.267,h+1.038,.593,.08,1.076,0x412e29)
   B(u,z+.311,h+1.096,.508,.06,.958,0x6d8684,3,.432)
   B(u,z+.359,h+1.107,.51,.047,.063,0xae8459)
   B(u-.302*s,z+.379,h+.828,.053,.088,.451,goldLight)
   B(u,z+.283,h+.19,.592,.076,.526,0x74402c)
  }
  B(x,z+.193,h+2.609,.979,.112,.324,0x4b382d)
  lettering(x,z+.268,h+2.777,'报告厅',.782,.205,0xffe8a4)
 }
 function bowlLamp(x,z,h,tall){
  const height=tall?3.251:3.049
  B(x,z,h,.348,.358,.101,0x302b28)
  B(x,z,h+.063,.277,.291,.909,0x403630)
  B(x,z,h+.968,.321,.326,.079,0x241d1c)
  for(const s of pair)for(const t of pair)B(x+s*.084,z+t*.084,h+1.033,.035,.037,height-1.12,0x322a27)
  if(!tall)B(x,z,h+1.039,.136,.14,height-1.244,0xffebbb,4)
  for(const v of [1.185,height-.725,height-.222])B(x,z,h+v,.259,.263,.046,0x372d27)
  if(tall){
   // Layered opal bowls on open four-rod stems in A's central court.
   const tier=(y,d,t,c,k=0)=>{
    B(x,z,h+height+y,d,d*.444,t,c,k)
    for(let s of pair){
     if(d<.61)B(x,z+d*.361*s,h+height+y,d*.727,d*.278,t,c,k)
     else{
      B(x,z+d*.31*s,h+height+y,d*.842,d*.176,t,c,k)
      B(x,z+d*.448*s,h+height+y,d*.559,d*.104,t,c,k)
     }
    }
   }
   B(x,z,h+height-.221,.254,.249,.107,bronze)
   tier(-.116,.448,.086,0xb3a48a)
   tier(-.031,.606,.072,0xe1d4ba)
   tier(.037,.689,.044,0x9d917e)
   tier(.079,.628,.035,0xfff5d9,4)
  }else{
   for(const [i,w] of [.247,.431,.535,.684].entries()){
    B(x,z,h+height-.221+i*.076,w,w,.078,i===0?bronze:i===1?0xb8a583:0xe8d8b4)
   }
   B(x,z,h+height+.082,.633,.617,.034,0xffedc9,4)
  }
  const [u,v]=dot(x,z)
  lamps.push([u,h+height+.072,v,2.699])
 }
 // The six atrium planters have swept timber seats facing the aisle.
 function courtSeat(x,z){
  const s=z>0?1:-1,h=1.742
  const slice=(u,d,w,y,b,c)=>B(x,z+u*s,h+y,w,d,b,c,trim)
  slice(.099,.974,2.827,0,.358,0x534136)
  slice(-.478,.181,2.416,0,.358,0x47382d)
  for(let [i,[u,d,w]] of [[.126,.273,3.163],[-.088,.155,3.127],[-.237,.144,2.993],
   [-.377,.136,2.786],[-.501,.111,2.526],[-.603,.093,2.133]].entries()){
   slice(u,d,w,.356,.126,i%2?0xa65e3d:0xb66e44)
   slice(u-d*.5+.01,.018,w-.038,.482,.005,0x754131)
  }
  slice(.269,.648,2.663,.482,.315,0x9b9386)
  slice(.268,.698,2.779,.797,.08,0x5d5246)
  slice(.268,.566,2.596,.877,.038,0x4e4833)
  for(let i=-8;i<=8;i++)B(x+.15*i,z-.056*s,h+.488,.044,.027,.309,0x695f52)
  for(let i=-6;i<=6;i++){
   const u=x+i*.193
   B(u,z+.282*s,h+.913,.227,.481,.098+.058*((i+6)%3),i%2?0x476a32:0x547638)
   B(u+.017,z+s*(.163+.245*abs(i%2)),h+.959,.172,.171,.12+.048*((i+6)%3),i%3?0x789445:0x486d33,6,0,i*.513)
  }
  for(let t of pair)bowlLamp(x+t*1.583,z,h,true)
 }
 function gardenSeat(x,z,tall=true){
  const s=z>0?1:-1,h=1.742
  rectBlock(x,z,h,2.875,1.104,.359,0x544036)
  cap(x,z-s*.143,h+.36,3.144,1.011,.142,0xa95f3b)
  for(let j=0;j<3;j++)B(x,z-s*(.218+.161*j),h+.501,3.129,.026,.012,0x5b3c2b)
  rectBlock(x,z+.269*s,h+.432,2.629,.619,.372,0x918475)
  cap(x,z+.269*s,h+.804,2.793,.726,.091,0x564432)
  for(let j=0;j<9;j++){
   const u=x-1.152+j*.289
   B(u,z+.267*s,h+.894,.325,.572,.149+.069*(j%3),j%2?0x6c993f:0x558e39)
   if(j%3!==2)B(u+.054,z+.175*s,h+1.092,.122,.132,.116,j%3?0xffc763:0xfb8365)
  }
  for(const t of pair){
   bowlLamp(x+t*1.617,z,h,tall)
   repeat(12,2.559,u=>B(x+u,z+.267*s+.317*t,h+.509,.045,.045,.261,0x665749))
  }
 }
 function atriumStairs(){
  // Recess at the north-west corner of A, as measured in the survey.
  // The left run always climbs inward. The return climbs back to the gallery.
  const x0=11.674,x1=14.766,mid=13.22,front=7.301,knee=10.302,back=11.485
  const left=12.414,right=14.026,width=x1-x0,run=knee-front,rise=4.504/28
  const going=run/13,tread=1.474,rail=0x573629,pipe=0x392e2b,stone=0xeadecc
  const floor=[1.742,6.246,10.75],ceiling=15.984
  const atKnee=-(knee+back)/2
  rectBlock(mid,-back-.084,1.737,width+.423,.168,14.646,0xede2d0)
  for(const s of pair){
   B(mid+s*(width/2+.102),-(back+front)/2,1.737,.204,back-front+.045,14.656,0xe9ddcc,tile,-1.168)
   B(mid+s*(width/2+.104),-7.553,1.738,.212,.612,14.629,0xf3e7d6)
  }
  cap(mid,-(back+front)/2,ceiling-.184,width,back-front,.184,0xf8efe2)
  for(const x of [left,right]){
   B(x,-8.836,ceiling-.226,.336,1.725,.053,0x998c7a)
   B(x,-8.836,ceiling-.269,.243,1.637,.047,0xfffbe3,4)
  }
  function runSteps(x,h,dir){
   const from=dir===1?front:knee,to=dir===1?knee:front
   const zAt=j=>-from-dir*j*going
   const outer=x-dir*.676,inner=x+dir*.708,base=h+rise,top=h+14*rise
   // Inclined stringer fills the undercroft. Only the horizontal blocks
   // and posts determine collisions, including at the top and bottom risers.
   B(x,-(from+to)/2,(base+top)/2-.348,Math.hypot(run,13*rise)+.083,tread,.207,
    0xd2c0ab,overheadSteel,Math.atan2(13*rise,run),dir*Math.PI/2)
   for(let j=0;j<13;j++){
    const z=zAt(j+.5),y=base+j*rise
    B(x,z,y-.247,tread,going+.002,.214,0xcbbda8)
    cap(x,z+.009*dir,y-.043,tread+.015,going+.023,.043,0xf4e9d7)
    for(const t of [.013,.039])B(x,zAt(j)-dir*t,y-.002,tread-.13,.013,.007,0x766050)
    B(x-dir*.713,z,y-.056,.057,going+.004,.168,0x796856)
    // The slimmer balusters are decorative. Each pair of adjacent
    // load-bearing posts has less than a walker's width between them.
    const post=j%2===0
    B(inner,zAt(j+.093),y-.058,post?.069:.034,post?.071:.036,1.069,pipe)
    if(j%4!==0)continue
    B(inner,zAt(j+.093),y,.088,.094,.076,0x6d5543)
    B(outer,zAt(j),y+.805,.041,.041,.126,pipe)
    B(outer-dir*.047,zAt(j),y+.808,.117,.037,.031,pipe)
   }
   B(x,-to-.013*dir,top-rise*1.18,tread,.043,rise*1.18,0xd2c2ae)
   cap(x,-to,top-.044,tread+.019,.051,.044,0xf6ecd9)
   B(inner,zAt(12.96),top-.047,.083,.083,1.078,pipe)
   overheadBar(outer,-from,base+.926,outer,-to,top+.926,.068,rail)
   for(const d of [.187,.397,.612,.839,.923,1.002]){
    overheadBar(inner,-from,base+d,inner,-to,top+d,d>.99?.084:.029,d>.99?rail:pipe)
   }
  }
  for(const [level,y] of floor.entries()){
   const lintel=y+3.212
   rectBlock(mid,-front-.094,lintel,width,.197,level===2?1.841:1.052,stone)
   cap(mid,-front-.187,lintel-.067,width+.195,.512,.128,0xf6ebd9)
   B(mid,-front+.026,lintel+.078,width+.24,.106,.058,0xc6b6a2)
   B(mid,-front-.096,lintel-.103,width-.025,.293,.043,0xab8e67)
   for(const s of pair){
    const x=mid+s*(width/2+.031)
    cap(x,-front-.023,y,.135,.186,3.169,0xf3ebdd)
    B(x,-front-.029,y,.152,.194,.228,0x443534)
    B(x-s*.064,-front-.051,y,.023,.137,3.117,0xb49d76)
   }
   if(level!==1){
    const x=level?left:right
    rectBlock(x,-front-.202,y,1.598,.173,3.171,stone)
    cap(x,-front-.101,y,1.616,.087,.244,0x463630)
    B(x,-front-.086,y+1.392,.556,.086,.439,0x765340)
    lettering(x,-front-.031,y+1.621,(level+1)+'F',.376,.245,0xffeac0)
   }else{
    B(x1+.193,-front+.072,y+1.346,.269,.12,.378,0x654333)
    lettering(x1+.193,-front+.144,y+1.526,'2F',.214,.152,0xffedc4)
    B(mid,-front,y,.091,.092,1.131,pipe)
    overheadBar(right-.708,-front,y+1.002,left+.708,-front,y+rise+1.002,.079,rail)
   }
   for(const x of level===0?[left]:level===1?[left,right]:[right])
    B(x,-front+.036,y-.019,1.408,.04,.024,0x6e5d4f)
   if(level===2)break
   const half=y+14*rise
   runSteps(left,y,1)
   runSteps(right,half,-1)
   B(mid,atKnee,half-.267,width,back-knee,.267,0xe7dfd3,tile,-1.219)
   cap(mid,-knee+.009,half-.169,width,.037,.169,0xe6d9c8)
   B(mid,-back+.038,half,width,.074,.148,0x695847)
   for(const s of pair){
    const x=mid+s*.855
    B(mid+s*(width/2-.034),atKnee,half,.068,back-knee,.146,0x6e5d4f)
    B(x,-back+.032,half+1.631,.188,.061,.616,0x806749)
    B(x,-back+.078,half+1.702,.118,.055,.487,0xfff1cb,4)
    for(const t of pair)cap(x,-back+.082,half+1.928+t*.264,.153,.063,.039,rail)
    const [u,v]=dot(x,-back+.213)
    lamps.push([u,half+1.941,v,.872])
   }
   B(mid,-knee,half,.094,.093,1.124,pipe)
   overheadBar(left+.708,-knee,half+1.002,right-.708,-knee,half+rise+1.002,.079,rail)
  }
 }
 function birdScreen(){
  turn(31.336,0,90,()=>{
   const w=5.759,h=8.527,y=4.662
   // A bronze field backed by two trellises. Raised, folded gold wings cast
   // their own tiny shadows and remain visible from either gallery.
   rectBlock(0,-.101,y-.061,w+.313,.318,h+.122,0x72452f)
   B(0,.085,y,w,.145,h,0x895837)
   for(const s of pair){
    cap(s*(w/2+.1),.081,y-.198,.193,.392,h+.391,0xf4dfbb)
    cap(0,.08,y+h*(s+1)/2+s*.086-.102,w+.57,.439,.206,0xedd7ab)
    const x=s*3.244
    for(let j=0;j<4;j++)B(x,.111-j*.577,1.741,.159,.138,11.792,0x91583a)
    for(let j=0;j<20;j++)B(x,-.73,2.063+j*.578,.163,1.874,.135,j%3?0xae7246:0x76452c)
    cap(x,-.674,1.737,.297,1.895,.323,0xb9a489)
   }
   const flock=[
    [.54,.833,.992,-.11],[.347,.666,.967,.131],[.729,.647,.921,-.132],
    [.485,.556,1.081,-.053],[.758,.526,.949,.109],[.875,.46,.89,-.16],
    [.683,.438,.917,-.072],[.428,.436,1.039,.101],[.236,.395,1.001,.088],
    [.564,.394,1.118,-.024],[.83,.372,1.07,.127],[.381,.289,1.121,.064],
    [.618,.31,1.084,.08],[.49,.258,1.019,.03],[.731,.233,1.201,.15],
    [.224,.214,1.16,-.067],[.45,.189,1.021,.125],[.816,.166,.871,.17],
    [.58,.138,1.157,.086],[.126,.131,1.048,-.015],[.886,.095,.979,-.021],
    [.724,.086,1.002,.166],[.398,.095,1.129,-.116],[.219,.077,1.108,.014]
   ]
   for(const [i,[u,v,l,t]] of flock.entries()){
    const x=(u-.5)*w,b=y+v*h,skin=i%3===0?0xd9a152:0xedb957
    // Each bronze feather joins the backing. Raise the folded edge in gold.
    for(const s of pair){
     const curve=.114+.017*(i%4)+s*t*.32,axis=q=>l*(.099+curve*sin(PI*q)-(.193-s*t)*q)
     const span=l*(.443+s*t*.221)
     for(let j=0;j<6;j++){
      const q=(j+.5)/6,depth=.157+.096*sin(PI*q),thick=l*(.139-.092*q)
      B(x+s*span*q,.145+depth/2,b+axis(q)-thick,span/6+.003,depth,thick,s<0?skin:0xca913d,34)
     }
     overheadBar(x,.287,b+axis(0),x+s*span*.409,.403,b+axis(.409),.049*l,0xffe69a)
     overheadBar(x+s*span*.409,.403,b+axis(.409),x+s*span,.305,b+axis(1),.041*l,0xf4c264)
    }
    B(x,.267,b-.129*l,.092*l,.245,.311*l,0xe8ae4a)
    B(x,.328,b+.149*l,.058*l,.168,.121*l,0xffdf89)
    B(x,.403,b-.044*l,.031*l,.045,.247*l,0xffdc7b)
   }
   rectBlock(0,-.69,1.744,6.321,1.545,.392,0xc8b291)
   cap(0,-.69,2.136,6.411,1.619,.12)
   B(0,-.69,2.257,6.129,1.278,.062,0x5e503a)
   B(0,-.776,2.319,6.099,.759,.051,0x534b3c)
   for(let i=-2;i<=2;i++){
    const x=i*1.316
    B(x,-.904,2.354,.282,.227,.103,0x4d602c)
    B(x,-.89,2.432,.163,.174,.126,0x678438)
    for(let s of pair){
     overheadBar(x,-.896,2.397,x+s*.186,-.571,2.833,.081,0x50652c)
     B(x+s*.249,-.495,2.326,.142,.112,.067,i%2?0x837563:0xa19581,6,0,.21*i)
    }
   }
   for(let j=0;j<4;j++){
    const x=-2.56+j*1.707
    B(x,.869,1.742,.334,.194,.041,0x655d56)
    B(x,.869,1.742,.212,.319,.046,0x938e84)
    B(x,.869,1.784,.108,.106,.064,0xa7a199)
    B(x,.869,1.846,.052,.051,.809,0xbcbbb3)
    B(x,.869,2.638,.103,.104,.121,0x6c6762)
    B(x,.869,2.757,.099,.099,.019,0xe5ded0)
    if(j<3)B(x+.8535,.869,2.655,1.651,.031,.063,0xa22f32,6)
   }
  })
 }
 function vestibule(){
  for(const s of pair){
   for(let j=0;j<4;j++){
    const u=37.815+2.284*j
    rectBlock(u,s*3.258,1.724,.376,.362,4.119,ash)
    cap(u,s*3.231,1.728,.437,.425,.335,shade)
    B(u,s*1.759,5.742,1.364,.441,.133,0xffe5aa,4)
    if(j===3)continue
    turn(u+1.149,s*3.298,s<0?0:180,()=>glazed(0,.035,2.381,1.375,2.374,j+1,2,2,0x83a2a4))
   }
   B(41.407,s*2.775,1.743,9.85,.119,.017,0x815642)
  }
  for(let j=0;j<3;j++)B(47.015+j*1.909,0,5.207,.312,4.626,.174,0xfbe9c8,4)
  B(50.177,0,1.636,1.61,4.941,.017,0xae4738)
 }
 function lectureTerrace(){
  const L=17.793,D=13.163,Z=D/2
  cover(0,0,L,D)
  rectBlock(0,0,0,L+.15,D+.15,1.46,umber)
  cap(0,0,.03,L+.26,D+.26,.25,toe)
  cap(0,0,1.34,L+.3,D+.3,.15,rose)
  rectBlock(0,0,8.635,L,D,2.774)
  B(0,0,11.403,L,D,.109,0x4a4c56,felt)
  // The openings of the upper screen align with the west window rhythm.
  rectBlock(0,Z-.367,11.404,L,.737,.941)
  repeat(5,L,(x,p,i)=>{
   for(const s of pair){
    rectBlock(x+s*(p+1.887)/4,Z-.367,12.33,(p-1.887)/2,.734,2.451)
    cap(x+s*.974,Z-.298,12.288,.129,1.023,2.497,0xc3a889)
   }
   cap(x,Z-.477,12.203,2.164,1.057,.115,ash)
   if(i===2){
    cap(x,Z+.224,12.036,2.077,.442,.165,joint)
    cap(x,Z+.192,15.051,2.056,.367,.151,joint)
   }
  })
  rectBlock(0,Z-.366,14.743,L,.735,.792)
  for(const [y,d,h,c] of [[15.355,1.027,.223,ash],[15.579,.759,.347,faceStone],[15.926,.927,.101,creamEdge]])
   cap(0,Z-.347,y,L,d,h,c)
  // Narrow covered passage next to the adjacent open courtyard.
  const east=-Z+1.335
  for(const v of [-Z+.175,east])rectBlock(0,v,11.494,L,.363,4.344)
  B(0,-Z+.753,15.584,L,1.523,.147,roofTop,felt)
  cap(0,east,15.724,L,.441,.194,ash)
  cap(0,-Z+.174,15.724,L,.45,.179,ash)
  for(const s of pair){
   const x=s>0?7.752:-8.818
   turn(x,.726,s>0?90:-90,()=>{
    rectBlock(0,-.26,11.354,11.853,.424,4.596)
    cap(0,.019,11.496,11.86,.217,.253,shade)
    for(const j of [-1,0,1]){
     glazed(3.27*j,.035,12.181,1.887,2.588,j+2,2,2)
     sill(3.27*j,.046,12.161,1.87)
    }
    cap(0,.109,15.479,11.886,.593,.18,ash)
   })
  }
  for(const v of [east+.196,Z-.761])cap(-.525,v,11.508,16.439,.327,.237,0x756e68)
  cap(-8.369,5.164,11.51,.796,.624,.257,lead)
  cap(-8.369,5.164,11.763,.719,.535,.049,0xa9ad9b)
 }
 function zhihuaEntry(){
  const H0=1.742,left=1.145,right=2.58,pane=right-left
  // Keep the original doorway centre, rail and motion envelope.
  jwPairOfDoors(0,1.04,H0,2*left,2.471)
  const stair=flight(5.325,.832,2.181,10,.354,.1686,.056)
  for(let i=0;i<10;i++){
   const z=stair.foot-.354*(i+.5),y=.056+(i+1)*.1686
   B(0,z,y,5.324,.353,.009,0xcfbba3,tile,-.771)
   cap(0,z+.112,y+.008,5.317,.041,.006,0x948373)
   cap(0,z+.177,y-.129,5.306,.016,.094,0xb39d87)
  }
  for(let s of pair){
   const x=(right+left)*s/2
   B(x,.817,H0,pane,.092,2.474,0x426679,15,.557)
   for(let u of [left,right])cap(s*u,.893,H0,.082,.115,3.175,metal)
   cap(x,.899,H0+.028,pane,.131,.131,0x827866)
   for(let h of [1.116,1.159])cap(x,.889,H0+h,pane-.051,.018,.021,0xe3d7c4)
   for(let q of [1.216,1.304,2.443,2.507])cap(s*q,.891,4.197,.026,.075,.593,metal)
   for(let y of [4.658,4.753])cap(s*1.862,.891,y,1.342,.076,.029,metal)
   rectBlock(3.079*s,.492,1.615,.788,1.217,9.371,ash)
   rectBlock(3.079*s,.517,0,.834,1.261,1.715,umber)
   rectBlock(3.231*s,.241,11.139,.586,.859,4.687)
   cap(3.079*s,.683,1.714,.86,1.035,.131,joint)
   rectBlock(2.177*s,.713,5.519,.45,.908,.658,ash)
   cap(2.37*s,1.207,5.531,.112,.114,.626)
   cap(2.182*s,1.164,6.097,.462,.029,.032,0xa98c71)
   cap(2.637*s,.793,H0,.146,.745,3.191,0xd1b691)
   cap(2.633*s,.602,5.43,.211,.933,5.027,0xdac3a4)
   cap(2.783*s,1.108,H0,.094,.061,8.757,creamEdge)
   cap(2.839*s,1.092,H0,.033,.062,8.753,joint)
   for(let i=0;i<10;i++)cap(3.078*s,1.104,2.373+.834*i,.763,.036,.022,0xb59c82)
   // Stone cheek returns, short landing kerbs and two inset ceiling lights.
   cap(2.781*s,2.253,H0+.08,.216,1.726,.112,0xb69d80)
   cap(1.754*s,1.282,4.768,.178,.16,.036,0xffe6b5)
   B(1.754*s,1.285,4.755,.118,.117,.019,0xffedbb,4,.566)
  }
  B(0,.817,4.169,5.157,.087,.709,0x527687,15,.678)
  for(let y of [4.152,4.776])cap(0,.909,y,5.184,.151,.113,metal)
  cap(0,.939,4.198,.072,.113,.626,metal)
  cap(0,1.102,H0,5.173,.251,.029,0xa29586)
  cap(0,1.249,H0+.029,2.661,.047,.017,0x706457)
  glazed(0,.194,5.373,5.145,4.472,3,2,4)
  teachingArch(.713,6.152,1.953,.446,.909,15)
  // The stone transom runs into both side pilasters. The inscription
  // stands proud by just one course, with a joint below the English line.
  rectBlock(0,.893,4.876,5.769,1.224,.673,ash)
  cap(0,.994,4.797,5.906,1.077,.086,0xbd9f7e)
  cap(0,1.326,4.897,2.828,.639,.926,creamEdge)
  cap(0,1.534,5.784,2.942,.281,.091,ash)
  for(let s of pair){
   cap(s*1.443,1.442,4.873,.061,.316,.924,joint)
   cap(s*2.101,1.507,4.889,.026,.032,.635,0xb3987f)
  }
  lettering(0,1.681,5.48,'智华楼',2.146,.626,0x4a3228,false,false,true)
  lettering(0,1.681,5.057,'ZHIHUA BUILDING',2.222,.169,0x493424)
  for(let j=-1;j<=1;j++){
   const x=j*1.908
   glazed(x,.271,12.139,1.276,2.727,j+2,2,2)
   for(let s of pair)cap(x+s*.721,.383,12.05,.158,.477,2.976,ash)
   cap(x,.522,14.853,1.433,.245,.166,shade)
   cap(x,.593,15.026,1.603,.167,.098,creamEdge)
   sill(x,.266,12.139,1.276)
  }
  cap(0,.656,9.842,5.397,.79,.585,0xe0c6a5)
  for(const [y,h,d,c] of [[10.402,.161,1.619,joint],[10.563,.338,1.54,ash],
    [10.901,.188,1.74,creamEdge],[11.089,.221,1.198,joint],[11.317,.146,1.459,ash],
    [15.724,.178,1.163,joint],[15.905,.211,1.391,creamEdge]])line(0,.338,y,6.969,h,d,c)
 }
 function zhihuaHall(){
  // The classroom block faces the old canteen. A short return passage
  // reaches the foot of the divided stair from that side.
  const x0=-30.23,x1=-10.005,end=-29.279
  const slabs=[[-24.568,x1,-12.234,-7.866],[x0,-27.196,7.866,13.241],[-24.042,x1,7.866,13.241]]
  rectBlock(-27.405,-10.046,5.923,5.71,4.416,10.198,ash)
  for(const [u,v,a,b] of slabs)rectBlock((u+v)/2,(a+b)/2,0,v-u,b-a,16.121,ash)
  rectBlock(-25.619,10.513,4.513,3.192,5.465,11.711,ash)
  rectBlock((x0+end)/2,0,5.846,end-x0,15.886,10.3,ash)
  rectBlock(-32.829,5.605,1.428,7.181,10.237,4.466,ash)
  rectBlock(-29.805,-6.82,0,1.098,2.011,6.016,ash)
  rectBlock(-36.316,-2.594,1.389,.372,6.797,4.525,ash)
  turn(-32.788,-2.571,0,()=>classroom(6.637,6.336,false))
  B(-25.619,10.888,0,3.29,6.571,1.742,ash,tile,-1.122)
  cap(-25.619,10.894,4.427,3.231,6.529,.101)
  for(let i=0;i<4;i++)B(-25.619,8.669+i*1.523,4.413,.261,.222,.128,0xffecc6,4)
  for(const s of pair){
   const outer=s>0?13.241:-12.234,a=s>0?0:180
   turn(-20.117,outer,a,()=>teachingWall(20.228,16.315,6,'side',u=>s>0&&(u< -1.85||Math.abs(u-2.586)<4.056)))
   const w=Math.abs(outer-.14)-4.185
   B(-20.117,outer-s*w/2,16.087,20.228,w,.251,roofTop,felt)
   cap(-20.117,outer-s*.094,16.323,20.229,.291,.382)
   cap(-10.147,s*9.311+.158,16.323,.285,6.451,.386)
   rectBlock(-10.223,s*9.294+.119,0,.433,6.253,16.14)
   turn(-9.998,s*9.266+.113,-90,()=>teachingWall(5.659,16.321,2,'side'))
  }
  B(-29.667,.14,16.148,1.156,9.197,.198,roofTop,felt)
  B(-19.969,.14,0,20.244,15.994,1.742,0xe5d7c3,tile,-1.213)
  cover(-20.117,.503,20.23,25.471)
  equipment(-20.804,-8.711,16.366,4)
  turn(-29.212,.14,90,()=>{
   fanlight(0,0,16.46,4.21,0x769fae,1,10)
   moulding(0,.126,16.46,4.214,.401,.583,creamEdge,10)
   moulding(0,.234,16.46,2.161,.266,.521,ash,7)
  })
  turn(0,0,180,westAtrium)
 }
 function westPassage(){
  const f=1.742
  // North return passage. Its two destinations are the lecture theatre at
  // the west end and the sunken courtyard seen from the entrance gallery.
  B(-46.318,-9.107,0,32.503,6.227,f,0xe8ddc8,tile,-1.173)
  B(-27.379,-10.005,0,5.732,4.431,f,0xe8ddc8,tile,-1.173)
  B(-46.33,-9.103,5.379,32.388,6.229,.612,0xf6ecdb)
  B(-27.357,-10.001,5.379,5.759,4.434,.61,0xf6ecdb)
  rectBlock(-43.523,-12.094,1.441,37.83,.323,4.592,ash)
  rectBlock(-62.37,-9.087,1.431,.379,6.282,4.571,ash)
  for(const [a,b] of [[-49.589,-44.357],[-41.289,-36.32]])rectBlock((a+b)/2,-6.054,1.461,b-a,.284,4.556,ash)
  for(const [a,b] of [[-29.512,-27.993],[-25.089,-24.516]])rectBlock((a+b)/2,-7.864,f,b-a,.265,4.296,ash)
  turn(-26.541,-7.855,0,()=>{
   openDoor(0,0,f,2.973,2.999,1.947)
   rectBlock(0,0,f+2.904,3.057,.477,1.308,ash)
   B(0,.289,f+2.948,3.338,.127,.566,0x62402b)
   lettering(0,.413,f+3.235,'报告厅   内院',2.857,.399,0xffe8b2)
  })
  for(const x of [-60.925,-57.69,-54.446,-51.233,-47.91,-44.705,-41.423,-38.241,-35.015,-28.109]){
   glazed(x,-11.89,f+.508,1.844,2.324,2,2,3,0x99b6bf)
   line(x,-11.623,f+.394,2.049,.117,.346,0xb09772)
   rectBlock(x+1.382,-11.653,f,.342,.582,3.611,0xf7e7cb)
   B(x+1.382,-11.658,f,.412,.703,.358,0x4d3731)
   B(x,-8.738,5.285,1.667,.389,.103,0xd5ccc1)
   B(x,-8.738,5.244,1.544,.279,.071,0xfff5d7,4)
   if(x< -35)B(x+1.381,-9.081,5.189,.126,5.311,.206,0xbda789)
  }
  for(const [x,d] of [[-40.131,1.447],[-37.695,1.644],[-45.51,1.561],[-48.082,1.708]])
   turn(x,-6.121,180,()=>glazed(0,.091,f+.676,d,2.212,3,2,3,0x80a1ad))
  turn(-31.425,-9.798,0,()=>{
   B(0,.119,f+1.187,3.965,.119,1.251,0x5f3e2b)
   B(0,.237,f+1.268,3.753,.124,1.062,0xdcb481)
   lettering(0,.334,f+1.844,'智 华 楼',2.867,.542,0x694029,false,false,true)
  })
  for(const z of [-7.303,-10.843])B(-47.459,z,f,28.841,.121,.012,0x866142)
  palm(-60.706,-7.214,f,1.329)
  palm(-36.544,-7.391,f,1.06)
  turn(-42.827,-6.017,0,()=>{
   openDoor(0,0,f,3.083,3.141,1.952)
   rectBlock(0,0,f+3.126,3.218,.342,1.226,faceStone)
   for(const h of [6.775,11.241])for(const s of pair)glazed(s*1.648,.121,h,1.799,2.747,2,2,2)
   line(0,.148,5.209,4.969,.26,.676)
   for(const s of pair)rectBlock(s*1.653,.144,1.497,.238,.477,3.689,ash)
   turn(0,-.217,180,()=>{
    B(0,.082,4.847,1.631,.093,.433,0x65422e)
    lettering(0,.154,5.069,'内 院',1.162,.322,0xffeac4)
   })
   flight(3.321,-.093,1.576,10,.336,.1651,.091,1,0xc8ac8d)
  })
  cover(-42.917,2.244,12.866,16.592)
  for(const s of pair){
   const x=-42.827+s*3.917
   trough(x,-4.463,.091,2.956,.971)
   palm(x+s*.748,-4.415,.604,1.48)
   trough(x,7.843,.091,2.944,1.007)
   for(let i=-1;i<=1;i++)B(x,7.176+.113*i,.437,2.712,.102,.078,0xac7542)
   for(const t of pair)B(x+t,7.177,.091,.139,.309,.364,metal)
   palm(x+s*.921,7.851,.582,1.358)
  }
  for(const [r,c] of [[2.218,0xb88758],[2.395,0x885732],[2.54,0xd1b085],[.429,0x99734e]])
   ring(-42.824,2.351,.092,r,.119,.012,c,0,24)
  for(let i=0;i<8;i++)turn(-42.824,2.351,i*45,()=>{
   B(0,1.195,.091,.127,1.379,.015,0x936341)
   B(0,1.63,.101,.356,.352,.012,0xc99559,0,0,Math.PI/4)
  })
 }
 function lectureHall(){
  const f=1.742,W=6.432,D=8.078,slateBlue=0x275476
  B(0,0,1.468,2*W,2*D,.274,0xb38457,tile,-1.148)
  B(0,0,8.355,2*W+.269,2*D+.533,.367,0xf3e9d7)
  rectBlock(0,-D,1.422,2*W+.236,.427,7.266,ash)
  rectBlock(0,D,4.624,2*W+.253,.376,4.049,ash)
  for(const s of pair){
   rectBlock(W*s,0,1.431,.338,2*D+.291,7.227,ash)
   rectBlock(s*(W+1.674)/2,D,1.423,W-1.674,.351,3.333,ash)
   B(s*1.638,D,f,.158,.427,2.872,0x56382d)
   B(s*1.361,D-.149,f,.416,.2,2.365,0x5895a4,15,.423)
   B(s*1.157,D-.139,f,.083,.226,2.515,bronze)
   B(s*1.181,D-.887,f,.194,1.364,2.247,bronze)
   B(s*1.07,D-.884,f+.66,.051,1.105,1.385,0x83aeb7,15,.215)
   B(s*.977,D-1.429,f+.776,.1,.067,.576,0xe6b85e)
   for(const x of [2.577,4.806]){
    B(s*x,D-.268,f+.189,1.682,.223,3.838,0xbf8755)
    for(let j=0;j<8;j++)B(s*x+(j-3.5)*.183,D-.413,f+.245,.071,.108,3.694,0xa76e44)
   }
  }
  B(0,D,f+2.266,3.259,.275,.569,0x759395,15,.432)
  for(const h of [2.249,2.817])B(0,D,f+h,3.492,.467,.079,lead)
  B(0,D+.224,f+2.958,4.617,.194,.547,slateBlue)
  lettering(0,D+.354,f+3.249,'学术报告厅',3.59,.414,0xffe8bd)
  turn(0,D-.253,180,()=>{
   B(0,.073,f+2.926,1.142,.136,.353,0x285747)
   lettering(0,.162,f+3.107,'安全出口',.968,.221,0xd9ffcf,false,true)
  })
  for(const s of pair)turn(s*W,0,s*90,()=>{
   repeat(5,15.387,(x,p,i)=>{
    B(x,.219,f,p-.239,.252,5.951,0x9e6846)
    repeat(11,p-.28,(u,w,j)=>B(x+u,.364,f,w-.028,.128,5.949,j%2?0xc98d5a:0xdaaa71))
    B(x,.449,f+.042,p-.136,.176,.556,0x6e4534)
    B(x,.414,f+3.127,2.088,.178,2.049,0x563b2b)
    glazed(x,.527,f+3.244,1.863,1.816,i,3,3,0x84adbb)
    B(x-p*.437,.277,f,.268,.683,6.237,0x744c32)
    B(x-p*.437,.594,f+1.641,.271,.198,1.495,0x333537)
    for(const j of [0,1,2])B(x-p*.437,.722,f+1.743+j*.437,.162,.12,.361,0xffebbb,4)
   })
  })
  repeat(35,12.484,(x,p,i)=>B(x,-D+.331,f,p-.051,.214,6.498,i%3?0xcd9659:0xae7548))
  B(0,-D+.515,f+.557,8.157,.344,4.496,0x243934)
  B(0,-D+.702,f+.691,7.924,.098,4.196,slateBlue,34)
  for(const s of pair){
   B(0,-D+.784,f+2.742+s*1.966,7.701,.041,.047,0x81b1ca)
   B(s*3.799,-D+.784,f+2.741,.051,.044,3.942,0x81b1ca)
   B(s*4.861,-D+.608,f+3.814,.608,.515,1.267,metal)
   for(let i=0;i<5;i++)B(s*4.861,-D+.906,f+3.993+.179*i,.481,.137,.061,lead)
  }
  lettering(0,-D+.793,f+3.077,'FUDAN',4.632,1.04,0xe7f8ff,false,true)
  lettering(0,-D+.799,f+1.903,'江 湾 校 区',3.094,.52,0xe0f5fe,false,true)
  lettering(0,-D+.619,f+5.773,'学 术 报 告 厅',6.489,.763,0x643f29,false,true,true)
  B(0,-6.431,f,11.434,2.932,.163,0x825638)
  B(0,-6.589,f+.161,11.107,2.581,.147,0xbe8b60)
  const stage=f+.309
  B(-3.037,-5.936,stage,1.414,.747,1.136,0x6b3c26)
  B(-3.037,-5.916,stage+1.136,1.566,.84,.113,0x945f40)
  B(-3.037,-5.546,stage+.414,1.199,.106,.511,slateBlue)
  lettering(-3.037,-5.463,stage+.664,'复旦大学',1.118,.27,creamEdge,false,false,true)
  for(const u of [-.319,.319])trialMicrophone(-3.037+u,-5.889,stage+1.261)
  for(const s of pair)palm(s*4.91,-6.141,stage,1.267)
  // Curved rows leave straight central and side aisles. The top tier is
  // reached from a short stair just inside the entrance.
  const rise=.092,pitch=1.248
  for(let i=0;i<7;i++){
   const z=-2.394+i*pitch,h=f+(i+1)*rise
   B(0,z,f,10.893,pitch,h-f,0xc39571,tile,-.974)
   B(0,z-pitch/2+.039,h,10.885,.066,.014,0x825437)
   for(const s of pair){
    const x=s*2.896
    B(x,z-.249,h+.676,4.354,.35,.06,0x975d33)
    B(x,z-.244,h+.729,4.367,.436,.071,0xe2b677)
    for(let j=-1;j<=1;j++)B(x+1.876*j,z-.237,h,.091,.239,.72,0x574539)
    repeat(7,4.292,(u,p,k)=>{
     const c=(i+k)%3?0x285a68:0x356878
     B(x+u,z+.293,h+.051,.193,.287,.362,metal)
     B(x+u,z+.271,h+.409,p-.044,.431,.122,c)
     B(x+u,z+.452,h+.499,p-.071,.138,.456,c)
     B(x+u,z+.451,h+.934,p-.158,.137,.052,0x53858d)
     B(x+u+s*.275,z+.274,h+.352,.075,.324,.332,0x614732)
     if((k+i*2+(s>0?0:3))%11===0)bookStack(x+u,z-.263,h+.8,1)
    })
   }
  }
  for(let i=0;i<4;i++){
   const z=5.883+i*.341,y=7*rise*(4-i)/4
   B(0,z,f,10.872,.343,y,0xcd9e72,tile,-.933)
   B(0,z+.134,f+y,10.841,.064,.018,0x865638)
  }
  for(let j=0;j<6;j++){
   const z=-6.154+j*2.475
   B(0,z,8.091,12.589,.418,.296,0x71452d)
   for(const t of pair){
    B(2.877*t,z,8.034,4.887,.222,.074,0xfff6cc,4)
    B(5.623*t,z,7.87,.291,.278,.282,0x6c5141)
    B(5.623*t,z,7.771,.218,.211,.142,0xffe3a7,4)
   }
  }
  B(0,2.085,7.148,.094,.094,1.266,lead)
  B(0,2.061,6.985,.834,.641,.254,0xd0cec5)
  B(.186,1.741,7.034,.18,.127,.158,metal)
  B(.186,1.669,7.055,.111,.061,.097,0xe7faf8,4)
 }
 function westAtrium(){
  const first=10.047,last=29.308,landing=25.585
  for(const x of [11.987,18.796]){
   B(x,0,1.744,.095,15.341,.013,0x574132)
   B(x+.153,0,1.744,.051,15.351,.014,0xa89172)
  }
  for(const s of pair){
   const z=s*4.659
   for(const v of [4.046,6.958])B(19.582,s*v,1.742,19.233,.073,.014,toe)
   for(const x of [12.281,16.151,20.019,23.884,27.725]){
    rectBlock(x,z,1.742,.522,.534,14.643,0xf1dfc1)
    cap(x,z,1.742,.598,.611,.487,metal)
    galleryPier(x,z,false)
   }
   for(const u of [2.337,3.776])B(15.041,u*s,1.744,9.966,.278,.008,0xcaba9d)
   B(15.041,1.943*s,1.745,9.933,.037,.011,0x97775b)
   for(const x of [14.186,18.89])gardenSeat(x,s*3.051,false)
   bowlLamp(19.082,s*1.494,1.744,false)
   for(const y of [1.742,6.246,10.75]){
    turn(19.564,s*7.817,s<0?0:180,()=>{
     repeat(4,18.667,(u,p,i)=>{
      if(y<3&&((s<0&&u>4)||(s>0&&u< -4)))return
      hallDoor(u,0,y,y>3&&(i===1||i===2)?i:0)
     })
    })
    if(y===6.246){
     sideCeiling(first,14.086,s,y,'B')
     sideCeiling(14.086,22.063,s,y,'B',5.793)
     sideCeiling(22.063,last,s,y,'B')
    }else if(y>10)sideCeiling(first,last,s,y,'B')
    else{
     sideCeiling(first,24.388,s,y,'B')
     sideCeiling(26.808,last,s,y,'B')
    }
    if(y<3)continue
    const lower=y<7
    const a=lower?landing-1.15:14.08,b=lower?landing+1.15:22.044
    for(const [u,v,width] of [[first,a,7.864],[a,b,lower?7.864:5.852],[b,last,7.864]]){
     const start=u===a&&lower?5.242:4.655
     B((u+v)/2,s*(width+start)/2,y-.272,v-u,width-start,.272,ash,tile,-1.192)
    }
    const left=lower?12.122:12.709,right=lower?a:24.362
    railing([left,z],[right,z],y,'B')
    cap((left+right)/2,z,y-.486,right-left,.315,.272)
    if(!lower)railing([14.08,s*5.891],[22.04,s*5.891],y,'B')
   }
   rectBlock(10.187,s*5.967,1.738,.356,3.818,14.521,ash)
   rectBlock(10.187,s*3.434,1.738,.356,2.245,4.292,ash)
   rectBlock(10.187,s*3.434,10.751,.356,2.245,5.374,ash)
   cap(19.663,z,15.911,19.242,.536,.301)
   cap(19.663,z,16.212,19.242,.487,.266,joint)
  }
  rectBlock(10.156,0,6.243,.318,9.538,4.483,ash)
  rectBlock(7.044,0,6.244,.531,8.897,4.149)
  for(const y of [6.246,10.75]){
   galleryCrossing(10.056,y<7?12.122:12.709,y,[1],'B')
   galleryCrossing(y<7?26.735:24.362,29.301,y,[-1],'B')
   turn(29.233,0,90,()=>{
    for(let i=-1;i<=1;i++){
     const x=i*3.442
     glazed(x,.142,y+.365,2.295,3.126,i+4,2,3,y<7?0x94a8af:0x7ba4b8)
     for(const t of pair)for(let j=0;j<4;j++)B(x+.583*t,.362,y+.46+.141*j,1.001,.069,.075,0xc5c3ae)
     line(x,.292,y+.207,2.533,.187,.363,faceStone)
    }
    for(let i=-1.5;i<=1.5;i++){
     const x=i*3.442
     rectBlock(x,.121,y,.547,.427,4.401,ash)
     if(y<7){
      B(x,.392,y+1.322,.394,.135,1.524,0x714635)
      lettering(x,.48,y+2.108,'复旦',.816,.266,0xffd7a3,true,false,true)
     }
    }
   })
  }
  turn(10.099,0,-90,()=>{
   cap(0,.21,13.828,3.113,.222,.481,bronze)
   lettering(0,.352,14.081,'连廊  A教学楼',2.548,.338,0xffe8a3)
   for(let i=-1;i<=1;i++){
    const x=i*2.728
    B(x,.239,7.137,1.988,.143,2.252,0x724b32)
    B(x,.328,7.222,1.876,.087,2.083,0xe2d3ad)
    for(let j=-2;j<=2;j++)B(x+j*.237,.396,7.599,.068,.063,1.119+seedAt(j+i*9)*.437,0x81634b)
   }
  })
  turn(10.099,0,90,()=>{
   lettering(0,-.057,14.081,'智 华 楼',2.274,.376,0xffe8b5)
  })
  vaultHead(11.101,28.458,true)
  dividedStair()
 }
 function dividedStair(){
  const F=1.742,step=4.504/28,mid=F+15*step,foot=20.04,top=24.435
  function tread(x,z,h,w,d,low=false){
   const y=low?F:h-.306
   rectBlock(x,z,y,w,d,h-y-.041,0xc8b99d)
   cap(x,z,h-.041,w+.011,d+.014,.041,0xf6e9d4)
  }
  function rake(x,z,y,u,v,h,count){
   for(const b of [.399,.93])overheadBar(x,z,y+b,u,v,h+b,b<.5?.055:.084,b<.5?metal:bronze)
   for(let j=0;j<=count;j++){
    const f=j/count
    B(x+(u-x)*f,z+(v-z)*f,y+(h-y)*f,.084,.092,.964,metal)
   }
  }
  // The first three broad treads give way to a narrower central run.
  for(let i=0;i<15;i++){
   const d=(top-foot)/15,x=foot+(i+.5)*d,y=F+(i+1)*step
   tread(x,0,y,i<3?d+.006:d,i<3?3.712-i*.427:2.347,true)
   B(x-d*.378,0,y,.029,2.232,.009,shade)
  }
  B(25.585,0,mid-.308,2.302,2.31,.308,ash,tile,-1.143)
  railing([26.645,-1.109],[26.645,1.109],mid)
  for(const s of pair){
   const run=(5.242-1.15)/13
   for(let i=0;i<13;i++){
    const v=s*(1.15+run*(i+.5)),y=mid+step*(i+1)
    tread(25.585,v,y,2.311,run+.003)
    B(25.585,v-s*.127,y,2.185,.031,.009,shade)
   }
   for(const t of pair)rake(25.585+t*1.093,1.161*s,mid,25.585+t*1.093,5.184*s,6.246,5)
   rake(20.846,s*1.099,F+step*3,top,s*1.099,mid,5)
   for(let i=0;i<3;i++){
    const y=F+.39+.487*i,x=21.43+i*.948,z=s*2.164
    rectBlock(x,z,F,.949,1.534,y-F,0xd1bd9d)
    cap(x,z,y,.966,1.598,.094)
    B(x,z,y+.094,.87,1.441,.076,0x5d492f)
    for(let k=-1;k<=1;k++){
     B(x,z+k*.417,y+.175,.811,.451,.234+(i%2)*.104,k%2?0x62923a:0x74a54c)
     B(x+.086,z+k*.451,y+.391,.241,.187,.129,i%2?0xfeb464:0xf89569)
    }
   }
   // Two upper flights hug the side walls. A short rest divides 28 risers.
   const z=s*6.729
   for(let j=0;j<28;j++){
    const x=22.044-(j+.5)*.263-(j>=14?.6:0),y=6.246+step*(j+1)
    tread(x,z,y,.264,1.581)
    B(x+.106,z,y,.024,1.527,.01,shade)
   }
   B(18.061,z,8.192,.609,1.582,.306,ash)
   for(const t of pair){
    const v=z+t*.716
    rake(22.044,v,6.246,18.362,v,8.498,5)
    rake(17.762,v,8.498,14.08,v,10.75,5)
    B(18.061,v,9.392,.604,.086,.08,bronze)
   }
   if(s<0)turn(29.274,0,90,()=>{
    for(let i=0;i<3;i++){
     const u=(3.081+i*1.164)*s
     B(u,.169,2.697,.938,.141,1.351,0x63412a)
     B(u,.267,2.762,.821,.071,1.211,0xf8e9c7)
     B(u,.309,3.682,.77,.049,.23,i%2?0x377fa6:0x36886f)
     for(let j=0;j<4;j++)B(u,.311,2.907+j*.154,j%2?.476:.648,.044,.049,0x83705a)
    }
   })
  }
 }
}
