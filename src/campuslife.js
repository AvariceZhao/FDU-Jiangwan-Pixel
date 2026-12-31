// Verified outdoor campus landmarks and street furniture grounded in real-world
// photographs, campus video walkthroughs and official Jiangwan Campus notices.
// Shared identically between the local full edition and the public edition.
function jwCampusLife(site){
 const prior=seed
 seed=741923
 const metal=0xa5b0b3,dark=0x313944,bright=0xdde4df
 const stone=0xe0d1b3,cornice=0xe7dbc2,plinth=0x4f4944,fudanBlue=0x1f4b8e
 const fudanRed=0xb52424,amber=0xe58a3c,chalk=0xf2efe6,wood=0x8f623c

 // Helper: local +Z of lettering() faces along world direction (fx, fz) when
 // placed inside at(x, z, atan2(fx, fz), fn). For double-sided signs, always
 // wrap the back face inside at(0, 0, PI, ...) so characters never mirror.
 function doubleText(zOff,y,text,length,size,c=chalk,lit=true,brush=false){
  lettering(0,zOff,y,text,length,size,c,false,lit,brush)
  at(0,0,PI,()=>lettering(0,zOff,y,text,length,size,c,false,lit,brush))
 }

 // Shared wood-and-iron curved park bench (seen in v3_tour 05:47 & 25-07)
 function parkBench(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,2.05,.72,0,.85)
   for(let i=0;i<5;i++)B(0,-.19+i*.09,.43,1.88,.07,.038,i%2?0x996441:0xa87148,6)
   for(let i=0;i<3;i++)B(0,.24+i*.035,.58+i*.11,1.88,.045,.085,i%2?0x915f3d:0xa67046,6)
   for(const s of duo){
    const u=s*.76
    B(u,0,gy,.08,.56,.07,dark,6)
    overheadBar(u,-.20,gy+.07,u,-.16,.43,.055,dark)
    overheadBar(u,.18,gy+.07,u,.22,.43,.055,dark)
    overheadBar(u,.20,.43,u,.32,.86,.05,dark)
    overheadBar(u,-.18,.43,u,-.16,.61,.04,dark)
    overheadBar(u,-.16,.61,u,.24,.61,.04,dark)
   }
  })
 }

 // Shared double-compartment roadside trash bin (seen in v2_ayan 08:32)
 function twinBin(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,1.02,.52,0,.85)
   for(const s of duo){
    const bx=s*.235,accent=s<0?0x5ab2b5:0x7c8285
    B(bx,0,gy,.42,.40,.11,0x585f60,6)
    B(bx,0,gy+.11,.41,.39,.68,s<0?0x268e96:0x474a50,6)
    B(bx,0,gy+.77,.44,.44,.06,accent,6)
    B(bx,0,gy+.83,.42,.40,.06,0xafb6b8,6)
    for(const t of duo){
     B(bx,.195*t,gy+.64,.34,.025,.12,0x1d2024,6)
    }
    at(0,0,0,()=>lettering(bx,.215,gy+.42,s<0?'可回收':'其他',.28,.085,chalk,false,false))
    at(0,0,PI,()=>lettering(-bx,.215,gy+.42,s<0?'可回收':'其他',.28,.085,chalk,false,false))
   }
  })
 }

 // Low black square bollard path light (seen in v2_ayan 09:02)
 function bollardLamp(x,z,addLight=false){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.18,.18,.08,0x454b52,6)
  B(x,z,gy+.08,.12,.12,.68,0x272d34,6)
  B(x,z,gy+.62,.14,.14,.14,0xffe8a8,bulb,.86)
  B(x,z,gy+.76,.16,.16,.06,0x272d34,6)
  if(addLight)lamps.push([x,gy+.69,z,3.6])
 }

 // Terracotta/wooden vertical-slat square planter box (seen in v2_spot_2042s.jpg & bio)
 function woodPlanter(x,z,ang,size=.92,h=.72){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,size+.18,size+.18,0,.9)
   B(0,0,gy,size,size,.08,0x6e472d,6)
   B(0,0,gy+.08,size-.06,size-.06,h-.16,0x8f5633,6)
   // Vertical wood slats on all 4 faces
   for(let f=0;f<4;f++)at(0,0,f*H,()=>{
    const n=6
    for(let i=0;i<n;i++){
     const u=((i+.5)/n-.5)*(size-.08)
     B(u,size*.5-.02,gy+.08,(size-.12)/n*.74,.045,h-.15,i%2?0x9f6239:0xb07043,6)
    }
   })
   B(0,0,gy+h-.08,size+.04,size+.04,.08,0x7d4c2c,6)
   B(0,0,gy+h-.04,size-.14,size-.14,.05,0x4c3726,6)
   // Lush layered shrub + accent blooms
   B(0,0,gy+h,size*.78,size*.78,.32,0x4b7734,2)
   B(.08,-.06,gy+h+.22,size*.56,size*.54,.24,0x62913e,2)
   for(let i=0;i<4;i++){
    const a=i*H+.35
    B(cos(a)*size*.22,sin(a)*size*.22,gy+h+.30,.14,.14,.10,i%2?0xf08c45:0xffe26b,6)
   }
  })
 }

 // 1. 宣传栏校车站 · Four shallow arches and three narrow paired piers.
 // The approach is a single widened section of the surveyed perimeter walk.
 ;(function shuttleArcade(){
  const cx=837.7,cz=728.29,back=14.55,front=18.48,base=.058
  const piers=[-81,-65.85,-60.05,-39.75,-33.95,-13.65,-7.85,7.3].map(a=>a*rad)
  const start=piers[0]-.065,end=piers[7]+.065
  const travertine=0xe4d6bc,shadow=0xaf9e83,frame=0x33363a,seat=0x936248
  const xy=(r,t)=>[cx+r*cos(t),cz+r*sin(t)]
  const place=(r,t,build)=>at(...xy(r,t),H-t,build,base)
  const point=(r,t,y)=>[cx+r*cos(t),base+y,cz+r*sin(t)]
  // Side, soffit and coping meet on identical radial seams. Normals point
  // out of the solid, including the underside above the waiting area.
  function panel(a,b,c,d,col){
   const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2]
   const vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
   const l=uy*vz-uz*vy,m=uz*vx-ux*vz,n=ux*vy-uy*vx,len=hypot(l,m,n)
   const {p,i,n:normals,c:colors,uv,code}=facets,idx=p.length/3
   const rgb=[(col>>16&255)/255,(col>>8&255)/255,(col&255)/255]
   for(const v of [a,b,c,d]){
    p.push(...v)
    normals.push(l/len,m/len,n/len)
    colors.push(...rgb,m>0?6:0)
    uv.push((v[0]-current.cx)/current.texSize+.5,.5-(v[2]-current.cz)/current.texSize)
    code.push(0,0)
   }
   i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
  }
  function section(x,z,a,b,y0,y1,h0,h1,col,soffit,cap,first,last){
   const al=point(x,a,y0),ah=point(x,a,h0),bl=point(x,b,y1),bh=point(x,b,h1)
   const cl=point(z,a,y0),ch=point(z,a,h0),dl=point(z,b,y1),dh=point(z,b,h1)
   panel(cl,ch,dh,dl,col)
   panel(bl,bh,ah,al,col)
   if(soffit)panel(al,cl,dl,bl,soffit)
   if(cap)panel(ah,bh,dh,ch,cap)
   if(first)panel(al,ah,ch,cl,col)
   if(last)panel(dl,dh,bh,bl,col)
  }
  function course(x,z,y,h,col,soffit,cap){
   for(let j=0;j<52;j++)section(x,z,lerp(start,end,j/52),lerp(start,end,(j+1)/52),
    y,y,y+h,y+h,col,soffit,cap,!j,j===51)
  }
  course(13.96,19.06,3.78,.34,travertine,0xd4c7ad,0xb4a791)
  course(13.90,19.12,4.12,.076,0xa99b85,shadow,null)
  course(13.79,19.23,4.196,.156,0xede4cd,0xd3c5ae,0xc5b9a6)
  course(13.84,19.18,4.352,.092,0x6e7374,null,0x919594)
  course(13.98,19.04,4.444,.046,0x848688,null,0x9b9c98)
  for(let j=0;j<=13;j++){
   const t=lerp(start,end,(j+.5)/14)
   place(16.51,t,()=>B(0,0,4.49,.058,5.04,.04,0xb5b4ac,6))
   if(j%2)place(19.105,t,()=>{
    overheadBar(0,-.20,4.44,0,.36,4.77,.038,0x505961)
    B(0,.36,4.74,.24,.20,.081,0x44464b,6)
    B(0,.36,4.72,.204,.168,.022,0xf7eddb,bulb,.42)
   })
  }
  for(const t of piers){
   place(front,t,()=>{
    soft(0,0,.99,.93,0,.88)
    B(0,0,0,.69,.80,.135,0x4a413e,6)
    B(0,0,.135,.62,.732,.73,0x675951,12)
    B(0,0,.865,.66,.756,.09,0x96846e,6)
    B(0,0,.955,.55,.67,2.11,travertine,12)
    B(0,0,3.065,.59,.72,.12,shadow,6)
    B(0,0,3.185,.674,.805,.15,cornice,6)
    B(0,0,3.335,.61,.72,.448,travertine,12)
    for(const s of duo)B(.224*s,.344,.98,.04,.024,2.05,0xecdfc6,6)
    B(0,.353,2.32,.14,.05,.39,frame,6)
    B(0,.438,2.39,.074,.146,.09,frame,6)
    B(0,.524,2.44,.176,.167,.234,0xebdfbe,bulb,.61)
    for(const y of [2.41,2.674])B(0,.524,y,.223,.211,.045,frame,6)
   })
   place(back,t,()=>{
    B(0,0,0,.408,.465,.93,plinth,12)
    B(0,0,.93,.372,.414,2.855,stone,12)
    B(0,0,3.60,.46,.57,.184,travertine,6)
   })
  }
  // Red tape guards the two central queues. Leave each end clear for boarding.
  function queue(a,b){
   const r=front-.31,t=(a+b)/2,extent=(b-a)/2-.061
   for(let j=-1;j<=1;j++){
    const p=t+j*extent
    place(r,p,()=>{
     disc(0,0,0,.146,.039,0x6b7070,6,6)
     B(0,0,.039,.052,.052,.83,metal,6)
     B(0,0,.869,.086,.086,.105,frame,6)
     B(0,0,.974,.084,.084,.018,bright,6)
    })
    if(j<1)overheadBar(...xy(r,p),base+.917,...xy(r,p+extent),base+.917,.044,0xb01c30)
   }
  }
  // A run of flat glazed frames between the curved stone piers.
  function display(width,index){
   const w=width-.29
   soft(0,0,w+.22,.94,0,.88)
   B(0,0,0,w,.36,.126,0x45413e,6)
   B(0,0,.126,w,.302,.694,0x6b5851,12)
   B(0,0,.82,w,.35,.104,0xb7a58d,6)
   B(0,0,.924,w,.18,.275,0x4b3937,6)
   B(0,0,1.199,w,.187,1.27,frame,6)
   B(0,.098,1.312,w-.15,.021,.957,0xbbbbae,6)
   B(0,.108,2.25,w-.114,.026,.133,0x872829,6)
   B(0,.01,2.469,w,.116,1.315,0x3f5454,15,.35)
   B(0,0,3.063,w,.148,.056,frame,6)
   const N=width>4?6:4
   for(let j=0;j<=N;j++){
    const x=(w-.086)*(j/N-.5)
    B(x,.04,2.468,.044,.125,1.313,frame,6)
    if(!(j%2))B(x,.128,1.223,.035,.069,1.233,frame,6)
    if(j===N)break
    const step=(w-.086)/N,u=x+step/2,key=(j+index)%4
    const h=key===1?.74:key===2?.65:.807
    const paper=[0xe7e5d5,0xd7e0e1,0xf0ead9,0xd6d6c5][key]
    const accent=[0xa04a36,0x445e89,0x436858,0xa34a3f][key]
    B(u,.122,2.158-h,step*.84,.022,h,paper,6)
    B(u,.137,2.049,step*.719,.011,.073,accent,6)
    if(key%2)B(u-step*.198,.136,1.72,step*.32,.01,.239,0x6c8c96,6)
    for(let m=0;m<4;m++){
     const side=key%2&&m>=1
     B(u+(side?.178:0)*step,.136,1.95-m*.098,(side?.32:m===3?.52:.685)*step,.01,.022,0x8f8d86,6)
    }
   }
   B(0,.124,1.146,w,.118,.073,0x532c2b,6)
   const bench=width>4?2.965:2.30
   soft(0,.68,bench+.16,.805,0,.83)
   for(const s of duo){
    B(s*bench*.396,.69,0,.245,.546,.078,0x9b968e,0)
    B(s*bench*.396,.68,.078,.181,.487,.32,0xd3ccbd,12)
    B(s*bench*.396,.675,.38,.224,.541,.052,0x5a5048,0)
   }
   for(let j=0;j<6;j++)B(0,.438+.096*j,.432,bench,.086,.052,j%2?seat:0xa1724d,0)
   for(const s of duo)B(s*(bench*.49),.687,.421,.056,.581,.066,frame,0)
   B(0,1.79,3.735,1.47,.214,.074,frame,6)
   B(0,1.79,3.715,1.398,.159,.029,0xffecc2,bulb,.67)
   const [x,z]=dot(0,1.79)
   lamps.push([x,base+3.67,z,5.6])
  }
  for(let j=0;j<7;j++){
   const a=piers[j],b=piers[j+1],t=(a+b)/2,da=(b-a)/2
   const narrow=j%2===1,count=narrow?3:14
   const rise=u=>narrow?3.063:3.026+.477*(1-(u*2-1)**2)
   for(let q=0;q<count;q++){
    const u=q/count,v=(q+1)/count,y0=rise(u),y1=rise(v)
    const l=lerp(a,b,u),r=lerp(a,b,v),first=q===0,last=q===count-1
    section(18.174,18.786,l,r,y0,y1,3.78,3.78,travertine,0xb8a98f,null,first,last)
    section(18.785,18.834,l,r,y0,y1,y0+.134,y1+.134,q%2?0xcfbd9e:0xdac9ad,shadow,0xdeceb7,first,last)
    section(18.784,18.859,l,r,y0+.134,y1+.134,y0+.189,y1+.189,0xf2ead3,shadow,0xe1d5b9,first,last)
   }
   if(narrow){
    place(back*cos(da),t,()=>{
     const width=2*back*sin(da)-.25
     B(0,0,0,width,.314,.867,plinth,12)
     B(0,0,.867,width,.247,2.914,stone,12)
     for(const x of [-.35,0,.35])B(x,.129,1.1,.076,.051,2.49,0xd4c4a6,6)
    })
    if(j===5)place(back+1.07,t,()=>{
     soft(0,0,.82,.657,0,.78)
     B(0,0,0,.53,.484,.094,frame,6)
     B(0,0,.094,.49,.448,.698,0xb6412b,6)
     B(0,.224,.593,.331,.015,.112,0x261c1b,6)
     B(0,0,.792,.533,.496,.067,0x54565b,6)
    })
   }else{
    place(back*cos(da),t,()=>display(2*back*sin(da),j/2))
    place(front+.368,t,()=>{
     B(0,0,3.466,.255,.112,.259,0xf0e6d0,6)
     B(0,0,3.705,.328,.152,.077,0xece1c9,6)
    })
    if(j===2||j===4)queue(a,b)
   }
  }
  // A tucked-in timetable to the right of the centre, clear of the ramp.
  place(front-.084,(piers[5]+piers[6])/2,()=>{
   soft(0,0,1.067,.644,0,.94)
   B(0,0,0,.94,.496,.148,0x5c6163,6)
   B(0,0,.148,.851,.31,2.28,0xbec7cc,6)
   B(0,0,2.428,.916,.373,.079,0x79848d,6)
   B(0,.164,.64,.717,.036,1.662,0x243342,6)
   B(0,.184,1.993,.655,.016,.237,fudanBlue,4,.68)
   lettering(0,.201,2.11,'校车时刻',.546,.115,chalk,false,true)
   for(let j=0;j<7;j++){
    B(-.12,.185,.858+j*.148,.281,.016,.049,0xb5c8cf,4,.47)
    B(.186,.185,.858+j*.148,.164,.016,.06,j%3?0x69c4ab:0xf8bc54,4,.7)
   }
   for(let j=0;j<4;j++)B(0,.156,.283+j*.044,.324,.014,.017,0x697784,6)
  })
  for(const t of [start-.021,end+.007])place(19.54,t,()=>{
   soft(0,0,.53,.48,0,.86)
   B(0,0,0,.318,.319,.152,0x73787b,6)
   B(0,0,.152,.089,.089,2.34,metal,6)
   B(0,0,2.01,.804,.1,1.014,fudanBlue,6)
   for(const a of [0,PI])at(0,0,a,()=>{
    B(0,.059,2.069,.711,.021,.56,chalk,6)
    lettering(0,.067,2.82,'校车',.46,.171,chalk,false,true)
    for(let j=0;j<3;j++)B(0,.074,2.17+j*.152,.526,.013,.054,j===2?0xb83f35:fudanBlue,6)
   })
  })
 })()

 // 2. 路口复旦蓝立式校园电子信息柱 (NE corner lawn, facing SW directly at intersection)
 // Shifted east clear of the black lamp post; matches v3_tour 09:47..10:02 (crop_v3_totem.jpg)
 at(878.8,693.8,atan2(855-878.8,712-693.8),()=>{
  const gy=0.0
  soft(0,0,1.35,.55,0,1.0)
  B(0,0,gy,1.22,.34,.12,0x555c63,6)
  B(0,0,gy+.12,1.12,.26,2.48,fudanBlue,6)
  B(.575,0,gy+.12,.055,.26,2.48,amber,6)
  B(-.575,0,gy+.12,.045,.26,2.48,0x16396d,6)
  for(const s of duo)at(0,0,s>0?0:PI,()=>{
   B(.08,.135,gy+.74,.74,.03,1.56,0x1a222c,6)
   B(.08,.148,gy+.79,.66,.015,1.44,0x222f3e,6)
   B(-.04,.142,gy+.28,.40,.025,.40,chalk,6)
   B(-.04,.152,gy+.32,.32,.02,.32,fudanBlue,6)
   lettering(-.04,.168,gy+.48,'旦',.22,.19,chalk,false,true)
  })
  B(0,0,gy+2.60,1.18,.30,.06,0x16396d,6)
 })

 // The two rows in front of the Law School are freestanding metal letters.
 // Build the strokes in relief so the fountain shows through and between them.
 ;(function motto(){
  const x=918,z=642,angle=57.892*rad
  const sx=x+14.4*sin(angle),sz=z+14.4*cos(angle)
  at(sx,sz,angle,()=>{
   const scarlet=0x9f1226,edge=0x85162a,gloss=0xc91e30,page=0xfff8ee
   soft(0,0,6.32,.98,0,.92)
   // The ends are round in elevation. The stone beneath stays visible
   // around both feet and the centre line is continuous along the base.
   B(0,0,0,5.446,.68,.039,edge,6)
   const h=.465,half=2.733,bands=13
   for(let j=0;j<bands;j++){
    const q=2*(j+.5)/bands-1
    B(0,0,.027+j*h/bands,2*half+h*sqrt(1-q*q),.781,h/bands,j===0?edge:j===bands-1?gloss:scarlet,6)
    B(0,.394,.027+j*h/bands,2*half+h*sqrt(1-q*q),.007,h/bands,0x771323,71)
   }
   const base=.027+h
   // Three staggered books. The two page blocks meet at a recessed
   // spine. A pair of continuous red covers frames each white edge.
   const cx=-1.969
   for(let j=0;j<3;j++){
    const y=base+.036+j*.279,offset=j===1?.059:-.026
    const slope=.283,side=.636,dy=side*slope
    for(const sign of duo){
     const start=cx+offset
     const bar=(l,r,b,t,w,col)=>{
      const rmid=(r+l)/2
      B(start+sign*rmid,0,y+b+slope*rmid-t/2,(r-l)*Math.hypot(1,slope),w,t,col,overheadSteel,sign*atan2(slope,1))
     }
     bar(.008,side,.002,.045,.351,scarlet)
     bar(.017,side-.017,.126,.224,.31,page)
     for(let i=0;i<12;i++){
      const a=(i+.5)*.048
      B(start+sign*(.035+a),.158,y+.038+slope*a,.048,.012,.194,0xedecdf,71)
     }
     bar(.003,side,.254,.045,.351,scarlet)
     const left=(j===1)=== (sign>0)
     B(start+sign*(side-.006),0,y+dy-.007,left?.069:.042,.344,.277,scarlet,6)
     if(left)B(start+sign*(side+.026),0,y+dy+.029,.032,.303,.204,edge,6)
    }
    B(cx+offset,0,y-.012,.047,.335,.282,scarlet,6)
    if(j===2){
     for(let i=-14;i<=14;i++){
      const q=i/14,b=1-abs(q)
      B(cx+offset+i*.044,0,y+.264+abs(q)*.173,.044,.348,.021+.345*b,scarlet,6)
     }
    }
   }
   // A 32-unit drawing grid keeps the same outline on phones and on
   // machines with no CJK fonts. The paired horizontal/vertical pieces
   // are merged before instancing to preserve the counters in each glyph.
   const strokes={
    博:[[4,1,4,31],[0,9,11,3],[11,4,21,3],[19,0,3,19],[25,0,4,3],[12,8,19,3],[12,9,3,10],[28,9,3,10],[12,12,19,2],[14,16,15,2],[10,20,22,3],[24,18,4,14],[20,29,7,3],[13,24,4,3],[15,26,4,2]],
    学:[[3,1,4,3],[5,3,4,3],[12,0,4,3],[14,2,4,4],[25,0,4,3],[23,3,4,3],[1,6,30,4],[1,9,4,5],[27,9,4,5],[7,12,18,3],[20,14,5,2],[17,16,5,2],[14,18,5,2],[0,20,32,4],[14,19,4,13],[8,28,8,4]],
    而:[[0,1,32,4],[14,4,5,3],[12,7,5,3],[1,9,30,4],[1,11,4,21],[10,12,4,19],[18,12,4,19],[27,11,4,21],[24,28,4,4]],
    笃:[[4,0,5,3],[3,2,4,3],[1,5,4,3],[0,7,3,2],[5,3,10,3],[8,6,4,3],[20,0,5,3],[18,2,4,3],[16,5,4,3],[15,7,3,2],[20,3,12,3],[24,6,4,3],[5,10,22,3],[23,12,4,7],[5,15,4,6],[4,18,26,4],[26,21,4,11],[20,29,7,3],[1,24,23,3]],
    志:[[14,0,4,14],[1,4,30,4],[4,12,24,4],[2,20,4,5],[1,24,4,4],[0,27,4,3],[8,19,4,12],[9,28,15,4],[21,24,4,7],[13,17,4,3],[15,19,4,3],[17,21,4,2],[25,19,4,4],[27,22,4,4],[28,25,4,4]],
    切:[[0,9,14,4],[5,1,4,26],[6,24,5,3],[9,22,4,3],[12,20,3,3],[13,3,19,4],[17,6,4,11],[16,16,4,6],[14,21,5,4],[12,25,5,3],[9,28,5,3],[27,6,5,13],[26,19,5,10],[25,28,5,3],[20,28,7,4]],
    问:[[2,1,5,3],[5,3,4,3],[1,7,4,25],[11,2,20,4],[27,5,4,27],[22,28,6,4],[8,10,16,4],[8,13,4,12],[20,13,4,12],[10,21,12,4]],
    近:[[2,0,4,3],[4,2,5,3],[7,4,4,3],[1,10,8,4],[5,12,4,15],[3,26,5,4],[0,28,4,3],[7,25,5,3],[10,27,5,3],[13,28,19,4],[24,0,6,3],[19,1,9,3],[13,3,10,4],[13,6,4,12],[12,16,4,5],[10,20,5,4],[15,10,17,4],[22,13,4,13]],
    思:[[3,1,26,3],[3,3,4,13],[14,3,4,13],[25,3,4,13],[6,7,21,3],[3,13,26,3],[2,20,4,5],[1,24,4,4],[0,27,4,3],[8,19,4,12],[9,28,15,4],[21,24,4,7],[13,17,4,3],[15,19,4,3],[17,21,4,2],[25,19,4,4],[27,22,4,4],[28,25,4,4]]
   }
   const unit=.0194
   function castLetter(x,y,ch){
    const grid=new Uint8Array(32*32)
    for(const [ix,iy,w,d] of strokes[ch])
     for(let k=iy;k<min(32,iy+d);k++)grid.fill(1,k*32+ix,k*32+ix+w)
    for(let v=0;v<32;v++)for(let u=0;u<32;u++){
     if(!grid[v*32+u])continue
     let w=1,d=1
     while(u+w<32&&grid[v*32+u+w])w++
     rows:while(v+d<32){
      for(let j=0;j<w;j++)if(!grid[(v+d)*32+u+j])break rows
      d++
     }
     for(let j=0;j<d;j++)grid.fill(0,(v+j)*32+u,(v+j)*32+u+w)
     const px=x+(u+w*.5-16)*unit,py=y+(32-v-d)*unit
     B(px,-.006,py,unit*w,.134,d*unit,0xe7e9eb,6)
     B(px,.068,py,unit*w,.014,d*unit,0xf2f1e9,71)
    }
   }
   for(const side of [0,1]){
    const line=side?'博学而笃志':'切问而近思'
    for(let i=0;i<line.length;i++)castLetter(.799+(i-2)*.725,base+.015+side*.652,line[i])
   }
   for(const dy of [0,.652]){
    B(.799,-.054,base+dy,3.538,.055,.023,0xb3b7b7,6)
    for(let i=-2;i<=2;i++)B(.799+.727*i,-.090,base+dy,.029,.029,.656,0xd6d8d6,6)
   }
  },jwGroundHeight(sx,sz))
 })()

 // 4. 校园多向双语导览指示牌 (curved dark-grey aluminum twin-post totems)
 // Proper PI rotation on back face so Chinese & English read left-to-right on BOTH sides!
 function wayfindingTotem(x,z,angRad,rows){
  at(x,z,angRad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const slate=0x596268,post=0x485157,cap=0x6f7980
   soft(0,0,1.45,.42,0,.95)
   for(const s of duo){
    B(s*.60,0,gy,.14,.14,.12,0x3c4348,6)
    B(s*.60,0,gy+.12,.10,.10,2.42,post,6)
    disc(s*.60,0,gy+2.54,.06,.04,cap,6,8)
   }
   B(0,0,gy+.28,1.12,.11,2.08,slate,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    for(let j=0;j<rows.length;j++){
     const ry=gy+1.94-j*.26
     B(0,.06,ry-.09,1.14,.02,.02,0x3a4247,6)
     const [cn,en,dir]=rows[j]
     if(dir)lettering(-.44,.068,ry+.06,dir,.14,.13,chalk,false,true)
     lettering(.06,.068,ry+.09,cn,.78,.11,chalk,false,true)
     lettering(.06,.068,ry-.02,en,.76,.055,0xdde4e7,false,false)
    }
    B(0,.064,gy+2.29,.34,.025,.30,0xc7ced1,6)
    B(0,.072,gy+2.32,.26,.02,.24,slate,6)
    lettering(0,.086,gy+2.44,'旦',.15,.13,chalk,false,true)
   })
   B(0,0,gy+2.36,.92,.12,.22,slate,6)
  })
 }

 // Shaohua Ave grass planter strip (exact Gate 1 coordinate frame, clear of brick road!)
 at(jwGates[0][0],jwGates[0][1],jwGates[0][2]*rad,()=>{
  wayfindingTotem(8.85,-74.5,-8*rad,[
   ['廖凯原楼','Leo Koguan Law Bldg','▲'],
   ['李兆基图书馆','Lee Shau Kee Library','▶'],
   ['先进材料楼','Advanced Materials','▶'],
   ['教学楼','Classroom Building','◀'],
   ['食堂','Cafeteria','◀'],
   ['运动场','Sports Ground','◀'],
   ['综合保障楼','Logistics Building','◀'],
  ])
 })
 // Gymnasium north lawn corner (seen in v3_tour 12:32)
 wayfindingTotem(732.8,849.2,24*rad,[
  ['综合体育馆','Gymnasium','▼'],
  ['田径场','Sports Ground','◀'],
  ['江湾食堂','Cafeteria','▲'],
  ['教学楼','Classroom Building','▶'],
  ['月湖','Moon Lake','▼'],
 ])
 // Science precinct main crossroads
 wayfindingTotem(1110.5,470.5,-78*rad,[
  ['二号交叉学科楼','Interdisciplinary II','▲'],
  ['一号交叉学科楼','Interdisciplinary I','▼'],
  ['物理科研楼','Physics Building','◀'],
  ['生命科学学院','Life Sciences','◀'],
  ['化学楼','Chemistry Building','▶'],
  ['先进材料楼','Advanced Materials','▶'],
 ])

 // 5. Secondary shuttle stop sign poles (official notices: 五号门, 先材楼, 双桥)
 function busPole(x,z,ang,label){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   B(0,0,gy,.24,.24,.16,0x737a7f,6)
   B(0,0,gy+.16,.075,.075,2.24,metal,6)
   B(0,0,gy+1.96,.72,.08,.96,fudanBlue,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    B(0,.048,gy+2.06,.62,.02,.52,chalk,6)
    lettering(0,.058,gy+2.74,'校车停靠点',.58,.11,chalk,false,true)
    lettering(0,.064,gy+2.42,label,.56,.10,fudanBlue,false,true)
    for(let j=0;j<2;j++)B(0,.064,gy+2.14+j*.11,.46,.018,.045,j?0xc43c32:fudanBlue,6)
   })
  })
 }
 busPole(611.0,680.5,-63,'五号门')
 busPole(1258.5,468.0,-102,'先材楼')
 busPole(467.8,889.4,118,'双桥')

 // ============================================================
 // WAVE 2: SCIENCE PRECINCT, GREENHOUSE, BIO, ANIMAL & MINGXI
 // ============================================================

 // 6. 物理科研楼前庭竖纹木花箱列 (matches v2_spot_2042s.jpg)
 at(1038.295,485.641,25.8*rad,()=>{
  for(const u of [12.0,15.2,18.4,21.6,-12.0,-15.2,-18.4]){
   woodPlanter(u,7.65,0,.88,.70)
  }
 })

 // 7. Protective screens, exterior drains and ventilation grilles.
 // The trench, bollards and growing racks use the finished yard height
 // in jwGreenhouseCourts. Keep the overhead equipment on the wall grid.
 at(834.822,425.4508,44.142*rad,()=>{
  function greenhouseRig(cx,cz,w,d,h,cols){
   at(cx,cz,0,()=>{
    const top=h+d*.0995+1.08
    const post=0xbcc4c7,truss=0x39414a,wire=0x606c71,pvc=0xe8ecee
    // A post at each eave and in the valley bears on the gutter below.
    for(let i=0;i<=cols;i++){
     const u=(i/cols-.5)*w
     for(const s of [-1,0,1])B(u,s*d*.5,h-.027,.096,.101,top-h+.027,post,6)
     B(u,0,top-.063,.106,d+.534,.121,truss,6)
     for(const s of duo){
      overheadBar(u,s*d*.5,top-.412,u,s*d*.317,top-.029,.051,truss)
      if(s>0&&abs(cx+u-(cols===8?3.644:-20.82))<1.315)continue
      if(s>0&&cols===8&&cx+u> -12.51&&cx+u< -5.24)continue
      const v=s*(d*.5+.132)
      B(u,v,.082,.083,.094,h-.11,pvc,6)
      B(u,v,0,.132,.133,.139,0x7d8589,6)
      B(u,v,h-.141,.095,.139,.104,post,6)
     }
    }
    for(let i=-4;i<=4;i++){
     const v=i*d*.122
     B(0,v,top+.035,w+.238,i%4?.026:.074,i%4?.029:.061,i%4?wire:truss,6)
    }
    for(const s of duo){
     B(s*(w*.5-.732),0,top+.091,.925,d+.257,.082,truss,6)
     if(cols===4&&s>0)continue
     const u=s*(w*.5+.119)
     B(u,0,1.247,.217,1.062,1.055,post,6)
     B(u+s*.109,0,1.301,.045,.925,.928,0x58676c,6)
     for(let j=0;j<6;j++)B(u+s*.141,0,1.343+j*.146,.048,.91,.048,0x92a3a3,6)
    }
   })
  }
  greenhouseRig(-6.9685,-12.9515,37.999,8.625,3.617,8)
  greenhouseRig(-20.8105,5.775,16.989,5.832,3.174,4)
 })

 // 8. 生命科学学院楼前庭蓝色立式学院公告栏 (matches archive photo 10-02)
 at(1002.965,411.261,26.227*rad,()=>{
  at(10.8,14.8,8*rad,()=>{
   soft(0,0,1.45,.45,0,.95)
   for(const s of duo)B(s*.62,0,0,.12,.14,2.35,0x1d3f75,6)
   B(0,0,.38,1.16,.14,1.88,fudanBlue,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    B(0,.08,1.82,1.02,.03,.32,0x275ca6,4)
    lettering(0,.10,1.98,'生命科学学院',.88,.14,chalk,false,true)
    B(0,.08,.56,.98,.03,1.16,0xf0f4f7,6)
    for(let j=0;j<4;j++)B(0,.10,1.45-j*.24,.82,.015,.07,j===0?0x1f4b8e:0x8a9aa8,6)
   })
  })
 })

 // 9. 实验动物房门前蓝色 P 停车牌与草坪防撞柱 (matches archive photo 14-02)
 at(1024.364,267.909,-24.141*rad,()=>{
  for(const u of [-18.5,-9.5,4.5,14.5]){
   const v=8.6
   B(u,v,0,.16,.16,.06,0x666c70,6)
   B(u,v,.06,.06,.06,2.15,metal,6)
   B(u,v,1.86,.56,.06,.56,fudanBlue,6)
   for(const s of duo)at(u,v,s>0?0:PI,()=>{
    lettering(0,.038,2.14,'P',.36,.36,chalk,false,true)
   })
  }
  for(let j=0;j<8;j++){
   const u=-20+j*5.4,v=11.4
   B(u,v,0,.13,.13,.62,0x3c4349,6)
   B(u,v,.48,.14,.14,.07,chalk,6)
  }
 })

 // 10. 明溪植物园 · 景石与木长椅 (east lakeside lawn facing Chemistry, v3_tour 07:02)
 {
  const mx=1252.5,mz=401.5
  at(mx,mz,atan2(-12.5,13.5),()=>{
   const gy=max(0,jwGroundHeight(mx,mz))
   // Sculpted low flower & shrub border around the garden monolith
   soft(0,0,5.2,3.4,0,.95)
   for(let i=0;i<10;i++){
    const a=i*TAU/10
    B(cos(a)*2.0,sin(a)*1.3,gy,.78,.62,.42,i%2?0x4c7936:0x608f3d,2)
   }
   // Standing carved "明溪植物园" monolith rock
   B(-.45,0,gy,1.95,.72,1.55,0x857d72,12)
   B(-.38,.04,gy+1.35,1.45,.60,.52,0x90877a,12)
   B(-.32,.02,gy+1.78,.86,.44,.28,0x9a9183,12)
   lettering(-.45,.39,gy+.96,'明溪植物园',1.55,.28,0x8b2320,false,false,true)
   // Companion dark brown landscape boulder
   B(1.55,.25,gy,1.18,.88,.92,0x6e5948,12)
   B(1.48,.20,gy+.82,.82,.64,.38,0x7d6653,12)
  })
  parkBench(1245.5,407.5,126)
  parkBench(1258.5,396.5,-48)
 }

 // ============================================================
 // WAVE 3: CAMPUS-WIDE STREET FURNITURE & PATH LIGHTING
 // ============================================================

 // Curved-arm wooden park benches along major scenic lawns (v3_tour 05:47)
 for(const [bx,bz,ba] of [
  // Big Lawn north edge near Physics/Cross1
  [1062.0,492.5,-26],
  // Cross2 south lawn edge
  [1160.0,398.5,-8],[1174.0,396.5,-8],
  // Lotus Pond scenic north & east banks
  [884.0,748.5,18],[916.0,756.5,-35],[928.0,776.5,-82],
  // Sun Lake west edge south of library
  [1018.0,664.0,32],[1006.0,652.0,32],
  // Gymnasium north lawn walk
  [742.0,858.0,15],[756.0,861.0,15],
  // North dining lawn edge
  [872.0,374.0,-49],
 ])parkBench(bx,bz,ba)

 // Double-compartment roadside trash bins (v2_ayan 08:32) at key intersections
 for(const [bx,bz,ba] of [
  [962.0,658.0,-18], // Central plaza east
  [1036.0,502.0,-26], // Physics front
  [1108.0,478.0,-82], // Science crossroads
  [768.0,715.0,35], // Jiangwan dining / south lawn
  [712.0,842.0,15], // Track / gym corner
  [1246.0,474.0,13], // Material / Env road corner
 ])twinBin(bx,bz,ba)

 // Low black square bollard path lights along Zhihua / A teaching hedges (v2_ayan 09:02)
 for(let j=0;j<5;j++)bollardLamp(776.0+j*3.8,676.0-j*1.4,j%2===0)
 for(let j=0;j<4;j++)bollardLamp(826.0+j*4.2,684.5-j*1.5,j%2===0)
 for(let j=0;j<4;j++)bollardLamp(1248.0+j*3.6,396.0-j*1.2,j%2===0)


 // Red-ring 20 km/h campus speed-limit sign poles at major loop bends (v2_ayan 20:02)
 function speedSign(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   B(0,0,gy,.18,.18,.10,0x6d7378,6)
   B(0,0,gy+.10,.065,.065,2.22,metal,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    B(0,.042,gy+2.02,.58,.03,.42,0xc4362c,6)
    B(0,.042,gy+1.94,.42,.03,.58,0xc4362c,6)
    B(0,.052,gy+2.08,.44,.025,.30,chalk,6)
    B(0,.052,gy+2.01,.30,.025,.44,chalk,6)
    lettering(0,.068,gy+2.24,'20',.30,.22,0x1d232a,false,false)
   })
  })
 }
 speedSign(868.5,738.0,-15)   // South of shuttle arcade curve
 speedSign(1086.0,486.0,-98)  // Science avenue bend near Cross I
 speedSign(972.0,322.0,42)    // North dining / dorm curve
 speedSign(698.0,830.0,15)    // Track / gym curve

 // ============================================================
 // WAVE 3.5: VERIFIED SCENIC LANDMARKS & CAMPUS LIVING FACILITIES
 // Grounded in official Fudan guides, 2025 photo updates & site scouts.
 // ============================================================

 // Black swans now live on Sun Lake. Use the floating twin-door
 // shelter, shade canopy and low water net seen in the campus photos.
 const swanReach=current.swanReach={x:1185.7,z:631.753,yaw:99.2*rad}
 at(swanReach.x,swanReach.z,swanReach.yaw,()=>{
  const w=3.638,d=2.056,floor=.19
  // Two pontoon rails, side fascia and alternating narrow deck boards.
  for(const s of duo){
   B(0,.724*s,-.169,w-.11,.425,.313,0x524537,6)
   B(0,1.003*s,.032,w,.064,.145,0x896644,6)
   B(1.785*s,0,.034,.054,d,.124,0x947853,6)
  }
  for(let j=0;j<24;j++)B((j-11.5)*w/24,0,.134,w/24-.005,d,.056,j%2?0xd0b681:0xc5a878,6)
  // Low cleated ramp from the water. Avoid a vertical wall at the doors.
  const pitch=atan2(-.179,.785)
  B(.292,1.423,.041,.817,.682,.056,0x9f7851,overheadSteel,pitch,-H)
  for(let i=0;i<6;i++)B(.292,1.08+.133*i,.179-.0303*i,.693,.031,.018,0xd1a966,6)
  B(1.198,.815,floor,.467,.348,.082,0x91b6b4,6)
  B(1.198,.815,.269,.425,.287,.012,0x4e7f83,6)
  // A dark interior is visible through the paired, stepped arches.
  at(.576,-.152,0,()=>{
   const timber=0x976438,eave=1.132
   B(0,-.664,floor,1.922,.073,eave-floor,0x46332a,6)
   for(let k=-5;k<=5;k++)B(k*.17,-.709,floor,.159,.031,eave-floor,k%2?0x925d38:0xa36e42,6)
   B(0,-.039,floor,1.914,1.309,.027,0x674631,6)
   for(const s of duo){
    B(s*.908,0,floor,.068,1.374,eave-floor,timber,6)
    for(let k=0;k<8;k++)B(.953*s,(k-3.5)*.169,floor,.031,.159,eave-floor,k%2?0xad7847:0x9e693b,6)
    const u=s*.462
    for(let k=-3;k<=3;k++){
     const a=k*.082,h=.676+sqrt(.286*.286-a*a)
     B(u+a,.653,h,.081,.101,eave-h,k%2?0xb27d48:0xa8703d,6)
     B(u+a,.718,h-.022,.084,.037,.048,0x765331,6)
    }
    for(const t of duo)B(u+t*.294,.685,floor,.049,.081,.499,0x78512e,6)
   }
   B(0,.65,floor,.345,.097,eave-floor,timber,6)
   B(0,.712,floor,.097,.039,eave-floor,0xb48858,6)
   B(0,.733,floor,.179,.017,.072,0x775234,6)
   for(const s of duo){
    for(let j=0;j<2;j++)B(s*(.816+.094*j),.704,floor,.082,.019,eave-floor,j?0xa97040:0xb98249,6)
    B(s*.087,.705,floor,.052,.023,eave-floor,0x8c5830,6)
    B(s*.454,.675,floor,.571,.137,.043,0x84613f,6)
    B(s*.936,.704,floor,.064,.051,eave-floor,0x7f4f2c,6)
   }
   for(const s of duo){
    B(s*.856,.65,floor,.209,.098,eave-floor,timber,6)
    B(s*.943,.712,floor,.085,.044,eave-floor,0xb48858,6)
    B(0,.708*s,eave-.061,2.023,.11,.072,0x795630,6)
    for(let k=0;k<6;k++)B(s*.932,0,eave+.053*k,.066,(6-k)*.232,.055,k%2?0x82572d:0x976438,6)
   }
   // Slate roof, corrugated tile rows, ridge cap and exposed verge boards.
   const b=atan2(.391,.857),span=hypot(.391,.857)
   for(const s of duo){
    const a=-s*b
    B(0,.428*s,1.237,span,2.145,.069,0x404249,overheadSteel,a,-H)
    for(let k=-7;k<=7;k++)B(k*.142,.428*s,1.294,span+.015,.056,.028,k%2?0x595961:0x505159,overheadSteel,a,-H)
    for(let j=1;j<4;j++)B(0,s*(.857*j/4),1.490-.391*j/4,2.136,.027,.021,0x34343a,6)
    for(const t of duo)B(1.071*t,.428*s,1.181,span+.007,.056,.087,0x5b432d,overheadSteel,a,-H)
    B(0,.853*s,1.035,2.195,.043,.066,0x35353b,6)
   }
   B(0,0,1.438,2.213,.119,.091,0x51535a,6)
  })
  // Small red-brown parasol. Its ribs follow the pitch of the folded fabric.
  at(-1.135,-.026,.163,()=>{
   B(0,0,floor,.217,.213,.111,0x7d684d,6)
   B(0,0,floor,.063,.063,1.913,0x674f36,6)
   B(0,0,1.532,.104,.104,.082,0xa68452,6)
   const top=2.058,r=1.107,fall=.373,n=10
   for(let j=0;j<4;j++)at(0,0,H*j,()=>{
    for(let i=0;i<n;i++){
     const q=(i+.5)/n
     B(0,r*q,top-fall*q-.018,hypot(r,fall)/n+.006,2*r*q+.026,.035,
       j%2?0x9b5042:0xa75b46,overheadSteel,atan2(-fall,r),-H)
    }
    B(0,r,top-fall-.067,2*r+.014,.041,.078,0x824439,6)
    overheadBar(0,0,top+.014,r,r,top-fall,.026,0xc1785c)
    overheadBar(0,0,1.572,.714,.714,1.767,.032,0x67533e)
    overheadBar(0,0,2.018,r,r,1.651,.036,0x714730)
   })
   B(0,0,top-.023,.301,.297,.051,0x9d5944,6)
   B(0,0,top+.023,.117,.116,.065,0x624c34,6)
  })
  // Three net runs protect the open water. The bank forms the fourth side.
  function net(x,z,u,v,n){
   const len=hypot(u-x,v-z),pitch=len/n
   at(x,z,atan2(z-v,u-x),()=>{
    for(let i=0;i<n;i++){
     const a=i*pitch,b=a+pitch
     B(a,0,-.344,.049,.049,1.21,0x435c54,6)
     B(a,0,.839,.061,.061,.053,0xb2bca1,6)
     for(const y of [.729,.377,.056]){
      overheadBar(a,0,y,a+pitch/2,0,y-.087,.012,0x34554a)
      overheadBar(a+pitch/2,0,y-.087,b,0,y,.012,0x34554a)
     }
     for(let j=1;j<10;j++)B(a+pitch*j/10,0,-.033,.009,.009,.758-.087*(1-abs(1-.2*j)),0x385b53,6)
    }
   })
  }
  net(-6.947,7.849,-6.947,-3.606,5)
  net(-6.947,-3.606,6.947,-3.606,6)
  net(6.947,-3.606,6.947,7.849,5)
  B(6.947,7.849,-.344,.049,.049,1.21,0x435c54,6)
 },jwLakeY)

 // Open-ended timber pods at Mingxi Botanical Garden and Lotus Pond.
 // Planks span from rim to rim, with the barrel supported on two cradles.
 function treehousePod(site,x,z,ang){
  const y=site.level(x,z),r=1.17,cy=1.276,n=28,d=.947
  const cedar=[0x8b5e41,0x875636,0x805235,0x926142,0x895839],iron=0x393b3e
  at(x,z,ang*rad,()=>{
   const plank=(t,v,R,b,depth,h,c)=>{
    B(R*cos(t),v,cy+R*sin(t)-h*.5,b,depth,h,c,overheadSteel,t+PI/2)
   }
   for(const s of duo){
    const v=s*.706
    // Solid base rails and cheeks fitted to the circular barrel.
    B(0,v,-.047,1.391,.197,.172,iron,6)
    B(0,v,.103,1.212,.158,.088,0x573c2b,6)
    for(const t of duo){
     B(t*.482,v,.118,.239,.171,.073,0x654332,6)
     B(t*.568,v,.161,.125,.174,.052,0x654332,6)
     overheadBar(t*.522,v,.163,t*.68,v,.292,.069,iron)
    }
   }
   const step=TAU/n,tan=Math.tan(step*.5)
   for(let i=0;i<n;i++){
    const t=step*i
    plank(t,0,r,(r+.027)*tan*2-.006,2*d,.077,cedar[(i*3+(i>>2))%cedar.length])
    for(const s of duo){
     plank(t,s*(d+.012),r-.018,(r+.044)*tan*2+.001,.068,.147,0x563b28)
     plank(t,s*(d-.168),r+.047,(r+.055)*tan*2+.002,.061,.024,iron)
     if(i%2===0)B((r-.02)*cos(t),s*(d+.051),cy+(r-.02)*sin(t)-.012,.024,.016,.024,0xd3bf97,6)
    }
   }
   // Flooring, two slatted seats, modestly raked backs and tubular arms.
   for(let i=-3;i<=3;i++)B(i*.14,0,.222,.133,d*2-.004,.055,cedar[(i+5)%5],0)
   for(const s of duo){
    for(const t of duo){
     B(.469*s,t*.619,.198,.067,.074,.433,iron,0)
     B(.609*s,t*.619,.572,.418,.076,.069,iron,0)
     overheadBar(.801*s,t*.616,.596,.913*s,t*.616,1.091,.055,iron)
     overheadBar(.466*s,t*.641,.68,.466*s,t*.641,.883,.036,metal)
     overheadBar(.466*s,t*.641,.883,.828*s,t*.641,.883,.036,metal)
     B(.638*s,t*.641,.88,.326,.064,.034,0xad7950,0)
    }
    for(let i=0;i<4;i++){
     B((.462+.093*i)*s,0,.638,.085,1.588,.049,i%2?0xba875d:0xaf774c,0)
     B((.788+i*.022)*s,0,.704+.1*i,.056,1.58,.091,i%2?0xa97247:0x986440,0)
    }
   }
   // Brushed-metal pedestal bolted to the deck.
   B(0,0,.275,.293,.303,.031,iron,0)
   B(0,0,.303,.096,.096,.578,0x9b9d99,0)
   B(0,0,.868,.398,.443,.033,iron,0)
   for(let j=-2;j<=2;j++)B(0,j*.111,.897,.484,.106,.052,j%2?0xac7952:0x996442,0)
   B(0,0,cy+r-.128,.162,.261,.094,iron,6)
   B(0,0,cy+r-.157,.13,.227,.031,0xffe6ab,bulb,.82)
   lamps.push([x,y+cy+r-.184,z,2.8])
  },y)
 }
 ;(current.jwLateGround??=[]).push(site=>{
  treehousePod(site,1142,581.5,-61.8)
  treehousePod(site,923.5,797.5,-94.6)
 })

 // C. 2025 "I ❤ FUDAN JIANGWAN" Sculptural 3D Letter Benches (east of Lee Shau Kee Library)
 // Grounded on a flat granite pad along the east lawn strip, clear of brick promenade & lake.
 ;(function libraryLetterBenches(){
  const lx=1004.5,lz=630.5
  const yaw=atan2(1004.5-918,630.5-642) // face east-southeast toward Sun Lake
  at(lx,lz,yaw,()=>{
   const gy=max(0,jwGroundHeight(lx,lz))
   const padW=13.2,padD=2.55
   soft(0,0,padW+.6,padD+.6,0,.92)
   // Light-grey granite rectangular seating pad + dark border kerbs
   B(0,0,gy,padW,padD,.11,0xc9c5bc,12)
   for(const s of duo)B(0,s*(padD*.5-.08),gy+.01,padW,.16,.12,0x8f8c84,6)
   // Continuous cantilevered front bench seat slab
   B(0,.34,gy+.11,12.2,.72,.38,0xe6e2d8,6)
   B(0,.52,gy+.49,12.2,.48,.06,0xd5cfc2,6)
   lettering(0,.73,gy+.33,'J I A N G W A N   C A M P U S',10.6,.22,0x1d4b8e,false,false)
   // Blocky 3D voxel sculptural letters forming backrests (total ~11.8m wide)
   const zB=-.18,y0=gy+.11,d=.46,h=1.52,t=.19
   // I (white)
   const white=0xf3f1ea,red=0xd92b2b,blue=0x2665cc
   function rect(u,y,w,hh,c){B(u,zB,y0+y,w,d,hh,c,6)}
   rect(-5.45,0,.74,t,white); rect(-5.45,t,.28,h-2*t,white); rect(-5.45,h-t,.74,t,white)
   // ❤ (bright red pixel heart)
   const hx=-4.10
   rect(hx,.06,.34,.22,red)
   rect(hx,.26,.76,.22,red)
   rect(hx,.46,1.14,.22,red)
   rect(hx,.66,1.34,.36,red)
   rect(hx-.32,1.02,.58,.24,red); rect(hx+.32,1.02,.58,.24,red)
   rect(hx-.32,1.26,.34,.14,red); rect(hx+.32,1.26,.34,.14,red)
   // F (royal blue)
   const fx=-2.35
   rect(fx-.28,0,t+.06,h,blue); rect(fx+.08,h-t,.86,t,blue); rect(fx+.02,h*.52,.72,t,blue)
   // U (royal blue)
   const ux=-.75
   rect(ux-.36,0,t+.06,h,blue); rect(ux+.36,0,t+.06,h,blue); rect(ux,0,.92,t,blue)
   // D (royal blue)
   const dx=.90
   rect(dx-.36,0,t+.06,h,blue); rect(dx-.02,0,.76,t,blue); rect(dx-.02,h-t,.76,t,blue); rect(dx+.36,t,t+.04,h-2*t,blue)
   // A (royal blue)
   const ax=2.55
   rect(ax-.36,0,t+.06,h-.20,blue); rect(ax+.36,0,t+.06,h-.20,blue); rect(ax,h-t,.78,t,blue); rect(ax,h*.42,.74,t,blue)
   // N (royal blue)
   const nx=4.25
   rect(nx-.38,0,t+.06,h,blue); rect(nx+.38,0,t+.06,h,blue)
   for(let k=0;k<5;k++){
    const f=k/4
    rect(lerp(nx-.26,nx+.26,f),lerp(h-t-.08,.12,f),.24,.26,blue)
   }
  })
 })()

 // D. Campus Express Service Center. The service guide distinguishes the two
 // staffed sites from the much smaller self-service lockers at Physics.
 // Draw the walking surface in the relief pass, including its actual slope.
 // Bounds are local to the building. A skewed front edge meets a curved kerb.
 function serviceSlab(left,right,back,front,y,finish,frontY=y,rightFront=front,finishType=0){
  const corners=[[left,back,y],[right,back,y],[right,rightFront,frontY],[left,front,frontY]]
  const pts=corners.map(([u,v,h])=>[...dot(u,v),h,u,v])
  ;(current.jwLateGround??=[]).push(ground=>{
   ground.quad(...pts,finish,91,finishType)
   for(let i=0;i<4;i++){
    const a=pts[i],b=pts[(i+1)%4]
    const length=hypot(a[0]-b[0],a[1]-b[1]),corner=(p,u,h)=>[p[0],p[1],h,u,0]
    ground.quad(corner(a,0,a[2]),corner(b,length,b[2]),corner(b,length,-.016),corner(a,0,-.016),0x99968f,89,1,false)
   }
  })
 }
 function collectionDoor(half,z,floorY){
  const trim=0x293842
  for(const s of duo){
   B(s*(half-.032),z,floorY,.064,.12,2.32,trim,6)
   B(s*half*.5,z,floorY+.065,half-.065,.064,2.16,0x83a7b9,15,.29)
   B(s*.031,z+.046,floorY,.052,.055,2.26,trim,6)
   B(s*half*.5,z+.048,floorY+.84,half-.06,.033,.085,fudanBlue,6)
   B(s*.161,z+.13,floorY+.73,.035,.04,.74,bright,6)
   for(const h of [.77,1.42])B(s*.161,z+.094,floorY+h,.031,.082,.032,metal,6)
  }
  for(const y of [0,2.21])B(0,z+.04,floorY+y,half*2,.11,.10,trim,6)
  B(-.48,z+.065,floorY+1.26,.285,.014,.376,chalk,6)
  for(let i=0;i<4;i++)B(-.48,z+.077,floorY+1.34+i*.067,i===3?.143:.207,.012,.023,i===3?fudanRed:dark,6)
 }
 // 国政路 6 号 · brick-framed storefront in a single existing bay by the canteen.
 at(388.13,947.073,-29.366*rad,()=>{
  soft(0,.74,3.83,1.22)
  serviceSlab(-1.79,1.79,.32,.95,.154,0xbfb6a7)
  serviceSlab(-1.79,1.79,.95,1.26,.081,0xc9bfae,.059)
  B(0,.402,.121,3.63,.086,3.057,0x493e3b,6)
  for(const side of duo){
   const x=side*1.22
   B(x,.478,.171,.719,.095,2.24,0x7191a5,15,.22)
   B(x,.541,1.012,.718,.032,.084,fudanBlue,6)
   B(x,.545,2.02,.761,.06,.053,dark,6)
   B(side*1.71,.395,.11,.27,.4,3.07,0x965f4a,0)
   B(side*1.71,.407,.059,.3,.436,.27,plinth,6)
  }
  collectionDoor(.858,.524,.154)
  B(0,.864,2.51,3.64,.999,.116,dark,6)
  B(0,1.37,2.575,3.64,.115,.427,fudanBlue,6)
  B(0,1.37,2.99,3.71,.165,.05,bright,6)
  lettering(0,1.449,2.78,'江湾生活园区快递中心',2.83,.239,chalk,false,true)
  B(0,1.12,2.466,2.65,.094,.055,0xffedbb,bulb,.7)
  B(-1.719,.683,.751,.36,.116,1.62,fudanBlue,6)
  lettering(-1.719,.764,1.56,'快递服务',1.28,.228,chalk,true,true)
  const [x,z]=dot(0,1)
  lamps.push([x,2.42,z,2.9])
 })
 // 二号门北侧 · keep the entrance and separate food pickup bank clear.
 at(1310.487,455.535,-13*rad,()=>{
  soft(0,.81,8.67,5.67,0,.94)
  soft(1.01,4.01,6.51,3.19,0,.53)
  const floorY=.51,front=2.56,ramp=2.76
  serviceSlab(-4.26,4.26,-1.91,front,floorY,0xc7c2b8)
  // Two treads, three rises. Cart run and lower landing finish at the
  // same level as the existing kerb. No flat slab protrudes over the path.
  for(let i=0;i<2;i++){
   const end=front+(i+1)*.34,y=floorY-(i+1)*.134
   serviceSlab(-2.17,ramp,front+i*.34,end,y,0xc8c3b9)
   B(.295,end-.046,y+.002,4.93,.036,.005,0x958979,6)
  }
  serviceSlab(-2.17,ramp,3.24,5.501,.108,0xb8b4aa)
  serviceSlab(ramp,4.26,front,5.501,floorY,0xb8b4aa,.108)
  for(const u of [ramp,4.22]){
   for(const [z,y] of [[2.54,.51],[4.01,.31],[5.48,.11]])B(u,z,y-.035,.048,.048,.891,metal,6)
   for(const h of [.36,.856])overheadBar(u,2.54,.51+h,u,5.48,.11+h,.049,bright)
  }
  at(0,0,0,()=>{
   const edge=0x344552
   B(0,-1.718,0,8.19,.15,2.83,0xc7c1b3,0)
   // Recessed sorting racks. Unobstructed pickup windows show the parcels.
   for(const x of [-2.9,-1.45,0,1.45,2.9]){
    for(const s of duo)B(x+s*.708,-.979,0,.047,.53,2.139,edge,6)
    for(let r=0;r<4;r++){
     const y=.23+r*.484
     B(x,-.966,y,1.412,.566,.051,metal,6)
     for(let b=-1;b<=1;b++){
      const h=.217+((r+2*b+8+Math.round(x*2))%4)*.054,u=x+b*.432
      B(u,-.942,y+.052,.405,.452,h,h<.24?0xc5c1b7:(b+r)&1?0xc79663:0xa97a4c,6)
      B(u-.084,-.707,y+.094,.14,.018,.071,0xf0e3cf,6)
      if(h>.26)B(u+.035,-.942,y+h+.052,.054,.442,.008,0xe0bf84,6)
     }
    }
   }
   for(const s of duo){
    B(s*4.023,-.064,0,.093,3.32,2.77,0x7996a6,15,.36)
    for(const z of [-1.66,-.58,.5,1.52])B(s*4.055,z,0,.113,.09,2.81,edge,6)
    const x=s*2.495
    B(x,1.516,0,2.986,.136,.738,edge,6)
    B(x,1.586,.058,2.821,.049,.61,0x6993ab,15,.23)
    B(x,1.507,.73,3.092,.289,.089,metal,6)
    for(const u of [1.89,3.16])B(s*u,1.54,.805,.063,.102,1.438,edge,6)
    B(s*3.848,2.227,0,.14,.146,2.83,edge,6)
    B(s*2.17,.218,2.65,2.61,.117,.085,0xffe7ab,bulb,.76)
   }
   collectionDoor(1,1.563,0)
   B(0,1.529,2.218,8.18,.144,.109,edge,6)
   B(0,1.542,2.327,8.103,.065,.405,0x7d9da8,15,.23)
   for(let i=-4;i<=4;i++)B(i,1.562,2.32,.059,.119,.421,edge,6)
   B(0,.317,2.719,8.55,4.371,.187,edge,5)
   B(0,.317,2.901,8.364,4.171,.063,0xbac3c2,5)
   B(0,2.493,2.54,8.62,.176,.617,0x996446,6)
   for(let i=-13;i<=13;i++)B(i*.306,2.588,2.556,.035,.028,.581,0x754d34,6)
   B(-2.85,2.614,2.613,1.714,.056,.476,0x225aab,6)
   lettering(-2.85,2.665,2.851,'CAINIAO',1.313,.206,chalk,false,true)
   lettering(.927,2.635,2.851,'江湾校区快递服务中心',4.46,.318,chalk,false,true)
   B(-3.62,1.962,0,.793,.498,.447,0xe0e2dc,6)
   B(-3.62,1.962,.445,.725,.424,.034,0x523f2e,6)
   for(const off of [-.214,0,.214]){
    B(-3.62+off,1.962,.466,.037,.037,.762,0x829450,6)
    B(-3.62+off,1.962,.845,.298,.323,.603-abs(off),0x54794a,2)
   }
  },floorY)
  const [x,z]=dot(0,1.7)
  lamps.push([x,3.09,z,3.87])
 })
 // The Physics Building has a cabinet at the side wall, not a staffed pavilion.
 at(1049.351,441.278,15.78*rad,()=>{
  soft(0,.1,2.58,1.06)
  B(0,0,.061,2.36,.69,.107,plinth,6)
  B(0,0,.157,2.32,.651,1.916,0x52636e,6)
  for(let b=-2;b<=2;b++){
   const x=b*.451
   for(let r=0;r<6;r++){
    if(!b&&r>=2&&r<=4)continue
    const y=.205+r*.285
    B(x,.346,y,.436,.045,.272,0xe0e1d9,6)
    B(x+.143,.373,y+.15,.077,.012,.023,0x51606d,6)
   }
  }
  B(0,.348,.78,.427,.07,.834,dark,6)
  B(0,.393,1.047,.336,.035,.421,0x4494c1,bulb,.49)
  B(0,.419,1.163,.129,.018,.143,chalk,6)
  B(-.013,.429,1.183,.061,.014,.081,dark,6)
  for(const y of [1.083,1.386])B(0,.419,y,.216,.018,.028,chalk,6)
  B(0,.403,.874,.13,.038,.067,0x151c27,6)
  B(0,.07,2.03,2.428,.838,.218,fudanBlue,6)
  lettering(0,.518,2.144,'快递柜',.638,.158,chalk,false,true)
 })

 // E. Smart Food-Delivery Lockers (智能取餐柜)
 // 3 cream steel locker banks under white overhanging rain canopy at official gate sites.
 function foodLockerBank(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const w=4.5,d=.68,h=2.06
   soft(0,0,w+.6,d+1.0,0,.92)
   // Poured concrete base pad
   B(0,.12,gy,w+.42,d+.72,.08,0xc2bfb7,12)
   // 3 cream steel locker banks + dark central touchscreen bay
   for(const bx of [-1.45,0,1.45]){
    B(bx,0,gy+.08,1.36,d,h,0xeae5d9,6)
    for(let r=0;r<6;r++)B(bx,d*.5+.01,gy+.28+r*.28,1.26,.02,.025,0xb9b2a4,6)
    for(const sx of [-.42,0,.42])B(bx+sx,d*.5+.01,gy+.18,.02,.02,h-.20,0xb9b2a4,6)
   }
   // Central glowing touchscreen bay
   B(0,d*.5+.02,gy+1.08,.36,.04,.58,0x1d2633,4)
   B(0,d*.5+.045,gy+1.14,.28,.02,.38,0x49a2e8,bulb,.68)
   // Angled white overhanging rain canopy + side posts
   for(const sx of [-2.18,2.18])B(sx,.12,gy+.08,.08,.08,h+.18,0x9da5a8,6)
   B(0,.28,gy+h+.20,w+.48,d+.96,.09,0xf1f3f2,6,.10,0)
   B(0,d*.5+.42,gy+h+.12,w+.48,.08,.18,0x1f4b8e,4)
   lettering(0,d*.5+.47,gy+h+.21,'智能取餐柜',1.85,.13,chalk,false,true)
   lamps.push([x,gy+h+.05,z,2.6])
  })
 }
 foodLockerBank(1323.0,476.0,-20) // Inside Gate 2 flush along north hedge facing road
 foodLockerBank(997.0,198.5,-18)  // Outside Gate 4 north sidewalk
 foodLockerBank(438.5,905.0,150)  // Old Living Area Gate 7 interior

 // F. Tilted Low-Profile Campus Map Boards (3 key walkway nodes)
 function tiltedMapBoard(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,1.7,.9,0,.94)
   for(const s of duo){
    B(s*.58,-.08,gy,.10,.10,.82,dark,6)
    B(s*.58,-.08,gy,.18,.18,.07,plinth,6)
   }
   // Tilted dark-slate frame (~38° pitch facing pedestrians at +Z)
   at(0,0,0,()=>{
    const py=gy+.72
    B(0,0,py,1.46,.08,.94,0x27323b,6,-.66,0)
    B(0,.035,py+.03,1.34,.04,.82,0xe6e8e0,6,-.66,0)
    // Miniature campus map graphics (blue lake, green lawn, red plaza accent)
    B(-.22,.058,py+.10,.42,.02,.22,0x4e9bb8,6,-.66,0)
    B(.25,.058,py+.06,.48,.02,.32,0x6ea05a,6,-.66,0)
    B(-.12,.058,py-.10,.26,.02,.18,0xc45848,6,-.66,0)
    lettering(0,.065,py+.32,'江湾校区导览',.82,.11,0x1f4b8e,false,false)
   })
  })
 }
 tiltedMapBoard(931.5,658.5,28) // Central Plaza south terrace edge (clear of 2-front)
 tiltedMapBoard(1034.0,616.0,18) // Sun Lake north-west promenade
 tiltedMapBoard(882.0,376.5,-49) // North Dorm / Canteen approach

 // G. Timed Four-Category Trash Sorting Sheds. Both sites are in the
 // residence area. The second apron follows the short kink between tree pits.
 function sortingKiosk(byGarden){
  const w=byGarden?3.75:4.04,floorY=.139,frame=0x465860,lip=0x376654
  soft(0,.11,w+.04,2.11,0,.78)
  serviceSlab(-w/2,w/2,-.959,.93,floorY,0xbdbdb1)
  const edge=byGarden?[[-1.875,1.63],[-.68,1.63],[-.014,1.486],[1.875,1.444]]:[[-2.02,1.646],[2.02,1.645]]
  for(let i=1;i<edge.length;i++)
   serviceSlab(edge[i-1][0],edge[i][0],.93,edge[i-1][1],floorY,0xbdbdb1,.108,edge[i][1])
  B(0,-.741,floorY,w-.24,.101,2.23,frame,6)
  B(0,-.678,.378,w-.34,.061,1.749,0xccd3c5,6)
  B(0,-.498,.211,w-.36,.299,.146,metal,6)
  for(const sign of duo){
   const u=sign*(w*.5-.138)
   for(const z of [-.758,.768]){
    B(u,z,floorY,.104,.104,2.17,frame,6)
    B(u,z,floorY,.164,.164,.146,metal,6)
   }
   B(u,0,.279,.076,1.47,.984,frame,6)
   for(let j=0;j<4;j++)B(u,-.02,1.37+j*.188,.076,1.45,.113,0x70827e,6)
  }
  B(0,.02,2.315,w+.236,1.994,.111,frame,6)
  B(0,.027,2.413,w+.157,1.9,.052,0x7d928f,5)
  B(0,1.015,2.063,w+.236,.106,.373,lip,6)
  B(0,1.067,2.055,w+.247,.065,.033,metal,6)
  lettering(0,1.092,2.254,'生活垃圾定时投放点',2.41,.203,chalk,false,true)
  B(0,.557,2.262,w-.54,.109,.061,0xffe4a3,bulb,.69)
  const colors=[0x2268ac,0x865336,0x424958,0xb63628],labels=['可回收物','湿垃圾','干垃圾','有害垃圾']
  for(let i=0;i<4;i++){
   const u=(i-1.5)*(w-.49)/4,c=colors[i],v=.031+.064*cos(i*2)
   B(u,-.631,1.409,.702,.038,.584,c,6)
   B(u,-.601,1.488,.531,.024,.24,chalk,6)
   for(const row of [0,1])B(u,-.588,1.542+row*.066,.331+.103*row,.023,.029,c,6)
   lettering(u,-.583,1.868,labels[i],labels[i].length*.145,.139,chalk)
   for(const s of duo){
    B(u+s*.245,v-.232,floorY,.094,.17,.178,dark,6)
    B(u+s*.183,v+.245,floorY,.07,.08,.103,metal,6)
   }
   B(u,v,floorY+.086,.552,.587,.691,c,6)
   B(u,v,floorY+.66,.609,.641,.177,tint(c,1.051),6)
   B(u,v,floorY+.836,.643,.667,.048,dark,6)
   B(u,v-.024,floorY+.883,.657,.671,.07,tint(c,1.202),6)
   B(u,v+.323,floorY+.893,.226,.08,.047,tint(c,.72),6)
   B(u,v+.298,.511,.241,.018,.174,chalk,6)
   at(u,v+.313,0,()=>{
    if(i===0){
     for(const side of duo)overheadBar(side*.058,0,.562,0,0,.659,.022,c)
     B(0,0,.551,.116,.019,.021,c,6)
    }else if(i===1){
     for(const side of duo)B(side*.034,0,.576,.071,.017,.043,c,overheadSteel,side*.542)
     B(0,0,.54,.018,.017,.042,c,6)
    }else if(i===2){
     B(0,0,.55,.088,.021,.078,c,6)
     B(0,0,.634,.118,.021,.019,c,6)
    }else for(const side of duo)B(0,0,.589,.138,.018,.023,c,overheadSteel,side*.78)
   })
   B(u,v+.42,.162,.213,.145,.044,metal,6)
  }
  const [x,z]=dot(0,.4)
  lamps.push([x,2.245,z,2.63])
 }
 at(293.223,843.399,-121.916*rad,()=>sortingKiosk(false)) // 15 号楼西侧
 at(381.158,839.035,105.46*rad,()=>sortingKiosk(true)) // 4 号楼西侧靠中心花园

 // H. E-Bike Charging Sheds. Same socket rail, different frame and roof
 // profiles. The Environmental Science forecourt already owns its vehicles.
 function chargingBay(arch,existing){
  const y=existing?.063:.124,rack=existing?-1.004:-1.217
  const frame=arch?0xe1e7e6:0x485c6d,cap=arch?0xeaf2f2:0x8faabd
  if(existing)soft(0,0,7.44,2.763,0,.859)
  else{
   soft(0,.08,7.37,3.107,0,.96)
   const end=arch?1.607:1.783
   serviceSlab(-3.65,3.65,-1.463,1.328,y,arch?0x427ca1:0x838e95,y,1.328,1)
   serviceSlab(-3.65,3.65,1.328,end,y,0xb9b8b0,.108)
   if(arch){
    // Fan out to the paving seam. The verge on the far side stays open.
    at(0,0,H,()=>{
     serviceSlab(-1.607,-.35,3.65,6.118,y,0xb9b8b0,.108,5.351)
     serviceSlab(-.35,.604,3.65,5.351,y,0xb9b8b0,.108,4.704)
    })
   }
   for(let j=-4;j<=4;j++)B(j*.842,.064,y+.002,.036,2.361,.007,0xe1e5de,6)
   for(const z of [-1.104,1.228])B(0,z,y+.002,6.772,.031,.006,0xe1e5de,6)
  }
  // Chords share roof vertices with the ribs, including the ridge.
  const rise=v=>arch?2.248+.625*(1-v*v/2.25):2.453+.095*v
  const z0=existing?-1.213:-1.5,z1=1.5,sections=arch?8:1
  function roofLine(x,width,h,offset,color){
   for(let i=0;i<sections;i++){
    const p=lerp(z0,z1,i/sections),q=lerp(z0,z1,(i+1)/sections)
    const a=rise(p),b=rise(q),pitch=atan2(b-a,q-p)
    B(x,(p+q)*.5,y+(a+b-h)*.5+offset,hypot(q-p,b-a)+.017,width,h,color,overheadSteel,pitch,-H)
   }
  }
  roofLine(0,7.425,.058,0,arch?0xb1c9cd:0x648298)
  for(const z of [z0,z1])B(0,z,y+rise(z)-.098,7.513,.103,.149,frame,6)
  for(const x of [-3.51,0,3.51]){
   B(x,rack,y,.11,.113,rise(rack)-.041,frame,6)
   B(x,rack,y,existing?.152:.242,existing?.147:.234,.134,metal,6)
   roofLine(x,.096,.095,-.066,frame)
   overheadBar(x,rack,y+1.617,x,.29,y+rise(.29)-.13,.077,frame)
   if(arch&&x!==0){
    B(x,1.206,y,.101,.105,rise(1.206)-.086,frame,6)
    overheadBar(x,1.206,y+1.804,x,.66,y+rise(.66)-.116,.068,frame)
   }
  }
  for(let j=-4;j<=4;j++)roofLine(j*.921,.04,.036,.035,cap)
  B(0,.522,y+rise(.522)-.1,7.107,.138,.073,frame,6)
  for(const s of duo)B(s*1.728,.522,y+rise(.522)-.154,2.516,.12,.066,0xffefd7,bulb,.676)
  B(0,rack+.087,y+1.279,7.096,.116,.222,0xd3dada,6)
  for(let i=0;i<8;i++){
   const u=(i-3.5)*.843
   B(u,rack+.165,y+1.309,.195,.062,.167,dark,6)
   B(u-.037,rack+.207,y+1.341,.077,.029,.062,0x202a2f,6)
   B(u+.046,rack+.211,y+1.418,.047,.034,.031,i%3?0x4fffad:0xffc457,bulb,.72)
  }
  for(const s of duo)B(s*1.775,0,y+rise(0)-.177,3.402,.088,.09,frame,6)
  B(0,1.522,y+rise(1.5)-.221,2.761,.107,.279,0x285474,6)
  lettering(0,1.604,y+rise(1.5)-.073,'电动车充电棚',1.729,.184,chalk,false,true)
  if(!existing){
   const models=arch?[2,11,null,13,0,-3,16,3]:[0,2,16,-1,13,6,null,11]
   for(let i=0;i<models.length;i++){
    if(models[i]===null)continue
    const u=(i-3.5)*.843,v=.106+.075*cos(13*i),id=models[i]
    const angle=(i%3===0?-H:H)+.066*cos(i*1.74)
    parkJW(u,v,y,angle,abs(id),id>=0,-1,i===1||i===6)
    if(i===1||i===4){
     const points=[[u-.037,rack+.217,1.373],[u-.125,rack+.33,.99],[u-.18,-.734,.748],[u-.173,-.555,.721],[u-.154,v-.286,.72]]
     for(let j=1;j<points.length;j++){
      const [xx,zz,h]=points[j-1],[x,z,b]=points[j]
      overheadBar(xx,zz,y+h,x,z,y+b,.022,0x252931)
     }
    }
   }
  }
  const [x,z]=dot(0,.346)
  lamps.push([x,y+2.075,z,3.46])
 }
 at(398.304,917.32,150.634*rad,()=>chargingBay(false,false))
 at(1297.986,486.293,-13*rad,()=>chargingBay(false,true))

 // I. Tan Jiazhen Bronze Bust (谈家桢铜像 1909-2008) in Life Sciences courtyard medallion
 ;(function tanJiazhenBust(){
  const tx=990.5,tz=386.5
  at(tx,tz,26.227*rad,()=>{
   const gy=max(0,jwGroundHeight(tx,tz))
   soft(0,0,2.5,2.5,0,.95)
   // Stepped pale-grey granite plinth pad
   B(0,0,gy,2.25,2.25,.12,0xc5c1b8,12)
   B(0,0,gy+.12,1.62,1.62,.14,0xaeaaa0,12)
   // Tall black polished-granite pedestal with gold calligraphy
   B(0,0,gy+.26,.94,.94,1.52,0x1f2328,12)
   B(0,0,gy+1.78,1.02,1.02,.08,0x2c3138,6)
   lettering(0,.485,gy+1.26,'谈家桢',.66,.20,0xe6be5c,false,false)
   lettering(0,.485,gy+.98,'1909-2008',.64,.10,0xd6b157,false,false)
   // Sculpted dark-bronze portrait bust (shoulders, lapel collar, head, glasses)
   const bz=0x3a322b,bzHi=0x4d4239
   B(0,0,gy+1.86,.62,.42,.24,bz,6)
   B(0,.02,gy+2.10,.76,.38,.28,bz,6)
   B(0,.05,gy+2.36,.20,.20,.14,bzHi,6)
   B(0,.04,gy+2.48,.28,.30,.34,bzHi,6)
   B(0,.01,gy+2.76,.30,.32,.10,bz,6) // hair crown
   B(0,.20,gy+2.64,.22,.03,.04,0x6e5e4e,6) // glasses rim
  })
 })()

 // ============================================================
 // WAVE 4: SPORTS DISTRICT, WATERFRONT SAFETY, STREET SIGNAGE &
 // ARCHIVE-VERIFIED SCULPTURES (28-folder archive + video sheets)
 // ============================================================

 // Rings face the walkable side. Keep each cradle on the actual handrail,
 // including the swept ribs and the oval panel on the two girder bridges.
 function lifeRing(z,y){
  const radius=.294,reach=.379,paint=0xee5634,line=0xc79558
  const arc=(a,r,u)=>[r*cos(a),z+u,y+r*sin(a)]
  for(let j=0;j<16;j++){
   const a=(j-.5)*PI/8,b=a+PI/8
   overheadBar(...arc(a,radius,0),...arc(b,radius,0),j%4?.108:.117,j%4?paint:0xffeed6)
   overheadBar(...arc(a,reach,.005),...arc(b,reach,.005),.017,line)
   if(j%4===0)overheadBar(...arc(a+PI/16,.321,.005),...arc(a+PI/16,reach,.005),.027,0xf7dfaf)
  }
 }
 for(const i of [0,1,2,4,5]){
  const [bx,bz,ba,w,d]=jwSpans[i]
  const silver=i===2,oval=i===4
  const rail=d*.5-(oval?.225:.267)
  // The ten lifebuoys use three different handrail profiles.
  const top=oval?1.539:silver?1.457:1.384
  const edge=oval?.047:silver?.082:.213
  const z=oval?.141:silver?.243:.302,y=oval?1.066:silver?.991:.925
  at(bx,bz,-ba*rad,()=>{
   for(const side of duo){
    const u=oval?side*(.905+(w*.5-1.112)/8):0
    at(u,side*rail,side>0?PI:0,()=>{
     for(const s of duo){
      const x=s*.122,tip=y+.199
      B(x,.012,top-.002,.044,edge*2+.038,.028,0x9b9a87,6)
      B(x,-edge,top-.054,.044,.025,.065,0x6d726b,6)
      B(x,edge+.011,tip-.005,.043,.032,top-tip+.03,0x8a8c82,6)
      B(x,(edge+z+.035)*.5,tip-.014,.044,z-edge+.081,.035,0xb3b1a3,6)
      B(x,z+.064,tip-.011,.044,.023,.079,0x757673,6)
     }
     lifeRing(z,y)
    })
   }
  })
 }

 // Rescue posts on solid ground. The Moon Lake pier already carries two
 // rings on its timber railing, so the station stands at the landward end.
 function rescueStation(site,x,z,ang){
  const gy=max(site.level(x,z),jwGroundHeight(x,z))
  at(x,z,ang*rad,()=>{
   const base=0x86817b,rod=0xe6b438
   B(0,0,-.085,.306,.279,.171,base,6)
   B(0,0,.086,.251,.222,.031,0xb8b9ad,6)
   for(const s of duo)for(const t of duo)B(s*.094,t*.08,.117,.024,.024,.017,0x858a88,6)
   B(0,0,.113,.078,.078,1.792,0xebe9dd,6)
   B(0,0,.125,.099,.099,.117,0x9d9d92,6)
   B(0,0,.239,.085,.085,.193,0xc63a2b,6)
   B(0,0,1.899,.098,.098,.041,0xadaba1,6)
   // Two retaining clips hold the rescue pole above the turf.
   for(const y of [.493,1.482]){
    B(.123,0,y,.295,.055,.041,0x777e7a,6)
    B(.236,0,y-.022,.079,.084,.086,0x92978e,6)
   }
   B(.236,0,.197,.039,.039,2.113,rod,6)
   B(.236,0,.135,.045,.045,.166,0x545952,6)
   overheadBar(.236,0,2.304,.311,0,2.358,.036,rod)
   overheadBar(.311,0,2.358,.386,0,2.313,.036,rod)
   overheadBar(.386,0,2.313,.381,0,2.245,.036,rod)
   B(0,.085,1.229,.139,.161,.044,base,6)
   B(0,.182,1.234,.121,.035,.087,metal,6)
   lifeRing(.112,1.021)
   B(0,.058,1.545,.56,.043,.338,0x244f86,6)
   B(0,.084,1.57,.506,.016,.284,chalk,6)
   lettering(0,.099,1.708,'水深危险',.424,.099,0xb92d26)
  },gy)
 }
 ;(current.jwLateGround??=[]).push(site=>{
  rescueStation(site,768.9,968.12,105)
  rescueStation(site,1152.26,586.89,174)
  rescueStation(site,1017.5,668.5,116)
  rescueStation(site,888.95,742.75,-142)
 })

 // C. Authentic Campus Cross-Blade Street-Name Poles (verified in archive 25-14 & waymarks.js)
 function campusStreetSign(x,z,ang,mainCN,mainEN,subCN,subEN){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   B(0,0,gy,.22,.22,.16,0x767a78,6)
   B(0,0,gy+.16,.09,.09,2.78,0x332c2a,6)
   // Dark navy-brown primary street blade (East-West axis)
   B(0,0,gy+2.58,1.72,.055,.42,0x273664,6)
   B(0,0,gy+2.58,1.73,.06,.11,chalk,6)
   doubleText(.055,gy+2.86,mainCN,.82,.18,chalk,false)
   doubleText(.055,gy+2.64,mainEN,.92,.07,0x273664,false)
   // Perpendicular white cross-street blade (North-South axis)
   at(0,0,H,()=>{
    B(0,0,gy+2.10,1.52,.05,.38,0xf2f0e8,6)
    B(0,0,gy+2.10,1.53,.055,.10,0x49352b,6)
    doubleText(.052,gy+2.36,subCN,.72,.16,0x33241d,false)
    doubleText(.052,gy+2.15,subEN,.82,.065,chalk,false)
   })
   // Top finial cap
   B(0,0,gy+2.96,.13,.13,.08,0x332c2a,6)
  })
 }
 campusStreetSign(800.5,650.0,-22,'经五路','JINGWU RD.','纬六路','WEILIU RD.')
 campusStreetSign(856.0,740.0,-10,'经五路','JINGWU RD.','纬七路','WEIQI RD.')
 campusStreetSign(1268.0,475.5,13,'经二路','JING ER RD.','纬二路','WEI ER RD.')
 campusStreetSign(881.5,709.0,-18,'韶华大道','SHAOHUA AVE.','经三路','JINGSAN RD.')
 campusStreetSign(1018.0,496.5,-26,'经四路','JINGSI RD.','纬三路','WEISAN RD.')
 campusStreetSign(876.5,996.0,2,'扶苏路','FUSU RD.','经三路','JINGSAN RD.')

 // Roadside red fire hydrants matching waymarks.js design at key campus hubs
 function roadHydrant(x,z){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.28,.28,.16,0x7d2620,6)
  B(x,z,gy+.15,.21,.21,.56,0xbc2520,6)
  B(x,z,gy+.70,.24,.24,.06,0xd43d31,6)
  B(x,z,gy+.76,.10,.10,.08,0xa02e24,6)
  for(const s of duo){
   B(x+s*.13,z,gy+.42,.12,.14,.14,0xc5281f,6)
   B(x+s*.19,z,gy+.42,.05,.15,.15,0x4e5551,6)
  }
 }
 roadHydrant(746.5,882.5)  // Gym north-east roadside
 roadHydrant(756.5,708.0)  // South Canteen roadside
 roadHydrant(874.5,380.0)  // North Dining roadside
 roadHydrant(652.0,686.5)  // Gate 5 interior roadside
 roadHydrant(878.0,578.0)  // Law Bldg rear corner

 // D. Lotus Pond East · Academician Wu Zhengyi Seated Bronze Statue (吴征镒院士铜像)
 // Verified directly in archive 27_荷花池与大草坪/增补_东侧大师林吴征镒院士铜像
 ;(function wuZhengyiStatue(){
  const wx=926.5,wz=763.5
  at(wx,wz,atan2(-1,.08),()=>{
   const gy=max(0,jwGroundHeight(wx,wz))
   soft(0,0,3.2,3.4,0,.95)
   // Curved lush evergreen backdrop shrubs
   for(let i=-2;i<=2;i++){
    const a=i*.42
    B(-sin(a)*1.35-.65,cos(a)*1.35,gy,.78,.72,.68+.14*abs(i),i%2?0x3a6432:0x4b7837,2)
   }
   // Pale-grey carved granite pedestal
   B(0,0,gy,1.56,1.56,.14,0xbfbcb2,12)
   B(0,0,gy+.14,1.16,1.12,.92,0xcac7bd,12)
   B(0,0,gy+1.06,1.24,1.18,.08,0xd8d5cb,6)
   lettering(0,.575,gy+.62,'吴征镒',.64,.20,0x403b35,false,false)
   // Seated bronze figure on scholar rock plinth
   const bz=0x7c5032,bzDk=0x5c3a24
   B(-.06,-.12,gy+1.14,.74,.68,.46,bzDk,6) // seat block
   B(0,.02,gy+1.52,.62,.42,.56,bz,6)      // torso
   for(const s of duo){
    B(s*.18,.34,gy+1.18,.18,.28,.38,bzDk,6) // legs & feet
    B(s*.36,.06,gy+1.66,.16,.24,.34,bz,6)   // arms
   }
   B(0,.06,gy+2.08,.28,.30,.32,0x8b5d3c,6) // head
   B(0,.04,gy+2.34,.29,.30,.08,bzDk,6)     // hair
  })
 })()

 // E. Mottled Granite Campus Motto Boulder (博学而笃志 切问而近思, archive 25-13)
 ;(function mottoBoulder(){
  const mx=878.5,mz=760.5
  at(mx,mz,atan2(12,18),()=>{
   const gy=max(0,jwGroundHeight(mx,mz))
   soft(0,0,4.8,2.6,0,.95)
   // Manicured low evergreen shrub bed flanking the boulder
   for(let i=0;i<9;i++){
    const u=-2.1+i*.52
    B(u,-.55,gy,.64,.68,.42+(i%2)*.14,i%2?0x456e35:0x57833d,2)
   }
   // Large natural granite boulder
   B(0,0,gy,3.45,1.08,1.38,0x8f8a82,12)
   B(-.08,.04,gy+1.18,2.72,.92,.58,0x99948b,12)
   B(-.18,.02,gy+1.64,1.65,.72,.32,0xa39e95,12)
   lettering(0,.56,gy+.96,'博学而笃志 切问而近思',2.95,.34,0x272624,false,false,true)
  })
 })()

 // F. SW Riverside Greenbelt Micro-Details (verified in archive 28_西南角滨河绿地)
 // Curved golden-yellow sculptural timber bench, slender disk-head lamps & staked saplings
 function swModernLamp(x,z){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.18,.18,.08,0x3c4146,6)
  B(x,z,gy+.08,.09,.09,3.25,0x272b30,6)
  disc(x,z,gy+3.32,.36,.07,0x272b30,6,12)
  disc(x,z,gy+3.28,.24,.04,0xffe8a6,bulb,10)
  lamps.push([x,gy+3.15,z,4.2])
 }
 function swYellowSeat(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,2.8,1.1,0,.9)
   B(0,0,gy,2.45,.68,.42,0xe3a02b,6)
   B(0,0,gy+.42,2.52,.72,.08,0x9a6a3f,6)
   for(const s of duo)B(s*.88,0,gy+.02,.18,.74,.44,0xc28422,6)
  })
 }
 function stakedSapling(x,z,h=3.6){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.14,.14,h*.68,0x6e4e34,6)
  // Characteristic 3-stake timber tripod brace
  for(let k=0;k<3;k++){
   const a=k*TAU/3+.2
   overheadBar(x+cos(a)*.62,z+sin(a)*.62,gy,x+cos(a)*.08,z+sin(a)*.08,gy+1.35,.045,0x947047)
  }
  B(x,z,gy+h*.62,1.18,1.18,.86,0x5a853c,2)
  B(x+.12,z-.1,gy+h*.78,.86,.86,.64,0x6d9944,2)
 }
 swYellowSeat(542.0,916.0,-28)
 swYellowSeat(528.0,926.5,-42)
 for(const [lx,lz] of [[549,911],[538,919],[526,928],[518,935],[533,907],[520,916]])swModernLamp(lx,lz)
 stakedSapling(546.5,919.5,3.5)
 stakedSapling(534.0,929.0,3.8)
 stakedSapling(522.0,922.5,3.4)

 // G. Sports District Outdoor Fixtures (Track, Courts & Gymnasium Plaza)
 // Verified via BV1p1421f71R & BV1rz421X7GD: NO permanent covered dugouts or scoreboard tower.
 // Replace with backless reddish-brown wooden benches, 1 royal-blue 3x3 pop-up canopy tent,
 // and yellow Swedish stall bars (肋木架) beside the blue/silver pull-up & parallel bars.
 ;(function sportsFixtures(){
  // 3 backless dark reddish-brown wooden-slat player benches along east track green strip
  for(const [tx,tz] of [[672.6,818.0],[674.2,825.5],[676.0,834.0]]){
   at(tx,tz,-104.4*rad,()=>{
    const gy=max(0,jwGroundHeight(tx,tz))
    soft(0,0,2.2,.7,0,.92)
    B(0,0,gy+.42,1.95,.42,.06,0x7c4330,6)
    for(const sx of duo)B(sx*.78,0,gy,.07,.38,.42,0x23272c,6)
   })
  }
  // 1 temporary royal-blue 3m x 3m folding canopy tent (sports-meet style)
  at(673.2,809.5,-104.4*rad,()=>{
   const gy=max(0,jwGroundHeight(673.2,809.5))
   soft(0,0,3.2,3.2,0,.92)
   for(const sx of duo)for(const sz of duo)B(sx*1.38,sz*1.38,gy,.06,.06,2.08,0xf0f2f2,6)
   // Pyramidal royal-blue folding canopy
   B(0,0,gy+2.06,3.0,3.0,.18,0x1e4fa3,6)
   B(0,0,gy+2.24,2.2,2.2,.18,0x2359b5,6)
   B(0,0,gy+2.42,1.25,1.25,.18,0x2862c7,6)
   B(0,0,gy+2.60,.42,.42,.16,0x1e4fa3,6)
   // Folding table underneath
   B(0,0,gy+.72,1.6,.68,.05,0xe6e8eb,6)
   for(const sx of duo)B(sx*.68,0,gy,.05,.56,.72,0x555c63,6)
  })
  // Outdoor calisthenics / pull-up, parallel bars & yellow Swedish stall bars (肋木架)
  at(673.2,844.5,14.4*rad,()=>{
   const gy=max(0,jwGroundHeight(673.2,844.5))
   B(0,0,gy,5.2,1.9,.08,0x498f6d,12) // teal/green poured-rubber safety mat
   for(const sx of [-2.1,-.85,.4])B(sx,-.32,gy+.08,.09,.09,2.15,0x2663a8,6)
   B(-1.475,-.32,gy+2.16,1.32,.07,.07,metal,6)
   B(-.225,-.32,gy+1.84,1.32,.07,.07,metal,6)
   for(const sx of [-1.45,-.15])for(const sz of [.28,.62])B(sx,sz,gy+.08,.07,.07,1.22,0x2663a8,6)
   for(const sz of [.28,.62])B(-.8,sz,gy+1.28,1.36,.06,.06,metal,6)
   // Bright safety-yellow Swedish stall bars (肋木架)
   for(const sx of [1.15,2.25])B(sx,-.15,gy+.08,.09,.09,2.32,0xe8b525,6)
   for(let r=0;r<7;r++)B(1.70,-.15,gy+.36+r*.30,1.12,.06,.06,0xe8b525,6)
  })
  // Low court player benches & rule noticeboards (omitted unverified tennis umpire chairs)
  function courtBench(x,z,ang){
   at(x,z,ang*rad,()=>{
    const gy=max(0,jwGroundHeight(x,z))
    B(0,0,gy+.42,2.1,.42,.07,0x2c68b8,6)
    for(const s of duo)B(s*.85,0,gy,.08,.38,.42,dark,6)
   })
  }
  function courtRuleBoard(x,z,ang,label){
   at(x,z,ang*rad,()=>{
    const gy=max(0,jwGroundHeight(x,z))
    for(const s of duo)B(s*.52,0,gy,.08,.08,1.95,0x27523a,6)
    B(0,0,gy+.82,1.02,.08,1.06,0x27523a,6)
    B(0,.045,gy+.90,.92,.02,.88,chalk,6)
    lettering(0,.06,gy+1.66,label,.78,.12,0x1d4b32,false,false)
   })
  }
  courtBench(623.0,952.5,-23)
  courtBench(630.5,938.5,-23)
  courtBench(588.5,899.0,-24)
  courtBench(672.0,730.0,95)
  courtRuleBoard(627.5,926.5,-23,'网球场须知')
  courtRuleBoard(673.5,738.5,95,'篮球场须知')
 })()

 // H. Regulated Shared-Bike Parking Bay + Real parkJW Bicycles (Gymnasium plaza edge)
 ;(function gymBikeBay(){
  const bx=692.0,bz=869.5,ba=-18
  at(bx,bz,ba*rad,()=>{
   const gy=max(0,jwGroundHeight(bx,bz))
   B(0,0,gy+.01,6.2,2.1,.015,0xf2f0e6,6)
   B(0,0,gy+.018,5.96,1.86,.012,0xb8b5ae,6)
   // Blue "非机动车停放区" sign pole
   B(-3.2,0,gy,.07,.07,2.12,metal,6)
   B(-3.2,0,gy+1.78,.54,.05,.54,fudanBlue,6)
   at(-3.2,0,0,()=>lettering(0,.032,2.05,'P 停',.38,.16,chalk,false,true))
   at(-3.2,0,PI,()=>lettering(0,.032,2.05,'P 停',.38,.16,chalk,false,true))
  })
  // 5 neat parked campus bicycles using existing wheels.js helper
  for(let i=0;i<5;i++){
   const ang=-18*rad,dx=-2.1+i*1.05
   const px=bx+cos(ang)*dx,pz=bz-sin(ang)*dx
   parkJW(px,pz,max(0,jwGroundHeight(px,pz)),ang+H,900+i,false,-1,false)
  }
 })()

 // I. Expert Guest House (数学中心专家楼) Porch Planters, Lanterns & Building Sign
 at(821.447,1070.081,0,()=>{
  const gy=max(0,jwGroundHeight(821.447,1070.081))
  for(const s of duo){
   B(s*3.4,10.2,gy,.72,.72,.52,0x784c3a,6)
   B(s*3.4,10.2,gy+.52,.58,.58,.92,0x3f6b32,2)
  }
  B(-5.8,14.5,gy,.14,.14,1.92,dark,6)
  B(-5.8,14.5,gy+1.45,1.25,.10,.52,0x1f4b8e,4)
  lettering(-5.8,14.56,gy+1.71,'数学中心专家楼',1.08,.14,chalk,false,true)
 })
 for(const s of duo)bollardLamp(821.447+s*5.2,1084.2,true)

 // ============================================================
 // WAVE 5: DINING PLAZAS, NORTH DORMS, OLD LIVING AREA &
 // SCIENCE / LAW COURTYARDS (Archive 05,07,09,11,15,16,18-21)
 // ============================================================

 // Reusable outdoor cafe patio table with 2 benches & octagonal parasol
 function patioSet(x,z,ang,canopyCol=0x2c6e5e){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,2.4,2.4,0,.92)
   disc(0,0,gy+.04,.22,.06,dark,6,8)
   B(0,0,gy+.10,.08,.08,2.22,metal,6)
   // Tabletop & 2 wooden bench flanks
   disc(0,0,gy+.72,.64,.06,0xd6cbb8,6,12)
   for(const s of duo){
    B(0,s*.82,gy+.42,1.18,.34,.06,0x9e6c45,6)
    for(const u of duo)B(u*.44,s*.82,gy,.06,.28,.42,dark,6)
   }
   // Layered umbrella canopy
   disc(0,0,gy+2.18,1.18,.08,canopyCol,6,8)
   disc(0,0,gy+2.26,.82,.09,tint(canopyCol,1.08),6,8)
   disc(0,0,gy+2.35,.32,.08,tint(canopyCol,1.14),6,8)
   B(0,0,gy+2.43,.08,.08,.09,metal,6)
  })
 }

 // Reusable blue/cream campus outdoor fitness station (健身路径器材)
 function fitnessCluster(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,5.2,2.4,0,.92)
   B(0,0,gy,4.8,1.9,.06,0x8c9e7e,12)
   const yel=0xe8a825,blu=0x1f5ca8
   // 1. Tai-chi spinning wheel station
   B(-1.6,0,gy+.06,.12,.12,1.58,blu,6)
   for(const s of duo){
    disc(-1.6+s*.28,.22,gy+1.26,.28,.05,yel,6,10)
    disc(-1.6+s*.28,.26,gy+1.26,.16,.06,blu,6,8)
   }
   // 2. Waist twister triple-disc pad
   B(0,0,gy+.06,.12,.12,1.25,blu,6)
   for(let i=-1;i<=1;i++){
    B(i*.42,.38,gy+.06,.08,.08,.18,blu,6)
    disc(i*.42,.38,gy+.24,.20,.05,yel,6,10)
   }
   // 3. Space walker / air stride frame
   B(1.6,-.12,gy+.06,.12,.12,1.38,blu,6)
   for(const s of duo){
    overheadBar(1.6+s*.22,-.12,gy+1.22,1.6+s*.22,.28,gy+.22,.05,yel)
    B(1.6+s*.22,.32,gy+.18,.18,.32,.06,dark,6)
   }
  })
 }

 // Reusable blue outdoor ping-pong table (室外乒乓球台)
 function pingPongTable(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,3.2,2.0,0,.92)
   for(const sx of duo)for(const sz of duo)B(sx*1.05,sz*.56,gy,.08,.08,.74,dark,6)
   B(0,0,gy+.74,2.74,1.52,.06,0x1d5ca8,6)
   B(0,0,gy+.805,2.70,.03,.008,chalk,6)
   for(const s of duo)B(0,s*.74,gy+.805,2.70,.035,.008,chalk,6)
   for(const s of duo)B(s*1.35,0,gy+.805,.035,1.50,.008,chalk,6)
   B(0,0,gy+.80,.025,1.62,.16,0xf0f2f2,6)
  })
 }

 // Reusable dark/blue college or canteen announcement board
 function noticeBoard(x,z,ang,title,accent=fudanBlue){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   soft(0,0,1.6,.5,0,.94)
   for(const s of duo)B(s*.64,0,gy,.10,.12,2.18,dark,6)
   B(0,0,gy+.52,1.22,.12,1.52,accent,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    B(0,.07,gy+1.68,1.08,.03,.28,tint(accent,1.16),4)
    lettering(0,.09,gy+1.82,title,.90,.12,chalk,false,true)
    B(0,.07,gy+.64,1.04,.025,.96,0xf2f4f2,6)
    for(let j=0;j<3;j++)B(0,.085,gy+1.36-j*.26,.86,.015,.065,j===0?accent:0x8c9aa4,6)
   })
  })
 }

 // A. Jiangwan South Canteen (18_江湾食堂): patio parasols, flanking palm planters & menu board
 patioSet(752.5,722.0,35,0x2c6e5e)
 patioSet(757.5,726.5,35,0x9e3b2e)
 patioSet(762.0,731.0,35,0x2c6e5e)
 noticeBoard(746.5,716.0,-145,'江湾食堂导览',0x8a3026)

 // B. Jiangwan North Dining (19_江湾北食堂): bollards, patio parasols & canteen board
 patioSet(874.5,369.5,-49,0x265c8c)
 patioSet(880.0,365.0,-49,0x2c6e5e)
 noticeBoard(871.0,371.5,-49,'江湾北食堂',0x265c8c)
 for(let j=0;j<6;j++){
  const u=j*1.6
  B(870.5+u*.66,368.5-u*.75,max(0,jwGroundHeight(870.5,368.5)),.12,.12,.72,0x2c333b,6)
 }

 // C. North Dorms 1-4 (20_江湾北区学生宿舍 — reusing existing 2/4 totems, NO duplicates)
 parkBench(938.0,304.5,-49)
 parkBench(946.0,297.0,-49)
 parkBench(956.0,308.0,131)
 noticeBoard(942.5,301.0,-49,'北区宿舍公告',0x1f4b8e)
 fitnessCluster(934.0,306.5,-49)

 // D. Old Living Area (21_江湾生活园区): outdoor ping-pong tables & fitness corner
 pingPongTable(361.5,844.0,28)
 pingPongTable(365.5,839.5,28)
 fitnessCluster(366.5,834.0,28)
 noticeBoard(365.5,841.0,118,'园区生活公告',0x2a6d5b)

 // E. Science & Law Courtyards (Archive 05, 07, 09, 11, 15, 16)
 // Chemistry Building (09_化学楼): noticeboard, potted shrubs & benches
 noticeBoard(1271.5,392.0,-78,'化学系公告',0x1f4b8e)
 parkBench(1273.5,409.5,12)
 parkBench(1265.0,408.0,12)
 woodPlanter(1276.5,387.5,12,.94,.72)
 woodPlanter(1283.5,386.0,12,.94,.72)

 // Shanghai Math Center / SCMS (11_上海数学中心): stone bollards, noticeboard & benches
 noticeBoard(1055.0,536.0,8,'上海数学中心',0x27406b)
 parkBench(1050.0,543.5,-82)
 parkBench(1062.0,542.0,-82)
 for(let j=0;j<4;j++){
  const bx=1048.5+j*2.4,bz=530.5-j*.32
  B(bx,bz,max(0,jwGroundHeight(bx,bz)),.26,.26,.68,0x8f8a82,12)
 }

 // Cross1 (07_一号交叉学科楼): flanking flower planters, twin noticeboards & courtyard benches
 noticeBoard(1148.5,489.5,172,'交叉学科楼',0x1f4b8e)
 noticeBoard(1162.5,487.5,172,'学术报告',0x8c3a2b)
 woodPlanter(1144.0,492.5,-7,1.02,.76)
 woodPlanter(1167.0,489.5,-7,1.02,.76)
 parkBench(1145.5,484.5,-7)
 parkBench(1164.5,482.5,-7)

 // Law Building Rear Courtyard (05_廖凯原法学楼/05-06, 05-07): stone plaza bollards & benches
 for(let j=0;j<6;j++){
  const bx=847.0+j*3.8,bz=580.5+j*1.2
  B(bx,bz,max(0,jwGroundHeight(bx,bz)),.34,.34,.72,0xc5c0b6,12)
  B(bx,bz,max(0,jwGroundHeight(bx,bz))+.72,.28,.28,.08,0xd8d3c8,6)
 }
 parkBench(854.5,585.0,-18)
 parkBench(862.0,587.5,-18)

 // Teaching Building A & Zhihua (15_A教学楼, 16_智华楼): lecture board & entrance planters
 noticeBoard(834.0,683.5,-18,'教学楼公告',0x1f4b8e)
 woodPlanter(829.5,681.5,-18,.92,.70)
 woodPlanter(839.5,677.5,-18,.92,.70)

 // ============================================================
 // WAVE 6: WALKTHROUGH-VERIFIED MICRO-DETAILS (v2_ayan sheets)
 // ============================================================

 // 1. Physics Bldg terracotta square entrance bollards (v2_ayan 34:02s & v3_tour 05:32s)
 at(1038.295,485.641,25.8*rad,()=>{
  for(let j=0;j<6;j++){
   const u=-8.5+j*3.4,v=12.6
   B(u,v,0,.36,.36,.64,0x9e5942,12)
   B(u,v,.64,.30,.30,.06,0xb56d54,6)
  }
 })

 // 2. Low white dome/mushroom LED lawn lights along Central Square rim (v2_ayan 35:17s)
 function domeLawnLight(x,z){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.14,.14,.32,0x454b52,6)
  disc(x,z,gy+.32,.17,.08,0xf2f0e8,bulb,10)
  disc(x,z,gy+.40,.11,.05,0xdce0e0,6,8)
  lamps.push([x,gy+.34,z,2.4])
 }
 for(const [lx,lz] of [
  [938.5,660.5],[944.0,656.0],[949.0,651.5],[953.5,646.5],
  [896.5,660.5],[891.5,656.0],[886.5,651.5],[882.0,646.5],
 ])domeLawnLight(lx,lz)

 // 4. Compact yellow-black safety bollard cones at crossing curbs (v2_ayan 16:02s)
 function safetyCone(x,z){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.34,.34,.05,0x272b30,6)
  B(x,z,gy+.05,.24,.24,.22,0xe8a825,6)
  B(x,z,gy+.27,.18,.18,.14,chalk,6)
  B(x,z,gy+.41,.13,.13,.22,0xe8a825,6)
 }
 for(const [cx,cz] of [[866.5,693.5],[1244.0,473.5],[708.5,846.5],[1012.0,502.5]])safetyCone(cx,cz)

 // ============================================================
 // WAVE 7: OFFICIAL GUIDE & PHOTO-AUDITED DETAILS (5fdf94a1)
 // Verified via official Fudan WeChat guides & jwb.fudan.edu.cn
 // ============================================================

 // 1. Environmental Science Bldg (林太钰环境楼) twin white square tensile-membrane
 //    umbrella canopies over dark wrought-metal round table & 4 chairs (Q&A 14)
 at(1273,502,-13*rad,()=>{
  for(const u of [-6.5,6.5]){
   const v=30.0
   at(u,v,0,()=>{
    const gy=max(0,jwGroundHeight(1273,502))
    soft(0,0,4.2,4.2,0,.92)
    B(0,0,gy,.32,.32,.14,0x8b8a84,6)
    B(0,0,gy+.14,.11,.11,2.65,0x3c434a,6)
    // Dark wrought-metal round table + 4 chairs
    disc(0,0,gy+.72,.64,.05,0x343a42,6,12)
    B(0,0,gy+.06,.08,.08,.66,0x343a42,6)
    for(let k=0;k<4;k++){
     const a=k*H+H*.5
     const cx=cos(a)*.92,cz=sin(a)*.92
     B(cx,cz,gy+.42,.38,.38,.05,0x3c434a,6)
     for(const sx of [-.14,.14])for(const sz of [-.14,.14])B(cx+sx,cz+sz,gy,.04,.04,.42,0x272c32,6)
    }
    // High-peak white square tensile-membrane canopy (~3.8m × 3.8m)
    B(0,0,gy+2.58,3.8,3.8,.07,0xf5f5f0,6)
    B(0,0,gy+2.65,2.9,2.9,.12,0xfafaf5,6)
    B(0,0,gy+2.77,1.8,1.8,.16,0xffffff,6)
    B(0,0,gy+2.93,.72,.72,.20,0xf0f0e8,6)
    for(const sx of duo)for(const sz of duo){
     overheadBar(0,0,gy+2.98,sx*1.85,sz*1.85,gy+2.58,.035,0xbcc2c4)
    }
   })
  }
 })

 // 2. Physics Research Bldg SW under-tree white round table & pebble egg stools
 at(1038.295,485.641,25.8*rad,()=>{
  for(const [u,v] of [[-16.0,11.0],[-12.4,13.0]]){
   at(u,v,0,()=>{
    soft(0,0,2.4,2.4,0,.94)
    disc(0,0,.04,.24,.06,0x8b8e90,6,10)
    disc(0,0,.10,.10,.62,0xdfe2e0,6,8)
    disc(0,0,.72,.58,.06,0xf4f4ee,6,12)
    // 4 milky-white pebble/egg-shaped fiberglass stools
    for(let k=0;k<4;k++){
     const a=k*H+.4
     const sx=cos(a)*.88,sz=sin(a)*.88
     disc(sx,sz,0,.20,.36,0xedece4,6,8)
     disc(sx,sz,.36,.16,.09,0xf6f6f0,6,8)
    }
   })
  }
 })

 // 3. Old Living Area (国权北路1380弄) green Fengchao parcel locker (丰巢)
 ;(function fengchaoLocker(){
  const fx=381.0,fz=920.0
  at(fx,fz,61*rad,()=>{
   const gy=max(0,jwGroundHeight(fx,fz))
   soft(0,0,2.8,.9,0,.92)
   B(0,0,gy,2.4,.62,1.98,0x1f824e,6)
   B(0,.32,gy+.18,2.24,.03,1.62,0xf0f4ee,6)
   for(let r=0;r<5;r++)B(0,.33,gy+.28+r*.30,2.20,.02,.025,0x278e56,6)
   B(0,.34,gy+1.02,.32,.03,.48,0x1b242c,4)
   B(0,.355,gy+1.08,.24,.02,.32,0x45c77e,bulb,.68)
   B(0,.10,gy+1.98,2.52,.78,.10,0x19693f,6)
   lettering(0,.42,gy+2.03,'丰 巢',.72,.14,chalk,false,true)
  })
 })()

 // 4. Liao Kaiyuan Law Building dark-grey vertical stele + spherical globe path lamps
 ;(function lawStele(){
  const lx=898.5,lz=637.5
  at(lx,lz,atan2(918-lx,642-lz),()=>{
   const gy=max(0,jwGroundHeight(lx,lz))
   soft(0,0,2.0,.9,0,.94)
   B(0,0,gy,1.68,.56,.18,0x484a4c,12)
   B(0,0,gy+.18,1.38,.36,2.12,0x2d3033,12)
   B(0,0,gy+2.30,1.46,.42,.08,0x484a4c,6)
   lettering(0,.195,gy+1.45,'复旦大学法学院',1.12,.14,0xe8d094,false,false)
   lettering(0,.195,gy+1.16,'KOGUAN LAW SCHOOL',1.14,.065,0xc8ccd0,false,false)
   // Red circular seal accent
   B(0,.195,gy+1.82,.26,.02,.26,0xb52424,6)
  })
  // Spherical white-globe garden lamps on flat lawns flanking Law terrace (jwb.fudan.edu.cn)
  for(const [gx,gz] of [[896.5,642.0],[901.5,612.0],[883.5,641.0]]){
   const gy=max(0,jwGroundHeight(gx,gz))
   B(gx,gz,gy,.16,.16,.12,0x2d3033,6)
   B(gx,gz,gy+.12,.075,.075,2.45,0x23272b,6)
   B(gx,gz,gy+2.54,.28,.28,.28,0xfff3c8,bulb,.88)
   lamps.push([gx,gy+2.68,gz,4.0])
  }
 })()

 // 5. Jiangwan North Dining & South Canteen plaza props (white A-frame signs, 4 bins, garage cones)
 function aFrameSign(x,z,ang,label,c=0xc4362c){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   for(const s of duo){
    overheadBar(-.28,s*.22,gy,-.28,0,gy+.88,.04,0xf0f2f2)
    overheadBar(.28,s*.22,gy,.28,0,gy+.88,.04,0xf0f2f2)
   }
   B(0,.11,gy+.26,.54,.03,.54,0xf5f5f2,6,-.18,0)
   lettering(0,.135,gy+.54,label,.44,.11,c,false,false)
  })
 }
 aFrameSign(749.0,715.5,35,'禁止停车',0xc4362c)   // South Canteen entrance plaza
 aFrameSign(875.0,371.0,-49,'北食堂',0x1f4b8e)   // North Dining entrance apron
 // 4 color-coded sorting bins under North Dining front edge
 {
  const cols=[0x1f5ca8,0xb8302a,0x3d4147,0x2b7a4b]
  for(let i=0;i<4;i++){
   const bx=879.5+i*.58,bz=360.5+i*.50
   const gy=max(0,jwGroundHeight(bx,bz))
   B(bx,bz,gy,.42,.42,.74,cols[i],6)
   B(bx,bz,gy+.74,.45,.45,.07,tint(cols[i],1.18),6)
  }
 }
 // 5 orange/white traffic cones at North Dining garage approach toward dorms
 for(let i=0;i<5;i++){
  const cx=918.0+i*1.6,cz=328.5-i*1.4
  const gy=max(0,jwGroundHeight(cx,cz))
  B(cx,cz,gy,.28,.28,.04,0x2d3033,6)
  B(cx,cz,gy+.04,.20,.20,.24,0xe86b24,6)
  B(cx,cz,gy+.28,.14,.14,.12,chalk,6)
  B(cx,cz,gy+.40,.09,.09,.18,0xe86b24,6)
 }

 // ============================================================
 // WAVE 8: REAL-WORLD ACCURACY POLISH (07e12868 & archcollege)
 // ============================================================

 // Timber-backed panel faces the visitors on the bank. Its two feet
 // are stepped independently on the small rise behind the waterline.
 ;(current.jwLateGround??=[]).push(site=>{
  const x=1195.17,z=628.95,gy=site.level(x,z)
  at(x,z,67*rad,()=>{
   for(const s of duo){
    const y=site.level(...dot(.534*s,0))-gy
    B(.534*s,0,y-.039,.153,.147,.097,0x8b8981,6)
    B(.534*s,0,y+.038,.083,.081,1.539-y,0x5c4031,6)
    B(.534*s,0,y+.047,.092,.09,.169,0x4c4b44,6)
   }
   B(0,0,.581,1.243,.087,.906,0x325d4a,6)
   B(0,.015,1.468,1.352,.159,.057,0x614636,6)
   B(0,.046,.635,1.13,.025,.777,0xf6efd6,6)
   lettering(0,.069,1.286,'黑天鹅科普',.793,.135,0x234e3f)
   B(0,.064,.713,.999,.014,.429,0xb9d9d5,6)
   B(0,.074,.713,.999,.014,.197,0x65a9ad,6)
   // Small pixel illustrations on the board use the same shoreline colours.
   for(const s of duo){
    const x=.229*s,c=0x252932
    B(x,.091,.827,.232,.019,.067,c,6)
    B(x,.09,.884,.174,.018,.035,c,6)
    B(x-s*.085,.091,.868,.041,.023,.109,c,6)
    B(x-s*.065,.092,.958,.035,.022,.077,c,6)
    B(x-s*.091,.092,1.023,.072,.022,.041,c,6)
    B(x-s*.143,.094,1.019,.057,.022,.021,0xcb452f,6)
    B(x,.093,.789,.288,.018,.013,0xd3e7da,6)
    for(const t of [0,1,2])B(s*(.384+t*.036),.094,.729,.013,.019,.127+t*.064,0x4b765a,6)
   }
  },gy)
 })

 // 2. Gymnasium lawn corner red dual-port fire-water coupler (消防水泵接合器)
 at(757.5,889.0,18*rad,()=>{
  const gy=max(0,jwGroundHeight(757.5,889.0))
  B(0,0,gy,.88,.62,.10,0xbcbab2,12)
  B(0,0,gy+.10,.62,.28,.56,0xbe2922,6)
  for(const s of duo){
   B(s*.18,.14,gy+.38,.18,.14,.18,0xcf322a,6)
   B(s*.18,.22,gy+.40,.13,.04,.13,0xd8b44c,6)
  }
  B(0,0,gy+.66,.68,.32,.07,0x99201a,6)
 })

 // 3. Stacked circular traffic signs on green grass verge at 经三路 / Law Bldg corner
 at(871.2,677.5,-18*rad,()=>{
  const gy=max(0,jwGroundHeight(871.2,677.5))
  B(0,0,gy,.18,.18,.10,0x666c70,6)
  B(0,0,gy+.10,.07,.07,2.95,0x2d3238,6)
  for(const s of duo)at(0,0,s>0?0:PI,()=>{
   // Upper red-border "禁止机动车驶入" circle
   B(0,.045,gy+2.52,.52,.03,.38,0xc93028,6)
   B(0,.045,gy+2.45,.38,.03,.52,0xc93028,6)
   B(0,.055,gy+2.58,.38,.025,.28,chalk,6)
   B(0,.055,gy+2.52,.28,.025,.38,chalk,6)
   B(0,.065,gy+2.68,.30,.02,.055,0xc93028,6,.68,0) // red diagonal slash
   // Lower blue "向左转弯" circle
   B(0,.045,gy+1.92,.52,.03,.38,0x1f5ca8,6)
   B(0,.045,gy+1.85,.38,.03,.52,0x1f5ca8,6)
   lettering(0,.068,gy+2.10,'←',.28,.24,chalk,false,true)
  })
 })

 // 4. North Dorms white arch. Set back into the lawn clear of the diagonal footway.
 at(977.792,245.683,-49*rad,()=>chargingBay(true,false))

 seed=prior
}
