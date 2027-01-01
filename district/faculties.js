// 江湾科研、体育和生活区。轴线和体量取自原江湾场景 world.js 的局部坐标。
// 原场景用顺时针角度，像素引擎用逆时针弧度。在唯一的 frame 边界换算。
function jwShopDoors(){
 const door=current.shopDoor
 if(!door)return
 const d=walkState?Math.hypot(walkState.x-door.x,walkState.z-door.z):99
 const slide=ease(clamp((4.651-d)/2.16,0,1))*1.006
 for(let [s,leaf] of door.leaves)leaf.position.set(door.u*s*slide,0,door.v*s*slide)
}
function jiangwanFaculties(){
 const D=Math.PI/180, pair=[-1,1], {sin,cos,atan2,hypot,round,abs,min,max,sqrt}=Math
 const frame=(x,z,a,draw,y=0)=>at(x,z,-a*D,draw,y)
 const cream=0xfff3da,bone=0xf4e4cb,pale=0xfbf3dc,sand=0xd5b48e,biscuit=0xc18b63
 const bronze=0x825749,soil=0x694b43,coffee=0x533f3a,ink=0x364552,iron=0x495866
 const brass=0xffce69,glow=0xffde95,glass=0x38627a,sky=0x5993a8,sea=0x74adba
 const cement=0xb3a898,pave=0xd7c7ac,rose=0xb05d41,slate=0x526274,steel=0x91a4ab
 // Keep façade lighting independent of construction order and of the tree RNG.
 function noise(x,y,k=0){
  const n=sin(x*97.17+y*12.69+k*3.16)*5701.37
  return n-Math.floor(n)
 }
 function line(n,l,draw,cx=0){
  for(let i=0;i<n;i++)draw(cx+(i+.5-n*.5)*l/n,l/n,i)
 }
 function sides(w,d,draw,mask=15){
  for(let i=0;i<4;i++)if(mask&(1<<i)){
   let odd=i%2
   frame(odd?(i===1?-w/2:w/2):0,odd?0:i? -d/2:d/2,i*90,()=>draw(odd?d:w,i))
  }
 }
 function between(x,z,u,v,draw){
  frame((x+u)*.5,(z+v)*.5,atan2(v-z,u-x)/D,()=>draw(hypot(u-x,v-z)))
 }
 function post(x,z,w,y,h,c=bone,trim=cream,foot=.36){
  B(x,z,y,w,w,h,c,12)
  B(x,z,y,w*1.36,w*1.36,foot,trim,6)
  B(x,z,y+h-foot*.72,w*1.32,w*1.32,foot*.81,trim,6)
 }
 function fanRim(x,y,r,g,v,d,c,segments=25,half=PI*.5){
  for(let i=0;i<segments;i++){
   const a=(i+.5-segments*.5)*2*half/segments
   B(x+r*sin(a),v,y+r*cos(a)-g*.5,2*(r+g*.5)*Math.tan(half/segments)+.005,d,g,c,overheadSteel,-a)
  }
 }
 function panes(x,z,y,w,h,c=glass,style=14,key=0){
  let v=noise(x+z*.37,y,key)
  B(x,z,y,w,.193,h,tint(c,.88+.27*v),style,v)
 }
 function sign(x,z,y,txt,w,h,color=soil,light=false){
  lettering(x,z,y,txt,w,min(h,w/txt.length*1.09),color,false,light)
 }
 function board(x,z,y,txt,w,h,bg=coffee,fg=glow,lit=true){
  B(x,z,y,w,.246,h,bg,6)
  sign(x,z+.159,y+h*.506,txt,w*.916,h*.923,fg,lit)
 }
 function stair(x,z,w,h=.72,d=2.5,n=5,c=pave){
  for(let j=0;j<n;j++){
   let t=h*(n-j)/n
   B(x,z+d*(j+.5)/n,0,w+j*.24,d/n+.013,t,tint(c,1-(j%2)*.045),12)
   B(x,z+d*(j+.956)/n,t-.066,w+j*.24+.02,.087,.067,cream,6)
  }
 }
 function door(x,z,w=5,y=0,h=3.76,clr=ink,pan=glass){
  B(x,z+.133,y,w+.33,.396,h,clr)
  B(x,z+.371,y+.08,w,.146,h-.19,pan,15,.713)
  for(let s of pair){
   B(x+s*w*.284,z+.461,y,.117,.125,h,clr)
   B(x+s*.236,z+.536,y+h*.277,.074,.137,h*.247,brass,6)
  }
  B(x,z+.469,y,.082,.12,h,clr)
  B(x,z+.477,y+h*.67,w+.144,.115,.117,clr)
  B(x,z+.477,y+h*.33,w,.061,.101,0xb88050)
 }
 function canopy(x,z,w,y,d=2.8,c=cream){
  B(x,z+d*.48,y-.217,w,d,.239,iron,6)
  B(x,z+d*.48,y,w+.26,d+.2,.22,c,6)
  B(x,z+d*.48,y+.206,w-.46,d-.35,.076,sea,31)
  for(let s of pair){
   B(x+s*w*.351,z+d*.748,y-.306,.866,.39,.098,glow,4)
   B(x+s*w*.421,z+d*.866,0,.216,.216,y,iron)
  }
 }
 // Pixel voussoirs. The gaps under built arcades are unfilled and walkable.
 function arch(x,z,b,w,r,d,color=bone,n=6,trim=0,glazing=0){
  for(let j=0;j<n;j++){
   const y=b+j*r/n,l=w*sqrt(1-((j+.5)/n)**2),t=(w-l)*.5
   for(let s of pair){
    B(x+s*(w-t)*.5,z,y,t+.022,d,r/n+.013,color,12)
    if(trim)B(x+s*(l+.153)*.5,z+d*.5,y,.214,.198,r/n+.018,trim,6)
   }
   if(glazing)B(x,z-d*.19,y,l+.065,d*.56,r/n+.012,glazing,3,.178)
  }
  if(trim)B(x,z+d*.5,b+r-.072,w*.402,.183,.25,trim,6)
 }
 function lancet(x,z,b,w,h,c=glass,r=w*.5,edge=cream,n=5){
  panes(x,z+.109,b,w,h-r,c,15,1)
  arch(x,z+.104,b+h-r,w,r,.295,edge,n,0,c)
  for(let s of pair)B(x+s*(w*.5+.083),z+.167,b,.199,.317,h-r+.137,edge,6)
  B(x,z+.268,b+h-r-.095,w+.338,.16,.185,iron)
  B(x,z+.218,b,.115,.17,h-.073,iron)
  B(x,z+.12,b-.175,w+.518,.51,.192,edge,6)
 }
 function eye(x,z,y,r,fill=glass,edge=cream){
  for(let i=-2;i<=2;i++){
   let w=[2,1.851,1.161][abs(i)]*r
   B(x,z,y+r*(i*.4-.2),w+.271,.216,r*.4+.025,edge,6)
   B(x,z+.118,y+r*(i*.4-.16),w,.123,r*.4+.004,fill)
  }
  for(let k=0;k<2;k++)B(x,z+.189,y-(k?r:.05),k?.091:2*r,.083,k?2*r:.094,ink)
 }
 function parapet(w,d,h,c=bone,deck=0xa2a59c,bare=false){
  B(0,0,h-.659,w+.346,d+.344,.193,tint(c,.736),6)
  B(0,0,h-.483,w+.693,d+.69,.487,c,6)
  B(0,0,h,w-.159,d-.158,.137,deck,49)
  if(!bare)for(let s of pair){
   B(0,s*(d/2-.063),h,w+.348,.418,.557,c,6)
   B(s*(w/2-.068),0,h,.396,d-.23,.557,c,6)
  }
 }
 function condenser(x,z,y,count=3,spacing=2.14){
  B(x,z,y,count*spacing+.333,2.48,.29,iron,6)
  line(count,count*spacing,(u,p)=>{
   B(x+u,z,y+.261,p-.192,1.876,1.181,0xdbdcd0,19)
   B(x+u,z,y+1.439,1.199,1.233,.076,slate,18)
  })
 }
 function attic(x,z,y,w=5,d=4,h=2.16,c=bone){
  B(x,z,y,w,d,h,c,12)
  B(x,z+d*.5+.042,y+.326,w*.71,.116,h*.62,iron,18)
  B(x,z,y+h-.11,w+.447,d+.447,.291,tint(c,1.13),5)
 }
 function ridge(w,d,h,r=3,c=slate,n=5){
  for(let j=0;j<n;j++){
   let q=j/n
   B(0,0,h+j*r/n,w+1.253-q*d*.917,d+1.202-q*d,r/n+.023,tint(c,1+q*.138),13)
  }
  B(0,0,h+r,w-d*.841,1.106,.471,tint(c,1.34),5)
 }
 function glassVault(x,z,b,w,d,r,c=sea){
  B(x,z,b,w+.39,d+.28,.316,iron,6)
  for(let j=0;j<5;j++){
   let k=sqrt(1-((j+.5)/5)**2)
   B(x,z,b+.305+r*j/5,w*k,d,r/5+.014,tint(c,.85+j*.066),31)
   for(let s of pair)B(x,z+s*d*.5,b+.302+r*j/5,w*k+.127,.285,r/5+.018,bone,6)
  }
  B(x,z,b+.306+r,w*.318,d+.045,.138,cream,6)
 }
 function prism(r,h,b,c,n=8,hit=false,rotation=0){
  // Chords around a vertical axis. Nested blocks keep roof silhouettes faceted.
  let w=2*r*Math.tan(Math.PI/n)
  for(let i=0;i<n/2;i++)frame(0,0,rotation+i*360/n,()=>{
   B(0,0,b,w,2*r,h,c,12)
   if(hit)cover(0,0,w,2*r,0,.27)
  })
 }
 function octagon(x,z,r,h,b=3.92,c=bone,cap=0x716157){
  frame(x,z,0,()=>{
   prism(r,h-b,b,c)
   prism(r+.124,b,0,bronze,8,true)
   prism(r+.257,.346,b-.22,sand)
   prism(r+.328,.529,h-.334,cream)
   prism(r+.144,.272,h+.162,cap)
   for(let i=0;i<8;i++)frame(0,0,45*i,()=>{
    let w=r*.539
    panes(0,r+.07,b+.669,w,h-b-2.328,glass,14,i)
    B(0,r+.125,h-1.449,w+.198,.211,.302,sand,6)
    if(i%2===0)B(0,r+.083,.788,w*.799,.184,b-1.556,sky,14,.119)
   })
  })
 }
 // Ordinary wings share stone courses. Profiles select window rhythm, sill,
 // corner pieces and attic details separately for each group.
 function wallRow(l,h,b,n,i,p){
  const style=p.style||'lab',count=max(1,round((l-.91)/(p.gap||3.31)))
  const pitch=(h-b-.819)/n,slim=style==='slit',tall=style==='vertical'
  const skip=p.open?.[i]||0,stone=p.stone||bone,top=p.trim||cream
  if(style==='ribbon'){
   for(let j=0;j<n;j++){
    panes(0,.08,b+pitch*(j+.165),l-.842,pitch*.679,p.gl||glass,15,j+i)
    B(0,.165,b+pitch*j-.047,l+.063,.532,.253,top,6)
   }
  }
  line(count,l-1.059,(x,sp,k)=>{
   if(p.cornerReturn===i&&k===count-1)return
   const ww=min(sp*(slim?.391:style==='dorm'?.705:.653),3.57)
   let seed=k*.49+i
   if(abs(x)>skip+ww*.314||!skip){
    panes(x,.171,b*.191,ww*.922,b*.579,p.gl||glass,style==='dorm'?51:14,seed)
    if(l>8)B(x,.176,b*.191-.14,ww+.25,.411,.148,p.trim||sand,6)
   }
   if(tall){
    panes(x,.091,b+.413,ww,h-b-4.013,p.gl||glass,14,seed)
    B(x,.208,b+.394,.079,.13,h-b-3.785,iron)
    lancet(x,.026,h-3.113,ww,1.918,glass,.785,stone,3)
   }else if(style!=='ribbon'){
    for(let j=0;j<n;j++){
     let w=ww,styleId=style==='dorm'?51:style==='lab'?14:55
     let y=b+pitch*(j+.159)
     panes(x,.106,y,w,pitch*(slim?.731:.644),p.gl||glass,styleId,seed)
     if(p.sills||j===0&&sp>3.35)B(x,.169,y-.139,w+.285,.413,.146,top,6)
    }
   }
   if(p.piers&&k>0&&k%p.piers===0){
    let u=x-sp*.5
    B(u,.12,b,.432,.542,h-b-.634,top,12)
    B(u,.156,h-1.084,.644,.691,.324,sand,6)
   }
  })
  for(let s of pair)B(s*(l*.5-.436),.058,b,.71,.381,h-b-.627,top,12)
  if(p.bands)for(let j=1;j<n;j++)B(0,.16,b+j*pitch-.048,l+.252,.36,.124,top,6)
 }
 function mass(w,d,h,b,p={}){
  let stone=p.stone||bone,plinth=p.base||bronze,trim=p.trim||cream
  let cut=p.recess||0
  B(-cut*.5,0,0,w+.153-cut,d+.156,b,plinth,12)
  B(0,0,b-.335,w+.53,d+.539,.345,p.belt||sand,6)
  B(0,0,b,w,d,h-b-.318,stone,p.finish||12)
  B(-cut*.5,0,.087,w+.322-cut,d+.324,.357,tint(plinth,.777),12)
  cover(0,0,w+.38,d+.38)
  parapet(w,d,h,trim,p.deck,p.bare)
 }
 function wing(w,d,h,b,n,p={}){
  mass(w,d,h,b,p)
  sides(w,d,(l,i)=>wallRow(l,h,b,n,i,p),p.mask??15)
  if(p.plant){
   attic(w*.281,0,h+.123,min(6,w*.28),min(d*.49,4.562),2.067,p.stone)
   condenser(-w*.246,0,h+.137,min(5,max(1,Math.floor(w/5))))
  }
 }
 function bridge(x,z,u,v,w,y=4.4,h=3.5,c=cream){
  between(x,z,u,v,L=>{
   B(0,0,y,L,w,.373,c,6)
   B(0,0,y+.36,L,w-.313,h-.625,sky,14,.825)
   B(0,0,y+h-.313,L,w+.124,.317,c,6)
   const n=max(2,round(L/6))
   line(n,L,(a,b,j)=>{
    B(a,0,y,.278,w+.092,h,c)
    if(j%2===0)post(a,0,.53,0,y,c,sand)
   })
  })
 }
 function place(id,x,z,a,view,draw){
  own(id,()=>{
   by[id].view=view
   frame(x,z,a,draw)
  })
 }
 // 二叉。以门廊弧线的内侧切线为基准，前后四翼各自绕翼根展开。
 place('cross2',1142.45,358.41,-7,[1145.314,381.735,1143.352,365.755],()=>{
  const h=25.92,b=5.36,ash=0x8a6350,stone=0xf2e6d3,tan=0xcca780
  // The street level has a single deep reveal below each pair of
  // offices. The narrower paired sashes continue on the courtyard side.
  function southWindow(x,j,s){
   const dark=0x383638,trim=0x817063,bronze=0x4f4944
   const n=noise(j,s,.718),light=n>.75?.68:.125+.237*n
   B(x,.142,.067,5.559,.144,4.976,tint(0x796359,.958+n*.079),12)
   B(x,.221,.62,3.758,.121,3.937,0x655448,12)
   B(x,.276,.783,3.048,.099,3.294,dark)
   B(x,.332,.876,2.842,.027,3.111,n<.4?0x486071:0x526b79,3,light)
   for(let k of pair){
    B(x+k*1.689,.315,.728,.34,.237,3.663,trim,12)
    B(x+k*1.496,.384,.826,.072,.148,3.21,bronze,6)
    B(x+k*1.95,.229,.455,.13,.126,4.134,0x705d53,12)
    B(x+k*.836,.359,.871,.058,.061,3.115,dark,6)
   }
   for(let y of [2.859,3.56])B(x,.367,y,2.914,.067,.069,dark,6)
   B(x,.33,4.041,3.124,.188,.064,0x54463d,6)
   B(x,.346,4.106,3.718,.211,.303,trim,12)
   B(x,.334,.759,3.224,.397,.098,0x9a8472,6)
   B(x,.291,.696,3.357,.312,.064,0x5f514a)
  }
  // Tall narrow sashes return around the chamfer. On the attic storey
  // the paired lights give way to three slits and a round mullioned eye.
  function slit(x,z,y,w,h,key){
   B(x,z,y,w,.089,h,0x423c3b)
   B(x,z+.05,y+.058,w-.091,.026,h-.111,0x5c7585,3,.17+.354*noise(x,y,key))
   B(x,z+.066,y+h*.71,w-.035,.038,.052,0x393539,6)
   if(h>2.5)B(x,z+.067,y+h*.287,w-.034,.036,.054,0x373638,6)
  }
  function endSashes(s){
   slit(0,1.159,.326,.696,4.132,s)
   for(let j=0;j<5;j++)slit(0,1.169,b+.245+j*3.251,.61,2.744,j+s)
   for(const [y,w,d,h,c] of [[4.914,3.334,2.296,.106,0x584940],[5.02,3.39,2.362,.194,0x917b6c],
    [5.214,3.469,2.401,.156,0x7c6759],[21.651,3.359,2.332,.153,0xa79177],
    [21.804,3.494,2.483,.274,stone],[22.077,3.568,2.526,.094,cream],[25.229,3.421,2.355,.123,0xbda98f]])
    B(0,0,y,w,d,h,c,6)
   eye(0,1.179,23.67,.544,0x7192a7,0x574c45)
   for(let v of pair)B(1.36*v,1.129,b+.02,.124,.073,16.227,0xe2d2ba,12)
  }
  function doubleBays(s,inside,street=false){
   const f=inside?0xe2dacc:stone
   for(let j=-2;j<=2;j++){
    let u=j*5.584-s*1.095
    B(u,.031,b+.174,5.415,.259,20.029,f,12)
    for(let v of pair){
     let x=u+1.248*v
     for(let row=0;row<5;row++){
      let y=b+.556+3.251*row
      panes(x,.238,y,1.886,2.223,glass,55,j*7+v)
      B(x,.281,y-.189,2.121,.379,.184,cream,6)
     }
     if(!street){
      B(x,.284,.91,1.805,.232,3.518,0x4d6876,14,noise(x,1))
      B(x,.356,.772,2.105,.41,.147,tan,6)
     }
    }
    if(street)southWindow(u,j,s)
    B(u+2.785,.095,b,.343,.632,h-b-.536,cream,12)
    B(u,.259,21.851,5.474,.483,.226,tan,6)
    lancet(u,.149,22.672,3.976,2.034,glass,1.002,cream,4)
   }
   let u=14.675*s
   if(street){
    for(let i=0;i<5;i++)for(let v of pair)slit(u+v*.525,.111,b+.245+3.251*i,.479,2.744,i)
    for(let v of [-1,0,1])slit(u+.809*v,.119,22.619,.427,2.202,v)
    B(u,.129,21.652,3.582,.404,.148,0xa79177,6)
    B(u,.162,21.801,3.684,.416,.317,stone,6)
    B(u,.182,.636,.791,.158,3.764,0x4a403b)
    B(u,.276,.69,.628,.061,3.618,glass,3,.203)
    for(let y of [2.759,3.63])B(u,.318,y,.696,.068,.051,0x473f39,6)
    for(let [y,h,d,c] of [[4.914,.106,.404,0x584940],[5.02,.194,.478,0x917b6c],[5.214,.156,.514,0x7c6759]])
     B(0,.231,y,33.688,d,h,c,6)
   }else{
    for(let i=0;i<6;i++)panes(u,.22,6.126+i*3.177,1.396,2.326,glass,55,i)
    B(u,.277,.76,1.623,.163,3.411,glass,14,.222)
    B(u,.162,5.2,3.271,.366,.153,tan,6)
   }
  }
  for(let rear of [false,true])frame(0,rear?-37.019:0,rear?180:0,()=>{
   for(let s of pair)frame(s*17.43,.51,(rear?-1:1)*s*8.018,()=>{
    frame(s*16.905,0,0,()=>{
     mass(33.81,14.031,h-.034,b,{base:ash,stone,deck:0xa6b0ab,recess:!rear&&s<0?1.085:0})
     frame(0,7.015,0,()=>doubleBays(s,false,!rear))
     frame(0,-7.015,180,()=>doubleBays(-s,true))
     frame(s*16.905,0,-90*s,()=>{
      for(let v of pair){
       for(let j=0;j<6;j++)panes(v*4.631,.154,b+.59+j*3.187,1.662,2.196,glass,55,v)
       panes(v*4.631,.185,1,1.873,3.35,0x435766,55,v)
       post(v*2.456,.432,.685,0,h,stone,cream)
      }
      lancet(0,.312,b+.583,3.64,18.52,sky,1.861,cream)
      panes(0,.275,.897,3.008,3.326,glass,51)
      for(let j=0;j<5;j++)B(0,.602,b+3.36+j*3.013,3.826,.275,.33,slate)
     })
     for(let k of pair){
      B(0,k*1.341,h+.161,29.348,1.598,.447,0xd7d9cb,6)
      B(0,k*1.341,h+.593,29.096,1.338,.208,0x7097a5,31)
      B(0,k*5.981,h+.252,31.412,.126,.29,steel,6)
      line(11,30.68,(u)=>B(u,k*5.98,h+.135,.14,.138,.552,iron))
     }
     frame(s*17.214,6.225,-s*45,()=>{
      B(0,0,0,3.251,2.244,b,ash,12)
      B(0,0,b,3.26,2.238,h-b,stone,12)
      if(!rear)endSashes(s)
      else for(let j=0;j<6;j++)panes(0,1.206,6.141+j*3.177,1.513,2.227,glass,14,j)
      B(0,0,h-.314,3.685,2.501,.593,cream,6)
      if(rear)B(0,0,b-.264,3.699,2.362,.29,tan,6)
     })
    })
   })
  })
  // Side wings flank the atrium. The west vestibule at z=-8.23 is recessed
  // for the cat shelter, pipes and scooters by the original service entrance.
  for(let s of pair){
   frame(s*11.956,-18.402,0,()=>{
    if(s<0){
     B(-3.141,0,b,4.705,26.52,16.872-b,stone,12)
     B(0,0,16.872,10.988,26.52,h-16.872,stone,12)
    }
    else{
     B(0,0,b,10.988,26.52,12.95-b,stone,12)
     B(0,0,16.774,10.988,26.52,h-16.774,stone,12)
     B(5.341,0,12.95,.306,26.52,3.824,stone,12)
     B(0,-11.329,12.95,10.988,3.862,3.824,stone,12)
     B(0,11.591,12.95,10.988,3.338,3.824,stone,12)
    }
    if(s===1)B(0,0,0,10.988,26.52,b,ash,12)
    else{
     B(-.912,0,0,.556,26.52,b,ash,12)
     B(-3.337,-2.412,0,4.31,21.709,b,ash,12)
     // The entire west doorway and its low pavement belong to westcourt.js.
    }
    parapet(10.988,26.52,h+.067,cream,0x98a6a5)
    frame(5.494*s,0,-90*s,()=>{
     line(8,25.921,(u,p,k)=>{
      if(s>0||k<6)panes(u,.113,.823,1.514,3.479,glass,55,k)
      for(let j=0;j<6;j++)panes(u,.15,b+.613+j*3.151,1.625,2.202,glass,55,k)
     })
     B(0,.13,b-.093,26.563,.612,.197,sand,6)
    })
    cover(0,0,10.988,26.52)
    for(let t of pair)attic(s*1.49,t*10.062,h+.214,3.488,4.091,1.924,stone)
    frame(s*1.478,0,90,()=>condenser(0,0,h+.244))
   })
  }
  frame(0,-36.597,180,()=>{
   wing(35.733,13.711,h-.094,b,6,{base:ash,mask:5,piers:2,open:[4.02]})
   frame(0,6.852,0,()=>{
    B(0,.243,0,9.286,.682,25.993,stone,12)
    lancet(0,.629,b+.262,3.386,17.313,sky,1.755,cream)
    door(0,.591,4.86)
    canopy(0,.69,9.797,4.172)
    for(let s of pair)for(let t of [2.654,3.663])for(let j=0;j<6;j++)
     panes(s*t,.729,6.086+j*3.256,.516,2.145,glass,28,t)
   })
   for(let s of pair)attic(s*12.5,0,h+.204,5.245,7.17,1.537,stone)
  })
  // Open main passage under the raised front block.
  B(0,0,6.44,35.799,14,h-6.44,stone,12)
  parapet(35.799,14,h+.025,cream,0xa0aaa7)
  const granite=0x9c8170,drip=0x645149,mould=0xb59b84,bronzed=0x403c38
  for(let s of pair){
   B(9.902*s,.768,0,6.936,12.464,6.44,ash,12)
   if(s>0)B(15.565,.741,0,4.666,12.566,6.44,ash,12)
   else{
    B(-13.712,.741,0,.964,12.566,6.44,ash,12)
    B(-16.041,2.966,0,3.714,8.116,6.44,ash,12)
   }
   cover(11.876*s,0,12.044,14)
   B(6.488*s,.656,.2,.115,12.67,5.675,0xd9bd91,12)
   frame(s*15.169,8.606,0,()=>{
    mass(6.72,3.883,28.045,6.47,{base:ash,stone,deck:0x7b8a92})
    // The projecting ends have triple sashes and a smaller semicircular head.
    B(0,2.009,6.475,5.911,.154,18.832,0xe4d5bd,12)
    for(let v of pair){
     B(v*3.136,2.138,6.454,.372,.424,21.374,cream,12)
     B(v*2.859,2.196,6.451,.108,.34,19.147,0xcbbca9,6)
     for(let y of [25.317,27.1,27.629])B(v*3.145,2.241,y,.522,.361,.178,bone,6)
    }
    for(let j=0;j<5;j++)researchBay(2.164,8.433+3.623*j,2.288,2.956,.536,j,s)
    fanlight(2.154,25.617,26.389,.805,8)
    for(let j of [-1,0,1]){
     let u=j*1.276
     B(u,2.147,.734,1.112,.135,3.583,0x352f30)
     B(u,2.226,.79,1.022,.038,3.462,0x536578,3,.213)
     for(let y of [1.316,3.667])B(u,2.279,y,1.096,.08,.06,ink)
    }
    for(let v of pair){
     let x=v*2.598
     B(x,2.231,.194,.862,.445,4.401,0x725b50,12)
     B(x,2.472,.443,.672,.071,3.879,0x604942,12)
     for(let f of pair)B(x+f*.333,2.528,.407,.061,.076,3.961,0x917664,6)
     for(let y of [.399,4.282])B(x,2.525,y,.724,.069,.078,0x947968,6)
     for(let k=0;k<3;k++)quatrefoil(x,2.518,1.199+k*1.171,.193,0x8e7464)
    }
    B(0,2.212,4.593,6.938,.539,1.688,0x74594d,12)
    // Narrow clerestory slots in the two flanking tower heads.
    for(const x of [-1.617,-.539,.539,1.617]){
     B(x,2.491,4.853,.417,.068,1.096,0x3e3835)
     B(x,2.532,4.911,.273,.021,.968,0x566875,3,.284)
     B(x,2.563,4.815,.479,.124,.084,0x917a6a,6)
    }
    B(0,2.487,5.958,5.165,.142,.106,0x58463c,6)
    B(0,2.319,4.557,7.013,.451,.133,coffee,6)
    B(0,2.309,6.132,6.981,.531,.053,0x584643,6)
    B(0,2.342,6.29,7.044,.637,.226,0xb29a82,6)
    B(0,2.159,25.184,6.717,.429,.206,bone,6)
    if(s===1){
     B(-2.594,2.628,1.594,.34,.059,1.699,0x413e3f,6)
     lettering(-2.594,2.694,2.449,'二号交叉学科楼',1.541,.217,0xffdfaa,true)
    }
   })
  }
  // South portico. The inner glazing and outer granite follow concentric
  // curves. The seven spans have eight detached fluted piers in front.
  const xs=[-11.72,-8.71,-5.7,-2.689,2.689,5.7,8.71,11.72]
  function risePoint(x,v){
   let a=atan2(.0242*x,1)
   return [x-v*sin(a),7.042+.0121*x*x+v*cos(a)]
  }
  function chord(i,v,fn){
   between(...risePoint(xs[i],v),...risePoint(xs[i+1],v),fn)
  }
  function shaft(x,i){
   frame(...risePoint(x,1.806),atan2(.0242*x,1)/D,()=>{
    function turn(y,h,w,c){
     B(0,0,y,w,.48*w,h,c,6)
     B(0,0,y,.48*w,w,h,c,6)
     B(0,0,y,w*.788,w*.788,h,c,6)
    }
    turn(.101,.129,.738,0x7a6458)
    turn(.23,.212,.693,0x887162)
    turn(.442,.049,.641,drip)
    turn(.491,.058,.71,mould)
    turn(.549,4.671,.596,i%2?0x947966:0x997f6b)
    for(let j=-3;j<=3;j++){
     const u=j*.081,z=abs(j)<2?.303:abs(j)<3?.242:.152
     B(u,z,.578,.032,.039,4.587,0x715949,6)
     B(u+.021,z+.004,.578,.015,.048,4.587,0xb49a82,6)
    }
    for(let j=1;j<=4;j++)turn(.522+j*.938,.017,.629,0x796455)
    turn(5.22,.082,.658,granite)
    turn(5.302,.052,.645,drip)
    turn(5.354,.062,.734,mould)
    turn(5.416,.123,.72,granite)
    turn(5.539,.133,.8,0xa98e79)
    turn(5.672,.06,.755,drip)
    B(0,-.777,.145,.379,1.338,5.493,0x736057,12)
    for(let s of pair)B(s*.207,-.77,.161,.068,1.286,4.197,0x8a7061,6)
   })
  }
  function arcade(w,mid){
   // Pixel steps sample the actual segment of a circle, not a half ellipse.
   const spring=4.337,lift=mid?.839:.552,r=w*.5-.374
   const radius=(r*r+lift*lift)/(2*lift),crown=spring+lift
   line(mid?39:21,2*r,(x,dx)=>{
    const y=crown-radius+sqrt(radius*radius-x*x)
    B(x,-.503,y,dx+.002,1.266,5.748-y,granite)
    // Continuous pale leading edge at the tread where the curve steepens.
    const edge=max(0,abs(x)-dx)
    const lap=max(.086,crown-radius+sqrt(radius*radius-edge*edge)-y+.019)
    B(x,.18,y-.012,dx+.002,.116,lap,mould,6)
    B(x,.172,y+lap-.012,dx+.002,.077,.03,drip,6)
    B(x,-1.124,y-.023,dx+.002,.152,.053,0x735f52,6)
   })
   for(let s of pair){
    const x=s*(r+.187)
    B(x,-.51,spring,.381,1.269,5.748-spring,granite)
    B(x,-.438,4.312,.403,1.342,.079,mould,6)
    B(x,-.451,4.266,.374,1.308,.046,drip,6)
   }
   for(let j=0;j<3;j++)B(0,.219,crown-.015+j*.136,.254+.051*j,.181,.137,0x917866,6)
   B(0,.24,crown+.393,.412,.225,.056,mould,6)
   B(0,.229,crown+.449,.423,.215,.039,granite)
   B(0,-.589,crown-.055,.242,.234,.069,0x463932,6)
   B(0,-.589,crown-.077,.15,.163,.029,0xffedc1,4)
   for(const [y,d,h,c] of [[5.707,.412,.051,drip],[5.758,.44,.273,0x9c8271],[6.031,.404,.041,drip],
    [6.072,.441,.269,0x9d8374],[6.341,.434,.026,0x765f53],[6.367,.448,.217,0xad9381],[6.584,.469,.087,mould]])
    B(0,d-1.22,y,w+.075,2.44,h,c,6)
   const divisions=mid?6:3
   for(let j=1;j<divisions;j++)B(w*(j/divisions-.5),.432,5.773,.017,.051,.796,0x705e54)
  }
  function glazing(w,i){
   const mid=i===3,xsash=mid?[-1.336,0,1.336]:[-.593,.593]
   B(0,-.009,3.902,w+.037,.109,1.962,mid?0x93b1c4:0x91a9bc,3,.248)
   B(0,.011,3.234,w+.034,.196,.692,0x866e60,12)
   B(0,.094,3.236,w+.029,.107,.05,drip,6)
   B(0,.094,3.907,w+.029,.107,.038,mould,6)
   const n=mid?5:3
   for(let j=1;j<n;j++)B(w*(j/n-.5),.11,3.306,.017,.035,.591,drip)
   for(const x of xsash)B(x,.07,3.945,.041,.056,1.341,bronzed)
   if(mid)B(0,.07,4.634,w,.073,.049,bronzed)
   for(const s of pair){
    B(s*(w*.5-.063),.079,.127,.113,.181,3.939,drip,6)
    B(s*(w*.5-.063),.181,.159,.046,.034,3.83,mould,6)
   }
   if(!mid){
    // Cool sky over a continuous dark transom and reflected lawn.
    B(0,-.051,.146,w-.135,.159,3.086,i%3===1?0x405258:0x4c5e64,3,.134+i*.025)
    // Step the far tree line and the lawn into the dark glass, behind
    // the real mullions. Keep the lighter band at the same height per bay.
    B(0,.042,.255,w-.197,.021,.747,0x39423e,3,.086)
    B(0,.042,1.002,w-.197,.021,.403,0x516743,3,.103)
    B(0,.042,1.405,w-.197,.021,.062,0x718074,3,.169)
    const crown=[.267,-.343,.105,0,-.201,.329,-.487][i],stem=crown+.093
    B(stem,.064,1.092,.121,.024,1.069,0x343a35)
    B(crown,.059,1.789,1.217+.244*noise(i,.623),.018,.49,0x2b3e38,3,.142)
    B(crown+.217,.064,1.567,1.289,.022,.359,0x2d4039,3,.176)
    line(9,w-.228,(u,dx,j)=>{
     const level=noise(j,i,.51),y=2.387-.54*abs(u-crown)+.445*level
     B(u,.055,1.42,dx,.013,y-1.42,tint(0x30443a,.786+.29*level),3,.095)
     if(level>.38)B(u+.034,.067,y-.153,.153,.011,.257,0x344b3f,3,.174)
    })
    for(const x of [-.861,.21,.787])B(x,.046,2.796,.277,.019,.083,0x69777c,3,.21)
    for(let u of xsash)B(u,.082,.223,.043,.066,2.985,bronzed)
    for(const [y,h] of [[.167,.112],[2.134,.076],[2.72,.066],[3.181,.065]])
     B(0,.082,y,w-.066,.096,h,bronzed)
    B(0,.123,.954,w-.187,.03,.077,0x9acfc6,6)
    B(0,.123,.926,w-.185,.031,.024,0x548887,6)
   }else{
    // The two fixed lights are recessed. The moving leaves slide in a
    // separate plane and leave a 2.31 m opening onto the atrium floor.
    B(0,0,2.24,w-.189,.08,.864,0x5a706d,3,.21)
    B(0,.055,3.097,w+.029,.244,.154,bronzed,6)
    B(0,.065,2.193,w-.174,.188,.094,bronzed,6)
    B(0,.128,2.699,w-.212,.062,.054,bronzed)
    for(let x of xsash)B(x,.134,2.23,.042,.076,.899,bronzed)
    for(let s of pair){
     B(s*1.837,.006,.146,1.261,.073,2.073,0x5e706e,3,.211)
     B(s*1.837,.061,1.026,1.21,.017,.38,0x536647,3,.28)
     B(s*2.18,.073,1.189,.065,.015,.851,0x39423c)
     for(let j=0;j<4;j++){
      const t=noise(j,s,.57)
      B((2.318-j*.298)*s,.061,1.379+t*.441,.294,.019,.839-t*.441,0x384842,3,.27)
     }
     B(s*1.837,.058,.147,1.282,.112,.131,bronzed,6)
     B(s*1.837,.097,.956,1.26,.022,.076,0x93c5be,6)
     B(s*2.493,.063,.144,.083,.156,2.912,drip)
     B(s*1.196,.091,.144,.077,.147,2.107,bronzed,6)
     B(s*1.163,.137,.16,.026,.061,2.029,0xb0a496)
     B(s*.893,.131,2.137,.317,.138,.06,steel,6)
    }
    jwPairOfDoors(0,.347,.152,2.312,2.093,0x516569)
   }
  }
  function researchBay(z,y,w,h,flank,j,s){
   const u=w*.5+.184,lit=noise(j,s,.407)
   B(0,z,y-h*.5-.043,w+.102,.108,h+.086,0x323639)
   const fabric=lit>.43,variant=lit*.575+.058
   B(0,z+.061,y-h*.5,w,.046,h,fabric?0x758592:0x536170,3,variant)
   if(fabric){
    const lower=y-h*(.423-.23*noise(s,j,.33))
    const n=w>1.55?7:5
    line(n,w*.912,(x,dx,k)=>{
     const shade=noise(k,s,j)
     B(x,z+.102,lower,dx*(.36+.26*shade),.044,y+.463*h-lower,tint(0x95a1a7,.936+.099*shade),3,variant)
    })
    B(0,z+.096,lower-.044,w*.965,.032,.051,0x6a7785,3,variant)
   }
   B(0,z+.142,y+h*.227,w,.076,.062,0x3b444a,6)
   for(const k of pair){
    B(k*u,z+.086,y-h*.5-.158,.216,.231,h+.316,cream,6)
    B(k*(u+.138+flank*.5),z-.022,y-h*.5,flank,.103,h,0x334d65,3,.17)
   }
   B(0,z+.052,y-h*.5-.151,w+.966+flank*2,.355,.122,0xccb79f,6)
   for(let p of pair)B(p*(u+.273),z+.101,y-h*.5-.234,.17,.226,.091,0xc4af96)
  }
  function fanlight(z,bottom,spring,r,n){
   const hh=spring-bottom
   B(0,z,bottom,2*r,.062,hh,0x7f9bb4,3,.34)
   // The stepped frame and three muntins continue into the semicircle.
   for(let j=0;j<n;j++){
    const y=spring+r*j/n,half=r*sqrt(1-((j+.5)/n)**2)
    B(0,z,y,2*half,.062,r/n,0x8caac2,3,.32)
    for(let s of pair){
     B(s*(half+.044),z+.043,y,.092,.103,r/n,bronzed,6)
     B(s*(half+.217),z+.076,y,.267,.248,r/n,bone,6)
    }
   }
   for(let s of pair){
    B(s*(r+.044),z+.043,bottom,.091,.103,hh,bronzed,6)
    B(s*(r+.217),z+.076,bottom,.27,.246,hh,bone,6)
   }
   for(let i=-1;i<=1;i++){
    const x=i*r*.592,y=spring+sqrt(r*r-x*x)
    B(x,z+.068,bottom,.047,.06,y-bottom,bronzed)
   }
   for(let v of [-.246,.288])B(0,z+.066,spring+v*r,2*r*sqrt(1-max(0,v)**2),.064,.054,bronzed)
   B(0,z+.079,spring+r-.064,r*1.107,.24,.197,bone,6)
   B(0,z+.14,spring+r+.112,.286,.291,.359,cream,6)
   B(0,z+.159,spring+r+.466,.37,.312,.101,bone,6)
  }
  function quatrefoil(x,z,y,r,c){
   B(x,z,y-r*.803,r*1.6,.042,r*1.606,0x473931,6)
   for(const s of pair){
    B(x+s*.86*r,z+.021,y-r*.7,.22*r,.109,r*1.4,c,6)
    B(x,z+.021,y+(s*.86-.11)*r,r*1.402,.109,.22*r,c,6)
    B(x+r*.391*s,z+.062,y-r*.142,r*.432,.083,r*.284,c,6)
    B(x,z+.062,y+(s*.391-.216)*r,r*.284,.083,r*.432,c,6)
   }
   B(x,z+.101,y-.146*r,.293*r,.062,.293*r,bone,6)
  }
  function centralWindows(){
   for(let s of pair){
    B(2.521*s,.068,6.517,.262,.559,19.332,cream,12)
    for(let y of [6.691,24.177,25.72])B(2.521*s,.194,y,.44,.345,.243,0xd4c4ac,6)
   }
   const sw=[0x8da7af,0xa4b3b2,0x92a8b5,0x92a7af,0x8fa7b3]
   for(let j=0;j<5;j++){
    const y=8.086+j*3.164
    B(0,.044,y-1.301,3.086,.067,2.602,sw[j],3,j===1?.715:.268)
    for(const s of pair){
     B(s*1.541,.091,y-1.333,.055,.098,2.666,bronzed)
     B(s*.91,.102,y-1.309,.049,.067,2.618,bronzed)
     B(s*1.708,.133,y-1.582,.25,.247,3.164,0xeedfc3,6)
     B(s*2.112,.047,y-1.302,.492,.054,2.604,0x7897a7,3,j===3&&s===1?.725:.18)
     for(const t of pair){
      B(2.112*s+t*.246,.111,y-1.302,.036,.075,2.604,bronzed)
      B(2.112*s,.111,y+t*1.293-.023,.49,.076,.046,bronzed)
     }
     B(2.112*s,.109,y+.508,.49,.078,.045,bronzed)
     B(0,.103,y+1.306*s-.028,3.147,.087,.056,bronzed)
    }
    B(0,.105,y+.548,3.076,.071,.056,bronzed)
    B(0,.056,y+1.335,3.14,.191,.493,0xe3d0b7,6)
   }
   fanlight(.053,22.308,23.393,1.531,15)
   B(0,.077,25.586,5.628,.31,.282,bone,6)
   B(0,.066,25.882,5.857,.354,.099,0xbdab93,6)
   B(0,.099,26.022,5.955,.396,.223,bone,6)
  }
  for(let [i,x] of xs.entries()){
   shaft(x,i)
   if(i+1===xs.length)continue
   chord(i,1.806,w=>arcade(w,i===3))
   chord(i,.456,w=>{
    glazing(w,i)
    B(0,-2.038,6.29,w+.163,4.071,19.535,stone,12)
    if(i===3){centralWindows();return}
    for(let j=0;j<5;j++)researchBay(.067,8.078+j*3.164,1.142,j===4?2.652:2.482,.221,j,i)
    for(let s of pair){
     B(1.245*s,.134,6.469,.28,.328,17.483,cream,6)
     for(let y of [6.667,23.728,23.873])B(1.245*s,.136,y,.37,.395,.131,0xc6b49b,6)
    }
    quatrefoil(0,.13,23.265,.411,bone)
    B(0,.025,24.188,w+.102,.192,1.29,0xe9dac5,12)
    for(let y of [24.053,25.458])B(0,.125,y,w+.142,.384,.134,0xd1bfa9,6)
    B(0,.14,25.595,w+.165,.417,.113,bone,6)
   })
  }
  // The raised institute name belongs on the upper cornice, not over the arches.
  for(let s of pair){
   const cn=s<0,label=cn?'代谢与整合生物学研究院':'INSTITUTE OF METABOLISM AND INTEGRATIVE BIOLOGY'
   const size=cn?.662:.187
   line(label.length,8.186,(x,step,j)=>{
    if(label[j]===' ')return
    frame(...risePoint(x,.776),atan2(.0242*x,1)/D,()=>{
     sign(.019,-.061,24.833,label[j],size,size,coffee)
     sign(0,0,24.862,label[j],size,size,0xfff4d9,true)
    })
   },s*7.183)
  }
  B(0,8.588,.147,3.609,1.085,.031,0x544d46)
  for(let j=-16;j<=16;j++)B(j*.106,8.588,.178,.016,1.017,.007,0x837970)
  B(0,6.711,.028,24.141,9.041,.094,0xcbbda9,12,-.8)
  // Atrium. The floor, balcony and stair are made with the same solids used
  // for collision. Keep a full-height opening through the glass front.
  B(0,-12.614,.019,12.967,33.489,.119,0xf3e7d4,12,-.456)
  B(-9.603,-18.15,.019,6.245,22.635,.119,0xf3e7d4,12,-.456)
  B(0,-18.414,16.879,13.58,23.456,.474,0xb3c5bd,6)
  glassVault(0,-18.399,17.351,11.931,22.64,1.773,0x6facc1)
  B(-3.136,-29.475,.133,19.234,.41,16.756,0xf6eee3)
  // The display is mounted on the FRONT of the mezzanine, with the student
  // societies' freestanding letter blocks below it and an aisle on either side.
  frame(-2.493,-14.887,0,()=>{
   B(0,-.177,.117,10.334,.361,4.675,0xe1cfb7)
   B(0,.027,1.624,9.441,.159,2.631,0x605751,6)
   B(0,.134,1.688,9.313,.084,2.489,0x25242b,6)
   for(let [x,w,c,title,caption] of [[-3.324,3.224,0x8f2429,'TI HUB','信息与通信工程'],[-.602,2.223,0x283750,'I ♥ BME','生物医学工程'],[2.469,3.908,0x224164,'Hello World','复旦大学计算与智能创新学院']]){
    B(x,.434,.15,w,.335,.214,c,6)
    sign(x,.631,.257,caption,w*.841,.119,cream,true)
    sign(x,.488,.695,title,w*.896,.444,cream,true)
   }
   for(let [j,w] of [.074,.218,.369,.488].entries())B(4.599,.415,.44+j*.096,w,.127,.114,0xb82131,6)
   for(let t of pair)B(4.599+t*.127,.416,.814,.197,.121,.092,0xb82131,6)
  })
  for(let s of pair){
   frame(3.567*s,.326,0,()=>{
    for(let a of [0,45]){
     frame(0,0,a,()=>{
      B(0,0,.137,.983,.983,4.089,0xe7d5bc)
      B(0,0,.137,1.056,1.056,.121,0x6c6159,6)
      for(let j=1;j<5;j++)B(0,0,.119+.791*j,1.003,1.003,.014,0xb59f89)
     })
    }
    B(0,.559,3.866,.156,.201,.124,iron)
    B(0,.569,3.764,.146,.163,.119,ink)
    B(.839*s,0,.149,.427,.446,.076,0xc5892e,6)
    B(.839*s,0,.218,.375,.275,.508,0xe8ad36,6)
    sign(.839*s,.151,.497,'!',.238,.254,coffee)
   })
   B(5.283*s,3.317,.138,1.068,2.837,1.029,0xe9dfcc)
   B(5.283*s,3.317,1.162,1.111,2.926,.102,cream,6)
   B(5.276*s,3.804,1.263,.436,.214,.104,ink)
   B(5.397*s,3.481,1.377,.069,.554,.288,ink)
  }
  for(let s of pair){
   let side=s<0?-12.624:6.384
   B(side,-18.592,.05,.255,22.965,12.9,0xf8f1e6)
   for(let j=0;j<(s>0?3:5);j++)frame(side-s*.153,-27.107+4.238*j,s*90,()=>{
    door(0,.036,1.667,.143,2.624,0x644035,0x427184)
    B(0,.197,3.143,1.627,.273,.106,0xfffae8,4)
   })
   let x=s<0?-9.694:5.377,L=s===1?14.344:22.018
   B(x,-29.201+L/2,4.545,s<0?5.826:2.415,L,.467,cream,12,-.473)
   B(s*5.598,0,.139,.417,13.079,.034,bronze,6)
   for(let j=0;j<(s>0?2:4);j++){
    let t=-26.192+j*5.691
    B(side-.305*s,t,.118,.541,.679,4.371,bone,12)
    B(side-.431*s,t,3.712,.852,.853,.287,0xfff4d2,4)
   }
   B(s*5.36,-10.681,8.473,.609,.615,.185,0xfff4dd,4)
  }
  // Close the exposed back of the entrance ceiling at the stairwell.
  B(0,-7.025,4.266,12.983,.156,4.392,0xeee4d5,12)
  B(0,-7.123,4.253,12.86,.113,.19,0xc6b5a0,6)
  B(0,-7.103,4.436,12.931,.076,.101,cream,6)
  galleryFlight(5.16,-6.259,-14.857,.138,5.012,2.209,26,true)
  B(0,-23.274,.128,6.719,1.314,1.085,0x865d48,12)
  B(0,-23.274,1.187,6.993,1.576,.143,cream,6)
  for(let s of pair){
   B(s*2.451,-23.11,1.311,.969,.154,.575,iron,6)
   B(s*2.451,-23.005,1.363,.847,.096,.471,0x6295ba,3,.84)
  }
  for(let i=0;i<4;i++){
   B(-10.822,-22.231+i*2.571,.133,1.696,1.114,.588,i%2?0xe4a458:0x559e99,6)
   B(-11.531,-22.231+i*2.571,.648,.351,1.11,.55,0x386573,6)
   B(-9.536,-22.231+i*2.571,.138,.219,.239,.423,iron,6)
   B(-9.536,-22.231+i*2.571,.527,.89,.833,.137,bone,6)
  }
  frame(-11.514,-9.793,-90,()=>{
   B(0,-.163,.137,6.001,.671,4.443,0xe7daca,12)
   for(let s of pair){
    let x=s*1.819
    B(x,.179,.138,1.869,.138,2.783,0x574f48)
    for(let t of pair)B(x+t*.422,.278,.178,.821,.11,2.645,0x9d9d99,6)
    B(x,.156,2.941,.698,.165,.382,ink,6)
    sign(x,.265,3.131,'▲  1',.494,.181,brass,true)
    B(x-.897*s,.31,1.012,.118,.079,.457,steel)
    for(let h of [1.091,1.281])B(x-.897*s,.371,h,.069,.054,.071,cream,4)
   }
   sign(0,.218,2.792,'Poster',1.299,.279,ink)
   sign(0,.219,2.497,'海报展示栏',1.257,.178,ink)
   B(0,.212,.769,1.372,.137,1.496,steel)
   B(0,.296,.832,1.263,.053,1.368,cream,4)
   B(.284,.342,1.751,.584,.078,.412,0x537eae,6)
   for(let k=0;k<6;k++)B(-.022,.341,1.591-.116*k,1.047-.051*k,.054,.034,0x637f93)
  })
  frame(0,5.798,180,()=>board(0,.067,3.241,'←  安全出口  EXIT',2.341,.433,0x266448,cream))
  crossGalleries()
 })
 place('carbon',1200.9376,370.1658,-47,[1203.961,373.012,1200.938,370.166],()=>{
  B(0,0,.019,1.63,1.411,.133,slate,6)
  B(0,0,.14,1.121,1.031,.714,0x28323a,12)
  sign(0,.553,.513,'碳硅之舞',1.066,.245,brass)
  const key=[[0,.897,-.031],[-.301,.947,.062],[-.521,1.169,.129],[-.609,1.478,.192],[-.584,1.844,.217],[-.383,2.159,.152],[-.062,2.397,.014],[.314,2.594,-.183],[.516,2.875,-.289],[.411,3.129,-.197],[.131,3.206,.018],[-.261,3.073,.156],[-.555,2.814,.289],[-.614,2.545,.393],[-.484,2.241,.398],[-.275,2.072,.353],[.013,2.035,.261],[.183,2.142,.128],[.081,2.244,-.043],[-.159,2.143,-.266],[-.328,1.947,-.407],[-.188,1.806,-.444],[.154,1.643,-.353],[.472,1.491,-.241],[.607,1.277,-.114],[.516,1.023,.056],[.292,.921,.014]]
  for(let j=0;j<key.length;j++){
   let [x,y,z]=key[j],[u,h,v]=key[(j+1)%key.length]
   for(let k=0;k<4;k++){
    let t=k*.25,size=j<3||j>23?.239:.166
    let c=[0x8fb0bc,0xcce3de,0xb0cbcd,0xeff0de][(j+1)%4]
    B(x+(u-x)*t,z+(v-z)*t,y+(h-y)*t-size/2,size,size,size,c,6)
   }
  }
  cover(0,0,1.6,1.478)
 })
 // 一号交叉学科楼。两条折线分别向北草坪与南回车场展开。
 place('cross1',1156.137,516.823,-7.073,[1151.451,478.937,1153.511,495.681],()=>{
  const h=21.612,b=4.638,stone=0xf3e9d7
  // Interdisciplinary I. The twin lanterns flank a square roof light.
  // The far pair of stair cores have smaller unbraced wells.
  const granite=0xe3d9ca,ashlar=0xf6ede2,sash=0x324050,lightGlass=0x43627a
  function point(x,z,y){
   const [u,v]=dot(x,z)
   return [u,Y+y,v]
  }
  function crossHip(y,r,d,R,D,rise,n=4,bars=0){
   const top=y+rise,tan=Math.tan(PI/n)
   for(let i=0;i<n;i++)frame(0,0,i*360/n,()=>{
    const front=n===8||i%2===0
    const v=front?d:r,u=front?r:d,V=front?D:R,U=front?R:D
    const l=hypot(v-V,rise),N=[bb*rise/l,(v-V)/l,aa*rise/l]
    // Pitch and taper meet at the exact hip lines, including the eight
    // equal facets of the corner roofs. The top is deliberately hollow.
    const foot=u*tan,head=U*tan
    face([point(-foot,v,y),point(foot,v,y),point(head,V,top),point(-head,V,top)],N,i%2?0x56545b:0x54525a,5)
    B(0,V-.046,y-.037,2*head,.156,rise+.055,0xbbac98,12)
    B(0,V,top-.017,2*head+.119,.218,.148,0x696670,6)
    B(0,V-.117,top-.044,2*head-.132,.064,.153,0xe3d4bd,6)
    B(0,v-.046,y-.02,2*foot,.169,.083,0x46444c,6)
    overheadBar(-foot,v,y,-head,V,top,.049,0x68656b)
   })
   if(bars)for(const t of bars===1?[0]:pair){
    B(t*.983,0,top-.326,.163,2*D-.206,.286,cream,6)
    B(0,t*.972,top-.361,2*R-.198,.157,.312,pale,6)
   }
  }
  // Vault infill and soffit use exactly the same elliptical chords.
  // Draw the individual cut stones on both outside faces of the barrel.
  function crossVault(depth,r,rise,span,top){
   const y=3.594,n=20,v=depth/2,x=(span+r)*.5
   B(0,0,y+rise,2*span,depth,top-y-rise,ashlar,12)
   for(const t of pair){
    B(t*x,0,0,span-r,depth,y+rise,ashlar,12)
    B(t*(r+.047),0,.172,.124,depth-.036,y-.195,0xd6cec4,12)
    B(t*(r+.319),0,y-.208,.827,depth+.224,.214,granite,6)
    B(t*(r+.337),0,y-.043,.956,depth+.282,.105,pale,6)
   }
   for(let j=0;j<n;j++){
    const a=PI*(j/n-.5),b=PI*((j+1)/n-.5)
    const x0=r*sin(a),x1=r*sin(b),h0=y+rise*cos(a),h1=y+rise*cos(b)
    const angle=atan2(h1-h0,x1-x0),len=hypot(x1-x0,h1-h0)
    B((x0+x1)/2,0,(h0+h1)/2-.019,len+.028,depth+.111,.096,tint(0xc9c1b8,j%2?.995:1.016),overheadSteel,angle)
    for(const s of pair){
     const N=[s*bb,0,s*aa],out=(points,col,k=6)=>face(s>0?points:points.reverse(),N,col,k)
     const p=(a,w,h)=>point((r+w)*sin(a),s*(v+h),y+(rise+w)*cos(a))
     out([p(a,0,0),p(b,0,0),point(x1,s*v,y+rise),point(x0,s*v,y+rise)],ashlar,12)
     const band=(lo,hi,col,u=a,v=b)=>out([p(u,lo,.055),p(v,lo,.055),p(v,hi,.055),p(u,hi,.055)],col)
     band(0,.137,granite)
     band(.137,.155,0x978d81)
     band(.155,.549,j%4<2?stone:ashlar,a,j%2?b-.007:b)
     if(j%2)band(.155,.549,0x998d83,b-.007,b)
     band(.549,.571,0x958a80)
    }
   }
   for(const s of pair){
    B(0,s*(v-.526),y+rise-.122,1.488,.361,.087,iron,6)
    B(0,s*(v-.526),y+rise-.141,1.379,.264,.032,glow,4)
    for(let i=0;i<4;i++)B(0,s*(v+.094),y+rise-.058+i*.145,.432+i*.072,.128,.146,granite,6)
    B(0,s*(v+.094),y+rise+.514,.732,.219,.079,pale,6)
   }
  }
  function crossWindow(x,z,y,w,H,j){
   const r=w/2,h=H-r,lit=.32+.421*noise(j,x)
   B(x,z+.044,y,w+.15,.151,h+.054,ink,6)
   B(x,z+.129,y+.051,w,.046,h-.042,lightGlass,3,lit)
   crossRound(x,z+.179,y+h,r,.135,true,lit)
   B(x,z+.118,y+h-.08,w+.216,.073,.098,sash,6)
   for(const t of pair)B(x+t*(r+.068),z+.139,y,.141,.197,h+.014,stone,6)
   for(const t of (j?[0]:pair))B(x+t*.315,z+.166,y,.048,.072,H-.014-abs(t)*.068,sash,6)
   for(let i=1;i<=3;i++)B(x,z+.174,y+h*i/3,w+.026,.072,.049,sash,6)
   B(x,z+.133,y-.145,w+.398,.356,.174,cream,6)
  }
  // Raised masonry rings on the towers, and the matching half-rings
  // above the three upper lights. Share edges with the glass.
  function crossRound(x,z,y,r,k,half=false,lit=0){
   const N=[bb,0,aa],R=r+k+.019
   if(half)B(x,z-.078,y,2*r,.109,r,lightGlass,3,lit)
   const p=(a,d)=>point(x+d*sin(a),z,y+d*cos(a))
   const middle=point(x,z,y)
   for(let j=0;j<(half?10:20);j++){
    const a=PI*(j/10-.5),b=a+PI/10
    const band=(u,w,color)=>face([p(a,u),p(b,u),p(b,w),p(a,w)],N,color,6)
    // Use one lit pane behind a stone spandrel, so the whole opening
    // follows the same day/night cycle as the rectangular sash below.
    if(half){
     // Combine each thin keystone tip with its neighbour. The outer
     // arris and inner arc meet at the crown, with no zero-area face.
     const above=t=>point(x+R*sin(t),z,y+R)
     if(j===3)face([p(b,R),p(0,R),above(a),p(a,R)],N,ashlar,12)
     else if(j===6)face([p(a,R),p(b,R),above(b),p(0,R)],N,ashlar,12)
     else if(j!==4&&j!==5)face([p(a,R),p(b,R),above(b),above(a)],N,ashlar,12)
    }else if(!(j%2))face([middle,p(b+PI/10,r),p(b,r),p(a,r)],N,0x304d5c,6)
    band(r,r+.039,sash)
    band(r+.039,r+k,granite)
    band(r+k,r+k+.019,0xb1a492)
   }
   if(!half){
    B(x,z-.048,y-r*.793,r*1.587,.091,r*1.586,ink,6)
    B(x,z+.018,y-.04,r*2,.041,.08,0x263746,6)
    B(x,z+.017,y-r,.061,.045,r*2,0x263746,6)
   }
  }
  // Smooth octagonal shafts. The solid rectangular core is inscribed
  // and is the only part that needs an obstacle for the walker.
  function crossShaft(x,z,y,r,h){
   B(x,z,y,r*1.286,r*1.286,h,stone,12)
   const p=a=>[x+r*sin(a),z+r*cos(a)]
   for(let i=0;i<8;i++){
    const a=PI*i/4,[u,v]=p(a+PI/8),[s,t]=p(a-PI/8)
    face([point(s,t,y),point(u,v,y),point(u,v,y+h),point(s,t,y+h)],[sin(a+A),0,cos(a+A)],ashlar,12)
   }
  }
  // The narrow window groups and the oculus belong to different
  // storeys. Keep the front riser clear of the office windows behind.
  function crossTower(s){
   const y=h+.167,r=3.527
   frame(-s*10.481,-22.904,0,()=>{
    prism(r,3.592,y,stone)
    prism(r+.156,.19,y+3.406,cream)
    prism(r+.244,.171,y+3.578,ashlar)
    for(let i=0;i<4;i++)frame(0,0,i*90,()=>{
     crossRound(0,r+.067,y+1.803,.706,.14)
     if(i%2===0)for(const t of pair){
      B(t*2.439,r-.822,y-.127,1.39,1.462,2.22,stone,12)
      B(t*2.439,r-.812,y+2.007,1.504,1.582,.139,cream,6)
     }
    })
    crossHip(y+3.749,r+.059,r+.059,2.551,2.551,2.911,8,2)
   })
   frame(-s*10.479,-26.758,180,()=>{
    B(0,0,0,6.943,1.391,b,bronze,12)
    B(0,0,b,7.079,1.415,y-b,stone,12)
    B(0,.13,.098,7.211,1.357,.377,soil,6)
    B(0,0,b-.343,7.365,1.645,.351,0x876558,6)
    B(0,0,b-.096,7.399,1.684,.113,0xc8ac93,6)
    frame(0,.691,0,()=>{
     const inset=0x6f5044
     B(0,.081,.16,2.112,.145,1.847,inset,6)
     B(0,.179,.252,1.941,.068,1.734,0x314953,3,.126)
     arch(0,.134,1.982,1.948,.957,.266,inset,7,0,0x304958)
     fanRim(0,1.991,1.061,.196,.218,.242,0x906e5a,13)
     for(const t of pair)B(t*.331,.235,.233,.061,.059,2.584,0x59453e,6)
     B(0,.231,1.933,2.406,.194,.101,0x9c7e66,6)
     B(0,.214,.162,2.307,.227,.107,0x9c7e66,6)
    })
    for(const t of pair)B(t*2.844,.756,b,.957,.317,h-b-.726,ashlar,12)
    for(let i=-1;i<=1;i++){
     const x=i*1.138
     B(x,.724,b+.037,.758,.193,11.244,granite,6)
     for(let j=0;j<3;j++)panes(x,.823,4.684+j*3.946,.637,j?2.513:2.364,0x354e60,3,i+j)
    }
    B(0,.702,16.913,3.58,.316,2.911,0xb9ad9c,6)
    B(0,.851,17.026,3.292,.081,2.667,0x2f495c,3,.28)
    B(0,.913,18.147,3.315,.049,.072,sash,6)
    B(0,.908,17.038,.066,.041,2.652,sash,6)
    for(const t of pair)B(t*1.098,.911,17.038,.041,.051,2.651,ink,6)
    B(0,0,20.561,7.311,1.839,.258,granite,6)
    B(0,0,20.802,7.252,1.815,.622,ashlar,12)
    B(0,0,21.421,7.563,1.991,.394,cream,6)
   })
  }
  for(let s of pair)frame(s*21.064,0,s*8.967,()=>{
   function bar(l,r,a,z,p){
    frame(s*(l+r)/2,(a+z)/2,0,()=>wing(r-l,z-a,h,b,4,{stone,base:0x83614d,gap:3.342,piers:2,sills:true,...p}))
   }
   bar(-14.042,14.042,-26.717,-7.306,{mask:15})
   bar(-11.621,5.174,-7.306,11.046,{mask:10})
   bar(-9.497,14.042,11.046,27.705,{})
   // Lift rooms and condensers sit clear of the lanterns on both wings.
   for(const v of [-17.021,19.378]){
    attic(s*7.315,v,h+.123,5.963,4.554,2.067,stone)
    condenser(-s*2.819,v+(v<0?3.411:-3.306),h+.137,5)
   }
   frame(-s*6.841,24.901,0,()=>{
    B(0,0,h,5.543,5.889,.783,ashlar,12)
    B(0,0,h+.649,5.815,6.013,.218,cream,6)
    crossHip(h+.867,2.738,2.876,1.911,2.027,2.174)
   })
   frame(s*6.512,1.891,0,()=>{
    mass(4.068,12.65,h+.069,b,{stone})
    frame(1.998*s,0,-s*90,()=>{
     lancet(0,.187,b+.486,6.472,15.513,glass,2.594,cream)
     for(let i=0;i<3;i++)B(0,.468,8.941+i*3.659,6.491,.375,.551,0x647689,6)
     for(let t of pair){
      post(t*4.951,.159,.776,0,h,stone)
      panes(t*4.057,.091,5.231,.651,14.211,glass,28,t)
     }
     door(0,.035,4.014)
     canopy(0,.291,7.181,4.225,1.904)
    })
   })
   crossTower(s)
   for(let v of [-22.046,18.736])frame(s*12.256,v,-s*90,()=>{
    mass(6.764,5.181,22.854,b,{stone})
    frame(0,2.59,0,()=>{
     for(let j=0;j<4;j++)panes(0,.116,5.4+j*4.111,3.712,2.776,sky,55,s)
     B(0,.185,4.479,6.954,.44,.318,cream,6)
     for(let k of pair)post(k*2.519,.061,.584,b,17.511,stone)
     panes(0,.172,.87,3.472,2.955,glass,55,v)
    })
   })
   B(-s*3.34,1.762,h+.183,7.007,13.087,.532,0x77a595,31)
   for(let j=0;j<4;j++)B(-s*3.34,-3.866+j*3.481,h+.612,7.303,.207,.139,cream,6)
  })
  // North gate, 07-01 and 07-05. A tall central light and two lower
  // ones sit between four engaged shafts above the FICS plaques.
  function crossPortal(){
   const d=7.643,v=d/2,w=4.811,top=10.794
   crossVault(d,2.778,1.417,w,top)
   B(0,0,top-.417,9.822,d+.316,.214,granite,6)
   B(0,0,top-.219,9.952,d+.417,.241,ashlar,6)
   B(0,0,top-.018,10.097,d+.534,.157,cream,6)
   crossHip(top+.139,4.367,3.673,2.578,2.421,2.377,4,1)
   // The narrower side galleries are flat lintels with paired supports.
   for(const s of pair){
    B(s*8.246,0,4.232,6.932,d-.293,3.481,stone,12)
    B(s*8.333,0,0,.373,d-.643,4.242,ashlar,12)
    B(s*9.789,0,0,2.911,d-.365,4.244,0x765747,12)
    B(s*9.807,0,.08,2.983,d-.266,.267,0x5a4137,6)
    B(s*9.781,0,4.055,2.862,d-.139,.209,0x927064,6)
    B(s*9.749,0,4.234,2.993,d-.077,3.564,stone,12)
    B(s*8.246,0,7.664,6.946,d-.026,.186,cream,6)
    B(s*8.311,0,7.837,6.763,d-.439,.059,0xb3ada1,49)
    B(s*6.491,0,4.201,3.37,d-.024,.087,granite,6)
    for(const t of pair){
     B(s*8.181,t*(v-.219),7.765,6.865,.223,.519,stone,12)
     B(s*8.181,t*(v-.219),8.232,6.951,.286,.084,cream,6)
    }
   }
   for(const t of pair)frame(0,0,t<0?180:0,()=>{
    for(const s of pair){
     B(s*4.068,v+.011,0,1.493,.535,10.114,ashlar,12)
     B(s*3.981,v+.011,0,1.776,.611,.407,granite,6)
     B(s*3.981,v+.011,7.487,1.789,.531,.149,cream,6)
     B(s*3.981,v+.011,9.991,1.803,.495,.273,stone,6)
     B(s*3.981,v+.011,10.254,1.923,.624,.177,cream,6)
     B(s*3.058,v+.029,0,.591,.174,3.488,stone,12)
     B(s*3.052,v+.049,0,.671,.226,.298,granite,6)
     B(s*2.997,v+.073,3.347,.741,.234,.184,granite,6)
     B(s*2.997,v+.072,3.531,.811,.288,.092,cream,6)
     // Recessed paired windows on either side of the central arch.
     for(let i=0;i<2;i++){
      const x=s*(5.531+i*1.437)
      B(x,v-.113,5.194,.892,.121,1.726,0xb7ab9c,6)
      B(x,v-.052,5.262,.689,.127,1.558,0x383e45,6)
      B(x,v+.018,5.327,.562,.051,1.437,0x526d7f,3,.219+.281*noise(x,s,t))
      B(x,v-.002,5.102,1.083,.258,.133,cream,6)
     }
     B(s*7.664,v-.099,5.043,5.702,.216,.098,granite,6)
     B(s*7.662,v-.101,7.362,5.705,.229,.112,cream,6)
     B(s*8.113,v-.119,0,.39,.457,4.294,ashlar,12)
    }
    B(0,v+.054,6.112,6.451,.198,.098,granite,6)
    B(0,v+.059,6.196,6.369,.179,.737,stone,12)
    B(0,v+.088,6.899,6.424,.297,.186,cream,6)
    B(0,v+.052,10.009,6.443,.213,.164,granite,6)
    B(0,v+.073,10.156,6.632,.282,.229,cream,6)
    crossWindow(0,v,7.129,1.474,2.624,0)
    for(const s of pair){
     crossWindow(s*1.997,v,7.129,.786,2.047,s)
     for(const x of [1.145,2.792]){
      B(s*x,v+.123,7.017,.548,.484,.159,stone,6)
      crossShaft(s*x,v+.136,7.165,.206,2.729)
      B(s*x,v+.137,9.849,.471,.512,.088,granite,6)
      B(s*x,v+.132,9.937,.557,.567,.199,stone,6)
     }
    }
   })
  }
  frame(0,-19.581,180,crossPortal)
  // South gate, 07-02. The raised central parapet hides the planted
  // tray, with two smaller open bays on each side.
  frame(0,18.387,0,()=>{
   const d=5.611,w=3.7235
   crossVault(d,2.378,1.073,w,6.193)
   B(0,0,6.182,2*w,d,.107,0x74845a,5)
   for(const t of pair){
    const z=t*d/2
    B(0,z,5.611,7.551,.211,1.013,stone,12)
    B(0,z,6.581,7.815,.377,.185,cream,6)
    B(0,z,5.464,7.527,.268,.152,granite,6)
    for(const s of pair){
     B(3.337*s,z,0,.812,.394,6.564,ashlar,12)
     B(3.334*s,z,6.479,.948,.512,.296,cream,6)
     B(3.049*s,z,0,1.413,.494,.404,granite,6)
    }
   }
   for(const s of pair){
    const gap=(7.744-w)*.5
    // The wings splay out towards the court. Continue the cornice back
    // into the wing above the ground-floor windows, not through a mullion.
    B(s*8.542,0,4.308,1.711,d-.837,.547,stone,12)
    B(s*8.545,0,4.822,1.754,d-.712,.187,cream,6)
    B(s*8.549,0,4.998,1.723,d-.991,.116,0x778858,5)
    B(s*(w+gap),0,4.413,2*gap,d-.652,1.067,stone,12)
    B(s*(w+gap),0,5.455,2*gap,d-.526,.177,0x778858,5)
    for(const t of pair){
     B(s*(w+gap),t*(d/2-.319),5.387,2*gap,.229,.317,ashlar,12)
     B(s*(w+gap),t*(d/2-.319),5.692,2*gap,.262,.104,cream,6)
    }
    for(let j=0;j<2;j++)frame(s*(w+gap*(j+.5)),0,0,()=>{
     const r=.769,y=3.254,rise=.863,width=d-.67,n=10
     B(0,0,y+rise,gap,width,4.421-y-rise,ashlar,12)
     for(const k of pair){
      const u=k*(gap/2+r)*.5
      B(u,0,y-.026,gap/2-r,width,rise+.026,ashlar,12)
      B(u,0,y-.168,.338,width+.139,.172,cream,6)
      for(const t of pair){
       const v=t*(width/2-.152)
       B(u,v,0,.242,.404,.337,granite,6)
       crossShaft(u,v,.323,.119,y-.456)
       B(u,v,y-.31,.241,.347,.161,granite,6)
      }
     }
     for(let i=0;i<n;i++){
      const a=PI*(i/n-.5),b=PI*((i+1)/n-.5)
      const u=r*sin(a),v=r*sin(b),p=y+rise*cos(a),q=y+rise*cos(b)
      B((u+v)/2,0,(p+q)/2-.036,hypot(v-u,q-p)+.045,width+.034,.107,0xd0c5b4,overheadSteel,atan2(q-p,v-u))
      for(const t of pair){
       const z=t*width/2
       const panel=[point(u,z,p),point(v,z,q),point(v,z,y+rise),point(u,z,y+rise)]
       face(t<0?panel.reverse():panel,[t*bb,0,t*aa],ashlar,12)
      }
     }
    })
   }
  })
  // Paired lanterns, plaques and side doors.
  // Plaque rows follow the two piers in 07-04. The FICS row on the
  // visitor's right sits one stone course higher.
  const plates=[
   [['FICS','复旦大学芯片与系统前沿技术研究院'],['教育部','新一代集成电路技术','集成攻关大平台'],['理论物理与信息科学','交叉中心']],
   [['光电研究院'],['光伏科学与技术','全国重点实验室'],['上海市智能光电','与感知前沿科学研究基地'],['先进电池技术','校企联合研究中心']],
   [['微纳电子器件','与量子计算机研究院'],['上海核物理理论研究中心'],['核物理与离子束应用','教育部重点实验室']],
   [['计算物质科学研究所'],['计算物质科学','教育部重点实验室'],['基础科学中心'],['智能物理','上海高校人工智能融合创新中心']]
  ]
  for(const s of pair){
   for(let col=0;col<2;col++)plates[(s>0?2:0)+col].forEach((lines,j)=>{
    const x=s*(3.698+.732*col),y=(s<0?3.544:3.029)-.587*j
    const red=s<0&&j===1,fics=s<0&&!j&&!col,fg=red?0x893726:0x342918
    B(x,-23.703,y-.236,.631,.059,.472,0x836035,6)
    B(x,-23.733,y-.227,.623,.021,.456,j%2?0xc9a556:0xd9b660,6)
    frame(x,-23.747,180,()=>{
     if(fics){
      B(-.174,0,y+.021,.081,.009,.083,0xa9543b,6)
      B(-.174,.007,y+.037,.049,.009,.049,0xcfaa58,6)
      B(-.174,.012,y+.048,.025,.006,.026,0x923e28,6)
      lettering(.049,.003,y+.061,'FICS',.26,.097,fg)
      lettering(0,.002,y-.071,lines[1],.545,.038,fg)
     }else{
      if(!red){
       B(-.076,0,y+.109,.061,.012,.061,0x775537,6,0,PI/4)
       B(.043,0,y+.117,.133,.012,.041,s>0?0x584328:0x4c463e,6)
      }
      lines.forEach((line,i)=>{
       const dy=red?.115:.031
       const span=min(.543,.092*line.length),size=min(.084,span/line.length*1.07)
       lettering(0,.003,y+dy-i*.095-(lines.length===1?.061:0),line,span,size,fg)
      })
     }
     if(!red)B(0,0,y-.134,.427,.014,.009,0x674f2c,6)
    })
   })
   B(s*2.74,-19.581,.063,.095,7.668,.206,0x867666,6)
   for(const z of [-17.117,-21.798]){
    B(s*2.742,z,2.455,.119,.202,.351,ink,6)
    B(s*2.625,z,2.745,.311,.057,.064,ink,6)
    B(s*2.515,z,2.746,.226,.234,.065,coffee,6)
    B(s*2.515,z,2.797,.162,.167,.32,glow,4,.593)
    B(s*2.515,z,3.114,.237,.236,.056,ink,6)
    B(s*2.515,z,3.168,.136,.136,.077,coffee,6)
    for(const k of pair)B(s*2.432,z+k*.082,2.803,.021,.023,.322,ink,6)
   }
   // Recessed glass screens on both side bays of the north arcade.
   const v=-19.661
   B(8.123*s,v,.042,.176,4.456,4.212,0xd6cbb7,12)
   B(8.044*s,v,.041,.129,4.218,3.92,0x55493e,6)
   B(7.983*s,v,.1,.071,4.107,3.743,0x2e4857,3,.401)
   for(let j=-2;j<=2;j++)B(7.951*s,v+1.033*j,.055,.084,.075,3.807,0x80766b,6)
   for(let y of [.129,.932,2.611,3.788])B(7.932*s,v,y,.084,4.182,.077,0x776d62,6)
   for(const u of pair){
    B(7.742*s,v+.129*u,1.031,.043,.04,.702,0xd5be92,6)
    for(let y of [1.059,1.648])B(7.838*s,v+.129*u,y,.194,.042,.034,0x916f52,6)
   }
   // Paired shafts beneath the flat lintel flank the narrower side aisles.
   B(6.567*s,-23.313,4.149,3.593,.506,.293,stone,12)
   B(6.567*s,-23.313,4.119,3.612,.541,.061,sand,6)
   for(const q of [5.017,5.402,7.45,7.835]){
    B(q*s,-23.326,.052,.37,.382,.262,stone,12)
    B(q*s,-23.326,.282,.342,.355,.089,cream,6)
    crossShaft(q*s,-23.326,.366,.156,3.551)
    B(q*s,-23.326,3.891,.327,.33,.101,cream,6)
    B(q*s,-23.326,3.977,.379,.393,.159,stone,12)
   }
  }
 })
 // 日湖北岸的数学中心，两翼与入口夹 44.831°。
 place('math',1065.251,577.712,7.679,[1047.487,516.509,1060.574,556.497],()=>{
  const h=17.367,b=4.76,facade={stone:0xf3e4cd,trim:0xffefd6,base:0x75574b}
  const {stone,trim,base}=facade,ochre=0x9a7e65,sillStone=0xe6d3b6
  const storey=[2.361,6.056,9.135,12.214,15.293,18.176]
  // A single strip per visible plane. The ends return into the shared wall.
  function strip(u,v,r,q,y,h,c){
   const [a,b]=dot(u,v),[e,f]=dot(r,q),t=Y+y,l=hypot(e-a,f-b)
   face([[a,t,b],[e,t,f],[e,t+h,f],[a,t+h,b]],[(b-f)/l,0,(e-a)/l],c,6)
  }
  function flutes(x,z,y,w,h,n,facing,depth=.067){
   const low=tint(facing,.831),outer=z+depth
   line(n,w,(u,d)=>{
    const a=d*.202,b=d*.402
    strip(u-b,z,u+a,outer,y,h,facing)
    strip(u+a,outer,u+b,z,y,h,low)
   },x)
  }
  // Window reveals and transoms sit on the wall plane behind the raised
  // ashlar joints. The slim lights use the same returns as the larger bays.
  function sash(x,j,w,height=1.726){
   const y=storey[j]-height/2,narrow=w<.74,v=j?.108:.161
   const stoneTone=j?sillStone:0x8a6a55
   const seed=noise(x+.164*.37,y,j)
   B(x,v-.086,y,w+.021,.172,height,tint(j?0x395465:0x314950,.86+.284*seed),15,seed)
   B(x,.126,y-.109,w+.205,.357,.117,stoneTone,6)
   B(x,.114,y+height-.005,w+.226,.311,.144,j?trim:ochre,6)
   // The pair of chamfers on each light is capped by the sill and lintel.
   // Only visible surfaces are emitted, including the flat glazing bars.
   const dark=j?0xc7b7a1:0x674e41,outer=j?.176:.203
   for(const s of pair){
    const a=x+(w*.5-.016)*s,b=a+.036*s,c=a+.134*s
    const edge=(u,z,r,q,m)=>s>0?strip(u,z,r,q,y,height,m):strip(r,q,u,z,y,height,m)
    edge(a,v-.012,b,outer,dark)
    edge(b,outer,c,-.002,j?0xffefd8:0x8e6955)
   }
   function rail(u,z,t,width,h){strip(u-width*.5,z,u+width*.5,z,t,h,j?0x413d3e:0x312c2d)}
   rail(x,v+.012,y+height*(narrow?.731:.748),w,narrow?.052:.065)
   if(!narrow){
    const count=w>1.884?4:w<1.109?2:3
    for(let i=1;i<count;i++)rail(x+(i/count-.5)*w,v+.009,y,.041,height)
   }
  }
  function band(x,l,y,low=false){
   const border=low?ochre:trim,slab=low?0x5c473e:0xead8bc
   B(x,.129,y,l,.317,.527,slab,6)
   for(const s of pair)B(x,.177,y+.21+s*.271,l,.407,.112,border,6)
   // Tall parapets use the same fine punched vertical screen as the campus
   // railings. On the lower storey the stone flutes have real depth.
   if(low)flutes(x,.286,y+.047,l,.441,max(2,round(l/.242)),0x876b5b,.079)
   else B(x,.313,y+.047,l,.072,.441,0xb4a389,52,.374)
  }
  function pilaster(x,bottom=0,width=.468,top=18.171){
   if(!bottom){
    B(x,.224,.088,width+.078,.533,b-.088,base,12)
    B(x,.247,b-.523,width+.148,.583,.707,ochre,6)
   }
   const y=bottom||b
   B(x,.225,y,width,.508,top-y,stone,12)
   for(const s of pair)B(x+s*(width/2-.041),.484,y,.074,.045,top-y-.6,trim,6)
   B(x,.23,top-.626,width+.115,.547,.592,sillStone,6)
   B(x,.251,top-.067,width+.168,.64,.117,trim,6)
  }
  function twin(x,w,first=0){
   if(!first)sash(x,0,w*.604,2.348)
   for(let j=max(1,first);j<=4;j++)for(const s of pair)sash(x+w*.18*s,j,w*.253)
   band(x,w-.418,13.475)
  }
  function lintels(x,w,lower=true){
   B(x,.074,h-.214,w,.275,.814,sillStone,12)
   band(x,w,h+.012)
   B(x,.199,h+.588,w,.474,.136,trim,6)
   if(lower)band(x,w,4.007,true)
  }
  // Each knuckle changes direction at the junction of the two walls.
  // Its footprint is pentagonal. Only the two street faces have slits.
  function corner(s){
   const u=3.29,c=cos(44.831*D),d=sin(44.831*D),H=20.246
   const outline=[[11.67,.429],[15.131,.429],[14.96+u*c+.429*d,-u*d+.429*c],
    [14.96+u*c-3.801*d,-u*d-3.801*c],[11.67,-4.669]]
   const point=([x,z],y)=>{const [cx,cz]=dot(x*s,z);return [cx,y,cz]}
   face(outline.map(p=>point(p,H-.143)),[0,1,0],0xb6ab99,6)
   for(let i=0;i<5;i++){
    const q=outline[i],r=outline[(i+1)%5],len=hypot(r[0]-q[0],r[1]-q[1])
    const t=atan2(s*(r[1]-q[1]),r[0]-q[0]),n=[sin(A-t),0,cos(A-t)]
    for(const [y,Y,color] of [[0,b,base],[b,H-.143,stone]]){
     const f=[point(q,y),point(r,y),point(r,Y),point(q,Y)]
     face(s<0?f.reverse():f,n,color,12)
    }
    frame(s*(q[0]+r[0])/2,(q[1]+r[1])/2,t/D,()=>{
     B(0,0,H-.55,len+.084,.247,.571,stone,6)
     B(0,.015,H-.036,len+.124,.386,.133,trim,6)
     if(i>1)return
     for(let j=-1;j<=1;j++)for(let k=0;k<6;k++)sash(j*.792,k,.397,k===5?1.595:k?2.323:2.438)
     band(0,len,19.246)
     band(0,len,4.004,true)
     B(0,.134,16.733,len,.335,.147,trim,6)
     for(const u of pair){
      B(u*(len/2-.127),.111,0,.239,.265,b,base,12)
      B(u*(len/2-.112),.103,b,.204,.269,H-b-.5,stone,12)
     }
    })
   }
  }
  frame(0,-6.909,0,()=>mass(29.92,13.818,h,b,facade))
  const pitch=4.684
  lintels(0,23.34,false)
  for(let i=-2;i<=2;i++)twin(i*pitch,pitch,abs(i)===2?0:2)
  for(let i=-1.5;i<2;i++)pilaster(i*pitch,8.866)
  for(let s of pair){
   band(9.68*s,3.918,4.007,true)
   corner(s)
   attic(8.581*s,-5.714,h+.132,4.771,4.639,1.718)
   frame(s*14.96,0,-s*44.831,()=>{
    const length=29.031,d=12.842
    frame(s*length/2,-d/2,0,()=>{
     mass(length,d,h-.039,b,facade)
     condenser(0,2.77,h+.096,4,1.86)
     condenser(0,-2.77,h+.096,4,1.86)
    })
    lintels(s*16.207,25.647)
    for(let i=0;i<4;i++){
     twin(s*(3.367+(i+.5)*5.228),5.228)
     pilaster(s*(3.367+(i+1)*5.228))
    }
    for(let k=0;k<5;k++)for(let j of pair)sash(s*(26.72+j*.493),k,.467,k?2.034:2.292)
    pilaster(s*(length-.224),0,.343)
    frame(s*length,-d,180,()=>{
     const end=22.027,f=2.838,w=(end-2*f)/3
     lintels(s*end/2,end)
     for(let i=0;i<3;i++)twin(s*(f+w*(i+.5)),w)
     for(let i=0;i<=3;i++)pilaster(s*(f+w*i))
     for(let k=0;k<=4;k++){
      if(s<0||k)for(const j of pair)sash(s*f/2+j*.448,k,.482,k?2.287:2.466)
      sash(s*(end-f/2),k,1.025,k?1.73:2.25)
     }
     for(let x of [.235,end-.22])pilaster(s*x,0,.388)
     if(s>0)courtWing()
    })
    frame(s*length,-d/2,-s*90,()=>{
     lintels(0,d)
     for(let j of pair){
      pilaster(j*(d/2-.343))
      pilaster(j*1.738)
      for(const k of pair)sash(j*3.778+k*.397,4,.433,1.688)
      B(j*3.778,.101,4.935,1.87,.225,8.478,0xdacbb2,12)
      band(j*3.778,1.948,13.55)
     }
     for(let k=0;k<5;k++)sash(0,k,k?1.241:1.62,k?1.818:2.622)
    })
   })
  }
  // The eastern wing has a secondary glazed door and four paired-fan
  // units below the low windows. Everything stays behind the kerb.
  function courtWing(){
   const x=1.531,sill=.691,seal=0x422e28,grey=0x6e6f6c
   // Four risers terminate at the existing edge of the walk.
   for(let i=0;i<4;i++){
    const v=1.427-.263*i,d=i===3?v:.263,h=sill-.159*(3-i)
    B(x,v-d*.5,-.011,2.846,d,h+.011,0xc3afa0,12)
    B(x,v-.036,h-.038,2.873,.093,.043,0xe5d5bd,6)
   }
   B(x,.064,sill,1.996,.154,3.162,seal,6)
   for(const s of pair){
    B(x+.464*s,.161,sill+.052,.889,.084,1.974,0x365362,15,.389)
    B(x+.464*s,.167,sill+2.089,.889,.073,.978,0x425969,15,.284)
    B(x+.998*s,.212,sill,.208,.556,3.246,base,12)
    B(x+.072*s,.233,sill+.829,.038,.081,.428,0xaa936f,6)
   }
   B(x,.197,sill+2.039,1.886,.167,.085,0x574336,6)
   B(x,.119,sill+3.116,2.044,.371,.128,ochre,6)
   for(const u of [3.659,6.378,14.694,16.037]){
    B(u,.608,-.01,.948,.511,.135,0xb2a79a,6)
    B(u,.605,.124,.836,.356,1.019,0xd3d7d5,6)
    for(const h of [.132,.632])B(u-.085,.797,h,.592,.046,.498,0xe4e3dd,19)
    B(u,.607,1.133,.851,.381,.035,0xf0e9dc,6)
    B(u+.311,.787,1.032,.121,.033,.037,0x536f79,6)
   }
   for(const u of [9.867,12.048]){
    B(u,.093,.165,.721,.218,.239,0x403937,6)
    for(let i=1;i<=2;i++)B(u,.213,.161+.073*i,.649,.052,.026,grey,6)
   }
  }
  // Both plaques use a raised silver S made of two mirrored ribbons.
  // The top and bottom halves share one centre seam.
  function centreMark(x,z,y,h){
   const edges=[[-.309,.249],[-.318,.179],[-.319,.128],[-.314,.088],
    [-.283,.074],[-.228,.073],[-.134,.078],[-.041,.103]]
   for(const s of pair)for(let i=0;i<edges.length;i++){
    const [l,r]=edges[i]
    B(x-(l+r)*h*s*.5,z,y-(s*(7.5-i)+.5)*h/16,h*(r-l),.123,h/16,s<0?0xf5ecd9:0xe1ded1,6)
   }
  }
  function panelStone(x,z,y,w,h){
   B(x,z-.018,y,w,.143,h,0x604539,6)
   B(x,z+.042,y+.042,w-.111,.105,h-.094,0x977864,6)
   B(x,z+.097,y+.079,w-.191,.046,h-.161,0x826353,12)
  }
  // A projecting centre fillet and divided square foot are visible
  // on the four piers at both doors, with taller shafts to the lawn.
  function porchPier(x,z,y,top,c){
   const field=0x735441,bright=0x966f56
   B(x,z,y,.814,.849,top-y-.036,c,12)
   B(x,z,y,1.008,1.081,1.351,field,12)
   B(x,z,y,1.104,1.153,.241,0x644f44,6)
   B(x,z,y+.231,1.045,1.115,.126,0x826852,6)
   B(x,z,y+1.224,1.073,1.147,.154,0x966f57,6)
   B(x,z,y+1.363,1.126,1.208,.092,0xb59576,6)
   panelStone(x,z+.515,y+.359,.863,.851)
   B(x,z+.634,y+.452,.017,.026,.678,0x664b3c,6)
   for(const s of pair){
    B(x+s*.219,z+.419,y+1.444,.359,.191,top-y-2.254,c,12)
    B(x+s*.386,z+.464,y+1.444,.047,.127,top-y-2.254,bright,6)
   }
   B(x,z,top-.878,.945,1.069,.763,0x886850,6)
   panelStone(x,z+.501,top-.857,.842,.699)
   B(x,z,top-.152,1.061,1.192,.157,0xb59677,6)
  }
  // South portico. Four fluted piers carrying a deep brown entablature.
  // Stone cheeks follow the stair pitch instead of stepping out to the road.
  function southPorch(){
   const sill=1.417,head=6.963,lintel=8.863,run=.312,count=11,rise=(sill-.003)/count
   const walnut=0x74584a,seal=0x453b37,bronze=0x8c705a,light=0xb69778
   B(0,1.682,0,16.82,3.364,sill,0xb8a593,12,-.86)
   for(let j=0;j<count;j++){
    const v=6.795-run*j,y=.003+(j+1)*rise
    B(0,v-run*.5,0,16.124,run,y,j%3===1?0xcbbca7:0xc2b39f,12,-.825)
    B(0,v-.021,y-.028,16.13,.058,.031,0xe8ddc9,6)
   }
   // The navy lettering is painted across the vertical risers.
   const paint=[[15,16,14,1,30],[15,16,16,16,15],[17,27,21,17,17],[15,16,14,1,30]]
   for(let i=0;i<4;i++)for(let r=0;r<5;r++){
    const m=paint[i][r],j=7-r
    for(let k=0;k<5;k++)if(m&(16>>k)){
     let u=k
     while(k<4&&(m&(8>>k)))k++
     B((i-1.5)*.798+(u+k-4)*.065,6.798-run*j,.003+j*rise,.13*(k-u+1),.009,rise-.027,0x293d5c,6)
    }
   }
   function stoneCheek(x){
    const v=3.343,t=6.821,r=.169,hi=sill+.22,lo=.259
    function p(u,h,z){const [i,j]=dot(u,z);return [i,h,j]}
    const a=p(x-r,hi,v),b=p(x+r,hi,v),d=p(x-r,lo,t),e=p(x+r,lo,t)
    const l=hypot(t-v,hi-lo)
    face([a,b,e,d],[bb*(hi-lo)/l,(t-v)/l,aa*(hi-lo)/l],0xdfccaf,6)
    face([a,d,p(x-r,0,t),p(x-r,0,v)].reverse(),[-aa,0,bb],0xbda783,6)
    face([b,e,p(x+r,0,t),p(x+r,0,v)],[aa,0,-bb],0xbda783,6)
    face([d,p(x-r,0,t),p(x+r,0,t),e],[bb,0,aa],0xbba481,6)
    face([a,b,p(x+r,0,v),p(x-r,0,v) ],[-bb,0,-aa],0xbfaa89,6)
    B(x,3.258,sill,.355,.201,.241,0xdfccaf,6)
   }
   for(const s of pair)stoneCheek(s*8.231)
   // The lower glass looks through a dark bronze transom. Thin blue
   // safety stripes continue across the leaves and the frosted sidelights.
   B(0,.246,sill,15.864,.386,head-sill,seal,6)
   for(let j of [-2,-1,0,1,2]){
    const x=Math.sign(j)*[0,4.063,6.589][abs(j)],w=j?1.986:4.638,n=j?2:6
    line(n,w,(u,d,i)=>{
     const t=noise(i,j+7)
     B(u,.451,sill+.069,d-.037,.081,2.632,tint(0x314656,.881+.232*t),15,t*.68)
     B(u,.446,sill+3.428,d-.044,.091,2.032,0x374958,15,.388)
     if(abs(j)===2)B(u,.491,sill+.125,d-.087,.012,1.247,0x91a4a6,6)
    },x)
    B(x,.491,sill+2.681,w,.172,.786,0x503936,6)
    for(const hh of [.061,2.134,2.64,3.446,4.388])B(x,.513,sill+hh,w,.089,.057,seal,6)
    B(x,.507,sill+.978,w,.049,.076,0x344f76,6)
    B(x,.523,sill+.003,w,.199,.058,0x9d7d61,6)
   }
   B(0,.981,sill,4.532,1.024,.015,0x463c37,6)
   for(const s of pair){
    B(.124*s,.628,sill+.781,.037,.045,.755,0xdfcca4,6)
    for(const y of [.813,1.502])B(.124*s,.558,sill+y,.041,.147,.032,light,6)
    for(const u of [2.736,5.218,7.777]){
     B(u*s,.383,sill,.653,.685,head-sill,walnut,12)
     B(u*s,.416,sill,.784,.769,1.213,0x725541,12)
     panelStone(u*s,.745,sill+.158,.731,1.001)
     B(u*s,.431,sill+1.173,.829,.867,.109,0xab8968,6)
    }
    for(const u of [2.889,7.708])porchPier(u*s,2.557,sill,lintel,walnut)
   }
   B(0,1.397,head,16.322,2.815,lintel-head-.103,walnut,12)
   B(0,1.463,lintel-.15,16.551,3.02,.175,0x9c8069,6)
   B(0,1.361,lintel+.022,16.032,2.61,.061,0x826f61,49)
   for(let i=-1;i<=1;i++){
    const x=i*5.298,w=i?3.911:4.911
    B(x,1.614,head-.046,.359,.226,.058,0xfff1d1,4)
    B(x,2.871,head,w,.255,1.832,0x6c5041,12)
    flutes(x,2.997,head+1.133,w,.632,i?14:17,0x826350,.065)
    for(const a of [.013,1.055,1.732])B(x,2.969,head+a,w+.021,.242,.084,0x9c7c64,6)
    line(i?2:3,w-.236,(u,d)=>panelStone(u,2.964,head+.148,d-.055,.794),x)
   }
   centreMark(-2.024,3.116,head+.558,.782)
   sign(.303,3.098,head+.558,'上海数学中心',3.983,.596,0xfff5e6,true)
  }
  southPorch()
  // The north porch has a narrow stair between the columns and an
  // enclosed upper gallery. Its apron follows the same pitch as lane 81.
  frame(0,-13.818,180,()=>{
   const step=21.589/7,port=11.36,z=6.198,top=11.794,eave=3.924
   const amber=0x96765b,dark=0x5b4339,panel=0x775848,black=0x352f2e
   lintels(0,21.589,false)
   for(let i=-3;i<=3;i++){
    const x=i*step,edge=abs(i)>1
    if(edge)sash(x,0,1.442,2.224)
    for(let j=edge?1:3;j<5;j++)sash(x,j,1.222,1.781)
    band(x,step-.35,13.471)
    if(edge)band(x,step-.35,4.032,true)
   }
   for(let i=-3.5;i<=3.5;i++)pilaster(i*step,abs(i)<1?11.794:0,.34)
   const landing=1.187
   B(0,1.82,0,8.96,3.64,landing,0xaf9b85,12,-.88)
   B(0,.335,landing,8.823,.246,2.813,black,6)
   for(const s of pair){
    B(s*4.157,.404,landing,.352,.792,2.808,panel,12)
    B(s*2.34,.406,landing,.403,.812,2.791,panel,12)
    B(s*3.245,.454,landing+.117,1.347,.132,2.404,0x315163,14,.451)
    B(s*3.245,.533,landing,.996,.169,.106,amber,6)
    B(s*.076,.61,landing+.762,.037,.04,.62,0xd0bda5,6)
    for(const y of [.828,1.342])B(s*.076,.551,landing+y,.049,.158,.049,0xbaa887,6)
    for(let i=0;i<3;i++)B(s*(.357+.707*i),.45,landing+.098,.656,.121,2.448,0x304b54,15,.149)
   }
   B(0,.551,landing+2.174,4.328,.074,.073,amber,6)
   B(0,1.027,landing,3.998,.995,.016,0x453c39,6)
   const toe=6.468
   for(let i=0;i<9;i++){
    const y=.038+(landing-.038)*(i+1)/9,v=toe-i*.315
    B(0,v-.1575,0,4.409,.315,y,0xcbbfad,12,-1.119)
    B(0,v-.017,y-.024,4.426,.051,.028,0xe9dfcd,6)
    for(let s of pair)B(2.312*s,v-.1575,0,.214,.315,y+.111,0xa99b8c,6)
   }
   for(const s of pair)overheadBar(s*2.312,3.647,1.422,s*2.312,6.468,.271,.207,0xd7c8b7)
   // Leave the back of each return open where the ramps meet this landing.
   for(const s of pair){
    const steel=0xc8c4b7
    for(const y of [.541,.832]){
     B(3.506*s,3.531,landing+y,1.943,.039,.043,steel,6)
     B(4.457*s,2.792,landing+y,.039,1.512,.043,steel,6)
    }
    for(const [x,z] of [[4.457,2.057],[4.457,3.531],[2.558,3.531]])
     B(x*s,z,landing-.013,.038,.038,.883,steel,6)
   }
   // Deep stone jambs around the upstairs gallery. A few projecting
   // hopper lights break up the regular reflections, as on the lawn side.
   function lights(width,n,side=false){
    line(n,width,(x,d,i)=>{
     const w=d*.694,shade=0x493a34,t=noise(x,z,i)*.793
     B(x,-.006,5.413,w+.056,.128,4.723,0x354955,15,t)
     for(const s of pair){
      B(x+(w*.5+.047)*s,.076,5.392,.115,.246,4.769,shade,6)
      B(x+(w*.5+.126)*s,.117,5.292,.162,.261,4.939,panel,12)
     }
     for(let j=0;j<=5;j++)B(x,.077,5.389+.943*j,w+.086,.091,.058,black,6)
     B(x,.064,5.422,.051,.096,4.713,black,6)
     B(x,.113,5.281,d-.101,.327,.128,amber,6)
     const vent=(j,f)=>{
      const a=-.241,span=.861,y=5.448+j*.943,u=x+f*w*.249
      const z0=.066-span*.5*sin(a)
      // Member length and thickness rotate together about the top hinge.
      for(const [len,breadth,tint,dz] of [[.056,.5*w,black,0],[.063,.443*w,0x668394,.02]]){
       B(u,z0+dz,y, len,breadth,span,tint,overheadSteel,a,H)
      }
      B(u,.293,y+.026,w*.505,.075,.056,black,6)
     }
     if(!side&&n>1){
      if(i!==1)vent(1,i===0?-1:1)
      if(i<2)vent(4,i===0?-1:1)
     }else if(!side&&n===1)vent(1,-1)
    })
   }
   B(0,3.179,eave,port,6.338,7.719,panel,12)
   B(0,3.263,top-.219,11.662,6.823,.221,amber,6)
   B(0,3.279,top,11.152,6.266,.068,0x8d8075,49)
   B(0,6.443,3.886,port,.28,1.468,dark,6)
   for(const s of pair){
    for(const x of [2.927,5.247])porchPier(x*s,z,.031,top,panel)
    frame(4.064*s,6.369,0,()=>lights(1.42,1))
    frame(s*5.703,3.23,-90*s,()=>{
     lights(5.748,3,true)
     B(0,.011,3.991,5.916,.176,1.331,dark,6)
     B(0,.037,10.203,5.988,.226,.946,panel,12)
     for(const y of [5.167,10.194,11.114])B(0,.066,y,6.193,.284,.086,amber,6)
    })
    B(s*5.27,.491,.091,.736,.689,3.907,panel,12)
    B(s*3.588,4.357,eave-.042,.188,.234,.062,0xffefcd,4)
   }
   frame(0,6.369,0,()=>lights(4.981,3))
   for(let j=-1;j<=1;j++){
    const x=j*4.093,w=j?1.519:4.986
    B(x,6.471,10.093,w,.281,1.421,panel,12)
    B(x,6.475,3.986,w,.286,1.362,panel,12)
    flutes(x,6.604,10.945,w,.599,j?6:19,0x8c6b52,.087)
    for(const y of [3.963,5.249,10.902,11.513])B(x,6.584,y,w+.076,.228,.095,amber,6)
    line(j?1:3,w-.178,(u,d)=>panelStone(u,6.514,10.194,d-.058,.647),x)
    flutes(x,6.611,4.055,w,1.195,j?6:17,0x765641,.06)
    if(j)panelStone(x,6.657,4.373,w-.285,.559)
   }
   B(0,6.633,4.575,4.709,.128,.071,amber,6)
   centreMark(-2.057,6.706,4.614,.768)
   // The lawn-side lettering is narrow and set on two lines of equal length.
   function plaqueLine(y,text){
    line(text.length,3.938,(u,d,i)=>{
     if(text[i]!==' ')B(u,6.669,y-.199,d*1.224,.124,.398,0xffedcb,17,letterSlot(text[i]))
    },.317)
   }
   plaqueLine(4.865,'SHANGHAI CENTER FOR')
   plaqueLine(4.356,'MATHEMATICAL SCIENCES')
   for(const s of pair){
    // Keep the two planting reservations. Their chamfers and coping
    // share exact mitres with the inclined access walks in jwMathCourt.
    cover(s*8.569,3.827,5.309,3.396,0,.583)
   }
   // Pair of small bins to the right of the flight.
   for(const [x,c] of [[6.218,0x28638a],[6.788,0xa34437]]){
    B(x,6.236,.037,.447,.464,.832,c,6)
    B(x,6.236,.867,.503,.526,.074,iron,6)
    B(x,6.236,.939,.482,.455,.035,c,6)
    B(x,6.472,.673,.21,.023,.087,0xf6eee1,6)
   }
  })
 })
 // Thin half-round fanlights shared by the physics and life-science wings.
 // The fan is built in the plane of the pane, behind the projecting arch stones.
 function fanlight(x,z,y,r,c,light=false){
  const iron=0x30333a
  for(let j=0;j<5;j++){
   let u=(j+.5)/5
   B(x,z,y+j*r/5,2*r*sqrt(1-u*u),.082,r/5+.002,c,3,light?.616:.227)
  }
  for(let k=0;k<8;k++){
   let a=k*Math.PI/8,b=a+Math.PI/8
   for(let [v,d,g,m] of [[r+.062,.052,.134,bone],[r-.011,.103,.066,iron]])
    overheadBar(x+v*cos(a),z+d,y+v*sin(a),x+v*cos(b),z+d,y+v*sin(b),g,m)
  }
  B(x,z+.103,y-.039,r*2+.092,.082,.078,iron)
  for(let i=1;i<4;i++){
   const a=i*Math.PI/4
   overheadBar(x+.16*cos(a),z+.097,y+.16*sin(a),x+r*cos(a),z+.097,y+r*sin(a),.042,iron)
  }
  B(x,z+.097,y,.281,.049,.124,iron)
 }
 // 物理楼。前后两排翼楼绕双院排开，中央的弧形转角朝日湖北桥。
 place('physics',1038.295,485.641,-25.8,[1047.57,504.829,1038.295,485.641],()=>{
  const h=16.661,b=3.724,p={stone:0xe0d4c0,base:0x735246,gap:3.139,piers:2,style:'vertical'}
  const rail=0x2b3038,shadow=0x483831,trim=0xf9efdb,reveal=0xc3b59d
  function course(x,z,y,w){
   B(x,z,y-.144,w,.369,.117,reveal,6)
   B(x,z+.038,y-.051,w+.073,.466,.162,trim,6)
  }
  function narrow(x,z,y,w,l,n){
   B(x,z,y,w+.121,.144,l,rail)
   for(let j=0;j<n;j++){
    let t=l/n
    B(x,z+.074,y+t*(j+.119),w,.096,t*.738,0x3b5365,28,noise(x,j,w))
   }
  }
  function baseWindow(x,z,w){
   B(x,z,.877,w+.13,.162,2.173,shadow)
   B(x,z+.119,.924,w,.11,2.057,0x3d5d69,w>.8?55:28,noise(x,z))
   B(x,z+.094,.787,w+.243,.323,.113,reveal,6)
  }
  function series(s){
   for(let y of [3.755,12.976,16.579])course(s*21.051,.184,y,21.817)
   B(21.051*s,.173,3.351,21.822,.246,.114,shadow,6)
   for(let j=0;j<4;j++){
    const u=s*(12.89+j*5.437)
    B(u,.213,4.148,.363,.361,8.296,bone,12)
    B(u,.278,12.189,3.683,.335,.396,trim,6)
    for(let i=-8;i<=8;i++)B(u+.193*i,.452,12.229,.086,.044,.293,0xa59b8b,6)
    for(let t of pair){
     let x=u+t*.974
     B(x,.111,4.206,1.516,.143,8.055,rail)
     for(let k=0;k<4;k++){
      let y=4.266+k*2.012
      B(x,.204,y,1.397,.101,1.854,tint(0x354959,.87+.222*noise(x,k)),55,noise(k,x))
     }
     B(x,.256,4.264,.052,.059,7.912,rail)
     B(x,.226,4.012,1.602,.327,.177,bone,6)
     B(x,.134,13.506,1.427,.171,1.208,rail)
     B(x,.236,13.572,1.345,.068,1.127,0x526775,55,noise(x,2))
     fanlight(x,.233,14.694,.671,0x506473)
     B(x,.214,13.378,1.729,.444,.127,reveal,6)
     baseWindow(x,.178,1.353)
    }
    if(j!==3){
     let x=u+s*2.718
     B(x,.167,3.878,1.437,.652,8.647,p.stone,12)
     for(let t=-2;t<=2;t++)B(x+t*.238,.508,4.13,.061,.074,8.171,0xaea18f,6)
     for(let y of [3.891,12.276])B(x,.418,y,1.513,.397,.254,trim,6)
    }
   }
   // End bay, then the narrow lancet and the bronze clock above the tall pier.
   const u=8.217*s
   B(u,.425,b,3.565,1.949,17.995-b,p.stone,12)
   B(u,.477,0,3.679,1.991,b,p.base,12)
   B(u,1.395,3.505,3.864,.459,.257,shadow,6)
   B(u,1.315,0,3.759,.454,.539,coffee,12)
   baseWindow(u,1.478,.568)
   narrow(u,1.407,4.244,.557,11.526,5)
   for(let t of pair)B(u+t*1.682,1.407,b,.174,.183,12.241,trim,12)
   for(let y of [15.942,17.651])course(u,1.487,y,3.814)
   eye(u,1.489,16.94,.405,rail,reveal)
   for(let k=0;k<12;k++){
    let a=k*Math.PI/6
    B(u+.33*cos(a),1.753,16.916+.33*sin(a),.043,.052,.048,0xd2ac76,6)
   }
   overheadBar(u,1.761,16.94,u-.209,1.761,17.073,.042,glow)
   overheadBar(u,1.765,16.94,u+.057,1.765,17.227,.037,glow)
   B(u,1.775,16.898,.083,.045,.084,brass)
   narrow(s*32.332,.136,4.575,.511,7.752,4)
   baseWindow(s*32.332,.198,.537)
   B(s*34.534,-1.405,b,2.743,1.217,11.557,p.stone,12)
   B(s*34.534,-1.42,0,2.795,1.323,b,p.base,12)
   for(let y of [3.553,13.567,15.267])course(s*34.538,-.818,y,3.03)
  }
  for(let s of pair){
   for(let rear of [false,true])frame(0,rear?-52.462:-.517,s*10.021,()=>{
    const start=5.049,end=rear?40.121:32.961,g=rear?4.661:3.19,Z=rear?5.441:-5.441
    frame(s*(start+end)/2,Z,0,()=>wing(end-start,10.883,h,b,4,{...p,mask:rear?5:4,plant:true}))
    frame(s*(end+g/2),Z,0,()=>{
     wing(g,7.796,15.212,b,3,{...p,mask:(s>0?12:6)+(rear?1:0),style:'slit',piers:0})
    })
    if(!rear){series(s);return}
    for(let t of [start+1.656,end-2.096])frame(s*t,Z,0,()=>{
     mass(3.883,11.685,h+.666,b,{...p,trim:cream})
     for(let m of pair)frame(0,m*5.829,m>0?0:180,()=>{
      if(t<9)eye(0,.143,15.986,.688,glass,sand)
      for(let v of pair)panes(v*.668,.155,4.712,.69,9.235,glass,28,v)
     })
    })
   })
   frame(s*13.872,-24.214,-s*90,()=>{
    wing(22.314,7.942,16.381,b,4,{...p,plant:true,mask:5})
    octagon(0,4.182,2.146,16.434,b,bone,steel)
   })
   bridge(9.467*s,-12.974,9.467*s,-38.342,2.462,7.472,3.159)
   bridge(10.532*s,-29.344,6.027*s,-29.344,2.194,4.61,2.995)
   for(let t of pair)B(s*9.547+t*1.114,-23.568,10.711,.263,19.716,.359,bone,6)
  }
  for(let [z,w,d,t] of [[-35.723,16.492,10.637,h],[-45.58,12.414,11.981,h+.203],[-19.465,12.901,20.388,15.927],[-8.63,14.72,11.883,h-.238]]){
   frame(0,z,0,()=>wing(w,d,t,b,4,{...p,mask:z<-44?14:10,style:'lab'}))
  }
  glassVault(0,-22.491,16.13,8.843,18.944,1.046)
  // Corner returns keep the projecting round bay separate from the two spines.
  for(let s of pair){
   B(s*4.903,-.749,b,3.59,3.22,12.823,p.stone,12)
   B(s*4.961,-.681,0,3.352,3.248,b,p.base,12)
   B(s*6.421,-.021,b,2.33,2.072,12.811,p.stone,12)
   B(s*6.465,.016,0,2.375,2.159,b,p.base,12)
   narrow(s*4.702,.939,5.451,.515,6.832,4)
   baseWindow(s*5.761,1.129,.483)
   for(let y of [12.83,15.554,16.332])course(5.104*s,1.079,y,3.814)
   B(s*5.617,-.739,16.504,3.069,3.228,.599,p.stone,12)
   B(s*9.646,-22.277,16.473,1.066,22.811,.377,0x9e988b,6)
   for(let j=0;j<7;j++)B(s*9.646,-12.037-j*3.2,16.81,1.145,.132,.136,steel,6)
   B(s*5.326,-4.841,16.47,1.793,7.485,.429,reveal,6)
  }
  // The upper drum is only 3.64 m in radius. The deep brown canopy below
  // has its own centre and much longer radius, with a gap under the canopy.
  B(0,-2.07,3.816,7.549,2.994,12.752,p.stone,12)
  B(0,-2.729,15.715,7.324,4.728,4.012,p.stone,12)
  frame(0,-.343,0,()=>{
   prism(3.573,10.413,5.183,rail,16,false,11.25)
   prism(3.672,4.135,15.563,p.stone,16,false,11.25)
   for(let j=-4;j<4;j++)frame(0,0,(j+.5)*22.5,()=>{
    for(let i=0;i<4;i++){
     let y=5.204+i*2.572
     B(0,3.617,y,1.211,.128,2.346,i%2?0x303947:0x344451,3,noise(i,j,3))
     if(i%2)B(0,3.672,y+.019,1.106,.043,1.13,0x33383c,76,.049)
     B(0,3.685,y+1.799,1.163,.076,.084,rail)
     B(0,3.692,y+2.307,1.157,.078,.172,rail)
    }
    B(0,3.687,5.174,.056,.089,10.335,rail)
    B(.666,3.652,5.08,.293,.448,10.792,trim,12)
    for(let i=-3;i<=3;i++)B(i*.161,3.764,15.832,.063,.146,.279,0xb4a791,6)
    if(j!==-3&&j!==2){
     B(0,3.704,17.568,.39,.272,.611,shadow)
     B(0,3.848,17.613,.317,.033,.473,0x1c353e,28,.19)
    }
   })
   for(let [y,r,t,c] of [[15.522,3.835,.193,trim],[15.714,3.734,.411,bone],[16.117,3.836,.127,trim],[16.532,3.789,.125,reveal],[16.657,3.802,.098,trim],[18.277,3.869,.174,trim],[18.451,3.807,.08,reveal],[19.112,3.781,.363,bone],[19.474,3.847,.247,trim]])ring(0,0,y,r-.132,.285,t,c,6,16,-Math.PI/2,Math.PI/2)
   disc(0,0,19.706,3.477,.137,iron,6,18)
   for(let i=-3;i<=3;i++){
    B(i*.877,0,19.84,.071,2*sqrt(3.221**2-(i*.877)**2),.049,steel,6)
    B(0,i*.823,19.84,2*sqrt(3.381**2-(i*.823)**2),.072,.055,steel,6)
   }
  })
  // Three fan-shaped stone treads. The risers overlap radially, but each
  // top face has just one level and remains walkable all the way to the door.
  for(let j=0;j<3;j++){
   const r=6.85-j*.29,y=.167+j*.109
   prism(r,.121,y-.122,j===2?0xc9c5bb:0xb6aea1,32,false,5.625)
   ring(0,0,y-.038,r-.024,.076,.038,0xe0d9cd,6,16,-Math.PI/2,Math.PI/2)
  }
  B(0,-.614,.294,6.539,.199,3.032,0x453735,12)
  B(0,-.369,.389,3.229,.273,2.789,0x2d3f4d,76,.286)
  for(let x of [-1.601,-1.058,-.536,0,.536,1.058,1.601])B(x,-.213,.391,.061,.135,2.761,shadow)
  for(let y of [.509,1.331,2.511,2.844])B(0,-.147,y,3.284,.069,.063,reveal)
  B(0,1.746,.388,2.484,.806,.033,0x735e54,6)
  for(let s of pair){
   B(s*2.265,-.37,.278,1.263,.273,2.938,0xafa393,12)
   B(s*2.261,-.194,1.203,.65,.072,1.016,soil)
   B(s*2.261,-.148,1.245,.581,.056,.933,s>0?0x425479:0x9e855d)
   for(let i=0;i<5;i++)B(s*2.261,-.111,1.511+i*.09,.378+i%2*.086,.021,.034,bone)
   B(s*3.063,-.019,.28,.301,.961,2.975,0x907e70)
   for(let j=1;j<=3;j++)frame(0,-.492,-s*(j+.5)*22.5,()=>{
    B(0,3.256,.382,1.3,.138,2.725,0x475560,76,.355)
    B(.604*s,3.343,.38,.086,.141,2.731,rail)
    for(let y of [.467,1.427,2.556])B(0,3.344,y,1.3,.106,.073,rail)
   })
   B(s*1.236,2.499,.382,.122,.447,2.722,rail)
   for(let i=0;i<2;i++)B(s*.759,1.033+.744*i,3.023,.836,.106,.061,glow,4)
   frame(s*4.488,4.319,-39.141*s,()=>{
    B(0,0,.092,1.219,1.013,3.229,p.base,12)
    B(0,0,.197,1.398,1.152,.513,coffee,12)
    B(0,0,2.835,1.251,1.09,.407,0x5d4237,12)
    for(let i=0;i<3;i++){
     B(0,.531,1.479+.283*i,.832,.066,.237,0xc29b52,74)
     B(0,.571,1.58+.283*i,.621,.023,.026,0x744630)
    }
    cover(0,0,1.396,1.164)
   })
  }
  jwPairOfDoors(0,2.925,.39,2.348,2.693,0x3d4c55)
  B(0,1.382,3.087,13.544,4.681,.493,shadow,6)
  frame(0,.052,0,()=>{
   prism(6.555,2.243,3.17,0x906c60,32,false,5.625)
   for(let [y,r,t,c] of [[3.069,6.576,.122,shadow],[3.191,6.639,.185,p.base],[3.558,6.643,.061,0x513932],[3.619,6.719,.133,0x9a7564],[4.694,6.602,.081,0x574039],[5.011,6.635,.054,coffee],[5.299,6.632,.139,0x987366]]){
    ring(0,0,y,r-.089,.22,t,c,6,16,-Math.PI/2,Math.PI/2)
   }
   for(let j=-8;j<=8;j++)frame(0,0,j*11.25,()=>{
    B(0,6.581,3.754,.026,.077,.936,coffee,6)
    B(0,5.842,3.056,.167,.163,.119,0xffefc8,4)
   })
   for(let s of pair)frame(0,0,-s*18.05,()=>{
    lettering(0,6.561,6.197,s>0?'理':'物',1.884,1.884,0xfff3d9,false,false,true)
    for(let t of pair)B(.231*t,6.428,5.363,.049,.071,.316,0xb7a694,6)
   })
  })
  soft(0,2.369,11.93,8.67,0,1.247)
 })
 // 生科院。西侧留架空连廊，东侧独立门厅与前后排以短桥相接。
 place('bio',1002.965,411.261,-26.227,[1014.667,430.165,1003.17,411.623],()=>{
  const h=22.497,b=4.767,p={base:0x78594c,stone:0xe3d6c0,piers:2,gap:3.039,sills:true,style:'slit',gl:0x405967}
  const edge=0xc7b79e,rail=0x2b3239,lintel=0xf7eddb,flank=0xd6c9b7
  function moulding(x,z,y,w,t=.4){
   B(x,z+.051,y-.195,w,t,.178,edge,6)
   B(x,z+.103,y-.067,w+.103,t+.127,.194,p.stone,6)
   B(x,z+.169,y+.097,w+.204,t+.173,.114,lintel,6)
  }
  function courses(x,w,z=0){
   B(x,z+.073,0,w+.061,.242,.736,coffee,12)
   B(x,z+.106,.657,w+.11,.327,.129,0x977c6b,6)
   B(x,z+.064,b-.498,w+.058,.231,.299,coffee,6)
   B(x,z+.178,b-.255,w+.193,.477,.254,0x937a67,6)
   for(let y of [17.771,21.385]){
    moulding(x,z,y,w)
    B(x,z+.069,y+.211,w,.237,.646,flank,12)
   }
  }
  function bay(x,z=0){
   B(x,z+.165,1.163,1.826,.153,2.627,rail)
   B(x,z+.253,1.228,1.716,.078,2.501,0x3f5b66,55,noise(x,1))
   B(x,z+.194,1.048,1.923,.38,.146,0xa38a74,6)
   for(let s of pair)B(x+s*1.048,z+.146,.822,.288,.291,3.329,0x987863,12)
   for(let [j,y] of [6.337,9.501,12.656,15.505,19.829].entries()){
    let arched=j===3,high=j===4,w=high?1.353:1.292,t=arched?1.38:high?1.717:2.036
    B(x,z+.046,y-t*.5-.057,w+.301,.143,t+.146,flank,12)
    B(x,z+.127,y-t*.5,w+.093,.134,t+.038,rail)
    B(x,z+.186,y-t*.5+.047,w,.079,t-.061,tint(0x415c69,.84+.257*noise(x,j,3)),55,noise(x,j))
    B(x,z+.236,y+t*.244,w-.102,.023,.049,0x888f8c,6)
    if(arched)fanlight(x,z+.178,y+t*.5,w*.5,0x446171)
    B(x,z+.166,y-t*.5-.111,w+.263,.344,.121,high?edge:flank,6)
   }
  }
  // Recess only the ground floor entrance bay so the street-facing
  // vestibule and sliding doors remain clear of the upper masonry.
  function hall(w,d){
   B(0,-d*.5,b,w,d,h-b-.318,p.stone,12)
   B(0,-d*.5-1.41,0,w,d-2.82,b,p.base,12)
   for(let s of pair)B(s*(w+5.962)/4,-d*.5,0,(w-5.962)/2,d,b,p.base,12)
   frame(0,-d*.5,0,()=>{
    sides(w,d,(l,i)=>wallRow(l,h,b,5,i,p),14)
    parapet(w,d,h,lintel)
   })
   cover(0,-d*.5,w+.38,d+.38)
  }
  function gate(primary){
   const cy=13.529,inner=2.199,outer=3.097,mid=.5*(inner+outer)
   // Deep coursed stone piers flank a full-height curtain wall. The outer
   // fan is fine steel, the inner arch is a ring of pale limestone voussoirs.
   B(0,.048,4.411,9.195,.129,15.233,rail)
   // The lower glass is shaded by the tree line. The window above the
   // fan catches the sky. Several smaller opening lights sit in the grid.
   for(let j=-4;j<=4;j++){
    const x=j*1.027
    for(let i=0;i<3;i++){
     const col=[0x355057,0x3c555e,0x476470][i]
     B(x,.123,4.47+i*3.023,1.022,.082,3.007,tint(col,.873+.202*noise(j,i,3)),3,noise(j,6+i))
    }
    B(x,.121,13.541,1.021,.077,6.119,tint(0x76a0b4,.879+.113*noise(j,1)),3,noise(j,8))
   }
   for(let j=-4;j<=4;j++)B(j*1.025,.198,4.482,.057,.087,15.142,rail)
   const spandrels=[4.951,5.986,6.551,7.484,8.549,9.506,10.267,11.127,11.573,12.484,13.529,14.27,14.877,15.51,16.26,17.09,18.17]
   for(const y of spandrels)B(0,.202,y,9.189,.083,.051,rail)
   for(const [u,j] of [[-3.86,1],[1.53,4],[-1.56,7],[3.671,9],[-1.561,10],[.49,13],[3.529,14]]){
    const lo=spandrels[j]+.023,h=spandrels[j+1]-lo+.006
    B(u,.236,lo,.577,.049,h,0x293b47)
    B(u,.262,lo+.059,.483,.048,h-.111,0x5d889e,3,.256)
   }
   function halfRing(r,z,g,c,n){
    for(let j=0;j<n;j++){
     let a=Math.PI*j/n,t=a+Math.PI/n
     overheadBar(r*cos(a),z,cy+r*sin(a),r*cos(t),z,cy+r*sin(t),g,c)
    }
   }
   halfRing(4.214,.326,.139,rail,24)
   halfRing(1.222,.306,.069,rail,14)
   halfRing(mid,.178,outer-inner,lintel,16)
   for(let j=0;j<=16;j++){
    let a=j*Math.PI/16
    overheadBar(inner*cos(a),.628,cy+inner*sin(a),(outer-.019)*cos(a),.628,cy+(outer-.019)*sin(a),.025,edge)
   }
   for(let k=0;k<=10;k++){
    let a=k*Math.PI/10,c=cos(a),t=sin(a),len=min(4.576/(abs(c)+.0001),5.979/(t+.0001))
    overheadBar(outer*c,.312,cy+t*outer,c*len,.312,cy+t*len,.058,rail)
    if(k%2)overheadBar(.19*c,.317,cy+t*.19,c*inner,.317,cy+t*inner,.063,rail)
   }
   B(0,.312,cy,.575,.126,.151,rail)
   B(0,.309,cy+.151,.402,.125,.11,rail)
   for(let s of pair){
    let x=5.707*s
    B(x,-.298,6.141,2.237,2.226,17.594,p.stone,12)
    B(x,-.236,0,2.297,2.347,6.157,p.base,12)
    B(x,.806,.679,2.632,.662,.301,0xa08672,6)
    B(x,.98,5.726,2.544,.393,.426,0x886453,6)
    for(let y of [6.31,16.457,19.853,21.419])moulding(x,.889,y,2.315,.447)
    for(let j=0;j<3;j++)B(x,.875,17.124+.413*j,2.363,.225,.373,bone,12)
    for(let t of pair)B(x+1.039*t,.816,6.527,.117,.19,9.806,flank,12)
    B(s*mid,.298,.914,outer-inner,.652,cy-.914,lintel,12)
    B(s*2.121,.287,4.941,.073,.119,8.611,rail)
    for(let j=0;j<3;j++)B(s*(3.14+.714*j),.298,4.488,.054,.089,9.048,rail)
   }
   // The crown is recessed behind the parapet in three tiers, with a
   // shadowed strip of vertical fins under the upper cornice.
   B(0,-.885,19.647,13.681,3.314,4.181,p.stone,12)
   B(0,.782,21.825,8.883,.196,1.322,0x75695d,18)
   B(0,.812,20.019,9.013,.173,1.189,0xb4a493,12)
   for(let i=-11;i<=11;i++)B(.382*i,.971,21.941,.107,.196,1.031,flank,6)
   for(let y of [19.703,21.466,23.693])moulding(0,.894,y,13.695)
   B(0,.221,23.836,13.669,1.935,.083,lintel,6)
   if(primary){
    // South gate, 10-01. The shallow stone lintel ends flush with the
    // seal. Six sliding-door panes and the transom remain independent.
    B(0,.402,4.271,9.221,.663,.488,0xcbbda8,12)
    B(0,.458,4.201,9.237,.713,.131,0xb3a896,6)
    B(0,.584,4.716,9.254,.588,.151,0xeee1c9,6)
    B(0,.651,4.858,9.279,.533,.071,0xada496,6)
    for(const s of pair){
     const u=s*5.703
     B(u,.927,1.04,2.325,.126,4.646,0x795d50,12)
     for(let i=0;i<12;i++)B(u,.99,1.039+i*.38,2.335,.048,.046,0x55443b,6)
     B(u,.981,5.316,2.496,.253,.278,0x665246,6)
     B(u,.931,5.568,2.62,.466,.108,0x937969,6)
     B(u,.987,5.652,2.699,.529,.14,0x755b4d,6)
     B(s*2.603,.32,.918,.864,.371,3.289,0xf2e4cf,12)
     B(s*2.603,.434,.92,.875,.197,.107,0xb9ac96,6)
     B(s*1.62,.298,1.927,1.048,.031,.069,0x457268,6)
     for(let j=0;j<5;j++)B(s*1.62+(j-2)*.158,.32,1.95,.086,.017,.021,0xcfdfd2)
    }
    // The narrow right pier holds seven small plaques on dark stand-offs.
    for(const [i,c] of [0xdca84f,0xe4b456,0xd6a95b,0xe2b04c,0xd7a58d,0x5d5650,0xd2c5ac].entries()){
     let u=5.706+(i%3-1)*.651,y=3.039-.53*floor(i/3)
     B(u,1.011,y-.036,.529,.053,.377,0x5b473b,6)
     B(u,1.065,y,.503,.077,.34,c,6)
     if(i===4)B(u,1.111,y+.179,.334,.024,.076,0x994737,6)
     for(let j=0;j<2;j++)B(u,1.111,y+.071+j*.066,.341-.065*j,.019,.025,i===5?0xb8ae96:0x735a41,6)
    }
    B(.704,.646,4.949,4.968,.083,1.411,0x304652,76,.227)
    lettering(.727,.718,5.868,'生命科学学院',4.567,.816,0x463f39,false,false,true)
    lettering(.695,.769,5.909,'生命科学学院',4.567,.816,0xeddfc4,false,true,true)
    lettering(.728,.726,5.125,'School of Life Sciences',4.529,.306,0x5b5244)
    lettering(.701,.768,5.149,'School of Life Sciences',4.529,.306,0xe8d8b9,false,true)
   }else{
    B(0,1.307,4.26,9.319,2.439,.499,flank,12)
    moulding(0,2.466,4.856,9.337)
    for(let s of pair)B(s*3.528,1.958,.819,.587,.526,3.531,lintel,12)
   }
   const crest=primary?-2.32:0
   for(let j=-6;j<=6;j++)B(crest,.679,5.628+(j-.5)*.105,1.37*sqrt(1-(j/6.55)**2),.14,.107,0xfff3da,6)
   for(let i=0;i<32;i++){
    const a=PI*i/16,d=PI*(i+1)/16
    for(const r of [.649,.406])overheadBar(crest+r*cos(a),.777,5.627+r*sin(a),crest+r*cos(d),.777,5.627+r*sin(d),.022,0xb7735e)
   }
   lettering(crest,.812,5.641,'復旦',.703,.358,0xb75441,true,false,true)
   lettering(crest,.812,5.127,'1905',.368,.117,0xb8604c)
   for(let j=0;j<16;j++){
    const a=.221+j*.18
    B(crest+.528*cos(a),.785,5.639+.528*sin(a),.064,.024,.077,0xb47966,overheadSteel,a-H)
   }
   for(let i=-2;i<=2;i++)B(1.79*i,primary?.597:1.656,primary?4.171:4.323,.164,.157,.092,glow,4)
   // Shallow entrance hall with a second glazed wall set behind the sliding
   // doors. The independent upper transom leaves both doors free to slide.
   B(0,-1.392,.113,6.092,3.022,.801,pave,12,-1.517)
   B(0,-2.757,.909,5.977,.155,3.184,0xcbbca7,12)
   B(0,-2.643,.947,3.263,.147,2.712,0x3d4d58,76,.339)
   for(let i=-2;i<=2;i++)B(.816*i,-2.528,.919,.083,.097,2.77,rail)
   for(let y of [1.017,2.041,3.049,3.518])B(0,-2.52,y,3.302,.118,.081,rail)
   B(0,-1.202,3.719,6.049,2.616,1.066,p.stone,12)
   for(let s of pair){
    B(s*2.593,-1.191,.904,1.019,2.794,2.881,flank,12)
    B(s*1.616,.159,.926,1.053,.119,2.65,0x475e68,76,.287)
    B(s*3.858,.118,.911,1.553,.135,3.587,0x3d5e68,28,.312)
    for(let i=-1;i<=1;i++)B(s*(3.85+.71*i),.234,.927,.059,.103,3.495,rail)
    for(let y of [1.033,1.973,3.432,3.953]){
     B(s*3.85,.229,y,1.521,.083,.058,rail)
     if(y<3.5)B(s*1.622,.242,y,1.136,.061,.074,rail)
    }
    for(let i of [1.123,2.149])B(s*i,.227,.924,.062,.106,2.618,rail)
    B(s*2.058,-1.183,1.964,.071,.412,.713,0x825f43)
    B(s*2.013,-1.183,2.005,.033,.326,.589,0xe6d3b0)
    B(s*.931,-1.249,3.681,.86,.217,.062,glow,4)
   }
   B(0,.232,3.563,4.443,.159,.938,0x3a5964,28,.134)
   B(0,.271,3.512,4.448,.202,.123,rail)
   for(let i=-3;i<=3;i++)B(i*.728,.331,3.568,.058,.073,.873,rail)
   jwPairOfDoors(0,.497,.937,2.113,2.579,0x425864)
   B(0,.556,.914,4.391,1.162,.021,primary?0xc17b24:0x904d2e,6)
   const w=primary?9.683:9.322,front=primary?4.911:3.063,step=primary?.381:.349
   B(0,front*.5,0,w,front,.914,0xdccab0,12,-1.731)
   for(let j=0;j<6;j++){
    let top=.914-.141*j
    B(0,front+step*(j+.501),.043,w+.007,step+.008,top-.045,j%2?0xc6b7a4:0xd4c4b2,12)
    B(0,front+step*(j+.984),top-.057,w+.012,.063,.057,lintel,6)
   }
  }
  function tower(x,w,m=3){
   B(x,-.539,0,w,2.777,22.609,p.stone,12)
   B(x,-.51,0,w+.117,2.93,b,p.base,12)
   courses(x,w,.98)
   for(let i=0;i<m;i++){
    let u=x+(i-(m-1)/2)*(m===4?1.473:1.829),ww=m===4?.869:1.063
    B(u,1.042,1.164,ww+.079,.217,2.658,0x425b6c,55,noise(u,1))
    B(u,.913,4.855,ww+.211,.196,12.231,rail)
    for(let j=0;j<7;j++)B(u,1.043,5.004+j*1.709,ww,.131,1.574,0x435769,28,noise(u,j))
    B(u,1.115,4.918,.061,.071,12.061,rail)
    B(u,1.014,18.759,ww,.119,1.778,0x385669,55,noise(u,4))
    B(u,1.052,18.667,ww+.283,.296,.104,flank,6)
   }
   B(x,.962,17.087,w-.397,.326,.478,flank,12)
   B(x,.463,22.476,w,.823,1.655,flank,12)
   B(x,.522,23.832,w+.192,1.077,.22,lintel,6)
   for(let s of pair){
    B(x+s*(w*.5-.169),.973,4.756,.213,.217,12.827,cream,12)
    B(x+s*(w*.5-.217),-.516,22.492,.463,2.752,1.628,flank,12)
   }
  }
  function row(w,d,base,mask=15,plant=true){
   frame(0,-d*.5,0,()=>wing(w,d,base,b,5,{...p,plant,mask}))
  }
  // Young trees in irregular clusters at the edge of the forecourt.
  // These pegs leave a gap for both ramps and the view from the inscription.
  function courtTree(x,z,H,k,grate=false){
   const R=H*(z<0?.244:grate?.28:.317),phase=noise(x,z)*Math.PI*2
   const wood=0x654632,green=.229+.104*noise(k,x)
   const dx=.326*cos(phase),dz=.243*sin(phase)
   B(x,z,0,.256,.259,H*.314,wood)
   overheadBar(x,z,H*.234,x+dx,z+dz,H*.793,.196,wood)
   if(grate){
    B(x,z,.062,1.378,1.346,.043,0x988065,6)
    B(x,z,.102,1.157,1.129,.034,0x5e4a36)
    for(let j=0;j<7;j++){
     let a=j*2.3982
     B(x+.397*cos(a),z+.381*sin(a),.134,.249,.217,.148+.073*cos(j),j%2?0x758944:0x52733a,2)
    }
   }
   B(x+dx,z+dz,H*.563,R*1.267,R*1.182,H*.366,0xd1cdc7,1,green)
   B(x+dx,z+dz,H*.807,R*.813,R*.746,H*.185,0xd8d4bb,1,green)
   for(let i=0;i<7;i++){
    let a=i*2.399+phase,r=R*(.738-.047*i)
    let u=x+dx+r*cos(a),v=z+dz+r*sin(a),t=max(2.703,H*(.497+.054*i))
    overheadBar(x+dx*.361,z+dz*.361,H*(.236+.047*i),u,v,t+.323,.124-.009*i,wood)
    const w=R*(1.18-.039*i),tone=0xbab5aa
    B(u,v,t-.526,w,w*.967,H*.217,tint(tone,.83+.172*noise(i,z)),1,green)
    B(u-.173*cos(a),v-.142*sin(a),t+.316,w*.846,w*.776,H*.179,tint(tone,1.043),1,green)
    B(u+.423*cos(a),v+.353*sin(a),t+.271,w*.695,w*.618,H*.121,tint(tone,.912),1,green)
   }
   soft(x,z,R*2,R*1.747,0,1.182)
   busy.push([...dot(x,z),H*.244*.886]);treeCount++
  }
  function bankBush(x,z){
   if(x>46){
    B(x,z,.393,1.527,1.354,.528,0x486431,2)
    B(x,z,.817,1.163,1.141,.347,0x53703a,2)
   }
   for(let i=0;i<7;i++){
    let a=2.4*i,r=.692*sqrt(i/7)
    B(x+r*cos(a),z+r*sin(a),.092,.679,.684,.922-.519*r,[0x4b682f,0x445b36,0x546f31][i%3],2)
   }
  }
  hall(17.724,12.747)
  gate(true)
  for(let s of pair){
   const len=s>0?44.062:47.411
   bay(s*7.827,.016)
   frame(s*8.222,-.284,s*9.487,()=>{
    frame(s*len/2,0,0,()=>{
     row(len,10.966,h,14,false)
     courses(0,len)
     B(0,-8.196,h+.139,len-4.29,.661,.324,steel,6)
     condenser(s*len*.156,-7.053,h+.137,8,1.637)
     attic(-s*len*.363,-6.774,h+.137,2.268,4.494,1.268,flank)
     for(let i=-3;i<=3;i+=2){
      let x=s*len*.156+i*1.637
      B(x,-5.319,h+.169,1.002,2.227,.367,flank,6)
      B(x,-3.297,h+.135,1.555,1.448,1.279,0xd6d5cb,19)
     }
    })
    let xs=[2.484,5.558,8.603,11.667,14.724,17.773,20.837]
    xs.push(...(s<0?[32.033,34.862,37.711,40.552,43.397,46.137]:[32.716,35.759,38.804,41.852]))
    for(let x of xs){
     let u=s*(x-1.523)
     bay(s*x)
     B(u,.091,b,.219,.251,12.739,lintel,12)
     B(u,.232,b+.117,.056,.061,12.577,edge,6)
     B(u,.158,16.669,.363,.344,.382,flank,6)
    }
    tower(s*26.731,9.062)
    frame(s*(len-.591),-5.483,-s*90,()=>tower(0,11.18,4))
   })
   const Z=s<0?-42.972:-42.309,W=s<0?53.584:46.816
   frame(s<0?-37.853:35.026,Z,s<0?-9.631:11.159,()=>{
    row(W,11.64,h)
    if(s>0)frame(17.793,-11.51,0,()=>row(10.558,11.574,17.484))
    frame(W*.5*s,-5.747,-90*s,()=>wing(12.027,3.722,24.101,b,5,{...p,mask:1}))
   })
  }
  frame(45.718,-22.609,-80.513,()=>{
   hall(28.142,11.264)
   for(let s of pair){
    courses(s*10.397,7.394)
    for(let x of [8.331,11.396])bay(s*x)
   }
   condenser(-4.548,-6.811,h+.139,5,1.708)
   gate(false)
   reserve(...dot(0,9.771),17.3,19.23,A)
   for(let s of pair){
    courtTree(11.881*s,6.678,7.878,4,true)
    bankBush(10.525*s,7.495)
   }
  })
  // A pair of round staircase cores project from the narrow northern wing.
  // The inward one terminates the cross path, the other faces the access road.
  frame(.511,-48.605,0,()=>row(27.442,8.496,18.423,5,false))
  for(let s of pair)frame(1.047,-53.267+2.317*s,s<0?180:0,()=>{
   const R=9.115
   prism(R,13.585,b,p.stone,20)
   prism(R+.114,b,0,p.base,20,true)
   ring(0,0,.038,R+.113,.184,.816,coffee,6,9,-.45*Math.PI,.45*Math.PI)
   ring(0,0,4.375,R+.113,.256,.317,flank,6,9,-.45*Math.PI,.45*Math.PI)
   ring(0,0,17.514,R+.137,.47,.358,lintel,6,9,-.45*Math.PI,.45*Math.PI)
   disc(0,0,18.296,R-.247,.146,0xa4a792,49,32)
   for(let i=-4;i<=4;i++)frame(0,0,i*18,()=>{
    if(i||s>0)B(0,R+.164,1.232,1.456,.199,2.337,0x465869,55,noise(i,s))
    for(let y of [6.344,9.499,12.687,15.865]){
     B(0,R+.069,y-1.002,1.316,.176,1.991,0x425c6c,55,noise(i,y))
     B(0,R+.153,y-1.123,1.590,.274,.13,flank,6)
    }
    B(1.226,R+.024,5.162,.179,.183,12.296,lintel,12)
   })
   if(s<0){
    door(0,R-.053,2.502,.099,3.649,rail,0x394f59)
    B(0,R+1.142,4.042,4.931,2.897,.376,lintel,6)
    moulding(0,R+2.534,4.408,5.032)
    B(0,R+1.443,.013,5.152,3.221,.085,0xd6c7ad,12,-1.61)
   }
  })
  // Both short links are supported at the ends. Their centres cross the
  // footpath so there is no middle post at ground level.
  for(let [x,z,u,v,w] of [[43.016,-36.734,43.653,-41.582,2.147],[38.384,-9.288,37.39,-5.639,2.088]]){
   between(x,z,u,v,L=>{
    B(0,0,4.386,L+.33,w,3.466,flank,12)
    B(0,0,4.941,L+.37,w+.215,.233,lintel,6)
    B(0,0,7.656,L+.372,w+.223,.241,lintel,6)
    for(let s of pair)line(round(L/1.373),L,(a,step)=>{
     B(a,s*(w*.5+.05),5.181,step-.124,.177,2.22,0x425a67,28,noise(x,a))
    })
   })
  }
  bridge(-35.277,-41.07,-29.785,-8.171,2.249)
  frame(-30.777,-29.648,-9.488,()=>{
   wing(3.379,3.771,8.236,3.8,1,{...p,mask:4})
   door(.16,1.836,1.447,.076,2.724,rail,0x3c5665)
   B(.16,1.958,5.061,1.453,.206,1.965,0x455b6b,55,.337)
   moulding(0,1.885,4.066,3.468)
   B(.167,2.389,3.064,2.383,1.179,.188,flank,6)
  })
  // The paths, including the two crossings, form one paved mesh.
  reserve(...dot(.16,-16.84),2.86,6.698,A)
  reserve(...dot(.965,-29.441),38.05,23.539,A)
  for(let [x,z,H,k] of [[-50.43,-13.311,6.94,5],[-41.071,-15.86,5.473,1],[-29.119,-20.388,5.084,3],[-19.477,-22.541,6.121,4],[-25.692,-36.651,7.359,2],[-12.882,-39.502,5.114,4],[-8.293,-34.788,4.078,1],[-11.713,-25.418,4.041,0],[7.625,-32.975,4.738,2],[11.794,-25.008,3.613,5],[22.11,-17.798,3.761,5],[29.054,-18.001,5.25,2],[29.15,-34.071,7.319,1],[24.471,-39.767,4.888,6],[11.629,-16.121,5.473,5],[-10.54,-15.638,4.614,3]])courtTree(x,z,H,k)
  for(let j=0;j<4;j++){
   let v=-34.218+j*3.882
   bankBush(28.761,v)
   if(j!==1)bankBush(-20.449,v)
  }
  // Keep the masonry apron free of scattered trees.
  reserve(...dot(.774,10.019),40.379,17.737,A)
  for(let s of pair){
   for(let j=0;j<3;j++){
    let x=(13.1+j*5.932)*s,z=5.036+.152*(abs(x)-10.482)+1.185*sin(7.661*j)
    courtTree(x,z,8.018+.856*sin(11*j+s),j+4,j<2)
    if(j%2===0)bankBush(x-1.138,z+(s<0&&j===2?.715:1.342))
   }
   for(let j=0;j<3;j++){
    let x=s*(16.631+.466*j)+(s>0?j===2?2.113:3.128:0),z=6.135+j*3.576+(s>0?1.512:0)
    // The eastern corner pit and the second roadside tree share a root bed.
    if(j!==0||s<0)courtTree(x,z,6.317+.49*j,j+12,true)
   }
  }
  // Four banks follow the bend of the street. Each car has a single
  // collision footprint so the wheel hubs and mirrors cannot snag a walker.
  const finishes=[0x303239,0xb3b9bc,0xefece5,0x485c71,0x4a4c55,0x909795,0xe5e0db,0x614940,0x303951]
  function compactCar(paint,style){jwCampusCar(finishes[paint],style)}
  function parking(x,z,angle,reverse,slots,key){
   const stride=2.581,width=stride*slots.length
   frame(x,z,angle,()=>{
    B(0,0,.02,width+.117,5.139,.044,0xa19b7b,12,-4.27)
    reserve(...dot(0,0),width+.352,5.421,A)
    for(let i=0;i<=slots.length;i++){
     let u=(i-.5*slots.length)*stride
     B(u,0,.064,.087,5.082,.016,0xd7b267,6)
     if(i===slots.length)continue
     u+=stride*.5
     for(let s of pair){
      B(u+s*.664,0,.061,.547,4.967,.011,tint(0x838969,.949+.106*noise(i,s)),12,-4.27)
      B(u+s*.628,reverse?1.834:-1.834,.072,.426,.156,.119,0x656461,6)
     }
     const setback=key===2?max(0,.38-.144*i):0
     if(slots[i]>=0)frame(u+.071*sin(i*5),-.089+.107*cos(24*i)-setback,(reverse?180:0)+(i===3?179.7:0)+1.432*sin(i*7.81),()=>{
      compactCar(slots[i],(i+key)%5%3)
     })
    }
   })
  }
  parking(32.6,17.741,7.481,false,[1,0,5,4,2,0,6,-1,-1],0)
  parking(-36.46,14.035,-3.61,false,[-1,0,2,6,-1,4,1,0,-1,3,6],1)
  parking(-39.34,24.89,-3.619,true,[6,8,2,1,0,1,-1,0,6],0)
  // Keep the west end of this row empty where the Physics path curves
  // onto the street. Move the same nine cars to the straight section.
  parking(34.187,29.006,7.59,true,[0,5,0,6,2,3,2,6,2],2)
  // The survey pad is slightly offset from these four cars. Include the
  // eastern corner of the turning bay so the last wheels stay on the tiles.
  frame(-54.431,-24.968,-8.4,()=>{
   B(0,0,.011,14.823,8.12,.049,0xb3a18c,12,-2.03)
   reserve(...dot(0,0),14.988,8.365,A)
  })
  frame(-53.673,-26.196,-4.418,()=>{
   for(let i=-2;i<=2;i++)B(i*2.883,0,.06,.083,4.947,.011,0xead4a3,6)
   for(let i=-1.5;i<=1.5;i++)for(let s of pair)B(i*2.883+s*.648,-1.877,.063,.409,.149,.132,0x6a6862,6)
  })
  for(let j=0;j<4;j++)frame(-57.984+2.874*j,-25.863-.222*j,-9.013+.151*j,()=>compactCar(j*2,j%3))
  // Continue the entrance planting along the angled wings, behind parked
  // cars. Leave the street's rear entrance and its two walkways unobstructed.
  for(let s of pair)for(let j=3;j<=6;j++){
   const x=s*(13.1+j*5.932),z=5.036+.152*(abs(x)-10.482)+1.185*sin(7.661*j)
   const v=s<0?min(z,8.466):z
   courtTree(x,v,8.018+.856*sin(11*j+s),j+4)
   if(j%2===0)bankBush(x-1.138,v+(s<0&&j===4?.918:1.342))
  }
  for(let [x,z,h] of [[-52.833,11.121,7.223],[-55.76,13.59,7.535],[51.168,15.487,8.446],[58.075,17.524,8.147]]){
   courtTree(x,z,h,round(abs(x)))
  }
  for(let j=0;j<4;j++)bankBush(47.486+j*1.389,20.024+.194*j)
  lifeScienceStone()
 })
 // 生科院南门轴线的题名石。参照原版 bioMonolith 的分叉石顶、印章和两株羽毛枫。
 function lifeScienceStone(){
  const bark=0x724932,seal=0x9e281d
  frame(0,17.528,3.776,()=>{
   line(13,6.885,(x,w,j)=>{
    const length=3.509*sqrt(1-(x/3.446)**2)
    for(let i=1;i<=5;i++){
     const z=-.173-(length-.351)*noise(j,i)
     B(x+.132*cos(j*3+i),z,.225,.122,.111,.053+.077*noise(i,j),i%2?0x8bae49:0x749235)
    }
   })
  })
  frame(0,15.994,-.093/D,()=>{
   const granite=0xefcb9d
   for(let j=0;j<15;j++){
    let t=(j+.5)/15,y=.108+j*.218,w=1.861-.221*t-.337*t**11
    let z=.028+.047*sin(t*7.447)+.063*t,d=1.074-.184*t-.291*t**5
    let x=.031*sin(t*6.511)+.042*t
    B(x,z,y,w*.712,d,.218,tint(granite,.977+.051*noise(j,2)))
    B(x,z,y,w,d*.551,.221,tint(granite,.894+.059*noise(j,3)))
    B(x,z,y,w*.913,d*.849,.227,tint(granite,.943+.045*noise(j,4)))
    for(let s of pair){
     B(x+s*w*.389,z+d*.42,y+.033,.031+.021*noise(j,1),.028,.133,tint(granite,.905+.13*noise(j,s)))
     B(x+s*w*.247,z+d*.49,y+.071,.016+.027*noise(j,2),.037,.05+.106*noise(j,4),tint(granite,.938+.089*noise(j,s)))
    }
   }
   for(let s of pair){
    B(.019+s*.334,.111,3.356,.513,.678,.167,s>0?0xeaca9d:0xdfb694)
    B(.052+s*.334,.146,3.524,.391,.577,s>0?.152:.112,0xeac8a7)
    B(.048+s*.343,.173,3.614,.261,.396,s>0?.092:.057,0xe5be92)
   }
   for(let [j,t] of [...'生命科学学院'].entries()){
    let y=2.663-.389*j,k=Math.floor((y-.108)/.218),u=(k+.5)/15
    let z=.028+.047*sin(u*7.447)+.063*u+(1.074-.184*u-.291*u**5)/2
    lettering(.156,z+.047,y,t,.428,.452,0xa12620,false,false,true)
   }
   for(let j=0;j<24;j++){
    let a=j*Math.PI/12
    B(-.327+.217*cos(a),.532,2.461+.217*sin(a),.031,.032,.031,seal)
    B(-.327+.177*cos(a),.532,2.466+.177*sin(a),.026,.028,.026,seal)
   }
   lettering(-.324,.55,2.486,'復旦',.298,.174,seal,true,false,true)
   cover(0,0,1.901,1.158)
  })
  for(let [x,z,s,top] of [[-1.942,15.878,-1,2.316],[1.986,15.771,1,1.869]]){
   B(x,z,.137,.074,.079,.838,bark)
   for(let j=0;j<9;j++){
    let a=2.3976*j+s*.66,u=x+(.477+.044*j)*cos(a),v=z+.559*sin(a),y=top-.239-j*.107
    overheadBar(x,z,.713,u,v,y,.033,bark)
    for(let i=0;i<6;i++){
     let q=a+.792*i,c=[0x93422c,0xb44a32,0xd96838,0xad3822,0x843525][(j+3*i)%5]
     let r=.287+.072*cos(i+j),dx=u+r*cos(q),dz=v+.254*sin(q),t=y+.027+.125*sin(5*i+j)
     if(i%2===0)overheadBar(u,v,y,dx,dz,t+.06,.025,bark)
     B(dx,dz,t,.256,.203,.142,c,2,0,q)
     B(dx+.137*cos(q),dz+.144*sin(q),t-.052,.168,.133,.116,tint(c,1.134),2,0,-q)
     B(dx-.092*cos(q),dz-.086*sin(q),t+.066,.197,.151,.124,tint(c,.871),2,0,q+.7)
     B(dx+.156*sin(q),dz-.116*cos(q),t-.041,.143,.138,.086,tint(c,.928),2,0,q-.5)
    }
   }
  }
  for(let s of pair){
   B(5.449*s,4.936,.026,1.227,4.544,1.083,0xae9986,12)
   B(5.449*s,4.943,1.049,1.315,4.627,.112,0xd7c3ab)
   for(let j=0;j<3;j++){
    const z=3.133+j*1.602
    B(5.449*s,z,1.158,1.172,1.276,.416,0x47602e,2)
    B(5.449*s,z,1.396,1.256,1.197,.473,0x537033,2)
    for(let i=0;i<12;i++){
     let a=i*2.3987,r=.622*sqrt(i/12)
     B(5.449*s+r*cos(a),z+r*sin(a),2.058-.105*j-.516*r,.489,.447,.342+.071*cos(i),[0x617d32,0x566c36,0x516728][i%3],2)
    }
    let x=s*(5.202+3.781*j)
    frame(x,16.969+x*.071,3.724,()=>{
     B(0,0,.088,1.067,.653,.666,0x8f442d)
     for(let q=-5;q<=5;q++)B(.091*q,.328,.113,.082,.053,.607,q%2?0x984f34:0x894532)
     B(0,0,.707,1.096,.669,.055,0x7e402b,6)
     B(0,0,.732,1.006,.575,.045,0x47372b)
     for(let t of pair)B(.52*t,.331,.123,.057,.071,.671,bark)
     for(let i=-2;i<=2;i++){
      B(i*.173,0,.765,.217,.473,.239+.039*cos(i),0x59833c,2)
      for(let q=-1;q<=1;q++)B(i*.181+.023*cos(q),q*.158,.944+.049*cos(q*6.622+i),.101,.132,.096,[0xffb640,0xce3426,0xda5728][(i+3+j+q)%3],6)
     }
    })
   }
  }
 }
 // 化学楼的三座内院由四条纵向连楼分隔。屋顶用管架和风机区分不同实验翼。
 place('chem',1283,385.45,12.15,[1271.274,402.257,1282.791,386.424],()=>{
  const h=27.615,b=4.526,L=43.454,d=13.035,p={base:0x7a5648,stone:0xf0ddc4,trim:0xfff1d9,piers:2,sills:true,gap:3.524}
  function labEquipment(x,z,n,length,yaw=0){
   frame(x,z,yaw,()=>{
    let y=h+.278
    B(0,0,y,length,2.319,.419,steel,6)
    for(let s of pair)B(0,s*1.787,y+.11,length+.457,.336,.369,s>0?0x6a8087:0xc9c9b9,6)
    line(n,length,(u,gap,k)=>{
     B(u,0,y+.411,gap*.788,1.745,.966,0xe3dfcc,19)
     B(u,0,y+1.376,1.495,1.266,.126,iron,18)
     B(u,1.881,y+.133,.289,.64,1.604,steel,6)
     B(u,1.863,y+1.666,.62,.911,.209,cream,6)
     if(k%3===1){
      B(u,-1.818,y,.548,.592,2.563,0xb1b3a6,6)
      B(u,-1.818,y+2.442,.794,.761,.247,cream,6)
     }
    })
   })
  }
  for(let rear of [false,true]){
   frame(-1.849,rear?-L+d*.5:-d*.5,0,()=>{
    wing(98.674,d,h,b,7,{...p,mask:2,cornerReturn:rear?null:1})
   })
   for(let s of pair){
    labEquipment(25.626*s,rear?-L+6.516:-d/2,10,31.834)
    attic(s*5.985,rear?-L+6.11:-6.993,h+.253,6.754,4.576,1.989)
   }
  }
  for(let u of [-44.372,-15.61,15.61,43.373]){
   let w=abs(u)<20?11.467:u<0?13.644:12.412
   frame(u,-L*.5,0,()=>{
    wing(w,L-d*2,h-.026,b,7,{...p,mask:u< -30?2:u>30?8:0})
    labEquipment(0,0,4,12.462,90)
   })
  }
  // Matching paired lights below the arched upper row, on the rear
  // wall and on all four sides of the three open courtyards.
  function chemBay(x,w){
   for(let j=0;j<6;j++)for(const s of pair)
    panes(x+s*w*.211,.095,5.303+3.219*j,.358*w,1.538,glass,14,j+s)
   panes(x,.176,.794,.647*w,2.644,glass,14,x)
   B(x,.157,.636,.694*w,.394,.16,cement,6)
   B(x,.089,24.668,w*.745,.142,.541,ink)
   arch(x,.057,25.202,w*.744,.817,.266,p.trim,3,0,glass)
   B(x,.243,24.708,.111,.161,1.233,bone,6)
   B(x,.142,24.332,w-.343,.369,.216,bone,6)
   B(x,.196,26.475,w,.382,.101,p.trim,6)
   for(const s of pair)B(x+s*w*.463,.073,4.516,.192,.227,21.981,bone,12)
  }
  for(const s of pair){
   frame(0,s<0?-d:d-L,s<0?180:0,()=>{
    for(const x of [-29.44675,0,29.25525])
     for(let i=-2;i<=2;i++)chemBay(x*s+i*3.103,3.071)
   })
   for(const x of s<0?[-21.3435,9.8765,37.167]:[-37.55,-9.8765,21.3435])
    frame(x,-L/2,-s*90,()=>{for(let i=-2;i<=2;i++)chemBay(i*3.458,3.416)})
  }
  frame(0,-L,180,()=>{
   for(let i=-9;i<=9;i++)chemBay(i*3.988,3.936)
   chemBay(46.403,3.996)
   for(const s of pair)frame(s*40.503,0,0,()=>{
    // The masonry is inset into the grade-matched cut in the north walk.
    const w=4.804
    B(0,.277,b,w,1.321,27.168-b,p.stone,12)
    B(0,.381,0,w+.027,1.532,b,p.base,12)
    B(0,.391,.047,w+.119,1.626,.287,0x694f43,6)
    B(0,.876,4.329,w+.113,.743,.287,cement,6)
    B(0,.991,4.75,w*.487,.222,19.993,0x524039,6)
    for(const sign of pair){
     const x=sign*(w*.5-.287)
     B(x,.962,4.594,.287,.232,22.739,bone,12)
     for(let j=0;j<5;j++)panes(x-sign*.295,1.001,5.156+j*3.689,.201,2.169,ink,15,j)
     B(x,1.015,25.275,.382,.179,1.489,p.trim,6)
    }
    for(const k of [-1,0,1]){
     const x=w*.158*k
     for(let j=0;j<6;j++){
      const y=6.232+3.219*j
      panes(x,1.133,y-1.319,w*.135,2.638,glass,15,j+k)
      B(x,1.281,y+.654,w*.145,.058,.053,iron)
      B(x,1.136,y-1.675,w*.159,.34,.347,bone,6)
     }
     panes(x,1.006,25.024,w*.118,1.835,ink,15,k)
    }
    for(let k=-1.5;k<=1.5;k++)B(k*w*.159,1.202,4.627,.196,.409,19.91,bone,12)
    B(0,1.174,24.398,w*.617,.558,.429,p.trim,6)
    for(const y of [26.305,26.722,27.191])B(0,.97,y-.095,w+.328,.741,.19,p.trim,6)
    if(s<0){
     door(0,.927,3.183,.058,3.491)
     B(0,1.79,3.699,4.042,1.741,.096,0x596a6f,31)
    }else{
     panes(0,1.225,1.424,w*.473,2.59,glass,14,1)
     panes(0,1.239,.489,w*.457,.766,glass,14,2)
    }
   })
  })
  // Chemistry, east end. The narrow face has five groups of three
  // windows. Deep stone piers stand in front of the dark glazing.
  frame(51.183,-L/2,-90,()=>{
   const w=L-7.308,t=3.219
   B(0,-2.011,0,w,3.864,b,p.base,12)
   B(0,-1.935,b,w,3.872,h-b,p.stone,12)
   B(0,-1.956,.043,w,4.031,.339,0x664f45,6)
   B(0,-1.942,b-.317,w,4.329,.312,0x97806e,6)
   B(0,-1.903,b-.042,w,4.476,.117,bone,6)
   B(0,-1.901,h-.669,w,4.128,.119,0x9e907d,6)
   B(0,-1.872,h-.455,w,4.417,.263,p.trim,6)
   B(0,-1.974,h,w,4.033,.132,0xa3a398,49)
   B(0,-.065,h,w,.421,.537,cream,6)
   cover(0,-1.961,w,4.181)
   for(let j=-2;j<=2;j++){
    const x=6.28*j,top=j===0?28.614:Math.abs(j)===1?27.396:25.54
    if(!j)B(0,-.756,h+.108,5.973,2.627,top-h-.226,p.stone,12)
    B(x,.138,4.561,5.81,.628,top-4.705,p.stone,12)
    B(x,.427,top-.233,5.975,.489,.246,p.trim,6)
    B(x,.552,top-.432,5.769,.188,.089,cement,6)
    B(x,-.011,3.733,5.961,.328,.367,0x785f50,6)
    for(const s of pair){
     B(x+s*2.607,.523,b,.476,.429,top-b-.084,bone,12)
     B(x+s*2.607,.634,top-.551,.539,.266,.265,p.trim,6)
     B(x+s*2.759,-.027,.057,.556,.278,3.959,0x806152,12)
     B(x+s*.709,.608,b,.158,.369,19.606,p.trim,6)
    }
    if(!j)for(const k of [-1,1])B(k*.704,.57,25.384,.199,.354,1.774,bone,12)
    for(const k of [-1,0,1]){
     const v=x+k*1.41
     for(let i=0;i<6;i++){
      const y=6.058+t*i
      panes(v,.454,y-1.072,1.118,2.143,glass,15,i+2*j+k)
      B(v,.57,y+.351,1.12,.096,.055,ink)
      B(v,.534,y+.864,1.148,.113,.235,0x615547,18)
      B(v,.571,y-1.171,1.178,.289,.119,bone,6)
     }
     B(v,.444,24.207,1.088,.117,.633,0x493d35,18)
     for(let u=-2;u<=2;u++)B(v+u*.192,.508,24.207,.041,.107,.632,0x736654,6)
     B(v,.511,24.124,1.207,.247,.103,bone,6)
     if(j===0)B(v,.423,25.522,1.106,.197,1.52,ink,15)
     B(v,-.017,.694,1.216,.184,2.589,0x48372e,6)
     panes(v,.004,.824,1.083,2.355,0x3b5968,15,k+j)
     B(v,.108,1.514,1.102,.068,.079,0x41372e)
     B(v,.116,2.462,1.102,.068,.068,0x41372e)
     B(v,.042,.649,1.235,.212,.129,0x987d69,6)
    }
   }
  })
  // The same glazed curve turns onto both long elevations. Each panel
  // follows a chord, with deeper reveals in the three window positions.
  for(const south of [true,false])frame(47.529,south?-3.654:3.654-L,south?0:-90,()=>{
   const angles=[0,10.53,21.998,29.5,37.2,52.8,60.5,68.002,79.47,90]
   const r=3.654,stone=0xe8d6bc,base=0x795b4c
   for(let i=0;i<9;i++){
    const d=(angles[i+1]-angles[i])*D*.5,c=cos(d),sn=sin(d)
    const glassBay=i===2||i===4||i===6,middle=i>2&&i<6
    frame(0,0,-(angles[i]+angles[i+1])*.5,()=>{
     const block=(r,y,ht,col,k=12,pull=0)=>{
      const depth=r*c-pull
      B(0,depth*.5,y,2*r*sn+.005,depth,ht,col,k)
     }
     if(middle){
      block(r,0,3.112,base,12,.442)
      block(r,0,.263,0x604d42)
      block(r,3.065,b-3.065,base,12,.16)
      B(0,r*c-.044,3.293,.473,.09,.683,0x2e3738,15,.094)
      B(0,r*c-.063,3.192,.549,.165,.102,0x99816c,6)
      for(const s of pair){
       const gap=r*sn-.228
       B(s*(.233+gap*.5),r*c-.118,3.111,gap,.236,1.307,base,12)
      }
      B(0,r*c-.118,3.987,2*r*sn,.237,.421,base,12)
     }else{
      block(r,0,b,base)
      block(r+.014,.201,.138,0x684e42,6)
     }
     block(r+.058,b-.233,.124,0x513e35,6)
     block(r+.174,b-.124,.223,0x90725c,6)
     block(r,b,h-b,stone,12,glassBay?.242:0)
     if(glassBay){
      const w=i===4?.814:.408,z=r*c
      for(const s of pair){
       const lip=r*sn-w*.5
       B(s*(w+lip)*.5,z-.152,b,lip+.003,.304,h-b,stone,12)
      }
      for(let j=0;j<6;j++){
       const y=6.097+j*3.292
       panes(0,z-.193,y-1.197,w,2.394,glass,15,i+j)
       B(0,z-.088,y+.33,w,.064,.057,ink)
       if(i===4)B(0,z-.106,y-1.196,.042,.076,2.391,iron)
       if(j<5){
        B(0,z-.117,y+1.203,w+.005,.239,.913,stone,12)
        B(0,z-.114,y+.935,w,.094,.254,0x63574b,18)
       }else{
        arch(0,z-.137,y+1.195,w,.478,.286,stone,4,0,ink)
        B(0,z-.129,y+1.664,w+.01,.262,h-y-1.664,stone,12)
       }
       B(0,z-.042,y-1.291,w+.081,.198,.105,p.trim,6)
      }
      B(0,z-.118,b,w,.241,.284,stone,12)
     }
     block(r+.16,h-.695,.138,cement,6)
     block(r+.336,h-.46,.27,p.trim,6)
     block(r+.023,h,.133,0xa3a398,49)
     B(0,(r+.121)*c-.189,h+.119,2*(r+.121)*sn+.004,.378,.422,cream,6)
    })
   }
   frame(0,0,-45,()=>{
    // The main arched light sits behind the curve. Vertical mullions,
    // a lower transom and a thin sill are visible from the pavement.
    panes(0,3.231,.32,1.931,2.76,0x385464,15,1)
    for(const s of pair){
     B(.934*s,3.391,.302,.134,.29,1.852,base,12)
     B(.867*s,3.333,.316,.056,.113,1.849,ink)
     B(.554*s,3.358,.318,.054,.113,.846,ink)
    }
    B(0,3.357,.296,.071,.109,2.765,ink)
    B(0,3.376,1.113,1.776,.107,.092,ink)
    B(0,3.399,.239,2.076,.356,.117,0x9d836e,6)
    for(let i=0;i<7;i++){
     const y=2.153+i*.133,l=.92*sqrt(1-((i+.5)/7)**2),t=1.023-l
     for(const s of pair){
      B(s*(1.023+l)/2,3.416,y,t,.282,.137,base,12)
      B(s*(l-.021),3.356,y,.059,.071,.141,ink)
     }
    }
   })
  })
  function tower(x,z,w,t){
   frame(x,z-.953,0,()=>{
    mass(w,4.231,t,b,p)
    frame(0,2.118,0,()=>{
     for(let s of pair){
      post(s*w*.414,.179,.553,b,t-b-.661,bone,cream)
      for(let j=0;j<6;j++)panes(s*1.017,.163,b+.685+j*3.238,1.373,2.445,glass,55,x+s)
     }
     lancet(0,.211,t-3.784,w*.489,2.315,sky,1.014,bone,5)
     door(0,.096,3.301)
     canopy(0,.243,w-.202,3.811,1.586,bone)
    })
   })
  }
  // The southwest tower looks over the cycle stands. A high window and
  // a band of small lights share its deep brown reveal at street level.
  frame(-48.475,0,0,()=>{
   cover(0,-.953,6.09,4.611)
   B(0,-1.382,-.009,5.84,3.532,b,p.base,12)
   B(0,-.939,.079,5.947,4.412,.32,0x604b43,6)
   B(0,.724,3.993,5.881,1.051,.405,p.base,12)
   B(0,.326,.373,3.288,.347,3.674,0x403a33)
   for(let s of pair){
    B(2.269*s,.727,.392,1.326,1.023,3.632,p.base,12)
    B(1.584*s,.683,.394,.093,.406,3.595,0x533f34,6)
    B(.598*s,.711,.387,.114,.229,2.174,ink)
   }
   for(let j=-1;j<=1;j++){
    panes(.995*j,.537,.418,.956,2.007,0x365568,15,j)
    panes(1.005*j,.561,2.567,.864,1.402,0x395362,15,j+2)
    B(j*1.005,.691,2.565,.054,.133,1.409,ink)
   }
   for(let j of [-1.5,-.5,.5,1.5])B(j*1.005,.798,2.442,.164,.418,1.559,0x77594a,12)
   B(0,.655,1.845,3.105,.137,.068,0x3e3e3c)
   B(0,.646,2.373,3.123,.163,.186,0x483932)
   B(0,.864,2.42,3.286,.369,.146,0x836153,6)
   B(0,.755,3.875,3.189,.486,.128,0x443631,6)
   B(0,.804,.316,3.406,.973,.125,0x7d6251,6)
   // The return meets the lower hall. Its narrow plinth follows the
   // inside edge of the footway, below the upper stone tower.
   B(-2.859,-.402,.331,.281,3.278,3.856,p.base,12)
   B(-.107,-.311,4.144,6.12,3.246,.313,0x876d5a,6)
   B(-.196,-1.697,4.355,6.383,6.049,.179,0xa18a73,6)
   B(-.191,-1.699,4.507,6.358,6.138,.146,p.trim,6)
   B(-.224,-1.913,4.552,5.812,5.628,23.562,p.stone,12)
   // On both faces three parallel lights run up to a recessed loggia.
   function face(w){
    const gap=(w-3.066)/2
    B(0,-.362,4.582,3.112,.136,22.533,0x453a33,18)
    for(let s of pair){
     B(s*(1.533+gap/2),-.211,4.614,gap,.422,22.808,p.stone,12)
     B(s*1.538,-.092,4.656,.115,.162,19.622,0xb9a789,6)
     B(s*1.736,-.159,24.618,.375,.35,2.557,bone,12)
    }
    for(let j=-1;j<=1;j++){
     const x=.981*j
     for(let i=0;i<6;i++){
      let y=4.868+3.223*i
      panes(x,-.29,y,.829,2.72,glass,15,j+i*2)
      B(x,-.174,y+1.868,.832,.037,.065,ink)
      B(x,-.217,y-.247,.874,.163,.269,0x9e8e7d,6)
      B(x,-.251,y+2.559,.826,.18,.166,0x56453a,18)
      B(x,-.178,y-.084,.875,.212,.087,bone,6)
     }
     panes(x,-.287,24.951,.894,1.935,0x365062,15,4+j)
    }
    for(let j of [-1.5,-.5,.5,1.5])B(.981*j,-.138,4.608,.192,.376,19.635,bone,12)
    B(0,-.167,24.138,3.097,.339,.774,p.stone,12)
    B(0,-.126,24.774,3.204,.365,.155,bone,6)
    for(let j=-1;j<=1;j++){
     let x=.93*j
     B(x,-.101,24.848,.182,.187,2.138,bone,12)
     B(x,-.114,26.726,.233,.229,.172,cream,6)
    }
    B(0,-.14,26.897,3.102,.282,.546,p.stone,12)
   }
   frame(-.207,1.243,0,()=>face(6.265))
   frame(-3.338,-1.702,90,()=>face(5.886))
   B(-.207,-1.714,27.381,6.269,5.926,.76,p.stone,12)
   for(let [y,g,w,c] of [[27.128,.18,.11,cement],[27.285,.237,.212,bone],[27.885,.194,.142,cream],[28.049,.185,.235,p.trim]]){
    B(-.211,-1.702,y,6.26+w,5.887+w,g,c,6)
   }
   B(-.207,-1.709,28.214,6.157,5.765,.101,0xb7ad9b,49)
  })
  // Deep, arched centre light between two stacks of slit windows.
  // The existing granite entrance and its glazed canopy remain below.
  frame(0,0,0,()=>{
   B(0,.076,9.132,6.105,.184,14.606,0x625144,18)
   for(let s of pair){
    B(4.991*s,.12,9.128,4.016,.436,14.599,p.stone,12)
    B(3.162*s,.632,9.129,.692,.963,14.619,p.stone,12)
    B(3.834*s,.632,9.136,.672,.789,14.603,bone,12)
    B(6.662*s,.703,9.131,.72,.856,14.658,p.stone,12)
    B(2.885*s,.882,9.158,.196,.933,14.622,bone,6)
    B(6.727*s,1.064,9.149,.221,.254,14.492,bone,6)
    B(2.546*s,.437,9.136,.588,.588,14.523,p.stone,12)
    B(2.198*s,.529,9.153,.234,.373,11.346,bone,12)
    B(1.686*s,.554,9.14,.352,.497,11.267,bone,12)
    B(1.513*s,.409,9.183,.086,.169,11.336,iron)
    for(let j=-1;j<=1;j++){
     const x=s*(5.253+.711*j)
     for(let k=0;k<5;k++){
      const y=8.093+3.219*k,lo=max(y,9.169)
      panes(x,.674,lo,.359,y+2.483-lo,0x33556c,15,j+k)
      B(x,.778,y+1.737,.374,.078,.046,ink)
      B(x,.767,lo-.046,.413,.452,.119,bone,6)
      B(x,.707,y+2.314,.379,.199,.185,0x635443,18)
      B(x,.638,y+2.466,.427,.674,k===4?.248:.706,p.stone,12)
     }
    }
    for(let j of [-1.5,-.5,.5,1.5]){
     const edge=abs(j)>1
     B(s*(5.253+j*.711),.666,9.14,edge?.407:.349,.686,14.542,p.stone,12)
    }
   }
   B(0,.327,9.127,4.591,.121,11.796,0x3f4d53,18)
   for(let i=0;i<4;i++){
    const y=9.19+i*2.926
    panes(0,.352,y,3.111,2.548,0x3c657c,15,i)
    B(0,.461,y+1.772,3.057,.098,.082,ink)
    B(0,.453,y+.032,.082,.082,2.489,ink)
    if(i>0){
     B(0,.536,y-.539,4.428,.424,.56,p.stone,12)
     B(0,.611,y-.126,4.432,.362,.16,bone,6)
    }
    for(let s of pair)B(s*1.976,.554,y,.202,.186,2.469,0x617786,15,.155)
   }
   // 09-04. A narrow glazed arch wraps the main stairwell arch.
   const crown=20.411
   B(0,.532,crown-.181,4.536,.376,2.771,0x333b40,18)
   B(0,.709,crown-.202,3.125,.236,.177,bone,6)
   for(let i=-10;i<=10;i++){
    const u=i*.222,h=sqrt(max(0,1.497**2-max(0,abs(u)-.112)**2))
    const upper=sqrt(max(0,2.258**2-u**2))
    if(h)B(u,.771,crown-.024,.225,.114,h+.026,0x37576c,3,.246)
    B(u,.756,crown+upper-.013,.225,.298,2.819-upper,p.stone,12)
   }
   for(const [r,g,z,d,c] of [[1.423,.105,.879,.146,ink],[1.676,.426,.814,.424,bone],[2.03,.327,.783,.114,0x313e46],[2.282,.217,.885,.23,p.stone]]){
    fanRim(0,crown,r,g,z,d,c,22)
   }
   for(const s of pair){
    B(s*1.698,.693,crown-.471,.377,.612,.492,bone,12)
    B(s*1.698,.762,crown-.168,.445,.576,.169,cream,6)
    B(s*2.212,.694,crown-.369,.23,.538,.416,p.stone,12)
    B(s*.736,.849,crown-.047,.061,.081,1.191,ink)
    B(s*1.414,.763,crown-.041,.174,.277,.09,iron)
   }
   B(0,.838,crown-.016,.077,.145,1.436,ink)
   B(0,.822,crown+1.448,.309,.481,.477,cream,6)
   B(0,.794,crown+2.083,.197,.329,.264,cream,6)
   B(0,.948,crown-.062,2.994,.091,.124,iron)
   B(0,.899,crown-.147,3.093,.207,.091,bone,6)
   B(0,.769,23.172,5.628,.743,.178,0xa38f75,6)
   B(0,.913,23.311,5.746,1.546,.347,0xb1a185,6)
   // The crown projects over the arch. Its top stops before the roof plant.
   B(0,-1.979,27.392,14.153,4.621,1.984,p.stone,12)
   B(0,.439,23.555,14.316,2.084,.566,p.stone,12)
   B(0,.517,23.971,14.521,2.171,.201,p.trim,6)
   B(0,.125,24.068,14.199,.689,4.386,0x5c5346,18)
   for(let s of pair){
    B(3.584*s,.863,24.121,1.343,1.265,4.433,p.stone,12)
    B(6.749*s,.767,24.112,.744,1.464,4.441,p.stone,12)
    for(let j of [-1.5,-.5,.5,1.5])B((5.291+.711*j)*s,.793,24.124,.362,1.21,4.345,p.stone,12)
    for(let j=-1;j<=1;j++){
     let x=(5.291+.711*j)*s
     panes(x,1.011,24.236,.356,2.294,0x355163,15,j+4)
     B(x,1.059,26.514,.389,.697,.616,p.stone,12)
     panes(x,.987,27.114,.356,.894,0x2e4554,15,j+1)
     B(x,1.064,27.998,.362,.672,.488,p.stone,12)
    }
    for(let j of pair){
     let x=s*(2.572+.206*j)
     B(x,1.194,24.108,.296,.322,4.305,bone,12)
     for(let y of [24.099,28.175])B(x,1.195,y,.371,.409,.205,cream,6)
    }
   }
   panes(0,.643,24.144,4.413,4.244,0x30516a,15,5)
   for(let j=-1;j<=1;j++)B(j*1.089,.774,24.133,.066,.105,4.265,iron)
   B(0,.914,26.101,4.519,.612,.312,p.stone,12)
   B(0,.602,28.371,14.213,1.82,.994,p.stone,12)
   for(let [y,g,d,c] of [[28.512,.179,1.668,bone],[28.979,.179,1.614,cream],[29.221,.189,1.732,p.trim]]){
    B(0,-1.252,y,14.627,2.506+2*d,g,c,6)
   }
   B(0,-1.327,29.361,14.366,5.682,.149,0xb5ab99,49)
  })
  for(let s of pair){
   tower(s*27.338,0,5.943,28.573)
   for(let [n,start,dist] of [[4,7.065,4.269],[s<0?4:5,30.448,s<0?3.817:3.409]])line(n,dist*n,(u,k,j)=>{
    const x=(start+u+n*dist*.5)*s
    for(let v of pair){
     panes(x+k*.196*v,.138,.868,k*.272,2.95,glass,28,j)
     for(let t=0;t<6;t++){
      let y=b+.706+t*3.195,x0=x+v*k*.182
      panes(x0,.144,y,k*.302,2.162,glass,55,t+j)
      B(x0,.234,y-.191,k*.328,.398,.192,cream,6)
     }
    }
    B(x+k*.493*s,.198,b,.357,.552,h-b-.627,bone,12)
    lancet(x,.08,h-3.315,k*.69,2.05,sky,1.003,bone,4)
   })
   // The chemistry entrance is flush with the inlaid court. Two inset
   // columns support the canopy, framed by six granite flutes per jamb.
   B(s*5.342,1.041,.066,3.944,2.655,6.863,0x775d52,12)
   B(s*5.342,1.199,.076,4.019,2.507,.347,coffee,6)
   for(let j=0;j<6;j++){
    const x=s*(4.454+j*.363)
    B(x,2.39,.513,.171,.051,6.006,0x4d3a32)
    B(x+.057,2.424,.515,.065,.061,5.987,0x886d5e,6)
    B(x-.093,2.418,.513,.038,.063,5.982,0xa28a73,6)
    B(x,2.412,6.447,.163,.097,.071,0x493934)
   }
   // Ten faces keep the silhouette round, with flush joints in the shaft.
   const x=s*1.961
   for(let k=0;k<5;k++){
    const a=k*PI/5
    B(x,1.804,.069,.772,.252,6.696,0x8f7b69,12,0,a)
    for(const y of [.71,1.629,2.548,3.467,4.386,5.305,6.224])B(x,1.804,y,.777,.254,.018,0x584b43,6,0,a)
    B(x,1.804,6.362,.813,.266,.164,0x6e584c,6,0,a)
    B(x,1.804,6.461,.871,.283,.29,0x91796c,6,0,a)
    B(x,1.804,.075,.91,.296,.224,0x67564b,6,0,a)
    B(x,1.804,.277,.847,.277,.092,0x917e6b,6,0,a)
   }
   // The upper stair lights reflect in the transom behind the canopy.
   for(const u of [.78,2.746]){
    B(s*u,.497,6.443,.078,.087,.318,0xe3eae8,4,.646)
    B(s*u,1.179,6.664,.094,1.423,.103,0xfffae4,4,.696)
   }
   for(const z of [1.279,2.211,3.116,4.038]){
    B(s*2.626,z,3.913,.179,.217,.147,0x454344,6)
    B(s*2.626,z,3.883,.096,.129,.044,0xfff9dd,4,.769)
   }
   const [lx,lz]=dot(s*2.626,2.211)
   lamps.push([lx,3.895,lz,5.21])
   B(s*3.244,.476,5.181,.197,.37,.366,steel,6)
   overheadBar(s*3.244,.567,5.422,s*3.244,4.846,4.156,.034,steel)
   B(s*3.244,4.839,4.07,.151,.233,.183,steel,6)
  }
  B(0,1.026,6.747,14.647,2.665,2.19,0x765c50,12)
  B(0,1.239,8.808,14.92,2.681,.286,0x6b534c,6)
  B(0,2.468,8.762,14.889,.152,.128,coffee,6)
  B(0,1.244,9.101,15.038,2.742,.107,0x997a67,6)
  lettering(0,2.621,8.972,'Department of Chemistry',4.374,.279,0xffeed5)
  lettering(.029,2.396,7.691,'化学系',3.264,1.154,0x3b2a20,false,false,true)
  lettering(0,2.448,7.736,'化学系',3.264,1.154,0xf1dfc6,false,false,true)
  // Dark double-height vestibule and a partly visible blue information
  // screen. The glass leaves sit forward of the inner recess and mat.
  B(0,.213,.068,6.756,.132,6.683,0x293234,18)
  B(0,.325,2.824,6.732,.147,3.902,0x36536a,15,.327)
  for(let j=-2;j<=2;j++)B(j*1.125,.423,2.81,.076,.129,3.946,ink)
  for(const y of [2.827,3.608,4.348,5.487,6.038])B(0,.426,y,6.719,.125,.069,ink)
  B(0,.371,.079,3.164,.174,2.784,0x42352b,18)
  B(-.573,.467,.082,1.467,.083,2.735,0x8f745b,3,.536)
  B(-.581,.524,.088,.763,.076,2.246,0x312722,18)
  B(-.571,.572,2.183,.89,.063,.088,0x63564a,6)
  B(-.181,.522,.079,.086,.096,2.278,0x6d553d,6)
  B(-.571,.532,2.554,.691,.107,.046,0xffe7b8,4,.684)
  B(.514,.512,.104,.603,.148,2.27,0x21313e,6)
  B(.519,.599,.67,.479,.056,1.381,0x1e5f8f,6)
  B(.518,.637,1.514,.312,.041,.379,0x83d4ed,4,.23)
  for(let i=0;i<4;i++)B(.519,.641,.859+i*.124,i===3?.246:.393,.038,.044,0x75b0c9,6)
  for(const s of pair){
   B(s*2.473,.588,.071,1.803,.193,2.792,0x375369,15,.177)
   B(s*1.537,.712,.079,.097,.726,2.763,0x454c4c,6)
   B(s*2.927,.711,.079,.093,.136,2.761,ink)
   B(s*2.459,.715,2.267,1.806,.129,.083,ink)
   B(s*2.459,.714,.143,1.806,.131,.081,ink)
   B(s*1.117,1.031,.166,.788,.096,2.302,s>0?0x3e5e71:0x334654,3,.211)
   B(s*.687,1.05,.069,.073,.117,2.414,steel,6)
   B(s*1.136,1.119,1.067,.824,.049,.073,0x627992,6)
   B(s*.812,1.197,.767,.039,.053,.793,0xb9a388,6)
   for(const y of [.791,1.493])B(s*.812,1.129,y,.046,.117,.043,steel,6)
  }
  B(0,1.024,2.445,3.181,.195,.173,ink,6)
  B(0,.818,2.732,3.251,.664,.132,0x354344,6)
  B(0,.988,.066,3.616,1.607,.037,0x9e9081,6)
  B(0,1.056,.101,3.173,.156,.019,steel,6)
  B(0,1.617,.075,1.171,1.944,.039,0x855346,6)
  for(const s of pair)B(s*.552,1.624,.109,.031,1.897,.009,0x694737,6)
  // Five lightly tinted sheets and the narrow canopy grid.
  for(let i=-2;i<=2;i++)B(i*1.38,2.637,4.103,1.356,4.628,.069,0x87a19b,3,.348)
  for(let i=-2.5;i<=2.5;i++)B(i*1.38,2.618,3.953,.086,4.694,.229,0x56574e,6)
  for(let j=0;j<6;j++)B(0,.35+j*.923,3.934,7.044,.079,.143,0x414a46,6)
  B(0,4.979,4.041,7.163,.124,.149,0x464d44,6)
  B(0,4.993,4.162,7.151,.144,.057,0x90a395,6)
  frame(-55.472,-14.178,0,()=>{
   wing(8.671,24.374,6.967,3.143,1,{stone:0x956652,trim:0xcc996e,base:0x7d5042,gap:4.491,mask:7})
   frame(-4.379,0,90,()=>door(0,0,2.632,0,2.87))
  })
 })
 // 浅棕石材的三段凸窗与内收屋面。
 place('material',1290,432,13,[1280.863,471.527,1287.258,443.876],()=>{
  // The lower plinth is two storeys high. The portico extends to a third.
  const h=24.049,b=8.118,stone=0xdab999,trim=0xeacfb0,raw=0x85685b
  const edge=0xb09279,ash=0x998173,lid=0x63564e,ironwork=0x35434a,glazing=0x4d7484
  const point=(u,v,y)=>{const [x,z]=dot(u,v);return [x,y,z]}
  // Solid central section with a shorter rear wall between the projecting ends.
  mass(72,19,h,4.118,{stone,trim,base:raw,bare:true})
  frame(0,-9.5,180,()=>wallRow(45.059,h,4.118,6,2,{stone,trim,piers:2}))
  function cap(x,z,y,w,c=edge){
   B(x,z,y-.14,w,.24,.218,c,6)
   B(x,z+.046,y+.068,w+.136,.356,.102,trim,6)
  }
  function triplet(x,z,y,w,d){
   for(let j=-1;j<=1;j++)panes(x+w*j,z,y,w*.619,d,0x344f5d,28,x+j)
   B(x,z+.018,y-.109,w*3.064,.313,.117,trim,6)
   B(x,z+.041,y+d,w*3.031,.294,.124,edge,6)
  }
  // Round panes and iron lights share radial edges. Keep their little bars
  // on the same face batch instead of stretching five distant prop batches.
  function dial(x,z,y,r){
   const N=14
   const p=(t,R,v)=>point(x+R*cos(t),z+v,y+R*sin(t))
   const lip=(a,b)=>face([p(a,r-.058,.103),p(a,r+.069,.103),
    p(b,r+.069,.103),p(b,r-.058,.103)],[bb,0,aa],ironwork,6)
   for(let j=0;j<N;j++){
    const a=j*2*PI/N,b=(j+1)*2*PI/N
    lip(a,b)
    if(j%2===0)face([point(x,z+.038,y),p(a,r,.038),p(b,r,.038),
     p(b+2*PI/N,r,.038)],[bb,0,aa],0x708e96,6)
   }
   for(const [w,h] of [[r,.032],[.032,r]])
    face([point(x-w,z+.116,y-h),point(x+w,z+.116,y-h),
     point(x+w,z+.116,y+h),point(x-w,z+.116,y+h)],[bb,0,aa],ironwork,6)
  }
  // Pale zinc panels rise to an open service well. Four trapezoids meet
  // on the hips. Angle flashings, top coping and ladder lights share the pitch.
  function skin(w,d,y,t,r){
   const length=hypot(t,r),front=d*.5
   const P=(u,f)=>point(u,front-f*r,y+t*f)
   const normal=[bb*t/length,r/length,aa*t/length]
   const rim=front-r,rib=0x829498
   face([P(-w/2,0),P(w/2,0),P(w/2-r,1),P(-w/2+r,1)],normal,0xb8c6c8,6)
   B(0,front-.045,y-.12,w+.14,.259,.18,trim,6)
   B(0,rim-.075,y-.062,w-2*r+.18,.226,t+.13,0xded7c9,6)
   B(0,rim,y+t,w-2*r+.283,.416,.292,edge,6)
   B(0,rim,y+t+.291,w-2*r+.437,.511,.123,trim,6)
   const line=(u,f)=>point(u,front-r*f+.103,y+t*f)
   B(0,front-r*.5+.048,y+t/2-.028,length,1.514,.061,0x7da6ac,overheadSteel,atan2(t,r),PI/2)
   for(const u of [-.763,0,.763])
    face([line(u-.033,0),line(u+.033,0),line(u+.033,1),line(u-.033,1)],normal,0x6b8487,6)
   for(let j=1;j<=3;j++){
    const f=j*.25
    B(0,front-r*f+.061,y+t*f-.03,w-2*r*f+.053,.132,.064,rib,6)
   }
   overheadBar(w/2,front+.013,y,w/2-r,rim+.013,y+t,.118,rib)
  }
  function hip(w,d,y,t,r){
   B(0,0,y-.089,w-.244,d-.244,.153,0x918f86,49)
   for(let k=0;k<4;k++)frame(0,0,k*90,()=>skin(k%2?d:w,k%2?w:d,y,t,r))
  }
  function stacked(x,z,w,lo,high,n,style=55){
   const h=(high-lo)/n
   for(let j=0;j<n;j++){
    const y=lo+j*h
    panes(x,z,y+.129,w,h-.22,glazing,style,j+x)
    B(x,z+.019,y-.144,w+.052,.196,.365,0xb9bab1,6)
   }
   for(const s of pair)B(x+s*(w*.5+.056),z+.021,lo,.139,.307,high-lo,edge,6)
  }
  // Three faces at each end of the dark base. Wrap the ledge around
  // the two mitres, leaving the existing walk open behind the parcel kiosk.
  function pod(){
   const rim=[[-6.705,11.16],[-3.143,12.209],[3.143,12.209],[6.705,11.16]]
   face([...rim,[6.705,10.99],[-6.705,10.99]].map(([x,z])=>point(x,z,b+.016)),[0,1,0],lid,6)
   B(0,11.344,0,6.295,1.729,b,raw,12)
   for(let j=1;j<4;j++)between(...rim[j-1],...rim[j],w=>{
    B(0,-.268,0,w+.028,.527,b,raw,12)
    B(0,.034,.212,w+.024,.191,.183,lid,6)
    B(0,.054,b-.239,w+.119,.283,.288,ash,6)
    for(const u of j===2?[-1.511,1.511]:[0]){
     panes(u,.087,.728,1.577,2.482,glazing,55,u)
     panes(u,.084,4.391,1.577,2.308,glazing,55,u+2)
     B(u,.094,3.261,1.828,.212,.743,0xc0b7ad,6)
    }
   })
   B(0,11.103,0,13.457,.248,b-.19,raw,12)
   for(const s of pair){
    B(4.324*s,11.34,0,2.394,.485,b-.061,raw,12)
    B(3.133*s,12.163,.239,.341,.277,b-.311,ash,12)
   }
   frame(2.701,11.733,0,()=>{
    B(0,0,b+.024,.912,.747,.723,0xbfbdb4,19)
    B(0,0,b+.738,.977,.764,.068,0xd9d6c9,6)
   })
  }
  function ends(s){
   frame(s*29.241,0,0,()=>{
    mass(13.451,22.098,h+.897,b,{base:raw,stone,trim,bare:true})
    hip(13.861,22.414,h+.94,2.438,1.816)
    B(-s*1.679,-5.521,h+.917,4.682,4.298,2.173,0xe7e6e2,6)
    B(-s*1.679,-5.521,h+3.088,4.792,4.393,.183,0x495256,49)
    B(-s*.758,-3.315,h+1.402,.927,.157,1.278,ironwork,18)
    frame(0,-11.049,180,()=>wallRow(13.452,h+.8,b,5,2,{stone,trim,piers:2}))
    pod()
    // Two wide window stacks, a narrow centre sash and a single oculus.
    frame(0,11.04,0,()=>{
     for(const t of pair){
      stacked(t*3.816,.158,2.548,b+.185,21.649,4)
      triplet(t*3.816,.173,22.329,.921,1.36)
      B(t*1.321,.153,b,.682,.633,16.047,stone,12)
     }
     stacked(0,.205,1.107,b+.185,21.649,4)
     for(const y of [21.694,24.239])cap(0,.187,y,13.593)
     B(0,.279,21.473,2.014,.489,3.271,stone,12)
     dial(0,.555,22.602,.619)
     B(0,.541,23.417,1.195,.097,1.391,0x86a4af,55,.151)
    })
    frame(s*6.742,0,-90*s,()=>{
     for(const t of pair)for(const x of [4.788,7.593,9.784]){
      for(let j=0;j<5;j++)panes(t*x,.123,b+.583+j*2.942,1.241,1.844,glass,28,t*x+j)
      for(let j=0;j<2;j++)panes(t*x,.132,.786+j*3.608,1.552,2.287,glass,55,t*x-j)
     }
     // The short elevation has a small bow with broad spandrels.
     B(0,.399,0,7.347,.989,b,raw,12)
     for(let j=-1;j<=1;j++)for(let k=0;k<2;k++)panes(j*2.278,.935,.853+k*3.495,1.312,2.123,glass,55,j+k)
     for(let j=-2;j<=2;j++)frame(0,-3.316,13.627*j,()=>{
      panes(0,4.325,b,1.043,13.539,glazing,15,.326)
      for(let k=0;k<=4;k++)B(0,4.352,b+k*3.299-.093,1.078,.226,k===0||k===4?.364:.761,0x92a3a8,6)
     })
     triplet(0,.228,22.236,1.292,1.628)
     for(const y of [7.918,21.725,24.186])cap(0,.226,y,21.969)
    })
   })
  }
  function flank(s){
   frame(s*16.183,9.501,0,()=>{
    B(0,.034,0,12.779,.525,b,raw,12)
    for(let j=0;j<4;j++){
     let x=(j-1.5)*3.151
     for(let k=0;k<2;k++)panes(x,.381,.808+k*3.518,2.266,2.382,glazing,55,k+j+s)
     B(x+1.461,.173,.083,.309,.653,b-.261,ash,12)
    }
    B(0,.323,3.771,12.824,.329,.162,ash,6)
    B(0,.263,7.739,12.805,.588,.372,ash,6)
    for(let j=0;j<6;j++){
     const x=(j-2.5)*2.142
     for(let k=0;k<5;k++)panes(x,.121,b+.693+k*2.946,1.421,1.69,glazing,55,k+j+s)
     B(x+1.039,.069,b,.246,.477,15.51,trim,12)
    }
    cap(0,.227,20.296,12.918)
    B(0,.237,h-.354,13.084,.578,.524,trim,6)
    // Short standing-seam screen between the three taller pavilions.
    const y=h+.156,l=hypot(2.101,1.273)
    B(0,-.307,y+1.018,l,13.305,.144,0xb5c4c7,overheadSteel,atan2(2.101,1.273),PI/2)
    for(let j=-4;j<=4;j++){
     const u=j*1.466
     face([point(u-.049,.494,y),point(u+.049,.494,y),point(u+.049,-.779,y+2.101),point(u-.049,-.779,y+2.101)],
      [bb*2.101/l,1.273/l,aa*2.101/l],0x748787,6)
    }
    for(const f of [1/3,2/3])B(0,.422-f*1.273,y+f*2.101,13.228,.107,.048,0x859897,6)
    B(-7.193*s,-.135,y-.051,1.928,1.721,2.156,stone,12)
    B(0,-.993,y-.059,13.461,.264,2.229,edge,6)
    cap(0,-.923,y+2.132,13.521)
    // The ducts turn over the rear parapet in three white pairs of bends.
    B(0,-18.632,h+.112,13.255,.363,1.441,0x9da6a6,6)
    B(0,-18.681,h+1.541,13.371,.581,.153,trim,6)
    for(const x of [-3.735,0,3.735]){
     B(x,-15.579,h+.119,.855,3.241,.981,0x727773,6)
     B(x,-15.485,h+1.076,.696,3.291,.678,0xe2e1db,6)
     B(x,-17.412,h+1.075,.7,.694,1.686,0xe3e2dc,6)
     B(x,-18.422,h+2.131,.699,1.384,.642,0xe2decf,6)
    }
   })
   condenser(s*16.425,-3.217,h+.117,4)
  }
  for(const s of pair){ends(s);flank(s)}
  // The projecting drum has a continuous curved sill above the clerestory.
  // Its narrow verticals continue through all four storeys.
  function drum(){
   const arc=6.998,r=6.79,step=D*arc,w=2*r*Math.tan(step*.5)
   for(let i=-4;i<=4;i++)frame(0,6.131,-i*arc,()=>{
    B(0,r-.098,10.18,w+.008,.214,10.975,0x6393a1,3,.274+.039*sin(i))
    for(let j=1;j<11;j++){
     const y=10.109+j*1.014,t=j%3?.022:.038
     const bar=(x,h)=>point(x,r+.043,h)
     face([bar(-w/2,y-t),bar(w/2,y-t),bar(w/2,y+t),bar(-w/2,y+t)],[bb,0,aa],0x536065,6)
    }
    B(-w*.496,r+.028,10.063,.069,.143,11.213,ironwork,6)
    B(0,r-.263,9.77,w+.057,.722,.454,trim,12)
    B(0,r-.221,21.11,w+.066,.766,.423,edge,12)
    B(0,r-.189,21.523,w+.085,.894,.144,trim,6)
   })
   B(0,11.711,7.91,7.899,1.141,2.16,0x978c7e,12)
   for(let j=-2;j<=2;j++)panes(j*1.399,12.315,8.284,1.211,1.267,0x648493,28,j)
   for(const s of pair)B(s*3.473,12.279,8.126,.252,.537,1.67,trim,6)
  }
  function centralEye(){
   // One roundel around a much smaller central ring, not a sunburst.
   const y=23.61,z=12.936,r=2.038
   B(0,z,21.612,4.147,.217,1.998,0x628c94,3,.267)
   for(let j=0;j<8;j++){
    const h=(j+.5)/8
    B(0,z,y+j*r/8,2*r*sqrt(1-h*h),.218,r/8+.008,0x628c94,3,.282)
   }
   for(const [radius,g,c] of [[2.245,.254,trim],[2.049,.136,ironwork]])
    fanRim(0,y,radius,g,z+.117,.347,c,13)
   for(const s of pair){
    B(2.238*s,z+.141,21.571,.296,.36,2.064,trim,6)
    B(2.025*s,z+.166,21.607,.113,.166,2.026,ironwork,6)
   }
   for(const r of [1.472,.457])fanRim(0,y,r,.075,z+.199,.129,ironwork,r>1?19:10,PI)
   B(0,z+.246,y-.037,4.092,.076,.079,ironwork,6)
   B(0,z+.23,21.634,.083,.082,4.069,ironwork,6)
   B(0,z+.209,21.987,4.182,.106,.092,ironwork,6)
  }
  B(0,0,0,19.426,22.618,b,raw,12)
  B(0,0,b,19.397,22.602,24.059-b,stone,12)
  B(0,.067,24.023,16.102,22.702,3.107,stone,12)
  B(0,11.99,21.487,8.373,1.976,5.638,stone,12)
  for(const s of pair){
   const x=s*6.697
   B(x,11.297,b,5.887,1.081,16.072,stone,12)
   stacked(x,11.987,2.406,10.766,20.381,3)
   B(x,11.951,20.393,2.372,.191,2.24,0xd0cbbb,6)
   dial(x,12.072,21.606,.633)
   for(const t of pair)B(x+1.916*t,11.757,10.87,1.271,1.089,13.037,stone,12)
   for(const y of [20.237,22.794,23.91])cap(x,12.227,y,6.187)
   for(let j=-1;j<=1;j++)B(x+j*.978,12.149,23.057,.422,.376,.569,edge,6)
   triplet(5.639*s,11.439,24.376,1.054,1.471)
   B(5.892*s,11.418,25.947,4.448,.568,.209,edge,6)
  }
  for(const y of [26.215,26.732,27.022])cap(0,12.959,y,8.599)
  B(0,.641,27.052,16.698,24.703,.301,trim,6)
  frame(0,.604,0,()=>hip(16.659,24.746,27.336,2.408,1.894))
  drum()
  centralEye()
  // Stonework to either side of the cantilever. Each recessed bay contains
  // two deep windows separated by an ivory spandrel, and three slots above.
  function cheek(s){
   const x=s*6.697,rock=0x846f62,lip=0xa18978,front=13.202
   B(x,12.037,0,5.863,1.943,10.96,rock,12)
   for(const sign of pair){
    const u=x+sign*2.148
    B(u,13.085,.083,1.583,.422,10.749,rock,12)
    B(u-sign*.718,13.282,.436,.124,.179,7.397,lip,6)
   }
   for(const [y,t,g] of [[.26,.253,lid],[7.669,.183,lip],[8.087,.165,lid],[10.535,.12,lip],[10.863,.193,ash]])
    B(x,front,y,5.919,.411,t,g,6)
   B(x,13.222,10.99,6.118,.627,.113,0xbba591,6)
   B(x,13.032,.423,2.744,.072,6.841,0x453d37,6)
   for(const base of [.794,4.192]){
    panes(x,13.164,base,2.307,2.579,0x4d6464,55,base+s)
    for(const u of pair)B(x+u*.565,13.281,base,.041,.049,2.566,ironwork,6)
    B(x,13.284,base+.761,2.317,.059,.054,ironwork,6)
    B(x,13.156,base-.127,2.652,.362,.153,lip,6)
   }
   B(x,13.102,3.413,2.331,.288,.668,0xc8cdcc,6)
   B(x,13.014,7.248,2.964,.579,.129,lip,6)
   triplet(x,13.049,8.712,1.037,1.386)
   for(let j=-1;j<=1;j++){
    const u=x+j*1.037
    for(const t of pair)B(u+t*.419,front,8.478,.121,.312,1.732,lip,6)
   }
   for(let i=0;i<2;i++)for(let j=0;j<4-i;j++){
    const u=s*(4.224+i*.649),y=1.096+j*.456,goldName=s>0&&j===3,gilt=s>0&&j===0
    B(u,13.328,y,.601,.068,.398,0x69594e,6)
    B(u,13.37,y+.011,.583,.032,.377,gilt?0xcc9e4b:0xd6cbb8,6)
    if(goldName)sign(u,13.396,y+.202,'先进材料楼',.552,.112,0x503b2e)
    else for(let k=0;k<2;k++)B(u,13.392,y+.158+k*.079,k?.284+.019*(i+j):.436,.015,k?.021:.013,0x918374,6)
   }
   // Tapered stone urns at the outer corners of the landing.
   frame(4.626*s,14.281,0,()=>{
    disc(0,0,.061,.323,.159,raw,6,4)
    for(let j=0;j<3;j++)disc(0,0,.214+j*.179,.326+j*.041,.189,ash,6,5)
    disc(0,0,.741,.445,.105,0xb9aa99,6,5)
    B(0,0,.828,.513,.513,.219,0x4c652e,2)
    for(let i=0;i<7;i++){
     const u=i*2.399
     B(cos(u)*.28,sin(u)*.28,.945,.446,.439,.309+.127*sin(i*3.6),tint(0x53762f,.886+.211*noise(i,s)),2,0,u)
    }
    B(.022,-.044,1.201,.546,.542,.214,0x61843b,2)
   })
  }
  for(const s of pair)cheek(s)
  // Recessed curtain wall. Keep the line of the doors clear to the nosing.
  B(0,11.603,.411,7.728,.721,7.723,ironwork,6)
  B(0,11.986,7.087,7.848,1.048,1.047,raw,12)
  B(0,12.203,8.033,7.979,.928,.203,ash,6)
  for(let j=-3;j<=3;j++){
   B(j*1.058,11.981,3.524,1.038,.139,3.591,tint(0x426270,.874+.157*noise(j,75)),3,.271)
   B(j*1.058-.523,12.044,3.479,.054,.166,3.774,ironwork,6)
  }
  for(const y of [3.412,4.377,5.429,6.718])B(0,12.049,y,7.549,.194,.092,ironwork,6)
  for(let j=-3;j<3;j++){
   const x=(j+.5)*1.215
   B(x,12.032,.701,1.178,.092,2.658,0x395668,15,.695+.013*noise(x,6))
   B(x,12.094,1.696,1.177,.046,.101,0x96afb3,6)
   if(abs(j+.5)<2)B(x-Math.sign(x)*.436,12.182,1.306,.048,.171,.799,0xb5b8af,6)
  }
  for(let j=-3;j<=3;j++)B(1.215*j,12.077,.626,.064,.147,2.887,ironwork,6)
  B(0,12.098,3.241,7.516,.256,.209,ironwork,6)
  B(0,12.12,.622,7.493,.188,.079,lid,6)
  B(0,12.716,.627,4.902,.958,.013,0x474847,6)
  // A shallow glass canopy rises toward the street. Only the two rods
  // support the forward edge. The old four-metre posts are absent.
  const steel=0xa3aaa6
  for(let i=-3;i<=3;i++)
   B(i*1.025,13.801,5.461,3.451,1.012,.058,tint(0x8eb7bd,i%2?.999:.934),overheadSteel,.048,-PI/2)
  for(let j=-3.5;j<4;j++)overheadBar(j*1.025,12.087,5.332,j*1.025,15.56,5.498,.106,steel)
  for(let i=0;i<=5;i++)B(0,12.134+.683*i,5.273+.033*i,7.316,.078,.098,0x849594,6)
  B(0,15.574,5.436,7.382,.141,.173,steel,6)
  for(const s of pair){
   const x=2.083*s
   B(x,12.519,7.26,.179,.136,.389,steel,6)
   overheadBar(x,12.514,7.396,x,15.243,5.541,.059,0xc9cdca,jwTube)
   B(x,15.266,5.461,.187,.209,.213,iron,6)
  }
  cover(0,0,19.44,22.73)
 })
 // 环境楼的主入口朝向材料楼。南侧开敞，错层阳台转向庭院。
 place('env',1273,502,13,[1277.458,482.678,1274.756,494.328],()=>{
  const h=24.928,b=4.206,p={stone:0xf3dfc5,base:0x805948,piers:2,plant:true,gap:2.998,sills:true}
  wing(76,14,h,b,6,p)
  for(let n of pair)frame(0,7*n,n>0?0:180,()=>{
   B(0,.231,0,18.506,.844,h,p.stone,12)
   B(0,.197,0,18.548,1.037,b,bronze,12)
   for(let s of pair){
    B(6.761*s,.518,b,4.409,1.136,h-b+.57,bone,12)
    for(let j=0;j<6;j++){
     for(let t of [-1,0,1])panes(6.767*s+t*.935,1.136,b+.518+j*3.122,.655,2.064,glass,28,t+j)
     B(s*6.761,1.293,b+.288+j*3.116,3.681,.344,.255,cream,6)
    }
    B(6.775*s,.558,24.31,4.638,1.742,.771,cream,6)
    B(6.775*s,.78,23.203,3.878,1.145,.67,sand,18)
    post(4.217*s,1.195,.776,n<0?4.565:0,n<0?18.227:22.792,0xe3bf95,cream)
    post(8.919*s,.991,.649,0,h,bone,cream)
    panes(s*6.73,1.178,.821,2.832,2.498,glass,55,s)
    B(6.771*s,.981,0,3.846,.432,b-.196,bronze,12)
   }
   // 12-01 and 12-02. Recessed central fanlight and the oculi which
   // replace the top set of three narrow windows on each side.
   const crown=19.236,archCol=0x4b5356,cut=0xd7c5aa
   for(const s of pair){
    const x=6.752*s
    B(x,1.218,20.215,3.664,.404,3.224,bone,12)
    B(x,1.212,20.186,4.136,.386,.326,bone,6)
    B(x,1.333,20.476,4.269,.46,.23,cut,6)
    B(x,1.391,20.661,4.307,.487,.163,cream,6)
    for(const t of pair){
     B(x+t*1.197,1.355,20.812,.457,.171,2.556,sand,18)
     B(x+t*1.239,1.445,20.812,.261,.159,2.556,p.stone,12)
    }
    for(let k=-4;k<=4;k++){
     const w=1.446*sqrt(1-(k/4.5)**2)
     B(x,1.429,21.984+.158*k,w,.122,.161,0x547589,3,.257)
    }
    fanRim(x,22.063,.716,.081,1.537,.139,archCol,20,PI)
    fanRim(x,22.063,.823,.154,1.573,.166,cut,20,PI)
    fanRim(x,22.063,.947,.136,1.598,.207,cream,24,PI)
    B(x,1.508,21.997,1.338,.052,.048,archCol)
    B(x,1.511,21.351,.042,.056,1.389,archCol)
    B(x,1.313,23.344,4.311,.631,.169,cut,6)
    B(x,1.394,23.536,4.383,.571,.19,bone,6)
    for(let i=-5;i<=5;i++)B(x+i*.355,1.416,23.728,.197,.358,.539,cream,6)
    B(x,1.342,24.261,4.512,.704,.159,cut,6)
    B(x,1.387,24.374,4.512,.754,.163,bone,6)
    B(3.941*s,1.291,4.592,1.334,.591,14.79,bone,12)
    B(3.401*s,1.439,4.682,.201,.292,14.633,cut,6)
    for(let j=0;j<5;j++){
     const y=5.217+j*2.869
     B(s*4.055,1.587,y,.534,.116,2.018,0x36516c,3,.49+.231*sin(j+s))
     B(s*4.055,1.659,y+1.477,.528,.071,.078,archCol)
     B(s*4.055,1.65,y-.034,.606,.169,.098,cut,6)
    }
   }
   for(let j=0;j<5;j++){
    const y=4.624+j*2.92
    B(0,1.05,y,6.566,.193,2.986,tint(0x46667c,.967+.026*j),15,n>0?.691+.012*j:j%3===0?.672:.384)
    B(0,1.165,y,6.632,.368,.514,0x555557,6)
    B(0,1.302,y+.461,6.642,.132,.066,0x796e67,6)
    B(0,1.169,y+2.381,6.581,.131,.069,archCol)
    for(let i=-2;i<=2;i++)B(i*1.144,1.172,y+.487,.076,.161,2.431,archCol)
    for(const s of pair)B(s*2.931,1.159,y+2.418,.634,.094,.413,0x505d61,18)
   }
   // Continuous inner and outer bevels frame the stepped stone spandrel.
   for(let j=-16;j<=16;j++){
    const u=j*.281,r=3.245,h=crown+sqrt(max(0,r*r-max(0,abs(u)-.141)**2))
    if(h>crown)B(u,1.051,crown-.094,.284,.214,h-crown+.171,0x527285,3,n>0?.566:.314)
    B(u,1.178,h-.018,.284,.871,24.711-h+.019,bone,12)
   }
   for(const [r,g,z,d,c] of [[1.697,.074,1.237,.113,archCol],[2.635,.067,1.237,.113,archCol],[3.126,.169,1.283,.324,archCol],[3.311,.243,1.464,.427,cut],[3.559,.342,1.584,.324,cream],[3.78,.137,1.656,.189,cut],[4.713,.073,1.615,.213,cut]]){
    fanRim(0,crown,r,g,z,d,c)
   }
   for(const s of pair)overheadBar(s*1.248,1.219,crown+1.115,s*2.33,1.219,crown+2.206,.068,archCol)
   B(0,1.262,crown+.083,.086,.147,3.084,archCol)
   B(0,1.318,crown-.389,6.699,.375,.665,0x555557,6)
   B(0,1.419,crown+.225,6.711,.185,.084,0x796e67,6)
   B(0,1.249,24.596,9.797,1.007,.282,cut,6)
   B(0,1.258,24.859,9.929,1.109,.415,cream,6)
   B(0,1.647,23.137,.408,.233,.862,0xbbae98,6)
   B(0,1.677,23.824,.499,.25,.193,bone,6)
   if(n<0){
    // Follow the stepped voussoirs with individual metal strokes so the
    // letters turn with the masonry. The keystone separates LING / BUILDING.
    const paths={
     J:'0646 3631201001',O:'100105163645413010',H:'0006 4046 0343',
     N:'00064046',L:'060040',I:'0646 2620 0040',G:'45361605011030414323',
     B:'00063645443303 3342413000',U:'060110304146',D:'00062645412000'
    }
    const glyph=(char,a)=>{
     const co=cos(a),si=sin(a)
     for(const stroke of paths[char].split(' ')){
      let prev
      for(let j=0;j<stroke.length;j+=2){
       const x=(+stroke[j]-2)*.098,r=4.236+(+stroke[j+1]-3)*.1
       const q=[si*r+co*x,1.712,crown+co*r-si*x]
       if(prev)overheadBar(...prev,...q,.069,0x934634)
       prev=q
      }
     }
    }
    for(const [i,ch] of Array.from('JOHN LING').entries())if(ch!==' ')glyph(ch,-1.284+i*.141)
    for(const [i,ch] of Array.from('BUILDING').entries())glyph(ch,.156+i*.161)
    // The flush northern door shares its granite landing with the ramp.
    jwEnvironmentPortal()
   }else{
    door(0,.944,6.03,.532,3.49)
    // Equal rises from the 58 mm pavement to the granite landing.
    // Match the four notches in the paving and stagger the stone joints.
    B(0,1.867,0,8.254,2.698,.614,0xb5aa99,12,-.927)
    for(let j=0;j<4;j++){
     const a=3.216+j*.451,w=8.267+j*.239,h=.614-j*.139
     const n=j%2===0?8:9,sw=w/n
     B(0,a+.2255,0,w,.451,h-.031,0x8b8176,6)
     B(0,a+.456,h-.082,w+.018,.024,.056,0x756b60,6)
     for(let i=0;i<n;i++){
      const p=(i+.5-n*.5)*sw,t=.997+.033*cos(i*8.251+j)
      B(p,a+.235,h-.034,sw-.006,.469,.034,tint(0xc4b9a8,t),6)
      B(p,a+.475,h-.034,sw-.006,.011,.034,0xe3d6c1,6)
     }
    }
    canopy(0,1.028,9.998,4.253,2.669,bone)
   }
  })
  B(0,-.016,25.442,18.951,8.142,.379,steel,6)
  glassVault(0,0,25.727,8.736,6.64,1.468)
 })
 own('env',()=>{
  for(let [x,z,l] of [[1239,503,28],[1304,517,26]])frame(x,z,103,()=>{
   wing(l,13,24.891,4.206,6,{mask:7,gap:3.039,piers:2,plant:true,base:0x805948,stone:0xf3dfc5})
   frame(l*.5,0,-90,()=>{
    B(0,.109,0,12.693,.573,24.996,bone,12)
    for(let j=0;j<6;j++){
     let y=4.465+j*3.201,u=(j%2?.314:-.314)*(x<1273?1:-1)
     for(let s of pair){
      panes(s*4.762,.475,y+.514,1.332,1.998,glass,28,s+j)
      B(s*3.599,.483,y,.53,.644,3.209,cream,6)
     }
     panes(u,.639,y+.213,4.627,2.539,glass,14,j)
     B(u,1.425,y,5.835,2.397,.325,bone,6)
     B(u,1.958,y-.099,.32,.284,.11,0x746a5a,6)
     B(u,1.958,y-.127,.207,.207,.052,0xffebba,4,.584)
     B(u,2.449,y+.307,5.556,.116,.982,iron,52)
     B(u,2.449,y+1.251,5.814,.223,.135,0x795644,6)
     for(let t of pair)B(t*2.685+u,1.511,y+.272,.422,2.166,1.089,bone,6)
    }
    door(0,.428,4.191)
    B(0,.881,.039,4.472,.368,.037,0xa89680,6)
    canopy(0,.351,6.432,4.006)
   })
  })
 })
 place('animal',1024.364,267.909,24.141,[1002.867,293.111,1032.827,277.562],()=>{
  const p={stone:0xf0d4ac,base:0x835e4f,trim:0xffefcc,gap:2.754,piers:2,sills:true}
  frame(0,-9.2655,0,()=>{
   wing(59.581,18.531,16.687,3.433,3,{...p,plant:true,mask:10})
   sides(59.581,18.531,(w,i)=>{
    B(0,-.138,17.249,w,.144,.625,bronze,52)
    B(0,-.138,17.835,w,.157,.102,bronze)
    line(i%2?7:18,w,x=>B(x,-.132,17.154,.239,.32,.756,bone))
   })
   condenser(9.271,0,16.841,4)
   frame(2.682,0,90,()=>condenser(0,0,16.842,5))
  })
  // 14-01, 14-02. Three runs of two, ten and six bays, divided by
  // projecting stairwells. The brown base continues beneath both towers.
  const dark=0x353a3b,grey=0x7a7164,buff=0xe8d9c1,skin=0xf4e6cb,base=0x685247,cap=0x554942
  function animalRing(x,z,y,r,g,d,c,n){
   for(let i=0;i<n;i++){
    const a=PI*((i+.5)/n-.5)
    B(x+r*sin(a),z,y+r*cos(a)-.5*g,2*(r+g*.5)*Math.tan(PI*.5/n)+.003,d,g,c,overheadSteel,-a)
   }
  }
  function archedHead(x,z,cy,r,tones,large){
   const n=large?16:8,m=large?8:4,d=r/(m+.5),b=large?.245:.117
   for(let i=-m;i<=m;i++){
    const h=sqrt(r*r-max(0,(abs(i)-.5)*d)**2)
    B(x+i*d,z,cy-.036,d+.003,.11,h+.04,tones,3,.239)
   }
   animalRing(x,z+.105,cy,r-.012,.064,.124,dark,n)
   animalRing(x,z+.122,cy,r+b*.5,b,.214,skin,n)
   B(x,z+.165,cy-.049,r*2+.044,.117,.088,dark,6)
   for(let k=1;k<(large?6:4);k++){
    const a=PI*(k/(large?6:4)-.5)
    overheadBar(x,z+.127,cy,x+r*sin(a),z+.127,cy+r*cos(a),large?.049:.037,dark)
   }
   if(large)animalRing(x,z+.122,cy,r*.603,.053,.075,dark,12)
   B(x,z+.179,cy+r-.041,large?.304:.177,.232,b+.154,buff,6)
   B(x,z+.209,cy+r+b+.063,large?.358:.209,.263,.087,skin,6)
  }
  function brownCourse(x,z,w,thickness=.384){
   B(x,z,.069,w,thickness,.708,base,12)
   B(x,z+.035,.667,w+.009,thickness+.102,.131,grey,6)
   B(x,z+.027,2.766,w+.026,thickness+.061,.461,base,12)
   B(x,z+.103,3.164,w+.089,thickness+.159,.21,cap,6)
   B(x,z+.119,3.309,w+.114,thickness+.219,.159,0x66584b,6)
  }
  frame(0,0,0,()=>{
   B(0,.024,0,59.71,.228,3.418,base,12)
   for(const [a,b,n] of [[-29.785,-24.263,2],[-17.962,7.814,10],[14.117,29.787,6]]){
    const m=(a+b)*.5,l=b-a,d=l/n
    brownCourse(m,.071,l)
    B(m,.137,15.603,l,.277,.436,0xc9b79f,6)
    B(m,.209,15.974,l,.433,.154,skin,6)
    B(m,.191,16.699,l,.306,.198,0xd9ccb7,6)
    for(let k=0;k<=n;k++){
     const u=a+k*d
     // Narrow vertical flutes cast a shadow on each recessed window.
     B(u,.163,3.396,.797,.38,12.546,buff,12)
     B(u,.239,3.421,.598,.361,12.083,skin,12)
     B(u,.243,15.278,.807,.435,.428,buff,6)
     if(k===n)break
     const x=u+d*.5
     const hue=tint(0x3d6070,.879+.185*noise(k,a))
     B(x,.091,3.423,1.734,.119,12.238,0xdac9ac,12)
     B(x,.175,.788,1.541,.134,2.032,0x32474b,15,.143+noise(k,a)*.452)
     for(const s of pair){
      B(x+s*.831,.217,.769,.198,.227,2.132,base,12)
      B(x+s*.528,.271,.793,.057,.066,2.063,dark,6)
     }
     for(const [j,y,h] of [[0,3.583,3.652],[1,8.197,2.433],[2,11.672,2.469]]){
      B(x,.159,y,1.307,.105,h,dark,6)
      B(x,.207,y+.044,1.204,.062,h-.066,tint(hue,1.031-.043*j),15,.094+noise(k,a,j)*.751)
      B(x,.241,y-.051,1.427,.173,.087,0xbfb197,6)
      B(x,.266,y,.042,.061,h,dark)
      for(const f of (j?[.24,.73]:[.232,.493,.746]))B(x,.261,y+h*f,1.261,.066,.042,dark)
      if(j===0&&k%3===1){
       B(x,.297,y+h-.555,1.19,.053,.517,0x424445,18)
       B(x,.33,y+h-.541,.046,.048,.548,dark)
      }
     }
     archedHead(x,.178,14.141,.634,0x37596e,false)
    }
   }
  })
  for(const [x,z] of [[-21.109,.811],[10.965,3.351]])frame(x,z,0,()=>{
   const r=1.381,cy=14.276
   B(0,-1.612,3.389,6.302,4.584,14.304,buff,12)
   B(0,-1.612,.052,6.314,4.618,3.352,base,12)
   B(0,-1.621,17.611,6.758,4.813,.263,skin,6)
   B(0,-1.611,17.867,6.578,4.687,.267,buff,12)
   B(0,-1.613,18.129,6.601,4.709,.065,grey,6)
   brownCourse(0,.769,6.317)
   for(const s of pair)frame(s*3.122,-1.578,-s*90,()=>brownCourse(0,.035,4.573,.185))
   B(0,.809,.759,2.787,.128,2.016,0x263c47,15,.182)
   for(let i=-1;i<=1;i++)B(.729*i,.906,.803,.054,.071,1.985,dark,6)
   for(const y of [1.413,2.24])B(0,.913,y,2.809,.096,.059,dark,6)
   B(0,.807,3.464,3.123,.151,10.821,dark,6)
   for(const s of pair){
    B(s*1.738,.849,3.449,.398,.406,12.329,buff,12)
    B(s*2.459,.787,3.462,1.227,.376,12.451,buff,12)
    B(s*2.957,.811,3.394,.361,.452,12.771,skin,12)
    B(s*1.516,.919,3.462,.246,.293,10.827,skin,6)
    B(s*1.38,.964,3.452,.058,.149,10.839,dark)
   }
   for(const [i,y,h] of [[0,3.434,3.83],[1,7.264,3.573],[2,10.837,3.439]]){
    B(0,.902,y,r*2,.082,h,0x3f6273,15,.187+.139*i)
    if(i<2)overheadBar(-r+.048,.945,y+.297,r-.048,.945,y+h-.411,.051,0x61747b)
    for(const m of [-1,0,1])B(m*r*.5,.985,y,.059,.088,h,dark)
    for(const t of [.196,.496,.753])B(0,.983,y+h*t,2*r,.093,.046,dark)
    if(i){
     B(0,.986,y-.156,2*r+.12,.15,.196,0xdbc9a7,6)
     B(0,.999,y+.046,2*r,.117,.069,grey,6)
    }
    if(i===2)B(0,1.02,y+.127,r*2,.106,.379,dark,52)
   }
   archedHead(0,.886,cy,r,0x416477,true)
   animalRing(0,.85,cy,1.771,.106,.409,0xd9c4ac,18)
   B(0,.829,16.222,6.39,.506,.152,0xc9b7a2,6)
   B(0,.894,16.334,6.455,.567,.211,skin,6)
   for(let i=-4;i<=4;i++)B(i*.715,.724,16.601,.028,.075,.922,0xcdbfa9,6)
  })
  function roofFence(w,y,n,skip=false){
   // Stone piers and thin steel rails just above the parapet.
   B(0,0,y+.421,w,.06,.051,iron,6)
   const m=Math.ceil(w/.314)
   for(let j=1;j<m;j++)B(w*(j/m-.5),0,y-.009,.027,.031,.459,iron,6)
   for(let j=skip?1:0;j<=n;j++){
    const x=w*(j/n-.5)
    B(x,0,y-.021,.373,.385,.509,buff,12)
    B(x,0,y+.477,.476,.476,.084,skin,6)
   }
  }
  // North elevation. The two projecting stairwells interrupt a regular
  // series of three storeys of windows over the darker stone base.
  frame(0,-18.531,180,()=>{
   for(let k=-10;k<=10;k++){
    const x=k*2.772
    if(abs(x+11.162)<3.614||x>17.644)continue
    panes(x,.157,.781,1.541,1.922,0x364e59,15,k)
    for(const i of [-1,0,1])B(x+i*.744,.254,.765,.044,.089,1.967,ink)
    for(const y of [.759,2.211,2.737])B(x,.241,y-.0265,1.66,.119,.053,iron)
    B(x,.171,.563,1.763,.356,.163,0xa1907d,6)
    for(const [y,h] of [[3.677,3.237],[8.073,2.168]]){
     panes(x,.123,y,1.182,h,glass,14,k)
     B(x,.165,y-.139,1.521,.421,.146,p.trim,6)
    }
    lancet(x,.046,11.646,1.182,2.996,glass,.591,p.trim,4)
    const a=x+1.386
    B(a,.209,.391,.421,.264,2.599,bronze,12)
    B(a,.239,3.426,.443,.439,11.779,bone,12)
    B(a,.254,14.857,.574,.504,.351,p.trim,6)
    B(a,.285,15.196,.647,.621,.135,sand,6)
   }
   for(const [u,w,n] of [[-11.162,5.896,2],[23.566,10.295,4]])frame(u,2.454,0,()=>{
    B(0,-1.7395,3.433,w,3.479,13.758,p.stone,12)
    B(0,-1.7395,16.735,w+.406,3.881,.211,bone,6)
    B(0,-1.7395,17.119,w+.561,3.966,.192,p.trim,6)
    B(0,-1.7395,17.311,w-.193,3.295,.063,0xa5a79e,49)
    B(0,-1.521,3.098,w+.391,3.518,.357,sand,6)
    B(0,-1.446,3.411,w+.46,3.56,.062,bone,6)
    function wall(a,b,z=0){
     const x=(a+b)/2,d=3.025+z
     B(x,z-d*.5,0,b-a,d,3.132,p.base,12)
     B(x,z-.022,.062,b-a,.23,.139,0x614f47,6)
     cover(x,z-d*.5,b-a,d,0,.49)
    }
    if(n===4){
     // The semicircular end of the west flagstone path sits beneath
     // one recessed lower bay, clear of both jambs and the sill.
     wall(-w/2,.209)
     wall(.209,3.111,-1.47)
     wall(3.111,w/2)
    }else wall(-w/2,w/2)
    for(let j=0;j<n;j++){
     const x=(j+.5-n/2)*2.49
     lancet(x,.054,3.959,1.255,10.176,glass,.6275,bone,5)
     for(let i=1;i<6;i++)B(x,.29,3.919+1.594*i,1.263,.099,.081,iron)
     const a=j===2?1.66:j===3?4.049:x,z=j===2?-1.47:0
     panes(a,z+.101,.246,1.411,2.349,0x426476,14,4*j)
     B(a,z+.12,.148,1.618,.261,.111,0xa1907d,6)
    }
   })
  })
  // Low detached service building, set back to the rear edge of the
  // existing paved apron. Only the separate block visible on the map.
  frame(-18.589,-32.545,0,()=>{
   const w=18.458,d=7.689,h=4.234
   cover(0,0,w+.171,d+.141)
   B(0,0,0,w,d,h,0xd2c3a9,12)
   B(0,0,.026,w+.171,d+.141,.568,0x827165,12)
   B(0,0,h-.277,w+.303,d+.239,.132,0xb4a897,6)
   B(0,0,h-.046,w+.212,d+.171,.101,0xaba698,49)
   for(const s of pair)frame(0,s*d*.5,s>0?0:180,()=>{
    for(let i=0;i<7;i++){
     const x=(i-3)*(w-.708)/7,door=s>0&&i===1
     const b=door?.158:1.069,W=door?1.643:1.522,H=2.883-b
     B(x,.054,b-.089,W+.191,.153,H+.179,0xbcb19e,6)
     panes(x,.074,b,W,H,door?0x41423c:0x3b4e58,15,i+s)
     B(x,.186,b,.056,.062,H,0x716d65)
     B(x,.184,b+H*.761-.0335,W,.066,.067,0x41433e)
     if(door){
      B(x,.239,.024,W+.171,.358,.134,0xd8d1bc,6)
      B(x,.452,3.004,W+.552,.942,.143,0xad9d87,6)
      for(const k of pair)B(x+k*.121,.201,1.064,.046,.076,.641,0xe2d9cb)
     }else B(x,.061,b-.164,W+.171,.249,.149,0xebe6d1,6)
    }
    for(const k of pair)B((w*.5-.113)*k,-.121,h+.022,.169,.169,.344,0x868582)
   })
  })
  frame(22.873,9.337,0,()=>{
   mass(14.168,19.238,8.172,.843,{...p,deck:0x87974e})
   sides(14.168,19.238,(w,i)=>{
    // Low wing's four front arches and a second set running up to
    // the entrance. Use a continuous brow, with a recessed grille.
    B(0,.18,7.291,w+.315,.406,.217,buff,6)
    B(0,.262,7.472,w+.534,.529,.119,skin,6)
    frame(0,-.093,0,()=>roofFence(w-.374,8.729,i?4:3,i!==1))
    if(i){
     B(0,.148,.032,w+.213,.432,.941,0xb89f83,12)
     B(0,.18,.905,w+.234,.488,.107,buff,6)
     line(5,w-1.296,(u,l,j)=>{
      const r=.987,cy=5.792,low=i===1&&j===1?4.261:1.03
      B(u,.167,low,2*r,.176,cy-low,0x345266,15,.369+.196*sin(j))
      archedHead(u,.186,cy,r,0x365469,true)
      for(const s of pair){
       B(u+s*(r+.111),.236,low,.237,.338,cy-low+.022,skin,12)
       B(u+s*r,.29,low,.059,.092,cy-low,dark)
      }
      for(let k=-1;k<=1;k++)B(u+k*r*.5,.302,low,.051,.092,cy-low,dark)
      for(const y of [1.475,2.365,3.159,4.044,4.973])if(y>low)B(u,.31,y,2*r,.104,.053,dark)
     })
     for(let j=0;j<=5;j++){
      const u=(j-2.5)*(w-1.296)/5
      B(u,.215,1.011,.739,.419,6.388,buff,12)
      B(u,.217,.947,.767,.451,2.337,0xab9078,12)
      B(u,.263,3.251,.828,.456,.132,0x775e4d,6)
      B(u,.248,7.183,.862,.466,.326,skin,6)
     }
     return
    }
    // Four recessed arched bays overlooking the grass at the bend.
    B(0,.239,.043,w+.125,.411,1.132,0xbb9e80,12)
    B(0,.307,1.155,w+.181,.527,.111,0xe0c6aa,6)
    line(4,w-1.296,u=>{
     B(u,.149,1.377,1.68,.186,4.847,0x3f6570,15,.429)
     archedHead(u,.176,6.224,.84,0x365468,true)
     for(const s of pair){
      B(u+s*.956,.244,1.377,.239,.34,4.847,skin,12)
      B(u+s*.84,.302,1.377,.063,.091,4.847,dark)
     }
     for(let s of pair)B(u+.542*s,.313,1.382,.046,.085,4.847,iron,6)
     for(let y of [2.783,4.687])B(u,.334,y,1.708,.078,.075,iron,6)
     for(let s of pair)B(u+.534*s,.281,1.392,.461,.038,.868,0x44443e,6)
     for(let k=0;k<4;k++)B(u,.304,1.473+.222*k,1.644,.042,.037,0x656257,6)
    })
    for(let j=-2;j<=2;j++){
     const x=j*(w-1.296)/4
     B(x,.233,1.197,.679,.479,6.59,p.stone,12)
     B(x,.255,1.205,.743,.503,3.069,0xbc9f84,12)
     B(x,.338,4.193,.81,.489,.132,bone,6)
     B(x,.326,7.448,.794,.501,.257,bone,6)
     for(let t=-1;t<=1;t++)B(x+t*.092,.51,1.692,.033,.018,1.714,0x876c58,6)
    }
   },11)
   for(let j of [-1,0,1])for(let s of pair){
    B(4.266*s,4.622*j,8.31,.491,.491,.48,cement,6)
    B(4.266*s,4.622*j,8.782,.635,.635,.138,steel,6)
   }
  })
  // Winter walk 28:03. The raised letters are seen head on from the
  // drive. The glass doors sit under a separate canopy facing west.
  frame(10.965,4.419,0,()=>{
   const trim=0x514944,steel=0x767870
   B(0,.004,3.167,6.486,.431,.189,trim,6)
   B(0,.022,3.355,6.548,.474,.149,0x8c8174,6)
   B(0,.05,3.478,6.614,.536,.089,0xb6a78d,6)
   for(let i=0;i<6;i++){
    const x=(i-2.5)*.843
    B(x,.07,3.54,.057,.075,.835,steel,6)
    B(x,.082,3.56,.163,.234,.061,trim,6)
   }
   for(const h of [3.961,4.309])B(0,.112,h,4.901,.041,.038,0x595955)
   lettering(-.033,.145,4.118,'实验动物中心',5.057,.763,0x383737,false,false,true)
   lettering(0,.197,4.15,'实验动物中心',5.057,.763,0xdedbd1,false,false,true)
  })
  frame(13.716,6.942,90,()=>{
   const steel=0x2e393d,gun=0x414d50,glass=0x294451,silver=0xa8b0af
   // The side of the vestibule returns directly to the landing.
   B(0,-1.131,0,5.18,2.918,3.299,0x534e49,12)
   B(0,-.851,3.266,5.29,2.677,.139,0x55504a,6)
   // Two panes wrap the entrance at the top of the ramp.
   B(2.612,-.903,.435,.102,2.471,2.874,steel,6)
   for(let j=0;j<2;j++){
    B(2.667,-.309-j*1.195,.493,.041,1.127,2.715,0x2e4448,14,.144)
   }
   for(const z of [.294,-.899,-2.093])B(2.692,z,.442,.076,.085,2.804,gun,6)
   for(const y of [1.476,2.701])B(2.694,-.911,y,.064,2.466,.053,steel,6)
   B(2.66,-.957,.306,.227,2.653,.183,0x786f61,6)
   B(0,.369,.305,4.429,.177,2.977,steel,6)
   for(const s of pair){
    B(s*2.381,.393,.28,.418,.331,3.017,0x5c5551,12)
    B(s*2.38,.434,.204,.442,.36,.217,0x85786b,6)
    B(s*2.07,.504,.312,.172,.19,2.981,gun,6)
    for(const [u,w] of [[.506,.928],[1.513,.913]]){
     B(u*s,.478,.381,w,.094,2.361,glass,15,.729)
     B(u*s,.534,.354,w+.081,.061,.112,steel,6)
     B(u*s,.531,1.346,w+.046,.063,.044,gun,6)
     B(u*s,.535,2.343,w+.024,.04,.024,0x6e7d7d,6)
    }
    B(s*.995,.524,.339,.061,.134,2.486,steel,6)
    for(const y of [1.014,1.782])B(s*.114,.62,y,.058,.193,.059,gun,6)
    overheadBar(s*.114,.702,.938,s*.114,.702,1.93,.041,silver,jwTube)
   }
   B(0,.536,.323,.081,.118,2.491,steel,6)
   B(0,.433,2.716,4.361,.387,.194,steel,6)
   B(0,.477,2.894,4.192,.211,.406,glass,14,.267)
   B(0,.548,.308,4.276,.167,.041,0x73685c,6)
   // Narrow blades, dark return glass and a thin overhanging drip.
   at(0,-.269,0,()=>{
    B(0,1.159,2.852,4.643,2.071,.087,steel,6)
    B(0,1.165,3.307,4.611,2.042,.093,gun,6)
    B(0,1.152,3.4,4.683,2.127,.069,0x525958,6)
    B(0,2.188,3.31,4.804,.137,.129,steel,6)
    B(0,2.201,2.846,4.801,.182,.077,0x586263,6)
    line(6,4.437,(x,w,j)=>{
     B(x,2.044,2.923,w-.023,.083,.39,glass,14,.113+.032*(j%2))
     B(x-w*.5,2.079,2.914,.062,.151,.418,steel,6)
    })
    for(const s of pair){
     B(s*2.212,1.274,2.92,.096,1.651,.428,glass,14,.108)
     for(const z of [.563,1.327,2.079])B(s*2.221,z,2.914,.088,.121,.436,steel,6)
     overheadBar(s*1.992,.572,3.295,s*1.992,2.036,2.967,.068,gun)
     for(const z of [.988,1.716])B(s*.984,z,2.818,.151,.139,.037,0xffeabe,4)
    }
    for(let j=-2;j<=2;j++)B(j*.854,1.443,3.478,.044,1.231,.039,0x686968,6)
   },-.15)
   // Keep the previous landings, nosings and .318 m return aligned.
   for(let j=0;j<3;j++){
    const h=.318-.106*j,w=4.018+.24*j,t=.376+1.876*j/3
    B(0,t+.313,0,w,.628,h-.023,0x8c8174,12)
    for(let k=-2;k<=2;k++){
     B(k*w*.2,t+.315,h-.026,w*.2-.007,.639,.026,tint(0xb7ae9c,1+.039*sin(k*8.631+j)),6)
    }
    B(0,t+.631,h-.034,w+.012,.033,.033,0xd3c9b5,6)
    for(const dz of [.516,.559])B(0,t+dz,h-.001,w-.115,.017,.003,0x786e63,6)
   }
  })
  // The low service wing across the fenced lane. Keep the measured
  // rear wall and stop the semicircle short of the diagonal pavement.
  frame(46.596,8.69,0,()=>{
   const r=4.192,d=33.11,h=5.232,buff=0xead8b3,cap=0xb9b1a0
   function arc(y,outer,t,height,color,material=6){
    ring(0,0,y,outer-t/2,t,height,color,material,27,-90*D,90*D)
   }
   B(0,-d/2,0,r*2,d,h-.09,buff,12)
   arc(0,r,.368,h-.088,buff,12)
   for(const [y,w,t,m,c] of [[.017,.043,.225,.25,0xa38f75],[h-.39,.06,.237,.077,cap],
    [h-.11,.1,.249,.117,cap],[h+.006,.129,.241,.055,0x757775]]){
    arc(y,r+w,t,m,c)
    for(const s of pair)B(s*(r+w-t/2),-d/2,y,t,d,m,c,6)
    B(0,-d-w+.062,y,2*r+2*w,.124,m,c,6)
   }
   B(0,-d/2,h-.118,2*r-.19,d-.108,.103,0xa7a89e,49)
   disc(0,0,h-.149,r-.253,.124,0xa7a89e,49,18)
   arc(h-.156,r-.091,.726,.133,0xa7a89e,49)
   // Narrow recessed windows track the curve, then run down both sides.
   function slit(j){
    B(0,r+.02,.498,.864,.094,3.679,0xb59e7f,6)
    B(0,r+.078,.559,.721,.042,3.545,j%2?0x30454b:0x415357,15,.139)
    B(0,r+.108,3.49,.732,.046,.061,0x2b3435,6)
    for(const s of pair)B(s*.369,r+.082,.542,.046,.06,3.582,0x574d41,6)
   }
   for(let j=-4;j<=4;j++)frame(0,0,20*j,()=>slit(j))
   for(const s of pair)for(let j=0;j<9;j++)
    frame(0,-30.02+3.521*j,-90*s,()=>slit(j))
   cover(0,-d/2,2*r,d)
   soft(0,0,2*r,2*r)
  })
 })
 // 融合创新二号楼。街拍可见六排楼上窗带，屋顶机房藏在百叶屏后。
 // The long flanks have punched windows. Only the curtain wall at
 // each end turns the corner. Use the same two setbacks for both views.
 place('fusion',888.654,462.12,-41.064,[917.179,485.971,906.631,482.753],()=>{
  const R=19.051,S=28.228,b=5.411,pitch=3.111,top=b+6*pitch
  const face=0xe5d8c1,shadow=0xbbad9a,rim=0xf6e9d8,edge=0xafa18d,slab=0xd2c4af
  const dark=0x444348,metal=0x353c40,slate=0x52636c,rust=0x815748
  const foot=0x60413a,base=0x865e50,bronze=0x79614c
  // A solid core behind the actual recessed porches. Keep the two
  // building ends and the central stair joint clear at ground level.
  B(0,0,-.038,33.035,48.886,b+.038,foot,11)
  B(0,0,b,33.164,54.961,top-b,slab,12)
  B(0,0,top,32.782,54.995,.117,0x858480,49)
  for(const t of pair){
   const h=b+6*(t>0?pitch:2.914)
   B(0,16.144*t,b,37.229,23.735,h-b,shadow,12)
   for(const s of pair){
    B(s*13.493,16.132*t,-.04,10.536,23.638,b+.04,base,11)
    B(s*13.523,16.207*t,.046,10.712,23.627,.588,foot,12)
   }
  }
  // Deep splay, outer sill and recessed sash. The leaf colour varies
  // per bay while the sill courses line up at every storey.
  function windowBay(x,v,y,w,h,id,guard=false){
   const n=.02+.96*noise(x,y,id)
   B(x,v-.079,y,w+.073,.209,h+.057,edge,12)
   B(x,v+.051,y+.036,w-.011,.085,h-.043,tint(0x41627a,.771+.309*n),55,n)
   B(x,v+.133,y-.037,w+.163,.361,.084,0xb9afa0,6)
   B(x,v+.059,y+h-.067,w+.062,.139,.064,metal,6)
   if(guard){
    B(x,v+.263,y+.628,w+.067,.044,.056,metal,6)
    for(const k of pair)B(x+k*(w*.5-.037),v+.259,y+.042,.048,.056,.619,metal,6)
   }
  }
  function ribbon(x,v,y,w,h,n,id){
   const l=w/n
   B(x,v-.126,y-.095,w+.047,.313,h+.259,metal)
   for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*l,r=.053+.91*noise(j,y,id)
    B(u,v+.066,y,l-.067,.093,h,tint(0x466379,.75+r*.44),15,r)
    if(j>0)B(u-l*.5,v+.129,y-.047,.062,.158,h+.095,dark,6)
    if(j===id%n&&id%3===0){
     // A tilted lower edge projects out of the curtain wall.
     B(u,v+.179,y+.013,l-.041,.112,.063,slate,6)
     for(const s of pair)overheadBar(u+s*(l-.098)/2,v+.12,y+.844,u+s*(l-.098)/2,v+.269,y+.062,.043,metal)
     B(u,v+.251,y+.042,l-.081,.066,.037,rim,6)
    }
   }
   B(x,v+.139,y+.829,w,.089,.054,dark,6)
   for(const s of pair)B(x+s*w*.5,v+.113,y-.066,.097,.119,h+.115,dark,6)
  }
  function tread(w,z,pad,h){
   B(0,(z+24.409)*.5,pad,w,z-24.409,h-pad,0xd6c6b5,12,-11)
   const count=1+2*floor(w*.42)
   line(count,w,(x,width,j)=>{
    B(x,z-.014,h-.054,width-.012,.055,.051,j%3===0?face:rim,6)
   })
   for(const k of [.086,.143])B(0,z-k,h-.002,w-.072,.022,.006,0x8c7b70,6)
  }
  function entrance(){
   const back=24.685,cap=29.899,level=.346
   // The rear wall sits four metres behind the columns. Two covered
   // returns meet the landings. Do not project a slab into the street.
   B(0,back-.178,.004,16.771,.447,5.099,0x4b4440,12)
   B(0,back+.073,.313,11.641,.165,4.353,0x355061,15,.541)
   for(const s of pair){
    B(9.373*s,27.532,-.018,2.247,4.594,5.195,face,12)
    B(9.373*s,27.531,.084,2.286,4.644,.916,slab,12)
    B(9.373*s,27.537,-.019,2.317,4.659,.291,edge,6)
    for(let k=0;k<7;k++)B(9.373*s,29.833,.983+.547*k,2.223,.028,.021,edge,6)
    B(7.063*s,back+.051,.007,2.437,.416,4.962,slab,12)
    // Side wall of the stone portal, with stepped reveals.
    for(let j=0;j<5;j++){
     const v=25.502+.946*j,u=s*(8.226+.028*j)
     B(u,v,.151,.313,.952,4.768,j%2?face:slab,12)
     B(u,v,.019,.444,.953,.551,edge,12)
    }
    B(4.791*s,S,.261,.712,1.147,4.654,face,12)
    B(4.791*s,S,.318,.831,1.237,.565,shadow,12)
    B(4.791*s,S,4.693,.84,1.259,.153,rim,6)
    for(let j=0;j<4;j++)B(s*(.946+1.601*j),back+.199,.294,.079,.115,4.421,metal,6)
    B(2.236*s,back+.251,.319,.118,.139,2.767,bronze,6)
    for(let j=0;j<2;j++){
     const x=s*(j+.5)*1.103
     B(x,back+.216,level,1.055,.085,2.643,0x455e67,15,.116+.084*j)
     B(x-s*.523,back+.306,level,.058,.071,2.641,bronze)
     B(x,back+.277,1.201,1.136,.057,.076,0xb69864,6)
     const u=x-s*.386
     B(u,back+.429,1.11,.046,.061,1.075,0xccac72,6)
     for(const y of [1.168,2.048])B(u,back+.363,y,.052,.175,.047,brass,6)
    }
    B(6.779*s,back+.29,1.221,1.305,.09,.892,0x664837,6)
    B(6.779*s,back+.346,1.274,1.195,.041,.793,0xb69669,6)
    for(let k=0;k<4;k++)B(6.779*s,back+.38,1.471+.107*k,.773+.073*(k%2),.039,.024,bronze,6)
   }
   for(const y of [.39,2.995,3.913,4.58])B(0,back+.326,y,11.779,.093,.095,metal,6)
   B(0,back+.314,.332,.095,.119,4.319,metal)
   // A modest nameplate at the entrance, clear of the fanlight.
   B(0,back+.312,3.262,5.077,.117,.589,foot,6)
   lettering(0,back+.406,3.552,'融合创新二号楼',4.186,.436,0xffe7b8,false,true)
   B(0,27.218,4.822,21.266,5.431,.624,face,12)
   B(0,27.276,4.761,15.978,5.246,.078,slab,6)
   for(let k=-2;k<=2;k++){
    B(k*2.827,27.287,4.739,.036,5.19,.034,shadow,6)
    for(const v of [25.882,28.977]){
     const u=k*2.827+.496,[x,z]=dot(u,v)
     B(u,v,4.691,.218,.218,.081,0xffedc3,4)
     lamps.push([x,4.654,z,2.315])
    }
   }
   for(const [y,h,v,d,c] of [[5.061,.228,cap-.018,.369,rim],
    [5.287,.135,cap+.042,.383,edge],[5.409,.249,cap-.164,.598,slab],
    [5.652,.108,cap-.157,.701,rim]]){
    B(0,v,y,21.475,d,h,c,6)
   }
   B(0,29.034,5.393,21.24,1.316,.349,slab,12)
   // Three physical steps share a projection with the historic paving cut.
   tread(16.421,30.865,-.009,.134)
   tread(16.251,30.432,.134,.24)
   tread(16.044,29.992,.24,level)
   // Recessed glazing and radial bars under a half barrel stone hood.
   const yc=5.742,r=3.18
   for(let j=-12;j<=12;j++){
    const step=2*r/25,x=j*step,hh=sqrt(r*r-x*x)
    B(x,29.398,yc,step+.001,.217,hh,0x294757,3,.342)
   }
   for(let j=-5;j<=5;j++){
    const a=j*PI/12
    overheadBar(0,29.557,yc,r*sin(a),29.557,yc+r*cos(a),.068,metal)
   }
   fanRim(0,yc,2.664,.063,29.614,.086,metal,21)
   fanRim(0,yc,r,.122,29.429,.583,dark,25)
   fanRim(0,yc,3.486,.544,29.574,1.153,face,25)
   fanRim(0,yc,3.772,.133,29.628,1.219,rim,25)
   B(0,30.174,9.121,.375,.197,.583,rim,6)
   B(0,29.579,yc,6.351,.174,.126,metal,6)
  }
  for(const end of pair)frame(0,0,end<0?180:0,()=>{
   const k=end>0?pitch:2.914,h=b+6*k,v=28.963
   // Stair windows between four deep rows of punched stone openings.
   B(0,28.103,b,21.029,1.453,22.943,slab,12)
   B(0,28.846,b+.012,4.937,.236,18.682,dark,6)
   for(let j=0;j<5;j++){
    const y=b+(j+1)*pitch
    B(0,28.985,y+.859,4.064,.121,1.898,0x4a6171,15,.13+j*.178)
    B(0,29.084,y-.393,4.187,.208,1.18,0x635c59,6)
    for(const s of [-1,0,1])B(s*.994,29.119,y+.786,.062,.071,1.975,metal,6)
    B(0,29.108,y+2.661,4.072,.107,.089,dark,6)
   }
   for(const s of pair){
    const x=s*6.422
    B(x,v-.299,b,8.164,.443,18.752,face,12)
    for(const [u,w] of [[2.646,.958],[5.762,1.011],[9.538,2.117]]){
     B(s*u,v-.006,b,w,.636,18.985,face,12)
    }
    B(10.313*s,v+.299,b,.423,.159,18.945,slab,6)
    for(let j=0;j<6;j++){
     const y=b+j*pitch
     B(x,v+.024,y,7.977,.529,.637,face,12)
     B(x,v+.217,y+.554,7.901,.243,.098,rim,6)
     for(let w=0;w<2;w++){
      const u=s*(4.192+w*3.163)
      windowBay(u,v+.003,y+.744,1.978,2.134,j*17+w+s+6,j===3||j===4)
     }
    }
    // Narrow ventilated return between the two window systems.
    B(s*11.429,27.921,b,2.059,.572,h-b,metal,6)
    B(s*10.756,28.383,b,.653,1.056,18.79,slab,12)
    B(s*11.901,28.078,.086,1.141,.709,b-.075,foot,11)
    for(let j=0;j<6;j++){
     B(s*11.744,28.316,b+j*k+.577,1.086,.293,1.797,0x4d6273,15,.415)
     B(s*11.744,28.457,b+j*k+.525,1.122,.215,.074,bronze,6)
    }
    // Deep upright slots in the attic above the six visible rows.
    for(let j=0;j<5;j++){
     const x=s*(4.096+1.071*j)
     B(x,v+.181,25.077,.464,.129,1.571,shadow,6)
     B(x,v+.247,25.137,.326,.056,1.446,0x584e45,6)
     B(x+s*.146,v+.282,25.109,.075,.075,1.479,edge,6)
    }
    frame(15.716*s,S,0,()=>{
     B(0,-.126,-.023,6.693,.611,b+.019,base,11)
     B(0,.147,.082,6.753,.185,.371,foot,12)
     B(0,.172,.461,2.417,.175,4.12,foot,12)
     B(0,.292,.646,1.962,.15,3.757,glass,55,.632)
     for(const q of pair){
      B(q*2.314,.173,.047,2.107,.526,5.023,rust,11)
      B(q*1.319,.285,.178,.254,.417,4.516,foot,11)
     }
     B(0,.132,b-.398,6.959,.527,.414,rust,11)
     B(0,-.108,b,6.739,.495,h-b,dark)
     for(let j=0;j<6;j++){
      const y=b+j*k
      ribbon(.371*s,.151,y+.481,5.989,1.531,5,2*j+3+s)
      B(.327*s,.209,y+2.048,6.129,.469,k-(j===5?2.012:1.614),face,6)
      B(.327*s,.211,y+2.024,6.171,.537,.095,shadow,6)
     }
     B(0,.152,h+.011,6.899,.63,.263,rim,6)
     B(0,.039,h+.266,6.714,.067,.815,0x88a3aa,15,.363)
     B(0,.035,h+1.057,6.843,.107,.083,steel,6)
     for(let j=-3;j<=3;j++)B(1.115*j,.079,h+.253,.062,.083,.84,steel,6)
    })
   }
   B(0,v-.203,24.042,21.141,.753,4.709,face,12)
   for(const [y,w,l,d,c] of [[24.118,.165,.37,.901,shadow],[24.473,.34,.153,1.054,rim],
    [27.319,.193,.184,1.081,slab],[27.534,.321,.142,1.2,rim],[28.142,.224,.204,1.183,shadow],[28.597,.458,.287,1.324,rim]]){
    B(0,v-.176,y,21.031+w,d,l,c,6)
   }
   B(0,v+.237,24.91,4.074,.159,1.33,edge,6)
   B(0,v+.334,25.023,3.818,.072,1.132,0x62829a,15,.428)
   for(let j=-2;j<=2;j++)B(.936*j,v+.383,25.033,.054,.057,1.142,metal,6)
   entrance()
  })
  for(const hand of pair)frame(hand*R,0,-hand*90,()=>{
   // Recessed side door below the glazed joint. Fit the west landing
   // into the broad walk, the river landing into its narrower verge.
   const z=hand>0?-.376:-1.225
   B(0,z-.726,-.017,8.926,1.452,b+.061,base,11)
   B(0,z+.109,.058,5.211,.305,4.626,metal)
   B(0,z+.246,.183,4.941,.166,4.432,0x385269,15,.179)
   for(let k=-2;k<=2;k++)B(k*1.206,z+.358,.11,.074,.107,4.535,metal,6)
   for(const y of [.156,1.12,2.837,4.544])B(0,z+.363,y,5.054,.113,.093,dark,6)
   for(const s of pair){
    B(s*.135,z+.471,.827,.043,.057,.876,0xbdb7a6,6)
    for(const y of [.915,1.643])B(s*.135,z+.422,y,.057,.131,.054,edge)
    B(2.604*s,z+.124,.031,.427,.625,4.731,slab,12)
    overheadBar(2.648*s,z+.422,4.288,2.648*s,z+1.414,3.179,.071,metal,jwTube)
   }
   B(0,z+.795,2.914,6.394,1.732,.267,face,6)
   B(0,z+1.642,2.955,6.548,.166,.199,rust,6)
   for(let j=-1;j<=1;j++){
    const [lx,lz]=dot(j*1.415,z+.935)
    B(j*1.415,z+.935,2.881,.241,.225,.061,0xffe9bf,4)
    lamps.push([lx,2.844,lz,2.012])
   }
   B(0,z+.529,-.015,6.915,.836,.135,0xc0b49f,12,-11)
   B(0,z+.929,.087,6.933,.071,.032,edge,6)
   B(0,-1.576,b,9.247,2.146,18.671,metal)
   B(0,-.446,b-.61,8.792,.229,19.267,glass,15,.312)
   B(0,z-.323,b-.731,8.85,1.486,.798,foot,11)
   for(let k=-4;k<=4;k++)B(k*1.024,-.307,b-.513,.072,.176,19.111,metal,6)
   for(let j=0;j<=6;j++){
    B(0,-.308,b+j*pitch-.199,8.263,.258,.507,metal,6)
    B(0,-.201,b+j*pitch+.301,8.303,.089,.071,slate,6)
   }
   for(const side of pair){
    const tier=side*hand<0?pitch:2.914,h=b+tier*6
    frame(14.613*side,0,0,()=>{
     B(0,-.401,-.031,20.677,.826,b+.075,base,11)
     B(0,-.096,.047,20.773,.356,.528,foot,12)
     B(0,-.498,b,20.712,.546,h-b,edge,12)
     for(let j=0;j<6;j++){
      const x=(j-2.5)*3.165
      B(x,.071,.472,1.677,.217,4.01,dark)
      B(x,.208,.584,1.469,.104,3.817,glass,55,.019+.961*noise(x,side,hand))
      for(const k of pair)B(x+k*1.093,.129,.092,.571,.49,4.912,rust,11)
      for(const y of [1.387,2.783,4.089])B(x,.297,y,1.501,.087,.052,dark,6)
      B(x,.204,4.44,3.171,.198,.661,base,11)
      for(let l=0;l<6;l++){
       windowBay(x,-.207,b+tier*l+.614,1.827,tier-1.077,l*8+j,false)
      }
     }
     // Sills and piers sit 30 cm forward of the actual window wall.
     for(let j=-2;j<=2;j++)B(j*3.165,-.113,b,1.219,.622,h-b,face,12)
     for(let l=0;l<=6;l++)B(0,-.129,b+tier*l-.433,19.069,.651,l===6?.664:.992,face,12)
     for(const k of pair){
      B(k*9.786,.048,b,1.314,1.039,h-b,face,12)
      B(k*9.786,.047,-.034,1.332,.814,b+.055,rust,11)
      B(k*9.786,.164,.029,1.367,.687,.392,foot,12)
     }
     B(0,.119,b-.15,20.871,.787,.339,edge,6)
     B(0,.093,h-.193,21.012,.886,.366,slab,6)
     B(0,.091,h+.176,21.135,.964,.147,rim,6)
    })
    frame(26.653*side,0,0,()=>{
     B(0,-.132,-.027,3.334,.871,b+.048,rust,11)
     B(0,-.187,b,3.336,.607,h-b,dark,6)
     for(let j=0;j<6;j++){
      const y=b+j*tier
      ribbon(0,.118,y+.469,3.306,1.542,3,j+2)
      B(0,.165,y+2.043,3.432,.581,tier-(j===5?2.002:1.608),face,6)
      B(0,.195,y+2.019,3.479,.583,.103,shadow,6)
     }
     B(0,.134,h+.029,3.863,.651,.246,rim,6)
     B(0,.046,h+.273,3.368,.092,.807,0x89a3aa,15,.272)
     B(0,.069,h+1.054,3.553,.113,.083,steel,6)
    })
   }
  })
  // Tall cream stair heads at both ends and a long, dark, open-work
  // screen around the plant. Keep the low corner roofs below the rail.
  const deck=top+.184
  B(0,0,top-.023,35.139,55.582,.207,0x99968a,49)
  B(0,-16.187,top-1.313,34.853,23.895,1.364,edge,12)
  for(const s of pair){
   const v=23.526*s
   B(0,v,top-.039,20.878,10.315,4.738,face,12)
   B(0,v,28.739,21.187,10.509,.244,rim,6)
   B(0,v,28.981,20.739,10.179,.092,0xa59c88,49)
   B(0,v,29.044,11.377,4.831,.627,slab,6)
   B(0,v,29.653,11.651,5.103,.117,edge,6)
   for(const t of pair){
    for(let j=0;j<6;j++){
     const u=v+(j-2.5)*1.308
     B(t*10.435,u,25.211,.155,.414,1.623,bronze,18)
     B(t*10.512,u+.198,25.176,.095,.076,1.729,shadow,6)
    }
    B(10.371*t,v,27.431,.415,10.514,.196,rim,6)
    B(10.247*t,v,29.007,.228,10.218,.309,slab,6)
    B(0,v+t*4.986,29.022,20.363,.216,.288,slab,6)
   }
   B(17.414*s,0,deck-.079,.143,52.607,4.022,0x3b464d,18)
   for(let j=0;j<11;j++){
    const y=deck+.277+j*.352
    B(17.514*s,0,y,.157,52.677,.078,0x74838b,6)
    for(const t of pair)B(13.989*s,26.312*t,y,7.043,.136,.094,0x6d787e,6)
   }
   for(let j=-8;j<=8;j++)B(17.599*s,j*3.286,deck-.061,.107,.099,4.069,dark,6)
   for(const t of pair)B(13.96*s,26.201*t,deck-.061,7.025,.159,4.011,0x3e474f,18)
   // Plant and solar racks modelled after the earlier campus model.
   for(let j=-5;j<=5;j++){
    const z=j*3.264
    B(13.496*s,z,deck,4.288,2.971,.224,dark,6)
    B(13.496*s,z,deck+.207,4.199,2.713,1.388,0xbfc5c1,19)
    for(const u of pair){
     const x=13.496*s+u*.969
     for(let k=0;k<3;k++)B(x,z,deck+1.588,1.426,.82,.119,0x515a60,18,0,k*PI/3)
    }
    B(s*10.593,z,deck+.174,1.681,.278,.285,steel,6)
   }
   for(const x of [9.875,10.343])B(s*x,0,deck+.19,.25,36.743,.267,steel,6)
   for(let j=-1;j<=1;j++){
    B(s*5.478,j*11.586,deck,5.236,9.71,.61,0xa7a8a1,6)
    for(let k=0;k<5;k++){
     const z=j*11.586+(k-2)*1.814
     for(let t=-1;t<=1;t++)B(5.478*s+1.701*t,z,deck+.699,1.792,1.643,.099,0x456177,solarCollector,.194,PI*.5)
    }
   }
  }
  cover(0,0,38.102,56.456)
 })
 place('greenhouse',834.822,425.4508,-44.142,[833.425,450.048,831.568,438.769],()=>{
  // Two long glasshouses. Each half pitch rises to its own ridge,
  // leaving a common valley gutter under the centre of the shade frame.
  const zinc=0xc4cdca,gasket=0x43585b,rail=0x8f9fa0
  function entry(x,z,y,w,h){
   frame(x,z,0,()=>{
    B(0,.057,y,w,.169,h,gasket,6)
    for(const side of pair){
     const u=side*w*.244
     B(u,.162,y+.117,w*.458,.066,h-.186,0x6492a2,15,.281)
     B(u,.202,y+h*.769,w*.459,.047,.049,ink,6)
     B(u,.202,y+.053,w*.459,.047,.126,steel,6)
     B(side*w*.479,.19,y,.068,.076,h,zinc,6)
     B(side*.131,.268,y+.804,.034,.038,.503,zinc,6)
     for(const b of [.813,1.282])B(side*.131,.232,y+b,.034,.082,.037,rail,6)
    }
    B(0,.21,y,.062,.069,h,ink,6)
    B(0,.15,y+h-.024,w+.203,.367,.084,rail,6)
   })
  }
  function grow(x,z,w,d,h,n,gate){
   const dx=w/n,r=d*.25,rise=r*.398,slope=atan2(rise,r),len=hypot(r,rise)
   frame(x+w*.5,z+d*.5,0,()=>{
    const u0=gate-(x+w*.5)
    B(0,0,0,w+.293,d+.204,.436,0x8e887b,12)
    B(0,0,.419,w+.312,d+.236,.066,0xd1cec1,6)
    // Recessed individual ranges pick up the classroom glow in the evening.
    const groups=n/4,step=(w-.163)/groups
    for(let i=0;i<groups;i++){
     const v=(i+.5-groups/2)*step
     B(v,0,.468,step,d-.442,h-.47,tint(0x63939c,.935+.13*noise(v,z)),15,i===1||i===5?.536:.22)
    }
    // Sidelights run from the foundation to the sloped ridge at each end.
    for(const side of pair){
     const u=side*w*.5
     for(const t of pair)for(const b of pair){
      const v=t*r,l=v+(b<0?-r:0),m=l+r
      const y0=b<0?h:h+rise,y1=b<0?h+rise:h
      const pane=[[l,.468],[l,y0],[m,y1],[m,.468]]
      if(side<0)pane.reverse()
      face(pane.map(([j,y])=>{
       const [a,c]=dot(u,j)
       return [a,y,c]
      }),[side*aa,0,-side*bb],b<0?0x829fa7:0x69919c,6)
      overheadBar(u,l,y0+.028,u,m,y1+.028,.079,zinc)
      overheadBar(u,l,y0-.12,u,m,y1-.12,.034,gasket)
     }
     for(const t of pair){
      B(u+side*.011,t*r,.47,.013,r*2-.019,h-.531,0x658995,15,t<0?.218:.385)
      B(u+side*.026,t*r,h-.012,.091,.107,rise+.044,rail,6)
     }
     for(let i=-6;i<=6;i++){
      const v=i*r/3,t=rise*(1-abs(abs(i)-3)/3)
      B(u,v,.456,i%3?.069:.109,.059,h+t-.412,zinc,6)
     }
     for(const y of [1.184,h-.639,h-.047])B(u,0,y,.121,d+.065,.076,rail,6)
    }
    // Pitched panes, extruded glazing bars, and bays of hinged roof vents.
    for(const t of pair){
     const v=t*r
     for(const side of pair){
      const p=v+side*r*.5
      B(0,p,h+rise*.5-.037,len,w,.06,side<0?0x749ca8:0x8cb0ba,overheadSteel,-side*slope,-PI/2)
      B(0,p,h+rise*.5+.009,w+.014,.057,.046,rail,6)
      for(let i=1;i<n;i++){
       const u=dx*i-w*.5
       overheadBar(u,v,h+rise+.015,u,v+side*r,h+.018,i%4?.041:.064,zinc)
      }
     }
     B(0,v,h+rise+.017,w+.197,.131,.077,rail,6)
     if(t>0)continue
     for(let i=1;i<n-1;i+=6){
      const u=dx*(i+1)-w*.5
      B(u,v+.352,h+rise+.143,.748,dx*1.971,.032,0x93b7c0,overheadSteel,.316,-PI/2)
      B(u,v+.7,h+rise+.25,dx*2,.043,.053,zinc,6)
      for(const side of pair){
       const q=u+side*(dx-.021)
       overheadBar(q,v,h+rise+.048,q,v+.708,h+rise+.28,.046,zinc)
       overheadBar(q,v+.685,h+rise-.281,q,v+.685,h+rise+.262,.031,gasket)
      }
     }
    }
    B(0,0,h-.053,w+.174,.146,.119,rail,6)
    // Set back the panes to leave the sill and plant trays in relief.
    for(const side of pair){
     const v=side*d*.5
     B(0,v,h-.114,w+.199,.193,.145,rail,6)
     for(let i=0;i<=n;i++){
      const u=dx*i-w*.5
      if(side>0&&abs(u-u0)<.274){
       B(u,v,2.742,.072,.162,h-2.715,zinc,6)
       continue
      }
      B(u,v,.429,i%4?.055:.092,.151,h-.399,zinc,6)
     }
     const mid=side>0?u0:0,voidHalf=side>0?1.062:0
     for(const b of pair){
      const l=w*.5-b*mid-voidHalf
      for(const y of [1.193,h-.641])
       B(mid+b*(l*.5+voidHalf),v,y,l,.088,.061,zinc,6)
     }
     for(let i=1;i<n;i+=3){
      const u=(i+.5)*dx-w*.5
      if(side>0&&abs(u-u0)<1.994)continue
      B(u,v-side*.12,.704,dx*.95,.18,.083,gasket,6)
      for(let j=-1;j<=1;j++){
       const q=u+j*dx*.287,t=noise(q,v)
       B(q,v-side*.124,.776,.187,.154,.162,t<.5?0x805140:0x66544a,6)
       B(q,v-side*.118,.914,.229,.166,.117+t*.132,t<.42?0x526d4e:0x517d62,6)
      }
     }
    }
    entry(u0,d*.5+.064,.22,2.161,2.465)
    B(u0,d*.5+.153,2.837,.609,.246,.073,gasket,6)
    B(u0,d*.5+.216,2.826,.488,.104,.017,0xfff1be,4)
    B(u0,d*.5+.41,0,2.508,.851,.213,0xb2aa99,12)
    B(u0,d*.5+.83,.161,2.519,.073,.058,0xd8d5c9,6)
    cover(0,0,w,d)
   })
  }
  grow(-25.968,-17.264,37.999,8.625,3.617,32,3.644)
  grow(-29.305,2.859,16.989,5.832,3.174,16,-20.82)
  // Low service halls. Their smaller sill windows and louvres leave room
  // for the plant parapet, common pipe run and individual fan units above.
  function service(w,d,h,tower){
   const shell=0xccc9bb,foot=0x81786c
   B(0,0,0,w+.141,d+.159,.718,foot,12)
   B(0,0,.699,w,d,h-.722,shell,12)
   B(0,0,.702,w+.162,d+.166,.106,0xdad8c9,6)
   B(0,0,h-.265,w+.312,d+.297,.242,rail,6)
   B(0,0,h-.031,w+.074,d+.072,.045,0x767b73,6)
   sides(w,d,(l,i)=>{
    B(0,0,h-.034,l+.133,.197,.337,shell,6)
    B(0,0,h+.302,l+.224,.221,.065,rail,6)
    if(i%2){
     for(let j=0;j<2;j++){
      const u=(j-.5)*d*.466
      if(tower&&i===1&&u>2)continue
      B(u,.042,1.021,d*.283,.081,1.972,gasket,6)
      for(let k=0;k<12;k++)B(u,.091,1.071+k*.159,d*.279,.092,.076,rail,6)
     }
     return
    }
    if(tower&&i===2)return
    line(tower?3:11,l-.71,(u,gap,j)=>{
     if(!i&&abs(u)<1.5)return
     if(tower)gap=1.36
     B(u,.037,1.264,gap-.205,.116,1.724,gasket,6)
     B(u,.127,1.359,gap-.346,.074,1.524,0x598191,15,.244+.43*noise(j,u))
     for(const b of pair)B(u+b*(gap-.31)/6,.176,1.334,.053,.049,1.584,rail,6)
     B(u,.167,2.503,gap-.27,.11,.055,zinc,6)
     B(u,.119,1.219,gap-.138,.227,.088,0xd8d2c4,6)
    })
    if(!tower)for(const t of pair){
     const span=i?l*.5:l*.5-2.377
     const u=t*(l-span)*.5
     B(u,.079,3.467,span,.131,.489,gasket,6)
     for(let j=0;j<5;j++)B(u,.151,3.484+j*.101,span,.11,.053,rail,6)
    }
   })
   frame(0,d*.5,0,()=>{
    entry(0,.201,.264,2.823,2.762)
    B(0,.43,0,3.949,1.006,.253,0xa79f91,12)
    B(0,.93,.191,3.982,.087,.066,0xd2cbbc,6)
    B(0,1.126,0,4.186,.393,.146,0xbdb6aa,12)
    if(tower)B(0,1.23,3.145,1.421,.32,.063,0xffedc5,4)
    if(!tower){
     for(const s of pair){
      B(s*1.669,.139,.061,.396,.563,3.188,rail,6)
      B(s*1.647,.453,2.462,.252,.08,.133,0xffe9c1,4)
     }
     board(0,1.817,3.294,'温 室',3.669,.788,0x3a766a,cream)
    }
    B(0,.786,3.189,4.226,1.93,.118,rail,6)
    B(0,1.773,3.161,4.261,.093,.124,ink,6)
    for(const s of pair)overheadBar(s*1.658,.156,2.711,s*1.658,1.456,3.183,.056,gasket)
   })
   B(0,.62,h+.074,w-.993,.828,.272,0x9ba8a8,6)
   line(tower?3:8,tower?5.26:25.483,u=>{
    const v=-1.647
    B(u,v,h+.006,1.689,1.303,.221,rail,6)
    B(u,v,h+.226,1.573,1.096,1.023,0xd1d7cd,6)
    for(const s of pair){
     B(u+s*.385,v,h+1.244,.623,.726,.071,gasket,6)
     B(u+s*.385,v,h+1.311,.247,.24,.052,zinc,6)
    }
    B(u,v+.561,h+.381,1.38,.052,.71,rail,18)
    B(u,v+1.369,h+.089,.41,1.686,.221,zinc,6)
    overheadBar(u,v-.531,h+.583,u,v-1.485,h+.084,.106,steel)
   })
   cover(0,0,w,d)
  }
  frame(9.401,4.199,0,()=>service(27.755,14.378,4.687,false))
  frame(-8.857,-.032,0,()=>service(7.133,17.328,3.568,true))

 })
 // 北区公寓以北食堂为放样原点。立面分成 19 层，中间的井道一直开到屋面。
 const canteen=[886.992,351.611,-49]
 function worldPoint(origin,u,v){
  let [x,z,a]=origin,m=cos(a*D),n=sin(a*D)
  return [x+m*u-n*v,z+n*u+m*v]
 }
 const residences=[
  [49.868,-23.913,0,26.158,25.034,1.158],
  [105.916,-27.747,0,38.642,16.628,1.867],
  [54.696,28.84,180,37.765,16.97,-1.341],
  [102.751,9.817,90,25.749,25.821,1.578]
 ]
 function northHome(i,w,d,g){
  const b=3.069,F=2.424,h=b+F*18,W=w/2,Z=d/2,long=w>29,a=long?3.022:3.841,e=long?1.923:2.683
  const c=[0xe3d6b9,0xe9d8bc,0xe5d4b9,0xe8d1ae][i],edge=0xfff3db,
    base=0x857967,strip=[0x675c67,0x5f5960,0x675b63,0x685b62][i]
  cover(0,0,w+1.372,d+1.38)
  for(let s of pair){
   for(let [x,z,u,v] of [[s*(a+W)*.5,0,W-a,d],[0,s*(e+Z)*.5,2*a,Z-e]]){
    if(i===0){
     B(x,z,b,u,v,h-b,c,48)
     if(x)B(x,(e-Z)*.5,0,u,Z+e,b,c,48)
     else if(s<0)B(x,z,0,u,v,b,c,48)
    }else B(x,z,0,u,v,h,c,48)
    B(x,z,h,u,v,.167,0x979993,49)
    if(i!==0)B(x,z,0,u+.1,v+.1,.649,base,12)
   }
   B(0,e*s,.161,2*a,.169,h-.16,0x70a3ae,14,.293)
   B(s*a,0,.151,.134,2*e,h-.14,0x91aca7,15,.154)
   for(let k=0;k<19;k++){
    let y=k?b+(k-1)*F:0
    B(0,e*s*.872,y,2*a,.709,.257,cement,6)
    B(0,e*s*.735,y+1.034,2*a,.091,.105,iron)
   }
   B(s*(a+.146),0,h,.283,e*2+.531,1.061,cream,6)
   B(0,s*(e+.148),h,2*a+.611,.255,1.063,cream,6)
   B(s*(W-.077),0,h,.439,d+.336,.838,edge,6)
   B(0,s*(Z-.081),h,w+.228,.466,.836,edge,6)
   if(!long||s<0)attic(s*(a+2.373),0,h+.136,4.194,5.583,2.013,0xddd4bf)
   if(long){
    for(let j=0;j<7;j++){
     B(s*(W-2.686),1.969*(j-3),h+.415,3.739,1.878,.477,steel,6)
     B(s*(W-2.686),1.969*(j-3),h+.874,3.536,1.839,.154,0x45647f,31)
    }
    frame(s*(W-6.316),0,90,()=>condenser(0,0,h+.197,4))
   }else{
    for(let j=0;j<3;j++)B(0,s*(Z-1.918-1.669*j),h+.533,w*.685,1.566,.354,slate,31)
    frame(s*(W-2.543),0,90,()=>condenser(0,0,h+.177,3))
   }
  }
  sides(w,d,(l,face)=>{
   let isShort=l<20,n=isShort?4:l>30?8:5,bare=isShort?.201:l>30?3.728:4.019,s=face>=2?1:-1
   // Wrap the exposed ends of the sample lobby in the full-height stone
   // skin so that only interior faces receive the corridor lights.
   if(!i&&face!==2){
    const field=(x,w)=>{
     B(x,.046,.013,w,.072,h-.013,c,48)
     B(x,.048,-.305,w,.104,.57,base,12)
    }
    if(face)field(0,l)
    else for(const t of pair){
     const w=l/2-g*t-3.452
     field(t*(l-w)*.5,w)
    }
   }
   if(!isShort){
    let mid=s*(l/2-bare/2)
    B(mid,.315,.09,bare,.753,h-.091,edge,12)
    line(4,bare,(u,p,j)=>{
     for(let k=0;k<4;k++){
      let top=k===3?h:b+(k+1)*4*F,low=k===0?0:b+k*4*F
      B(mid+u,.764,low,p-.027,.202,top-low-.037,j%2?0xe2d0b0:0xe6d5bd,6)
      B(mid+u+p*.432,.845,low,.084,.124,top-low-.081,edge,6)
     }
    })
    B(s*(l/2-bare-.234),.361,0,.456,.577,h,ink,14,.192)
   }
   line(n,l-.399-bare,(u,step,j)=>{
    let x=u-s*bare/2,width=step*(isShort?.582:.562),jamb=3.975,isDoor=!face&&abs(x-g)-width*.5<jamb
    // Keep every ground-floor panel outside the porch, including the
    // offset entrances where only the outer part of a casement remains.
    if(isDoor){
     const r=abs(x-g)+width*.5-jamb,u=g+(x<g?-1:1)*(jamb+r*.5)
     if(r>.04)B(u,.107,.004,r,.209,b-.004,r>.592?strip:c,6)
     if(r>.592){
      panes(u,.247,.37,r-.059,b-.501,0x476f84,14,i+j)
      B(u,.294,.296,r,.228,.087,0x756c72,6)
     }
    }
    B(x,.097,isDoor?b:0,width+.188,.193,h-(isDoor?b:0),strip)
    for(let k=isDoor?1:0;k<19;k++){
     let y=k?b+(k-1)*F:0,low=y+(k?.539:.37),key=noise(j,k,face+i)
     // North court window pairs. A full-height mullion separates the two
     // casements, while the shader carries narrow sash and vent rails.
     const paneH=(k?F:b)-.131-(low-y),glassKey=noise(x+.091,low,k+j+i*2)
     B(x,.247,low,width,.193,paneH,tint(key>.592?0x6493aa:0x486e88,.91+.214*glassKey),54,2+glassKey)
     B(x,.294,low-.074,width+.102,.228,.087,0x756c72,6)
     if(k===(isDoor?1:0))B(x,.371,low,.136,.117,h-low,strip,6)
    }
    // Louvre bays sit between consecutive pairs. The terminal bay
    // returns into the plain corner panel rather than overhanging it.
    if(j+1<n){
     const u=x+step*.5,reach=step*.218,low=!face&&abs(u-g)-reach<jamb?b:.292
     if(low===b){
      const r=abs(u-g)+reach-jamb
      if(r>.04)B(g+(u<g?-1:1)*(jamb+r*.5),.314,.015,r,.337,b-.015,c,6)
     }
     B(u,.166,low,step*.399,.36,h-low,0xe0cfae,6)
     B(u,.379,low,step*.253,.156,h-low,0xeaddc2,50,2)
     for(const t of pair)B(u+t*step*.172,.354,low,step*.092,.256,h-low,0xead9b8,6)
    }
   })
   B(0,.087,h-.329,l+.371,.542,.391,edge,6)
   for(let y of [b+2*F,b+3*F])B(0,.302,y-.067,l+1.103,.542,.258,edge,6)
  })
  frame(g,Z,0,()=>{
   dormPorch(i,b)
   if(!i)dormSample()
  })
 }
 residences.forEach(([u,v,rot,w,d,g],i)=>{
  let [x,z]=worldPoint(canteen,u,v),base=[x,z,rot-49]
  place('dorm'+(i+1),...base,[...worldPoint(base,g+(i===2?3.871:-3.871),d/2+14.05),...worldPoint(base,g,d/2)],()=>northHome(i,w,d,g))
 })
 function table(x,z,y,k){
  const top=k%3?0xefce94:0xdba964,c=[0x317e83,0xe99146,0xb75b3c][k%3]
  B(x,z,y,.415,.432,.709,iron)
  B(x,z,y+.672,2.16,1.094,.122,top,6)
  for(let s of pair){
   B(x,z+s*.837,y,1.609,.23,.391,iron)
   B(x,z+s*.837,y+.388,1.929,.437,.107,c,6)
  }
  if(k%3===1){
   B(x-.457,z,y+.794,.687,.413,.042,0x899590)
   B(x-.654,z,y+.838,.19,.235,.094,0xffecbc,6)
   B(x-.376,z,y+.84,.196,.211,.092,0x89a94f,6)
   B(x+.339,z,y+.79,.171,.173,.28,cream,6)
   B(x+.339,z,y+1.064,.17,.178,.088,0xb53d32,6)
  }
 }
 function flight(x,start,stop,y,rise,w,n,escalator=false){
  const span=(stop-start)/n
  for(let j=0;j<n;j++){
   let z=start+span*(j+.5),t=(j+1)*rise/n
   B(x,z,y,w,abs(span)+.004,t,escalator?slate:j%2?0xcab9a2:0xe2d0b8,6)
   B(x,z-span*.427,y+t-.049,w,.055,.049,escalator?0xfabc40:cream,6)
   for(let s of pair){
    const u=x+s*(w-.163)/2
    if(escalator||j%3===0)B(u,z,y+t,.109,escalator?abs(span)+.011:.102,.84,escalator?0x66919e:iron,6)
    B(u,z,y+t+.788,.147,abs(span)+.011,rise/n+.057,escalator?ink:bronze,6)
   }
  }
 }
 function banister(x,z,w,a,y){
  frame(x,z,a,()=>{
   B(0,0,y,w,.096,.841,iron,52)
   B(0,0,y+.806,w,.137,.119,0x734732,6)
  })
 }
 // 北食堂。双层穿孔铝板围绕玻璃长窗，底层柱网和二层东端平台向外打开。
 place('northDine',...canteen,[...worldPoint(canteen,4.243,24.332),...worldPoint(canteen,0,13.294)],()=>{
  const floor=.476,H=4.23,off=19.38,deep=12.847,alum=0xe5e0d2
  const dark=0x2d3038,shadow=0x292834,sill=0xc1b8a7,brown=0x493e3c,gray=0xafb0ae
  // Three granite nosings return into the short western ramp. The apron
  // meets the parking row at its existing level, clear of the tree wells.
  B(1.8635,1.1025,.024,48.623,29.083,floor-.024,0xc4bfb4,12,-.785)
  B(3.486,17.494,.007,46.772,1.83,.04,0xa9afae,12,-23)
  for(let i=1;i<52;i++)B(-19.901+i*.8994,17.494,.047,.012,1.818,.005,0x858888)
  for(let z of [17.102,17.731,18.341])B(3.486,z,.047,46.772,.015,.006,0x858888)
  for(let [l,r] of [[-18.829,-11.084],[-8.24,-3.847],[3.845,9.514],[10.21,18.39],[19.595,25.18]]){
   B((l+r)/2,16.823,.05,r-l,.163,.017,0x655f57,18)
   for(let z of [16.733,16.913])B((l+r)/2,z,.055,r-l+.032,.026,.017,0x908a82)
  }
  for(let j=0;j<3;j++){
   let edge=15.644+j*.473,y=floor-j*.148,len=46.076+j*.473,x=len/2-19.901
   if(j)B(x,edge-.237,.019,len,.477,y-.019,gray,12,-.932)
   B(x,edge+.009,y-.148,len,.041,.133,0x8d877f)
   B(x,edge+.024,y-.06,len,.026,.021,0x504d4a)
   B(x,edge-.014,y-.033,len,.114,.037,0xdfd9ca,6)
   for(let gap of [.082,.118])B(x,edge-gap,y,len,.014,.007,0x6d6b66)
  }
  for(let j=0;j<14;j++)B(-21.1745,15.644+6.213*(j+.5)/14,.008,2.547,.446,.468-.444*(j+1)/14,gray,12,-.778)
  // Sloping rails and transparent sheets are drawn outside the static
  // obstacle batch. Register their bounds in the same local frame.
  function barrier(x,z,b,w,d,h,kind){
   const [u,v]=dot(x,z),bounds=current.walkExtras??=[]
   bounds.push({x:u,z:v,w:w/2,d:d/2,c:aa,s:bb,base:Y+b,top:Y+b+h,n:part,kind})
  }
  for(let x of [-22.403,-19.948]){
   for(let j=0;j<14;j++){
    const t=(j+.5)/14
    barrier(x,15.644+6.213*t,floor-.444*t,.065,.446,.94,6)
   }
   for(let i=0;i<=4;i++)B(x,15.644+6.213*i/4,.444-.111*i,.065,.067,.929,steel)
   for(let h of [.49,.91])overheadBar(x,15.644,floor+h,x,21.857,.032+h,.061,steel)
  }
  B(0,13.517,floor,4.831,1.217,.022,0x5b5652)
  for(let i=-8;i<=8;i++)B(0,13.506+i*.064,floor+.022,4.775,.019,.006,0x373536)
  B(22.403,1.807,floor,6.181,4.421,H,0xbba58c,12)
  // The escalators share a centre newel. Follow the slope with a continuous
  // rubber rail rather than stacking a short piece on each moving tread.
  const riseAt=v=>floor+H*(13.12-v)/9.12
  const rail=(u,v,b,z,h,w,g,col)=>{
   B(u,(v+z)*.5,(b+h-g)*.5,hypot(v-z,h-b),w,g,col,overheadSteel,atan2(h-b,v-z),Math.PI/2)
  }
  for(const x of [20.555,21.817]){
   for(let j=0;j<26;j++){
    const span=9.12/26,z=13.12-span*(j+.5),h=(j+1)*H/26
    B(x,z,floor,1.259,span+.002,h,0x59626b)
    B(x,z+.149,floor+h-.019,1.122,.056,.024,0xdda436)
    B(x,z-.014,floor+h,.941,.194,.003,0x445361)
   }
   for(const v of [3.715,13.447]){
    const y=v<5?floor+H:floor
    B(x,v,y,1.078,.573,.024,0x737b80,6)
    for(let j=-2;j<=2;j++)B(x+.166*j,v,y+.022,.015,.546,.005,0x4a555b)
    B(x,v+(v>5?-.257:.257),y+.022,1.04,.052,.009,0xd69d47)
   }
  }
  for(const x of [19.978,21.186,22.39]){
   const panel=0x789ca4,cap=0x34363a
   for(let j=0;j<10;j++){
    const v=13.12-.912*j,z=v-.912
    const y=riseAt(v),h=riseAt(z)
    // Thin vertical glazing with a slim mullion at each change of panel.
    B(x,(v+z)*.5,y+.14,.074,.915,h-y+.483,panel)
    B(x,z,y+.279,.071,.037,.926,steel)
   }
   rail(x,13.167,floor+.421,3.942,floor+H+.421,.119,.611,panel)
   rail(x,13.14,floor+.245,3.952,floor+H+.245,.153,.101,steel)
   rail(x,13.185,floor+.864,3.943,floor+H+.864,.129,.311,panel)
   rail(x,13.148,floor+.997,3.945,floor+H+.997,.151,.068,cap)
   rail(x,13.152,floor+.92,3.941,floor+H+.92,.139,.031,0xadc5c8)
   for(let s of pair){
    const v=s>0?13.12:4,y=s>0?floor:floor+H
    B(x,v+.311*s,y+.045,.115,.618,.198,steel,6)
    B(x,v+.309*s,y+.225,.102,.615,.587,panel)
    B(x,v+.226*s,y+.799,.104,.452,.179,panel)
    B(x,v+.197*s,y+.946,.153,.439,.082,cap)
    B(x,v+.648*s,y+.383,.139,.069,.345,cap)
    rail(x,v+.386*s,y+.983,v+.559*s,y+.893,.149,.079,cap)
    rail(x,v+.559*s,y+.893,v+.651*s,y+.703,.149,.079,cap)
    rail(x,v+.671*s,y+.391,v+.529*s,y+.194,.148,.079,cap)
    B(x,v+.658*s,y+.481,.051,.078,.077,0xc54931)
   }
  }
  // The outer stone flight has a recessed light strip and a sloping parapet.
  for(let j=0;j<24;j++){
   const v=13.12-.38*(j+.5),h=(j+1)*H/24
   B(23.933,v,floor,2.848,.383,h,j%2?0xcac3b7:0xd4ccbc,6)
   B(23.933,v+.171,floor+h-.038,2.818,.063,.042,0xe7e2da,6)
   B(23.933,v+.107,floor+h,2.809,.018,.005,0x776f64)
  }
  for(const x of [22.559,25.295]){
   for(let j=0;j<=8;j++){
    const v=13.028-j*1.12
    B(x,v,riseAt(v)+.041,.061,.061,.967,steel,6)
    B(x,v,riseAt(v)+.013,.101,.101,.178,dark)
   }
   for(const [y,w,g,col] of [[.511,.033,.033,steel],[.854,.033,.033,steel],[1.013,.065,.053,0x867b6f]]){
    rail(x,13.104,floor+y,3.966,floor+H+y,w,g,col)
   }
  }
  const cladding=0xb0a191
  for(let j=0;j<19;j++){
   const v=-.302+(j+.5)*.747
   const top=riseAt(max(4,v))+.826
   B(25.516,v,floor,.209,.731,top-floor,j%2?0xa99b8a:cladding,12)
   B(25.633,v,floor+.113,.044,.672,top-floor-.159,j%2?0xb8ac9a:0xb1a391,12)
  }
  B(25.519,1.854,floor+H+.794,.417,4.401,.199,brown,6)
  rail(25.514,13.877,riseAt(13.877)+.911,4,floor+H+.909,.449,.198,brown)
  rail(25.674,13.877,riseAt(13.877)+.789,4,floor+H+.787,.166,.061,0x807569)
  banister(22.388,-.325,6.131,0,H+floor)
  // Recessed service window in the stair flanking wall above the landing.
  frame(25.656,1.364,-90,()=>{
   B(0,0,1.172,2.478,.061,1.787,0x5f5346,6)
   B(0,.044,1.203,2.406,.067,1.699,0x273338)
   B(0,.075,1.283,2.269,.056,1.515,0x476373,3,.387)
   for(let j=-1;j<=1;j++)B(j*.569,.094,1.236,.048,.051,1.594,0x30373e)
   B(0,.091,2.369,2.343,.064,.057,0x30373e)
   B(0,.132,1.159,2.503,.277,.087,0xc8beaa,6)
   B(0,.019,2.909,2.517,.223,.186,0x947f71,6)
   B(0,.109,3.061,2.541,.118,.071,0xb0a395,6)
   B(-.933,.138,1.431,.394,.041,.514,0x784a36)
   B(-.926,.163,1.489,.319,.027,.381,0xf2e5be)
   for(let k=0;k<4;k++)B(-.934,.178,1.773-.079*k,.204,.014,.019,0x765749)
  })
  B(17.318,13.245,1.891,.556,.134,.712,0x9c3835,6)
  for(let s of pair)B(17.318,13.316,2.164+s*.149,.314,.028,.028,0xdacbb7)
  B(17.318,13.314,2.107,.19,.025,.213,0xd8cdc1)
  for(let k=0;k<=3;k++){
   const y=floor+k*H
   if(k===3){
    B(0,0,y-.319,44.796,30.794,.321,0x99998b,49)
    continue
   }
   let a=k===1?11.842:14.561,b=a+2.625
   if(k){
    B(0,9.263,y-.308,2*off,7.426,.308,0xe8d9ba,12,-.924)
    B(0,-8.664,y-.308,2*off,8.624,.308,0xe8d9ba,12,-.921)
    B((a-off)*.5,.599,y-.308,off+a,9.902,.308,0xe8d9ba,12,-.927)
    B((b+off)*.5,.599,y-.308,off-b,9.902,.308,0xe8d9ba,12,-.926)
    banister(a,.599,9.902,90,y)
    banister(b,.599,9.902,90,y)
    banister((a+b)/2,k===1?5.543:-4.351,2.644,0,y)
   }
   if(k<2)flight(13.1545+2.719*k,k?-4.352:5.55,k?5.55:-4.352,y,H,2.625,25)
   // An open threshold on the front at ground level and on the east terrace above.
   sides(off*2,deep*2,(l,i)=>{
     if(i===0&&k<2)return
     let door=i===3&&k===1?-1.998:null
    let open=door===null?0:2.018
    B(0,0,y+3.542,l,.299,.381,iron,6)
    for(let [lo,hi] of (open?[[-l/2,door-open],[door+open,l/2]]:[[-l/2,l/2]])){
     const len=hi-lo,v=(lo+hi)*.5
     B(v,0,y,len,.166,.486,steel,6)
     B(v,0,y+.422,len,.154,3.142,0x488196,15,.694)
     B(v,0,y+2.553,len,.196,.137,ink)
     line(max(1,round(len/1.908)),len,(u)=>B(v+u,0,y,.081,.288,3.655,iron))
    }
    if(open){
     for(let s of pair){
      B(door+s*open,0,y,.212,.316,3.781,iron)
      B(door+s*(open-.46),0,y,.879,.169,2.983,0x68a3b1,15,.552)
      B(door+s*(open-.903),0,y+1.009,.131,.209,.851,cream,6)
     }
     B(door,0,y+2.966,2*open,.367,.965,ink,6)
     board(door,.209,y+3.001,'二层餐厅',3.772,.833,0x33454b,0xffe6b1)
    }
   })
   mealRoom(k,y)
  }
  for(let i of [-2,-1,1,2]){
   post(i*8.766,-14.493,.638,floor,6.172,alum,cream)
   B(i*8.766,-14.493,floor,.882,.906,1.054,cement,12)
  }
  // Leave the central sliding entrance open between the window banks.
  function frontWindow(x,y,w,d,h,color,opacity){
   jwSheet(x,deep,y,w,d,h,color,opacity)
   barrier(x,deep,y,w,d,h,15)
  }
  for(let [l,r,n] of [[-12.044,-2.146,8],[2.146,15.374,12]]){
   let x=(l+r)/2,w=r-l
   frontWindow(x,floor+.48,w,.04,2.293,0x3c6376,.233)
   B(x,12.923,floor,w,.291,.479,sill,12)
   B(x,12.997,floor+.431,w,.262,.066,0xe4ddcb)
   for(let i=0;i<=n;i++)B(l+i*w/n,deep,floor+.487,.073,.151,2.271,dark)
   for(let y of [.516,.697,2.733])B(x,12.904,floor+y-.036,w,.163,.076,dark)
  }
  B(1.665,12.961,floor+2.775,27.496,.251,.618,0xd7ccbb,12)
  line(37,27.386,x=>B(x+1.665,13.095,floor+2.78,.012,.026,.548,0xb3a595))
  // The dark band of glazing above the bronze awning overlooks the same lobby.
  frontWindow(0,floor+H+.314,38.762,.044,3.572,0x1e3b54,.566)
  B(0,deep,floor+H,38.773,.214,.351,dark)
  for(let i=0;i<=28;i++)B((i-14)*1.384,deep,floor+H,.081,.147,3.973,dark)
  for(let y of [.671,2.919,3.84])B(0,deep,floor+H+y,38.767,.177,.092,dark)
  // Fluted stone returns step back at the two ends of the shopfront.
  for(let [x,w,n] of [[-17.04,9.974,13],[17.389,4.056,6]]){
   B(x,12.854,floor,w,.328,4.021,sill,12)
   B(x,13.09,floor,w,.384,.128,0x766c5c)
   line(n,w,(u,p,i)=>{
    let d=i%2?.352:.124
    B(x+u,13.021,floor+.13,p-.017,d,2.873,i%2?0xdacfbf:0xc8baa4,12)
    B(x+u,13.021,floor+3.003,p-.017,.476-d,1.146,i%2?0xc2b59f:0xe1d8c9,12)
   })
  }
  // Five dark posts, the fascia with a thin undercut, and paired downlights.
  for(let x of [-11.278,-5.257,5.326,11.815,18.443]){
   let h=x>18?6.139:3.796,w=x>18?.875:.811
   B(x,14.216,floor,w,.871,h,0x413b3e)
   B(x,14.216,floor,w+.044,.921,.181,0x6e6661)
   for(let j=1;j<h/1.134;j++)B(x,14.216,floor+j*1.134,w+.016,.889,.014,shadow)
  }
  B(3.201,13.889,floor+3.623,30.746,2.738,.562,brown)
  B(2.995,14.211,floor+3.325,30.485,2.066,.361,0x392e2f)
  B(2.843,15.294,floor+3.662,29.916,.137,.169,0x67554b)
  B(2.683,15.372,floor+3.628,29.61,.062,.026,0xc4b3a0)
  B(2.711,14.194,floor+3.295,29.393,2.171,.047,0xbaab92)
  for(let j=0;j<25;j++){
   let x=-11.425+j*1.171
   B(x,14.161,floor+3.278,.017,2.113,.023,0x66594e)
   if(j%2)for(let z of [13.64,14.672]){
    B(x+.248,z,floor+3.211,.175,.169,.087,brown)
    B(x+.248,z,floor+3.19,.136,.131,.028,0xfff2cf,4)
   }
  }
  // Clear sliding leaves use the shared entrance batch. Their moving frames
  // leave the serving-counter labels visible from the pavement.
  B(0,12.944,floor+2.586,4.432,.328,.193,dark)
  B(0,13.008,floor+2.764,4.317,.264,.527,0xd7ccbb,12)
  B(0,13.159,floor+2.565,.243,.124,.107,shadow)
  B(.013,13.226,floor+2.609,.017,.008,.019,0x8fdb9c,4)
  const [doorX,doorZ]=dot(0,13.11)
  const entrance={x:doorX,z:doorZ,dx:aa,dz:-bb,y:Y+floor,height:2.598,last:-1,leaves:[]}
  const entries=current.entries??=[],data=current.entryBlocks??=[]
  entries.push(entrance)
  for(let s of pair){
   B(2.142*s,12.852,floor,.148,.281,2.77,dark)
   const start=data.length/11,cut=boxes.length,x=s*1.043
   for(let k of pair){
    B(x+k*1.001,13.117,floor+.026,.078,.063,2.512,dark)
    B(x,13.11,floor+(k>0?2.491:.026),2.081,.084,.115,dark)
   }
   B(x,13.134,floor+1.147,1.996,.028,.067,0xe6decb)
   B(.178*s,13.2,floor+.996,.034,.045,.471,shadow)
   data.push(...boxes.splice(cut))
   entrance.leaves.push({start,end:data.length/11,sign:s,open:2.093})
  }
  sides(45.227,31.209,(l,i)=>{
   let n=i%2?21:30
   for(let y of [i===3?6.851:6.14,9.982]){
    B(0,-1.432,y+floor-.182,l,3.217,.215,ink,6)
    line(round(n*.441),l-1.71,(u)=>B(u,-1.7,y+floor-.276,.351,.44,.118,0xffe8ac,4))
   }
   line(n,l,(u,gap,j)=>{
    let terrace=(i===0&&u>6.112)||(i===3&&u<10.921)
    for(let k=0;k<2;k++){
     let low=floor+(k===0?(i===3?6.851:6.14):terrace?10.012:9.463),h=k===0?(terrace?1.206:1.982)-(i===3?.711:0):floor+13.374-low
     B(u,-.196,low,gap+.018,.168,h,iron,18)
     B(u,-.035,low,gap*.693,.233,h,j%3?0xf6f0df:0xe4e6d9,50)
     for(let t of pair)B(u+t*gap*.388,.013,low,gap*.25,.112,h,t>0?0xf9f2de:0xb8b0a0,50,0,t*43*D)
     B(u,.088,low-.021,gap,.226,.094,alum,6)
     B(u,.064,low+h-.086,gap,.239,.133,cream,6)
     if(terrace&&!k){
      B(u,-.158,low+h,gap-.065,.101,.814,sea,15,.415)
      B(u,-.148,low+h+.786,gap,.184,.099,alum,6)
     }
    }
   })
  })
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)if(i<2||i===4||j===2)
   B(-16.3+i*8.125,-9.42+j*9.35,13.149,7.713,8.864,.176,(i+j)%2?0x8aaa59:0xa3b75d,10)
  for(let i=0;i<2;i++)condenser(8.053,-9.16+i*4.475,13.263,i?4:6)
  cover(0,0,45.307,31.338)
 })
 // 二叉南侧木平台。两辆餐车的柜台和便利店均朝向原路口。
 // Allow less space for i and l on the bilingual bands and the umbrella hems.
 function familyLetters(x,z,y,w,h,colour){
  let cursor=x-w/2
  for(const [index,char] of Array.from('FamilyMart').entries()){
   const width=w*[11,10,16,5,5,10,17,10,8,8][index]*.01
   lettering(cursor+width/2,z,y+(index===0||index===6||char==='l'?.061:char==='y'?-.092:0)*h,char,width,h,colour)
   cursor+=width
  }
 }
 function familyParasol(){
  const green=0x25463b,edge=0x243733
  prism(.284,.104,.194,0x51514c,8)
  B(0,0,.237,.063,.063,2.373,0x747872)
  // Each tier is a decagon. The short return canopy stays clear of the wall.
  for(let j=0;j<5;j++)prism(1.214-.217*j,.088,2.175+j*.087,tint(green,1.011+j*.037),10)
  prism(.491,.087,2.543,0x355546,10)
  prism(.186,.086,2.628,0x315144,10)
  B(0,0,2.714,.098,.099,.102,0x192822)
  for(let j=0;j<10;j++)at(0,0,j*Math.PI/5,()=>{
   overheadBar(0,0,2.578,.393,1.208,2.183,.032,edge)
   overheadBar(0,0,2.032,.254,.779,2.316,.018,0x848781)
   B(0,1.214,2.102,.793,.047,.112,green)
   B(0,1.217,2.093,.798,.052,.019,edge)
   if(j%3===0)familyLetters(0,1.268,2.156,.491,.087,cream)
  })
  prism(.447,.075,.867,0x575b56,10)
  for(let j=0;j<3;j++)frame(0,0,j*120,()=>{
   B(.751,0,.193,.334,.338,.059,0x29312f)
   B(.751,0,.249,.071,.073,.33,0x777677)
   B(.751,0,.573,.366,.358,.068,0x484f4e,6)
  })
 }
 // 两辆餐车共用的压边、灯箱和轮毂，沿门面排布。高度从木地板面起算。
 function cart(tea){
  const L=tea?7.501:5.448,green=tea?0x255e50:0x367849,bright=tea?0x32745e:0x419655
  const black=0x22272d,red=0xbe2630,wine=0x841b26,rim=0x969992,tin=0x626464,light=0xfff5d7,food=0xe4953e
  function pixelDisc(x,z,y,r,d,c,k=0,n=7){
   for(let i=0;i<n;i++){
    let t=(2*i+1)/n-1
    B(x,z,y+r*(t-1/n),2*r*sqrt(1-t*t),d,2*r/n,c,k)
   }
  }
  function wheel(x,z,r){
   let s=z< -1?-1:1
   pixelDisc(x,z,r,r,.237,0x202024)
   pixelDisc(x,z+.127*s,r,r*.676,.036,rim,0,5)
   pixelDisc(x,z+.148*s,r,r*.489,.026,0x3c4142,0,5)
   B(x,z+.173*s,r*.77,r*.461,.036,r*.46,0xbcb8a9)
   for(let j=0;j<6;j++){
    let a=j*Math.PI/3
    B(x+.488*r*cos(a),z+.168*s,r*(.93+.488*sin(a)),r*.134,.018,r*.14,0x252a2e)
   }
  }
  function mudguard(x,w){
   B(x,-.122,.059,w*.876,.267,.691,black)
   B(x,.086,.589,w-.471,.35,.165,0xe4ded3)
   B(x,.037,.75,w-.467,.188,.048,0xa4a19a)
   for(let t of pair){
    B(x+t*(w*.5-.124),.086,.141,.165,.35,.617,0xe4ded3,-1,t*.451)
    B(x+t*(w*.5+.011),.086,.113,.197,.377,.054,tin)
   }
   for(let i=-3;i<=3;i++)B(x+i*(w-.633)/6,.268,.644,.042,.021,.043,tin)
   wheel(x,.067,.297)
  }
  function drinks(x,z,y,c){
   B(x,z,y,.148,.149,.213,0xf2e5c6)
   B(x,z,y+.055,.153,.154,.095,c,6)
   B(x,z,y+.212,.175,.176,.026,cream,6)
   overheadBar(x,z,y+.22,x+.023,z,y+.336,.013,red)
  }
  function register(x){
   B(x,.16,1.114,.32,.179,.038,0xd9cfb6)
   B(x,.132,1.138,.051,.036,.157,tin)
   B(x,.151,1.247,.342,.062,.254,black)
   B(x,.188,1.27,.303,.024,.209,0xc4b0be,71)
   for(let i=0;i<3;i++)B(x-.054,.208,1.309+i*.052,.142,.018,.024,i===2?0xe1933d:0x8e668d)
   B(x+.082,.209,1.331,.086,.019,.099,0x655071)
   B(x+.339,.131,1.115,.198,.143,.134,cream)
   B(x+.339,.13,1.242,.131,.037,.094,0xece6cb)
  }
  // Hard-edged product illustrations repeat on the illuminated menu strips.
  function picture(x,z,y,size,flavour,skewer=false){
   const c=[0xc1543b,0xf9bb48,0x9bad64,0xe88579,0xb48468,0xcb574a][flavour%6]
   if(skewer){
    for(let t of pair){
     let u=x+t*size*.136,slant=t*.113
     B(u,z,y-.452*size,.034*size,.017,.908*size,0xb38346,-1,-slant)
     for(let j=0;j<3;j++){
      const v=(j*.218-.176)*size,q=u+v*slant
      B(q,z+.01,y+v,.195*size,.022,.166*size,j===1?0xdb7031:t>0?c:0xab4c23,71)
      if(size>.4)B(q-.035*size,z+.029,y+v+.081*size,.088*size,.014,.041*size,0xffb158,71)
     }
     if(size>.4)B(u,z+.023,y+.009*size,.211*size,.019,.042*size,0x849238,71)
    }
   }else{
    B(x,z,y-size*.383,size*.46,.025,size*.671,c,71)
    B(x,z+.009,y-size*.026,size*.519,.029,size*.363,light,71)
    B(x,z+.023,y+size*.286,size*.626,.037,size*.097,c,71)
    B(x+size*.101,z+.014,y+size*.372,size*.045,.019,size*.156,red)
    B(x,z+.018,y-.214*size,size*.242,.021,size*.162,cream,71)
    if(size>.39){
     B(x,z+.032,y+.263*size,.598*size,.015,.046*size,cream,71)
     B(x-.116*size,z+.029,y-.019*size,.069*size,.017,.224*size,0xfffaf0,71)
     for(let i=-1;i<=1;i++)B(x+i*size*.138,z+.032,y-size*(.317-.044*(i===0)),size*.077,.013,size*.077,flavour%2?0x70382b:0xf8a935,71)
    }
   }
  }
  function menu(x,z,y,w,h,n,skewers=false){
   B(x,z,y,w,.067,h,0xf8e9c8,71)
   B(x,z+.039,y+h*.852,w-.036,.023,h*.116,skewers?food:red,71)
   line(n,h*.792,(v,p,j)=>{
    let row=y+h*.43+v
    picture(x-w*.269,z+.052,row,min(w*.476,p*.736),j,skewers)
    B(x+w*.073,z+.05,row+.115*p,w*.316,.028,p*.139,j%2?0x774839:0x5b4541)
    B(x+w*.034,z+.05,row-.113*p,w*.243,.028,p*.11,0xaf9c85)
    B(x+w*.366,z+.05,row-.038*p,w*.104,.029,p*.182,red,71)
   })
  }
  // Slender braces stand above the two signs. The yellow box sits over the
  // right-hand part of its service window, close to the driver's cab.
  function fascia(){
   let x=tea?.077:1.545,z=tea?.017:.048,u=tea?.002:.048
   let w=tea?4.073:2.543,h=tea?.631:.652,r=tea?3.51:2.331,top=tea?3.823:3.762
   B(u,z-.263,top,2*r+.145,.072,.055,black)
   for(let s of pair){
    let p=u+s*r
    B(p,z-.266,2.457,.047,.062,top-2.422,black)
    overheadBar(p,z-.271,top-.258,p,z-1.189,2.568,.041,black)
    B(p,z-.742,2.557,.089,1.069,.056,tin)
    B(x+s*w*.418,z-.151,2.541,.047,.056,.308,black)
    overheadBar(x+s*w*.414,z-1.024,2.597,x+s*w*.414,z-.22,3.111,.035,black)
   }
   B(x,z-.104,2.721,w+.099,.207,h+.063,black)
   B(x,z-.019,2.752,w,.079,h,tea?0xe91337:0xffe541,71)
   const mark=x-(tea?1.007:.923),b=2.752+h/2
   if(tea){
    // A white soft-serve swirl, stepped cone and narrow stripe read at street scale.
    for(let i=0;i<4;i++)B(mark,z+.065,b-.259+i*.053,.066+i*.053,.033,.055,0xffb040,71)
    for(let [i,w] of [.331,.404,.312,.216,.119,.047].entries())
     B(mark+.031*sin(1.29*i),z+.075,b-.049+i*.053,w,.042,.055,0xfffbef,71)
    B(mark,z+.075,b-.104,.276,.047,.051,cream,71)
   }else{
    pixelDisc(mark,z+.046,b,.244,.038,red,71)
    sign(mark,z+.086,b,'夸',.362,.361,cream,true)
   }
   sign(x+(tea?.214:.249),z+.051,b,tea?'蜜雪冰城':'夸父炸串',tea?1.941:1.759,tea?.529:.472,tea?0xfff5eb:0x352e28,tea)
  }
  function awning(){
   let x=tea?.015:-.669,w=tea?7.649:4.249,d=tea?.829:1.493,y=tea?2.326:2.147
   const pitch=Math.atan((2.446-y)/d),bottom=tea?2.029:1.981,cloth=tea?wine:0xe8a55a
   // Tilt about the local X axis, with the canvas held just above the braces.
   frame(x,d/2,-90,()=>{
    B(0,0,(2.446+y)/2-.031,hypot(d,2.446-y),w,.072,tea?0xc12a37:0xe89337,-1,pitch)
   })
   B(x,d,bottom,w,.053,y-bottom,cloth,71)
   B(x,d,y-.017,w+.093,.091,.052,tea?red:tin)
   line(tea?36:24,w,(v,p,j)=>B(x+v,d,bottom-.039,p-.009,.067,j%2?.052:.068,tea?0x8e2330:0xe08e42))
   for(let t of pair){
    let u=x+t*w*.491
    B(u,.018,1.832,.041,.069,.612,tin)
    B(u,.049,1.828,.067,.066,.065,rim)
    overheadBar(u,.029,1.852,u,d,y,.035,rim)
    overheadBar(u,.008,2.454,u,d,y,.035,rim)
   }
   for(let i=-3;i<=3;i++)overheadBar(x+w*i/6,0,2.412,x+w*i/6,d,y-.034,.019,tin)
   if(tea){
    for(let [u,title,w] of [[-2.608,'蜜雪冰城',1.37],[-.931,'你爱我',.905],[.266,'我爱你',.905],[2.144,'蜜雪冰城甜蜜蜜',2.244]])
     sign(x+u,d+.054,2.173,title,w,.224,0xffe9cb,true)
    for(let i=0;i<3;i++)B(x-.332,d+.05,2.083+i*.046,.056+.056*i,.023,.047,0xffd8ac,71)
    for(let s of pair)B(x-.332+s*.055,d+.05,2.218,.063,.023,.041,0xffd8ac,71)
   }else for(let i=-2;i<=2;i++){
    let u=x+i*.826
    B(u-.352,d+.035,2.019,.081,.024,.086,red)
    sign(u+.03,d+.056,2.06,i%2?'夸父炸串':'现 炸',.622,.15,0x713c32)
   }
  }
  B(tea?0:.911,-1.154,.268,tea?L:L+1.816,2.072,.215,black)
  B(0,-1.138,.437,L,2.247,.634,green)
  B(0,-2.271,.363,L,.139,2.094,green)
  B(0,-1.133,2.285,L+.091,2.509,.214,green)
  B(0,-1.135,2.494,L+.166,2.585,.078,tin,5)
  B(0,-1.106,.957,L-.05,2.117,.119,0xcabda9)
  B(0,.029,.969,L-.077,.339,.119,black)
  B(0,.037,1.085,L-.041,.378,.033,rim)
  B(0,-2.181,1.078,L-.172,.107,1.173,0xe4ca9e,71)
  B(0,-.186,2.218,L-.28,.146,.055,light,4)
  for(let s of pair){
   B(s*(L*.5-.055),-1.136,.439,.139,2.342,2.029,green)
   B(s*(L*.5-.037),.041,.435,.067,.088,2.049,black)
   B(s*(L*.5+.021),-1.294,1.094,.069,1.093,1.007,0x394546,18)
   B(s*(L*.5+.058),-.411,.649,.045,.547,.273,tea?red:bright)
   B(s*(L*.5-.052),-2.374,.542,.112,.073,.314,red,71)
  }
  line(tea?45:22,L,(u)=>B(u,-2.354,.396,.032,.033,1.912,bright))
  for(let y of [.477,1.081,2.286])B(0,-2.367,y,L,.045,.046,black)
  if(tea){
   for(let x of [-3.18,-2.526]){
    wheel(x,-.006,.237)
    wheel(x,-2.231,.237)
   }
   for(let z of [-2.078,-.214]){
    B(3.446,z,.031,.079,.088,.327,tin)
    B(3.446,z,.002,.162,.148,.039,black)
   }
   B(.833,-.021,.241,5.885,.106,.754,0xb7323c,71)
   B(.836,.015,.211,5.902,.132,.061,rim)
   B(-2.918,.023,.766,1.239,.079,.163,cream)
   sign(-2.918,.092,.846,'食品安全公示',1.074,.135,ink)
   sign(-.32,.076,.824,'全 场',.621,.206,cream,true)
   sign(-.32,.076,.503,'清凉一夏',.834,.166,0xf8ddad,true)
   for(let i=0;i<4;i++){
    let u=[-1.716,-1.053,.643,1.412][i]
    pixelDisc(u,.047,.597,.297,.035,i%2?0xed7b5c:0xe36550,71,5)
    picture(u,.081,.579,.543,i+1)
   }
   B(2.863,.024,.282,1.759,.067,.692,green)
   for(let s of pair)sign(2.863,.085,.622+.115*s,s>0?'茶饮':'蜜雪冰城',1.123,.177,cream)
   // Back shelves, taps and the little pyramids of paper cups.
   for(let row=0;row<2;row++){
    let y=1.622+row*.333
    B(-1.036,-1.924,y,5.082,.364,.047,0xa8825d)
    B(-1.036,-1.756,y-.017,5.046,.04,.029,light,4)
    line(19,4.833,(u,p,i)=>{
     if((i+3*row)%7===0)return
     let x=u-1.041,h=.167+.041*cos(i*1.92)
     B(x,-1.929,y+.047,.167,.152,h,[0xb3563d,0xc49246,0x87964e,0xf2de9d][(i+row)%4],71)
     B(x,-1.929,y+h+.039,.102,.111,.056,cream)
    })
   }
   for(let x of [-2.882,-1.01,.762]){
    B(x,-1.098,1.049,.647,.534,.651,0xccc4ab)
    B(x,-.812,1.148,.557,.057,.389,0x674c42)
    B(x,-.776,1.554,.494,.057,.131,x< -2?wine:food)
    B(x,-.738,1.119,.601,.188,.066,rim)
    for(let i=-1;i<=1;i++)B(x+.174*i,-.745,1.411,.046,.133,.102,black)
    B(x,-1.093,1.692,.416,.417,.247,0xab9981)
    B(x,-1.092,1.936,.446,.441,.034,0x644c40)
   }
   for(let i=0;i<3;i++){
    let x=-2.351+i*.206
    B(x,-.284,1.076,.166,.177,.337+.041*i,0xe5dbcb,18)
    drinks(-1.071+i*.185,.079,1.118,i?red:food)
   }
   register(-.231)
   for(let x of [-3.717,-2.608,-1.231,.302,1.083,2.344,3.662])B(x,.028,1.104,.048,.084,1.091,black)
   B(-1.198,.016,2.097,5.063,.085,.054,black)
   for(let [x,w,n] of [[-3.18,.686,2],[-1.767,.739,3],[.686,.677,4]])menu(x,.087,1.131,w,n===4?.974:.767,n)
   B(2.372,.06,1.114,2.557,.116,.972,0xffdfb4,71)
   for(let i=0;i<6;i++){
    let x=1.374+.398*i
    B(x,.128,1.457,.368,.027,.533,i%2?0xf7bb76:0xf5ce9d,71)
    picture(x,.165,1.726,.427,i)
    B(x,.15,1.288,.243,.029,.069,i%2?red:0x9a4230,71)
   }
   for(let h of [1.12,1.402,2.028])B(2.37,.171,h,2.583,.044,.04,black)
   for(let x of [1.101,2.344,3.681])B(x,.181,1.081,.033,.043,.982,black)
   menu(2.472,.437,.184,.638,.766,4)
   for(let s of pair)for(let z of [.185,.566])overheadBar(2.472+s*.331,z,.022,2.472+s*.331,.416,.934,.039,black)
   B(3.45,.461,.038,1.023,.721,.557,0xdfd5a4)
   B(3.45,.461,.596,1.07,.747,.071,cream)
   B(3.366,.829,.533,.197,.059,.065,black)
   sign(3.381,.854,.329,'蜜雪冰城',.726,.164,red)
  }else{
   mudguard(-1.884,1.776)
   mudguard(1.38,1.606)
   for(let x of [-1.872,.991])wheel(x,-2.139,.31)
   for(let t of pair){
    let x=t<0?-1.909:-.467
    B(x,-1.153,1.041,1.366,.896,.377,rim)
    B(x,-1.115,1.416,1.308,.787,.069,black)
    B(x,-.747,1.951,1.338,.246,.06,rim)
    B(x,-.728,1.922,1.289,.159,.036,light,4)
    for(let s of pair)B(x+.644*s,-.708,1.493,.043,.051,.467,tin)
    for(let i=0;i<8;i++){
     let u=x+(i-3.5)*.139
     overheadBar(u,-1.043,1.462,u+.048,-1.373,1.858,.022,0xffdf9e)
     for(let j=0;j<3;j++)B(u+j*.014,-1.072-j*.082,1.491+j*.081,.103,.13,.107,[0xc66229,food,0x9d512a,0xe8b065][(i+j)%4])
    }
   }
   B(1.592,-1.613,1.133,1.778,.096,1.037,0x734531)
   B(1.592,-1.551,1.164,1.711,.041,.961,0xffecc4,71)
   B(1.592,-1.519,1.963,1.68,.033,.147,0xcb642a,71)
   line(4,1.658,(u,w,i)=>{
    const x=1.592+u
    B(x,-1.517,1.271,.362,.034,.617,i%2?0xffdc9b:0xfff1cb,71)
    picture(x,-1.481,1.657,.377,i,true)
    B(x,-1.477,1.336,.234,.029,.047,wine)
   })
   for(let i=0;i<7;i++){
    let x=.742+i*.171,h=.303+.061*sin(i)
    B(x,-1.191,1.078,.117,.121,h,[red,food,0x884932,cream][i%4])
    B(x,-1.191,1.072+h,.083,.091,.072,cream)
   }
   for(let x of [-2.566,-1.256,-.888,.473,1.05,2.38])B(x,-.02,1.108,.036,.051,1.156,rim)
   B(-1.979,.043,1.129,1.186,.082,.588,0xe7b76d,71)
   sign(-1.976,.097,1.512,'夸父炸串',1.058,.224,0x60402d)
   sign(-1.976,.097,1.273,'中华小吃炸串',.969,.113,0x75401b)
   B(-1.135,.04,1.103,.363,.078,1.024,0x983728,71)
   lettering(-1.135,.109,1.621,'炸串',.564,.196,cream,true,true)
   B(-.245,.051,1.114,1.306,.086,.638,0xffdaa1,71)
   sign(-.245,.122,1.531,'现点现炸',1.133,.219,red)
   sign(-.245,.122,1.304,'炸串',.668,.157,0x7e5432)
   B(-.232,.154,.358,1.358,.131,.627,0xf4e9d5,71)
   for(let i=0;i<4;i++)picture(-.698+i*.316,.231,.66,.514,i,true)
   menu(.732,.17,1.125,.418,.958,4,true)
   menu(2.497,.16,1.106,.406,1.111,5,true)
   register(1.312)
   B(1.71,.056,.869,.613,.035,.139,cream)
   sign(1.71,.097,.938,'食品经营许可',.561,.093,ink)
   B(1.622,-.616,2.554,2.146,.881,.535,0x6c4533)
   B(1.622,-.613,3.089,2.181,.924,.056,0x524734,6)
   cab()
  }
  fascia()
  awning()
  cover(0,-1.167,L,2.349)
  function cab(){
   const paint=0x397d51,tyre=0x23282b
   B(3.748,-1.142,.394,1.93,2.201,1.061,paint)
   B(3.749,-1.138,1.21,1.949,2.227,.246,bright)
   B(3.612,-1.137,2.239,1.597,2.237,.151,paint,5)
   B(3.021,-1.138,1.429,.494,2.143,.843,paint)
   B(3.74,-1.143,1.468,1.283,1.195,.752,0x5c7278,3)
   B(4.517,-1.138,1.439,.074,2.107,.873,0x85a5aa,-1,.39)
   B(4.523,-1.138,1.444,.084,.073,.87,tyre,-1,.39)
   B(4.781,-1.138,1.403,.225,2.177,.157,paint,6)
   B(4.871,-1.137,.935,.097,1.608,.522,black)
   for(let i=-3;i<=3;i++)B(4.939,-1.137,1.213+i*.066,.039,1.459,.027,0x515b58)
   B(4.861,-1.138,.546,.255,2.284,.29,0x334138)
   B(4.987,-1.132,.642,.049,.549,.169,0x296481)
   for(let s of pair){
    let z=-1.138+s*1.082
    B(3.688,z-.245*s,1.415,.39,.337,.509,0x4a4943)
    B(3.646,z-.245*s,1.921,.239,.306,.185,0x393831)
    jwSheet(3.817,z,1.528,1.077,.02,.682,0x92c6d1,.33)
    B(3.846,z,1.439,1.645,.114,.076,black)
    B(3.214,z,1.411,.127,.114,.88,paint)
    B(4.483,z,1.421,.115,.102,.947,paint,-1,.381)
    B(4.06,z,1.491,.062,.081,.791,black,-1,.114)
    B(3.202,z+s*.045,1.009,.161,.068,.059,rim)
    B(3.477,z+s*.069,.333,.993,.234,.096,rim)
    B(3.399,z+s*.057,.529,.683,.073,.117,steel)
    overheadBar(4.331,z,1.642,4.018,z+.349*s,1.642,.041,tyre)
    B(4.001,z+.371*s,1.611,.044,.038,.331,tyre)
    B(3.998,z+.383*s,1.744,.201,.117,.399,tyre)
    B(3.998,z+.449*s,1.772,.149,.025,.346,0x536166)
    B(4.871,-1.14+s*.934,1.114,.145,.257,.218,cream,71)
    B(4.871,-1.14+s*.934,.965,.129,.257,.122,0xe09135,71)
    wheel(4.172,z+s*.036,.354)
    for(let j=0;j<11;j++){
     let t=(j+.5)*Math.PI/11
     B(4.172+.432*cos(t),z+.114*s,.313+.432*sin(t),.15,.281,.087,bright,-1,t-Math.PI/2)
    }
   }
  }
 }
 function serviceHut(){
  const eave=0x565c5d,clad=0xe2dfd0
  B(0,0,0,4.562,3.039,2.38,clad)
  B(0,0,.014,4.656,3.132,.146,eave)
  for(let s of pair){
   B(s*1.154,0,2.569,2.631,3.424,.114,eave,-1,-.194*s)
   for(let i=0;i<12;i++)B(s*1.154,(i-5.5)*.289,2.679,2.631,.047,.039,0x898a80,-1,-.194*s)
   for(let j=0;j<8;j++)B(s*(j+.5)*.281,0,2.374,.286,3.017,.448-j*.056,clad)
   for(let j of pair)B(s*2.281,j*1.519,.031,.082,.087,2.336,eave)
  }
  for(let j=-6;j<=6;j++)B(j*.326,1.523,.147,.012,.008,2.207,0xc2c0b7)
  B(-.87,1.541,.021,.987,.069,2.132,0x929382)
  B(-.87,1.578,.039,.917,.046,2.064,0xebe7d8)
  B(-.504,1.644,.994,.054,.062,.221,eave)
  B(-.567,1.683,1.147,.173,.048,.031,0x2d3234)
  for(let y of [.306,1.672])B(-1.317,1.611,y,.056,.075,.14,eave)
  B(1.411,1.552,1.451,.902,.067,.506,0xb6b1a2)
  for(let i=0;i<9;i++)B(1.411,1.593,1.485+i*.052,.778,.039,.024,tint(eave,1.18))
 }
 const patio=[1193.728,451.954,-.81]
 place('shops',...patio,[...worldPoint(patio,4.116,11.413),1189.776,455.352],()=>{
  const rimRail=0x71726e,blackRail=0x292c2d
  B(0,3.225,.009,20.943,13.144,.139,0x483732,6)
  // Planks run from street to lawn. Stagger the butt joints between rows.
  line(133,20.873,(x,p,i)=>{
   B(x,3.225,.146,p-.006,13.107,.025,tint(0x6b4c3d,.907+.183*noise(x,1,i)),6)
   for(let j=0;j<2;j++)B(x,-2.838+((i*17+j*41)%79)*.157,.17,p-.004,.012,.004,0x503d33)
  })
  for(let z of [-3.33,9.78])B(0,z,.066,20.929,.074,.106,0x594037)
  frame(-7.592,5.46,-90.292,()=>cart(true),.171)
  frame(-3.726,.247,-4.831,()=>cart(false),.171)
  frame(4.711,-1.241,0,serviceHut,.171)
  // The front fence with notices is built in jwWaymarks. Leave the opening
  // from 2.011 to 6.821 completely free for the street approach.
  for(let [x,z,w,a] of [[0,-3.213,20.703,0],[-10.352,3.218,12.864,90],[10.345,3.218,12.864,90]])frame(x,z,a,()=>{
   for(let h of [.21,.676,1.007])B(0,0,h-.023,w+.028,.047,.046,blackRail)
   let n=Math.ceil(w/1.956)
   for(let j=0;j<=n;j++){
    let u=w*(j/n-.5)
    B(u,0,.166,.14,.133,.056,rimRail)
    B(u,0,.217,.054,.052,.831,blackRail)
    B(u,0,1.047,.071,.068,.036,rimRail)
   }
  })
  B(-3.181,9.529,.179,.085,.104,2.641,0x414649)
  B(-3.181,9.537,1.328,.254,.121,1.722,0x383f40)
  for(let s of pair)B(-3.181+.075*s,9.607,1.376,.047,.028,1.621,0xffefd9,71)
  for(let i=0;i<2;i++){
   let z=8.157-i*.714
   for(let s of pair)B(9.803,z+s*.243,.166,.149,.068,.141,0x252828)
   B(9.817,z,.244,.534,.58,.795,i?0x40635b:0x324e6c)
   B(9.817,z,1.037,.617,.66,.055,0x262a2c)
   B(9.817,z+.293,.841,.429,.033,.089,0x212224)
  }
  for(let x of [-6.813,-6.281])for(let z of [2.734,2.995]){
   B(x,z,.165,.083,.063,.106,0x242931)
   B(x,z,.246,.032,.034,.746,steel)
  }
  for(let y of [.333,.883,.971])B(-6.546,2.864,y,.629,.392,.034,0x828981)
  B(-6.614,2.864,1.003,.367,.267,.084,0x5f594e)
  cover(0,3.225,20.943,13.174,0,.35)
 })
 place('family',1227.489,487.176,90,[1216.774,477.936,1226.299,486.176],()=>{
  const w=11.34,d=6.056,blue=0x1466ad,jade=0x169857,floor=.217,black=0x333a40
  B(0,.577,.018,16.658,8.883,.131,0x655d50,6)
  line(59,16.589,(x,g,k)=>B(x,.567,.136,g-.005,8.888,.058,k%5?0x877e70:0x726b61,6))
  B(0,0,.151,w,d,.066,0xebe2ce,12,-1.569)
  B(0,0,2.978,w+.66,d+.434,.161,iron,6)
  B(0,0,3.114,w+.46,d+.274,.841,iron,12)
  B(0,0,3.945,w+.61,d+.593,.143,0x686d68,49)
  line(31,11.433,x=>B(x,0,4.086,.029,6.211,.055,iron,6))
  sides(w,d,(l,i)=>{
   // The green and blue bands run behind the lettering all the way around the corner.
   let span=l+.624,x=i%2?.079:-4.179
   B(0,.217,3.113,span,.181,.864,0xf4fcf6,71,0)
   B(0,.309,3.738,span+.016,.046,.182,0x31b751,71,0)
   B(0,.309,3.178,span+.016,.046,.056,0x2369b4,71,0)
   for(let y of [3.101,3.981])B(0,.224,y,span+.027,.24,.032,steel,6)
   for(let s of pair)B(s*span*.5,.244,3.108,.039,.213,.908,steel)
   for(let t=span/2-1.704;t>-span/2;t-=1.704)B(t,.341,3.123,.012,.026,.844,0x9aa5ab)
   B(0,.184,2.991,span,.324,.109,ink)
   lettering(x-1.053,.383,3.491,'全家',.849,.402,0x074991)
   familyLetters(x+.427,.383,3.461,2.041,.341,0x11599c)
   B(0,.14,4.051,l+.371,.082,.157,iron)
  })
  for(let [x,z,l,a] of [[0,-2.977,11.323,180],[5.613,0,5.995,-90],[-5.603,-1.533,2.929,90],[-5.603,2.766,.491,90],[-4.168,2.972,2.908,0],[-1.942,2.972,1.588,0],[4.473,2.972,2.328,0]])frame(x,z,a,()=>{
   B(0,0,.207,l,.175,2.821,0x282c30)
   for(let y of [.273,2.881])B(0,.092,y,l,.081,.072,iron,6)
   line(max(1,round(l/.173)),l,(u,g,k)=>{
    B(u,.089,.262,.062,.073,2.669,k%3?0x464b4e:0x575756)
    B(u+.031,.113,.263,.013,.042,2.656,0x71706d)
   })
  })
  for(let [x,z,a,r] of [[-2.363,3.154,0,.212],[-5.76,-.404,90,.194]])frame(x,z,a,()=>{
   for(let j=-3;j<=3;j++){
    let W=r*sqrt(1-(j/3.558)**2)*2
    B(0,.008,2.596+r*(j-.5)/3.5,W+.045,.121,r/3.5+.009,black)
    B(0,.063,2.596+r*(j-.5)/3.5,W,.034,r/3.5+.003,0xfbf3dc,71,0)
    if(!a)B(0,.031,2.031+r*(j-.5)/3.5,W+.025,.117,r/3.5+.005,0x73594c)
   }
   B(0,.092,2.649,.302,.018,.046,jade,71,0)
   B(0,.092,2.489,.302,.018,.033,blue,71,0)
   sign(0,.113,2.582,'全家',.269,.116,blue)
   if(!a)sign(0,.118,2.031,'咖啡',.298,.129,cream)
  })
  for(let [x,z,w,a] of [[-5.62,1.249,2.529,90],[-.601,2.938,1.078,0],[2.594,2.938,1.342,0]]){
   frame(x,z,a,()=>{
    for(let y of [.27,2.861])B(0,0,y,w,.149,.091,steel,6)
    for(let s of pair)B(w*s/2,0,.221,.061,.131,2.654,steel)
     // The fixed panes stay clear to the sill. The coloured stripes span the
     // whole opening, giving the walk mesh a stop at each stationary window.
     jwSheet(0,0,.295,w,.037,2.569,0x99bbc0,.198)
     B(0,.008,.243,w,.124,.134,black)
     B(0,.048,1.124,w,.047,.071,jade,71)
     B(0,.052,1.033,w,.046,.043,blue,71)
    if(a){
      B(0,-.111,2.127,2.383,.117,.695,0xffe9c9,71)
      B(0,-.056,2.591,2.367,.04,.219,0x6b4e3b,71)
      sign(0,-.019,2.698,'现磨咖啡 · 鲜食',1.651,.161,cream,true)
      line(6,2.317,(x,p,i)=>{
       B(x,-.044,2.151,p-.034,.032,.416,i%2?0xf8e0ae:0xffefde,71)
       if(i<3){
        B(x,-.023,2.301,.142,.024,.163,[0x835534,0xb17749,0x8c4e36][i],71)
        B(x,-.013,2.46,.177,.029,.033,cream,71)
        B(x,-.006,2.368,.147,.025,.044,i%2?cream:jade,71)
       }else{
        for(let j=0;j<3;j++)B(x,-.021,2.31+j*.067,.237-j*.059,.023,.065,0xfffdf2,71)
        B(x,-.006,2.304,.087,.021,.124,0x294a39)
       }
       B(x,-.02,2.226,.158,.026,.026,0x784938)
       B(x+.134,-.019,2.201,.046,.024,.064,0xbe4e29,71)
     })
      line(5,w-.07,(u)=>B(u,-.082,2.084,.217,.072,.053,glow,4))
    }
   })
  }
  B(.882,2.991,2.573,4.231,.219,.414,black,6)
  B(.879,3.109,2.678,.551,.098,.092,iron,6)
  B(.881,3.173,2.687,.062,.038,.054,0x94eec5,4)
  B(.941,2.953,.216,2.141,.298,.032,steel,6)
  B(.941,3.675,.192,2.547,1.148,.031,0x41494b)
  line(21,2.486,x=>B(.941+x,3.664,.221,.022,1.078,.013,0x323b3f))
  for(let [x,z,w,a] of [[-4.141,3.074,2.308,0],[.821,3.081,3.791,0],[-5.69,1.209,2.416,90]])frame(x,z,a,()=>B(0,0,2.954,w,.057,.041,glow,4))
  // Door leaves are independent batches. The doorway's collision volume remains
  // clear while the sensor translates them apart in either direction of approach.
  const [doorX,doorZ]=dot(.929,3.109)
  const sliding=current.shopDoor={x:doorX,z:doorZ,u:aa,v:-bb,leaves:[]}
  const doorPane=new T.BoxGeometry(.949,2.242,.026)
  const doorGlass=new T.MeshBasicMaterial({color:0xb4d0d5,transparent:true,opacity:.18,depthWrite:false})
  for(let s of pair){
   let base=boxes.length,x=.929+s*.493
   for(let t of pair){
    B(x+.473*t,3.109,.223,.042,.072,2.331,steel,6)
    B(x,3.109,1.356+1.135*t,.992,.071,.091,steel,6)
   }
   B(x,3.11,1.262,.957,.042,.072,jade,71)
   B(x,3.11,1.196,.957,.042,.029,blue,71)
   B(x,3.153,1.597,.306,.029,.221,cream,6)
   B(x,3.176,1.753,.306,.024,.052,jade)
   sign(x,3.195,1.679,'自动门',.259,.084,blue)
   B(x-s*.289,3.159,2.191,.073,.048,.211,steel)
   let leaf=blocksMesh(boxes.splice(base))
   const glass=new T.Mesh(doorPane,doorGlass),[gx,gz]=dot(x,3.109)
   glass.position.set(gx,Y+1.412,gz)
   glass.rotation.y=A
   glass.layers.set(1)
   leaf.add(glass)
   leaf.layers.set(1)
   leaf.frustumCulled=true
   leaf.computeBoundingSphere()
   world.add(leaf)
   sliding.leaves.push([s,leaf])
  }
  B(.012,0,2.909,11.147,5.873,.063,0xdccab1,6)
  for(let i=0;i<4;i++){
   let z=-2.159+i*1.466
   B(.011,z,2.862,10.98,.171,.044,steel)
   B(.011,z,2.841,10.926,.138,.034,0xfff4d1,4)
   for(let j=-3;j<=3;j++)B(1.609*j,z,2.819,.033,.158,.034,iron)
  }
  for(let x of [-3.19,3.14])line(9,.444,z=>B(x,z-.163,2.879,1.332,.021,.039,bronze))
  const packages=[0x4685ae,0xdd703f,0x77a453,0xeedd85,0xfff1c6,0xbb5045,0x409f89,0x8d6792]
  function food(x,z,y,w,h,c,s=1,bottle=false){
   B(x,z,y,w,.154,h,c,6)
   B(x,z+s*.079,y+h*.412,w*.736,.022,h*.243,cream,6)
   if(bottle){
    B(x,z,y+h,w*.637,.128,.037,tint(c,1.153),6)
    B(x,z,y+h+.034,w*.543,.093,.034,cream,6)
   }else B(x,z+s*.079,y+h*.748,w*.441,.026,.019,tint(c,.672))
  }
  // Six independently labelled cold cases, paired wire handles, four product levels.
  const chill=['冷藏鲜食','手作饭团','乳品','饮料','茶饮','冷藏甜点']
  for(let i=0;i<6;i++){
   const x=-4.264+1.712*i
   B(x,-2.535,.221,1.704,.622,2.317,0x3b484d,6)
   B(x,-2.213,.395,1.674,.041,1.808,0x779999,6)
   B(x,-2.123,.268,1.698,.119,.126,black,18)
   for(let [k,h] of [.394,.776,1.218,1.674,2.134].entries()){
    B(x,-2.122,h,1.682,.256,.033,0xdce1d9,6)
    if(k===4)continue
    for(let j=0;j<8;j++){
     let u=x+(j-3.5)*.199
     if((i*16+j+k*5)%29===0)continue
     let c=packages[(i+Math.floor(j*.56)+k)%8]
     if(i===1){
      for(let t=0;t<4;t++)B(u,-2.136,h+.034+t*.046,.171-t*.037,.16,.048,t===3?c:0xfbf2d4)
      B(u,-2.052,h+.034,.074,.021,.118,0x2f4531)
     }else if(i===0){
      B(u,-2.122,h+.038,.173,.148,.072,0x4e4851)
      B(u,-2.122,h+.109,.162,.146,.089,c)
      B(u,-2.129,h+.192,.171,.154,.038,cream)
      B(u,-2.036,h+.094,.101,.017,.056,cream)
     }else food(u,-2.129,h+.034,.167,.194+.058*noise(i,j,k),c,1,i>=2&&i<=4)
     if(j%2===0)B(u,-1.99,h-.012,.112,.027,.038,i%3?0xfff3db:0xebb75e)
    }
   }
   B(x,-2.124,2.172,1.716,.133,.225,i<3?jade:blue)
   sign(x,-2.042,2.279,chill[i],1.226,.173,cream,true)
   B(x,-2.101,2.403,1.686,.087,.047,0xfdfaec,71,0)
   for(let n of [-1,0,1])B(x+n*.846,-1.997,.352,.053,.067,1.853,iron)
   for(let n of pair){
    B(x+n*.091,-1.939,.948,.029,.041,.574,steel,6)
    for(let y of [.945,1.501])B(x+n*.091,-1.969,y,.034,.116,.038,steel)
   }
  }
  for(let [x,l] of [[-1.719,2.783],[3.628,2.203]]){
   B(x,-.079,.226,l,.471,1.309,0x685b48)
   B(x,-.078,.254,l+.072,.894,.138,iron)
   B(x,-.078,1.496,l+.049,.854,.079,cream,6)
   for(let s of pair){
    for(let n=0;n<4;n++){
     const y=.389+.366*n
     B(x,-.076+s*.304,y,l,.269,.041,cream,6)
     B(x,-.076+s*.441,y-.024,l,.022,.036,n===2?0x82973f:0xbf7d3a)
     if(n===3)break
     line(Math.floor(l/.216),l-.074,(u,p,k)=>{
      if(noise(u,n,s)>.951)return
      food(x+u,-.076+s*.337,y+.041,p*.832,.212+noise(k,n,s)*.066,packages[(k+n*2+1+s)%8],s)
     })
    }
    line(Math.floor(l/.214),l-.065,(u,p,k)=>{
     if(k===3||k===10)return
     let c=packages[(k+1)%8]
     B(x+u,-.066+s*.175,1.576,.169,.162,.223,c,6)
     B(x+u,-.066+s*.175,1.795,.183,.177,.027,cream,6)
     B(x+u,-.066+s*.261,1.679,.112,.014,.061,cream)
    })
   }
  }
  B(-4.376,1.495,.219,1.329,2.529,.916,0xb68e67,29)
  B(-4.382,1.492,1.131,1.442,2.649,.087,0xddc7a4,6)
  B(-4.213,1.531,1.204,.494,2.159,1.105,0xaf997f,6)
  B(-4.512,1.513,2.293,.691,2.267,.091,slate,6)
  B(-4.771,1.521,2.248,.148,2.198,.061,glow,4)
  frame(-4.663,1.51,90,()=>{
   B(0,0,1.207,1.797,.563,.509,black,6)
   board(0,.13,1.869,'咖啡',1.415,.384,coffee,cream)
   for(let x of [-.583,0,.583]){
    B(x,.017,1.692,.364,.328,.449,0x8c6241,6)
    B(x,.309,1.611,.293,.095,.073,steel)
    B(x,.326,1.271,.176,.159,.197,cream,6)
    B(x,.329,1.336,.191,.165,.047,jade)
   }
  })
  frame(-1.973,2.266,180,()=>{
   B(0,0,.217,2.622,.838,.927,0xa77850,29)
   B(0,0,1.125,2.692,.931,.092,cream,6)
   B(0,.431,.315,2.608,.083,.18,iron)
   sign(0,.437,.821,'收银台',1.181,.289,cream)
   for(let x of [.237,-.917]){
    B(x,.043,1.218,.079,.119,.201,steel)
    B(x,.044,1.392,.492,.086,.31,iron,6)
    B(x,.094,1.414,.447,.019,.253,0x428c9b,71,0)
    B(x,.115,1.547,.319,.017,.048,cream)
    for(let j=0;j<3;j++)B(x-.118+j*.118,.117,1.461,.092,.024,.053,[0xffcd65,cream,0x67b769][j])
    B(x,.278,1.212,.387,.221,.052,slate,18)
   }
   B(.933,.016,1.213,.635,.503,.064,black,6)
   B(.936,.017,1.743,.671,.539,.057,iron)
   B(.936,.182,1.707,.597,.151,.044,0xfff0ce,71,0)
   for(let s of pair){
    B(.936+s*.297,.192,1.27,.032,.029,.462,steel)
    B(.936+s*.297,-.151,1.27,.032,.029,.462,steel)
   }
   for(let j=0;j<2;j++){
    let y=1.279+.204*j
    B(.936,.022,y,.594,.41,.033,steel)
    for(let n=-1;n<=1;n++){
     B(.936+.174*n,.041,y+.031,.154,.211,.068,j?0xe89e44:0xe5c69a)
     B(.936+.174*n,.041,y+.095,.098,.162,.048,j?0xf1c769:0xffebb3)
    }
   }
   board(-.834,.221,2.306,'收银服务',1.692,.339,jade,cream)
   for(let x of [-1.377,-.281])B(x,.222,2.616,.03,.031,.296,slate)
  })
  frame(4.982,1.874,90,()=>{
   B(0,0,.217,1.522,.867,2.341,0x634d3d)
   board(0,.439,2.121,'三明治',1.411,.356,0xbc7742,cream)
   for(let j=0;j<3;j++){
    B(0,.428,.793+.423*j,1.473,.237,.073,cream)
    line(6,1.391,(u,g,k)=>food(u,.455,.871+.423*j,.187,.271,packages[(j+k)%8]))
   }
  })
  // Match the sill to the pavement without a drop at the edge of the deck.
  for(let i=0;i<14;i++){
   let z=5.011+(i+.5)*.145,h=.196-i*.01
   B(.847,z,.014,3.712,.147,h-.014,0x97968e,12,-23)
   for(let s of pair)B(.847+1.83*s,z,h-.031,.081,.148,.074,0xb8b4a8)
  }
  for(let [x,z,u,v] of [[-8.073,4.911,-1.261,4.911],[3.108,4.911,8.083,4.911],[-8.073,4.911,-8.073,.409],[-8.073,-1.675,-8.073,-3.587],[8.083,4.911,8.083,.797]]){
   between(x,z,u,v,l=>{
    for(let t of [.219,.598,1.033,1.144])B(0,0,t,l+.036,.055,t>1.1?.068:.048,black)
    let n=Math.ceil(l/1.747)
    for(let i=0;i<=n;i++)B(l*(i/n-.5),0,.196,.065,.071,.991,black)
   })
  }
  for(let s of pair){
   const x=.847+1.9*s
   for(let z of [4.911,6.748])B(x,z,.031,.071,.073,z>5?.912:1.049,black)
   for(let y of [1.091,.684])overheadBar(x,4.891,y,x,6.772,y-.154,.059,black)
  }
  for(let [x,z,a] of [[-6.972,-2.029,14],[6.994,1.414,26],[6.571,4.003,0]])frame(x,z,a,familyParasol)
  for(let [x,z,c,n] of [[-6.255,1.273,0xb67d23,3],[-6.238,1.73,0x756547,2],[-4.319,3.684,0x465371,2],[-3.793,3.611,0x7b3529,1]]){
   for(let i=0;i<n;i++)B(x,z,.588+i*.069,.362,.338,.054,c,6)
   for(let s of pair)for(let t of pair)B(x+.153*s,z+.141*t,.185,.042,.043,.429,c)
  }
  for(let k=0;k<2;k++){
   let x=-1.864-k*.557
   B(x,3.742,.192,.477,.521,.918,k?0x69795c:0x3c5972)
   B(x,3.742,1.103,.512,.557,.057,black,6)
   B(x,4.011,.884,.383,.028,.114,black)
  }
  cover(0,.56,16.738,8.947)
 })
 // 南食堂。两个门厅不共轴。面向球场的大弧窗与北入口的八角楼分别定位。
 place('dine',730.07,733.33,35,[752.901,704.155,746.47,717.34],()=>{
  const r=17.681,span=2*r*Math.tan(7.5*D)
  prism(r-.105,12.04,0,0xecd5b5,24,true,7.5)
  prism(r+.19,1.986,0,0x805949,24,false,7.5)
  prism(r-.094,.351,12.013,0xa2a296,24,false,7.5)
  for(let j=-5;j<=12;j++)if(abs(j)>=2)frame(0,0,15*j,()=>{
   B(0,r-.096,1.794,span+.113,.711,10.65,bone,12)
   const forecourt=j>=9,arcade=j>=3&&j<=6,metal=forecourt||arcade?0x2d3943:iron
   if(arcade){
    // Two dining levels behind the curved curtain wall beside the shop.
    // Split the lit bands at the slab so only the occupied bays glow.
    for(let floor=0;floor<2;floor++){
     const y=2.056+floor*3.704
     B(0,r+.315,y,3.422,.193,3.655,tint(glass,.975+.135*noise(floor,j)),3,.152+.071*floor)
     B(0,r+.416,y+.045,3.381,.023,1.998,floor?0x778c94:0xa2afb1,71)
     B(0,r+.416,y+2.041,3.381,.024,.559,floor?0x9daeb6:0xb6c7cd,71)
     B(0,r+.433,y+2.604,3.411,.047,.074,metal)
     for(const side of pair){
      B(side*.821,r+.439,y+2.281,1.281,.026,.091,0xecf2e8,71)
      B(side*.738,r+.434,y+1.824,1.184,.021,.048,0xe2e1d8,71)
     }
     // Distant table and column silhouettes read through the lower panels.
     const u=cos(j*4.183+floor)*1.259
     B(u,r+.435,y+.044,.247,.023,2.101,floor?0x57636d:0x74818a,71)
     B(u+.082,r+.446,y+.048,.077,.023,2.097,floor?0x6b7c86:0x87949b,71)
     B(-u*.581,r+.448,y+.424,.988,.027,.074,0x465560)
     for(const s of pair){
      B(-u*.581+.427*s,r+.446,y+.048,.051,.019,.389,0x55595c)
      B(-u*.581+.691*s,r+.444,y+.091,.273,.018,.658,s>0?0x49565a:0x695855)
     }
    }
    B(0,r+.444,6.593,3.387,.04,.064,0x434540)
    B(0,r+.447,5.838,3.386,.04,.096,0x565456)
    for(let i=-4;i<=4;i++)B(i*.357,r+.444,5.825,.03,.038,.796,0x414747)
    B(0,r+.438,5.308,3.399,.069,.263,0x756f68)
    B(0,r+.392,1.819,3.594,.382,.142,0xa79786,6)
   }else panes(0,r+.315,2.056,3.422,7.366,forecourt?0x507080:glass,15,j)
   for(let v of [1.975,5.63,9.369])B(0,r+.468,v,3.395,.155,.176,metal)
   for(let s of pair){
    post(s*2.097,r+.353,.601,1.888,8.302,bone,cream)
    B(s*(forecourt?.868:.687),r+.441,2.021,forecourt?.074:.113,.121,7.394,metal)
   }
   if(forecourt){
    B(0,r+.442,2.021,.069,.125,7.394,metal)
    for(let v of [3.67,7.393])B(0,r+.465,v,3.412,.101,.083,metal)
    B(0,r+.377,9.382,3.536,.298,.275,0x292a28)
    for(let s of pair){
     B(s*2.097,r+.356,9.792,.769,.918,1.134,0x968771)
     B(s*2.097,r+.381,9.599,.823,.927,.218,cream,6)
    }
    for(let k=-2;k<=2;k++)B(k*.903,r+.411,11.28,.142,.339,.763,bone,6)
   }
   eye(0,r+.414,10.239,.546,forecourt?0xb3c6c8:glass,forecourt?0xb8a68d:sand)
   B(0,r+.234,10.936,span+.135,.754,.237,sand,6)
   B(0,r+.278,11.402,span+.15,.199,.536,0x514e46,18)
   B(0,r+.172,12.033,span+.178,1.006,.368,cream,6)
  })
  frame(0,4.025,0,()=>{
   B(0,0,12.112,7.462,28.503,1.817,iron,15,.64)
   glassVault(0,0,13.911,7.447,28.5,2.284,sea)
   for(let j=0;j<5;j++){
    let z=(j-2)*6.938
    for(let i=0;i<5;i++)B(0,z,14.054+i*.456,7.371*sqrt(1-((i+.5)/5)**2)+.311,.297,.499,cream,6)
   }
  })
  frame(0,18.157,0,()=>{
   // Photo 18-03. Dark granite turns around both bases and the two
   // narrow lights start above it. Each plinth has a recessed bullseye.
   const base=0x65534d,edge=0xb5a58f,trim=0xefe2cf,frameCol=0x353e44
   B(0,-2.85,.031,17.799,5.712,12.452,bone,12)
   B(0,-2.809,.04,17.932,5.753,3.968,base,12)
   // A common arch profile keeps the three offsets of the reveal coaxial.
   function rim(u,v,y,r,half,g,d,col,n){
    for(let j=0;j<n;j++){
     const a=(j+.5-n/2)*2*half/n
     B(u+r*sin(a),v,y+r*cos(a)-g*.5,(r+g*.5)*2*Math.tan(half/n)+.006,d,g,col,overheadSteel,-a)
    }
   }
   function fan(v,y,r,half,base,col,n){
    const w=2*r*sin(half)/n
    for(let j=0;j<n;j++){
     const x=(j+.5-n/2)*w
     B(x,v,base,w+.004,.159,y+sqrt(r*r-x*x)-base,tint(col,1.046+.041*cos(.64*j)),3,.529)
    }
   }
   for(const s of pair){
    const x=s*6.408
    B(x,.255,.035,5.074,.706,4.004,base,12)
    B(x,.287,3.893,5.127,.771,.153,0x78574b,12)
    B(x,.313,4.026,5.164,.807,.117,0x94715b,6)
    B(x,.042,4.131,5.071,.334,7.964,bone,12)
    for(const t of pair){
     const u=x+t*1.496
     B(u,.274,4.137,1.619,.37,7.93,bone,12)
     B(u,.408,4.146,.994,.272,7.908,trim,12)
     B(u,.074,11.918,1.731,.943,.26,edge,6)
    }
    B(x,.283,4.183,1.485,.263,7.49,0x2e3a42)
    panes(x,.408,4.283,1.247,7.296,0x437084,15,s)
    for(const h of [4.292,5.557,7.298,9.158,10.905,11.556])B(x,.538,h,1.341,.087,.063,frameCol)
    for(const t of pair)B(x+t*.708,.51,4.204,.118,.277,7.461,edge,6)
    B(x,.386,4.168,1.779,.619,.117,trim,6)
    B(x,.386,11.661,1.779,.619,.147,trim,6)
    B(x,.063,12.033,5.18,1.446,.241,edge,6)
    B(x,.082,12.264,5.398,1.629,.309,trim,6)
    B(x,.063,12.564,5.232,1.527,.085,edge,6)
    B(x,.097,12.652,5.147,1.302,.397,bone,12)
    B(x,.083,13.027,5.303,1.568,.208,trim,6)
    const u=s*6.129
    B(u,.631,.664,1.812,.237,2.517,0x59423a,12)
    B(u,.721,.761,1.618,.115,2.315,0x6c5147,12)
    eye(u,.866,1.978,.438,0x638297,0x362e2b)
    rim(u,1.036,1.978,.542,Math.PI,.109,.178,0x604e46,18)
    rim(u,1.083,1.978,.463,Math.PI,.063,.112,0x302e2e,18)
    for(const h of [.279,3.174])B(u,.639,h,1.989,.318,.118,0x74564a,6)
    const a=4.012*s
    B(a,.554,.041,.62,.785,4.041,base,12)
    B(a,.421,4.062,.518,.73,7.752,trim,12)
    B(a,.477,11.653,.765,.979,.224,edge,6)
    B(a,.526,11.87,.897,1.084,.171,trim,6)
   }
   // Recessed upper glazing behind three stone mouldings.
   B(0,-.939,5.453,8.914,2.173,7.283,bone,12)
   for(let j=0;j<11;j++){
    const w=9.314*sqrt(1-((j+.5)/11)**2)
    B(0,-1.508,11.871+j*.419,w,3.576,.445,cream,12)
   }
   const crown=11.724
   B(0,.302,5.634,7.467,.179,crown-5.634,0x507f98,3,.597)
   fan(.354,crown,3.723,Math.PI/2,crown-.015,0x4d7d98,26)
   for(const [r,w,v,d,c] of [[3.686,.139,.507,.192,frameCol],[3.819,.179,.631,.316,edge],[4.032,.308,.626,.317,trim],[4.256,.138,.712,.476,edge],[4.431,.244,.807,.517,bone],[4.629,.17,.877,.621,trim]]){
    rim(0,v,crown,r,Math.PI*.5,w,d,c,25)
   }
   for(const s of pair)B(3.691*s,.536,5.652,.14,.203,crown-5.595,frameCol)
   for(const [h,w] of [[5.718,7.556],[8.151,7.454],[10.347,7.442],[11.712,7.371],[13.631,6.249]]){
    B(0,.505,h-.054,w,.162,.109,frameCol)
    if(h>7)B(0,.566,h-.037,w,.074,.019,0x525c60)
   }
   for(let i=-1;i<=1;i++){
    const x=i*1.512
    B(x,.589,5.761,.079,.099,crown+sqrt(3.615**2-x*x)-5.761,frameCol)
   }
   rim(0,.614,8.111,3.243,Math.PI*.5,.073,.083,0x435062,22)
   rim(0,.606,8.185,2.491,Math.PI*.5,.061,.077,0x4c6176,18)
   B(0,.662,11.406,1.519,.083,1.243,0x537b8d)
   rim(0,.707,12.055,.87,Math.PI,.119,.095,frameCol,22)
   B(0,.713,12.011,1.672,.083,.066,frameCol)
   B(0,.714,11.216,.069,.079,1.676,frameCol)
   B(0,.479,5.387,7.933,.722,.277,trim,6)
   B(0,.528,5.339,7.991,.661,.064,edge,6)
   // Shallow lower arch above three pairs of doors. Keep the threshold
   // and four paving levels on the original entrance line.
   B(0,.181,.639,7.49,.379,4.716,bone,12)
   B(0,.404,.639,7.258,.211,2.774,frameCol)
   fan(.517,.392,4.595,.901,3.161,0x446e76,27)
   for(const [r,w,v,c] of [[4.543,.12,.63,frameCol],[4.685,.181,.681,edge],[4.861,.17,.792,trim]]){
    rim(0,v,.392,r,.901,w,.209,c,19)
   }
   B(0,.831,4.92,.537,.438,.447,edge,12)
   B(0,.933,4.882,.421,.285,.478,trim,6)
   B(0,.653,3.198,7.245,.153,.114,frameCol)
   B(0,.659,4.093,5.333,.114,.064,frameCol)
   for(let j=-3;j<=3;j++){
    const x=j*1.017
    B(x,.662,3.203,.062,.092,.388+sqrt(4.553**2-x*x)-3.203,frameCol)
   }
   for(const i of [-1,0,1])for(const s of pair){
    const x=2.183*i+.547*s
    B(x,.557,.724,1.052,.129,2.469,s===1?0x467482:0x4a6977,15,.48+.111*cos(i))
    B(x+.532*s,.642,.649,.091,.156,2.565,frameCol)
    B(x,.656,.657,1.057,.093,.107,steel)
    B(x,.664,1.668,1.047,.066,.065,0x753d35)
    B(x,.668,2.368,1.053,.071,.058,frameCol)
    B(x-.371*s,.749,1.361,.035,.049,.735,0xd0cbc1,6)
    for(let j=0;j<2;j++)B(x-.371*s,.714,1.421+.559*j,.042,.078,.038,steel)
   }
   B(0,.653,.641,.076,.177,2.565,frameCol)
   for(const s of pair){
    B(3.428*s,.537,.717,.276,.173,2.481,0x4b6976)
    B(3.587*s,.615,.645,.135,.241,2.618,frameCol)
   }
   for(let j=0;j<4;j++){
    const h=.639-j*.146,w=8.851+.263*j,z=1.224+j*.386
    B(0,z-.21,.009,w,.431,h-.009,j%2?0x968f8a:0x9f9991,12,-.843)
    B(0,z-.006,h-.036,w+.047,.079,.041,0xd4cabc,6)
    B(0,z+.023,h-.144,w,.031,.091,0x6b6561)
    B(0,z-.114,h,w,.022,.005,0x635e58)
   }
   cover(0,-2.85,17.931,5.712)
  })
  // Archive 18-01. Cycads against the curved glass, a dark burgundy edge
  // and a lawn-mounted sign aligned with the broad entrance walk.
  const grove=[0x4d7436,0x4e763d,0x3b6334,0x6b883e]
  function cycad(x,z,size){
   frame(x,z,0,()=>{
    const top=1.59*size
    B(0,0,.04,.302*size,.292*size,top-.04,0x644533)
    for(let j=0;j<5;j++)B(0,0,(.69+j*.164)*size,.384*size,.361*size,.159*size,j%2?0x755339:0x886546,0,0,.907*j)
    for(let i=0;i<12;i++)frame(0,0,i*137.508,()=>{
     const d=(1.173+.113*cos(2.58*i))*size,h=(.531+.192*sin(i*.933))*size
     const c=grove[(i+(i>>2))%4],a=-Math.PI/2
     for(let j=0;j<3;j++){
      const f=j/3,t=f+1/3,z=d*(f+t)*.5
      const p=(2.36*f-2.19*f*f)*h,q=(2.36*t-2.19*t*t)*h
      B(0,z,top+(p+q)*.5-.04,hypot(d/3,q-p)+.044,(j===1?.36:.228)*size,.083,tint(c,1+.101*j),overheadSteel,atan2(q-p,d/3),a)
     }
     if(i<6)overheadBar(0,0,top,0,d*.373,top+.731*size,.108,tint(c,1.048))
    })
    soft(0,0,1.87*size,1.91*size)
   })
  }
  for(const [x,z,r] of [[11.662,17.752,1.22],[13.947,16.625,1.413],[15.433,15.208,.973]])cycad(x,z,r)
  for(let j=0;j<13;j++){
   const a=.435+j*.037,r=21.386+.278*cos(2.21*j)
   const x=sin(a)*r+1.541,z=cos(a)*r-.026
   const c=j<6?0x7c933e:j<10?0x7e433a:0x506b34
   if(x<11.505)continue
   B(x,z,.046,.964,.973,.367+.042*cos(3*j),c,2,0,a)
   B(x,z,.292,.806,.872,.303+.115*sin(2.24*j),tint(c,1.06),2,0,a)
   B(x-.083,z+.116,.529,.466,.539,.178+.084*cos(j*3),tint(c,1.17),2,0,a)
   soft(x,z,1.19,1.22)
  }
  frame(12.372,21.061,12,()=>{
   const charcoal=0x323836,bronze=0xb38561
   for(const s of pair){
    B(.575*s,0,-.066,.177,.194,.159,0x878381,6)
    B(.575*s,0,.028,.081,.082,1.637,charcoal,6)
    B(.575*s,.004,1.641,.094,.096,.037,bronze,6)
   }
   B(0,0,.496,1.128,.082,1.126,charcoal,6)
   for(const s of pair)B(.476*s,0,.419,.116,.079,.087,charcoal)
   for(let j=-4;j<=4;j++){
    const w=sqrt(1-(j/4.5)**2)
    B(0,0,1.727+.045*j,.418*w,.129,.047,charcoal)
    B(0,.068,1.734+.043*j,.351*w,.022,.045,0x92523c)
   }
   for(const s of pair){
    B(.073*s,.083,1.69,.026,.022,.111,bronze)
    B(.072*s,.083,1.813,.041,.022,.032,bronze)
   }
   B(0,.083,1.673,.178,.022,.026,bronze)
   B(0,.084,1.793,.209,.022,.022,bronze)
   B(0,.083,1.704,.041,.022,.091,bronze)
   sign(0,.059,1.421,'复旦大学',.657,.111,bronze)
   B(0,.052,1.316,.832,.017,.014,bronze)
   sign(0,.069,1.079,'食 堂',.612,.195,cream)
   sign(0,.071,.852,'Cafeteria',.691,.105,cream)
   soft(0,0,1.347,.425)
  })
  frame(-13.04,21.321,90,()=>{
   frame(-5.785,-.805,-22.638,()=>{
    B(0,0,9.693,6.919,2.385,1.943,bone,12)
    B(0,0,11.571,7.149,2.697,.26,cream,6)
    for(let s of pair)post(s*2.924,0,1.087,0,9.769,bone,sand,.486)
   })
  })
 })
 own('dine',()=>{
  frame(746.47,741.638,10,()=>{
   wing(19.852,24.941,10.356,3.648,2,{stone:0xe7cba5,base:0x7e584a,piers:2,gap:3.72,plant:true,mask:13})
   frame(9.443,1.596,0,()=>{
    wing(5.818,36.314,10.341,3.659,2,{stone:0xeddbbb,base:0x805e4e,gap:3.421,mask:13})
    frame(0,-1.121,90,()=>condenser(0,0,10.482,7,3.625))
   })
  })
  frame(746.47,717.34,-154,()=>{
   frame(-9.701,-15.637,-9,()=>{
    wing(6.203,30.899,15.93,3.588,3,{stone:0xe9d1b0,base:bronze,piers:1,mask:15,style:'slit',gap:3.483})
    frame(0,0,90,()=>B(0,0,16.062,26.168,3.281,.235,steel,31))
   })
   const ashlar=0xddcdb4,edge=0xbaa990,foot=0x70564a,lintel=0xeadfc8
   const glazing=0x41616a,mull=0x253239,alloy=0x9ca19b
   frame(-9.953,1.079,0,()=>{
    prism(3.516,15.346,3.58,ashlar)
    prism(3.741,3.61,0,foot,8,true)
    for(let [y,r,h,c] of [[3.606,3.937,.181,0x8a7366],[3.787,3.91,.243,0x9b8b79],[4.03,3.781,.109,edge],[14.16,3.79,.177,lintel],[14.337,3.934,.258,edge],[18.652,3.898,.345,lintel],[18.997,3.707,.201,slate]])prism(r,h,y,c)
    for(let a=0;a<360;a+=45)frame(0,0,a,()=>{
     B(0,3.5,4.65,1.372,.172,9.34,mull)
     panes(0,3.584,4.817,1.135,8.94,0x688192,3,1)
     for(let i=0;i<10;i++)B(0,3.696,5.276+i*.926,1.141,.067,.057,mull)
     for(let s of pair){
      B(s*.746,3.55,4.602,.153,.319,9.531,lintel)
      B(s*.943,3.534,4.099,.154,.172,10.141,edge)
      B(s*.558,3.622,.593,.132,.259,2.169,ashlar)
     }
     panes(0,3.74,.668,.905,2.094,0x536d77,3,a)
     B(0,3.852,1.662,.946,.054,.061,mull)
     B(0,3.841,.671,.052,.056,2.088,mull)
     B(0,3.784,14.239,3.127,.572,2.839,bone,12)
     eye(0,4.118,15.671,.627,glass,sand)
     for(let j of [-1,0,1])B(j*.769,3.703,17.53,.221,.236,.846,sand,6)
    })
    for(let y of [14.173,16.976])prism(3.884,.348,y,cream)
   })
   frame(-4.211,-5.963,-44,()=>wing(11.652,2.693,13.176,3.259,3,{mask:5,style:'slit'}))
   // Classroom-facing entrance. The sockets to either side of the fanlight
   // are blind stone niches, each recessed between a pair of narrow returns.
   B(.164,-4.437,0,14.89,8.874,6.969,ashlar,12)
   B(.164,-4.438,0,15.026,9.127,1.663,foot,12)
   for(let [y,h,d,c] of [[1.649,.174,.422,0x8a7366],[6.044,.215,.388,edge],[6.329,.218,.498,lintel],[6.643,.311,.688,ashlar],[6.946,.216,.811,lintel]])B(.107,.14,y,15.212,d,h,c,6)
   // Glazed pyramid and the light metal struts along the four hips.
   for(let j=0;j<9;j++){
    let w=8.206*(1-j/9)
    B(0,-3.866,7.165+j*.356,w,w,.359,tint(0x446378,1+.026*j))
   }
   for(let a of [0,90,180,270])frame(0,-3.866,a,()=>{
    B(0,4.127,7.166,8.365,.095,.121,alloy)
    for(let j=0;j<9;j++){
     let w=8.206*(1-j/9)
     B(0,w*.5,7.174+j*.356,w,.048,.053,0x889aa2)
     B(0,w*.5,7.17+j*.356,.057,.087,.355,0xc0c9c9)
    }
   })
   function archivolt(cx,z,y,r,arc,w,c,n){
    for(let j=0;j<n;j++){
     let a=(j+.5-n/2)*2*arc/n
     B(cx+r*sin(a),z,y+r*cos(a)-w*.5,(r+w*.52)*2*Math.tan(arc/n)+.012,.137,w,c,-1,-a)
    }
   }
   for(let s of pair){
    let x=5.127*s,u=3.32*s
    B(x,.153,1.938,2.237,.177,2.25,0xb4afa5,12)
    for(let j=0;j<9;j++)B(x,.204,4.178+j*.121,2.232*sqrt(1-(j/9)**2),.154,.124,0xbab4ab)
    archivolt(x,.366,4.179,1.218,Math.PI/2,.191,lintel,15)
    for(let t of pair)B(x+1.225*t,.297,1.857,.203,.235,2.334,lintel)
    B(x,.372,1.711,2.793,.373,.174,edge)
    B(3.279*s,.306,.056,.646,.722,6.863,lintel,12)
    B(3.279*s,.425,6.211,.794,.781,.295,ashlar)
    B(3.279*s,.523,.05,.822,.829,1.088,foot,12)
    B(s*2.884,.942,3.065,.191,.279,3.414,ashlar)
    B(s*2.971,.929,3.143,.086,.198,3.137,lintel)
    B(s*1.18,.916,5.798,1.823,.129,.096,edge)
    // Blue-to-green and ivory-to-green announcements on the projecting posts.
    B(u,.806,1.392,.699,.047,2.446,0x757575)
    B(u,.838,1.471,.664,.024,2.36,0xeeeada)
    const bands=s>0?[0xa8bb75,0x9fc38f,0x76b99d,0x64adc1,0x58abc3,0x4690b4,0x387ca3,0x326f93]:
                    [0x8d9b65,0x94a564,0xa4b275,0xaebe86,0xbccf99,0xc3cba9,0xcdd6b2,0xdce0c0]
    bands.forEach((c,j)=>B(u,.857,1.449+.166*j,.651,.013,.167,c))
    for(let j=0;j<5;j++)B(u,.866,3.141+j*.092,.432-.111*(j%2),.016,.026,0x97958c)
    B(u,1.318,.063,.865,.684,.654,0x635749)
    B(u,1.318,.698,.907,.73,.089,0xa39883)
    for(let j=0;j<6;j++){
     let a=j*1.0472
     B(u+.269*cos(a),1.318+.151*sin(a),.774,.268,.337,.169+.073*sin(4*a),[0x708340,0x869745,0x667d38][j%3],2)
    }
   }
   // A shallow glazed fan: three vertical lights and four stone/bronze rings.
   const arcHeight=x=>1.526+sqrt(3.444**2-x*x)
   B(0,.491,3.198,5.542,.399,.587,mull)
   B(0,.737,3.198,5.329,.111,.581,glazing,3)
   for(let j=0;j<16;j++){
    let x=(j-7.5)*.334
    B(x,.734,3.751,.336,.113,arcHeight(x)-3.747,tint(glazing,1+.099*cos(x*3.545)),3)
   }
   for(let s of pair){
    B(s*.879,.858,3.21,.063,.083,arcHeight(.879)-3.21,mull)
    B(s*2.681,.878,3.177,.082,.161,.712,mull)
    B(s*2.784,.907,3.124,.134,.214,.928,edge)
   }
   for(let [h,w] of [[4.318,4.103],[3.899,5.028],[3.207,5.643]])B(0,.866,h-.038,w,.088,.076,mull)
   for(let [r,w,z,c] of [[3.434,.109,.867,mull],[3.531,.132,.937,0x806d62],[3.633,.153,.994,ashlar],[3.746,.084,.947,edge]])archivolt(0,z,1.526,r,.887,w,c,21)
   B(0,.447,5.284,5.57,.732,.916,0xd0bfaa,12)
   B(0,.777,6.055,5.77,.312,.134,lintel)
   B(0,.677,6.658,5.85,.43,.22,ashlar)
   // Three pairs of framed leaves with thin warning strips and silver pulls.
   B(0,.318,.639,5.686,.438,2.562,mull)
   for(let i=-1;i<=1;i++){
    let x=i*1.806
    for(let s of pair){
     let u=x+s*.451
     B(u,.555,.752,.842,.111,2.388,s===1?0x597082:glazing,3,.325+.049*cos(4*i+s))
     B(u,.628,1.941,.778,.033,.067,0x993f36)
     B(u,.614,1.249,.831,.016,.038,mull)
     B(u,.612,.702,.859,.095,.064,alloy)
     B(x+s*.879,.594,.645,.052,.11,2.546,alloy)
     B(x+s*.13,.716,1.417,.039,.05,.793,0xc1c1b8,74)
     for(let y of [1.469,2.147])B(x+s*.13,.671,y,.037,.121,.034,alloy)
    }
    B(x,.621,.659,.058,.095,2.527,alloy)
    for(let j=-3;j<=3;j++)B(x+j*.121,.658,1.963,.076,.009,.021,0xeadac0)
   }
   B(0,.673,3.117,5.456,.251,.08,alloy)
   // Four low dark treads with a pair of sloping stone cheeks.
   B(0,1.308,.055,6.111,1.558,.584,0x9c9993,12,-.744)
   for(let j=0;j<4;j++){
    let y=.639-j*.146,z=2.074+j*.358
    if(j)B(0,z-.179,.035,6.111,.362,y-.035,0x8b8680,12,-.755)
    B(0,z+.009,y-.145,6.115,.044,.124,0x69635e)
    B(0,z-.018,y-.036,6.148,.121,.039,0xa9a7a3)
    B(0,z-.116,y,6.084,.027,.007,0x605950)
   }
   for(let s of pair){
    let x=3.176*s
    for(let j=0;j<4;j++)B(x,1.941+j*.356,.05,.283,.366,.647-.146*j,0x7c7973)
    overheadBar(x,1.748,.763,x,3.365,.157,.267,0xaaa8a1)
   }
   cover(.164,-4.437,14.89,8.874)
  })
 })
 const shopPaving=.077
 place('kfc',706.914,742.609,196.149,[708.982,738.298,706.914,742.609],()=>{
  const scarlet=0xbe1d2c,buff=0xd3bda2,bronze=0x6a564c,lo=.693,w=5.482,depth=4.998
  B(0,-2.499,0,10.964,depth,lo-.052,bronze,12)
  B(0,-2.499,lo-.052,10.964,depth,.052,0xc3986b,12,-1.324)
  B(0,-4.912,lo,10.889,.174,5.562,buff,12)
  B(0,-2.499,6.045,10.964,depth,1.383,buff,12)
  for(let s of pair){
   B(s*5.35,-2.499,lo,.264,depth,5.516,buff,12)
   B(s*4.473,-.146,lo,2.018,.345,5.431,buff,12)
   B(s*1.986,-.146,lo,.932,.346,5.431,buff,12)
   B(s*2.953,-.146,lo,1.061,.347,.517,buff,12)
   B(s*2.953,-.11,1.132,1.219,.524,.087,cream,6)
   for(let z of [-4.14,-2.49,-.84]){
    B(s*5.512,z,.662,.124,.177,5.813,bone,6)
    B(s*5.538,z,6.447,.216,.298,.189,cream,6)
   }
   B(s*4.522,.115,4.965,.698,.081,.832,bronze,6)
   B(s*4.522,.163,5.021,.628,.096,.751,bone,6)
   B(s*4.522,.133,5.807,.782,.197,.078,cream,6)
  }
  for(let [y,h,r,c] of [[7.237,.097,.11,cement],[7.34,.137,.192,cream],[7.479,.061,.165,bronze],[7.536,.053,-.172,0x867d73]]){
   B(0,-2.499,y,2*(w+r),depth+2*r,h,c,6)
  }
  frame(0,-2.49,0,()=>sides(10.966,4.998,l=>{
   B(0,0,7.547,l+.153,.187,.273,buff,6)
   B(0,0,7.799,l+.226,.239,.056,iron,6)
  }))
  for(let x of [-2.954,0,2.954]){
   let l=x?1.077:3.055,j=x?3.976:4.911
   B(x,-.215,j,l,.132,6.082-j,0x343339,18)
   for(let s of pair){
    B(x+s*(l/2+.037),-.076,.631,.096,.337,5.502,0xac9983,12)
    B(x+s*(l/2-.054),-.215,.684,.088,.144,5.499,coffee)
    B(x+s*(l/2+.082),.117,.673,.068,.087,5.452,bone,6)
   }
   B(x,.056,5.909,l+.389,.247,.118,cream,6)
   B(x,-.049,5.829,l,.245,.067,bronze,6)
   if(x){
    // The lit tables are visible through the two shop windows.
    jwSheet(x,-.215,1.173,l,.027,2.843,0x92bcca,.148)
    B(x,-.379,3.875,l,.289,.084,0x603f31,6)
    B(x,-.408,3.853,l-.073,.088,.028,0xffecc8,4,.61)
    B(x,-.135,1.192,.064,.093,2.827,coffee)
    for(let h of [1.228,2.023,2.896,3.958])B(x,-.165,h,l,.123,.071,coffee)
   }else{
    B(0,-.226,3.486,3.039,.202,1.609,coffee)
    for(let s of pair){
     jwSheet(1.262*s,-.194,.702,.528,.03,2.796,0x83afba,.219)
     B(1.032*s,-.209,.688,.064,.201,2.838,coffee)
     B(1.21*s,-.073,1.453,.041,.056,.831,brass,6)
     B(1.265*s,-.121,2.052,.479,.086,.043,0xdeb17e)
    }
   }
  }
  // Dark stone base courses return onto the flank beside the scooter bays.
  // Stagger the joints of the warm ashlar below the parapet.
  for(const s of pair){
   B(s*3.637,.021,.071,3.669,.052,.534,0x645451,12)
   B(s*3.637,.062,.584,3.669,.118,.069,0x7c6b61,6)
   B(s*5.491,-2.491,.006,.042,5.046,.579,0x675852,12)
   B(s*5.522,-2.456,.57,.105,5.112,.091,0x796a64,6)
   for(let j=0;j<8;j++){
    const b=.706+.668*j
    B(s*(j%2?4.037:4.887),.031,b,.018,.014,.649,0xb49f89)
    B(s*5.488,-1.647+(j%2?.391:-.208),b,.018,.018,.64,0xb5a18a)
    B(s*5.488,-3.406+(j%2?.346:-.159),b,.018,.018,.64,0xb5a18a)
   }
   B(s*4.522,.168,4.978,.776,.176,.078,0xac9a83,6)
   B(s*4.522,.189,5.763,.818,.223,.072,0xe3d4bd,6)
  }
  // Five equal risers from the paving to the door. Stop every tread at
  // the sill to keep the landing flush with the interior floor.
  for(let j=0;j<5;j++){
   const d=.738+(4-j)*.31,y=shopPaving+(lo-shopPaving)*(j+1)/5
   B(0,d*.5,0,3.469,d,y,0x786d61,12)
   B(0,d-.012,y-.027,3.483,.054,.026,0xc5b9a7,6)
   for(let s of pair)B(s*1.034,d-.174,y,.014,.263,.002,0x584941)
  }
  B(0,.236,lo,2.453,.677,.018,0x574537)
  B(0,.257,3.535,2.822,1.274,.108,coffee,6)
  B(0,.253,3.632,2.778,1.239,.043,0x846d59,6)
  for(let s of pair)overheadBar(1.146*s,.793,3.648,1.146*s,-.051,4.183,.043,brass)
  B(0,.639,3.502,2.532,.077,.038,glow,4)
  // The backlit square and red fluted returns are separate from the canopy.
  B(0,.18,3.898,3.11,.297,1.316,0x752c28,6)
  // The fascia is a red-and-white light box. Only the downlights use the warm lamp shader.
  B(0,.343,3.912,3.109,.084,1.282,0xb90723,71,0)
  for(let s of pair){
   for(let j=0;j<17;j++)B(s*(.744+j*.0476),.386,3.943,.016,.048,1.22,0xed2634,71,0)
   B(0,.333,4.54+s*.635,3.126,.219,.043,0xfff0d7,71,0)
   B(1.548*s,.327,3.913,.039,.218,1.302,0xfff0dd,71,0)
  }
  B(0,.422,3.748,1.523,.197,1.523,0x8d332b,6)
  B(0,.531,3.784,1.452,.043,1.452,0xfffaf0,71,0)
  shopBadge()
  B(2.713,-.092,3.022,.586,.101,.774,coffee,6)
  B(2.713,-.073,3.046,.542,.114,.729,0xfff6e8,71,0)
  B(2.588,.002,3.257,.088,.033,.439,0xcb0b23,71,0)
  for(let t of pair)for(let j=0;j<6;j++)B(2.631+.033*j,.002,3.447+t*(j+.122)*.036,.104,.033,.072,0xcb0b23,71,0)
  lettering(2.713,.014,3.148,'COFFEE',.421,.104,0x692224)
  B(-1.994,.113,1.931,.364,.091,.769,0x6f726f,6)
  B(-1.996,.167,1.965,.322,.038,.691,0x928b77,6)
  sign(-1.997,.211,2.441,'肯德基',.299,.115,cream)
  for(let j=0;j<4;j++)B(-1.994,.199,2.299-.059*j,.246,.017,.013,cream)
  for(let s of pair)for(let t of pair)B(-1.995+s*.142,.201,2.312+t*.317,.021,.018,.021,steel)
  // Warm shop interior. A clear central aisle reaches the five-panel counter.
  B(0,-4.692,.698,10.518,.092,4.194,0xd1ae8c,12)
  B(0,-2.405,4.726,10.42,4.78,.132,0xddc4a4,6)
  B(0,-.747,4.608,10.306,.296,.111,0xffe4ab,4)
  for(let i=-8;i<=8;i++){
   B(.611*i,-2.383,4.551,.062,4.096,.211,0xa4785c,6)
   B(.611*i,-4.611,.916,.032,.083,3.621,0x986847,6)
  }
  B(.896,-3.449,.688,6.714,.702,1.009,0xb37a49,29)
  B(.896,-3.449,1.651,6.943,.767,.098,0xe1c78f,6)
  B(.896,-3.09,1.526,6.727,.043,.044,0xffce8d,4)
  for(let i=0;i<5;i++){
   let x=i*1.179-1.21,fg=i%2?scarlet:cream,bg=i%2?0xffedc9:0xab3528
   B(x,-4.486,2.576,1.157,.089,.821,coffee)
   B(x,-4.425,2.597,1.119,.043,.777,bg,71,0)
   sign(x,-4.381,3.204,['香辣鸡腿堡','炸鸡','薯条','咖啡','套餐'][i],1.018,.176,fg)
   for(let j=0;j<3;j++)B(x-.276,-4.382,3.031-j*.079,.397-j*.047,.024,.036,fg)
   B(x-.287,-4.377,2.698,.369,.032,.091,i%2?scarlet:0xffc06d,71,0)
   frame(x+.191,-4.355,0,()=>kitchenCard(i))
   if(i%2){
    B(x,-3.224,1.749,.078,.089,.303,coffee)
    B(x,-3.223,1.921,.528,.102,.297,ink,6)
    B(x,-3.161,1.953,.463,.026,.241,0xfaf1d7,71,0)
    B(x,-3.142,2.099,.347,.018,.044,scarlet,71,0)
    for(let k=0;k<3;k++)B(x-.128+k*.128,-3.137,2.008,.105,.017,.052,k===1?0xffc65a:0xcfac7b)
    B(x,-3.217,1.745,.311,.179,.037,coffee)
    B(x+.344,-3.252,1.741,.095,.146,.144,ink)
    B(x+.344,-3.178,1.794,.056,.016,.061,sea,71,0)
   }
  }
  B(-3.754,-4.514,1.211,2.072,.192,2.801,0x853828)
  for(let j=0;j<12;j++){
   B(-4.532+j*.156,-4.377,3.277,.067,.193,.688,j%2?0xaa7545:0xc89360,6)
   B(-2.638+.159*j,-3.043,.833,.096,.064,.806,0xbc8953,6)
  }
  sign(-3.752,-4.371,2.699,'KFC',1.346,.551,cream,true)
  B(-2.704,-3.389,.703,.463,.802,.805,0x947352)
  B(-2.704,-3.39,1.509,.521,.889,.061,0xdcc8a3,6)
  for(let x of [-2.678,-1.808,-.812]){
   let top=x===-2.678?1.57:1.749
   B(x,-3.096,top,.233,.161,.072,coffee)
   B(x,-3.096,top+.072,.146,.061,.257,0xead4a7)
   B(x,-3.062,top+.219,.124,.021,.039,scarlet)
   for(let j=0;j<3;j++)B(x,-3.06,top+.171-.026*j,.098-.013*j,.015,.009,bronze)
  }
  for(let j=0;j<4;j++){
   B(0,-.694-.762*j,4.277,9.622,.123,.138,biscuit)
   B(0,-.68-.762*j,4.246,9.582,.061,.037,0xffefcd,4)
  }
  for(let i=0;i<9;i++){
   let x=-4.01+1.011*i,z=-.723-(i%3)*.731,h=2.903+.316*cos(i*4.762)
   B(x,z,h+.135,.024,.024,4.656-h,coffee)
   B(x,z,h+.098,.129,.117,.116,0xb17c40,6)
   B(x,z,h-.103,.229,.228,.208,0xfff2bf,4)
  }
  for(let s of pair){
   B(4.74*s,-2.902,1.047,.819,2.969,1.132,0xa43128,6)
   B(4.282*s,-2.902,.958,.758,2.983,.177,0x815e43,6)
   for(let j=0;j<2;j++){
    let x=3.364*s,z=-1.12-j*1.443
    B(x,z,1.413,1.121,.819,.087,0xeacf9d,6)
    B(x,z,.739,.091,.092,.717,coffee)
    B(x,z,.696,.499,.504,.059,coffee)
    if((s<0?1:0)===j){
     B(x,z,1.502,.627,.429,.023,scarlet,6)
     B(x,z,1.525,.599,.397,.014,0xfff0da)
     B(x-.118,z,1.54,.222,.217,.117,0xffebc9)
     B(x-.118,z,1.654,.236,.227,.033,scarlet)
     B(x+.156,z+.028,1.54,.121,.125,.167,0xfdf4e1)
     B(x+.156,z+.028,1.611,.128,.129,.065,scarlet)
     B(x+.156,z+.028,1.707,.137,.139,.019,cream)
     B(x+.179,z+.028,1.724,.012,.013,.119,0xa03226)
    }
    B(2.421*s,z,1.134,.568,.511,.109,0xac663c,6)
    B(s*2.174,z,1.169,.081,.533,.496,0xc7895b,6)
    for(let t of pair)for(let p of pair)B(s*2.421+.214*t,z+.187*p,.703,.05,.054,.476,coffee)
   }
  }
  cover(0,-2.499,10.994,5.071)
 })
 // 综合体育馆和游泳馆。共用双弧门厅，场馆大跨屋面各设七对采光带。
 const stadium=[715.015,897.617,-1.524]
 const hallL=4.033,hallU=7.913
 // Both halls share a 10-lane pool below their courts. The 月湖 pool is offset
 // towards the windows, leaving a bank of stepped benches opposite the race deck.
 function poolDeck(lake){
  const offset=lake?1.362:0
  frame(0,offset,0,()=>{
   B(0,0,.153,37.742,19.36,.026,0x5ab5ce,12,-1.782)
   for(let j=0;j<=10;j++){
    const z=(j-5)*1.936
    if(j<10){
     B(0,z+.968,.18,34.125,.149,.017,0x226791)
     for(let s of pair){
      B(s*16.996,z+.968,.18,.129,.923,.018,0x21648c)
      B(s*18.925,z+.968,.173,.52,.712,.127,steel,6)
      if(!lake)continue
      B(s*19.126,z+.968,.289,.512,.529,.362,cream,6)
      B(s*19.126,z+.968,.611,.629,.657,.096,0x3d7ab7,6)
      frame(s*19.126,z+.968,-s*90,()=>sign(0,.277,.449,String(s>0?10-j:j+1),.329,.227,ink))
     }
    }
    if(j>0&&j<10){
     B(0,z,.187,37.633,.113,.092,0xffefc8)
     for(let k=-19;k<=19;k++){
      const col=abs(k)>14?0xeb643c:j===1||j===9?0x48a284:j>3&&j<7?0xffdb48:0x387ba0
      B(.944*k,z,.199,.795,.136,.125,col,6)
     }
    }
   }
   for(let s of pair){
    B(0,s*9.782,.154,38.135,.252,.067,0x6f8393,18)
    B(s*19.473,0,.154,.291,19.563,.065,0x617786,18)
    // Thin tubular rails retain the non-walkable outline of the original pools.
    for(let end of [false,true])frame(end?s*19.82:0,end?0:s*10.359,end?90:0,()=>{
     let d=end?20.749:39.694
     B(0,0,.715,d,.073,.061,steel,6)
     B(0,0,.571,d,.044,.036,0x7e918f)
     line(end?8:16,d,u=>B(u,0,.155,.054,.055,.579,steel))
    })
    for(let x of [-15.981,-6.311,6.311,15.981]){
     for(let u of [x-.309,x+.309]){
      B(u,9.516*s,.19,.06,.065,.539,steel,6)
      B(u,9.997*s,.189,.06,.065,.54,steel,6)
      B(u,9.752*s,.708,.061,.521,.072,steel,6)
     }
     B(x,9.498*s,.24,.654,.112,.053,iron,6)
    }
    for(let t of pair){
     B(t*20.884,s*10.117,.155,1.111,1.093,1.725,0x4f7885,52)
     B(t*20.884,s*10.117,1.864,1.175,1.164,.175,0xe87745,6)
     B(t*20.884,s*10.533,2.013,1.167,.163,.794,0xf28c57,6)
    }
   }
  })
  if(lake){
   const x0=4.181
   for(let j=0;j<5;j++){
    let z=-12.177-j*.718,h=2.41+j*.311
    B(x0,z,.153,28.69,.721,h,0xd8d6cc,12)
    B(x0,z,h+.141,28.74,.731,.069,cement)
    line(42,28.4,(x,g,k)=>{
     if(k%11>=9)return
     B(x0+x,z+.067,h+.213,.564,.468,.132,0x547b8a,6)
     B(x0+x,z-.17,h+.319,.571,.107,.391,0x98b7bd,6)
    })
   }
   banister(x0,-11.824,28.758,0,2.548)
  }
  // Recessed absorber rafts, the dark structural frame and two runs of work lights.
  B(0,0,7.411,49.351,31.838,.233,0x3a3b43)
  for(let i=-4;i<=4;i++){
   let x=i*5.637
   B(x,0,6.914,.524,31.793,.517,ink,6)
   for(let s of pair){
    B(x,11.068*s,6.72,.773,3.172,.26,iron)
    for(let k=0;k<4;k++)B(x,s*(10.157+k*.609),6.61,.298,.381,.119,0xffefc8,4)
   }
   if(i<4)for(let z of [-10.871,-3.667,3.667,10.871]){
    B(x+2.838,z,7.255,4.993,6.371,.171,0xd7d9cd,18)
   }
  }
  for(let s of pair){
   B(0,12.821*s,6.593,49.348,.241,.197,iron,6)
   line(17,47.41,x=>{
    B(x,12.821*s,6.394,.674,.387,.231,iron)
    B(x,12.821*s,6.376,.547,.258,.057,glow,4)
   })
  }
 }
 function gameNet(x,z,tennis,j=0){
  // Court markings fit the 49.564 × 32.242 m footprint of the outdoor model.
  frame(x,z,tennis?0:90,()=>{
   let w=tennis?4.261:2.306,l=tennis?9.247:5.034,h=tennis?1.071:1.551
   B(0,0,0,2*w+.487,l*2+.472,.024,tennis?0x4477a9:j%2?0x448570:0x508c75,6)
   for(let s of pair){
    let a=tennis?4.987:1.519
    for(let u of [w-(tennis?1.064:.366),w])B(u*s,0,.024,.058,l*2+.048,.01,cream)
    for(let v of tennis?[a,l]:[a,l-.569,l])B(0,v*s,.026,2*w,.059,.01,cream)
    B(0,(tennis?a:l+a)*s*.5,.025,.059,tennis?a:l-a,.012,cream)
    B(s*(w+.148),0,.027,.079,.078,h,ink,6)
    B(s*(w+.148),0,.028,.306,.251,.265,0x2d514a,6)
   }
   let bottom=tennis?.086:.768
   B(0,0,bottom,w*2+.321,.061,h-bottom+.017,0x35424b,35,-1)
   B(0,0,h,w*2+.382,.094,.068,cream,6)
  },hallU)
 }
 function hoopCourt(x,z){
  frame(x,z,90,()=>{
   let blue=0x275c97,n=0xfef7e7
   const arc=(x,z,r,a,b,count,y=.031,c=n,d=.056)=>{
    for(let i=0;i<count;i++){
     let t=(a+(b-a)*i/count)*D,u=t+(b-a)*D/count
     between(x+cos(t)*r,z+sin(t)*r,x+cos(u)*r,z+sin(u)*r,l=>B(0,0,y,l+.016,d,.012,c))
    }
   }
   B(0,0,.017,11.536,.055,.014,n)
   arc(0,0,1.377,0,360,24)
   for(let s of pair){
    B(s*5.76,0,.021,.051,21.223,.011,n)
    frame(0,0,s<0?180:0,()=>{
     B(0,10.592,.025,11.58,.056,.012,n)
     B(0,8.375,.014,3.749,4.397,.008,blue)
     B(0,6.194,.027,3.75,.048,.012,n)
     for(let t of pair){
      B(1.873*t,8.394,.028,.058,4.441,.011,n)
      B(5.079*t,9.43,.024,.056,2.307,.013,n)
      for(let i=0;i<4;i++)B(1.935*t,6.721+.669*i,.031,.192,.049,.013,n)
     }
     arc(0,9.402,5.177,191.2,348.8,28)
     arc(0,6.188,1.361,180,360,16)
     arc(0,9.413,.932,180,360,12)
     for(let j=0;j<10;j++)arc(0,6.188,1.355,j*18,j*18+8.8,1)
     // Weighted base, hinged steel frame, backboard target, rim and net.
     B(0,11.269,0,.886,.918,.703,0x1b4673,6)
     B(0,11.054,.62,.617,.311,1.598,blue,6)
     for(let t of pair){
      B(.336*t,11.593,.071,.173,.149,.186,iron)
      overheadBar(.203*t,11.355,.566,.235*t,11.115,3.41,.115,iron)
      overheadBar(.213*t,11.064,2.039,.245*t,9.823,3.391,.131,ink)
      B(.222*t,10.529,3.323,.109,1.445,.122,ink)
      B(.861*t,9.771,2.917,.053,.081,1.083,n)
      B(.281*t,9.714,3.051,.041,.035,.451,n)
     }
     B(0,9.77,2.94,1.715,.064,1.054,0x97bec6)
     for(let y of [2.927,3.979])B(0,9.763,y,1.814,.097,.053,n)
     for(let y of [3.059,3.477])B(0,9.717,y,.594,.042,.04,n)
     B(0,9.644,3.023,.137,.261,.082,0xc75527)
     for(let j=0;j<10;j++){
      let a=j*Math.PI/5,b=(j+1)*Math.PI/5
      between(.231*cos(a),9.303+.231*sin(a),.231*cos(b),9.303+.231*sin(b),l=>B(0,0,3.042,l+.019,.049,.051,0xf27328,6))
      for(let t of pair)overheadBar(.213*cos(a),9.303+.213*sin(a),3.044,.151*cos(a+t*.78),9.303+.151*sin(a+t*.78),2.716,.016,n)
     }
    })
   }
  },hallU)
 }
 function courtDeck(lake){
  B(0,0,hallU-.309,49.488,32.097,.309,0xe6b97d,12,-.294)
  // Color progression and truss spacing from the high court ceilings.
  const swatches=[0x458477,0x6a9c59,0x86bb42,0xa3c849,0xbccc37,0xe0cd39,0xe6bb32,0xeeb733,0xffa330,0xff8f2f,0xed6539,0xea502d,0xe94732]
  B(0,0,16.654,49.532,32.092,.207,0x5f5d58,18)
  for(let i=-4;i<=4;i++){
   let x=i*6.032
   for(let y of [14.962,16.439])B(x,0,y,.212,31.971,.137,iron,6)
   for(let j=-9;j<9;j++){
    let z=1.748*j
    overheadBar(x,z,15.019,x,z+.874,16.499,.129,iron)
    overheadBar(x,z+.874,16.499,x,z+1.748,15.019,.129,iron)
   }
   if(i===4)break
   for(let j=0;j<21;j++){
    let z=(j-10)*1.389,col=swatches[Math.floor(j*12.99/21)]
    B(x+3.016,z,15.291,5.258,.331,.774,col)
    B(x+3.016,z-.176,15.158,5.256,.082,.157,tint(col,.86),6)
    for(let u of [.719,5.297])B(x+u,z,16.039,.028,.031,.641,iron)
   }
   for(let z of [-12.472,-6.234,0,6.234,12.472]){
    B(x,z,14.615,.494,.494,.408,ink)
    B(x,z,14.562,.479,.477,.078,0xfffbe1,4)
   }
  }
  if(lake){
   for(let x of [-11.995,11.995])for(let z of [-7.122,7.122])hoopCourt(x,z)
  }else{
   gameNet(18.436,0,true)
   for(let j=-2;j<=2;j++)for(let k=0;k<3;k++)gameNet(6.036-12.011*k,j*5.695,false,j+k)
  }
 }
 function hall(pool){
  const w=49.564,d=32.242,h=17.399,stone=0xf3e7d5,casing=0xc7ae8b
  B(0,0,.017,w,d,.136,0xe8e1d1,12,-.68)
  B(0,0,h-.526,w+.228,d+.227,.564,0xb9b3a6,12)
  sides(w,d,(l,i)=>{
   let inner=i===(pool?2:0),short=i%2,n=short?10:16,port=pool?12.39:-12.39
   // The bays behind the concave lobby also serve as the indoor gym walls.
   const shared=inner||i===1,turn=(inner?1:-1)*(pool?-1:1),joint=inner?12.435:8.935
   line(n,l,(u,g,j)=>{
    const lobby=shared&&u*turn<joint
    let entry=inner&&abs(u-port)<g
    let base=entry?10.97:0
    B(u,-.138,base,g+.013,.327,h-base-.502,stone,12)
    if(!entry){
     const trackSide=pool&&i===0
     const courtService=!pool&&i===2
     const doorBay=trackSide&&(j===3||j===13)||courtService&&(j===3||j===12)
     if(!doorBay||courtService)B(u,-.066,0,g+.024,.643,.874,0x755549,12)
     if(doorBay){
      // The pool and the north service walk each have two doorways.
      if(!courtService)for(let s of pair)B(u+s*(g*.25+.52),-.066,0,g*.5-1.027,.643,.874,0x755549,12)
      B(u,courtService?.602:.158,.013,2.483,courtService?.583:1.471,.121,0x9b948a,12)
      B(u,.386,.133,2.431,.758,.069,0xdad1c0,12)
      B(u,.762,.174,2.437,.037,.029,0x857e77)
     }
     if(j&&j!==n-1){
      if(trackSide||doorBay||courtService&&j===1){
       const vent=trackSide?j===2||j===6||j===12:j===1
       const ww=g*.63
       // Dark reveals, transoms and short louvres below the pool windows.
       function bay(y,h,k){
        B(u,.048,y,ww+.151,.182,h,0x383b3e)
        if(vent){
         B(u,.108,y+.089,ww-.058,.084,h-.166,0x373637,6)
         for(let n=0;n<10;n++){
          const v=y+.168+(h-.312)*n/9
          B(u,.191,v,ww-.094,.111,.064,n%3===0?0x665f59:0x5b5754,6)
         }
         B(u,.251,y+.067,.057,.071,h-.134,0x8b8581)
        }else{
         B(u,.129,y+.047,ww-.044,.067,h-.112,glass,15,noise(j,k,2))
         B(u,.199,y+.011,.079,.112,h-.02,ink)
         B(u,.194,y+h*.703,ww,.111,.077,ink)
         for(let s of pair)B(u+s*ww*.49,.189,y+.031,.062,.102,h-.059,ink)
        }
        B(u,.164,y-.041,ww+.18,.293,.068,bone,6)
       }
       if(doorBay){
        // Stand the two service frames proud of the stone plinth.
        at(0,courtService?.262:0,0,()=>{
         B(u,.086,.189,ww+.179,.166,2.838,0x333338)
         if(courtService)B(u,-.128,.844,ww+.153,.274,2.168,0x474442,6)
         for(let s of pair){
          const x=u+s*ww*.245
          B(x,.17,.281,ww*.446,.09,2.177,0x396179,15,courtService?.263:noise(j,s))
          B(x,.221,.297,ww*.482,.062,.116,steel)
          B(x,.235,1.102,ww*.464,.057,.081,0x83989d)
          B(x,.214,1.964,ww*.467,.071,.063,0x2f393d)
          B(x,.148,2.563,ww*.457,.107,.373,sky,15,.263)
          B(u+s*.103,.305,.838,.039,.057,.689,0xc5c3b7,6)
          for(let t of pair)B(u+s*.103,.269,1.172+t*.299,.039,.11,.045,steel,6)
         }
         B(u,.214,.194,.058,.13,2.822,0x32363d)
         B(u,.211,2.462,ww+.095,.152,.087,iron)
         if(courtService){
          B(u,.286,2.514,ww+.207,.974,.072,0x343e46,6)
          B(u,.764,2.558,ww+.225,.067,.061,0x556069,6)
          for(const sign of pair){
           B(u+sign*.757,.369,2.423,.041,.639,.089,0x536067,6)
           B(u+sign*.48,.282,1.155,.929,.021,.094,0x2e4a79,6)
          }
         }
        })
       }else bay(.914,2.313,1)
       B(u,.073,3.172,ww+.116,.182,.843,0x494c4e,6)
       B(u,.181,3.212,ww+.106,.048,.038,steel)
       bay(4.058,2.283,2)
       B(u,.116,6.444,ww+.126,.164,1.325,stone,12)
      }else if(lobby){
       B(u,.087,.961,g*.643,.149,6.59,glass,15,noise(u,i))
       for(let k=0;k<3;k++)B(u,.184,1.647+k*2.129,g*.663,.133,.129,iron)
      }else{
       // Recessed two-storey lights share a dark spandrel. Their stone
       // heads sit below a separate pair of transoms on the upper court.
       const opening=g*.562
       B(u,.078,.869,opening+.168,.178,5.797,0x332f33,6)
       for(const y of [.93,4.202])
        B(u,.147,y,opening,.106,2.397,0x315b73,54,gymSashKey(y,u,i))
       B(u,.158,3.307,opening+.097,.223,.905,0x3a3e48,6)
       B(u,.183,.828,opening+.315,.373,.114,0xb8ab9a,6)
       B(u,.159,6.631,opening+.273,.307,.134,pale,6)
      }
     }else if(lobby)B(u,.184,.829,g-.524,.331,9.897,casing,12)
     else{
      const x=u+(!j?.173:-.173)
      B(u,.168,.844,g-.232,.302,9.597,stone,12)
      for(const [b,h] of [[1.665,4.326],[7.652,2.459]]){
       B(x,.324,b,g*.44,.072,h,0xbeb3a7,6)
       B(x,.353,b+.093,g*.379,.043,h-.226,0xe9dfd1,12)
      }
     }
    }else{
     let x=u>port?port+2.611:port-2.611
     post(x,.021,.612,0,11.248,iron,steel)
     B(u,-.138,3.459,g+.019,.327,4.433,stone,12)
     B(u,-.316,3.446,g+.044,.281,4.336,cream,12)
    }
    let overDoor=entry&&abs(u-g*.5-port)<.521
    if(lobby||shared&&(u-g*.5)*turn<joint){
     B(u-g*.5,.192,overDoor?10.91:.823,.482,.676,overDoor?.958:10.943,cream,12)
     if(j&&j!==n-1&&!entry)B(u,.072,8.337,g*.686,.171,1.889,0x446779,18)
    }else{
     const px=u-g*.5
     B(px,.157,overDoor?10.91:.823,.884,.674,overDoor?.958:9.565,0xf1e9db,12)
     if(!overDoor)B(px,.181,10.266,1.014,.754,.142,pale,6)
     if(j&&j!==n-1&&!entry){
      const light=short&&(j===1||j===n-2)
      B(u,.062,8.164,g*.606,.161,2.161,0x262e34,6)
      B(u,.149,8.231,g*.562,.084,2.026,light?0x30506b:0x373239,light?54:29,gymSashKey(j,i))
      B(u,.196,8.182,.096,.094,2.108,0x252932,6)
     }
    }
    if(!entry){
     if(!inner)B(u,-.412,1.219,g*.84,.213,5.352,0x87bdc9,15,noise(j,i))
     else B(u-g*.5,-.312,.153,.373,.612,7.381,bone,12)
     B(u,-.411,hallU,g+.009,.227,1.904,0x36639d)
     B(u,-.417,9.783,g+.011,.274,.092,0xedce99)
     B(u,-.381,9.844,g+.013,.219,1.109,0xd1ab80)
    }
    B(u,-.367,10.939,g+.012,.216,5.772,0xd1ac80,29)
    B(u,-.46,12.404,g-.723,.103,1.812,ink,18)
    for(let k of pair)B(u+k*.537,-.524,12.403,.04,.047,1.819,iron)
   })
   // Eight small sashes across the end elevation, paired between piers.
   // The narrow clerestory above each pair belongs to the same stone bay.
   const faceTrim=0xe6dfd3
   function gymSashKey(u,z,s=0){
    const q=noise(u,z,s)
    return (q>.693?.649:.223)+q*.043
   }
   line(n/2,l,(u,g,j)=>{
    const clear=g-1.02
    for(const t of pair){
     const blind=(!j&&t<0)||(j===n/2-1&&t>0),x=u+t*clear*.245
     B(x,.093,12.015,1.481,.16,1.622,blind?0xb5ac9f:0x31373e,6)
     B(x,.154,12.074,1.343,.103,1.507,blind?faceTrim:0x28516d,blind?12:54,gymSashKey(i,x))
     if(!blind)B(x,.212,12.676,1.347,.054,.065,0x342f32,6)
    }
    B(u,.181,11.827,.439,.369,2.212,stone,12)
    B(u,.133,15.336,clear+.085,.208,1.387,0x495466,54,gymSashKey(j,i,1))
    B(u,.226,15.292,clear+.211,.34,.116,0xf1e9dd,6)
   })
   line(n/2+1,l*2*(n/2+1)/n,(u,g,j)=>{
    const end=!j||j===n/2,x=end?u-Math.sign(u)*.213:u
    B(x,.194,11.795,end?.873:1.028,.558,5.425,stone,12)
    B(x,.262,15.264,end?.941:1.12,.598,.138,pale,6)
    B(x,.463,14.601,.354,.071,.555,0xc8bbac,6)
    B(x,.497,14.6,.242,.05,.463,pale,6)
   })
   const span=shared?l/2-joint:l,offset=shared?turn*(l-span)/2:0
   if(shared){
    for(const y of [10.438,11.534])
     B(0,.119,y,l+.579,.901,.298,y<11?casing:cream,6)
   }
   B(offset,.139,10.378,span+1.034,.915,.151,0xc8b8a6,6)
   B(offset,.205,10.513,span+1.198,.877,1.238,faceTrim,12)
   B(offset,.202,11.72,span+1.395,1.116,.153,pale,6)
   B(0,.166,13.918,l+.745,.407,.094,0xc9bfb1,6)
   B(0,.126,16.689,l+.643,.469,.641,faceTrim,12)
   B(0,-.391,7.684,l,.459,.454,pool?0x5196b3:0x99563a)
   if(inner){
    for(let [b,str,col] of [[.153,pool?'月湖侧游泳馆':'运动场侧游泳馆',0x2f7187],[hallU,pool?'篮球馆':'羽毛球 · 网球馆',0x8a5533]]){
     board(port,.623,b+2.753,str,5.517,.687,col,cream)
     B(port,.227,b+2.734,5.117,.732,.723,ink)
     B(port,.342,b+2.657,1.636,.556,.102,glow,4)
     for(let s of pair){
      B(port+2.215*s,.173,b,.188,.528,2.738,iron)
      B(port+1.752*s,.184,b+.033,.841,.177,2.672,sky,14,.237)
      B(port+1.775*s,.194,b+.995,.953,.233,.098,col,6)
     }
     frame(port,-.388,180,()=>board(0,0,b+2.774,'出口  EXIT',1.938,.388,0x28886f,cream))
    }
   }
   if(i===(pool?0:2))frame(0,-.718,180,()=>{
    B(0,0,3.67,10.384,.343,2.726,ink,6)
    sign(0,.191,5.604,pool?'月湖侧游泳馆':'运动场侧游泳馆',7.937,.809,glow,true)
    sign(0,.194,4.494,'FUDAN UNIVERSITY',7.687,.493,cream,true)
    B(0,0,10.402,9.767,.258,2.461,ink,6)
    sign(0,.172,12.154,pool?'篮球馆':'羽毛球 · 网球馆',7.252,.761,cream,true)
    sign(0,.171,11.133,'FUDAN UNIVERSITY',6.639,.459,glow,true)
   })
  })
  // The metal eaves flare upwards. The thin sloping soffit is visible right
  // out to the drip edge. Shorter stepped courses close the four mitres.
  const reach=2.437,run=reach-.23,rise=.824,inset=1.242
  for(let j=0;j<7;j++){
   const extra=.47+2*run*j/7,shift=inset*j/7
   B(shift/2,0,17.339+rise*j/7,w+extra-shift,d+extra,rise/7+.012,0x494953,6)
  }
  // At the inside corner the short verge stops before the other wing.
  sides(w,d,(l,i)=>{
   const span=i===1?run-inset:run,shell=hypot(span,rise),slope=atan2(rise,span)
   line(round(l/1.196),l+.462,(u,g,j)=>{
    B(u,.23+span/2,17.297+rise/2,shell,g-.017,.137,
      tint(0x484754,.963+noise(j,i)*.069),overheadSteel,slope,-Math.PI/2)
   })
  })
  B(inset/2,0,18.095,w+reach*2-inset,d+reach*2,.173,0x414651,6)
  B(inset/2,0,18.258,w+4.817-inset,d+4.817,.042,0x99a6b1,13,pool?1:0)
  // Raised outer flashings, diagonal mitres and the central service spine.
  sides(w-5.272,d-5.272,(l,i)=>{
   B(0,0,18.292,l+(i%2?.004:.126),.124,.123,0x596672,6)
   B(0,.068,18.406,l+.031,.083,.036,0xc2cccf,6)
   const x=l*.5+5.02-(i===2?inset:0),z=5.02-(i===1?inset:0)
   stroke(l*.5,0,x,z,18.298,.107,.081,0xbdc6c9,6)
  })
  B(0,0,18.297,w-5.309,d-5.309,.074,0x798998,13,pool?1:0)
  for(let s of pair)B(0,.567*s,18.358,w-5.289,.117,.083,0xbdc7cf,6)
  // Two banks of seven skylights rise towards the spine. Six intervening
  // collector banks are fitted to the wing facing the track.
  for(let k=-3;k<=3;k++){
   const x=k*6.068-(pool?1.087:0)
   for(let s of pair){
    const a=-s*.0463
    B(x,s*6.86,18.049,11.156,1.679,.909,0x536073,overheadSteel,a,-Math.PI/2)
    B(x,s*6.86,18.952,11.274,1.786,.084,0xc5cece,overheadSteel,a,-Math.PI/2)
    B(x,s*6.86,19.029,11.103,1.553,.056,0x8fb7ce,solarCollector,a,-Math.PI/2)
    if(pool&&k<3){
     B(x+3.014,s*6.86,18.368,3.456,10.918,.156,0x3e4852,6)
     for(const t of pair)B(x+3.014+t*.863,s*6.86,18.519,1.649,10.815,.088,0x435d73,31)
    }
   }
  }
  poolDeck(pool)
  courtDeck(pool)
  cover(0,0,w,d)
 }
 place('gym',...stadium,[683.219,866.932,693.992,877.29],()=>{
  frame(18.227,-26.888,0,()=>hall(false))
  frame(-26.888,18.227,90,()=>hall(true))
  // Strip the surveyed concave lobby polygon into walkable floor and roof cells.
  const loop=[]
  for(let [c,r,s] of [[30.662,29.454,1],[35.823,20.817,-1]]){
   let reach=s===1?-11.444:-5.982
   loop.push([s*c,reach])
   for(let j=0;j<=36;j++){
    let a=j*Math.PI/72
    loop.push([s*(c-r*sin(a)),s*(c-r*cos(a))])
   }
   loop.push([reach,s*c],s===1?[-11.642,-7.386]:[-7.386,-11.642])
  }
  for(let j=0;j<134;j++){
   let z=j*.5-35.75,ix=[]
   for(let i=0;i<loop.length;i++){
    let [x,v]=loop[i],[u,t]=loop[(i+1)%loop.length]
    if((v>z)!==(t>z))ix.push(x+(u-x)*(z-v)/(t-v))
   }
   ix.sort((a,b)=>a-b)
   for(let i=0;i+1<ix.length;i+=2){
    let l=ix[i+1]-ix[i],x=ix[i]+l*.5
    // The two hall slabs already reach the lobby. Stop at their exact
    // returns and split only the two courses straddling a corner.
    const course=(v,t)=>{
     const lo=v>=-6.555?max(ix[i],-10.767):ix[i]
     const hi=t<=-10.767?min(ix[i+1],-6.555):ix[i+1]
     B((lo+hi)*.5,(v+t)*.5,.039,hi-lo,t-v,.114,0xe2d0b5,12,-.886)
    }
    let low=z-.25
    for(const stop of [-10.767,-6.555]){
     if(low<stop&&z+.25>stop){course(low,stop);low=stop}
    }
    course(low,z+.25)
    B(x,z,11.742,l+.248,.544,.456,0xb6ae9e,49)
    let lo=ix[i],hi=ix[i+1]
    for(let y of [hallL,hallU]){
     const span=(a,b)=>{
      if(b-a<.006)return
      B((a+b)*.5,z,y-.258,b-a+.037,.515,.258,y===hallL&&z< -5.72?0xb4b8b2:0xe1d8c6,12,-.816)
     }
     if(z< -8.5||z>11.5)span(lo,hi)
     else{
      span(lo,min(hi,max(-8.5,-9.715-z)))
      span(max(lo,11.5),hi)
     }
    }
   }
  }
  // The dark metal screen continues around both entrances to the short
  // side returns. A bronze transom separates it from the stone fascia.
  function gymFascia(l,z){
   B(0,z,12.18,l+.094,.368,.439,0x735855,18)
   B(0,z,12.584,l+.108,.277,1.132,0x2f3540,6)
   for(let j=0;j<5;j++)
    B(0,z+.175,12.604+.231*j,l+.043,.182,.086,0x474852,6)
   B(0,z+.011,13.676,l+.117,.469,.101,0x343942,6)
  }
  for(let [c,r,s,n] of [[30.662,29.454,1,14],[35.823,20.817,-1,10]])frame(s*c,s*c,s===1?-45:135,()=>{
   let delta=90/n,l=2*r*Math.tan(delta*D/2)
   for(let j=0;j<n;j++)frame(0,0,(j+.5-n/2)*delta,()=>{
    let gap=j===n/2||j===n/2-1
    B(0,-r,10.437,l+.147,.997,1.476,bone,12)
    B(0,-r,11.732,l+.239,1.331,.457,cream,6)
    gymFascia(l,-r)
    if(!gap){
     // The tall bays have a dark metal reveal, paired lights at the top
     // and a pale stone spandrel. Keep the opening behind each mullion.
     const w=l-1.025
     B(0,-r,.019,l+.054,.488,.772,0x695650,12)
     B(0,-r,.792,l+.043,.292,9.71,0x3e6073,15,noise(j,r))
     for(const side of pair){
      B(side*(l-.57)/2,-r+.176,.792,.593,.422,9.658,bone,12)
      B(side*(w-.104)/2,-r+.233,.829,.081,.169,9.394,0x2e3d47,6)
      B(side*w*.242,-r+.221,.873,.051,.132,6.949,0x344452,6)
     }
     B(0,-r+.174,.774,w+.198,.491,.123,0xbcad9a,6)
     for(const h of [.889,2.601,3.517,5.734,6.394,7.794,10.21])
      B(0,-r+.236,h,w,.172,.105,0x2e3e4b,6)
     B(0,-r+.212,.894,.084,.166,6.93,0x273844,6)
     B(0,-r+.2,3.619,w,.097,.613,0x38424b,18)
     B(0,-r+.141,7.811,w+.088,.441,.798,0xd4c8b8,12)
     B(0,-r+.217,8.526,w+.235,.493,.112,cream,6)
     B(0,-r+.159,8.545,.417,.442,1.859,bone,12)
     for(const t of pair)B(t*w*.296,-r+.211,9.172,w*.335,.13,.062,0x2d3947,6)
     B(0,-r+.143,10.273,w+.155,.43,.189,bone,6)
    }else{
     B(0,-r,4.027,l+.183,.26,6.421,sky,15,.894)
     B(0,-r+.206,4.066,l+.251,.559,.294,bone,6)
     for(const h of [4.372,5.379,7.752,8.555,10.226])
      B(0,-r+.167,h,l+.083,.178,.109,0x2b3942,6)
     for(const t of pair){
      B(t*l*.25,-r+.208,4.387,.088,.149,3.427,0x293b4a,6)
      B(t*l*.25,-r+.196,9.172,l*.49,.135,.062,0x2d3947,6)
     }
     B(0,-r+.214,7.854,l+.043,.432,.725,bone,12)
     B(0,-r+.174,8.538,.514,.448,1.834,bone,12)
    }
    if(j!==n/2){
     post(-l/2,-r+.096,.701,.026,10.691,bone,cream,.522)
     B(-l/2,-r+.464,.524,.433,.053,9.731,0xe3d7c3,6)
     B(-l/2,-r+.3,10.005,.899,.539,.143,cream,6)
     B(-l/2,-r+.165,.489,.98,.751,.107,0xc4b6a3,6)
    }else B(-l/2,-r+.2,4.32,.118,.172,6.041,0x2b3942,6)
   })
   frame(0,-r,0,()=>{
    // Suspended metal canopy, with open sides and the centre pair of
    // doors clear. The sign is on the nose so it can be read from below.
    const cap=0x34424c
    B(0,.213,8.528,.381,.408,1.881,bone,12)
    B(0,1.314,4.011,7.937,2.869,.144,cap,6)
    B(0,1.315,4.152,7.643,2.665,.072,0x6b8894,31)
    for(const t of pair){
     B(t*3.926,1.345,3.862,.156,2.913,.401,cap,6)
     B(t*3.457,1.257,3.919,.093,2.694,.138,iron,6)
     B(t*3.571,2.732,3.819,.493,.386,.511,cap)
     overheadBar(t*3.583,.19,5.851,t*3.583,2.528,4.194,.058,0x48555f)
     B(t*3.583,.185,5.72,.178,.175,.243,iron,6)
    }
    for(let i=-4;i<=4;i++){
     const u=i*.819
     B(u,1.322,3.958,.083,2.685,.065,0x526571,6)
     if(i%2===0)B(u,1.324,3.925,.292,.281,.036,0xffe6b4,4)
    }
    B(0,2.714,3.688,7.983,.268,.631,cap,6)
    B(0,2.79,4.294,8.038,.194,.059,steel,6)
    board(0,2.86,3.704,s===1?'综合体育馆':'游泳馆',4.28,.594,cap,0xf8e9c9)
    for(const t of pair){
     B(t*2.954,-.159,.164,.218,.511,3.957,iron)
     panes(t*2.317,.154,.163,1.176,3.776,sky,15,t)
     B(t*1.723,.189,.163,.108,.154,3.87,iron)
     B(t*2.296,.247,.202,1.165,.088,.105,iron)
     B(t*2.296,.243,1.294,1.143,.059,.093,steel)
     B(t*2.296,.266,3.037,1.144,.087,.086,ink)
    }
    B(0,.166,3.108,3.407,.091,.786,glass,15,.67)
    for(const y of [3.055,3.856])B(0,.247,y,5.891,.101,.098,ink)
    for(const u of [-.818,0,.818])B(u,.199,3.119,.064,.132,.763,iron)
   })
  })
  for(let [x,z,a,w] of [[30.662,-4.789,-90,12.019],[-4.789,30.662,0,12.019],[-35.823,-10.76,90,8.541],[-10.76,-35.823,180,8.541]]){
   frame(x,z,a,()=>{
    B(0,0,.051,w,.371,11.879,bone,12)
    B(0,.133,.162,w,.598,.733,bronze,12)
    // The short returns facing the lawns have three narrow lights over
    // each broad window. The track-side pair retain their screened heads.
    const lawn=w>10
    line(2,w-.91,(u,g)=>{
     const clear=g*.707
     B(u,.227,.868,clear+.164,.152,6.981,0x30383e,6)
     if(a===180&&u<0){
      // The ramp sits directly under the tall screened service opening.
      B(u,.291,.921,clear,.109,6.847,0x20242b,6)
      for(let i=0;i<38;i++)B(u,.371,.956+.179*i,clear-.058,.108,.099,i%2?0x34353a:0x39383a,6)
      B(u,.397,.917,.061,.098,6.85,0x272932,6)
      B(u,.319,.819,clear+.328,.338,.113,0x9c958c,6)
      B(u,.274,8.852,g*.774,.311,1.526,iron,18)
      return
     }
     B(u,.293,.924,clear,.112,6.847,0x426477,3,noise(u,a))
     for(const t of pair)B(u+t*clear/6,.349,.922,.092,.089,6.877,0x24313e,6)
     for(const h of [2.455,5.296,6.62])
      B(u,.355,h,clear+.038,.084,.084,0x29363e,6)
     B(u,.312,3.542,clear+.142,.216,.729,0x383e46,6)
     B(u,.312,.819,clear+.328,.338,.113,0xc8bdad,6)
     if(lawn){
      line(3,clear+.011,(x,step,j)=>{
       B(x,.218,8.521,step*.621,.117,1.945,0x355974,28,noise(u,a,j))
      },u)
      B(u,.179,8.469,clear+.361,.317,.077,0xc7bdae,6)
     }else B(u,.274,8.852,g*.774,.311,1.526,iron,18)
    })
    B(0,.237,.831,.859,.431,9.616,0xf1e9dc,12)
    B(0,.195,10.444,w+.106,.658,1.352,0xece2d2,12)
    B(0,0,11.674,w+.25,1.376,.556,cream,6)
    gymFascia(w,0)
   })
  }
  frame(-2.737,-2.737,-45,()=>{
   B(0,-3.335,.053,4.096,39.371,.118,0xc1a88d,12,-.799)
   for(let i=1;i<=3;i++)for(let s of pair)B(s*4.121,-.361-i*4.056,.17,1.525,.563,.488,0x996440,6)
  })
  atriumStair()
  exerciseGallery()
  gymFoyer()
  // On the track side, equipment stands on rails over the low roof.
  // Two service rows follow the flat tops of the two adjoining wings.
  function roofPlant(u,v,a,count){
   frame(u,v,a,()=>{
    const w=count*1.69
    for(const t of pair){
     B(0,.536*t,12.187,w+.44,.19,.201,iron,6)
     B(0,-1.118+t*.092,12.516,w+.91,.128,.128,steel,6)
    }
    for(let i=0;i<count;i++){
     const x=(i-(count-1)*.5)*1.69
     B(x,0,12.385,1.519,1.76,1.135,0xd5d7d3,19)
     B(x,0,13.52,1.552,1.804,.083,0xedefe7,6)
     B(x,0,13.603,1.211,1.188,.036,0x45525b,18)
     B(x,0,13.639,.253,.246,.048,0x8c9595,6)
     B(x,-.952,12.546,.158,.329,.179,0x949d99,6)
     for(const t of pair)B(x+.713*t,.895,12.384,.069,.07,1.102,0xb2b5af,6)
    }
   })
  }
  roofPlant(-12.786,-8.113,0,5)
  roofPlant(-22.49,-8.113,0,4)
  roofPlant(-7.992,-20.991,90,6)
  roofPlant(-5.073,-11.058,90,4)
  // Service boxes and their feeder ducts turn back toward the raised
  // centre of the two wings. Keep the strip in front of each unit open.
  roofPlant(-14.465,-14.336,0,4)
  roofPlant(-20.588,-12.249,0,3)
  roofPlant(-11.949,-22.008,90,3)
  for(const [x,z,a,w,d] of [[-11.226,-10.866,0,2.47,3.224],[-6.638,-4.364,90,2.541,3.002],[-12.395,-5.344,0,4.273,1.896]]){
   frame(x,z,a,()=>{
    B(0,0,12.186,w+.26,d+.261,.239,0x767776,6)
    B(0,0,12.425,w,d,1.379,0xcccac2,12)
    B(0,0,13.804,w+.079,d+.126,.089,0xe1dfd6,6)
    for(const s of pair){
     B(0,s*(d/2+.04),12.739,w-.378,.104,.741,0x535c60,18)
     B(s*(w*.5-.25),0,13.893,.068,d,.042,0x898d92,6)
    }
   })
  }
  // Low ductwork with standing seams between the rows of compressors.
  for(const [x,z,a,n] of [[-15.427,-10.227,0,8],[-9.979,-18.71,90,9],[-15.038,-16.116,0,6]]){
   frame(x,z,a,()=>{
    const l=n*1.064
    B(0,0,12.313,l,.413,.367,0xa9aba7,6)
    for(let i=0;i<=n;i++){
     B(-l/2+i*1.064,0,12.297,.048,.455,.407,0x818d92,6)
     if(!(i%3))B(-l/2+i*1.064,0,12.193,.23,.685,.127,0x646863,6)
    }
   })
  }
  for(const turn of [false,true]){
   const x=turn?-8.464:-28.429,z=turn?-28.429:-8.464
   frame(x,z,turn?-90:0,()=>{
    // Open lattice supports at the ends of the service lanes.
    for(const t of pair){
     for(const q of pair)B(.745*t,.718*q,12.191,.093,.098,5.208,steel,6)
     for(let i=0;i<3;i++){
      const h=12.232+i*1.681,k=1-i%2*2
      B(0,t*.718,h,1.536,.098,.077,steel,6)
      B(t*.745,0,h,.096,1.486,.077,steel,6)
      overheadBar(-.745*k,t*.718,h,.745*k,t*.718,h+1.68,.076,steel)
      overheadBar(t*.745,.718*k,h,t*.745,-.718*k,h+1.68,.076,steel)
     }
    }
    B(0,0,17.304,1.716,1.677,.137,iron,6)
    B(0,0,17.426,1.56,1.518,.114,0xb7c3c0,6)
   })
  }
  attic(-2.067,-2.118,12.185,7.438,7.737,4.972,0xd2c4b3)
  for(const s of pair)B(-2.067+s*1.639,-6.029,15.155,1.273,.106,1.026,ink,18)
  for(const [x,z,w,d] of [[-15.554,-5.696,21.347,.328],[-5.967,-20.326,.294,12.283]]){
   B(x,z,12.203,w,d,.437,0x8a8b84,6)
   B(x,z,12.624,w+.071,d+.072,.119,0xb8b8ad,6)
  }
  condenser(12.257,-4.247,12.192,5)
  frame(-4.247,12.257,90,()=>condenser(0,0,12.192,5))
  cover(0,0,23.484,23.464,-45*D)
  for(let j of [0,1]){
   cover(j?-10.52:-20.27,j?-20.27:-10.52,j?9.692:31.616,j?31.616:9.692)
   cover(j?-2.565:17.15,j?17.15:-2.565,j?14.41:27.83,j?27.83:14.41)
  }
 })
 place('service',922.181,953.504,-17.577,[897.06,942.609,906.973,947.591],()=>{
  // Service court. Keep the planted island and its paths in the survey frame.
  // TJAD's Moon Lake view and the gym flyover show a low quarter-circle,
  // four-sided stair end and a higher range. Sash spacing follows service29.
  const ash=0xe1d3b8,dress=0xf2e6ce,cill=0xd1c1a6,reveal=0xb5a48f
  const shoe=0x806f63,rim=0x585459,metal=0x393e43,pane=0x44647a
  function light(x,z,y,w,h,seed,entry=false){
   const q=noise(x+seed,z+y,12),v=.147+q*.608
   if(entry){
    B(x,z+.054,y-.036,w+.106,.124,h+.092,metal,6)
    B(x,z+.126,y,w,.059,h,tint(pane,.85+.296*q),15,.21)
    B(x,z+.168,y,.06,.043,h-.478,metal,6)
    B(x,z+.171,y+h-.492,w,.043,.061,metal,6)
    B(x,z+.167,y,w,.04,.108,metal,6)
    B(x,z+.205,.042,w+.343,.527,.092,cill,12)
    B(x,z+.164,y+.902,w,.058,.063,0xb89a65,6)
    for(const s of pair){
     B(x+s*.116,z+.209,y+.761,.046,.115,.619,0xe1bc73,6)
     B(x+s*(w*.5+.089),z+.086,.093,.115,.235,y+h-.015,metal,6)
    }
   }else{
    B(x,z+.079,y,w,.157,h,tint(pane,.879+.355*q),55,v)
    B(x,z+.095,y-.103,w+.263,.307,.107,dress,6)
   }
  }
  function pier(x,z,h,ext=.497){
   B(x,z,0,ext,.544,h,dress,12)
   B(x,z,0,ext+.081,.625,.526,shoe,12)
   B(x,z,.521,ext+.105,.647,.107,cill,6)
   B(x,z,h-.425,ext+.058,.591,.184,ash,12)
   B(x,z,h-.258,ext+.135,.665,.09,reveal,6)
   B(x,z,h-.169,ext+.246,.768,.171,dress,6)
  }
  // Straight returns use independent glazing, including the single-storey
  // wings. The old second row put a strip of glass down at ankle height.
  function range(a,b,f,g,h,cornice=true){
   const x=(a+b)*.5,z=(f+g)*.5,w=b-a,d=g-f
   B(x,z,0,w+.042,d+.042,.569,shoe,12)
   B(x,z,.554,w+.122,d+.122,.096,cill,6)
   B(x,z,.627,w,d,h-.713,ash,12)
   B(x,z,h-.449,w+.182,d+.182,.109,reveal,6)
   B(x,z,h-.347,w+.303,d+.303,.264,dress,6)
   B(x,z,h-.103,w+.364,d+.364,.116,cill,6)
   B(x,z,h,w-.124,d-.124,.058,0x837f79,49)
   if(cornice)for(const s of pair){
    B(x,z+s*(d-.16)*.5,h,w,.192,.338,dress,6)
    B(x+s*(w-.137)*.5,z,h,.166,d-.344,.329,cill,6)
   }
   cover(x,z,w+.38,d+.38)
  }
  function bays(x,z,turn,len,count,entry=-1,awning=false,court=false){
   frame(x,z,turn,()=>{
    const pitch=len/count,w=min(2.281,pitch-.861)
    if(!court){
     B(0,.113,3.422,len,.264,.138,cill,6)
     B(0,.091,3.579,len,.239,.139,dress,6)
    }
    B(0,.039,6.479,len,.247,.109,cill,6)
    for(let k=0;k<=count;k++){
     const u=(k-count*.5)*pitch
     const start=court?4.177:.56
     B(u,.082,start,.418,.26,6.728-start,dress,12)
     B(u,.125,6.481,.556,.336,.283,cill,6)
     if(k===count)continue
     const m=u+pitch*.5,open=k===entry
     if(!court)light(m,0,open?.142:.892,w,open?2.748:2.113,k+x,open)
     light(m,0,court?4.597:4.09,w,court?1.43:1.942,k-z)
     B(m,.131,6.143,w+.375,.321,.181,dress,6)
     if(open){
      B(m,.746,2.996,w+.682,1.527,.168,reveal,6)
      B(m,.745,3.145,w+.721,1.562,.061,dress,6)
      B(m,.865,2.967,w*.671,.197,.036,0xffebbc,4)
     }
    }
    if(awning){
     B(0,.571,3.476,len,1.164,.161,cill,6)
     B(0,1.139,3.594,len,.099,.121,shoe,6)
     for(let i=0;i<=count;i++)B((i-count*.5)*pitch,.675,3.422,.078,.992,.104,rim,6)
    }
   })
  }
  // Trim the two roofs and ridge within their parapets.
  function hip(x,z,w,d,h,r){
   for(let j=0;j<5;j++){
    const t=j/5
    B(x,z,h+r*t,w-.224-t*.48*d,d*(1-t)-.089,r/5+.013,tint(0x635f61,1+.139*t),13)
   }
   B(x,z,h+r,w-.423*d,.394,.093,0x847c77,6)
  }
  // The little stair block at the end of the long wing has paired
  // double-height lights and two shallow recesses below the high coping.
  range(-27.176,.884,9.343,15.271,7.156)
  hip(-13.146,12.307,27.761,5.829,7.193,.827)
  bays(-13.171,15.271,0,26.381,8,6)
  bays(-9.092,9.343,180,16.774,5,-1,false,true)
  range(-29.747,-24.811,8.065,12.661,9.281)
  range(-28.208,-25.641,11.366,15.178,7.125,false)
  for(const [x,z,a,l] of [[-29.747,10.363,90,4.596],[-27.279,8.065,180,4.936],[-27.279,12.661,0,4.936],[-24.811,10.363,-90,4.596]]){
   frame(x,z,a,()=>{
    B(0,.059,7.523,l,.17,.089,cill,6)
    B(0,.08,8.489,l,.222,.116,dress,6)
    for(const s of pair){
     const u=s*l*.171
     B((l*.5-.253)*s,.072,.446,.422,.238,8.247,dress,12)
     B((l*.5-.253)*s,.082,8.547,.554,.317,.288,cill,6)
     B(u,.073,7.683,.686,.151,.646,reveal,6)
     B(u,.134,7.743,.526,.069,.496,rim,18)
     if(a===90||a===180){
      B(u,.067,.975,.604,.151,4.813,metal,6)
      B(u,.147,1.004,.533,.051,4.748,pane,3,.22)
      B(u,.167,4.145,.531,.056,.075,metal,6)
      B(u,.115,.902,.787,.287,.109,dress,6)
      B(u,.115,5.883,.833,.273,.115,dress,6)
     }
    }
   })
  }
  // Courtyard, eastern stair wing and the lower attached ranges.
  range(-18.547,-11.882,1.079,9.391,4.336)
  range(-12.071,1.247,4.676,9.467,4.152)
  frame(-5.417,4.676,180,()=>{
   for(let j=-2;j<=2;j++)light(j*2.487,0,j?.938:.14,1.73,j?1.896:2.856,6-j,!j)
   B(0,.343,3.227,13.359,.742,.168,reveal,6)
   B(0,.37,3.387,13.377,.786,.155,dress,6)
   B(0,.407,3.164,1.098,.215,.067,0xffeec9,4)
  })
  frame(-18.547,5.178,90,()=>{for(const s of pair)light(s*1.765,0,.884,2.039,2.012,s+1)})
  frame(-11.882,2.835,-90,()=>light(0,0,.884,2.024,2.012,2))
  range(-1.592,3.051,-18.934,-9.314,4.278)
  range(2.809,6.551,-18.996,-15.223,4.316)
  light(.729,-9.314,.839,3.438,2.146,7)
  light(4.791,-15.223,.839,2.277,2.146,4)
  frame(2.476,-18.934,180,()=>{
   for(let k=-1;k<=1;k++)light(k*2.557,k<0?.062:0,.878,1.882,2.116,3-k)
  })
  frame(6.551,-17.109,-90,()=>light(0,0,.876,2.197,2.143,4))
  frame(3.051,-12.217,-90,()=>{for(const s of pair)light(1.433*s,0,.89,1.803,2.081,7+s)})
  range(.442,9.942,4.923,14.106,7.168)
  range(5.017,13.569,1.568,5.301,5.959)
  range(8.464,15.392,-8.697,5.393,7.181)
  range(9.59,19.846,4.812,15.252,7.203)
  bays(5.337,14.106,0,8.226,3)
  bays(14.698,15.252,0,9.809,3)
  bays(19.846,10.017,-90,9.912,3,2)
  bays(15.392,-1.899,-90,12.991,4,1,true)
  bays(11.921,-8.697,180,6.064,2)
  bays(8.464,-3.578,90,9.454,3,2)
  bays(2.966,4.923,180,3.817,1)
  bays(17.614,4.812,180,3.766,1)
  frame(5.017,3.232,90,()=>light(0,0,.893,2.233,2.015,6))
  hip(14.716,10.031,9.579,9.852,7.26,.694)
  for(let i=0;i<7;i++)B(12.332,-6.827+i*1.342,7.232,4.147,.506,.237,0xa6a296,6)
  condenser(6.917,9.834,7.224,2,1.666)
  function link(x,z,w,d,piers,h){
   B(x,z,h-.528,w,d,.509,dress,6)
   B(x,z,h-.069,w+.142,d+.152,.099,cill,6)
   B(x,z,h+.028,w-.12,d-.116,.087,0x8f887e,49)
   for(const s of pair){
    B(x,z+s*(d*.5-.056),h-.575,w+.041,.236,.133,reveal,6)
    B(x+s*(w*.5-.087),z,h-.576,.264,d-.126,.139,reveal,6)
   }
   for(const [u,v] of piers)pier(u,v,h-.515)
  }
  link(-20.052,5.158,3.066,8.422,[[-21.111,4.948],[-21.091,8.84]],4.244)
  link(5.814,-4.149,5.725,11.275,[[3.317,-8.416],[3.317,-3.419],[3.317,1.013]],4.226)
  link(4.604,-12.522,3.057,5.534,[[5.781,-14.852]],4.271)
  // Both faces of the bow use chord widths. The posts belong on the
  // joints, not in front of the sashes. The west return shares the first.
  const bend=(angle,f)=>frame(-1.536,1.082,90+angle,f)
  const h=3.703,inner=10.386*cos(5*D),outer=17.194*cos(5*D)
  const width=2*17.194*sin(5*D),inside=2*10.386*sin(5*D)
  for(let i=0;i<=9;i++)bend(10*i,()=>{
   pier(0,19.46,h,.513)
   B(0,18.524,3.483,.39,2.791,.139,cill,6)
   B(0,18.538,3.578,.448,2.902,.14,dress,6)
   if(i>0&&i<9){
    B(0,10.376,.461,.248,.282,3.204,dress,12)
    B(0,17.154,.541,.267,.228,3.119,dress,12)
   }
  })
  for(let i=0;i<9;i++)bend(5+10*i,()=>{
   const entry=i===4
   B(0,(inner+outer)*.5+.088,0,width+.063,outer-inner-.176,h,ash,12)
   B(0,inner+.171,0,inside+.031,.342,h,ash,12)
   B(0,inner-.031,0,inside+.034,.167,.511,shoe,12)
   B(0,10.137,3.688,1.788,.317,.285,reveal,6)
   B(0,10.137,3.974,1.801,.513,.253,dress,6)
   B(0,10.137,4.222,1.789,.329,.11,cill,6)
   B(0,10.137,4.329,1.784,.207,.173,dress,6)
   B(0,17.189,4.338,3.013,.116,.124,cill,6)
   frame(0,inner,180,()=>light(0,0,.828,inside-.424,2.192,i+241))
   if(entry){
    light(0,outer,.143,width-.54,2.775,8,true)
    for(const s of pair)B((width*.5-.111)*s,outer+.062,0,.226,.184,.59,shoe,12)
   }else{
    B(0,outer+.033,0,width+.049,.135,.571,shoe,12)
    light(0,outer,.785,width-.491,2.113,i+92)
   }
   B(0,outer+.091,3.048,width-.323,.31,.156,dress,6)
   B(0,outer+.082,3.187,width+.009,.217,.069,reveal,6)
   cover(0,(inner+outer)*.5,width+.047,outer-inner,0,.513)
   if(i%2===0){
    B(0,18.426,3.614,1.115,.312,.114,rim,6)
    B(0,18.426,3.572,.976,.247,.046,0xffeac3,4)
    B(0,14.627,4.32,1.071,.864,.371,0xa9a79e,19)
    B(0,14.627,4.683,1.117,.908,.074,dress,6)
    B(0,14.627,4.755,.898,.612,.038,0x6e6e69,18)
   }
  })
  // Eaves use twice as many chords as the glazing. A narrow raised
  // coping and inset weathering strip continue round the planted side.
  for(let i=0;i<18;i++)bend(2.5+5*i,()=>{
   const q=i%2*.003
   B(0,15.059,3.683+q,1.748,9.657,.628,0xb4a592,6)
   B(0,15.053,4.305+q,1.748,9.639,.04,0x8c837a,49)
   B(0,19.922,3.724,1.749,.361,.169,reveal,6)
   B(0,19.922,3.892,1.76,.458,.221,dress,6)
   B(0,19.922,4.109,1.765,.581,.122,0xfff2d7,6)
   B(0,19.922,4.228,1.759,.412,.105,cill,6)
   B(0,19.922,4.325,1.747,.272,.174,dress,6)
   if(i%2===0)B(0,15.032,4.333,.063,9.439,.07,0xb6a995,6)
  })
  bend(45,()=>{
   for(const s of pair)for(const j of [1,2])B(s*j*1.419,20.104,3.898,.149,.658,.469,rim,6)
   B(0,20.398,3.704,6.957,.226,.799,0xc1a675,6)
   board(0,20.459,3.742,'综合保障楼',6.819,.717,bronze,glow)
  })
 })
 place('guest',821.447,1070.081,0,[821.447,1092.865,821.447,1074.985],()=>{
  // The narrow central portico is recessed only at street level. On
  // the opposite side, two masonry balconies look north over Moon Lake.
  const lime=0xdcd9cd,dress=0xe7e4d9,cornice=0xcbc8bf,bead=0xa59d91
  const stem=0x756960,ironwork=0x393839,sash=0x365364,cap=0x575855
  const point=(x,v,y)=>{const [a,b]=dot(x,v);return [a,y+Y,b]}
  function panel(pts,c){face(pts,[bb,0,aa],c,6)}
  function base(x,u,v,w,h){
   const z=(v+u)*.5,d=v-u
   B(x,z,.235,w,d,h-.235,lime,12)
   B(x,z,0,w+.055,d+.067,.329,stem,12)
   B(x,z,.309,w+.107,d+.126,.082,bead,6)
   cover(x,z,w+.09,d+.09)
  }
  base(0,-5.806,4.105,5.639,9.055)
  B(0,4.953,2.947,5.647,1.723,6.113,lime,12)
  for(const s of pair){
   base(6.86*s,-5.71,5.682,8.109,9.015)
   base(13.94*s,-6.248,6.248,6.288,9.298)
   for(const t of pair)base(13.94*s,6.54*t-.317,6.54*t+.317,4.911,9.329)
  }
  function band(x,v,w,h){
   // The stringcourse wraps all the returns above the ground-floor lights.
   for(const [y,b,d,c] of [[2.825,.143,.261,cornice],[2.96,.108,.405,dress],[3.054,.107,.285,bead],
    [h-.46,.155,.285,cornice],[h-.327,.269,.474,dress],[h-.096,.134,.593,bead]])
    B(x,v+.097,y,w+d-.107,d,b,c,6)
  }
  function pier(x,v,h,w=.445,y=0){
   B(x,v,y,w,.353,h-y-.19,dress,12)
   if(!y)B(x,v,0,w+.062,.402,.346,stem,6)
   B(x,v+.047,h-.643,w+.111,.433,.333,cornice,12)
   B(x,v+.088,h-.338,w+.195,.514,.214,dress,6)
  }
  function windowPair(x,v,w,arch=false,ground=true){
   // Two separate double sashes share a deep charcoal spandrel. Narrow
   // mullions continue down its face to link the upper floors.
   B(x,v+.058,3.228,w+.073,.153,4.934,0x484140,6)
   B(x,v+.133,3.141,.098,.225,5.041,cornice,6)
   B(x,v+.114,3.165,w+.219,.299,.121,dress,6)
   B(x,v+.133,8.105,w+.279,.385,.178,dress,6)
   B(x,v+.131,8.234,w+.416,.441,.093,cornice,6)
   if(ground){
    B(x,v+.056,.366,w+.022,.127,1.954,ironwork,6)
    B(x,v+.114,.318,w+.184,.345,.113,bead,6)
    B(x,v+.12,.401,.102,.241,1.989,dress,6)
    if(!arch)B(x,v+.119,2.343,w+.23,.31,.121,cornice,6)
   }
   const width=w*.5-.073
   for(const t of pair){
    const u=x+t*w*.25
    B(x+t*(.5*w+.073),v+.043,3.156,.147,.377,5.039,dress,6)
    for(let k=ground?0:1;k<3;k++){
     const y=[.426,3.328,5.847][k],h=[1.921,1.943,2.226][k]
     const q=noise(u,v,k),value=q<.61?.116+.453*q:.574+.319*q
     B(u,v+.098,y,width,.146,h,tint(sash,.789+.356*q),55,value)
     const left=u-width*.5,right=u+width*.5,height=y+h*.348
     panel([point(left,v+.188,height),point(right,v+.188,height),
      point(right,v+.188,height+.031),point(left,v+.188,height+.031)],ironwork)
    }
    for(const dx of [-.262,.262]){
     const a=u+dx*width,b=a+.032
     panel([point(a,v+.143,5.271),point(b,v+.143,5.271),point(b,v+.143,5.848),point(a,v+.143,5.848)],0x28262a)
    }
    if(!arch)continue
    // Two shallow segmental arches spring from the same limestone pier.
    const spring=2.314
    const apex=t=>spring+.276*(1-t*t)
    const p=(t,y,d)=>point(u+t*width*.5,v+d,y)
    for(let j=-3;j<3;j++){
     const a=j/3,b=(j+1)/3
     panel([p(a,spring-.011,.178),p(b,spring-.011,.178),p(b,apex(b),.178),p(a,apex(a),.178)],0x263941)
     panel([p(a,apex(a),.234),p(b,apex(b),.234),p(b,apex(b)+.134,.234),p(a,apex(a)+.134,.234)],dress)
    }
    B(u,v+.178,2.533,.132,.189,.237,cornice,6)
   }
  }
  function wingLights(){
   for(const s of pair){
    const x=s*13.94
    band(6.859*s,5.693,8.086,9.034)
    for(let j=0;j<3;j++)windowPair(s*(4.087+j*2.687),5.695,1.994)
    for(const k of [5.396,8.131,10.896])pier(s*k,5.782,9.032)
    windowPair(x,6.879,2.886,true)
    band(x,6.886,5.022,9.354)
    for(const t of pair){
     pier(x+t*2.241,6.894,9.365,.469)
     pier(x+t*2.758,6.271,9.293,.488)
     for(const y of [2.94,9.172])B(x+t*2.555,6.491,y,.586,1.046,.13,cornice,6)
    }
   }
  }
  function portico(){
   for(const s of pair){
    windowPair(s*1.387,5.831,1.99,false,false)
    pier(s*2.715,5.977,9.072,.485,2.826)
    B(s*2.658,5.119,0,.458,2.212,2.916,cornice,12)
    pier(s*2.716,6.084,3.093,.529)
    B(s*1.478,5.415,2.712,.254,.263,.056,0xf8e1b3,4,.712)
   }
   pier(0,5.947,9.07,.429,3.015)
   B(0,5.066,2.772,5.951,2.227,.292,cornice,6)
   B(0,5.075,2.762,5.316,2.037,.076,0xb5b1a8,6)
   band(0,5.871,5.808,9.061)
   // A solid landing continues under the recessed lights to the threshold.
   B(0,5.399,0,5.522,2.835,.304,0xb9b2a9,12,-.668)
   for(let i=0;i<2;i++){
    const y=.216-i*.081,z=7.46905-(1.5-i)*.33
    B(0,z,0,5.647+.182*i,.33,y,0xa29e97,12,-.668)
    B(0,z+.105,y-.036,5.659+.17*i,.12,.039,0xd8d6ca,6)
   }
   B(0,6.742,.271,5.55,.146,.036,dress,6)
   B(0,4.166,.283,3.519,.188,2.438,ironwork,6)
   B(0,4.335,.306,3.282,.199,.032,0x7f766d,6)
   for(let j=-1.5;j<2;j++){
    const x=j*.815
    B(x,4.265,.343,.774,.093,2.29,0x2d4655,15,.712)
   }
   for(let i=-2;i<=2;i++)B(i*.815,4.306,.317,.052,.074,2.349,ironwork,6)
   for(const y of [.336,1.08,2.379])B(0,4.311,y,3.3,.077,.061,0x514a42,6)
   for(const s of pair){
    const x=s*.157
    for(const y of [1.005,1.579])B(x,4.369,y,.043,.139,.037,0xa7987b,6)
    B(x,4.438,.951,.047,.046,.735,0xc6b082,6)
   }
   B(1.968,4.193,1.271,.186,.188,.355,0x564e44,6)
   B(1.968,4.288,1.437,.136,.012,.117,0x708e8c,6)
   B(1.968,4.288,1.331,.075,.013,.044,0xaaa99f,6)
  }
  function loggia(){
   for(const s of pair){
    pier(s*2.731,5.899,9.073,.402)
    B(s*1.185,5.871,.417,1.964,.171,2.019,sash,55,.241)
   }
   B(0,5.998,2.932,5.615,.553,.168,dress,6)
   for(const y of [3.056,5.735]){
    B(0,6.447,y,5.359,1.446,.211,cornice,6)
    B(0,5.848,y+.206,4.968,.125,2.403,ironwork,6)
    for(let i=-1;i<=1;i++)panes(1.606*i,5.888,y+.219,1.498,2.387,sash,55,y+i)
    for(const s of pair){
     B(2.358*s,6.334,y+.206,.264,1.277,.832,dress,12)
     B(2.329*s,6.952,y+.184,.353,.371,2.504,lime,12)
    }
    B(0,7.075,y+.195,4.889,.247,.738,lime,12)
    B(0,7.076,y+.922,4.923,.351,.126,dress,6)
    B(0,7.098,y+1.048,4.919,.112,.043,cap,6)
   }
   B(0,6.415,8.401,5.632,1.569,.596,cornice,12)
   B(0,6.407,8.877,5.829,1.767,.182,dress,6)
   B(0,6.414,9.048,5.857,1.816,.116,bead,6)
  }
  function symbol(x,v,y,h){
   // Opposite arcs of blue enamel, folded along the centre seam.
   const edges=[[-.304,.312],[-.318,.201],[-.318,.128],[-.315,.088],
    [-.283,.074],[-.228,.073],[-.134,.078],[-.041,.103],[-.05,.05]]
   for(const s of pair){
    const p=(u,k)=>point(x+s*u*h,v,y+s*(8-k)*h/16)
    for(let i=0;i<8;i++){
     const [a,b]=edges[i],[c,d]=edges[i+1]
     panel([p(c,i+1),p(d,i+1),p(b,i),p(a,i)],s>0?0x2457a3:0x193d79)
    }
   }
  }
  function gable(north){
   const w=north?2.431:2.683,v=north?7.169:6.244
   const z=north?4.396:3.849,h=north?1.426:1.678,b=north?9.138:9.048
   const peak=u=>b+h*sqrt(1-.913*(u/w)**2)
   // Segmental head with a real return, lower stone drip and slate cap.
   // Each arch is horizontal in depth and pitched along the tangent.
   const low=b-.124
   for(let i=-7;i<7;i++){
    const u=w*i/7,r=w*(i+1)/7,a=peak(u),j=peak(r)
    const pts=l=>[point(u,l,low),point(r,l,low),point(r,l,j),point(u,l,a)]
    panel(pts(v),dress)
    face(pts(z).reverse(),[-bb,0,-aa],cornice,6)
    const pitch=atan2(j-a,r-u),len=hypot(j-a,r-u)
    B((u+r)*.5,(z+v)*.5,(a+j)*.5-.035,len+.024,v-z+.109,.139,0x4f565f,overheadSteel,pitch)
    B((u+r)*.5,v+.038,(a+j)*.5-.17,len+.044,.262,.167,cornice,overheadSteel,pitch)
   }
   B(0,v,b-.167,2*w+.236,.323,.231,cornice,6)
   for(const s of pair)B(w*s,(z+v)*.5,b-.141,.254,v-z+.323,peak(w)-b+.242,dress,12)
   const y=b+.723
   fanRim(0,y,.439,.066,v+.074,.189,bead,14,PI)
   for(let i=-3;i<=3;i++){
    const r=.427*sqrt(1-(i/3.56)**2)
    B(0,v+.035,y+.119*i-.0599,2*r,.086,.121,north?ironwork:dress,6)
   }
   if(!north)symbol(0,v+.092,y,.631)
  }
  function flank(east){
   band(0,0,12.538,9.332)
   const x=.793
   B(x,.059,3.191,1.012,.116,5.203,0x514d45,6)
   for(let j=0;j<2;j++){
    const y=3.297+2.596*j
    B(x,.112,y,.887,.117,2.422,0x324653,55,j?.357:.145)
    B(x,.148,y-.124,1.133,.247,.119,cornice,6)
   }
   for(const s of pair){
    pier(5.916*s,.044,9.31,.536)
    B(s*5.463,.063,.206,.089,.126,8.822,0x8b8580,6)
   }
   if(east){
    symbol(3.389,.036,7.827,.894)
    line(4,1.436,(u,d,i)=>B(u,.052,6.894,.454,.072,.461,0xfff8e8,16,letterSlot('SCMS'[i])),3.389)
   }
  }
  for(const s of pair){
   frame(0,0,s>0?0:180,()=>{
    wingLights()
    if(s>0)portico()
    else loggia()
    gable(s<0)
   })
   frame(s*17.084,0,-90*s,()=>flank(s>0))
  }
  // One low blue-grey hip roof, with a clipped ridge. Overlapping tile
  // courses on all four sides meet beneath the same four diagonal caps.
  const X0=17.054,Z0=6.164,X1=14.369,Z1=3.479,y=9.148,rise=1.488
  B(0,0,8.921,34.176,12.178,.275,0x51565b,6)
  for(let j=0;j<10;j++){
   const t=(j+.5)*.1,depth=(X0-X1)*.1,w=X0-depth*j,d=Z0-depth*j
   const tone=tint(0x444c5a,.921+.094*noise(t,7.53))
   for(const s of pair){
    B(0,s*(d-depth*.5),y+t*rise-.137,2*w,depth+.039,.191,tone,13)
    B(s*(w-depth*.5),0,y+t*rise-.149,depth+.038,2*(d-depth)+.061,.206,tone,13,1)
   }
  }
  B(0,0,y+rise-.117,X1*2,Z1*2,.127,0x444b56,13)
  for(const s of pair){
   B(X1*s,0,y+rise-.091,.148,Z1*2+.163,.193,cap,6)
   B(0,Z1*s,y+rise-.076,X1*2+.139,.159,.199,cap,6)
   for(const t of pair)
    overheadBar(s*X0,t*Z0,y+.067,s*X1,t*Z1,y+rise+.062,.167,0x575d68)
  }
 })
 // 西南老生活园区。五对合楼共用楼板和两处门厅，16 至 19 号楼顺街转角。
 const homes=[
  [1,434.393,875.62,0,41.23,10.78,10],[2,442.214,840.246,180,41.23,10.78,10],
  [3,394.567,813.535,180,41.23,10.78,10],[4,398.417,844.578,0,24.09,14.45,4],
  [5,351.612,795.005,0,34.17,8.042,9],[7,311.666,761.171,180,29.52,8.042,9],
  [9,288.805,793.489,0,29.52,8.042,9],[11,267.147,824.364,0,29.52,8.042,9],
  [13,249.123,856.369,0,29.52,8.042,9],[15,311.743,856.56,29.366,39.52,10.74,10],
  [16,359.674,884.765,29.366,36.47,10.487,7],[17,402.267,909.31,29.366,36.47,10.487,7],
  [18,302.642,891.021,29.366,36.47,10.487,7],[19,344.995,914.604,29.366,36.47,10.487,7]
 ]
 // Double entrance on the early high-rise blocks. The centre of each
 // landing remains in the surveyed recess. Return both jambs to the
 // rear wall, and suspend the glass canopy clear of the footway.
 function villageVestibule(id,d,offset=0){
  const narrow=offset!==0
  frame(offset,-d*.5-(narrow?.742:0),180,()=>{
   const frame=0x3a4040,chrome=0xacaeaa,travertine=0xdfcebb,slate=0x695d58
   const z=id===2?2.012:2.371,w=narrow?4.866:6.154
   const stair=narrow?4.926:5.951,jamb=narrow?2.194:2.682
   const leaf=narrow?.781:1.033,pier=narrow?.374:.383
   B(0,-.371,.015,2*jamb+.124,1.592,3.332,0x867466,12)
   B(0,-.286,3.027,stair+.038,1.766,.405,travertine,12)
   B(0,.614,3.078,stair+.044,.092,.087,slate,6)
   B(0,-.223,.018,.633,1.876,3.313,0xb49982,12)
   B(0,.718,.128,.659,.071,.471,0x726259,6)
   for(const s of pair){
    const x=(pier+leaf)*s
    B(s*jamb,-.234,.019,.513,1.861,3.298,travertine,12)
    B(s*jamb,-.228,.048,.571,1.907,.507,slate,12)
    B(s*jamb,.732,1.153,.358,.079,.616,0x454144,6)
    B(s*jamb,.781,1.197,.309,.027,.529,0xece3d1,6)
    B(s*jamb,.799,1.638,.303,.018,.084,s>0?0x995541:0x375771,6)
    for(let i=0;i<4;i++)B(s*jamb,.798,1.331+i*.068,.214-.017*(i%2),.011,.016,0x877b6f,6)
    B(x,.464,.233,2*leaf+.152,.12,2.807,frame)
    B(x,.541,.346,2*leaf-.029,.063,2.203,0x3d555b,15,.692+.093*s)
    B(x,.549,2.646,2*leaf-.033,.056,.296,0x37464b,14,.238)
    for(const j of [-1,0,1])B(x+j*leaf,.587,.254,j===0?.065:.083,.094,2.752,frame,6)
    for(const a of [.265,2.549,2.95])B(x,.599,a,2*leaf+.086,.097,.089,frame,6)
    B(x,.591,1.305,2*leaf-.028,.037,.094,0x844d3d,6)
    for(const j of pair){
     const u=x+j*.124
     for(const y of [1.082,1.678])B(u,.652,y,.032,.169,.043,chrome)
     B(u,.732,1.036,.042,.045,.736,chrome)
     if(s<0){
      const a=x+j*leaf*.519
      B(a,.591,1.524,.412,.047,.582,0xf3e9dd,6)
      B(a,.616,2.014,.386,.019,.071,0xb04239,6)
      for(let k=0;k<5;k++)B(a,.619,1.609+.075*k,.301-.033*(k%3),.011,.021,slate)
     }else B(x+j*leaf*.593,.617,2.474,.316,.094,.069,chrome,6)
    }
   }
   // Centre plate and reader. Keep the numeral on the entrance itself.
   for(let k=0;k<4;k++){
    const a=k*PI*.25
    B(0,.766,2.602,.277,.11,.661,0x403b38,overheadSteel,a)
   }
   lettering(0,.838,2.939,String(id),id>9?.487:.326,id>9?.292:.417,0xfff4d8,false,true,true)
   B(0,.753,1.14,.185,.074,.288,frame)
   B(0,.793,1.288,.126,.023,.073,0x77c8b0,4)
   B(0,.796,1.191,.104,.022,.023,chrome)
   // A light steel grid above the two door pairs. The leading
   // edge of No. 2 pulls back from the carriageway.
   const start=.492,run=z-start
   B(0,start+run*.5,3.482,w,run,.044,0x718686,45)
   for(const a of [start,z])B(0,a,3.349,w+.174,.136,.192,frame,6)
   B(0,z+.071,3.487,w+.188,.043,.033,chrome,6)
   B(0,start+.487*run,3.404,w,.068,.086,0x687676,6)
   for(let i=-3;i<=3;i++)B(i*w/6,start+run*.5,3.337,.086,run+.171,.147,frame,6)
   for(const s of pair){
    const x=s*(w*.5-.038)
    const depth=narrow?.361:.163
    B(x,.634-depth*.5,3.516,.157,depth,1.23,frame,6)
    if(narrow||id===2||id===3){
     // Tie the stays to the tower jambs or the balcony beam.
     for(const y of [3.592,4.553]){
      B(x,.379,y,.202,.478,.129,frame,6)
      B(x,.644,y+.033,.077,.048,.065,chrome,6)
     }
    }
    overheadBar(x,.577,4.649,x,z-.036,3.509,.047,0x5a6668,jwTube)
    B(x,z-.044,3.495,.106,.112,.127,slate,6)
    B((pier+leaf+.045)*s,start+.487*run,3.345,.76,.216,.065,frame)
    B((pier+leaf+.045)*s,start+.487*run,3.331,.711,.167,.028,0xffeabc,4)
   }
   // Turn the lower tread around each side of the door. Both tiers fit
   // the old top step, so a lateral approach gets the same two rises.
   const lip=.323,lower=1.936,upper=1.571
   for(const j of [0,1]){
    const end=j?upper:lower,h=j?.237:.152,base=j?.152:-.011
    const start=-.043,width=stair-(j?lip*2:0)
    B(0,(start+end)/2,base,width,end-start,h-base,pave,12,-11)
    B(0,end-.002,h-.037,width+.007,.037,.034,0xf0e5d5,6)
    for(const v of [.065,.115])B(0,end-v,h-.002,width-.084,.018,.006,0x8c8277,6)
    for(const side of pair){
     const span=end-.771
     B(side*(width/2-.002),end-span*.5-.021,h-.037,.033,span,.034,0xf0e5d5,6)
     B(side*(width/2-.078),end-span*.5-.153,h-.002,.018,span-.149,.006,0x8c8277,6)
    }
   }
  })
 }
 // Old student residence No. 1, viewed from the street at 14:40–14:55
 // in the summer walk. Two groups of five inset balconies, one stack
 // of ventilation grilles per group, with paired condensers at the east.
 function firstResidence(w,d,n,b,f,h){
  const r=w*.5,s=d*.5,k=12.158,span=2*k/10,q=s-1.106,edge=r-k
  const skin=0xd9c5b0,stone=0xe7daca,trim=0xb39a88,shade=0x827770
  const low=0x745c57,shoe=0x534b48,iv=0xe9ddcd,dull=0x9c8e82
  const column=0xbaa18e,grille=0x4b5053,second=b+f,upper=h-2*f
  const level=j=>j===0?0:b+(j-1)*f
  function massAt(x,z,W,L){
   B(x,z,0,W,L,b,low,12)
   B(x,z,.031,W+.096,L+.098,.583,shoe,12)
   B(x,z,b,W,L,h-b,skin,12)
  }
  // Preserve the tucked-in ground floor between the projecting wings.
  cover(0,0,w+.38,2*q+.38)
  massAt(0,0,k*2,2*q)
  for(const t of pair){
   const x=t*(r+k)*.5
   cover(x,0,edge+.38,d+.38)
   // The end walls step inward at the centre between two slit windows.
   if(t>0)massAt(x-t*.287,0,edge-.574,d)
   else{
    // The western stack has an inset service balcony between the two
    // window columns instead of condensers hung out over the window.
    const half=1.057,cut=1.161
    massAt(x+.287,-cut*.5,edge-.574,d-cut)
    for(const a of pair){
     const side=edge*.5-half-(a<0?.574:0)
     massAt(x+a*(half+side*.5),s-cut*.5,side,cut)
    }
    B(x,s-cut*.5,0,2*half,cut,b,low,12)
    B(x,s-.213,.041,2*half,.538,.579,shoe,12)
    casement(x,s,.759,1.497,4,true)
   }
   for(const a of pair)massAt(t*(r-.287),a*(s+.518)*.5,.574,s-.518)
   B(t*(r-.543),0,.042,.076,1.061,h-.042,dull,12)
   frame(t*r,0,-90*t,()=>{
    for(const a of pair){
     B(a*2.949,.061,.748,1.334,.116,2.048,0x394650,51,-.773)
     B(a*2.949,.073,2.747,1.486,.187,.239,stone,6)
     B(a*2.949,.106,.652,1.516,.229,.112,dull,6)
     for(let j=1;j<n;j++){
      const u=a*1.538,y=level(j)
      B(u,.008,y+.683,.515,.056,1.33,0x534f4d,6)
      B(u,.032,y+.749,.385,.031,1.171,0x38464c,3,noise(a,t,j)*.43)
      if((j+a+t)%3===0){
       B(u,.107,y+.694,.457,.197,.057,0x999f9a,6)
       B(u,.174,y+.735,.408,.045,.382,0x495359,3,.128)
      }
      B(a*2.951,.006,y-.029,4.87,.044,.041,0x9e8c7e)
     }
    }
   })
  }
  function casement(x,z,y,w,key,protectedSill=false){
   const o=noise(x*31,y,key)
   // Existing dormitory shader supplies the sliding lights and bars.
   B(x,z+.013,y-.042,w+.105,.139,2.049,0x574f49,6)
   B(x,z+.083,y,w,.045,1.946,tint(0x43545e,.92+.117*o),51,protectedSill?-.128-.863*o:o)
   if(protectedSill){
    B(x,z+.166,y-.159,w+.269,.293,.154,dull,6)
    B(x,z+.136,y+1.947,w+.213,.215,.199,stone,6)
    B(x,z+.124,y+1.325,w+.007,.057,.04,grille,6)
   }
  }
  function sideStack(t,back){
   const x=(k+edge*.5)*t
   B(x,s+.037,b-.334,edge+.109,.296,.294,stone,6)
   B(x,s+.159,b-.113,edge+.148,.276,.116,shade,6)
   B(t*(r-.263),s+.043,b,.441,.24,h-b,skin,12)
   const recessed=t<0&&!back
   if(recessed){
    for(let j=1;j<n;j++){
     const y=level(j)
     B(x,s-.533,y,2.117,1.489,.217,stone,6)
     B(x,s-1.137,y+.314,1.962,.067,2.451,0xab9982,12)
     B(x-.573,s-1.049,y+.385,.682,.136,1.717,0x42525a,55,noise(x,j))
     B(x,s+.015,y+.305,2.149,.048,.677,grille,52)
     B(x,s+.027,y+.977,2.193,.084,.069,grille,6)
     if(j%2)B(x+.529,s-.878,y+.497,.876,.414,.673,0xb8b6ae,19)
    }
   }else{
    B(x,s+.063,b,.79,.37,h-b,trim,12)
    B(x,s+.232,b,.444,.161,h-b,0xb29885,12)
   }
   for(const a of pair){
    const u=x+t*a*(recessed?2.376:1.969)
    casement(u,s,.759,recessed?1.797:2.117,t+a,true)
    for(let j=1;j<n;j++){
     const y=level(j)
     casement(u,s,y+.612,recessed?1.781:2.08,j)
     if(!recessed&&!back&&a===1){
      B(u,s+.127,y+.591,2.091,.056,.579,grille,52,.671)
      B(u,s+.163,y+1.154,2.186,.098,.058,grille,6)
     }
    }
   }
   // A stacked pair shares each short support bracket and drain line.
   if(recessed||back&&t>0)return
   const u=x-t*.741
   B(x-t*.11,s+.335,b+.067,.052,.057,h-b-.471,0x897a73)
   for(let j=1;j<n;j++){
    const y=level(j)+.535
    for(let a=0;a<2;a++){
     const yy=y+a*.782
     B(u,s+.244,yy-.078,.929,.632,.081,0x6f6b64,6)
     B(u,s+.342,yy,.783,.444,.582,a?0xc5c1b9:0xb8b7b1,19)
    }
    if(j<=6){
     overheadBar(u+.387*t,s+.399,y+.153,u+.668*t,s+.418,y+.561,.037,0x827c72,jwTube)
     overheadBar(u+.668*t,s+.418,y+.561,u+.734*t,s+.271,y+.924,.037,0x827c72,jwTube)
    }
   }
  }
  function crown(x,w,a){
   B(x,0,h+.098,w,d+.257,a,skin,12)
   B(x,0,h+a-.306,w+.244,d+.483,.161,shade,6)
   B(x,0,h+a-.164,w+.369,d+.668,.187,stone,6)
   B(x,0,h+a+.023,w+.467,d+.737,.168,0x897f78,6)
   B(x,0,h+a+.177,w+.157,d+.439,.134,0xaba096,49)
   for(const t of pair){
    const z=t*(s+.241)
    B(x,z,h+a-.677,w-.841,.273,.084,dull,6)
    B(x,z,h+.222,w*.642,.284,.113,iv,6)
    line(8,w-.904,u=>B(x+u,z,h+a-.613,.118,.193,.389,trim,6))
   }
  }
  function gallery(back){
   // Deep shade falls on the rear window plane; the narrow privacy
   // walls run back to it, leaving the centre of each balcony open.
   B(0,q+.048,b-.336,k*2,.16,h-b+.304,0x77695c,12)
   B(0,q+.076,.552,k*2,.196,.093,0x9e8675,6)
   B(0,q+.543,b-.328,k*2+.135,1.393,.336,0x94857b,6)
   B(0,s+.118,b-.318,k*2,.268,.257,stone,6)
   B(0,s+.258,b-.117,k*2,.192,.128,shade,6)
   // The underside is recessed behind the drip. Its three long stone
   // courses remain visible from the sheltered walk below.
   B(0,s+.184,b-.371,k*2,.105,.064,0x72645e,6)
   B(0,q+.341,b-.362,k*2,.274,.057,0xb0a090,6)
   B(0,q+.698,b-.351,k*2,.16,.032,shade,6)
   for(let j=0;j<=10;j++){
    const x=(j-5)*span,a=j%5,flue=a===1,wide=a===0||a===2
    const width=flue?.663:wide?.634:.306
    B(x,q+.694,b,width,1.485,h-b,wide?column:stone,12)
    if(wide){
     B(x,s+.337,b,width-.184,.299,h-b,skin,12)
     B(x,s+.462,b+.442,.112,.082,h-b-1.067,trim,6)
    }
    if(flue){
     if(!back){
      B(x,q+.083,.672,.411,.212,2.106,0x4c4440,6)
      for(let j=0;j<12;j++)B(x,q+.197,.724+j*.172,.365,.081,.057,0x8c7c6f,6)
     }
     B(x,s+.302,b,.311,.112,h-b,0x77685f,6)
     for(let i=1;i<n;i++){
      const y=level(i)+.606
      B(x,s+.364,y,.281,.036,2.137,0x474949,6)
      if(i<=4||!back&&i<=6)for(let l=0;l<10;l++)B(x,s+.384,y+.152+.201*l,.279,.071,.068,0x766d66,6)
     }
    }
    if(j===10)break
    const u=x+.5*span
    if(!back||abs(u)>3.041)casement(u,q+.045,.749,1.61,j,true)
    for(let i=1;i<n;i++){
     const y=level(i),p=noise(x,i,+back)
     // The short masonry cheek alternates with a slim steel guard.
     if(!back||j<2||j>7||i>n-3){
      B(u,q+.175,y+.203,span-.523,.101,2.561,tint(0x34434b,.903+.18*p),51,p)
      B(u,s+.057,y+.204,span-.089,.199,.461,0xe2d6c6,6)
      B(u,s+.097,y+.627,span-.131,.236,.073,dull,6)
      if(i<4||p>.814)B(u+.171,s+.091,y+.682,span-.231,.042,.421,grille,52,.683)
      if(p<.132){
       const side=j%2?1:-1,a=u+side*.27
       const cloth=p<.049?0xb9bab8:p<.102?0x83939e:0xb19689
       B(u,q+.839,y+2.295,span-.242,.041,.037,0x514d48)
       B(a,q+.839,y+1.201,.521,.086,1.136,cloth,6)
       B(a-.141,q+.891,y+1.234,.08,.032,1.019,tint(cloth,.863),6)
       B(a,q+.839,y+1.267,.522,.101,.053,tint(cloth,1.14),6)
      }
     }else B(u,s-.189,y+.204,span-.201,.196,2.888,0x4f5861,51,p)
    }
   }
   for(let i=1;i<n;i++){
    const y=level(i)
    B(0,q+.626,y,k*2,1.426,.223,stone,6)
    B(0,s+.157,y+1.069,k*2,.083,.061,grille,6)
    B(0,s+.087,y+1.127,k*2,.137,.032,0xb9b5ab,6)
   }
   for(const t of pair){
    sideStack(t,back)
    // Three bays on either side project beyond the dark base.
    const x=t*3.5*span,w=span*3
    for(let i=0;i<=3;i++){
     const u=x+span*(i-1.5)
     B(u,s+.424,b-.079,.422,.261,f+.31,low,12)
     B(u,s+.561,b+.153,.071,.034,f-.664,0x443636,6)
    }
    B(x,s+.281,second-.568,w+.346,.529,.273,0xbfb19f,6)
    for(let j=0;j<15;j++)B(x+span*(j-7)*.2,s+.521,second-.535,.331,.159,.224,iv,6)
    B(x,s+.125,second-.287,w+.569,1.03,.291,0xdbcdb8,6)
    B(x,s+.226,second-.004,w+.627,.942,.112,shade,6)
    B(x,s+.236,second+.097,w+.702,.967,.068,stone,6)
    B(x,s+.523,second+.171,w+.276,.058,.218,grille,52)
    B(x,s+.527,second+.376,w+.322,.083,.044,grille,6)
    // The hanging rods behind the entrance meet the real balcony beam.
    if(back)B(t*3.037,s+.353,b,.253,.492,1.413,trim,12)
   }
   B(0,s+.082,h-.513,k*2+.151,.878,.655,skin,12)
   B(0,s+.417,h-.537,k*2+.124,.208,.092,shade,6)
  }
  for(const t of pair)frame(0,0,t>0?0:180,()=>gallery(t<0))
  for(const t of pair){
   B(t*(r+.039),0,b-.341,.233,d+.148,.253,stone,6)
   B(t*(r+.107),0,b-.114,.249,d+.283,.113,shade,6)
  }
  for(const [y,g,dep,c] of [[upper-.204,.178,.561,shade],[upper-.042,.249,.679,stone],[upper+.207,.109,.759,0x97857c],[h-.338,.297,.832,stone],[h-.068,.143,.947,dull],[h+.073,.157,.718,0xb3a494]]){
   B(0,0,y,w+dep,d+dep,g,c,6)
  }
  B(0,0,h+.209,w-.118,d-.178,.106,0x958f88,49)
  for(const t of pair){
   crown(t*(k+1.223),5.044,2.207)
   condenser(t*7.529,-1.397,h+.314,3,1.387)
  }
  crown(0,5.426,2.607)
  villageVestibule(1,d)
 }
 // Five long blocks with a stair tower and a distinct front door for
 // each half. Keep the original plinth and the surveyed apron per address.
 function pairedResidences(i,w,d,n,b,f,h){
  const dx=w/4,R=w/2,S=d/2,side=S-.677
  const face=0xd4a18b,stone=0xbe917b,trim=0xf2d9bd
  const ledge=0xe3cab2,base=0x886055,rail=0x584f4e
  const level=j=>j?b+(j-1)*f:0
  const skin={stone:face,base,trim,belt:0xcaac93,finish:11}
  mass(w,d-1.356,h,b,skin)
  function opening(x,y,w,H,j,shade,short=false){
   const sill=y-H/2,phase=.053+.933*noise(x,w,y+i)
   // At ground level, use the barred sash material plus an actual
   // projecting frame. Short guards upstairs have a separate cap rail.
   B(x,.121,sill,w,.16,H,tint(glass,.863+.28*phase),51,j?phase:-phase)
   B(x,.191,sill-.112,w+.154,.375,.116,ledge,6)
   B(x,.152,y+H/2,w+.144,.29,.088,shade,6)
   if(!j){
    for(const s of pair)B(x+s*(w/2+.024),.211,sill,.062,.22,H,rail,6)
    B(x,.277,sill+.536,w+.071,.066,.056,rail,6)
    B(x,.274,y+H/2-.038,w+.071,.066,.049,rail,6)
   }else if(short){
    B(x,.325,sill+.576,w+.055,.062,.055,rail,6)
    for(const s of [-1,0,1])B(x+s*(w/2-.021),.326,sill,.044,.05,.577,rail,6)
   }
  }
  function unit(x,y,k){
   B(x,.256,y,.812,.413,.565,0xe1ded1,19)
   B(x,.247,y-.066,.88,.489,.066,0x736a63,6)
   B(x-.406*k,.206,y+.093,.107,.18,.207,0xb3a797,6)
   overheadBar(x-.407*k,.193,y+.221,x-.591*k,.056,y+.611,.049,0xa4897e,jwTube)
  }
  for(const s of pair){
   const u=s*dx,id=i+((i===7?s>0:s<0)?1:0)
   frame(u,.322,0,()=>{
    mass(5.226,d+2.041,h+1.759,b,{...skin,stone:0xc39684,finish:12})
    B(0,0,.057,5.36,d+2.202,1.247,0x725248,12)
    if(i===5)B(0,-.322,h+1.71,1.527,1.258,.369,0x878685,6)
    for(const t of pair)frame(0,t*(d+2.041)/2,t>0?0:180,()=>{
     for(const k of pair){
      B(k*2.378,.087,.221,.483,.468,h+.715,0xb6846e,11)
      if(t>0)B(k*2.394,.347,.396,.103,.115,h-.877,0x907768,6)
      for(let j=t>0?0:1;j<n;j++)
       opening(k*1.075,level(j)+1.648,1.827,t>0?2.122:1.827,j,trim,j%2===0)
     }
     B(0,.093,h-.547,5.365,.388,.338,ledge,6)
    })
   })
   villageVestibule(id,d,u)
   for(const t of pair)frame(u,side*t,t>0?0:180,()=>{
    for(const k of pair){
     const x=k*((dx+2.348)*.5+.269)
     B(k*(dx-.644),.099,.103,.571,.514,h-.137,stone,11)
     for(let j=0;j<n;j++){
      const y=level(j)
      opening(x,y+1.635,2.163,1.741,j,0xac9083,j%3===2)
      if(j%2===1)unit(x-k*1.564,y+.916,k)
     }
    }
   })
   frame(s*R,0,-s*90,()=>{
    for(let j=0;j<n;j++)opening(s*.7,level(j)+1.729,.955,1.515,j,0xb99582)
   })
  }
 }
 // Southern residences. The block next to the arch has six loggias in
 // three pairs, a shallow vaulted stair window and a grey hipped roof.
 // Keep the high flat-roofed No. 15 separate from the seven-storey homes.
 function southernResidence(id,w,d,n,b,f,h){
  const high=id===15,r=w/2,s=d/2,L=high?12.158:12.427,bay=L/5,q=s-1.106
  const edge=r-L,main=h-f,second=b+f
  const skin=high?0xd4b29d:0xd2c1aa,iv=high?0xe9d6c2:0xe5d8c4
  const band=high?0xb39284:0xb59e89,low=high?0x865f56:0x795f5c,plinth=0x574949
  const dark=0x65564f,slate=0x464749,cap=0xb7ab9d,edgeGrey=0x8e837a
  const level=j=>j?b+(j-1)*f:0
  if(id===16){
   B(0,1.223,0,w+.153,d-4.482,b,0x906151,12)
   for(let s of pair)B(s*(w/2+2.713)*.5,0,0,w/2-2.713,d-2.061,b,0x906151,12)
   cover(0,0,w,d-.427)
   frame(0,-s,180,residence16)
  }else{
   B(0,0,0,2*L+.103,2*q+.156,b,low,12)
   B(0,0,.036,2*L+.142,2*q+.249,.468,plinth,12)
   cover(0,0,w+.38,2*q+.38)
   villageVestibule(id,d)
  }
  B(0,0,b,2*L,2*q,h-b,skin,12)
  // The side returns line up with the original walks. At the southeast
  // corner the guardhouse has its own projecting plinth and roof.
  for(const sign of pair){
   const x=sign*(r+L)*.5
   cover(x,0,edge+.38,d+.38)
   const step=id===19&&sign>0?.288:0,front=x-sign*step*.5
   B(front,0,0,edge-step,d+.149,b,low,12)
   B(front,0,.012,edge+.106-step,d+.274,.494,plinth,12)
   B(front,0,b-.297,edge+.179-step,d+.529,.319,iv,6)
   B(front,0,b,edge-step,d,.563,skin,12)
   B(x,0,b+.563,edge,d,h-b-.563,skin,12)
   frame(sign*r,0,-90*sign,()=>end(sign,step))
   frame(0,0,sign<0?180:0,()=>elevation(sign<0))
  }
  if(high)roofPlant()
  else hips()
  function sill(x,z,y,width,height,t,ground=false){
   const seed=noise(x*y,y+t,id)
   B(x,z+.047,y,width,.126,height,tint(0x536570,.873+.246*seed),ground?51:55,ground?-.046-.905*seed:seed)
   if(ground||y<8||width>2.42)B(x,z+.094,y-.097,width+.131,.258,.11,ground?cap:band,6)
  }
  // The centre stair slot on the gable ends in a shallow segmental arch,
  // visible from the street above the living-quarter gateway.
  function head(x,z,y,width,r,depth){
   for(let a=0;a<7;a++){
    const t=(a+.5)/7,w=width*sqrt(1-t*t)
    B(x,z,y+a*r/7,w,depth,r/7+.011,0x475461,3,.192)
    for(const side of pair)B(x+side*(w+.117)*.5,z+.046,y+a*r/7-.005,.183+width*t*t*.074,depth+.062,r/7+.071,iv,6)
   }
   B(x,z+.103,y+r-.026,.422,.264,.228,cap,6)
  }
  function end(sign,step){
   const span=d-.173
   B(0,-step+.053,b-.292,span,.176,.193,cap,6)
   B(0,-step+.024,.039,span+.342,.187,.437,plinth,12)
   B(0,.055,main-.117,d+.158,.274,.157,edgeGrey,6)
   B(0,.081,main+.017,d+.186,.307,.127,iv,6)
   if(high){
    B(0,.024,b,.973,.131,h-b,0xa78a77,12)
    for(let j=0;j<n;j++){
     for(const side of pair){
      const u=side*1.482
      sill(u,.012,level(j)+.934,.584,1.287,j,!j)
     }
    }
    return
   }
   B(0,.033,b,4.847,.193,h-b-.659,iv,12)
   B(0,.139,b,3.851,.266,h-b-1.307,band,12)
   for(const t of pair){
    B(t*2.18,.187,b,.476,.303,h-b-.658,skin,12)
    B(t*1.698,.217,b,.106,.313,h-b-1.086,cap,6)
   }
   for(let j=0;j<n-1;j++){
    const y=level(j)
    if(j===0){
     B(0,-step+.011,.071,3.713,.149,2.987,0x6c5b56,12)
     sill(0,-step+.048,1.177,1.431,1.528,id,true)
    }else{
     sill(0,.266,y+.421,2.834,2.101,j)
     B(0,.364,y+1.989,2.876,.06,.061,slate,6)
    }
   }
   const y=h-1.617
   B(0,.308,y-1.416,2.839,.185,1.431,0x444e55,3,.423)
   head(0,.304,y,2.838,.912,.189)
   for(const u of [-.923,0,.923])B(u,.412,y-1.429,.072,.072,abs(u)<.1?2.367:2.143,slate,6)
   B(0,.411,y-.037,2.84,.074,.081,slate,6)
   B(0,.192,h-.576,5.056,.557,.197,edgeGrey,6)
   B(0,.246,h-.389,5.166,.629,.157,iv,6)
  }
  function wingWindow(t,back){
   const c=t*(L+edge*.5),clear=id===19&&!back&&t>0
   const mid=h-(high?2:1)*f
   // Two vertical window stacks flank the balcony groups. Break the
   // inner pier at the service head and keep the entrance kerb clear.
   B(c,s+.017,b,.459,.357,h-b,band,12)
   B(c,s+.212,b,.083,.081,h-b-.213,edgeGrey,6)
   B(c,s+.166,mid-.273,edge+.281,.411,.238,edgeGrey,6)
   B(c,s+.236,mid-.077,edge+.344,.477,.194,iv,6)
   B(t*(r-.404),s+.062,clear?4.056:b,.612,.287,h-(clear?4.056:b),iv,12)
   for(const side of pair){
    const u=c+t*edge*(side>0?.203:-.224)
    for(let j=0;j<n;j++){
     const y=level(j),wide=high?2.022:1.865
     sill(u,s+(j?.012:.079),y+.726,wide,1.833,j+t,!j)
     if(!j)B(u,s+.164,2.531,wide+.203,.199,.186,iv,6)
     if(high&&j&&side<0){
      const xx=u+1.382*t
      B(xx,s+.258,y+.855,.958,.579,.09,dark,6)
      B(xx,s+.299,y+.942,.839,.432,.562,0xcccabe,19)
      if(j<4)B(xx+.37*t,s+.263,y+1.044,.137,.195,.263,edgeGrey,6)
     }
    }
   }
   if(high)B(c-.098*t,s+.297,b+.098,.065,.073,h-b-.318,0x84796f,6)
  }
  // Continuous courses run behind the solid dividing piers. A pair of
  // balconies now shares one sill, low wall, guard and cap.
  function balustrade(u,j,W,front){
   const y=level(j),z=s+.053
   B(u,z,y+.16,W,.151,.583,front&&j===1?cap:iv,6)
   if(j<4)B(u,z+.037,y+.737,W+.061,.173,.068,edgeGrey,6)
   B(u,z+.03,y+(j<4?.804:.742),W,.038,j<4?.315:.378,slate,52,.464)
   B(u,z+.039,y+1.106,W+.081,.059,.057,slate,6)
  }
  function alcove(u,j,m,front){
   const y=level(j),p=noise(m+.137,id+4.236,j+(front?0:1.832))
   // A real recess behind the short front parapet. The narrow rails are
   // kept below the slab above, with a drying bar anchored to both sides.
   B(u,q+.073,y+.168,bay-.344,.142,2.486,tint(0x516470,.839+p*.263),55,p)
   if(p>.129||j===n-1)return
   const shift=(m%2?1:-1)*.279,tone=p<.043?0xb5bbc2:p<.081?0x8797a2:0xb8a89c
   B(u,q+.804,y+2.487,bay-.139,.057,.041,dark,6)
   B(u+shift,q+.804,y+1.342,.592,.097,1.177,tone,6)
   B(u+shift+.17,q+.856,y+1.369,.107,.028,1.126,tint(tone,.84),6)
   if(j<5)B(u+shift,q+.804,y+1.407,.602,.119,.073,tint(tone,1.16),6)
  }
  function elevation(front){
   // Keep the walk underneath the slab and the whole
   // opening at No. 16. All doors stay at their measured centres.
   B(0,q+.049,b-.337,2*L,.169,h-b+.304,0x8c7e70,12)
   B(0,q+.483,b-.293,2*L,1.494,.295,cap,6)
   B(0,s+.019,b-.27,2*L,.282,.255,iv,6)
   B(0,s+.181,b-.117,2*L,.102,.126,edgeGrey,6)
   for(let j=1;j<n;j++)B(0,q+.562,level(j),2*L,1.365,.19,iv,6)
   for(let j=1;j<n;j++){
    if(high)balustrade(0,j,2*L-.184,front)
    else for(const m of [-3,0,3]){
     if(m!==0||j!==n-1)balustrade(m*bay,j,2*bay-.179,front)
    }
   }
   for(let k=0;k<=10;k++){
    const x=(k-5)*bay,wide=high?k%5===0:k===0||k===1||k===3||k===7||k===9||k===10
    const y=front&&abs(x)<3.27?3.923:b
    B(x,s-.406,y,wide?.463:.297,1.391,h-y-.142,wide?band:skin,12)
    if(wide){
     B(x,s+.316,b,.264,.197,h-b-.107,skin,12)
     if(!high)B(x,s+.258,b,.483,.183,second-b-.373,low,12)
    }
    if(k===10)break
    const u=x+bay/2,open=high||k%3!==0
    if(!front||abs(u)>3.334){
     sill(u,q+.092,.781,bay-.796,1.793,k,true)
     B(u,q+.187,2.561,bay-.613,.18,.174,iv,6)
    }
    if(open){
     for(let j=1;j<n;j++){
      const central=!high&&j===n-1&&(k===4||k===5)
      if(!central)alcove(u,j,k,front)
     }
    }else{
     B(u,s-.524,b,bay-.06,1.129,h-b,skin,12)
     for(let j=1;j<n;j++){
      const y=level(j)
      sill(u,s+.043,y+.567,bay-.668,2.023,j+k)
      if(j===1)B(u,s+.088,y+2.63,bay-.536,.293,.127,band,6)
     }
    }
   }
   for(const t of pair){
    wingWindow(t,front)
    if(front){
     // Return both canopy ties to a flush mullion on the floor above.
     const x=id===16?3.0345:3.039
     B(t*x,s+.098,b,.245,id===16?.414:.937,1.562,band,12)
    }
   }
   // Projecting lintels distinguish each group of two balconies.
   const groups=high?[-2.5,2.5]:[-3,0,3]
   for(const m of groups){
    const u=m*bay,width=high?L-.237:bay*2+.413
    for(const side of pair){
     const x=u+(width*.5-.243)*side
     const rise=front&&m===0&&id===16?3.937:b-.034
     B(x,s+.172,rise,.395,.471,second+.103-rise,low,12)
     B(x,s+.409,rise+.378,.063,.051,second-rise-1.033,dark,6)
    }
    B(u,s+.128,second-.418,width,.522,.21,band,6)
    line(high?10:6,width-.479,x=>B(x,s+.317,second-.514,.29,.302,.318,iv,6),u)
    B(u,s+.188,second-.228,width+.183,.624,.216,iv,6)
    B(u,s+.248,second-.016,width+.281,.759,.123,edgeGrey,6)
   }
   B(0,s+.102,main-.166,L*2,.436,.137,edgeGrey,6)
   B(0,s+.154,main-.044,L*2,.544,.177,iv,6)
   B(0,s+.055,h-.434,L*2+.123,.715,.456,skin,12)
   if(!high)topArch()
  }
  // Shallow, paired stair-head windows and a keyed crown. The crown
  // sits in front of the roof so its coping follows the facade.
  function topArch(){
   const W=2*bay,H=h-1.309
   B(0,s-.461,main,W+.182,1.432,f+1.484,skin,12)
   for(const t of pair){
    const x=t*bay/2
    B(x,s+.306,main+.154,bay-.222,.142,1.741,0x44535c,55,noise(id,t))
    B(t*bay,s+.254,main,.331,.352,f+1.413,band,12)
    B(t*(bay-.071),s+.394,main+.297,.104,.127,f+.827,iv,6)
   }
   head(0,s+.321,H,W-.234,.813,.137)
   B(0,s+.413,main,.166,.208,2.719,band,6)
   B(0,s+.352,h-.217,W-.273,.184,.122,cap,6)
   B(0,s+.366,h-.321,.284,.176,1.056,band,6)
   B(0,s+.258,h+.574,W+.247,.346,.226,iv,6)
   B(0,s+.207,h+1.129,W+.397,.493,.194,edgeGrey,6)
   B(0,s+.212,h+1.311,W+.581,.58,.241,iv,6)
   for(let a=-3;a<=3;a++)B(a*.623,s+.304,h+.814,.087,.178,.304,cap,6)
  }
  function hips(){
   const W=r+.433,Z=s+.451,end=W-5.407,Y=h+.227,rise=2.577,tiles=15
   B(0,0,h-.354,w+.549,d+.514,.364,iv,6)
   B(0,0,h-.011,w+.814,d+.781,.132,edgeGrey,6)
   B(0,0,h+.107,2*W,2*Z,.136,slate,6)
   // Thin, lapped courses taper to a single ridge instead of a wide
   // terrace. The diagonal cappings sit on the meeting line of the tiles.
   for(let j=0;j<tiles;j++){
    const p=j/tiles
    B(0,0,Y+rise*p,w+.766-10.814*p,2*Z*(1-p),rise/tiles+.017,tint(0x454d59,.96+.061*noise(4,j)),13)
   }
   B(0,0,Y+rise-.039,end*2+.243,.339,.212,0x52565b,6)
   for(const t of pair){
    B(t*end,0,Y+rise+.056,.452,.511,.196,0x676b70,6)
    for(const u of pair)overheadBar(t*W,u*Z,Y+.193,t*end,0,Y+rise+.129,.184,0x565a61)
   }
   B(0,0,h+1.215,4.343,4.417,1.989,band,12)
   for(const t of pair)B(0,t*2.218,h+2.083,2.947,.13,.755,slate,18)
   B(0,0,h+3.042,4.626,4.56,.197,cap,6)
   B(0,0,h+3.218,4.13,4.237,.096,edgeGrey,49)
  }
  function roofPlant(){
   B(0,0,h-.331,w+.542,d+.593,.217,cap,6)
   B(0,0,h-.137,w+.919,d+.881,.237,iv,6)
   B(0,0,h+.097,w+.623,d+.643,.249,edgeGrey,49)
   for(const t of pair){
    for(const u of pair){
     B(t*7.364,u*(s-.141),h+.283,9.741,.353,.812,iv,6)
     B(t*7.364,u*(s-.141),h+1.083,9.736,.382,.104,cap,6)
    }
    const x=t*(L+1.281)
    B(x,0,h+.267,5.236,d+.161,2.188,skin,12)
    B(x,0,h+2.194,5.541,d+.421,.199,edgeGrey,6)
    B(x,0,h+2.362,5.631,d+.539,.212,iv,6)
    B(x,0,h+2.565,5.271,d+.205,.118,cap,49)
    for(const u of pair){
     B(x,u*(s+.087),h+1.288,3.887,.218,.167,band,6)
     line(6,3.512,k=>B(x+k,u*(s+.103),h+.703,.128,.155,.618,band,6))
    }
    B(t*(r-.082),0,h+.244,.247,d,.696,iv,6)
    condenser(7.142*t,-1.057,h+.343,3,1.197)
   }
   B(0,0,h+.28,5.709,d+.114,1.944,skin,12)
   B(0,0,h+2.131,6.106,d+.432,.22,cap,6)
   B(0,0,h+2.329,6.228,d+.573,.197,iv,6)
   B(0,0,h+2.521,5.875,d+.229,.107,edgeGrey,49)
   for(const u of pair)B(0,u*(s+.073),h+1.125,4.091,.162,.764,dark,18)
  }
 }
 function oldHall(i,w,d,n){
  const twin=i>=5&&i<15,F=i>=16?3.126:twin?3.043:3.098
  const b=3.456,h=b+(n-1)*F
  if(i>=15)return southernResidence(i,w,d,n,b,F,h)
  if(i===1)return firstResidence(w,d,n,b,F,h)
  if(twin)return pairedResidences(i,w,d,n,b,F,h)
  if(i===4)return activityHome()
  const L=12.158,stone=0xe3b593
  const p={stone,base:0x906151,trim:0xf6dab1,style:'dorm',gap:3.24,piers:2}
  mass(w,d-2.212,h,b,p)
  for(let s of pair){
   let len=w*.5-L,x=(L+w*.5)*s*.5
   frame(x,0,0,()=>{
    wing(len,d,h+1.787,b,n-1,{...p,mask:s>0?13:7})
    B(0,0,h-.046,len+.26,d+.396,.249,cream,6)
   })
   frame(0,s*(d*.5-1.126),s>0?0:180,()=>{
    for(let j=0;j<n;j++){
     let y=j?b+F*(j-1):0
     line(7,L*2-.627,(u,l,k)=>{
      if(j||s>0||abs(u)>3.891)panes(u,.13,y+.621,l*.727,2.076,glass,51,j*7+i)
      if(j&&k%3===2)B(u+l*.404,.364,y+1.311,.928,.704,.722,0xf1d9b6,19)
      if(j>1&&k%3===1&&noise(i,j,k)>.45){
       let a=[0x5f84b5,0xf1af8e,0x69b6a9,0xffefdd][(k+j+i)%4]
       B(u,1.281,y+.617,.773,.138,.893,a,6)
       B(u+.841,1.267,y+.719,.611,.133,.842,cream,6)
      }
     })
     if(j){
      B(0,.735,y,L*2,1.766,.223,p.trim,6)
      B(0,1.423,y+.231,L*2,.095,.836,0x614d47,52)
      B(0,1.451,y+1.044,L*2,.138,.134,p.trim,6)
      for(let t of [-1,0,1])B(t*7.994,1.264,y+.228,.325,.438,F-.217,stone,12)
     }
    }
   })
  }
  villageVestibule(i,d)
  if(i===3){
   for(let s of pair)frame(s*10.611,0,0,()=>ridge(18.951,d,h+.301,2.094,0x594e4f,4))
   attic(0,0,h+.239,5.719,d,2.531,stone)
  }else{
   for(let s of pair)attic(7.442*s,0,h+.226,4.387,3.322,2.914,stone)
   condenser(0,0,h+.181,3)
  }
 }
 place('village',0,0,0,[422.839,899.873,391.298,881.907],()=>{
  for(let [i,x,z,a,w,d,n] of homes)frame(x,z,a,()=>oldHall(i,w,d,n))
  frame(445.583,912.679,-60.634,()=>{
   bicycleLane16()
   villageShops()
  })
 })
 // 二叉中庭。三层球台所在的平台跨过南端，四层沿天井四边连通。
 // Both ends of each run share the adjoining floor level. Slim diagonal
 // rails follow the nosings. The open edge has a solid stepped parapet.
 function galleryFlight(x,start,stop,bottom,top,w,n,open=false){
  const stride=(stop-start)/n,rise=(top-bottom)/n
  const left=x-w/2+(open?.156:.114),right=x+w/2-.119
  for(let j=0;j<n;j++){
   const z=start+(j+.5)*stride,y=bottom+rise*(j+1)
   B(x,z,bottom-.012,w,abs(stride)+.003,y-bottom+.012,j%2?0xd7c6ae:0xe0cfb9,6)
   B(x,z-stride*.455,y-.043,w-.006,.044,.041,0xf5eddd,6)
   if(open)B(left,z,y-.019,.118,abs(stride)+.006,.775,0xe1d1bb,6)
   for(let u of [left,right]){
    const h=open&&u===left?.714:0
    if(!h||j%2===0)B(u,z,y+h,.071,.071,.966-h,0x6a7172,6)
   }
  }
  for(let u of [left,right]){
   const y=bottom+rise*.5
   B(u,stop,top-.003,.071,.071,.963+rise*.5,0x6a7172,6)
   overheadBar(u,start,y+.949,u,stop,top+rise*.5+.949,.082,0x6a4c3d)
   if(!open||u===right)for(let h of [.425,.69])overheadBar(u,start,y+h,u,stop,top+rise*.5+h,.026,steel)
  }
 }
 function crossGalleries(){
  const two=5.012,three=8.98,four=12.95
  const lime=0xf9f1e3,marble=0xe7d8c4,rail=0xb0aca2,trim=0x6b4c3f
  function deck(x0,x1,z0,z1,y,c=0xf3e4cc){
   B((x0+x1)*.5,(z0+z1)*.5,y-.326,x1-x0,z1-z0,.333,c,12,-.473)
  }
  // The pale stone balustrade is solid. Stainless pins carry a separate handrail.
  function ledge(x,z,l,a,y,drop=.898){
   frame(x,z,a,()=>{
    B(0,0,y-drop,l,.205,drop+.917,marble)
    B(0,0,y+.889,l+.012,.224,.056,0xd0bda4,6)
    B(0,0,y+.024,l+.016,.238,.025,0xc2ac90)
    B(0,0,y-drop-.011,l+.032,.249,.061,lime,6)
    let n=Math.ceil(l/1.162)
    for(let k=0;k<=n;k++)B((k/n-.5)*l,0,y+.947,.028,.028,.168,rail,6)
    B(0,0,y+1.075,l+.053,.051,.041,rail,6)
   })
  }
  function oakDoor(x,z,a,y,code){
   frame(x,z,a,()=>{
    B(0,0,y,1.372,.122,2.496,0x593028)
    B(0,.077,y+.059,1.261,.061,2.313,0x843e32)
    B(.337,.116,y+1.157,.218,.037,.918,0x3a414a)
    B(.333,.132,y+1.194,.174,.018,.849,0x526974)
    B(-.342,.144,y+.917,.101,.087,.181,steel)
    B(-.261,.179,y+1.016,.236,.043,.041,steel)
    B(0,.068,y+2.416,1.433,.117,.111,0x52281d)
    board(.976,.024,y+1.566,code,.471,.224,0x23304a,cream)
    B(-1.601,.064,y+1.366,1.266,.091,.708,steel,6)
    B(-1.601,.124,y+1.398,1.201,.049,.635,0xebeae2,4)
    for(let t of pair){
     let px=-1.601+t*.293
     B(px,.157,y+1.906,.437,.023,.053,0x829dac)
     for(let j=0;j<4;j++)B(px,.157,y+1.811-.089*j,.392-.029*j,.022,.027,0x9da6aa)
    }
   })
  }
  function slattedCeiling(x,z,w,d,height,gap=.143,along=true){
   B(x,z,height+.097,w,d,.081,0x292a2e)
   let n=Math.ceil((along?w:d)/gap)
   line(n,along?w:d,(u)=>B(x+(along?u:0),z+(along?0:u),height-.072,along?.043:w,along?d:.043,.168,0x646260))
  }
  // Full-depth western service gallery and furnished mezzanine. The lowered
  // landing to the right is continuous with the first stair and the second flight.
  deck(-6.786,4.272,-29.291,-25.28,two)
  deck(-6.783,2.668,-25.281,-14.864,two)
  deck(-6.784,-5.972,-14.867,-7.181,two)
  deck(2.667,4.181,-25.281,-14.855,two)
  ledge(2.369,-19.006,8.279,90,two,.629)
  ledge(3.413,-14.874,1.449,0,two,.638)
  ledge(-9.274,-7.189,6.632,0,two,.643)
  ledge(-1.81,-14.86,8.374,0,two,.804)
  ledge(-5.973,-10.996,7.744,90,two,.837)
  // Stair and walk edges are separate solids. Keep the passage above both
  // descending flights open to the full width of the player's camera.
  deck(-12.548,6.326,-29.262,-23.921,three)
  deck(-12.548,-8.854,-23.921,-15.124,three)
  deck(-12.548,6.326,-15.124,-6.956,three)
  // Leave a walkable eastern gallery on the atrium side of the stairwell.
  deck(2.36,4.105,-23.921,-15.124,three)
  deck(4.104,6.326,-16.794,-15.122,three)
  galleryFlight(5.068,-16.794,-23.921,two,three+.007,1.929,23)
  ledge(-8.812,-19.527,8.786,90,three)
  ledge(2.369,-19.527,8.795,90,three,.715)
  for(let z of [-23.94,-15.116])ledge(-3.222,z,11.19,0,three)
  for(let x of [2.681,3.635])B(x,-19.742,three+.008,.062,11.219,.008,trim)
  for(let z of [-17.317,-19.527,-21.737])B(3.064,z,8.581,.168,.169,.082,0xfffaef,4)
  ledge(4.104,-20.361,7.152,90,three,.228)
  ledge(5.163,-16.742,2.151,0,three,.242)
  deck(-12.614,6.398,-29.275,-24.694,four)
  deck(-12.614,6.398,-9.342,-6.919,four)
  deck(-8.821,4.034,-15.106,-9.342,four)
  deck(4.034,6.461,-24.697,-9.342,four)
  deck(-12.614,-8.821,-16.696,-9.342,four)
  deck(-10.402,-8.821,-24.697,-16.696,four)
  galleryFlight(-11.33,-24.694,-16.696,three+.007,four+.007,1.922,23)
  for(let x of [-8.815,4.039])ledge(x,-19.899,9.586,90,four)
  ledge(-2.391,-24.682,12.876,0,four)
  ledge(-2.391,-15.116,12.873,0,four)
  ledge(-11.485,-24.721,2.288,0,four,.224)
  ledge(-10.404,-20.699,7.943,90,four,.292)
  for(let x of [-8.818,3.928])for(let z of [-23.679,-19.527,-14.794,-9.351]){
   B(x,z,.137,.428,.571,16.618,0xe8dbc6)
   B(x,z,.136,.479,.617,.196,0x645447,6)
   for(let t of pair){
    B(x+.218*t,z-.205,.313,.032,.037,16.284,0xb8a990)
    B(x+.218*t,z+.205,.316,.032,.037,16.286,0xb8a990)
   }
   for(let y of [two,three,four]){
    B(x,z,y-.137,.459,.617,.094,lime,6)
    B(x,z,y+.066,.46,.621,.065,0x9c8b79,6)
   }
  }
  // Recessed markers face the landing at the top of each flight.
  for(let [side,z,y,label] of [[1,-15.856,two,'2F'],[1,-25.014,three,'3F'],[-1,-15.919,four,'4F']]){
   frame(side>0?6.281:-12.521,z,side*90,()=>{
    B(0,0,y+1.302,.656,.131,.65,0xa69d92,6)
    B(0,.074,y+1.326,.61,.037,.602,0x24425d,6)
    sign(0,.104,y+1.628,label,.489,.323,cream)
   })
  }
  // Charcoal ceiling blades carry a narrow run of broad steel louvers and small
  // downlights. The lime soffit around the galleries is deliberately left bright.
  B(-3.06,-18.052,16.731,18.691,22.198,.141,lime)
  slattedCeiling(-2.376,-17.047,12.996,15.48,16.518,.136)
  for(let i=0;i<20;i++){
   let z=-24.242+i*.757
   B(-2.312,z,16.315,3.333,.193,.179,0xb2a79d,6)
   for(let t of pair)B(-2.312+.703*t,z,16.282,.096,.264,.116,0xe0d7c3)
  }
  for(let x of [-7.947,-6.171,-4.532,.017,1.833,3.466])for(let j=0;j<9;j++){
   let z=-24.155+1.797*j
   B(x,z,16.397,.159,.163,.071,steel)
   B(x,z,16.371,.138,.141,.041,0xfff8e2,4)
  }
  slattedCeiling(5.174,-18.184,2.086,21.964,16.574,.157)
  slattedCeiling(-10.691,-18.184,3.367,21.964,16.574,.157)
  slattedCeiling(0,.172,12.707,13.224,4.283,.189)
  for(let x of [-5.467,-3.217,-1.133,1.133,3.217,5.467])for(let z of [-5.733,-3.177,-.548,2.331,4.612,6.255])B(x,z,4.127,.17,.173,.093,0xfffaed,4)
  for(let y of [two,three,four]){
   const soffit=y===four?16.731:y===three?four-.326:three-.326
   for(let x of [-11.868,-8.695,-5.504,-2.379,.808,3.728]){
    const top=y===four&&x< -9?16.502:soffit
    B(x,-27.082,top-.108,.531,1.936,.114,0x736b62)
    B(x,-27.082,top-.144,.462,1.871,.061,0xfffaf2,4)
   }
   for(let [j,x] of [-11.157,-7.227,-3.178,.182,4.062].entries())oakDoor(x,-29.161,0,y,String(Math.round(y/4)+1)+'0'+(23+j))
   for(let x of [-9.512,4.914])for(let j=0;j<5;j++){
    let z=-10.612-j*3.464
    if(y===two&&x>0&&z< -15.8)continue
    const top=y===four?16.502:soffit
    B(x,z,top-.073,.39,1.774,.08,0x8c8983)
    B(x,z,top-.101,.344,1.731,.046,0xfff8e2,4)
   }
   for(let side of pair){
    let x=side<0?-12.397:6.209
    for(let j=0;j<5;j++){
     if(side>0&&y===four&&j===2)continue
     // The side bays over the stairs, desk alcoves and lift fronts have
     // no landing. Doors only face the walkable parts of the galleries.
     if(side<0&&j<4||side>0&&(y===two&&j<4||y===three&&(j===2||j===3)))continue
     const z=j===4?-26.862:-10.113-j*4.398
     oakDoor(x,z,side*90,y,String(Math.round(y/4)+1)+String(1+j*2+(side>0?1:0)).padStart(3,'0'))
    }
    {
     // Break the skirting at the stair voids, including the west lift bay.
     const stops=side<0?(y===two?[[-29.054,-7.288]]:[[-29.054,-24.698],[-16.689,-14.924],[-8.887,-7.288]]):
       y===two?[[-29.054,-23.921]]:y===three?[[-29.054,-23.921],[-16.791,-7.288]]:[[-29.054,-7.288]]
     for(let [a,b] of stops)B(x-.014*side,(a+b)/2,y,.176,b-a,.124,0x57483e)
    }
   }
  }
  B(-12.624,-18.361,four,.254,22.83,3.972,lime)
  B(6.384,-18.361,four,.254,22.83,3.972,lime)
  // Black marble borders inlaid in the tiled surface emphasize each landing.
  for(let [y,x0,x1,z0,z1] of [[.138,-6.352,6.388,-24.758,6.99],[.138,-12.287,-6.344,-28.754,-7.23],[three,-8.493,3.814,-14.944,-7.27],[four,-8.534,3.781,-29.133,-24.836]]){
   for(let s of pair)for(let u of [.427,.782]){
    let x=s<0?x0+u:x1-u,z=s<0?z0+u:z1-u
    B(x,(z0+z1)/2,y+.007,.074,z1-z0,.009,trim)
    B((x0+x1)/2,z,y+.008,x1-x0,.074,.009,trim)
   }
  }
  for(let y of [three,four])for(let [x,z,w,d] of [[-9.124,-17.119,.072,15.991],[-9.379,-17.119,.067,15.991],[-2.514,-25.063,13.804,.072],[-2.514,-25.321,13.812,.074]]){
   B(x,z,y+.008,w,d,.009,trim)
  }
  frame(0,-29.134,0,()=>board(2.201,.123,two+2.241,'共享学习区',1.911,.407,0x275170,cream))
  frame(0,-7.141,180,()=>board(0,.113,three+2.017,'乒乓球区',2.511,.667,0x36546d,cream))
  readingLounge(two+.011)
  for(let s of pair)frame(2.487*s,-11.353,0,()=>{
   const y=three+.014
   for(let k of pair)for(let t of pair)B(k*.595,t*1.11,y,.097,.11,.711,iron,6)
   B(0,0,y+.58,1.521,2.752,.167,0x194671,6)
   B(0,0,y+.735,1.542,2.764,.057,0x337dbc,6)
   for(let k of pair){
    B(k*.746,0,y+.792,.041,2.758,.012,cream)
    B(0,k*1.352,y+.792,1.531,.042,.013,cream)
    B(k*.811,0,y+.711,.062,.075,.321,ink)
   }
   B(0,0,y+.79,.018,2.781,.016,cream)
   B(0,0,y+.808,1.64,.024,.186,iron,35,-1.24)
   B(0,0,y+.99,1.659,.038,.027,cream)
   // A laminated paddle and a pale ball rest on the blue surface.
   frame(.286,.929,14*s,()=>{
    disc(0,0,y+.792,.097,.015,0xc69463,6,7)
    disc(0,0,y+.807,.093,.009,s===1?0xc33c39:ink,6,7)
    B(0,.138,y+.794,.047,.144,.021,0xb77e46,6)
    B(0,.184,y+.815,.035,.012,.005,cream)
   })
   const a=s>0?-.128:.076,b=s>0?.672:-.651
   B(a,b,y+.792,.031,.032,.046,0xffeac0,6)
   B(a,b,y+.8,.045,.046,.031,0xfff1cd,6)
  })
  // Sit under the noticeboards between the doors, off the thresholds.
  for(let x of [-5.107,-1.496,2.144]){
   for(let s of pair)for(let t of pair)B(x+.511*s,-28.532+.315*t,three+.007,.064,.067,.143,ink,6)
   B(x,-28.552,three+.142,1.273,.953,.212,0x376376,6)
   B(x,-28.493,three+.35,1.301,.834,.167,0x44747a,6)
   B(x,-28.913,three+.478,1.303,.286,.601,0x376376,6)
   B(x,-28.772,three+.546,1.232,.086,.462,0x44747a,6)
  }
 }
 // 田径场入口后方的两段健身区。房间使用原二层橙色跑道、力量器械和吊灯布局。
 function exerciseGallery(){
  function treadmill(){
   for(let s of pair){
    for(let t of pair)B(.316*s,.735*t,0,.116,.128,.221,ink)
    B(.373*s,.02,.418,.087,1.692,.086,iron,6)
    overheadBar(.352*s,-.772,.245,.375*s,-.557,1.382,.092,ink)
    overheadBar(.376*s,-.552,1.298,.371*s,.054,1.077,.069,ink)
    B(.377*s,-.477,1.362,.096,.114,.167,iron)
   }
   B(0,0,.17,.848,1.894,.227,0x373c41)
   B(0,0,.393,.611,1.786,.047,0x222931,6)
   line(7,1.682,v=>B(0,v,.439,.591,.018,.009,0x4e514f))
   B(0,-.791,.417,.798,.308,.214,ink)
   B(0,-.568,1.269,.683,.129,.361,0x262c31,6)
   B(0,-.489,1.398,.421,.035,.179,0x3a7c90,4)
   line(7,.521,(x,_,j)=>B(x,-.477,1.317,.049,.041,.042,j===3?0xe24c37:j===6?0x50b28f:steel,6))
  }
  function weights(){
   B(.433,-.653,.012,.621,.474,2.269,iron,6)
   B(.408,-.395,.314,.407,.062,1.439,0x20252a)
   B(.393,-.359,1.809,.428,.059,.245,cream,6)
   B(.397,-.326,1.984,.315,.029,.043,rose)
   for(let j=0;j<15;j++){
    B(.411,-.354,.383+j*.089,.408,.055,.057,steel)
    B(.419,-.322,.393+j*.089,.055,.046,.037,j===9?brass:ink)
   }
   for(let s of pair){
    let x=-.348+s*.269
    B(x,-.032,.052,.117,1.682,.118,iron)
    B(x,-.754,.097,.078,.08,2.074,steel)
    overheadBar(x,-.765,2.139,x,.57,2.017,.097,iron)
    overheadBar(x,.416,2.023,x+s*.207,.397,1.442,.056,ink)
    B(x+s*.209,.581,1.397,.081,.407,.091,ink)
    B(x,.451,2.022,.124,.134,.083,brass)
   }
   B(-.331,.311,.477,.496,.629,.142,0x24282d,6)
   B(-.331,.304,.133,.192,.279,.344,iron)
   B(-.334,.018,.593,.395,.149,.763,0x252930,6)
  }
  function kettles(){
   const tones=[0xedb735,0x386c61,0xcf6233,0x336d91,0x769453,0x499ab1,0xbda855,0x813243]
   for(let t of pair)for(let s of pair)B(.675*s,.218*t,.023,.051,.064,1.719,ink)
   for(let j=0;j<4;j++){
    let y=.196+.417*j
    B(0,0,y,1.422,.469,.044,iron,6)
    for(let k=-1;k<=1;k++){
     let x=k*.419
     B(x,0,y+.049,.221,.227,.216,tones[(j*3+k+1)%8],6)
     B(x,0,y+.31,.191,.042,.033,ink)
     for(let s of pair)B(x+s*.085,0,y+.246,.031,.041,.087,ink)
    }
   }
  }
  // The outer edges of the original gym are glazed. The lanes turn at the corner.
  for(let j=0;j<2;j++)frame(0,0,j?-90:0,()=>{
   const s=j?-1:1
   frame(-10.731*s,-24.275,0,()=>{
    B(0,0,.001,1.519,19.031,.022,0xe6862c)
    for(let t of pair){
     B(.747*t,0,.023,.035,19.043,.014,cream)
     B(.733*t,0,3.176,.083,18.823,.124,glow,4)
    }
    for(let i=-8;i<=8;i+=2)B(-.617*s,i,.025,.249,.044,.012,cream)
    for(let i=-7;i<=7;i+=2)B(.647*s,i,.025,.201,.035,.012,cream)
   })
   let count=j?6:9
   for(let k=0;k<count;k++){
    let v=-19.87-k*(j?1.87:1.552)
    frame(-13.408*s,v,-s*90,treadmill)
   }
   for(let k=0;k<5;k++)frame(-7.643*s,-22.761-2.262*k,s*90,weights)
   frame(-8.974*s,-20.405,s*90,kettles)
   frame(-8.342*s,-18.436,s*90,()=>{
    for(let t of pair)B(.518*t,0,.012,.158,.35,.276,iron)
    B(0,0,.286,1.269,.428,.109,ink,6)
   })
   frame(-6.651*s,-28.06,s*90,()=>board(0,.041,2.622,'2F  健身房',4.114,.701,0x526573,cream))
   for(let k=0;k<9;k++){
    let v=-16.719-2.091*k
    B(-10.754*s,v,3.341,7.759,.131,.182,steel)
    B(-10.762*s,v,3.289,6.637,.107,.082,0xffefcf,4)
    if(k%3===2){
     B(-6.781*s,v,.036,.413,.449,3.581,cream,12)
     B(-6.792*s,v,.016,.451,.467,.132,steel)
    }
   }
  },hallL)
  for(let [x,z,u,v] of [[-10.73,-14.764,-10.73,-12.266],[-10.73,-12.266,-12.266,-10.73],[-12.266,-10.73,-14.764,-10.73]]){
   between(x,z,u,v,l=>{
    B(0,0,hallL+.001,l+.537,1.519,.022,0xe6862c)
    B(0,.749,hallL+.021,l+.211,.042,.014,cream)
    B(0,-.749,hallL+.022,l+.211,.042,.014,cream)
   })
  }
 }
 // A flight has a wood tread, metal nosings and two red shoe marks every four
 // risers. Leave the space below the mid landing clear for both portal routes.
 function atriumStair(){
  frame(-3.721,-3.721,45,()=>{
   for(let y of [.153,hallL]){
    for(let [start,stop,rise,count,lift] of [[4.952,.95,2.35,14,0],[-.95,-4.241,1.53,11,2.35]]){
     let d=(start-stop)/count
     for(let k=1;k<=count;k++){
      let z=start-d*(k-.5),h=y+lift+rise*k/count
      B(0,z,h-.185,2.206,d+.038,.148,0xb38c67,6)
      B(0,z,h-.046,2.247,d+.034,.046,0xe2c798,6)
      for(let i=0;i<2;i++)B(0,z+d/2-.061+i*.035,h,2.213,.013,.004,bronze)
      if(k%4===2)for(let s of pair){
       let x=s*(.508+(k%8)*.019)
       B(x,z,h+.004,.093,.119,.009,0xbd5844)
       B(x+.018*s,z+.089*s,h+.006,.056,.061,.007,0xbd5844)
      }
     }
     for(let s of pair){
      let x=s*1.071
      overheadBar(x,start,y+lift-.075,x,stop,y+lift+rise-.075,.164,cream)
      for(let h of [.241,.518,.803,.922])overheadBar(x,start,y+lift+h,x,stop,y+lift+rise+h,h>.91?.071:.031,h>.91?bronze:steel)
      for(let j=0;j<=5;j++)B(x,start+(stop-start)*j/5,y+lift+rise*j/5,.067,.069,.948,steel,6)
      // Invisible gaps between rail posts in the real staircase are too wide for
      // a player collision capsule. Thin rail segments provide continuous support.
      for(let j=0;j<count;j++)B(x,start-(j+.5)*d,y+lift+rise*(j+.51)/count+.729,.071,d+.014,.143,steel)
     }
    }
    B(0,0,y+2.166,2.295,1.927,.184,0xdbba8a,6)
    for(let s of pair)banister(s*1.071,0,1.934,90,y+2.35)
   }
   for(let y of [hallL,hallU]){
    for(let [start,end] of [[4.951,8.774],[-4.24,-8.774]]){
     let z=(start+end)*.5,l=abs(start-end)
     B(-1.017,z,y-.221,4.459,l+.015,.22,0xdad1bc,12,-.827)
     // Meet the transverse gallery guard at 8.508 in the hall frame.
     // The landing slab continues beneath the aisle beyond this junction.
     const railEnd=Math.sign(end)*((8.508-3.721)*Math.SQRT2+1.138)
     banister(1.138,(start+railEnd)/2,abs(railEnd-start),90,y)
    }
    B(-2.287,.36,y-.226,2.299,9.237,.225,0xe1d7c8,12,-.827)
    banister(-1.157,.357,9.188,90,y)
   }
   // Floor signs face the two landings, so visitors can also find the return path.
   frame(1.072,4.956,0,()=>{
    for(let [y,txt] of [[.153,'2F  健身房'],[hallL,'3F  篮球 · 羽毛球 · 网球']]){
     B(0,0,y,.087,.111,2.541,iron,6)
     board(-.895,0,y+2.435,txt,1.983,.471,0x34596e,cream)
    }
   })
  })
 }
 function gymFoyer(){
  // Round lecture room at the bend and a ring of downlights above its outer wall.
  frame(-14.669,-14.669,0,()=>{
   prism(5.973,3.622,hallU,0xb47a48,28,true)
   for(let k=0;k<120;k++)frame(0,0,3*k,()=>{
    let band=k%8===0
    B(0,5.988,hallU+(band?1.134:.017),band?.109:.052,band?.312:.156,band?2.469:3.544,band?ink:0x986839,6)
    if(k%4===0)B(0,6.736,11.424,.196,.197,.071,glow,4)
   })
   frame(0,0,-45,()=>board(0,6.159,hallU+1.89,'讲堂',1.652,.576,coffee,cream))
  })
  // Two flanks of timber lockers beside the 田径场 entrance. Mirror the geometry,
  // keeping the gender signs and the two arms of the lobby facing their aisles.
  for(let j=0;j<2;j++)frame(0,0,j?-90:0,()=>{
   let s=j?-1:1,accent=j?0xbe776b:0x4d8d7a
   frame(-10.796*s,-27.115,s*90,()=>{
    B(0,-1.982,.153,16.772,4.023,3.618,0xceab7d,29)
    B(0,.032,.153,16.809,.107,.219,bronze,6)
    for(let t of pair)B(t*8.386,-1.833,.153,.096,3.746,3.605,accent)
    for(let k=0;k<13;k++){
     let x=(k-6)*1.266
     B(x,.062,.398,1.183,.067,3.265,0xddbb8a,12)
     B(x,.113,1.309,1.108,.043,.051,0x775543)
     B(x,.104,2.871,.536,.049,.189,bronze,18)
    }
    frame(s*7.482,.326,0,()=>{
     B(0,0,.151,1.705,.242,3.393,cream,12)
     B(-.64,.126,.298,.092,.055,2.883,accent)
     sign(.015,.147,2.431,j?'W':'M',.765,.78,accent)
     sign(.051,.148,1.752,j?'女更衣室':'男更衣室',1.069,.328,accent)
    })
    for(let k=0;k<3;k++){
     let x=s*(-6.585+k*2.244)
     B(x,.581,.162,1.815,.479,.361,0xc28853,6)
     B(x,.571,.509,1.933,.517,.078,0xe2b07b,6)
    }
    if(!j){
     B(4.044,.766,.155,3.698,.794,.91,0xc8a37b,29)
     B(4.044,.766,1.051,3.854,.941,.107,cream,6)
     B(4.136,.785,1.151,.195,.201,.454,iron)
     B(4.136,.829,1.406,.788,.114,.456,ink,6)
     B(4.136,.905,1.453,.691,.047,.365,sky,4)
    }
    for(let l=0;l<3;l++)for(let k=-3;k<=3;k++){
     let y=[3.304,7.236,11.462][l]
     B(k*2.376,1.132,y,1.732,.123,.107,glow,4)
    }
   })
   // The most recognizable feature of the lobby is the shaded wave that runs
   // through the golden acoustic fins. Each rib has an independently recessed belt.
   frame(9.354*s,-8.546,0,()=>{
    B(0,-.162,.154,4.287,.197,11.317,0x684535)
    line(33,4.262,(x,g,k)=>{
     let t=k/33,m=5.329+1.047*sin(t*4.82+1.42),v=.947+.496*sin(t*4.368+.748),d=.269+.071*cos(t*4.764)+.034*sin(t*9.35)
     for(let [lo,hi,width,col] of [[.157,m-v*.5,d,[0xc99055,0xd4ac78,0xc3834e][k%3]],[m-v*.5,m+v*.5,d*.462,0x996133],[m+v*.5,11.446,d,k%2?0xe3b67d:0xd29b66]]){
      B(x,width*.5-.065,lo,.074,width,hi-lo,col)
     }
    })
    B(0,.118,11.347,4.341,.141,.081,glow,4)
   })
   for(let y of [hallL,hallU]){
    // The diagonal stair return joins solid flooring on both sides of the
    // first beam. Keep the fascia below it and guard only the open edges.
    for(let [x,z,w,a,guard=true] of [[-4.841,-8.508,4.776,0,false],[3.468,-8.508,1.923,0],[6.935,-8.508,.491,0],[11.524,-1.384,13.92,90]]){
     let px=x*s
     if(guard)banister(px,z,w,a,y)
     frame(px,z,a,()=>{
      B(0,0,y-.395,w,.277,.392,cream,6)
      B(0,.073,y-.303,w,.163,.171,steel,18)
      B(0,0,y-.437,w,.169,.061,glow,4)
     })
    }
   }
  })
  frame(-17.361,-17.361,-45,()=>{
   for(let j=-1.5;j<=1.5;j++){
    let x=j*1.287
    B(x,0,.153,.233,1.161,.923,steel,6)
    B(x,0,1.061,.224,1.102,.067,ink,6)
    for(let s of pair){
     B(x,.565*s,1.033,.139,.059,.046,0x27dbad,4)
     B(x,.408*s,1.117,.146,.216,.041,0x325066)
     B(x,.403*s,1.157,.105,.143,.023,0x89cff5,4)
    }
   }
  })
  // The skylights and suspended diamonds use the same positions inside and out.
  for(let [x,z,r,open] of [[0,0,2.354,1],[2.781,-2.781,2.08,1],[-2.781,2.781,2.06,1],[2.781,2.781,2.1,1],[-2.781,-2.781,2.108,1],[5.51,0,2.234],[0,5.51,2.052],[0,-5.51,2.307],[-5.51,0,2.311],[-5.51,-5.51,1.747],[-5.51,5.51,1.752],[5.51,-5.51,1.775]]){
   frame(3.009+x,3.009+z,x*z?-5:4,()=>{
    if(open){
     B(0,0,12.187,2.227,2.233,.439,iron,6)
     B(0,0,12.612,2.085,2.081,.108,0x8fb8c4,31)
     B(0,0,11.337,1.932,1.928,.213,0xc8e2f7,4)
    }
    for(let t=0;t<4;t++)frame(0,0,t*90,()=>{
     B(0,r/2,10.956,r+.107,.122,.113,steel,6)
     B(0,r/2,10.872,r+.107,.089,.094,0xfff6dd,4)
     B(r/2,r/2,10.985,.033,.031,.636,iron)
    })
   })
  }
 }
 // Pixel interpretation of the square shop fascia in the supplied model
 // (map-de467382d046.webp). Horizontal runs keep the glasses and bow legible.
 function shopBadge(){
  const black=0x1c1818,red=0xd91631
  const face=[
   '        #######        ',
   '     ####     ###      ',
   '    ###          ##    ',
   '  ######          ##   ',
   '   #######         ##  ',
   ' ##########         #  ',
   ' ##   ##            ## ',
   '  #  ##            # # ',
   ' ## ##             # # ',
   ' #  ##             ### ',
   ' # ##               ## ',
   ' ###                ## ',
   ' ##################### ',
   '###  ##  #####  ##  ###',
   '# ### ####   #### ##  #',
   '#  #######   #  ###   #',
   '#  ##  ##    #   ##  ##',
   '##  #   #     # ##   # ',
   ' #    ### #  ##     ## ',
   ' ##   ##########    #  ',
   ' #######   ##  ## ###  ',
   '  ####          ###    ',
   '   #  ########### #    ',
   '   #  ####   #### #    ',
   '   #   ######## # #    ',
   '   ##  # ##    # ##    ',
   '    #    ##      #     ',
   '    ##   #      ##     ',
   '     ##  #     ##      ',
   '      ####   ###       ',
   '       ###  ###        ',
   '        ### ##         ',
   '      ##########       ',
   '      ##########       ',
   '          ###          ',
   '          ####         ',
   '         ## ##         ',
   '         ## ##         ',
   '        ##  ##         ',
   '        ##  ##         '
  ]
  const name=[
   '######  #####  ##########     ######',
   ' ####  ####    ####    ##   ########',
   ' #### ###      ###     ##  ####    #',
   ' ######        ###        ####      ',
   ' #####        #######    ####       ',
   ' #####        #######    ####       ',
   ' ### ##       ###        ####       ',
   ' ###  ###     ###         ####      ',
   '####   ###    ###         ######### ',
   '#####  ####  #####          ######  '
  ]
  function stamp(rows,y,step,w){
   for(let j=0;j<rows.length;j++)for(let run of rows[j].matchAll(/#+/g)){
    let n=run[0].length
    B((run.index+n*.5-w*.5)*step,.566,y-(j+1)*step,n*step+.002,.026,step+.002,black)
   }
  }
  stamp(face,5.119,.02255,23)
  stamp(name,4.166,.02283,36)
  for(let s of pair){
   for(let k=0;k<10;k++){
    const l=.288-.0067*k
    B(s*(.334+l/2),.559,5.024-.0893*k,l,.022,.0925,red,71,0)
   }
   for(let k=0;k<15;k++)B(s*(.665-k*.0067),.566,5.073-.084*k,.024,.028,.086,black)
   B(s*.656,.564,5.125,.039,.028,.031,black)
   B(s*.558,.564,3.877,.033,.028,.039,black)
  }
  B(0,.562,5.147,1.308,.024,.019,black)
  B(0,.562,3.859,1.103,.024,.022,black)
 }
 function kitchenCard(i){
  function patch(x,y,w,h,c,depth=0){
   B(x,depth*.009,y,w,.022,h,c,71,0)
  }
  const paper=0xfff7db,amber=0xffbb43
  if(!i){
   for(let [y,w,h,c] of [[2.679,.377,.056,0xf5982e],[2.734,.408,.036,paper],[2.769,.434,.076,0xbc6227],[2.845,.451,.038,0x89bc4e],[2.88,.389,.074,amber],[2.953,.316,.037,0xffdf81]])patch(0,y,w,h,c)
   for(let t of [-1,0,1])patch(.095*t,2.921,.031,.013,paper,1)
  }else if(i===3){
   patch(0,2.661,.223,.29,0xc07835)
   patch(0,2.869,.26,.107,0xc07835)
   patch(0,2.975,.302,.053,0x4f332d)
   patch(0,2.735,.229,.123,0xa7292a,1)
   patch(-.064,2.751,.038,.089,paper,2)
  }else{
   for(let t=-3;t<=3;t++)patch(.041*t,2.795,.038,.206+.061*sin(t*5.35),t%2?0xffdb65:amber)
   if(i!==2)for(let j=0;j<5;j++)patch(.076*(j-2),2.886+.038*cos(3*j),.116,.106+.061*cos(j),j%2?0xc17628:0xe7952c,2)
   patch(0,2.694,.291,.119,i===2?0xf94932:paper,3)
   patch(0,2.779,.344,.109,i===2?0xf94932:paper,3)
   for(let t of pair)patch(.103*t,2.696,.044,.188,i===2?0xffc553:0xd32128,4)
   if(i===4){
    patch(.21,2.666,.128,.181,0xf6f1e0,5)
    patch(.21,2.704,.129,.079,0xe13036,6)
    patch(.212,2.847,.149,.022,paper,5)
    patch(.212,2.865,.015,.063,paper,5)
   }
  }
 }
 // Both parking strips use the same spoke, basket, support and wheel-contact
 // geometry as the rest of campus. Keep the courier boxes by the steps.
 function parkedCycle(x,z,a,index,scooter=false,delivery=false){
  const colour=scooter?index:index===31?3:index===32?0:index%6
  const start=boxes.length
  parkJW(x,z,shopPaving,-a*D,colour,scooter)
  if(delivery&&index!==94)frame(x,z,a,()=>{
   const tone=index%2?0x45a8cc:0xe8ab31
   B(-.684,0,.764,.433,.454,.341,tone,6)
   B(-.684,0,1.089,.453,.466,.072,ink,6)
   for(let s of pair){
    B(-.684,s*.231,.96,.423,.022,.042,cream,6)
    B(-.686,s*.235,.849,.266,.024,.058,ink)
   }
   // Extend the rear of the shared footprint through the carrier and lid.
   const ride=current.rideBounds.get(start),o=ride.o
   ride.end=boxes.length
   o.x-=.066*o.c;o.z+=.066*o.s;o.w+=.066;o.d=.246;o.top=shopPaving+1.161
  },shopPaving)
 }
 own('kfc',()=>{
  frame(706.914,742.609,196.149,()=>{
   for(let [x,z,a,i] of [[2.762,1.304,69,98],[3.749,1.142,78,94],[4.611,1.075,92,91],[5.654,1.207,77,93],[-2.174,1.179,87,96]])
    parkedCycle(x,z,a,i,true,true)
  })
  frame(707.159,743.316,125,()=>{
   // The parking surface and flush kerb cut are laid in jwStreetReturns.
   const edge=jwSouthDiningVerge
   for(let j=1;j<edge.length;j++){
    between(...edge[j-1],...edge[j],l=>line(Math.ceil(l/.897),l,(u,g,i)=>B(u,0,.012,g-.011,.148,.146,i%3?cement:pave,6)))
   }
   const slots=[[-5.156,3.294,196,98,true],[-5.236,4.411,181,5],[-6.055,5.278,207,1],[-6.489,6.166,191,31],[-6.771,6.914,204,3],[-6.907,7.729,185,91,true],[-7.627,8.685,216,5],[-7.982,9.55,192,31],[-8.141,10.348,198,1],[-8.489,11.112,181,5],[-8.273,11.814,197,4],[-8.929,12.632,188,31],[-9.127,13.71,179,122,true],[-9.794,14.521,181,31],[-9.95,15.266,179,32]]
   for(let row of slots)parkedCycle(...row)
   // Low planted bank stops at the inside of the kerb. Keep cycle slots and
   // the entrance clear. A clipped hedge and two taller, rounded crowns
   // follow the glass, with a grass shoulder visible from the parking strip.
   for(let j=1;j<=3;j++)between(...edge[j-1],...edge[j],l=>{
    const count=Math.ceil(l/.722)
    line(count,l,(x,g,i)=>{
     const t=noise(j,i,37),w=j===1?.378+.432*t:1.318+.561*t
     B(x,-w*.5-.073,-.012,g-.001,w,.126+.015*t,0x86b958,10)
     if(j>1)B(x,-w*.5-.239,-.009,g-.036,w-.281,.156+.032*t,0x78a54d,10)
     if(i%3===1||j===3&&i%2===0){
      for(let k=0;k<4;k++)B(x-.112+.089*k+.123*sin(i*7),-.334-.364*t+.116*cos(k+i),.138,.052+.021*t,.049,.054+.081*noise(k,i,j),tint(0x849f41,.81+.108*k),77,t,k*.75)
     }
    })
   })
   for(let [x,z,r] of [[-8.749,3.847,1.427],[-9.242,5.091,1.25],[-13.427,7.584,.921]]){
    B(x,z,.028,.209,.214,r*.834,coffee)
    soft(x,z,1.924*r,1.772*r)
    for(let k=0;k<5;k++){
     const w=[1.263,1.568,1.693,1.476,.985][k]*r
     B(x,z,.131+r*k*.282,w,w*.949,r*.362,tint(0x446038,.76+k*.081),2,0,.425*k)
    }
    for(let k=0;k<16;k++){
     const a=2.39996*k,l=r*(.754-.37*((k-6)/10)**2)
     B(x+cos(a)*l,z+sin(a)*l,.147+r*.084*k,r*.482,r*.489,r*.381,tint(0x48663a,.792+k*.022),2,0,a)
    }
   }
   frame(-14.599,8.583,-26.03,()=>{
    B(0,0,.178,8.272,1.715,1.211,0x354e32,2)
    line(15,8.305,(x,g,k)=>{
     const t=noise(k,1),r=noise(k,2)
     B(x,0,.111+r*.118,g+.028,1.88+.192*t,1.295+.133*t,tint(0x405f38,.851+.231*r),2)
     B(x,0,1.267,g+.041,1.731+.086*r,.269+.164*t,tint(0x496d3f,.951+.144*t),2)
     B(x+.051,.946,.317+.641*t,g*.826,.276+.109*r,.468+.136*t,tint(0x496637,.886+.145*r),2,0,(t-.5)*.345)
     if(k%3===0)B(x-.022,.092,1.454,.39,.91,.316*t,0x547b46,2)
    })
    soft(0,0,8.49,2.31)
   })
   B(-15.421,6.757,.047,.323,.349,3.486,coffee)
   overheadBar(-15.391,6.898,2.024,-14.351,8.613,5.772,.217,coffee)
   overheadBar(-14.351,8.613,5.772,-12.194,10.451,6.924,.162,coffee)
   for(let k=0;k<12;k++){
    let a=k*2.39,r=3.991-k*.297
    B(-14.294+r*cos(a),8.581+r*sin(a),5.349+.218*k,2.995,2.837,2.213,tint(0xe0e0c4,.897+k*.017),1,.41)
   }
   cover(-3.594,6.442,15.761,22.166)
  })
 })
 function readingLounge(y){
  let colors=[0x376d70,0x984a44,0x75634e,0x3d6667,0xc25a37]
  function seat(x,z,a,c){
   frame(x,z,a,()=>{
    for(let s of pair)for(let t of pair)B(.162*s,.147*t,y,.039,.043,.415,iron)
    B(0,0,y+.395,.467,.429,.103,c,6)
    B(0,-.198,y+.473,.46,.084,.321,c,6)
    B(0,-.197,y+.786,.403,.086,.062,tint(c,1.07),6)
    for(let s of pair)B(s*.191,-.132,y+.471,.079,.229,.184,c,6)
   })
  }
  function planter(x,z,l,n){
   B(x,z,y,l,.451,.153,0xb98351,6)
   B(x,z,y+.134,l-.036,.413,.486,0xf3eddb,6)
   B(x,z,y+.58,l+.031,.461,.082,cream)
   line(n,l-.095,(u,g,k)=>{
    B(x+u,z,y+.661,.229,.237,.209,0xe4dcca,6)
    B(x+u,z,y+.86,.244,.249,.027,0x54412d)
    B(x+u,z,y+.884,.209,.226,.241,0x416e46,2)
    for(let s of pair)B(x+u+s*.084,z+.069*s,y+.982,.162,.137,noise(k,s)*.183+.086,0x5d8948,2)
   })
  }
  function desk(x,z,w,d){
   for(let s of pair)for(let t of pair)B(x+(w/2-.11)*s,z+(d/2-.097)*t,y,.069,.077,.727,0xa36d42)
   B(x,z,y+.696,w,d,.073,0xc28b56,6)
   B(x+.071,z-.471,y+.769,.297,.232,.029,0x4d5966)
   B(x+.074,z-.467,y+.796,.282,.22,.019,cream)
   B(x+.218,z-.482,y+.813,.018,.169,.023,ink)
   B(x+.062,z+.404,y+.769,.105,.109,.188,cream,6)
   B(x+.062,z+.404,y+.947,.112,.116,.027,coffee)
  }
  for(let i=0;i<2;i++){
   let x=-6.896+2.369*i
   desk(x,-17.46,1.053,2.743)
   for(let s of pair)for(let j=-1;j<=1;j++)seat(x+s*.789,-17.459+j*.794,90*s,0xaf7e56)
   planter(x,-19.284,2.119,4)
  }
  desk(-2.213,-16.891,1.091,2.082)
  for(let s of pair)for(let j=0;j<2;j++)seat(-2.213+.864*s,-17.322+.824*j,90*s,colors[(4+j+s)%5])
  planter(-2.186,-18.879,2.191,4)
  desk(.792,-17.568,1.069,2.819)
  for(let s of pair)for(let j=-1;j<=1;j++)seat(.792+.828*s,-17.561+.79*j,90*s,colors[(3+j+s)%5])
  planter(.783,-19.129,2.031,4)
  desk(.387,-21.719,1.087,2.826)
  for(let s of pair)for(let j=-1;j<=1;j++)seat(.387+.852*s,-21.719+.825*j,90*s,0xb68158)
  planter(.479,-23.39,2.18,4)
  for(let [x,z,i] of [[-7.148,-21.107,1],[-4.401,-20.994,0],[-2.134,-20.821,3],[-6.584,-23.672,2],[-2.669,-23.477,4]]){
   B(x,z,y,.433,.433,.071,iron,6)
   B(x,z,y+.057,.076,.074,.626,steel)
   for(let a of [0,45])frame(x,z,a,()=>B(0,0,y+.631,.763,.755,.084,0xf2dfbe,6))
   for(let k=0;k<3;k++){
    let a=k*120+38+i*21
    seat(x+.836*sin(a*D),z-.836*cos(a*D),a,colors[(i+k)%5])
   }
  }
  for(let x of [-7.383,-1.653])planter(x,-24.883,1.909,4)
  for(let j=0;j<4;j++){
   let z=-10.622-j*4.213
   B(-11.927,z,y,.645,2.241,.711,0xb98953,6)
   B(-11.883,z,y+.707,.853,2.277,.074,0xe2b179,6)
   seat(-11.096,z+.447,90,colors[j])
   seat(-11.096,z-.431,90,colors[(j+1)%5])
   B(-11.748,z-.421,y+.788,.339,.467,.031,slate)
   B(-11.878,z-.421,y+.827,.064,.448,.261,ink)
   B(-11.841,z-.421,y+.857,.014,.422,.198,0x568995,4)
   B(-12.024,z+.581,y+.779,.109,.103,.435,iron)
   B(-11.912,z+.581,y+1.196,.468,.202,.091,glow,4)
  }
  frame(-9.27,-15.249,90,()=>{
   B(0,0,y,.576,.336,.062,ink,6)
   B(0,0,y+.033,.059,.065,.751,steel)
   board(0,0,y+.695,'共享学习区',.789,.263,0x255373,cream)
  })
 }
 // North dining hall. Shared counter line and individual front-of-house layouts.
 function mealRoom(k,y){
  const tea=0x528c88,linen=0xeadfc9,oak=0xbc865c,orange=0xcf602f,green=0x2c6453,led=0xfff8e2
  const accent=[0xc35427,0x168478,0x97604a][k],pad=[0x6c97af,0x305777,0x687960][k]
  const menus=[['家常小炒','风味面档','蒸点','明档快餐','饮品'],['现炒时蔬','煲仔饭','自选称重','汤面','咖啡'],['主食','本帮风味','盖浇饭','轻食','茶饮']][k]
  for(let j=-4;j<=4;j++){
   let x=j*4.11
   if(j>=3&&k<2)continue
   B(x,0,y+3.691,.133,25.683,.166,ink)
   for(let z of [-3.51,3.51])B(x+.266,z,y+3.553,.052,17.983,.078,j===2?0x784336:ink)
   if(k===2&&j<3)line(11,4.094,(u,g,l)=>B(x+u,0,y+3.448,.263,25.533,.175,l%3?0x916448:0xc69565))
  }
  for(let j=-3;j<=3;j++){
   let z=j*3.51
   B(-3.934,z,y+3.628,30.018,.153,.174,ink)
   if(j%2)B(-3.934,z-.642,y+3.391,30.018,.517,.236,0x545858,18)
   for(let i=-4;i<=4;i++){
    let x=i*3.68
    if(i>2&&abs(j)<2&&k<2)continue
    if((i+1)%3===0&&j%3===1){
     B(x,z,y+3.355,1.042,1.042,.189,0xe2dccc)
     B(x,z,y+3.307,.858,.858,.061,0x98988e,18)
     B(x,z,y+3.253,.748,.751,.059,0xf1ebde)
    }else{
     B(x,z,y+3.189,.041,.043,.677,ink)
     B(x,z,y+3.172,.282,.282,.203,ink)
     B(x,z,y+3.119,.223,.223,.067,led,4)
     if(k===2)B(x,z,y+3.194,2.461,.081,.068,led,4)
    }
   }
  }
  for(let [x,z] of [[-16.72,6.013],[-16.712,-6.099],[6.865,-6.252],[6.865,5.628],[-6.471,-6.19]]){
   B(x,z,y,.777,.779,3.949,linen,12)
   B(x,z,y+.035,.796,.796,.173,steel,6)
   B(x,z,y+3.036,.869,.866,.246,led,4)
  }
  B(-3.846,-11.768,y,30.214,1.995,3.691,linen,12)
  B(-3.846,-8.987,y,30.214,1.296,.897,steel)
  B(-3.846,-8.991,y+.891,30.216,1.547,.099,0xeee8de,6)
  B(-3.846,-8.306,y+.089,30.111,.126,.119,iron,6)
  for(let j=0;j<5;j++){
   let x=-15.893+j*6.023,c=[0x254756,green,0x73412e][k]
   B(x,-9.388,y+2.271,6.01,2.422,.998,0xc1b29a)
   B(x,-8.146,y+2.273,5.97,.137,.978,c,6)
   B(x,-8.083,y+2.187,6.026,.236,.075,led,4)
   B(x-2.367,-8.051,y+2.317,.948,.067,.888,accent)
   sign(x-2.367,-7.988,y+2.757,String(k+1)+'0'+(j+1),.814,.467,cream,true)
   sign(x-.557,-8.031,y+2.872,menus[j],2.638,.477,0xfffaef,true)
   sign(x-.557,-8.032,y+2.51,'北食堂 / '+(k+1)+'F',1.878,.171,0xf3dcaa,true)
   for(let a of pair){
    let u=x+1.809+a*.496,t=(j+k+(a+1)*.5)%5
    B(u,-8.041,y+2.361,.949,.089,.797,0xffefce,4)
    B(u,-7.998,y+2.426,.803,.052,.668,0x916f50)
    if(t===4){
     B(u,-7.949,y+2.547,.327,.037,.409,0xfff6d7,6)
     B(u,-7.927,y+2.695,.337,.021,.093,accent)
     B(u,-7.932,y+2.942,.375,.027,.051,coffee)
    }else{
     for(let m=-1;m<=1;m++)B(u,-7.942,y+2.497+.169*(m+1),m?.433:.553,.056,.186,cream)
     for(let m=0;m<8;m++){
      let ang=m*Math.PI/4
      B(u+.161*cos(ang),-7.901,y+2.704+.124*sin(ang),.146,.041,.126,[0xc86032,0x799746,0xe1ad5c,0xb16337][(m+t)%4],6)
     }
    }
   }
   B(x,-9.678,y+1.994,4.641,1.56,.246,0x968674,18)
   B(x,-9.051,y+1.931,4.312,.171,.068,glow,4)
   B(x-2.917,-9.872,y,.204,2.607,2.488,linen,12)
   B(x,-8.639,y+1.626,5.74,.507,.065,0xb2bcb8,6)
   B(x,-8.506,y+1.527,5.771,.041,.086,0x64919a)
   B(x,-10.677,y+1.097,4.998,.189,.743,steel,18)
   B(x,-8.309,y+.229,5.881,.115,.558,0xadb7ae,18)
   for(let a=-2;a<=2;a++){
    let u=x+a*1.016
    B(u,-8.593,y+.963,.036,.039,.713,steel,6)
    B(u,-8.901,y+.976,.722,.617,.123,steel,6)
    B(u,-8.917,y+1.088,.636,.539,.028,coffee)
    for(let r=0;r<4;r++){
     B(u+(r%2-.5)*.278,-8.932+(.5-Math.floor(r/2))*.217,y+1.115,.257,.191,.066+noise(a,j,r)*.058,[0xad502a,0x699344,0xeac578,0x925b35][(k+j+a+6)%4],6)
    }
   }
   B(x+2.181,-8.422,y+.967,.085,.088,.482,iron)
   B(x+2.181,-8.422,y+1.225,.547,.099,.393,ink,6)
   B(x+2.181,-8.359,y+1.267,.473,.032,.319,0x447387,4)
   sign(x+2.181,-8.319,y+1.432,'校园卡',.396,.118,led,true)
  }
  function setting(x,z,h,i){
   if(i%3===0){
    B(x,z,h,.391,.274,.023,[tea,0xceb389,steel][k])
    B(x-.076,z,h+.022,.167,.177,.106,cream,6)
    B(x-.076,z,h+.122,.156,.158,.018,i%2?cream:0xa7693e)
    for(let s of pair)B(x+.115+s*.018,z,h+.023,.013,.228,.014,0x75492c)
   }else{
    B(x,z,h,.181,.116,.123,0xe7cfac)
    B(x,z,h+.122,.117,.043,.049,cream)
    if(i%2)B(x+.149,z,h,.108,.107,.187,0xd9ece2,6)
   }
  }
  function chair(x,z,a,c){
   frame(x,z,a,()=>{
    B(0,0,y+.453,.467,.445,.072,c,6)
    B(0,.207,y+.515,.491,.065,.386,c,6)
    for(let s of pair)for(let t of pair)B(.183*s,.166*t,y,.037,.041,.465,iron)
   })
  }
  function bistro(x,z,a,r,i,blank=false){
   let dx=sin(a*D),dz=-cos(a*D)
   frame(x,z,0,()=>prism(r,.069,y+.756,i%2?linen:0x675d53,8))
   B(x,z,y+.036,.104,.101,.725,ink)
   B(x,z,y+.029,.414,.412,.059,ink,6)
   chair(x-.662*dx,z-.662*dz,a,i%2?tea:0xbe806d)
   if(!blank)chair(x+.663*dx,z+.663*dz,a+180,i%2?0x88999a:0xda9262)
   if(i%3!==2)setting(x,z,y+.827,i)
  }
  function seats(x,z,wide,i,side=false){
   const w=wide?2.461:1.396
   B(x,z,y+.759,w,.814,.089,i%2?oak:linen,6)
   B(x,z,y+.721,w-.04,.789,.041,0x77583f)
   for(let s of pair)for(let t of pair)B(x+s*(w/2-.129),z+t*.31,y,.067,.068,.742,s===1?oak:0x935d3c)
   for(let a of pair)if(!side||a===1){
    let n=wide?3:2
    line(n,w,(u,p,j)=>chair(x+u,z+a*(.664+.093*sin(i+j)),(a>0?0:180)+6*sin(j+i),[tea,pad,0xb8ad94,0xcf774f][(i+j+(a>0?1:0))%4]))
   }
   if(i%3)setting(x-.253,z,y+.851,i%4)
  }
  function hanging(x,z,a=0){
   B(x,z,y+2.287,.033,.034,1.423,ink)
   if(!a){
    for(let i=0;i<=3;i++)B(x+.196*cos(i*1.62),z+.176*sin(i*1.62),y+2.21+.102*sin(i*4.256),.248,.238,.217,i%2?glow:led,4)
   }else{
    B(x,z,y+2.306,.528,.528,.162,a===1?tea:0xa95f33,6)
    B(x,z,y+2.448,.294,.294,.105,a===1?tea:0xa95f33,6)
    B(x,z,y+2.261,.456,.448,.052,glow,4)
   }
  }
  // Separate layouts follow the original photo references, from the curved 1F
  // lounge to the slatted 2F banquettes and timber-framed 3F group tables.
  if(k===0){
   const x=-7.731,z=1.095
   frame(x,z,0,()=>prism(.632,3.941,y,orange,12))
   for(let i=0;i<32;i++)frame(x,z,i*11.25,()=>B(0,.646,y,.066,.069,3.821,i%3?0xde5c30:orange))
   for(let i=0;i<64;i++){
    let a=5.625*i,r=a*D,u=x+3.873*cos(r),v=z+3.012*sin(r)
    frame(u,v,90+atan2(3.873*sin(r),3.012*cos(r))/D,()=>{
     B(0,0,y+2.795,.391,.092,.398,i%4?0x225fae:0x214ac5,6)
     B(0,0,y+2.759,.413,.096,.041,0x7ab5fa,4)
     if(i%5===0)B(0,0,y+3.125,.037,.039,.771,iron)
    })
   }
   for(let i=0;i<22;i++){
    let a=16+i*7.03,t=a*D,h=1.387+.327*cos(3.21*t+.78)
    frame(x,z,a+90,()=>{
     B(0,-2.11,y,.288,.118,h,0xc7bfae)
     B(0,-2.306,y+.287,.333,.621,.372,0xe37a3f,6)
     B(0,-2.164,y+.515,.288,.158,.439,orange)
    })
    if(i%4===1)bistro(x+3.176*cos(t),z+3.176*sin(t),a-90,.416,i,true)
   }
   for(let i=0;i<4;i++){
    let x=-13.99,z=-3.176+i*3.049
    for(let j=0;j<16;j++)frame(x,z,200+j*9.32,()=>{
     B(0,-1.412,y,.292,.141,1.422,linen)
     B(0,-1.291,y+.418,.245,.159,.763,pad)
     B(0,-1.094,y+.074,.244,.388,.499,bone)
    })
    bistro(x-.067,z,-90,.465,4+i,true)
    hanging(x,z)
    frame(x,z,0,()=>prism(1.063,.063,y+3.088,i%2?tea:0xa8bdb9,10))
   }
   for(let j=0;j<3;j++){
    seats(-9.35+j*2.441,-3.872,false,j)
    hanging(-9.35+j*2.441,-3.872,j%2)
   }
   // The central counter has ten insulated pots with lid knobs and individual lights.
   let u=4.305,v=-1.964
   B(u,v,y,2.962,6.126,.918,steel,18)
   B(u,v,y+.879,3.115,6.237,.124,0xe9dfcd,6)
   B(u,v,y+2.481,3.303,6.354,.696,linen)
   B(u,v+3.194,y+2.523,3.344,.091,.607,0x90a4a6)
   sign(u,v+3.272,y+2.832,'自 选 餐 台',2.247,.302,iron)
   B(u,v,y+.996,.276,5.919,1.576,linen)
   for(let s of pair)for(let j=0;j<5;j++)frame(u+1.061*s,v-2.347+j*1.175,0,()=>{
    prism(.364,.227,y+.989,0x9dadad,8)
    prism(.339,.04,y+1.214,j%2?0xa45a31:0x819c47,8)
    prism(.357,.085,y+1.423,0xc9cfca,8)
    B(0,0,y+1.512,.127,.126,.103,ink,6)
    B(0,0,y+2.438,.187,.189,.052,led,4)
   })
  }else if(k===1){
   for(let row=0;row<2;row++){
    let z=-3.564+row*6.823
    B(-9.921,z,y+.049,13.286,.549,1.092,linen)
    B(-9.921,z+.242,y+.645,13.236,.146,.725,pad)
    B(-9.921,z+.591,y+.18,13.243,.637,.403,0xac845a)
    B(-9.921,z,y+3.119,13.817,1.874,.247,linen,6)
    B(-9.921,z+.856,y+3.077,13.427,.051,.044,led,4)
    for(let i=0;i<46;i++){
     let x=-16.316+i*.284
     B(x,z,y+1.141,.064,.307,1.965,i%3?0x489475:0x557866,0,0,16*D)
     B(x,z+.317,y+.657,.019,.027,.679,0x1c3344)
    }
    for(let i=0;i<6;i++){
     let x=-15.496+i*2.228
     seats(x,z+1.253,false,i+row,true)
     hanging(x,z+1.253,1)
    }
   }
   for(let j=0;j<10;j++){
    let x=-16.014+j*1.264
    B(x,-8.73,y+.954,1.211,.775,.309,steel)
    frame(x,-8.732,0,()=>{
     prism(.292,.166,y+1.224,iron,8)
     prism(.338,.041,y+1.384,0xc2c1ad,8)
     B(0,0,y+1.411,.141,.135,.119,ink)
    })
    B(x-.494,-8.837,y+1.081,.064,.061,1.009,steel)
    B(x-.494,-8.822,y+1.851,.356,.115,.235,ink)
    B(x-.494,-8.753,y+1.872,.306,.026,.191,0x97d8e5,4)
   }
  }else{
   for(let j=0;j<3;j++){
    let x=-14.861+j*4.827
    for(let s of pair){
     B(x+s*2.191,-.221,y,.104,8.023,3.024,ink)
     B(x+s*2.191,-.205,y+.656,.147,7.736,1.803,0xceb796,29)
     B(x+s*2.191,-.214,y+.249,.133,7.862,.449,0x73817c)
     B(x+s*2.191,-.221,y+2.493,.139,7.741,.441,0x63838e)
    }
    for(let i=0;i<11;i++){
     B(x,-4.084+i*.741,y+3.051,4.36,.068,.083,ink)
     if(i%3===0)B(x,-4.084+i*.741,y+3.008,2.81,.079,.04,led,4)
    }
    B(x,-4.256,y+.216,4.414,.151,2.851,linen)
    B(x,-.981,y+.793,1.073,5.974,.087,linen,6)
    for(let s of pair){
     B(x,-.981+2.858*s,y+.051,1.076,.104,.763,linen)
     for(let r=0;r<5;r++)chair(x+.789*s,-3.295+1.123*r,s===1?-90:90,r%2?tea:0xb5b29f)
    }
    for(let r=0;r<3;r++)setting(x,-3.161+r*1.85,y+.881,r)
    bistro(x,5.631,90,.467,j)
    hanging(x,5.631,2)
   }
  }
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){
   let x=3.861+i*4.57,z=-3.848+j*4.081
   if(k===0&&i===0&&j<2)continue
   seats(x,z,true,i+j*2+k)
   hanging(x,z,k===2?2:k)
  }
  for(let i=0;i<8;i++){
   let x=i<4?-16.607+i*3.67:4.225+(i-4)*3.899
   seats(x,10.119,true,i+k)
   hanging(x,10.119,1+(i+k)%2)
  }
  B(k?15.635:15.432,-12.479,y,k?7.236:7.642,.47,3.561,linen)
  // The ground-floor stair stringer only leaves the west end of this panel
  // visible from the forecourt. Put the level number in that opening.
  B(k?15.635:14.976,-12.156,y+.839,k?5.142:6.46,.211,2.058,0x233e48)
  sign(k?14.121:12.904,-12.022,y+1.887,'0'+(k+1),k?1.751:1.909,1.339,0xffcf87,true)
  sign(16.663,-12.022,y+2.036,['一层餐厅','二层餐厅','三层餐厅'][k],2.569,.553,cream,true)
  sign(16.657,-12.022,y+1.498,'江湾北食堂',2.211,.272,cream,true)
 }
 // 16 号楼迎新日。两组玻璃门按实拍布置，右侧靠外的一扇撑开 78 度。
 function residence16(){
  const alu=0x70787c,rim=0x353a3d,mortar=0x79675a
  for(let [x,w] of [[0,.692],[-2.797,.526],[2.797,.526]]){
   B(x,-.416,.023,w,1.421,3.843,x===0?0xb5947b:cream,12)
   B(x,.334,.201,w+.006,.129,1.271,mortar,12)
   for(let y of [.44,.853,1.27])B(x,.398,y,w,.014,.021,coffee)
   B(x,.319,1.458,w+.043,.195,.065,0xb9ac9c,6)
   B(x,.307,1.524,w,.043,2.294,x===0?0xd6af97:0xffeacc)
  }
  B(0,-.311,3.061,6.148,1.297,.789,cream,12)
  B(0,.342,3.052,6.158,.113,.083,bone,6)
  B(0,-1.754,3.082,5.56,3.84,.374,0xc4baa4)
  B(0,-1.655,.032,5.329,3.644,.344,0xb8b9ad,12,-.721)
  B(0,-3.364,.301,5.316,.157,2.903,0xc2baa0)
  B(0,-3.244,.414,5.244,.073,.193,0x776959)
  for(let s of pair){
   B(s*2.659,-1.773,.337,.139,3.812,2.865,0xcac3ad)
   B(s*2.582,-1.647,.385,.041,3.552,.157,0x5d5446)
   B(s*1.43,-1.727,3.019,.357,1.331,.068,0x645b4e)
   B(s*1.43,-1.727,3.001,.319,1.283,.022,0xfff4d6,4)
  }
  // 值班台上的纸质档案、文件夹和门内的三层抽屉。
  B(2.184,-2.092,.369,.923,1.638,.941,0x765644)
  B(2.146,-2.04,1.295,1.012,1.7,.059,0xbbb5a0)
  for(let j=0;j<6;j++)B(1.814+.024*cos(4*j),-1.596+.019*sin(6*j),1.346+j*.079,.279,.373,.073,j%2?0xb4a07c:0xdbcfa8,0,0,(j%2?3:-6)*D)
  B(2.185,-2.407,1.359,.134,.492,.349,0x375b56)
  B(-1.838,-2.972,.381,1.299,.409,1.29,0x4c554d)
  for(let j=0;j<3;j++){
   let y=.645+j*.413
   B(-1.83,-2.753,y-.191,1.219,.028,.381,0x798178)
   B(-1.83,-2.731,y+.014,.218,.021,.053,rim)
   B(-1.83,-2.718,y+.057,.223,.039,.018,0xbbb8a8)
   B(-2.204,-2.736,y+.015,.161,.009,.069,bone)
  }
  for(let j=0;j<5;j++){
   let z=-2.271-j*.082,h=.261+.033*sin(j*1.903)
   B(1.974,z,1.352,.259,.072,h,[0xa76246,0xc5a16a,0x325b5b][j%3])
   B(1.841,z,1.352+h-.098,.011,.047,.061,cream)
  }
  for(let z of [-1.677,-2.466]){
   B(1.716,z,.391,.022,.739,.889,coffee)
   B(1.688,z+.255,.916,.034,.022,.188,steel)
  }
  for(let s of pair){
   let m=s*1.479
   B(m,.208,2.568,2.094,.073,.439,0x49635c,14)
   B(m,.209,.364,2.144,.168,.047,0x7c7569)
   for(let j of [2.57,3.022])B(m,.216,j-.03,2.171,.138,.061,rim)
   for(let k of pair){
    B(m+1.059*k,.214,.384,.068,.141,2.668,rim)
    B(m+1.014*k,.214,.414,.047,.099,2.132,ink)
    const open=s>0&&k>0
    frame(m+k*.99,.248,open?-91:0,()=>frame(-k*.495,0,0,()=>{
     B(0,.004,.516,.802,.036,1.924,0x426267,14)
     for(let t of pair){
      B(.448*t,0,.414,.092,.089,2.132,alu)
      B(.402*t,.005,.523,.023,.052,1.914,rim)
      B(0,0,1.413+t*.998,.975,.097,.134,alu)
      B(-k*.363,t*.111,1.198,.031,.032,.592,0xbaaf99)
      for(let y of [1.268,1.701])B(-k*.363,t*.074,y,.025,.112,.028,0xbaaf99)
     }
     for(let y of [.736,1.603,2.319])B(k*.451,.046,y-.041,.089,.021,.081,rim)
     if(k>0)B(.177,.074,2.459,.191,.072,.068,steel)
     if(s<0){
      let y=1.376+(k<0?.068:0)
      B(0,.031,y,.711,.031,.886,0xf3efe7)
      B(0,.057,y+.798,.698,.016,.076,k<0?0xd53f30:0x428b92)
      B(0,.057,y+.021,.702,.016,.029,sky)
      for(let j=0;j<4;j++)B(.128*(j-1.5),.06,y+.474,.086,.011,.093,[0x2487b8,0xd44536,ink,steel][j])
      for(let j=0;j<7;j++)B(.021*cos(j),.057,y+.123+j*.041,.502+.083*sin(j),.012,.014,slate)
      sign(0,.067,y+.701,k<0?'新生须知':'报到指南',.528,.123,0xb62e2b)
     }else{
      B(0,.042,1.469,.795,.021,.092,0xa05442)
      B(.063,.036,1.713,.146,.016,.146,0xac4032)
      if(open)B(-.349,-.031,.37,.119,.207,.049,0xa49e88)
      else{
       B(-.318,.046,1.475,.131,.019,.701,0xc12721)
       for(let j=0;j<5;j++)B(-.318,.062,2.053-.129*j,.057,.011,.065,brass)
       B(.065,.062,1.585,.203,.016,.287,cream)
       for(let j=0;j<7;j++)B(.057,.077,1.827-.024*j,.115+.033*cos(j),.009,.007,slate)
      }
     }
    }))
   }
  }
  B(0,2.891,.003,5.946,1.653,.06,pave,12,-.6)
  B(0,1.198,.032,5.769,2.212,.349,0xd9c9bb,12,-.614)
  B(0,2.467,.057,5.769,.362,.171,0xcbb7a5,12,-.614)
  for(let [y,z] of [[.383,2.297],[.229,2.649]]){
   for(let t of [.053,.082,.111])B(0,z-t,y,5.689,.009,.003,cement)
   B(0,z,y-.044,5.767,.024,.04,0xb8a798)
  }
  for(let j=-3;j<=3;j++)B(0,.391,2.874+j*.094,[.653,.631,.528,.329][abs(j)],.103,.096,0x382c28)
  lettering(0,.466,2.917,'16',.409,.409,0xfffbf2)
  B(1.408,.273,2.628,.573,.034,.189,0xbf251c)
  sign(1.408,.301,2.721,'欢迎新同学',.527,.129,brass,true)
  B(2.804,.434,1.384,.128,.068,.204,rim)
  B(2.804,.473,1.461,.099,.018,.099,glass)
  B(2.804,.488,1.556,.049,.012,.012,0x86ccab,4)
  for(let j of [-1,0,1]){
   B(j*1.945,.365,3.405,.149,.105,.231,rim)
   B(j*1.945,.438,3.47,.094,.082,.097,0xfff2d4,4)
  }
  for(let z of [.235,.964,1.642,2.31])B(0,z,3.772,6.147,.086,.069,rim)
  for(let j=-3;j<=3;j++){
   let x=j*6.069/6
   B(x,1.238,3.704,.087,2.318,.169,rim)
   B(x,.347,3.576,.144,.083,.312,alu)
   if(abs(j)===3)overheadBar(x,.165,4.853,x,2.294,3.896,.047,alu)
  }
  B(0,1.263,3.881,6.19,2.303,.042,0x638489,31)
  B(0,2.391,3.784,6.248,.094,.17,rim)
 }
 // 4 号楼。超市、活动中心的两组台阶错开，凉架在西侧树池背后。
 function activityHome(){
  const wall=0xc58d62,stone=0xefd49b,trim=0x997b53,cap=0xb39971,dark=0x413d34
  function volume(x,z,w,d,h){
   B(x,z,0,w,d,h,wall,11)
   B(x,z,.013,w+.117,d+.12,1.117,0x735041,12)
   B(x,z,1.099,w+.258,d+.15,.106,trim)
   B(x,z,h-.521,w+.215,d+.21,.238,cap)
   B(x,z,h-.269,w+.472,d+.45,.21,stone,6)
   B(x,z,h-.063,w+.601,d+.625,.09,trim)
   B(x,z,h-.016,w-.226,d-.146,.179,0x9c9484,49)
   cover(x,z,w,d)
  }
  volume(-5.495,-1.457,13.616,10.762,6.827)
  volume(5.077,1.53,13.943,11.83,9.671)
  for(let a of [180,90,-90])frame(0,0,a,()=>{
   for(let j=-2;j<=2;j++)for(let y of [2.381,5.431]){
    let x=1.862*j+(a===90?-1.49:1.227)
    if(a===180){
     panes(x+4.744,6.884,y-.857,1.312,1.714,sky,54)
     panes(x-6.335,4.428,y-.857,1.331,1.714,sky,54)
    }else{
     panes(x,a>0?12.32:12.061,y-.857,1.243,1.715,sky,54)
     B(x,a>0?12.362:12.112,y-.939,1.451,.197,.124,stone,6)
    }
   }
  })
  for(let j=0;j<4;j++){
   B(-8.733+j*1.953,-4.22,6.817,1.252,1.77,.757,steel,19)
   B(-8.733+j*1.953,-4.22,7.567,.881,.887,.106,iron,18)
  }
  for(let [x,z,w,p,n] of [[5.512,7.482,5.681,7.239,6],[-6.966,3.961,8.839,9.328,10]]){
   B(x,z,.246,w+.3,.261,3.414,0x9c795f,12)
   B(x,z+.162,.239,w,.179,3.233,dark)
   line(n,w,(u,g,j)=>{
    panes(x+u,z+.282,.393,g-.084,2.783,glass,14,j)
    B(x+u,z+.388,2.684,g-.031,.061,.077,dark)
    B(x+u,z+.392,.431,g-.017,.069,.157,dark)
    if(j>0&&j<n-1){
     B(x+u+(j%2?1:-1)*.302,z+.436,1.223,.037,.051,.717,sand)
     if(j===1||j===n-2)B(x+u,z+.392,1.714,.243,.036,.32,0xae3332)
    }
   })
   if(n===6)board(x,z+.446,3.304,'复旦学生超市  江湾店',w+.169,.318,0x4f4744,cream)
   B(x,z+1.134,.069,p,1.989,.267,pave,12,-.854)
   B(x,z+2.276,.069,p,.331,.138,cement,12)
  }
  B(-7.167,4.791,3.593,10.898,2.365,.22,steel,6)
  for(let j=-2;j<=2;j++){
   let x=-7.187+j*1.947
   B(x,4.001,4.081,1.681,.184,1.273,stone,6)
   panes(x,4.113,4.151,1.545,1.132,sky)
   B(x,5.37,3.528,.187,.178,.072,glow,4)
  }
  for(let y of [4.04,5.525,6.198])B(-6.775,4.011,y-.077,11.381,.241,.154,stone)
  frame(5.512,7.453,0,()=>{
   for(let [y,h,c] of [[3.769,.162,trim],[4.175,.794,stone],[4.698,.226,stone],[6.993,.121,cap],[7.211,.196,stone],[8.804,.133,cap],[9.014,.161,stone]])
    B(0,.136,y-h/2,13.137,.293,h,c,6)
   for(let j=-5;j<=5;j++){
    B(j*1.096,.319,3.879,.057,.116,.646,cap)
    if(abs(j)>1)B(j*.771,.149,7.576,.231,.195,.806,stone)
   }
   line(18,5.796,(x,g)=>{
    let h=1.119-.101*x*x
    B(x,.062,4.817,g+.005,.155,h,dark)
    B(x,.203,4.699+h,g+.055,.304,.199,stone)
   })
   for(let j=-2;j<=2;j++){
    let x=j*1.425
    B(x,.166,4.728,.134,.153,1.268-.097*x*x,stone)
   }
   B(0,.204,5.744,.393,.241,.639,stone)
   eye(0,.164,7.961,.724,0x606960,stone)
   for(let s of pair){
    let x=s*5.879
    volume(x,-1.247,s<0?3.595:2.398,3.581,s<0?10.469:9.989)
    B(x,.628,.199,2.108,.357,1.678,0x8a6150,11)
    B(x,.628,1.771,2.406,.489,.177,stone)
    B(x,.628,1.918,1.359,.201,4.729,dark)
    for(let t of [-1,0,1]){
     let z=.731+(t?0:.107)
     B(x+t*.4,z,1.991,.348,.044,4.62,0x8a8b7a,29)
     for(let k=0;k<5;k++)B(x+t*.4,z+.044,2.568+k*.851,.396,.065,.058,dark)
    }
    for(let y of [7.092,7.387])B(x,.585,y-.096,s<0?3.877:2.621,.361,.191,stone,6)
    B(x,.628,7.854,1.526,.217,1.527,stone)
    B(x,.772,8.007,1.218,.122,1.214,0x796a57)
    B(x,.844,8.065,1.132,.046,1.115,0xaaaba1,18)
   }
  })
  for(let [j,t] of ['江湾生活园区','学生活动中心'].entries())lettering(-1.418-.334*j,8.048,5.181,t,2.472,.352,cream,true)
  board(-1.516,8.145,1.446,'4 号楼',.791,.351,0xa02e20,brass)
  // The student centre apron follows the three road bends in jwStreetReturns.
  B(-6.994,5.81,.019,10.587,4.019,.052,0xddd0ba,12,-.968)

  B(-11.812,9.042,0,3.032,4.37,.421,0x967c65,12)
  B(-11.812,9.042,.409,3.121,4.516,.106,0xc3a27b)
  B(-11.812,9.042,.503,2.67,4.143,.09,0x66704b,10)
  current.jwPlanters.push([...dot(-11.811,9.046),7.904])
  for(let j=0;j<4;j++){
   let z=2.481+j*2.045
   B(-13.733,z,.076,.251,.313,3.307,0xac8c71)
   B(-13.733,z,3.214,.389,.618,.173,0x947554)
  }
  for(let x of [-14.273,-13.417])B(x,5.394,3.313,.113,7.418,.213,0x71604a)
  for(let j=0;j<18;j++)B(-13.89,1.706+j*.437,3.514,1.961,.121,.133,0xae9070)
  B(-13.734,5.166,0,1.072,6.736,.405,0x9a7e6b)
  B(-13.753,5.166,.379,1.18,6.815,.161,0xcca381)
  cover(.671,11.754,25.081,8.781,0,.097)
  for(let [u,v,n] of [[-9.322,11.818,3],[-3.912,13.025,6],[8.937,11.173,3]]){
   for(let j=0;j<n;j++)parkJW(u+j*.967+.206*noise(u,j),v-.57+1.028*noise(v,j)+.36*sin(j*2.329),.079,(120-59*noise(v,u,j))*D,j+3,(j+round(v))%3!==1,-1,false)
  }
 }
 function bicycleLane16(){
  // Yellow centre line stops before the landing. The two racks leave a full-width crossing.
  // The tapered cycle apron is laid by jwVillagePassage with the road returns.
  // Set back the first and last marks from the edge of the tiled bay.
  for(let i=1;i<11;i++){
   const z=-70.386-i*3.32
   if(abs(z+88.56)>3.923)B(-9.447,z,.042,.085,1.7,.006,0xe8b843)
  }
  for(let s of pair){
   for(let t of [2.743,4.015]){
    let z=-88.565+s*t
    B(-9.148,z,.054,.129,.122,.668,0x387296)
    for(let y of [.23,.445])B(-9.148,z,y,.158,.16,.116,cream)
    B(-9.148,z,.057,.226,.223,.127,ink)
   }
   B(-9.148,-88.565+s*3.379,.579,.048,1.267,.046,steel)
  }
  B(-18.06,-68.129,.005,12.297,2.989,.045,0xb8aa93,12,-.836)
  let k=0
  for(let [u,v,n,a,dx,dz] of [[-21.934,-67.612,7,-86,1.13,0],[-11.186,-73.172,5,183,0,-.986],[-10.967,-80.03,5,178,0,-.974],[-10.785,-95.135,7,177,0,-1.041]]){
   for(let j=0;j<n;j++){
    let x=u+j*dx+noise(u,j)*.203,z=v+j*dz+noise(v,j)*.192,yaw=a-6+noise(u,v,j)*13
    parkJW(x,z,.055,-yaw*D,2+j,j%6!==4,j===3?-1:[1,2,7,5,2,7][k++%6])
   }
  }
  cover(-10.213,-88.446,4.974,34.947,0,.145)
  for(let z of [-78.371,-93.69,-103.181])current.jwPlanters.push([...dot(-11.177,z),6.109])
 }
 // 生活园区 0 号楼。店面分格取自国权北路一侧，用切角门廊连接光华餐厅。
 function villageShops(){
  const dz=-3.984,stone=0xe6ceb0,edge=0xf1ddbe,red=0x724d40,dark=0x463e37,base=0x594339
  const run=[-47.463,-45.147,-42.695,-37.411,-32.214,-26.869,-21.049,-15.435]
  const outline=[[-15.435,dz],[-15.435,-13.794],[-38.041,-13.794],[-47.463,-24.686],[-47.463,-54.563],[-58.192,-54.563],[-58.192,-11.845],[-47.463,dz]]
  // The two shallow wings share one parapet line and a continuous tiled plinth.
  function top(x,z,w,d){
   B(x,z,4.106,w,d,4.38,stone,12)
   B(x,z,8.48,w,d,.183,0x8d8579,49)
   cover(x,z,w,d)
  }
  top(-31.449,-8.889,32.028,9.81)
  top(-52.826,-33.202,10.729,42.717)
  B(-28.843,-10.662,.021,26.815,6.249,4.091,stone,12)
  B(-52.826,-36.382,.016,10.729,36.362,4.098,stone,11)
  for(let j=0;j<10;j++){
   let w=(j+.5)*1.073,front=-11.845+.7861*(j+.013)
   top(-58.192+w,(-11.845+front)*.5,1.075,front+11.845)
   let x=-47.463+(j+.5)*.9422,v=-24.686+1.0892*(j+.5),d=-13.794-v
   top(x,(v-13.794)/2,.945,d)
   B(x,(v-13.794)/2,0,.945,d,4.116,stone,12)
  }
  for(let j=0;j<outline.length;j++){
   let [x,z]=outline[j],[u,v]=outline[(j+1)%outline.length]
   between(x,z,u,v,l=>{
    for(let [y,h,d,c] of [[4.142,.143,.159,bronze],[4.411,.273,.181,edge],[4.67,.1,.24,sand],[7.943,.161,.156,sand],[8.255,.274,.237,edge],[8.489,.144,.354,bronze],[8.685,.294,.319,stone],[8.882,.136,.373,edge]])
     B(0,.011,y-h*.5,l+.176,d,h,c,6)
    if(j===7)return
    line(max(1,round(l/4.843)),l,(a,g)=>{
     panes(a,.124,5.041,g*.692,2.249,glass,51)
     B(a,.109,4.852,g*.721,.284,.176,sand,6)
     B(a,.113,7.305,g*.732,.264,.118,edge)
     B(a,.208,5.046,.074,.065,2.253,dark)
     if(j===6)return
     B(a,0,.039,g+.032,.289,4.098,stone,11)
     panes(a,.207,.913,g*.63,2.316,glass,54)
     B(a,.19,3.193,g*.757,.296,.138,sand)
     post(a-g*.5+.063,.176,.514,.037,4.292,red,base,1.093)
    })
   })
  }
  B(-31.449,dz-1.234,.037,32.716,4.913,.294,0xc9c0af,12,-.721)
  B(-31.449,dz+1.342,.026,32.716,.319,.178,0xb6a690,12)
  B(-31.449,dz+1.537,.034,32.716,.179,.064,pave,12)
  for(let [j,u] of run.entries()){
   B(u,dz+.023,.06,.704,.769,5.036,red,11)
   B(u,dz+.065,.006,.842,.952,1.581,base,12)
   B(u,dz+.102,1.489,.871,1.003,.134,sand,6)
   B(u,dz+.044,4.687,.831,.951,.28,coffee)
   B(u,dz+.049,4.944,.962,1.012,.106,sand,6)
   if(j===7)break
   let x=(run[j+1]+u)/2,width=run[j+1]-u,W=width-.824,hw=width*.624
   B(x,dz+.073,4.797,hw+.103,.224,2.321,base)
   panes(x,dz+.195,4.84,hw,2.237,glass,51,j)
   B(x,dz+.169,4.72,hw+.185,.362,.138,sand,6)
   B(x,dz+.113,7.224,hw+.439,.336,.113,edge,6)
   if(j<2){
    B(x,dz-.184,.266,W+.217,.215,3.874,base)
    panes(x,dz-.061,.328,W+.217,2.971,glass,51,j)
    continue
   }
   let lawson=j===6,print=j===5,fresh=j===2,black=j===3||j===4
   let colour=lawson?0x2175b4:print?0xeeeae2:fresh?0x74b738:j===3?0x292321:0x393435
   B(x,dz+.213,3.022,width-.102,.413,.993,0x473e38)
   B(x,dz+.477,3.089,width-.241,.127,.844,colour,6)
   B(x,dz+.356,3.988,width-.261,.89,.099,dark)
   B(x,dz+.157,2.963,W+.366,.631,.107,dark)
   for(let s of pair){
    B(x+s*W*.268,dz+.627,4.122,W*.429,.393,.076,steel)
    B(x+s*W*.268,dz+.782,4.092,W*.422,.074,.038,cream,4)
    let u=x+s*(width*.5-.831)
    B(u,dz+.532,4.641,.839,.456,.533,0xb7b6b2,19)
    B(u,dz+.522,4.578,.978,.587,.077,iron)
   }
   if(lawson){
    for(let s of pair)B(x,dz+.556,3.499+s*.31,width-.317,.026,.048,0xd7edef,4)
    lettering(x-.193,dz+.623,3.528,'LAWSON',2.561,.479,0xffffff,false,true)
    lettering(x+1.268,dz+.627,3.526,'罗森',.444,.213,cream,true,true)
   }else if(print){
    sign(x-1.08,dz+.552,3.514,'阿英全剪',1.638,.391,0x9d3b23)
    sign(x+1.493,dz+.552,3.514,'校园图文',1.902,.398,0x306794)
    for(let s of pair)for(let k=0;k<7;k++)B(x+s*2.238,dz+.298,1.803+k*.152,.139,.061,.091,k%2?sky:rose)
   }else if(black){
    B(x-W*.368,dz+.61,3.309,.499,.051,.498,brass,4)
    B(x-W*.368,dz+.643,3.372,.201,.073,.372,bronze)
    for(let s of pair)B(x+.413,dz+.566,3.496+s*.251,2.811,.063,.031,brass)
   }
   // Leave the serving window open between the fixed jambs so the display is visible.
   B(x,dz-3.38,.217,W+.337,.158,3.904,lawson?0xedd8ac:print?0xeae4d2:fresh?0xd1d6ae:0x92664b)
   for(let s of pair)B(x+s*W*.5,dz-1.632,.064,.088,3.396,3.993,pave)
   B(x,dz-1.559,2.976,W,3.41,1.154,0xd4cebb)
   for(let q=0;q<3;q++)B(x,dz-.529-q*1.081,2.902,W-.482,.131,.081,0xfff8da,4)
   line(5,W,(a,g,t)=>{
    B(x+a-g*.5,dz-.096,.36,.063,.08,2.618,dark)
    B(x+a,dz-.036,.364,g,.071,.483,dark)
    B(x+a,dz-.027,2.57,g,.089,.429,glass,14)
    if(t===1||t===2)B(x+a+(t===1?1:-1)*.353,dz+.036,1.119,.039,.064,.469,steel)
    if(!t)B(x+a,dz-.016,1.611,.426,.028,.555,lawson?0xaf3324:0xd7ab6e)
   })
   B(x+.627,dz-1.826,.33,2.271,.622,.994,lawson?0xd8b895:print?0xb3ada1:0x75584c)
   B(x+.617,dz-1.783,1.296,2.306,.705,.114,pave)
   B(x+.347,dz-1.786,1.384,.56,.12,.352,ink,0,0,14*D)
   if(lawson||fresh){
    for(let m=0;m<4;m++){
     B(x,dz-2.871,.654+m*.446,W-.067,.579,.06,0xe8dcc4)
     for(let l=0;l<18;l++){
      let u=x+(l-8.5)*.213,c=[0xdb6255,0xdada99,0x458c7d,0xf4d2a6,0x75a7ad,0xe69743][(m*7+Math.floor(l/3))%6]
      B(u,dz-2.76,.7+m*.447,.189,.211,.268,c)
      B(u,dz-2.623,.827+m*.447,.166,.067,.071,cream)
     }
    }
   }else{
    for(const s of pair)B(x+s*.945,dz-3,1.398,.941,.174,.827,black?0x895749:0x7a949f)
    // One recessed cabinet carries all three front drawers down to the floor.
    const u=x-W*.382
    B(u,dz-1.257,.331,.559,.764,1.271,0x775e48)
    for(const y of [.752,1.068,1.404])B(u,dz-1.257,y,.617,.831,.221,pave)
   }
  }
  B(-46.69,dz+.69,.582,.93,.908,5.733,0x633227)
  B(-46.69,dz+1.196,.715,.753,.187,5.397,0x7d221b)
  B(-46.69,dz+1.318,5.251,.618,.103,.616,brass,4)
  lettering(-46.69,dz+1.339,3.252,'江湾光华餐厅',3.786,.598,0xf64736,true,true)
  for(let x of [-54.919,-49.377])frame(x,-32.273,90,()=>condenser(0,0,8.65,3,5.807))
  for(let j=0;j<7;j++)B(-19.854-j*3.903,-11.189,8.686,1.327,1.03,.748,steel,19)
  frame(-52.837,-7.926,36.232,guanghuaRoom)
 }
 // 按园区实拍还原转角取餐台、浅木饰面、玻璃保温柜和青绿色灯箱。
 function guanghuaRoom(){
  const paleOak=0xe8cda6,mint=0x83c4ba,black=0x2d3437,warm=0xfff4da
  B(0,-.467,4.106,13.323,.969,4.378,0xe6ceb0,12)
  B(0,-.467,8.48,13.323,.969,.183,0x8d8579,49)
  B(0,-3.978,.036,9.456,10.084,.292,0xefe8d8,12,-.657)
  B(0,-4.466,3.986,9.491,9.049,.184,bone)
  B(0,-9.019,.292,9.477,.214,3.812,mint)
  B(0,1.357,.038,8.077,.698,.168,cement,12)
  B(0,2.035,.023,8.114,.729,.055,pave,12)
  for(let s of pair){
   B(s*4.614,-4.492,.298,.224,9.123,3.717,cream)
   B(s*5.461,-.091,.069,2.314,.426,4.047,bronze,11)
   panes(s*5.431,.169,.756,1.837,2.581,glass,51)
   B(s*2.898,.041,.321,3.394,.171,.621,bronze,12)
   B(s*2.898,.043,.939,3.394,.156,1.776,sky,51,.31)
   B(s*2.898,.038,2.704,3.394,.183,.251,ink)
   for(let j of [1.191,2.279,3.39,4.499])B(j*s,.138,.327,.093,.142,2.535,ink)
   B(s*3.354,2.163,.069,.169,.169,2.964,ink)
   for(let x of [.968,3.79])B(s*x,-3.017,3.916,.186,5.534,.072,warm,4)
   frame(s*1.14,.189,s*87,()=>{
    B(-.481*s,0,.413,.968,.124,2.289,glass,14)
    B(-.836*s,.069,1.191,.041,.085,.531,brass)
   })
  }
  B(0,0,2.742,9.773,.485,1.386,bone,12)
  B(0,1.069,3.003,7.711,2.653,.223,steel,6)
  B(0,2.318,3.088,7.818,.138,.479,0x574239)
  B(0,2.323,3.051,7.727,.149,.058,0xeda551,4)
  sign(0,2.41,3.324,'光华餐厅',2.491,.432,cream,true)
  B(0,-7.105,3.069,8.938,3.767,.971,mint)
  B(0,-8.639,.343,8.732,.633,1.104,steel,6)
  B(0,-8.579,1.446,8.778,.759,.096,bone,6)
  for(let j=-3;j<=3;j++){
   B(j*1.124,-8.596,1.538,.811,.535,.352,0x778889,18)
   B(j*1.124,-8.569,1.896,.798,.539,.047,cream)
   B(j*1.124,-8.57,1.92,.269,.081,.098,iron)
  }
  const menu=[0xb54830,0xf1b150,0xa25632,0x7aaf47,0xf6df9a,0xc05b39]
  function counter(x1,z1,x2,z2,lead){
   between(x1,z1,x2,z2,w=>{
    B(0,0,.331,w+.053,.677,.966,paleOak)
    B(0,.019,.333,w+.052,.716,.096,0xa5886d)
    B(0,0,1.296,w+.119,.794,.073,0xfff9eb,6)
    line(round(w/.115),w,u=>B(u,.349,.425,.013,.029,.871,0xd6b88c))
    B(0,-.272,3.221,w+.097,1.309,.846,mint)
    B(0,-.21,2.676,w+.089,1.119,.624,black)
    B(0,-.528,2.559,w-.073,.681,.131,ink)
    B(0,-.533,2.527,w-.156,.568,.055,warm,4)
    line(lead?4:3,w,(u,g,j)=>{
     B(u,.363,2.71,g-.057,.048,.541,0x695445)
     B(u,.395,2.792,g*.707,.038,.383,cream)
     B(u,.396,2.864,g*.834,.037,.239,warm)
     for(let n=0;n<8;n++){
      let x=u+.236*g*cos(n*2.435),y=2.939+.107*sin(n*2.457)
      B(x,.431+n*.003,y,g*.161,.047,.082+((n+j)%3)*.031,menu[(j*5+n*3+round(x*7)+36)%6])
     }
    })
    for(let s of pair){
     let x=s*w*.242
     if(lead){
      B(x,-.013,1.377,w*.432,.613,.056,black)
      B(x,-.014,2.041,w*.432,.612,.049,black)
      B(x,-.037,1.699,w*.407,.536,.04,steel)
      for(let t of [-1,0,1])B(x+t*w*.204,.274,1.379,.041,.071,.669,black)
      for(let y of [1.436,1.741]){
       B(x,-.025,y,w*.392,.392,.038,cream)
       for(let j=-2;j<=2;j++)B(x+.182*j,-.013,y+.034,.154,.289,.108,menu[(j+3+(s>0?1:0))%6])
      }
     }else{
      B(x,.042,1.355,.427,.321,.051,cream)
      B(x,-.01,1.411,.094,.089,.181,iron)
      B(x,.057,1.528,.383,.067,.278,ink)
      B(x,.097,1.559,.321,.031,.204,sea,3,.29)
      B(x,-.126,2.123,.137,.136,.407,steel)
     }
    }
   })
  }
  counter(-1.648,-4.715,1.648,-4.715,true)
  counter(-4.51,-6.161,-1.648,-4.715,false)
  counter(1.648,-4.715,4.51,-6.161,false)
  for(let s of pair){
   let x=3.663*s
   B(x,-2.16,.334,.131,.131,.694,bronze)
   B(x,-2.16,1.026,.881,1.297,.078,bone,6)
   for(let j of pair){
    let z=-2.16+j*.992
    for(let t of pair)for(let k of pair)B(x+t*.19,z+k*.199,.332,.054,.054,.454,biscuit)
    B(x,z,.754,.481,.478,.061,cream,6)
    B(x,z+j*.206,.811,.478,.071,.468,cream,6)
   }
  }
 }
 // 浅金属檐和独立蓝色楼牌。地面坡道与门槛衔接，扶手外保留人行道。
 function dormPorch(i,b){
  const alu=0x454248,stone=0xd5c8b4,light=0xb1b4af
  B(0,.149,2.539,7.55,.181,.429,0x463d39)
  B(0,.266,2.539,4.465,.184,.206,glass,14)
  for(let s of pair){
   for(let j=1;j<=(i===0?1:2);j++){
    let x=s*(j===1?1.666:.558)
    B(x,.274,.142,1.127,.142,2.416,alu)
    B(x,.287,.199,1.011,.199,2.271,glass,14,j*.239)
    B(x,.41,.737,1.071,.061,.049,alu)
    B(x-s*.376,.426,1.002,.047,.077,.546,sand)
   }
   B(s*1.096,.277,.119,.091,.168,2.561,alu)
   B(s*2.904,.327,.067,1.148,.087,2.545,glass,51,.314)
   for(let t of pair)B(s*2.904+t*.576,.418,.058,.068,.117,2.577,alu)
   B(s*2.904,.401,.725,1.144,.107,.065,alu)
   B(s*3.704,.47,.006,.541,1.044,2.963,stone,12)
   B(s*3.704,.481,.018,.56,1.101,.304,0x81776c)
   B(s*3.524,1.019,1.371,.147,.103,.326,alu)
   B(s*3.524,1.081,1.529,.096,.014,.143,0x939d96)
   for(let z of [.965,1.815,2.666])B(s*3.419,z,.018,.052,.052,.897,steel)
   for(let y of [.291,.599,.872])B(s*3.419,1.846,y,.046,1.753,.046,light)
  }
  B(0,1.157,b-.334,8.538,2.456,.211,0x413939)
  B(0,1.182,b-.127,8.615,2.545,.099,0x867c6c,6)
  B(0,2.255,b-.413,8.519,.167,.101,0x534b46)
  for(let j=-4;j<=4;j++){
   B(j*.906,1.162,b-.386,.031,2.236,.066,0x6d655f)
   if(j%2)B(j*.906,1.623,b-.416,.141,.137,.038,0xffedce,4)
  }
  B(0,i?.932:.9635,0,6.723,i?1.984:1.921,.119,0xb6b2a6,12,-.776)
  B(0,2.331,.019,6.777,.937,.058,0xc9c5b9,12)
  B(0,1.197,.119,3.698,.914,.013,0x534f45)
  frame(i===2?5.026:-5.026,2.324,0,()=>{
   B(0,0,.004,1.413,.443,.145,cement,12)
   B(0,0,.135,1.21,.253,1.993,0x1f4193,6)
   B(.537,0,.151,.128,.274,1.958,0xd7ecfb,6)
   B(.424,0,.15,.046,.271,1.957,0x4b9abd)
   B(.572,.011,.687,.196,.282,.436,0x00a6a8)
   for(let z of [.159,-.159])frame(0,z,z<0?180:0,()=>{
    lettering(-.201,.021,1.566,String(i+1),.901,1.108,cream)
    sign(-.066,.027,.847,'学生公寓',.917,.181,0xf3fcff)
    B(-.066,.019,.247,.902,.026,.457,bone)
    for(let j=0;j<5;j++)B(-.301+j*.125,.037,.277,.036,.014,.352,0x65a7c8)
   })
  })
 }
 // 北区 1 号楼展示段。公共门厅、裸露管线走廊、双床样间与盥洗台只复原实拍所示细部。
 function dormSample(){
  const pearl=0xf8f5ea,light=0xf4f5f1,tile=0xb8bbbe,base=0x454649,pipe=0x929995,oak=0xd6b187
  const edge=0xe1c09c,mapBlue=0x315393,roomFloor=.119
  B(-1.158,-4.918,.007,26.158,9.842,.112,tile,12,-.796)
  B(-1.158,-4.917,2.991,26.158,9.834,.081,light)
  B(-12.503,-4.914,.116,3.468,9.831,2.901,pearl)
  B(11.236,-4.914,.116,1.37,9.831,2.901,pearl)
  B(0,-9.697,.119,21.541,.173,2.886,pearl)
  for(let [x0,x1] of [[-10.775,-2.327],[2.327,10.553]]){
   B((x0+x1)*.5,-.103,.109,x1-x0,.209,2.96,pearl)
   B((x0+x1)*.5,.014,0,x1-x0,.032,.475,0x827868,12)
  }
  // A central lobby meets the long cross-corridor. Dark bands follow the polished floor.
  for(let [x0,x1] of [[-10.755,-9.671],[-6.082,-2.11],[2.131,3.048],[7.375,10.581]])
   B((x0+x1)*.5,-3.425,.119,x1-x0,6.564,2.899,pearl)
  for(let x of [-2.059,2.079]){
   B(x,-3.371,.112,.119,6.613,.137,base)
   B(x*.841,-3.182,.118,.133,6.371,.006,base)
  }
  for(let z of [-6.939,-9.375]){
   B(-.093,z,.119,21.323,.179,.007,base)
   B(-.114,z,2.532,21.347,.086,.06,ink)
  }
  B(-.118,-9.576,.119,21.366,.079,.128,base)
  B(-.085,-8.149,2.814,21.344,2.918,.219,iron,18)
  B(-.085,-7.635,2.766,21.426,.624,.118,0xd9ae35,6)
  for(let [z,w,h,c] of [[-8.807,.131,.117,pipe],[-8.625,.097,.087,steel],[-8.282,.194,.192,light],[-8.022,.081,.106,pipe],[-7.17,.061,.092,ink]])
   B(-.092,z,2.742-h,21.379,w,h,c)
  for(let j=-6;j<=6;j++){
   let x=j*1.639
   B(x,-8.136,2.501,.064,2.577,.064,ink)
   for(let z of [-8.279,-8.807])B(x,z,2.55,.047,.228,.214,z<-8.6?ink:0xa34437)
   if(!(j%2)){
    B(x,-7.916,2.445,.357,.273,.125,ink)
    B(x,-7.916,2.399,.216,.184,.064,0xfff9ed,4)
    B(x,-8.835,2.469,.178,.164,.279,steel)
   }
  }
  // Ceiling grilles in the entry hall end where the exposed runs begin.
  B(.011,-3.391,2.747,4.262,6.696,.304,0xbdbeb4,18)
  for(let s of pair){
   B(s*.837,-3.398,2.688,.155,6.694,.079,light,4)
   for(let j=0;j<14;j++)B(s*(.076+j*.151),-3.405,2.721,.031,6.685,.036,0x717570)
  }
  for(let z of [-1.012,-3.372,-5.733])B(0,z,2.684,4.114,.044,.062,ink)
  function panelDoor(x,z,a,wood=true){
   frame(x,z,a,()=>{
    B(0,0,roomFloor,1.106,.119,2.228,0x77736e)
    B(0,.061,roomFloor+.015,1.011,.077,2.139,wood?oak:0xe6e6e2)
    if(wood)for(let j=-3;j<4;j++)B(j*.134,.105,roomFloor+.038,.013,.013,2.081,sand)
    B(.344,.139,.947,.106,.081,.218,ink)
    B(.286,.196,1.061,.188,.032,.042,steel)
    B(.763,.057,1.517,.321,.036,.174,mapBlue)
   })
  }
  for(let x of [-9.457,-6.027,-2.31,2.049,4.641,8.273])panelDoor(x,-9.561,0)
  for(let x of [-4.999,8.885])panelDoor(x,-6.702,180)
  panelDoor(2.133,-3.733,90,false)
  panelDoor(-2.113,-2.277,-90)
  frame(-2.114,-5.579,-90,()=>{
   B(0,0,.959,1.034,.087,1.134,0xbed5e0)
   B(0,.047,1.859,1.044,.042,.224,mapBlue)
   sign(0,.083,1.967,'楼层索引',.769,.182,cream,true)
   for(let j of [-1,1]){
    for(let k=0;k<4;k++)B(j*.27,.064,1.106+k*.163,.315,.019,.132,k%2?steel:sky)
    B(j*.089,.072,1.091,.041,.026,.583,mapBlue)
   }
  })
  frame(.041,-9.571,0,()=>{
   B(0,.052,1.782,1.841,.093,.326,mapBlue)
   sign(0,.119,1.943,'公共走廊',1.187,.261,cream,true)
   for(let s of pair){
    B(.764*s,.116,1.916,.171,.033,.042,cream)
    for(let t of pair)B(.813*s,.119,1.913+t*.041,.046,.041,.061,cream)
   }
  })
  function opening(x0,x1,u,label){
   for(let [a,b] of [[x0,u-.632],[u+.632,x1]]){
    const x=(a+b)*.5
    B(x,-6.631,.119,b-a,.144,2.926,pearl)
    B(x,-6.716,.119,b-a,.066,.127,base)
   }
   B(u,-6.631,2.374,1.271,.145,.656,pearl)
   B(u,-6.641,2.291,1.344,.214,.119,oak,6)
   for(let s of pair)B(u+s*.633,-6.635,.114,.073,.198,2.214,oak,6)
   B(u+.783,-6.718,1.587,.602,.068,.273,mapBlue)
   frame(u+.783,-6.767,180,()=>sign(0,0,1.724,label,.532,.191,cream,true))
   B(u-.593,-6.045,.123,.083,1.106,2.147,oak)
   B(u-.518,-5.688,1.018,.119,.174,.059,steel)
  }
  opening(-9.671,-6.082,-8.057,'盥洗室')
  opening(3.048,7.375,5.134,'样板间')
  function windowBay(x,w){
   B(x,-.197,.456,w,.152,2.382,ink)
   B(x,-.311,.505,w-.148,.093,2.226,0xa7d7e6)
   B(x,-.303,.462,w-.173,.136,1.042,0x8facbd,14)
   B(x,-.392,.338,w+.231,.351,.121,cream,6)
   for(let s of pair)B(x+w*.446*s,-.367,.504,.088,.107,2.239,ink)
   for(let y of [1.014,1.537,2.497])B(x,-.381,y,w-.104,.106,.083,ink)
   B(x+w*.091,-.381,1.561,.073,.135,1.061,ink)
   B(x,-.439,1.422,w+.103,.093,.068,steel)
  }
  windowBay(5.194,2.507)
  B(5.214,-3.366,.115,4.311,6.435,.012,0xbfccc6,12,-.652)
  B(5.214,-3.358,2.856,4.306,6.468,.158,pearl)
  for(let z of [-2.134,-4.853]){
   B(5.272,z,2.841,.206,1.468,.026,steel)
   B(5.272,z,2.806,.121,1.421,.038,0xfff9e7,4)
  }
  // Two pine slat beds with their shared tall headboard. The window desk faces daylight.
  for(let z of [-1.764,-4.244]){
   let x=3.743
   for(let s of pair){
    B(x+s*.492,z,.481,.087,2.138,.181,edge,6)
    B(x,z+s*1.018,.484,1.061,.083,.16,oak)
    for(let t of pair)B(x+s*.474,z+t*.964,.125,.047,.047,.39,steel)
    B(x,z+s*.973,.193,.973,.04,.039,steel)
   }
   line(18,1.986,(v,g,j)=>B(x,z+v,.607,.952,g-.009,.057,j%3?0xf1cea2:0xe2b786,6))
  }
  B(3.722,-.681,.461,1.097,.097,.635,edge,6)
  B(3.717,-2.966,.133,1.176,.135,1.998,oak,6)
  for(let s of pair)B(3.718+s*.554,-3.073,.128,.059,.261,2.047,bone)
  for(let y of [1.631,2.087])B(3.718,-3.074,y,1.175,.316,.077,edge,6)
  for(let z of [-.646,-2.953,-5.214])B(3.788,z,2.339,1.242,.059,.041,light)
  for(let x of [3.198,4.363])B(x,-2.928,2.354,.038,4.821,.047,light)
  B(7.054,-4.869,.119,.671,2.818,2.291,oak,6)
  for(let j=0;j<4;j++){
   let z=-5.902+j*.693
   B(6.692,z,.137,.079,.671,2.269,j%2?0xe7c6a4:edge,6)
   B(6.629,z+(j%2?.264:-.264),1.018,.052,.041,.241,iron)
  }
  for(let z of [-1.015,-2.878]){
   B(6.936,z,.128,.815,.085,.741,oak)
   B(6.963,z,.112,.786,.092,.097,bronze)
  }
  B(6.944,-1.976,.826,.858,2.103,.092,edge,6)
  B(7.163,-2.768,.921,.303,.512,.49,bone)
  for(let y of [1.116,1.307])B(7.037,-2.768,y,.082,.517,.041,oak)
  B(6.126,-1.893,.547,.457,.494,.069,bone,6)
  for(let s of pair)for(let t of pair)B(6.119+s*.187,-1.891+t*.211,.127,.044,.044,.461,oak)
  B(5.921,-1.893,.583,.069,.534,.514,bone,6)
  B(5.966,-1.893,.591,.219,.538,.053,edge)
  // Warm grey tile, dark-framed window, continuous counter with two inset rectangular basins.
  const buff=0xb2a898,grout=0x8c887c
  B(-7.86,-3.345,.118,3.563,6.369,.012,0xc6c1b5,12,-.604)
  for(let x of [-9.62,-6.131]){
   B(x,-3.357,.119,.123,6.366,2.877,buff,12)
   for(let j=1;j<=4;j++)B(x,-3.361,.127+.588*j,.141,6.367,.011,grout)
  }
  B(-8.033,-.171,.13,3.264,.15,2.861,buff,12)
  windowBay(-7.846,2.489)
  B(-8.976,-1.193,.129,1.162,1.861,2.833,buff,12)
  B(-6.638,-1.504,.121,.971,1.042,2.874,buff,12)
  B(-7.81,-3.356,2.819,3.412,6.381,.207,pearl)
  for(let z of [-1.499,-3.699,-5.797])B(-7.878,z,2.788,.628,.659,.064,0xfff9e4,4)
  B(-9.19,-4.176,.762,.847,2.991,.157,0xf1e8d4,6)
  for(let x of [-9.489,-8.849])B(x,-4.176,.918,.183,2.991,.121,0xf6eedb,6)
  for(let [z,l] of [[-5.555,.231],[-4.194,.684],[-2.806,.268]])B(-9.167,z,.918,.483,l,.121,0xf6eedb,6)
  B(-9.535,-4.176,.986,.101,2.982,1.518,0xb8d0d2)
  for(let z of [-5.674,-4.18,-2.674])B(-9.491,z,1.007,.095,.063,1.501,oak)
  for(let z of [-5.021,-3.374]){
   B(-9.167,z,.914,.482,.979,.028,0xd5cbb7)
   B(-9.167,z,.942,.451,.884,.018,0xf6efdc)
   B(-9.144,z,.959,.053,.057,.011,steel)
   B(-9.433,z,.992,.071,.069,.26,steel)
   B(-9.337,z,1.216,.211,.049,.054,steel)
   B(-9.251,z,1.165,.063,.067,.095,steel)
   B(-9.431,z,1.276,.044,.131,.039,iron)
   B(-9.149,z,.467,.076,.078,.306,steel)
   B(-9.334,z,.46,.405,.076,.087,steel)
  }
 }
}
