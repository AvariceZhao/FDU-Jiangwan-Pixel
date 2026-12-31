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

 // Broad timber strips follow the curve of the cast ends on the lawn benches.
 // The backrest is on local +Z. Place each shoe on the actual verge grade.
 function parkBench(x,z,ang){
  const c=cos(ang*rad),s=sin(ang*rad),metal=0x233e38
  const grade=(u,v)=>jwGroundHeight(x+u*c+v*s,z-u*s+v*c)
  const ground=grade(0,0),feet=[]
  for(const i of duo)for(const j of duo)feet.push(grade(i*.793,j*.226))
  const y=max(ground,...feet)
  at(x,z,ang*rad,()=>{
   soft(0,0,2,.79,0,.97)
   for(let i=0;i<5;i++){
    const z=(i-2)*.101
    B(0,z,.412+.004*(2-i)**2,1.88,.092,.036,i%2?0xc18859:0xd39968,6)
   }
   for(let i=0;i<3;i++){
    const z=.213+.031*i,y=.528+.114*i
    B(0,z,y,1.879,.043,.105,i===1?0xc18558:0xcd9366,6)
    for(const d of duo)B(d*.793,z-.025,y+.045,.016,.009,.016,0x675044,6)
   }
   for(const t of duo){
    const u=t*.793
    const rib=(p,w)=>{for(let j=1;j<p.length;j++)overheadBar(u,...p[j-1],u,...p[j],w,metal)}
    B(u,0,.364,.067,.531,.051,metal,6)
    for(const i of duo){
     const h=feet.shift()-y
     B(u,i*.226,h-.045,.079,.108,.085,metal,6)
     rib([[i*.226,h+.032],[i*.193,.123],[i*.10,.207],[-i*.138,.298],[-i*.218,.373]],.044)
    }
    rib([[.215,.375],[.278,.471],[.305,.621],[.325,.754],[.295,.856]],.044)
    rib([[-.156,.424],[-.223,.522],[-.216,.588],[-.135,.634],[.024,.65],[.172,.641],[.281,.572]],.035)
    B(u,0,.641,.053,.238,.019,0x374a3e,6)
   }
   B(0,.08,.305,1.608,.039,.039,metal,6)
  },y)
 }

 // Brushed-steel two-stream bins with recessed mouths and pictograms on the
 // end panels, as seen between the plane trees on the library walk.
 function twinBin(x,z,ang){
  const plate=0x797d7c,fold=0x999e9b,ink=0xe6e6d8
  at(x,z,ang*rad,()=>{
   soft(0,0,1.26,.65,0,.9)
   B(0,0,-.037,.907,.395,.118,0x515656,6)
   B(0,0,.081,.948,.433,.623,plate,6)
   B(0,0,.696,.896,.304,.238,0x24292a,6)
   B(0,0,.919,.963,.448,.101,plate,6)
   B(0,0,1.02,.98,.465,.022,fold,6)
   B(0,0,.06,.054,.45,.922,fold,6)
   for(const s of duo){
    B(s*.457,0,.067,.052,.456,.953,fold,6)
    for(const t of duo){
     B(s*.231,t*.204,.686,.414,.049,.028,0xbebeb3,6)
     B(s*.231,t*.219,.12,.385,.012,.528,0x666b69,6)
     B(s*.231,t*.228,.163,.337,.011,.429,s<0?0x40848b:0x4f5455,6)
    }
    at(0,0,s>0?0:PI,()=>{
     for(const d of duo){
      const u=d*.231*s
      lettering(u,.238,.245,d<0?'可回收物':'其他垃圾',.303,.074,ink)
      lettering(u,.238,.428,d<0?'♻':'▤',.172,.172,ink)
     }
    })
    at(0,0,s*H,()=>{
     B(0,.484,.114,.419,.012,.833,plate,6)
     lettering(0,.494,.823,'复旦大学',.289,.067,ink)
     B(-.103,.496,.613,.066,.01,.069,ink)
     B(-.101,.496,.453,.081,.01,.132,ink)
     for(const t of duo)overheadBar(-.1,.496,.458,-.103+t*.063,.496,.285,.029,ink)
     overheadBar(-.097,.496,.55,.051,.496,.554,.023,ink)
     B(.101,.496,.269,.152,.012,.146,ink)
     B(.101,.496,.421,.175,.014,.019,ink)
     B(.081,.495,.475,.033,.011,.034,ink,0,0,.13)
     for(const t of duo)for(const j of [0,1,2])B(.101+t*.034,.504,.29+j*.042,.031,.007,.026,plate)
    })
   }
  },jwGroundHeight(x,z))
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

 // 8. 生科院南门。10-01、10-02 是毕业季的桁架展板，位于台阶左侧。
 // Leave both diagonal ramps and the line between the doors and stone open.
 at(1002.965,411.261,26.227*rad,()=>at(-6.869,9.145,-.022,()=>{
  const w=1.522,h=2.246,d=1.287,y=site.level(...dot(0,0))
  const frame=0xaebcc1,base=0x536977
  soft(0,-d*.5,3.376,1.504,0,.73)
  for(const s of duo){
   const u=s*(w-.075)
   for(const t of duo){
    const x=u+t*.066,b=site.level(...dot(x,-d))
    B(x,-d,b-.008,.084,.159,.045,base,6)
    B(x,-d,b,.026,.022,h+y-b,frame,6)
    B(x,-.101,y,.028,.032,h,frame,6)
    for(const k of [0,h-.133]){
     for(const a of [.015,.122])B(x,-.686,y+k+a,.03,1.227,.023,frame,6)
     for(let j=0;j<4;j++){
      const v=-.101-.297*j,b=y+k+.023
      overheadBar(x,v,b+(j%2)*.106,x,v-.297,b+((j+1)%2)*.106,.018,frame)
     }
    }
   }
   for(let j=0;j<8;j++){
    const z=y+.277*j
    B(u,-d,z,.147,.032,.031,frame,6)
    overheadBar(u-s*.068,-d,z+.013,u+s*.068,-d,z+.273,.021,frame)
   }
   B(u,-d+.051,y+.072,.228,.198,.131,0x946644,6)
  }
  B(0,-.045,y,2*w,.099,h,0xd9e0de,6)
  B(0,.006,y+.038,2*w-.034,.032,h-.063,0x97cfde,6)
  // Blue sky, the hall and its two lower wings printed on the cloth.
  for(let j=0;j<5;j++)B(0,.022,y+.048+j*.206,2*w-.047,.018,.207,[0x5285a5,0x6196bd,0x75a6ca,0x7fb8d7,0x8ac6dd][j],6)
  B(0,.024,y+h-.109,2*w-.046,.021,.087,0x61bdc3,6)
  lettering(0,.056,y+1.674,'生命科学学院',1.816,.244,0x264462,false,false,true)
  lettering(0,.056,y+1.401,'School of Life Sciences',1.799,.105,0x366087)
  for(const s of duo){
   for(let j=0;j<7;j++){
    const u=s*(.508+.138*j)
    B(u,.034,y+.095,.139,.022,.437-.027*j,0xb5ccd2,6)
    B(u,.053,y+.159,.052,.025,.29-.026*j,0x49748d,6)
   }
   B(s*.368,.039,y+.127,.146,.027,.49,0xdde4dd,6)
   B(s*.368,.057,y+.232,.062,.024,.287,0x648397,6)
   for(let j=0;j<3;j++)B(s*(.821+.243*j),.063,y+.081,.233,.017,.086+.082*sin(5*j),0x436c72,6)
  }
  B(0,.038,y+.103,.648,.024,.639,0xd4ded9,6)
  B(0,.057,y+.115,.434,.022,.43,0x365e74,6)
  for(let k=-3;k<=3;k++)B(k*.062,.057,y+.534,.063,.022,.216*sqrt(1-(k/3.5)**2),0x365e74,6)
  B(0,.072,y+.113,.037,.024,.524,0xb5ccd2,6)
 }))
 // Broad evergreen mounds between the east tree row and the apron (09:12).
 at(1002.965,411.261,26.227*rad,()=>{
  for(const [u,v] of [[22.1,11.74],[23.6,11.68],[26.7,12.69],[29.8,12.45],
   [31.4,12.98],[34.9,13.33],[38.3,14.06],[40.4,14.29]]){
   const y=site.level(...dot(u,v)),r=1+.169*sin(u),h=1.29+.178*sin(u*1.65)
   B(u,v,y-.017,r*1.318,r*1.119,.579,0x2d492f,2)
   for(let j=0;j<8;j++){
    const a=j*2.389,d=r*.691*sqrt(j/8)
    B(u+cos(a)*d,v+sin(a)*d,y+.255,.779*r,.686*r,h-.589*d-.234,[0x425d33,0x3f5c32,0x526d38][j%3],2)
   }
   soft(u,v,2.168*r,1.891*r,0,.918)
  }
 })

 // South verge, winter walking footage 27:53–28:06 and plate 14-02.
 // A second mirror and the 20 sign already stand at the annex turn.
 at(1024.364,267.909,-24.141*rad,()=>{
  const level=(x,z)=>site.level(...dot(x,z))
  const save=seed
  seed=80347
  // Whitewash on the two surviving street trees and the two planes
  // between the diagonal walks. Preserve the clear line from the drive.
  for(const [x,z,h,w] of [[-20.292,28.695,0,.489],[-13.008,26.268,0,.489],
   [-19.122,22.411,9.277,.344],[-7.653,24.24,9.35,.344],[4.202,20.554,5.568,.165]]){
   const y=level(x,z)
   at(x,z,h?0:24.141*rad,()=>{
    if(h)tree(0,0,h,h<6?.179:.522,{planted:true,trunk:h<6?.317:.436,crown:h<6?.737:.849,soil:h<6?.436:.572,clearance:.143})
    if(h>=6||!h){
     const line=1.261+.037*sin(x)
     B(0,0,0,w,w,line,0xdad7cb,6)
     for(const s of duo)B(s*w*.286,0,line-.027,w*.372,w+.001,.027+.045*(1+s*sin(z)),0xddd9cd,6)
    }
   },y-.018)
  }
  seed=save
  // Small rounded bushes at the edge of the parking and along the
  // side strip, each low enough to keep the forecourt visible.
  for(const [x,z,h] of [[-26.432,17.957,.82],[-17.398,20.974,.742],[-1.55,14.57,.911],
    [1.219,14.531,.849],[4.306,14.663,.821],[29.218,20.738,.827]]){
   at(x,z,0,()=>{
    soft(0,0,1.492,1.368,0,.738)
    B(0,0,-.023,.117,.132,h*.744,0x594c41,6)
    B(0,0,h*.263,.873,.819,h*.574,0x435735,2)
    for(let k=0;k<8;k++){
     const a=k*2.394+x,r=.441*sqrt(k/8),v=h*(.638-r*.813)
     B(r*cos(a),r*sin(a),v,.474,.447,h*.453,[0x445a30,0x576d37,0x647435,0x4f6136][k%4],2)
    }
   },level(x,z))
  }
  for(const [x,z,m] of [[-22.095,28.264,1.09],[-18.891,28.644,.876],[-14.29,27.041,1],[-12.241,26.016,.731],[-6.686,23.574,.904]]){
   at(x,z,.526+sin(z),()=>{
    const stone=0x736e61
    B(0,0,-.037,m*.719,m*.463,.213*m,0x666256,12)
    B(m*.046,.007,.151*m,m*.579,m*.414,.117*m,0x888070,12,0,.077)
    B(m*.017,.014,.25*m,m*.461,m*.344,.048*m,0x948975,12,0,.117)
    for(const s of duo){
     B(s*m*.317,-.022,.011,m*.193,m*.392,.191*m,stone,12,0,.13*s)
     B(.016,s*.191,.002,m*.564,m*.166,.197*m,0x777263,12,0,.187*s)
    }
    soft(0,0,1.288*m,.962*m,0,.792)
   },level(x,z))
  }
  // The silver lanterns below the plane and between the ramp and first tree.
  for(const [x,z] of [[-14.833,27.423],[15.369,19.868]])jwSplitLantern(x,z,0,level(x,z),5.51)
  // The two visible traffic mirrors face different forks. Only the
  // first one is missing, in the grass below the parking island.
  at(2.816,21.343,-.514,()=>{
   const steel=0xa2a39c,trim=0x626764
   soft(0,0,.471,.512,0,.779)
   B(0,0,-.043,.218,.219,.118,0x817c70,6)
   B(0,0,.075,.142,.145,.029,trim)
   overheadBar(0,0,.089,0,0,2.459,.071,steel,jwTube)
   for(const y of [2.091,2.373])B(0,.034,y,.098,.241,.055,trim)
   for(let k=-7;k<=7;k++){
    const y=2.312+.064*k,w=.953*sqrt(1-(k/7.524)**2),d=.209+.073*(1-(k/7.524)**2)
    B(0,.142,y-.034,w,.137,.066,k>1?0xb33c33:trim,6)
    if(k>1)for(const s of duo)B(s*(w*.5-.021),.231,y-.032,.042,.249,.064,0xb1372d,6)
    if(k===7||k===-7)continue
    B(0,(d+.205)*.5,y-.032,w-.068,d-.205,.064,
     k>3?0x97c2ce:k>1?0x95a6a4:k>=0?0x657668:k===-1?0x435955:0x8f9290,6)
    if(k<0)B(-.092-k*.034,d+.004,y-.032,.024,.008,.063,0xd8d2c5,6)
    if(k<4&&k>=0)for(const i of duo)B(i*(.233+k*.029),d+.005,y-.032,.067,.01,.063,0x535d48,6)
   }
   B(0,.258,2.736,.342,.19,.064,0xb44036,6)
   B(-.063,.346,2.787,.352,.081,.041,0xae3d39,6)
   B(-.112,.272,2.551,.193,.022,.027,0xdce3dc,6)
  },level(2.816,21.343))
 })

 // Parking markers flank the parking bays. Keep the central lane clear.
 for(const [x,z] of [[1011.6,281.6],[1014.0,266.0]]){
  at(x,z,-24.141*rad,()=>{
   B(0,0,-.04,.165,.165,.117,0x80817b,6)
   B(0,0,.077,.058,.058,2.198,0x8a969c,6)
   B(0,0,1.853,.521,.082,.593,0xf1f2e6,6)
   B(0,0,1.875,.477,.094,.549,0x225d9f,6)
   doubleText(.062,2.147,'P',.388,.421,chalk,false)
  },jwGroundHeight(x,z))
 }
 for(const [x,z] of [[1018.2,281.55],[1022.3,284.4]]){
  const y=jwGroundHeight(x,z)
  B(x,z,y-.036,.173,.173,.123,0x918a7f,6)
  B(x,z,y+.087,.136,.136,.46,0xd2ccba,6)
  B(x,z,y+.441,.144,.144,.068,0x585957,6)
 }

 // Garden marker on the lake side, outside the verge paving. The main
 // stone is broad, undercut on the left, with two lower companion rocks.
 {
  at(1224.0,564.8,173.37*rad,()=>{
   const base=jwGroundHeight(...dot(0,0))
   const rock=(u,v,w,d,h,c)=>{
    const y=jwGroundHeight(...dot(u,v))
    B(u,v,y-.132,w*.74,d*.74,h+.132,c,6,-132)
    B(u-.027,v,y+h*.08,w,d*.92,h*.703,tint(c,1.041),6,-132)
    B(u+.021,v-.038,y+h*.41,w*.842,d*.929,h*.505,tint(c,.986),6,-132)
    B(u+.024,v+.037,y+h*.93,w*.593,d*.636,h*.167,tint(c,1.11),6,-132)
   }
   soft(0,0,5.315,1.899,0,1.12)
   rock(-1.974,.082,.812,.712,.589,0x89706c)
   rock(1.925,-.15,.709,.822,.631,0x725956)
   const crown=[.826,.985,1.116,1.137,1.243,1.273,1.314,1.281,1.276,1.249,
    1.225,1.208,1.161,1.135,1.083,1.074,.978,.878,.749]
   for(let i=0;i<crown.length;i++){
    const u=(i-9)*.182,h=crown[i],r=abs(u/1.638),d=.974-.311*r**6
    const face=.486-.043*max(0,i-16)-.081*max(0,3-i)
    const c=tint(0x785858,1+.07*cos(i*1.68))
    B(u,face-d*.5,base+.281,.182,d,h-.421,c,6,-132)
    B(u,face-.091-d*.405,base+h-.14,.182,d*.81,.14,tint(c,1.18),6,-132)
    if(i>0&&i<18){
     const y=i<8?.064+.15*(i/8):-.129
     B(u,face-.052-d*.411,base+y,.182,d*.822,.281-y,tint(c,.84),6,-132)
    }
    if(i>1&&i<8)B(u,-.209,base-.108,.182,.426,.4,tint(c,.885),6,-132)
   }
   lettering(.061,.494,base+.744,'复旦明溪植物园',2.419,.359,0xe32432,false,false,true)
   for(let i=0;i<8;i++){
    const u=-2.06+i*.552,z=-.795+.083*cos(i*3.144)
    const h=jwGroundHeight(...dot(u,z)),y=1.46+.228*sin(i*1.39)
    B(u,z,h-.043,.063,.074,y,0x4b3425,6)
    B(u,z,h+.421,.548,.518,y-.191,i%2?0x345633:0x436331,2)
    B(u,z,h+y+.048,.587,.495,.356,i%2?0x558335:0x456c36,2)
    B(u-.068,z,h+y+.397,.392,.335,.196,0x567c3a,2)
   }
  })
  parkBench(1249.1,403.6,-14)
  parkBench(1257.8,405.5,-14)
 }

 // ============================================================
 // WAVE 3: CAMPUS-WIDE STREET FURNITURE & PATH LIGHTING
 // ============================================================

 // Curved-arm wooden park benches along major scenic lawns (v3_tour 05:47)
 for(const [bx,bz,ba] of [
  // jwMathSeats already places the four seats along the large lawn.
  // Cross2 south lawn edge
  [1159.9,371.8,184],[1174,370.7,184],
  // Lotus Pond scenic north & east banks
  [884.0,748.5,-150],[921.2,747.8,45],[926.35,776.8,95],
  // Sun Lake west edge south of library
  [1007.46,657.65,-80],[1009.7,644.1,-86],
  // Gymnasium north lawn walk
  [735.5,846.9,1.8],[748.1,846.9,1.8],
  // On the planted river edge overlooking the west apron
  [872.05,375.02,-41],
 ])parkBench(bx,bz,ba)

 // Double-compartment roadside trash bins (v2_ayan 08:32) at key intersections
 for(const [bx,bz,ba] of [
  [962.0,658.0,-18], // Central plaza east
  [1023.6,507.1,26], // Physics front
  [1106.9,476.1,-82], // Science crossroads
  [769.2,708.1,68], // Jiangwan dining / west side of the pedestrian paving
  [712.3,843.1,1.7], // Track / gym corner
  [1238,465.8,-4], // Material / Env road corner
 ])twinBin(bx,bz,ba)

 // Low black square bollard path lights along Zhihua / A teaching hedges (v2_ayan 09:02)
 for(let j=0;j<5;j++)bollardLamp(794+j*4.1,690.05+j*.082,j%2===0)
 for(let j=0;j<4;j++)bollardLamp(836.8+j*3.25,692.55+j*.208,j%2===0)
 for(let j=0;j<4;j++)bollardLamp(1245.1+j*3.6,398.1+j*.975,j%2===0)


 // Reflective 20 km/h signs. Layered circular masks share the scene batch.
 function speedSign(x,z,ang){
  at(x,z,ang*rad,()=>{
   soft(0,0,.55,.55,0,.84)
   B(0,0,-.053,.235,.235,.117,0x7e7e78,6)
   B(0,0,.064,.161,.161,.024,0x545b63,6)
   B(0,0,.088,.067,.067,2.368,0x939ca2,6)
   for(const s of duo)at(0,0,s>0?0:PI,()=>{
    const ring=(r,z,col,steps)=>{
     const h=r*2/steps
     for(let i=0;i<steps;i++){
      let y=(i+.5)*h-r
      B(0,z,2.35+y-h*.5,2*sqrt(r*r-y*y),.014,h,col,6)
     }
    }
    ring(.316,.044,0x8e9492,15)
    ring(.304,.055,0xc42623,17)
    ring(.238,.064,0xfffdf9,15)
    lettering(0,.075,2.35,'20',.327,.249,0x181c20)
   })
  },jwGroundHeight(x,z))
 }
 speedSign(867.8,738,10)
 speedSign(1086.2,483.5,-70.4)
 speedSign(970.3,319.6,-32.6)
 speedSign(698.1,832.6,-88.3)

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
  const lx=1005.15,lz=632.43
  const yaw=atan2(lx-918,lz-642) // face east-southeast toward Sun Lake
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
  // Cart wheels meet a 50 mm kerb beyond the ramp. Form a flared stone
  // transition down to the actual gradient at the two paving joints.
  const toe=(u,v,y)=>{
   const p=dot(u,v)
   return [...p,y??site.level(...p)+.0004,u,v]
  }
  const a=toe(ramp,5.618,.109),b=toe(4.26,5.618,.109)
  const c=toe(4.26,6.324),d=toe(ramp,6.324)
  site.quad(a,b,c,d,0xb8b4aa,91,0)
  site.tri(a,d,toe(2.313,5.645),0xaaa59d,91,0)
  site.tri(b,toe(4.708,5.645),c,0xaaa59d,91,0)
  // Transverse grip strips follow the pitch between the rails.
  for(let k=0;k<9;k++){
   const run=.213+k*.314
   B(3.49,front+run,floorY-.402*run/2.941-.001,.035,1.271,.006,0x918e83,overheadSteel,atan2(-.402,2.941),-H)
  }
  B(0,2.169,floorY,1.942,.659,.012,0x575956,6)
  for(let k=-3;k<=3;k++)B(0,2.168+k*.081,floorY+.011,1.873,.026,.006,0x3f4545,6)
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

 // E. Smart Food-Delivery Lockers. Align each bank with the local gate
 // frame. Keep the pedestrian lane, the tree pits and the sentry view clear.
 function collectionBank(w,parcel=false){
  const strip=parcel?0x13734f:0x25538c,casework=parcel?0x2b6956:0x647487
  const step=(w-.128)/7,top=parcel?1.999:2.045,dy=(top-.246)/6
  soft(0,.04,w+.28,1.247,0,.976)
  B(0,0,0,w+.105,.808,.079,0x9c9b95,12)
  B(0,0,.077,w-.081,.665,.101,0x52575a,6)
  B(0,0,.173,w,.687,top-.13,casework,6)
  B(0,-.351,.203,w-.096,.03,top-.233,0xc0c6c7,6)
  for(let j=-3;j<=3;j++){
   const x=step*j
   if(j%2!==0)B(x,-.378,.265,.034,.034,top-.369,metal,6)
   for(let i=0;i<6;i++){
    if(!j&&i>=2&&i<=4)continue
    const y=.205+i*dy
    B(x,.353,y,step-.018,.046,dy-.013,parcel?0xe8efe9:(j+i)%3===0?0xe8e3d6:chalk,6)
    B(x+step*.314,.382,y+dy*.524,.054,.018,.039,casework,6)
    if((i-j*2+6)%4===1)B(x-step*.327,.384,y+dy*.718,.045,.022,.02,strip,6)
   }
  }
  // Tempered display with a separate reader below it. The transom sits
  // on the front lip of the awning, so the name stays visible from below.
  const screenY=.219+dy*2
  B(0,.376,screenY,step-.015,.096,3*dy-.022,0x1b2634,6)
  B(0,.431,screenY+.295,step-.084,.031,.443,parcel?0x45c394:0x4798d9,bulb,.491)
  for(const h of [.642,.589])B(0,.454,screenY+h,step*.477,.016,.018,chalk,6)
  B(0,.453,screenY+.405,.118,.015,.126,chalk,6)
  B(.018,.462,screenY+.444,.062,.014,.045,dark,6)
  B(0,.433,screenY+.127,.165,.04,.082,0x0d171d,6)
  B(0,.455,screenY+.151,.085,.016,.015,0x4bdd91,bulb,.6)
  for(const s of duo){
   const x=s*(w*.5+.043)
   B(x,0,.061,.077,.794,top+.141,parcel?strip:metal,6)
   B(x,0,.053,.089,.811,.153,casework,6)
   if(!parcel)overheadBar(x,.22,top-.235,x,.731,top+.18,.048,casework)
  }
  const edge=parcel?.52:.872
  B(0,.067,top,w+.128,.828,.251,strip,6)
  B(0,(edge-.454)*.5,top+.202,edge+.486,w+.316,.073,parcel?0x288257:bright,overheadSteel,.055,-H)
  B(0,edge,top-.032,w+.306,.081,.309,strip,6)
  B(0,edge+.044,top-.026,w+.297,.027,.033,metal,6)
  lettering(0,edge+.072,top+.124,parcel?'丰 巢':'智能取餐柜',parcel?.714:1.471,.196,chalk,false,true)
  if(!parcel)B(0,edge-.159,top+.17,w*.717,.096,.079,0xffecbb,bulb,.584)
  const [x,z]=dot(0,edge-.17)
  lamps.push([x,top+Y,z,parcel?1.977:2.471])
 }
 // Gate 2. Recess into the paved bay between the trees behind the name stone.
 at(1335.832,476.818,-110*rad,()=>collectionBank(2.947),.058)
 // Gate 4. The cabinet faces outward, behind the short return of the footway.
 at(1005,207,162*rad,()=>{
  at(0,0,-H,()=>{
   serviceSlab(2.526,4.836,-16.146,-12.579,.125,0xbcb9b0)
   serviceSlab(2.526,4.836,-12.579,-12.446,.125,0xbcb9b0,.108,-12.44)
  })
  at(14.316,3.029,0,()=>collectionBank(3.255),.125)
 })
 // The canopy, turnstiles and both side passages at the residence entrance
 // are separate. Set the counter behind the right-hand wall of the gate.
 at(445.583,912.679,60.634*rad,()=>{
  at(0,0,-H,()=>{
   serviceSlab(-14.218,-6.365,-13.36,-10.389,.137,0xbeb9ac)
   serviceSlab(-14.218,-6.365,-10.389,-10.137,.137,0xbeb9ac,.108)
  })
  at(12.534,-8.774,-H,()=>collectionBank(3.631),.137)
  // Burgundy pop-up canopy visible through the small gate at the right.
  at(11.812,-12.642,0,()=>{
   const red=0x952540,canvas=0xb23b50
   soft(0,0,2.796,2.796,0,.94)
   for(const s of duo){
    for(const t of duo){
     B(s*1.29,t*1.29,0,.148,.15,.067,dark,6)
     B(s*1.29,t*1.29,.063,.057,.057,2.149,metal,6)
     overheadBar(s*1.29,t*1.29,1.837,s*.673,t*1.29,2.25,.041,bright)
     overheadBar(s*1.29,t*1.29,1.837,s*1.29,t*.673,2.25,.041,bright)
    }
    B(s*1.366,0,2.047,.066,2.671,.211,red,6)
    B(0,s*1.366,2.047,2.793,.066,.211,red,6)
   }
   for(let j=0;j<8;j++){
    const span=2.848-.351*j
    B(0,0,2.224+j*.083,span,span,.097,j%2?canvas:0xa83149,6)
   }
   B(0,0,2.881,.162,.162,.069,red,6)
   B(0,0,2.185,.245,.245,.056,0xffebbc,bulb,.61)
   const [x,z]=dot(0,0)
   lamps.push([x,2.294,z,1.83])
   B(.327,-.175,.779,.743,1.718,.068,0xc8b390,6)
   for(const s of duo)for(const t of duo)B(.327+s*.298,t*.721-.175,0,.055,.055,.78,metal,6)
  },.137)
  // Leave the arch itself open. Both scooters rest on the outer paving.
  parkJW(-9.604,2.556,.058,-1.498,13,true,-1,true)
  parkJW(-8.965,2.413,.058,-1.628,2,true,-1,true)
 })

 // Cast posts and a sloping porcelain panel. The printed view reuses
 // the campus ground atlas, so the lakes and courts follow the survey.
 function tiltedMapBoard(x,z,ang){
  at(x,z,ang*rad,()=>{
   const base=.997
   soft(0,0,1.652,.859,0,.87)
   for(const s of duo){
    const u=s*.562,h=jwGroundHeight(...dot(u,-.031))
    B(u,-.031,h-.029,.244,.283,.064,0x84807d,6)
    B(u,-.031,h+.035,.148,.145,.125,0x393c43,6)
    B(u,-.031,h+.16,.082,.091,base-h-.2,0x43494c,6)
    overheadBar(u,-.032,.715,u,.16,.79,.046,0x4a5151)
    overheadBar(u,-.032,.782,u,-.224,1.164,.046,0x43484d)
   }
   const pitch=.654,c=cos(pitch),t=sin(pitch)
   function plate(z,y,w,d,h,col,v=0){
    // Rotate the local YZ section around the long edge.
    B(0,z*c-y*t,base+z*t+y*c-h*.5,w,d,h,col,6,v||-134)
   }
   plate(0,0,1.59,.101,.977,0x26343c)
   plate(.052,0,1.504,.012,.897,0xd2d1c2)
   plate(.061,0,1.469,.012,.862,0xf3f0de,-133)
   const lip=.478*c
   B(0,-.478*t,base+lip,1.595,.122,.214,0x26343c,6)
   B(0,-.478*t+.063,base+lip+.008,1.551,.012,.016,0x89a6ae,6)
   lettering(-.194,-.478*t+.075,base+lip+.114,'复旦大学江湾校区',1.064,.132,0xffffed)
   for(let i=0;i<3;i++)B(.502+i*.063,-.478*t+.065,base+lip+.064,.035,.019,.11,0x89a6ae,6)
  })
 }
 tiltedMapBoard(931.5,658.5,28) // Central Plaza south terrace edge (clear of 2-front)
 tiltedMapBoard(1017.15,612.42,-104) // Sun Lake north-west promenade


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

 // The ring faces the river on each masonry span. The two girder
 // bridges retain their walkway-side bracket on the swept and oval panels.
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
    const waterSide=!oval&&!silver
    at(u,side*rail,(side>0)!==waterSide?PI:0,()=>{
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

 // The Jing / Wei nameplates are side-mounted on a dark post. Use both
 // street bearings at each junction, even where the roads meet obliquely.
 function campusStreetSign(x,z,ang,sideAngle,jing,wei){
  const iron=0x362f34,wine=0x4b2724,edge=0x301f22,cap=0x5d4742,cream=0xfff9ea
  const cn='〇一二三四五六七八'
  function blade(angle,y,road,num){
   at(0,0,angle*rad,()=>{
    const left=road==='经',txt=road+cn[num]+'路',name=(left?'Jing ':'Wei ')+num+' Rd.'
    // 60 mm corner radii and a rolled, slightly proud rim.
    const shape=(z,p,w,h,c)=>{
     B(-.471,z,y+.052,w,p,h-.104,c,6)
     for(const b of duo){
      B(-.471,z,y+(b<0?.018:h-.052),w-.033,p,.034,c,6)
      B(-.471,z,y+(b<0?0:h-.018),w-.082,p,.018,c,6)
     }
    }
    shape(0,.055,1.592,.436,edge)
    for(const s of duo)at(0,0,s>0?0:PI,()=>{
     shapeFace(s)
     lettering(-.756*s,.043,y+.278,txt,.856,.222,cream)
     B(-.712*s,.038,y+.133,1.008,.008,.006,0xba9383,6)
     lettering(-.929*s,.042,y+.068,name,.559,.087,cream)
     const px=.215*s
     B(px,.038,y+.133,.115,.008,.006,0xba9383,6)
     lettering(px,.04,y+.339,'N',.055,.056,cream)
     // The white point indicates geographical north on either side.
     let a=angle*rad+(s<0?PI:0)
     const py=y+.227
     for(let k=0;k<10;k++){
      const b=k*PI*.2,c=b+PI*.2
      overheadBar(px+.049*cos(b),.042,py+.049*sin(b),px+.049*cos(c),.042,py+.049*sin(c),.007,cream)
     }
     overheadBar(px-.042*sin(a),.045,py-.042*cos(a),px+.046*sin(a),.045,py+.046*cos(a),.011,cream)
     overheadBar(px,.046,py,px+.03*sin(a),.046,py+.03*cos(a),.022,cream)
     B(0,.079,y+.02,.178,.034,.392,iron,6)
     for(const t of duo)for(const v of [.065,.363])B(.066*t,.102,y+v,.018,.015,.018,0xa18c7d,6)
    })
    function shapeFace(s){
     B(-.471*s,.03,y+.055,1.571,.008,.326,wine,6)
     for(const k of [0,.346])B(-.471*s,.03,y+.014+k,1.515,.008,.041,wine,6)
    }
   })
  }
  at(x,z,0,()=>{
   soft(0,0,.74,.74,0,.84)
   B(0,0,-.052,.264,.264,.094,0x847e79,6)
   B(0,0,.042,.215,.215,.032,iron,6)
   for(const i of duo)for(const j of duo)B(i*.084,j*.084,.074,.022,.022,.021,0xb0a799,6)
   B(0,0,.074,.138,.138,.28,iron,6)
   B(0,0,.346,.111,.111,2.719,iron,6)
   for(const y of [.338,2.067,2.111,2.563,3.012,3.058])B(0,0,y,.147,.147,.029,cap,6)
   blade(ang,2.582,'经',jing)
   blade(sideAngle,2.132,'纬',wei)
   B(0,0,3.07,.164,.164,.043,edge,6)
   for(let j=0;j<7;j++){
    const w=[.061,.111,.143,.15,.134,.094,.046][j]
    B(0,0,3.113+.045*j,w,w,.045,0xffeed3,bulb,.34)
   }
  },jwGroundHeight(x,z))
 }
 campusStreetSign(794.9,645.6,-113.6,-23.6,2,6)
 campusStreetSign(936.4,735.3,-101.4,-26.5,5,7)
 campusStreetSign(1219.6,476.5,178.4,-91.8,3,2)
 campusStreetSign(875.0,708.3,-104.3,169.8,3,7)
 campusStreetSign(1123.8,567.9,-171,-77.3,4,3)
 campusStreetSign(853.8,839,-88.8,-178,3,8)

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
 roadHydrant(759.7,706.2)  // South Canteen roadside
 roadHydrant(875.3113,379.1657)  // North Dining roadside
 roadHydrant(652.0,686.5)  // Gate 5 interior roadside
 roadHydrant(844.9,575.2)  // Law Bldg rear corner

 // D. 荷花池东侧大师林，吴征铠院士铜像。复旦大学 2026-04-27 揭幕报道。
 // The bronze and its two gilt lines face the adjacent paved walk.
 ;(function wuZhengkaiMemorial(){
  const x=926.5,z=763.5
  at(x,z,atan2(1,.171),()=>{
   const grade=(u,v)=>site.level(...dot(u,v))
   const y=max(...duo.flatMap(s=>duo.map(t=>grade(s*.557,t*.501))))+1.014
   soft(0,0,2.717,2.369,0,.973)
   // Single dressed block set into the sloping turf, with a narrow bevel.
   B(0,0,y-1.402,1.131,1.017,1.394,0xa7998e,6,-135)
   B(0,0,y-.009,1.115,1.001,.009,0xc7baaf,6,-135)
   lettering(.004,.493,y-.357,'吴征铠',.415,.145,0x68401c,false,false,true)
   lettering(0,.496,y-.352,'吴征铠',.415,.145,0xffdc71,false,false,true)
   lettering(0,.496,y-.488,'(1913–2007)',.467,.074,0xffdc71)

   at(0,0,0,()=>{
    const umber=0x714a36,deep=0x442e28,base=0x91614a,lit=0xab7957,edge=0xc39770
    function cast(u,v,h,w,d,t,c){B(u,v,h,w,d,t,c,6)}
    // The seat returns up the back and the arms as one rough bronze casting.
    cast(0,-.012,0,.758,.853,.052,deep)
    cast(0,-.017,.044,.749,.839,.097,umber)
    cast(0,-.258,.126,.733,.347,.443,base)
    cast(0,-.272,.539,.681,.266,.111,umber)
    cast(0,-.351,.393,.609,.123,.292,base)
    cast(.021,-.38,.517,.496,.077,.186,lit)
    for(const s of duo){
     for(let j=0;j<4;j++){
      const u=s*(.308+.012*cos(j*2)),h=.532-.105*j+(.041*s)
      cast(u,-.324+.196*j,.106,.151,.208,h,tint(base,.871+.099*sin(j*1.79+s)))
      cast(u,-.329+.196*j,.103+h,.121,.169,.023,tint(lit,.863+.039*j))
     }
     cast(s*.137,.193,.119,.251,.418,.111,umber)
     cast(s*.138,.285,.202,.224,.188,.061,base)
    }
    // Jacket, folded lapels, cuffs and hands resting together.
    cast(0,-.003,.158,.467,.403,.562,umber)
    cast(0,-.014,.424,.512,.404,.398,base)
    cast(0,-.053,.719,.557,.33,.178,base)
    cast(0,-.052,.876,.398,.306,.058,lit)
    for(const s of duo){
     cast(.264*s,.003,.686,.111,.273,.175,base)
     cast(.233*s,.011,.854,.102,.227,.042,lit)
     cast(.312*s,.007,.653,.044,.217,.154,tint(base,.937))
     cast(.252*s,.064,.496,.153,.284,.213,umber)
     cast(.231*s,.141,.428,.15,.189,.126,base)
     overheadBar(.236*s,.166,.507,.127*s,.281,.379,.124,s<0?base:lit)
     overheadBar(.132*s,.28,.379,.091*s,.329,.353,.106,umber)
     cast(s*.047,.372,.269+.007*s,.113,.121,.093,lit)
     cast(s*.028,.41,.346+.006*s,.055,.065,.026,edge)
     for(let k=0;k<3;k++)cast(.047*s,.431,.275+.024*k+.009*s,.093,.026,.021,k===1?base:lit)
     overheadBar(.109*s,.19,.796,.009,.21,s<0?.522:.579,.034,lit)
     overheadBar(.118*s,.167,.908,.077*s,.183,.802,.053,edge)
     overheadBar(.126*s,.185,.822,.081*s,.186,.749,.051,lit)
     if(s>0)cast(.175,.191,.683,.101,.022,.018,lit)
    }
    cast(0,.197,.653,.045,.03,.196,deep)
    cast(0,.197,.845,.069,.028,.054,umber)
    for(const h of [.457,.563])cast(.036,.219,h,.019,.016,.018,edge)

    cast(.002,-.041,.871,.174,.207,.125,umber)
    cast(0,.018,.935,.15,.216,.117,lit)
    cast(0,-.007,.992,.208,.232,.201,lit)
    cast(0,-.03,1.029,.226,.211,.15,base)
    cast(0,.105,.981,.143,.041,.064,base)
    cast(0,.117,1.037,.173,.024,.057,lit)
    cast(0,.126,1.041,.039,.042,.08,edge)
    cast(0,.136,1.044,.05,.036,.022,lit)
    cast(0,.117,1.031,.052,.022,.014,umber)
    cast(0,.131,1.017,.079,.007,.008,umber)
    cast(0,.115,1.013,.058,.034,.007,lit)
    cast(0,.126,.975,.088,.015,.028,lit)
    // Thin cast spectacle rims and the raised parting along the crown.
    for(const s of duo){
     cast(s*.118,.001,1.041,.027,.052,.067,lit)
     cast(s*.059,.115,1.093,.07,.023,.037,lit)
     cast(s*.052,.129,1.1,.031,.008,.009,deep)
     cast(s*.079,.021,.958,.025,.127,.047,base)
     for(const t of duo){
      cast(s*.059,.144,1.107+t*.026,.091,.012,.009,deep)
      cast(s*.059+t*.042,.144,1.084,.008,.012,.051,deep)
     }
     cast(.114*s,.076,1.118,.009,.143,.011,deep)
     cast(.059*s,.119,1.149,.085,.018,.016,edge)
     cast(s*.102,-.021,1.113,.024,.149,.071,umber)
    }
    cast(0,.148,1.114,.031,.015,.009,deep)
    cast(0,-.024,1.173,.233,.263,.048,umber)
    cast(0,-.138,1.112,.197,.029,.079,umber)
    cast(0,-.026,1.172,.224,.275,.009,lit)
    cast(0,-.022,1.214,.206,.219,.027,base)
    cast(-.014,-.031,1.239,.164,.153,.017,lit)
    for(let j=-3;j<=3;j++)cast(j*.029,.088-.003*j*j,1.203,.014,.044,.016,lit)
   },y)
   // Shrubs belong on the grove side, clear of both inscription and path.
   for(let j=-3;j<=3;j++){
    const u=j*.722+.083*sin(j*4.493),v=-2.331+.052*j*j-.118*cos(4.193*j)
    const h=1.213+.252*cos(1.541*j)+.178*sin(j)+.133*sin(j*.731),a=grade(u,v),leaf=j%2?0x49743b:0x385c38
    soft(u,v,1.344,1.432,0,.79)
    B(u,v,a-.142,.942,.921,h+.132,tint(leaf,.761),2)
    B(u+.044,v-.079,a+.384,.913,.918,h-.188,leaf,2)
    B(u-.094,v-.092,a+h+.163,.749,.772,.196,tint(leaf,1.129),2)
    B(u-.183,v+.232,a+.063,.756,.694,h*.593,tint(leaf,.913),2)
    if(j%2===0)B(u+.311,v+.327,a+h*.278,.527,.484,h*.722,tint(leaf,1.146),2)
    if(j===-1||j===2){
     B(u+.127,v-.522,a+.271,1.041,.831,1.637,tint(leaf,.825),2)
     B(u+.198,v-.466,a+1.764,.734,.716,.397,leaf,2)
    }
   }
  })
 })()

 // The Jiangwan motto is cut into a long piece of granite. The two shoulders
 // have different slopes and the right end turns back into the azaleas.
 ;(function mottoBoulder(){
  const x=872.25,z=751.26,ang=-100*rad
  at(x,z,ang,()=>{
   const gy=jwGroundHeight(x,z)
   const ridge=[.852,1.092,1.331,1.441,1.463,1.52,1.547,1.608,1.756,1.863,1.899,1.921,
    1.968,1.974,1.951,1.928,1.97,2.013,2.068,2.048,1.929,1.802,1.586,1.335,.979]
   soft(0,0,5.78,2.63,0,1.03)
   for(let j=0;j<ridge.length;j++){
    const u=(j-12)*.222,h=ridge[j],r=abs(j-12)/12
    const front=.527-.219*r**14,rear=-.753+.28*r**3+.044*cos(j*.68)
    const lip=h-.172-.086*sin(j*.56),turn=.11+.083*sin(j*.83)
    const col=tint(0xaea597,1+.022*cos(j*.69)+.011*sin(j*2.38))
    B(u,(rear+front)*.5,gy-.246,.222,front-rear,lip+.246,col,6,-132)
    B(u,(rear+front-turn)*.5,gy+lip,.222,front-rear-turn,h-lip,col,6,-132)
    if(j>1&&j<21)B(u,rear+.36,gy+h,.222,.59,.074+.055*sin(j*.51),col,6,-132)
   }
   const line='博学而笃志切问而近思'
   for(let i=0;i<line.length;i++){
    const u=(i-4.5)*.423+(i<5?-.07:.07)
    lettering(u,.54,gy+.937+.022*sin(2.1*i),line[i],.47,.468,0x382d32,false,false,true)
   }
   for(let i=0;i<14;i++){
    const u=(i-6.5)*.397,v=.932-.348*(u/2.56)**6+.049*sin(i*3.81)
    const y=jwGroundHeight(...dot(u,v)),h=.363+.137*cos(1.984*i)+.133*abs(u)/2.57
    const c=i%3===0?0x50693f:0x385a35
    B(u,v,y-.099,.511,.52,h+.035,tint(c,.74),2)
    B(u,v,y+h-.144,.456,.505,.209,c,2)
    B(u-.041,v,y+h+.061,.326,.312,.083,tint(c,1.132),2)
   }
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
 for(const [lx,lz] of [[546,914],[538,919],[526,928],[518,935],[533,907],[523.6,918.3]])swModernLamp(lx,lz)
 stakedSapling(546.5,919.5,3.5)
 stakedSapling(534.0,929.0,3.8)
 stakedSapling(522.0,922.5,3.4)

 // G. Sports District Outdoor Fixtures (Track, Courts & Gymnasium Plaza)
 // Verified via BV1p1421f71R & BV1rz421X7GD: NO permanent covered dugouts or scoreboard tower.
 // Replace with backless reddish-brown wooden benches, 1 royal-blue 3x3 pop-up canopy tent,
 // and yellow Swedish stall bars (肋木架) beside the blue/silver pull-up & parallel bars.
 ;(function sportsFixtures(){
  // Work in each pitch's surveyed frame. Its east gate, fence and the
  // finished grade all turn with this frame, unlike a fixed world bearing.
  function sport(id,fn){
   const [x,z,deg]=jwSurvey.sports[id]
   at(x,z,-deg*rad,fn)
  }
  const level=(x,z)=>site.level(...dot(x,z))
  function seat(x,z,blue=false){
   at(x,z,H,()=>{
    const left=level(-.751,0),right=level(.751,0)
    const top=.407+max(left,right)
    const steel=blue?0x293e53:0x322e2d
    soft(0,0,2.082,.569,0,1.13)
    for(let i=-2;i<=2;i++)
     B(0,i*.087,top,1.977,.08,.047,blue?i%2?0x2a63a7:0x337ac5:i%2?0x814533:0x98513b,6)
    B(0,0,top-.097,1.624,.065,.066,steel,6)
    for(const s of duo){
     const u=s*.751,y=s<0?left:right
     B(u,0,y-.018,.142,.408,.069,steel,6)
     B(u,0,y+.044,.103,.178,top-y-.08,steel,6)
     B(u,0,top-.047,.103,.443,.049,steel,6)
     for(const t of duo)B(u,.174*t,top+.046,.025,.024,.005,metal,6)
    }
   })
  }
  sport(0,()=>{
   // The south long-jump pit has a low kerb and loose green covers.
   // The rolled end of each sheet leaves the granular bed visible.
   at(16.57,41.716,0,()=>{
    const w=3.241,d=1.078
    for(const s of duo){
     B(0,s*(d-.039),.006,2*w,.082,.063,0xc3bba7,6)
     B(s*(w-.043),0,.006,.09,2*d-.082,.063,0xa7a192,6)
    }
    site.fill([[-3.157,-1],[3.157,-1],[3.157,1],[-3.157,1]].map(p=>dot(...p)),.037,0xcdb079,91,5)
    for(const side of duo){
     let prev
     for(let i=0;i<=8;i++){
      const v=(i-4)*.243,t=sin(i*1.347+side),length=side<0?2.567+.181*t:3.027+.084*t
      const row=[
       [.018,.038],[.124,.072],[.714,.061],[1.107,.083],
       [1.266,.115],[1.388,.059],[length-.33,.079],
       [length-.211,.17],[length-.12,.187],[length,.038]
      ].map(([u,h],j)=>{
       const edge=i===0||i===8||j===0||j===9
       const x=side*(u+(edge||j>=6?0:.061*sin(i*.921+j*.21)))
       return [...dot(x,v),edge?.038:h+.016*cos(i+j*.236)]
      })
      if(prev)for(let j=1;j<row.length;j++){
       const mat=j===7||j===8?0x689c8a:j===5||j===9?0x32685e:0x4c8476
       site.quad(prev[j-1],prev[j],row[j],row[j-1],mat,91,1,false)
      }
      prev=row
     }
    }
   })
   for(const v of [-15.231,-9.55,-3.873])seat(37.84,v)
   // Leave the fence clear on all four sides of the temporary blue tent.
   at(38.653,-22.753,0,()=>{
    const silver=0xc7cdd0,blue=0x1c4e9c
    soft(0,0,3.036,3.141,0,1.17)
    for(const s of duo)for(const t of duo){
     const u=1.406*s,v=1.406*t,y=level(u,v)
     B(u,v,y-.014,.152,.149,.06,dark,6)
     B(u,v,y+.039,.06,.06,2.142-y,0xe4e9eb,6)
     for(const h of [.978,1.827,2.103])B(u,v,h,.086,.088,.094,0x59677b,6)
     overheadBar(u,v,2.168,0,0,2.903,.044,silver)
    }
    for(let i=0;i<4;i++)at(0,0,H*i,()=>{
     const p=(x,z,y)=>[...dot(x,z),y]
     const a=p(-1.509,1.509,2.223),b=p(1.509,1.509,2.223),peak=p(0,0,2.957)
     const m=p(0,1.509,2.191)
     // Diamond sides meet the raised apex, with a slight dip at midspan.
     const j=facets.i.length
     site.tri(a,m,peak,0x225cb3,6,0,false)
     site.tri(m,b,peak,0x2963ba,6,0,false)
     // The fabric is visible from underneath as well as from the air.
     for(const k of [j,j+3])facets.i.push(facets.i[k],facets.i[k+2],facets.i[k+1])
     B(0,1.481,2.014,3.016,.058,.211,blue,6)
     B(0,1.486,2.009,3.023,.064,.028,0x4173bf,6)
     for(const s of duo){
      overheadBar(s*1.408,1.398,1.877,0,1.398,2.139,.036,silver)
      overheadBar(s*1.408,1.375,2.139,0,1.375,1.877,.036,silver)
     }
     B(0,1.387,1.865,.084,.079,.064,0x7e8996,6)
    })
    B(0,0,2.929,.123,.122,.074,blue,6)
    // Tubular trestles, cross braces and an ivory fold-up tabletop.
    at(.489,0,H,()=>{
     B(0,0,.711,1.762,.689,.059,0xe4e6e4,6)
     B(0,0,.657,1.639,.587,.055,0x91999e,6)
     for(const s of duo){
      B(s*.682,0,-.004,.068,.596,.065,dark,6)
      for(const t of duo)overheadBar(s*.682,t*.269,.043,s*.534,t*.237,.682,.04,metal)
      overheadBar(s*.62,0,.322,s*.224,0,.672,.032,metal)
      B(s*.62,0,.309,.039,.532,.041,metal,6)
     }
    })
   })
   // Flat strip on the stadium side of the crowned grass, just south
   // of the entrance. Keep the centre of the access path unobstructed.
   at(38.587,10.646,H,()=>{
    const ocean=0x2d6197,sun=0xe8b525
    const y=.088
    B(0,0,-.012,5.622,2.699,.084,0x274b43,6)
    B(0,0,.071,5.618,2.694,.017,0x528b77,6)
    for(const s of duo)B(0,s*1.327,.088,5.617,.04,.005,0x74998a,6)
    for(const s of duo)B(2.811*s,0,.088,.031,2.607,.005,0x74998a,6)
    function post(x,z,h,c){
     B(x,z,y,.159,.162,.064,dark,6)
     B(x,z,y+.053,.082,.081,h-.041,c,6)
     B(x,z,y+h-.014,.096,.097,.05,0x455461,6)
    }
    for(const x of [-2.195,-.921,.354])post(x,-.694,x<0?2.297:1.978,ocean)
    for(const [x,h] of [[-1.558,2.267],[-.284,1.939]]){
     B(x,-.694,h,1.286,.052,.052,metal,6)
     for(const s of duo)B(x+s*.567,-.694,h-.022,.115,.093,.096,ocean,6)
    }
    for(const z of [.384,.98]){
     for(const x of [-1.694,-.221])post(x,z,1.114,ocean)
     B(-.958,z,1.229,1.825,.061,.059,metal,6)
    }
    for(const x of [1.243,2.391])post(x,-.367,2.326,sun)
    for(let j=0;j<7;j++)B(1.817,-.367,.377+j*.309,1.165,.059,.061,sun,6)
   })
  })
  // Rule sheets face the approach paths beside the gates. Benches stay
  // in the strips between the painted sidelines and the floodlight masts.
  function notice(x,z,label){
   at(x,z,H,()=>{
    const green=0x215948
    for(const s of duo){
     const u=s*.619,y=level(u,0)
     B(u,0,y-.023,.173,.196,.137,0x83887d,6)
     B(u,0,y+.093,.078,.086,1.921-y,green,6)
    }
    B(0,0,.821,1.234,.078,1.175,green,6)
    B(0,.044,.892,1.104,.033,.805,0xebeadd,6)
    B(0,.011,1.993,1.398,.234,.056,0x173e35,6)
    lettering(0,.055,1.84,label,1.003,.169,chalk,false,false)
    for(let i=0;i<7;i++){
     const h=.991+i*.094
     B(-.436,.064,h,.041,.008,.04,green,6)
     const w=.688+(i%3)*.063
     B(-.367+w*.5,.064,h+.009,w,.008,.022,0x868e8b,6)
    }
   })
  }
  sport(1,()=>{seat(21.808,12.096,true);notice(22.951,5.857,'篮球场须知')})
  sport(2,()=>seat(10.886,-14.54,true))
  sport(3,()=>{
   for(const s of duo)seat(15.052,s*5.506,true)
   notice(16.166,-2.764,'网球场须知')
  })
 })()

 // H. Regulated Shared-Bike Parking Bay + Real parkJW Bicycles (Gymnasium plaza edge)
 ;(function gymBikeBay(){
  // Share the pool apron frame with jwPoolApron. The tiles end at the
  // mitred kerb, before the lawn. Keep the drain cover and cross bands free.
  at(692,877,43.56*rad,()=>{
   const x=3.953,z=-8.34,step=.931
   for(const s of duo)B(x+s*1.008,z,.064,.054,5*step+.062,.004,chalk,6)
   for(let i=0;i<=5;i++){
    const v=z+(i-2.5)*step
    B(x,v,.064,1.956,.054,.004,chalk,6)
    if(i<5)parkJW(x,v+step*.5,.063,[.015,-.079,.057,-.037,.018][i],900+i,false,-1,false)
   }
   at(4.852,-11.338,-H,()=>{
    B(0,0,.061,.216,.195,.082,dark,6)
    B(0,0,.142,.065,.065,1.93,metal,6)
    B(0,0,1.651,.616,.072,.616,chalk,6)
    B(0,0,1.675,.566,.086,.566,fudanBlue,6)
    doubleText(.061,1.951,'P',.362,.409,chalk,false)
   })
  })
 })()

 // The pair of planters stands inside the turning loop, alongside the porch.
 at(821.447,1070.081,0,()=>{
  jwGuestYard()
  for(const s of duo){
   const x=s*3.61,z=7.86,y=jwGroundHeight(...dot(x,z))
   soft(x,z,1.029,.889,0,.8)
   B(x,z,y-.051,.517,.517,.176,0x684331,6)
   B(x,z,y+.121,.592,.592,.295,0x87573e,6)
   B(x,z,y+.416,.657,.657,.087,0xaa7253,6)
   B(x,z,y+.497,.565,.565,.024,0x413329)
   B(x,z,y+.515,.081,.081,.31,0x553c2d,6)
   B(x,z,y+.689,.615,.567,.474,0x38532f,2)
   B(x,z,y+.813,.717,.661,.28,0x466e38,2)
   B(x,z,y+1.146,.395,.429,.122,0x51713f,2)
  }
  const gy=jwGroundHeight(...dot(-5.8,14.5))
  B(-5.8,14.5,gy-.027,.102,.102,1.87,dark,6)
  B(-5.8,14.5,gy+1.416,1.47,.112,.466,0xe4e1d8,6)
  B(-5.8,14.5,gy+1.444,1.42,.124,.412,0x1f4b8e,6)
  at(-5.8,14.5,0,()=>doubleText(.074,gy+1.655,'数学中心专家楼',1.278,.156,chalk,false))
 })
 for(const s of duo)bollardLamp(821.447+s*5.2,1084.2,true)

 // ============================================================
 // WAVE 5: DINING PLAZAS, NORTH DORMS, OLD LIVING AREA &
 // SCIENCE / LAW COURTYARDS (Archive 05,07,09,11,15,16,18-21)
 // ============================================================

 // Two dark-green parasols against the fluted wall in the 26:21 approach.
 // Work in the dining hall frame so the seats rest on the raised podium.
 function diningParasol(u,z,col){
  at(u,z,0,()=>{
   const iron=0x354441,oak=0x936545,base=0x6d7470
   B(0,0,0,.454,.434,.063,base,6)
   B(0,0,.063,.185,.172,.128,0x65716b,6)
   B(0,0,.19,.055,.055,2.263,iron,6)
   B(0,0,.325,.103,.103,.36,metal)
   B(0,0,.658,.441,.454,.057,iron)
   disc(0,0,.711,.393,.054,0xb9af91,0,10)
   for(const s of duo){
    const x=s*.679
    B(x,0,0,.252,.297,.038,base,6)
    B(x,0,.024,.074,.074,.364,iron)
    B(x,0,.363,.273,.414,.047,iron)
    for(let j=-1;j<=1;j++)B(x+.119*j,0,.408,.111,.429,.038,j?oak:0xb08257)
    for(const t of duo)overheadBar(x+s*.126,.161*t,.387,x+s*.214,.161*t,.722,.034,iron)
    for(let j=0;j<2;j++)B(x+s*(.194+.021*j),0,.584+.099*j,.043,.435,.089,j?oak:0x9e7048)
   }
   const r=.917,top=2.456,drop=.329
   for(let i=0;i<4;i++)at(0,0,i*H,()=>{
    const roof=i%2?col:tint(col,1.087)
    for(let j=0;j<7;j++){
     const t=(j+.5)/7
     B(0,t*r,top-drop*t-.013,hypot(r,drop)/7+.005,t*r*2+.022,.029,roof,overheadSteel,atan2(-drop,r),-H)
    }
    B(0,r,top-drop-.098,r*2+.006,.027,.105,tint(col,.873))
    B(0,r+.009,top-drop-.092,r*2+.007,.024,.022,0x306754)
    overheadBar(0,0,top-.026,r,r,top-drop-.036,.023,iron)
    overheadBar(0,0,1.991,.637,.637,2.186,.021,base)
    overheadBar(0,0,top+.008,r,r,top-drop+.011,.018,tint(col,1.21))
   })
   B(0,0,top-.055,.252,.252,.063,col)
   B(0,0,top,.077,.077,.081,iron,6)
  })
 }

 // Exercise court and double table bay. The three axes on each machine
 // are fixed to the same uprights as their bearings and foot rails.
 function exerciseBay(){
  const blue=0x215891,cap=0x17416b,gold=0xf2b42d,shoe=0x495563
  function mast(x,z,h){
   B(x,z,0,.239,.232,.047,cap,6)
   B(x,z,.042,.158,.146,.113,gold,6)
   B(x,z,.142,.108,.104,h-.142,blue,6)
   B(x,z,h-.014,.128,.129,.058,gold,6)
   B(x,z,h+.044,.091,.102,.027,cap,6)
  }
  // Upright hand wheels with a common spindle. A horizontal disc would
  // leave both rotors floating in front of the blue post.
  mast(-1.718,-.352,1.42)
  B(-1.718,-.347,1.124,.875,.096,.092,blue,6)
  for(const s of duo){
   const x=-1.718+s*.415
   B(x,-.196,1.102,.112,.384,.13,cap,6)
   B(x,.019,1.11,.14,.119,.122,gold,6)
   for(let j=0;j<12;j++){
    const a=j*PI/6,b=(j+1)*PI/6
    overheadBar(x+.31*cos(a),.047,1.17+.31*sin(a),x+.31*cos(b),.047,1.17+.31*sin(b),.047,gold)
    if(j%4===1)overheadBar(x,.047,1.17,x+.31*cos(a),.047,1.17+.31*sin(a),.039,blue)
   }
   B(x+s*.23,.112,1.328,.064,.166,.067,cap,6)
  }
  // Three swivel pads and a bent grab rail with black grips.
  mast(0,-.362,1.109)
  for(const i of [-1,0,1]){
   const x=i*.463,z=i?.174:.47
   overheadBar(0,-.362,.089,x,z,.089,.092,blue)
   B(x,z,.063,.104,.105,.135,cap,6)
   disc(x,z,.173,.202,.054,gold,6,7)
   for(const dz of [-.098,0,.098])B(x,z+dz,.224,dz?.261:.329,.027,.011,shoe,6)
  }
  B(0,-.361,.984,.855,.076,.075,gold,6)
  for(const s of duo){
   overheadBar(s*.412,-.363,1.02,s*.641,-.12,1.022,.074,gold)
   overheadBar(s*.65,-.12,1.022,s*.68,.135,1.022,.082,shoe)
  }
  // Twin suspended platforms, with front and rear pivots at each post.
  for(const s of duo){
   const x=1.67+s*.477,foot=1.67+s*.228
   mast(x,-.27,1.264)
   B(x,-.095,1.107,.076,.43,.08,gold,6)
   B(x,.138,1.091,.136,.133,.123,cap,6)
   overheadBar(x,.136,1.154,x,.351,.201,.064,gold)
   overheadBar(x,.351,.199,foot,.351,.199,.079,blue)
   B(foot,.34,.178,.252,.394,.068,cap,6)
   for(let k=-1;k<=1;k++)B(foot,.34+k*.096,.245,.181,.028,.01,metal,6)
  }
  B(1.67,-.27,1.187,.955,.064,.067,gold,6)
  B(1.67,-.27,1.181,.418,.074,.079,shoe,6)
  soft(0,.117,4.869,1.55,0,.73)
 }
 function outdoorTable(){
  const blue=0x185c99,edge=0x154a70,foot=0x457da0
  soft(0,0,3.06,1.91,0,.77)
  for(const s of duo){
   const x=s*.88
   B(x,0,.026,.174,1.275,.055,edge,6)
   B(0,s*.569,.623,2.433,.056,.091,edge,6)
   for(const t of duo){
    B(x,t*.535,0,.235,.17,.033,metal,6)
    B(x,t*.5,.061,.104,.091,.585,foot,6)
    overheadBar(x,t*.497,.216,x*.56,t*.527,.637,.064,foot)
   }
   B(x,0,.363,.102,1.033,.081,blue,6)
   B(s*.686,0,.69,1.367,1.525,.036,edge,6)
   B(s*.686,0,.725,1.367,1.525,.039,blue,6)
   B(s*1.348,0,.764,.022,1.497,.005,chalk,6)
   B(0,s*.743,.764,2.68,.021,.005,chalk,6)
   B(0,s*.797,.707,.057,.161,.073,edge,6)
   B(0,s*.844,.748,.041,.038,.191,bright,6)
  }
  B(0,0,.765,2.667,.014,.004,chalk,6)
  // Dark mesh, a pale selvedge and three horizontal strands.
  B(0,0,.781,.016,1.66,.125,0x405a6b,6)
  B(0,0,.903,.032,1.688,.023,chalk,6)
  for(let j=-8;j<=8;j++)B(0,j*.095,.781,.019,.009,.124,0x233e55,6)
  for(let j=0;j<3;j++)B(0,0,.795+j*.042,.022,1.664,.008,0x243b51,6)
 }
 function courtPad(x,z,w,d,y,c,bevel){
  // A single top surface with clipped corners, edging flush on the long
  // sides. No coplanar overlay across the pavement.
  const r=.14,pts=[[-w/2+r,-d/2],[w/2-r,-d/2],[w/2,-d/2+r],[w/2,d/2-r],[w/2-r,d/2],[-w/2+r,d/2],[-w/2,d/2-r],[-w/2,-d/2+r]]
  const p=(u,v,h)=>[...dot(x+u,z+v),h,u,v],origin=p(0,0,y)
  for(let i=0;i<8;i++){
   const a=pts[i],b=pts[(i+1)%8],l=p(...a,y),q=p(...b,y)
   site.tri(l,q,origin,c,91,1)
   site.quad(l,q,p(...b,bevel),p(...a,bevel),0x747368,89,1,false)
  }
  reserve(...dot(x,z),w,d,A)
 }
 // The side paths at the wisteria court have a 108 mm rim. Match that
 // rim at both ends of the transfer strip, with a shallow fall to each bay.
 function courtApron(left){
  const low=11.695,high=13.116,edge=v=>left?-1.7061+.07494*(v-11.4544):.2161+.08127*(v-11.0823)
  const point=(u,v,h)=>[...dot(u,v),h,u,v],tip=left?-2.82:3.74
  const a=point(edge(low),low,.108),b=point(edge(high),high,.108)
  const c=point(tip,high,.077),d=point(tip,low,.077),drop=p=>[p[0],p[1],-.008,p[3],p[4]]
  site.quad(a,b,c,d,0xc5bdae,91,0)
  for(const [l,r] of [[b,c],[d,a]])site.quad(l,r,drop(r),drop(l),0x8d8a83,89,1,false)
  reserve(...dot((tip+edge(12.4))*.5,12.4),abs(tip-edge(12.4)),1.44,A)
 }
 // The dormitory court, looking from the canteen toward Building 4.
 // Campus construction archive, Dec 2023, aerial and west elevation:
 // two lines of staked deciduous trees, low borders and two open wells.
 function dormGarden(){
  const oldSeed=seed
  seed=54723648
  function stake(u,v,h,spec=.579){
   const y=site.level(...dot(u,v))
   at(u,v,0,()=>{
    tree(0,0,h,spec,{planted:true,soil:.41,crown:.83,trunk:.32,clearance:.23})
    const height=1.53+h*.036
    const wrap=h>5.41?.191:.169
    B(0,0,.223,wrap,wrap,height-.245,0xc5975b,6)
    for(let j=0;j<6;j++)B(0,0,.274+j*(height-.331)/6,wrap+.01,wrap+.01,.034,0xa3733d,6)
    for(let i=0;i<3;i++){
     const a=i*TAU/3+.19,x=.758*cos(a),z=.758*sin(a)
     const level=site.level(...dot(x,z))-y
     overheadBar(x,z,level-.035,x*.059,z*.059,height+.069,.042,0xd5a259)
     B(x,z,level-.016,.077,.077,.132,0x865935,6)
    }
    B(0,0,height-.093,.224,.217,.073,0x795e3d,6)
    B(0,0,height+.005,.235,.229,.029,0x6b7550,6)
   },y-.009)
  }
  function border(u,v,len,rot=0,h=.448){
   at(u,v,rot,()=>{
    const n=ceil(len/.725),d=len/n
    B(0,0,-.014,len,.463,.184,0x564635,6)
    B(0,0,.094,len,.594,h*.556,0x426437,2)
    for(let j=0;j<n;j++){
     const x=d*(j+.5-n/2),tone=j%4
     B(x,.023*sin(j*5),.186,d+.041,.58+.073*cos(j),h*(.587+.159*sin(j*3.8)),[0x699042,0x739841,0x588438,0x689136][tone],2)
     if(j%2)B(x+.073,.213,.296,d*.673,.26,h*.44,0x779e44,2)
    }
    soft(0,0,len+.12,.872,0,.67)
   })
  }
  function well(x,z,rot,w,d,h){
   at(x,z,rot,()=>{
    B(0,0,-.012,w,d,.135,0x736d60,6)
    B(0,0,.12,w-.182,d-.182,.039,0x393e40,6)
    for(const s of duo){
     B(0,s*(d*.5-.068),.108,w,.136,h,0xd4c09e,12)
     B(0,s*(d*.5-.068),h+.108,w+.061,.191,.082,0xeee1c5,6)
     B(s*(w*.5-.068),0,.108,.136,d-.272,h,0xdac5a2,12)
     B(s*(w*.5-.068),0,h+.108,.193,d-.129,.082,0xe6d8bd,6)
     B(0,s*(d*.5-.156),h-.124,w-.244,.048,.081,0xaca693,6)
    }
    const n=ceil((w-.28)/.155)
    for(let j=0;j<n;j++)B((j+.5-n/2)*(w-.28)/n,0,h-.037,.043,d-.258,.065,0x6b7778,6)
    for(const z of [-.33,.33])B(0,z,h-.054,w-.243,.044,.029,0x465055,6)
    soft(0,0,w+.39,d+.327,0,.81)
    reserve(...dot(0,0),w,d,A)
   })
  }
  function stairWell(w,d,h){
   const l=-w/2,r=w/2-.136,v=d/2-.136,start=l+.396,end=r-.585
   const n=Math.round((end-start)/.238),run=(end-start)/n,rise=.145
   const top=.188,mid=top-n*rise,bottom=mid-n*rise,edge=h+.108
   const iron=0x4c4c4e
   // The light falls off beneath the white stone coping. Carry the
   // same lining over the mitres and down to the lower landing.
   const lining=(.328-bottom)/5
   for(let i=0;i<5;i++){
    const y=.108-(i+1)*lining,c=tint(0xc2ae93,.906-.121*i)
    for(const s of duo)B(0,s*(v+.068),y,w,.136,lining,c,6)
    B(r+.068,0,y,.136,2*v,lining,tint(c,.942),6)
   }
   for(const s of duo){
    B(0,s*(v+.068),.108,w,.136,h,0xd4c09e,12)
    B(0,s*(v+.068),edge,w+.061,.191,.082,0xeee1c5,6)
   }
   B(r+.068,0,.108,.136,2*v,h,0xdac5a2,12)
   B(r+.068,0,edge,.193,d-.129,.082,0xe6d8bd,6)
   B(l+.068,0,bottom-.22,.136,2*v,top-bottom+.14,0x564e43,6)
   B(l+.198,0,top-.127,.396,2*v,.127,0xbdb19c,6)
   B((end+r)/2,0,mid-.191,r-end,2*v,.191,0x877d70,6)
   B(0,0,bottom-.217,w,2*v,.217,0x474540,6)
   // Flights return under the head landing. The central handrails have
   // separate slopes and meet at the turn, clear of the top landing.
   for(const s of duo){
    const left=s<0?top:bottom,z=s*v*.5
    for(let j=0;j<n;j++){
     const x=start+(j+.5)*run,y=left+s*rise*(s<0?j+1:j)
     const c=tint(0xb8ab96,1-.244*(top-y))
     B(x,z,y-.201,run,v-.022,.201,c,6)
     B(x+s*(run*.5-.031),z,y-.035,.046,v-.047,.044,tint(c,1.135),6)
    }
    const rail=s*.035,mast=.722
    for(let i=0;i<=2;i++){
     const x=start+(end-start)*i/2,y=left+(mid-left)*i/2
     B(x,rail,y-.191,.037,.039,mast+.191,iron,6)
     B(x,s*(v-.036),y+.624,.036,.088,.036,0x73695a,6)
    }
    overheadBar(start,rail,left+mast,end,rail,mid+mast,.048,iron)
    overheadBar(start,s*(v-.073),left+.651,end,s*(v-.073),mid+.651,.041,0x928777)
   }
   B(end,0,mid+.699,.057,.107,.046,iron,6)
   B(start,(v-.048)*.5,top+.676,.05,v+.048,.047,iron,6)
   B(start-.094,-v+.073,top+.629,.196,.043,.043,0x928777,6)
   B(start-.185,-v+.037,top+.629,.034,.086,.043,0x73695a,6)
   B(start-.064,-v*.5,top-.012,.043,v-.022,.017,0x978c7b,6)
   for(let i=1;i<5;i++)B(start,v*.2*i,top,.027,.027,.696,iron,6)
   // The accommodation block has no playable basement. Keep the visible
   // landing accessible but stop the walker at the first nosing.
   const [x,z]=dot((start+r)/2,0)
   ;(current.walkExtras??=[]).push({x,z,w:(r-start)/2,d:v,c:aa,s:bb,base:bottom,top:edge,n:part,kind:6})
   soft(0,0,w+.39,d+.327,0,.81)
   reserve(...dot(0,0),w,d,A)
  }
  for(let [i,x] of [-31.72,-26.66,-20.733,-14.51].entries()){
   stake(x,-7.149,5.48+.34*(i%3),.423+i*.044)
   stake(x+.243,-4.119,5.123+.53*(i%2),.571+i*.029)
  }
  for(let j=0;j<3;j++)stake(-10.26,-7.645+2.103*j,4.712+.317*j,.638-.073*j)
  stake(-2.746,-7.838,5.971,.448)
  stake(-2.528,-3.822,5.438,.543)
  for(const [x,z,a,w,d,h] of jwDormWells)at(x,z,a*rad,()=>stairWell(w,d,h))
  B(-37.622,-7.136,-.01,1.821,1.121,.197,0xbaa993,12)
  // The west approach turns onto the lower stone tread at the kerb.
  B(-35.754,-7.342,-.01,1.923,.713,.15,0xc2baa6,12)
  for(let i=0;i<2;i++)B(-36.601+i*.065,-7.342,.137,.028,.66,.009,0x8d8174,6)
  B(-5.804,-5.792,-.01,.748,1.446,.194,0xbcb2a0,12)
  border(-4.48,-3.331,3.014,0,.336)
  border(-4.22,-8.15,2.816,0,.323)
  // Low dressed stone returns. The timber coping stops at each crossing.
  for(const [x,l] of [[-23.173,19.268],[-9.545,2.536]])for(const v of [-8.586,-2.738]){
   B(x,v,-.01,l,.143,.183,0xb9b09f,6)
   B(x,v,.173,l+.036,.156,.049,0xd6d0c5,6)
  }
  for(const u of [-33.221,-13.068,-11.263,-7.827]){
   B(u,-5.633,-.01,.124,4.841,.177,0xb8b2a7,6)
   B(u,-5.633,.166,.16,4.887,.056,0xdad5cb,6)
  }
  // Continuous slatted seats along both long edges of the eight-tree
  // garden. The plinth is recessed behind the outer edge of the wood.
  const run=19.266,bay=run/8,cedar=[0xaa7154,0x9f684f,0xb3795f,0x99614b,0xb47c5f]
  for(const side of duo){
   const z=-5.662+side*2.702
   for(let j=0;j<8;j++){
    const x=-23.173+bay*(j-3.5)
    B(x,z,-.019,bay-.003,.404,.296,0x8f7e6e,6)
    B(x,z,.275,bay-.016,.466,.034,0x634739,6)
    for(let k=0;k<5;k++){
     const v=z+(k-2)*.101
     B(x,v,.308,bay-.015,.093,.061,cedar[(k+3*j)%5],6)
    }
    for(const s of duo){
     B(x+s*(bay*.5-.141),z,.226,.084,.475,.083,0x50463c,6)
     for(const k of [-1,1])B(x+s*(bay*.5-.141),z+k*.202,.368,.019,.019,.005,0x71675a,6)
    }
   }
  }
  for(const [x,v] of [[-23.12,-4.962],[-19.76,-7.491]]){
   B(x,v,-.017,.812,.778,.098,0xb3b39f,6)
   B(x,v,.081,.619,.616,.023,0x909995,6)
   B(x+.168,v,.103,.091,.04,.013,0x555f63,6)
  }
  for(const [x,v] of [[-32.75,-3.577],[-13.467,-3.556],[-8.332,-3.456],[-4.621,-3.995],[-21.643,-7.756]]){
   const y=site.level(...dot(x,v))
   B(x,v,y-.028,.143,.141,.233,0x4a5056,6)
   B(x,v,y+.182,.049,.049,1.298,0x303844,6)
   for(const s of duo)overheadBar(x,v,y+1.394,x+s*.144,v,y+1.592,.031,metal)
   B(x,v,y+1.562,.283,.267,.038,0xffe3ab,bulb,.68)
   B(x,v,y+1.597,.341,.297,.044,0x67717a,6)
   B(x,v,y+1.639,.256,.228,.029,0x89959b,6)
  }
  for(const [x,l] of [[-35.197,6.753],[-27.247,3.657],[-15.13,2.252],[-6.212,9.15]])border(x,5.22,l)
  border(7.514,-7.099,9.416,H)
  border(7.544,9.048,8.475,H)
  // The long slot along the river-facing entrance lane.
  well(-5.04,-31.562,H,15.208,1.312,.437)
  border(-3.734,-31.46,14.793,H,.311)
  for(let j=0;j<3;j++)stake(-5.036,-18.716-1.842*j,4.216+j*.344,.604+j*.053)
  seed=oldSeed
 }
 function residenceNotice(u,v,a,title,color){
  const y=site.level(...dot(u,v))
  at(u,v,a,()=>{
   const steel=0x394c55
   for(const s of duo){
    B(s*.783,0,-.026,.231,.276,.086,0x918c81,6)
    B(s*.783,0,.049,.096,.114,1.963,steel,6)
    B(s*.783,0,.101,.138,.144,.21,metal,6)
   }
   B(0,0,.677,1.567,.109,1.245,color,6)
   B(0,0,1.992,1.89,.425,.047,steel,6)
   B(0,.015,2.039,1.905,.446,.052,tint(color,1.236),6)
   B(0,.202,1.952,1.879,.062,.044,metal,6)
   for(const side of duo)at(0,0,side>0?0:PI,()=>{
    B(0,.056,.742,1.439,.027,.833,0xd7dbcd,6)
    lettering(0,.063,1.744,title,1.34,.165,chalk,false,true)
    for(let i=0;i<3;i++){
     const x=(i-1)*.433
     B(x,.074,.84,.388,.019,.652,0xf9f6e9,6)
     B(x,.085,1.377,.288,.012,.052,[color,0xb04e40,0x7a9699][i],6)
     for(let j=0;j<4;j++)B(x,.085,1.28-j*.087,.294-(j===3?.09:0),.011,.024,0x83949b,6)
    }
   })
   soft(0,0,1.976,.56,0,.66)
  },y)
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

 // The front steps and the handrail ramp share an open through-line
 // at v=15.167. Keep all furniture in the recess behind it.
 at(886.992,351.611,49*rad,()=>{
  diningParasol(-18.142,14.253,0x245b48)
  diningParasol(-14.429,14.253,0x1c5846)
  // Delivery bollards at the back of the side terrace, off the drive.
  for(let i=0;i<4;i++){
   const z=5.486+1.542*i
   B(-22.316,z,0,.181,.178,.064,0x384046,6)
   B(-22.316,z,.057,.093,.093,.614,0x363f44,6)
   B(-22.316,z,.485,.101,.101,.074,0xe6dec7)
   B(-22.316,z,.662,.108,.108,.039,0x71747a,6)
  }
 },.476)
 // The fitted notice panels and planters already flank the north-facing
 // doors of the old dining hall. Keep its landing and the stairs clear.

 // C. North Dorms 1–4. Backrests face the three planting strips,
 // leaving the walk to the doors and both carriageways unobstructed.
 parkBench(927.096,326.068,49)
 parkBench(941.634,309.344,49)
 parkBench(937.788,313.738,49)
 at(945,300,49*rad,()=>{
  dormGarden()
  residenceNotice(-9.54,-2.159,0,'北区宿舍公告',fudanBlue)
  courtPad(-17.74,-1.03,5.33,2.44,.077,0x71897b,.043)
  at(-17.74,-1.03,0,exerciseBay,.077)
 })

 // D. Old Living Area. Leave the three surveyed branches around the
 // wisteria clear. The sports bays share the eastern garden walk.
 at(364,841,-29.366*rad,()=>{
  residenceNotice(1.78,9.502,-H,'园区生活公告',0x246153)
  courtPad(-5.48,12.41,5.32,2.44,.077,0x778f80,-.009)
  at(-5.48,12.41,0,exerciseBay,.077)
  courtPad(7.08,11.58,6.68,6.13,.077,0x809790,-.009)
  for(const side of duo)at(7.08,11.58+side*1.531,0,outdoorTable,.077)
  courtApron(true)
  courtApron(false)
 })

 // E. Science & Law Courtyards (Archive 05, 07, 09, 11, 15, 16)
 // Chemistry Building (09-04). The boxes end at the last bronze flute,
 // leaving the extinguishers, the cargo tricycle and the glass doors clear.
 for(const s of duo)woodPlanter(...jwWorld(1283,385.45,12.15,4.121*s,3.119),-12.15,.818,.614)
 // The seats follow the circular apron tangent. Set both feet on the turf
 // shoulder, clear of the vertical coping and the walk behind the grass.
 for(const a of [-23,-53]){
  const r=10.382
  parkBench(...jwWorld(1283,385.45,12.15,r*sin(a*rad),16.173+r*cos(a*rad)),a-12.15)
 }
 // Two-sided board just inside the planting on the west verge. The long
 // axis is parallel to the pavement. Leave the entire paving width exposed.
 at(1283,385.45,-12.15*rad,()=>at(-10.324,10.143,0,()=>{
  const y=site.level(...dot(0,0)),rim=0x355376
  for(const s of duo){
   const u=s*.813,b=site.level(...dot(u,0))
   B(u,0,b-.062,.238,.263,.147,0x807b79,6)
   B(u,0,b+.059,.145,.152,.117,0x384555,6)
   B(u,0,b+.095,.081,.087,2.061+y-b,0x273e56,6)
   B(u,0,y+2.1,.125,.132,.087,0x60758a,6)
  }
  B(0,0,y+.517,1.555,.093,1.511,rim,6)
  B(0,0,y+1.962,1.899,.329,.077,0x213448,6)
  B(0,0,y+2.034,1.963,.391,.052,rim,6)
  for(const s of duo)at(0,0,s<0?PI:0,()=>{
   B(0,.051,y+1.668,1.488,.038,.281,0x204375)
   lettering(0,.081,y+1.802,'化学系公告',.917,.164,0xf2f0e5)
   B(0,.051,y+.597,1.395,.026,1.012,0xb3b6b3)
   for(let i=-1;i<=1;i++){
    const x=i*.431,b=y+.711+.037*cos(6*i+s),col=i<0?0x9f4744:i>0?0x446d87:0x45705f
    B(x,.067,b,.376,.018,.758,i?0xebe6d7:0xd9e5dd)
    B(x,.079,b+.617,.293,.013,.064,col)
    if(!i)B(x,.081,b+.295,.257,.018,.277,0x7284a7)
    for(let j=0;j<6;j++)if(i||j>3)B(x,.081,b+.514-.078*j,.206+.069*cos(j*i),.014,.023,0x858581)
   }
  })
  soft(0,0,1.963,.514)
 }))

 // Shanghai Math Center / SCMS (11_上海数学中心): stone bollards, noticeboard & benches
 noticeBoard(1055.0,536.0,8,'上海数学中心',0x27406b)
 parkBench(1052.4,539.5,129)
 parkBench(1061.4,543.7,172)
 for(let j=0;j<4;j++){
  const bx=1048.5+j*2.4,bz=530.5-j*.32
  B(bx,bz,max(0,jwGroundHeight(bx,bz)),.26,.26,.68,0x8f8a82,12)
 }

 // The flared north forecourt opens directly to the arch. Keep the
 // notice cases and slatted planters tangent to either side of the fan.
 at(1156.137,516.823,7.073*rad,()=>{
  for(const s of duo){
   const x=8.28*s,z=-26.01,accent=s<0?0x1a477d:0x873e34
   at(x,z,-s*(H+.237),()=>{
    soft(0,0,1.61,.53,0,.91)
    for(const side of duo){
     const bx=side*.628
     B(bx,0,0,.19,.338,.055,0x5b6264,6)
     B(bx,0,.054,.106,.121,.53,0x404d58,6)
     B(bx,0,.497,.069,.155,1.43,dark,6)
     B(bx,.079,.522,.025,.013,1.36,metal,6)
    }
    B(0,0,.491,1.215,.124,1.394,0x43515d,6)
    B(0,.065,.537,1.14,.022,1.053,0xc1c7c3,6)
    B(0,.068,1.598,1.15,.033,.24,accent,6)
    lettering(0,.093,1.723,s<0?'交叉学科楼':'学术报告',.853,.14,chalk)
    for(const end of duo){
     B(0,0,end>0?1.864:.484,1.348,.198,.049,0x34404a,6)
     B(0,.101,end>0?1.86:.494,1.321,.021,.018,metal,6)
    }
    B(0,0,1.912,1.419,.311,.038,0x66747f,6)
    B(0,.143,1.873,1.4,.033,.045,dark,6)
    // Pinned sheets behind the aluminium lip. Vary the paper sizes,
    // graphic blocks and lines while keeping the header legible.
    for(const [u,y,w,h,j] of [[-.231,1.138,.526,.774,0],[.282,1.305,.404,.412,1],[.272,.825,.414,.412,2]]){
     const ink=j===1?0x517488:j===2?0xa05640:accent
     B(u,.079,y-h/2,w,.015,h,j===1?0xe9e4cf:0xf3f1e8,6)
     B(u,.089,y+h/2-.105,w*.867,.008,.049,ink,6)
     B(u,.094,y+h/2-.027,.031,.016,.024,0xa3392c,6)
     if(!j){
      B(u,.089,y-.042,w*.866,.009,.245,s<0?0x7ca6bc:0xcdb998,6)
      for(let i=0;i<4;i++)B(u-.152+i*.083,.097,y-.042,.044,.009,.146+.046*sin(i*2+s),ink,6)
     }
     for(let i=0;i<3;i++)B(u-(i===2?.044:0),.091,y-h/2+.162-i*.047,w*(i===2?.59:.82),.009,.016,0x82898c,6)
    }
    B(.606,.097,1.173,.049,.02,.044,0xcca968,6)
   },site.level(...dot(x,z)))
   const u=s*8.673,v=-27.871
   at(u,v,-s*(H+.237),()=>{
    // Wood with recessed soil rather than a second hedge in a pot.
    const size=.748
    soft(0,0,.972,.952,0,.93)
    B(0,0,0,.626,.626,.073,0x49342b,6)
    B(0,0,.066,.683,.683,.454,0x674330,6)
    B(0,0,.502,.659,.659,.028,0x493724,6)
    for(let f=0;f<4;f++)at(0,0,f*H,()=>{
     for(let j=-3;j<=3;j++)B(j*.102,.351,.065,.095,.041,.438,j%2?0x9d6041:0x935335,6)
     B(0,.347,.476,size,.071,.07,0x74462c,6)
    })
    for(let i=0;i<12;i++){
     const a=i*2.399+s,r=.292*sqrt((i+.5)/12),h=.198+.06*sin(i*7.14)
     const bx=r*cos(a),bz=r*sin(a)
     B(bx,bz,.521,.22,.208,h,i%2?0x486932:0x68873f,2,0,a)
     if(i%4!==2)B(bx,bz,.503+h,.111,.123,.072,[0xe9ae36,0xffdfad,0xf5c73b,0xd94a30][i%4],6,0,a)
    }
   },site.level(...dot(u,v)))
  }
 })
 // The bench back faces the verge and the seat faces the forecourt.
 parkBench(1143.511,488.482,-69.527)
 parkBench(1161.454,486.256,83.673)

 // Keep both entrances and the axial steps clear at the rear of Law.
 // Set the benches at the ends of the paving, beside the two green returns.
 parkBench(829.85,600.88,-122.108)
 parkBench(842.61,580.55,-122.108)

 // Teaching Building A & Zhihua (15_A教学楼, 16_智华楼): lecture board & entrance planters
 noticeBoard(817.5,690.31,-4,'教学楼公告',0x1f4b8e)
 woodPlanter(816.07,690.28,-4,.92,.70)
 woodPlanter(818.93,690.46,-4,.92,.70)

 // ============================================================
 // WAVE 6: WALKTHROUGH-VERIFIED MICRO-DETAILS (v2_ayan sheets)
 // ============================================================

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
  [896.5,660.5],[892.3,655.6],[886.5,651.5],[882.0,646.5],
 ])domeLawnLight(lx,lz)

 // 4. Compact yellow-black safety bollard cones at crossing curbs (v2_ayan 16:02s)
 function safetyCone(x,z){
  const gy=max(0,jwGroundHeight(x,z))
  B(x,z,gy,.34,.34,.05,0x272b30,6)
  B(x,z,gy+.05,.24,.24,.22,0xe8a825,6)
  B(x,z,gy+.27,.18,.18,.14,chalk,6)
  B(x,z,gy+.41,.13,.13,.22,0xe8a825,6)
 }
 for(const [cx,cz] of [[866.5,693.5],[1234.55,468.04],[1017.6,515.8]])safetyCone(cx,cz)

 // ============================================================
 // WAVE 7: OFFICIAL GUIDE & PHOTO-AUDITED DETAILS (5fdf94a1)
 // Verified via official Fudan WeChat guides & jwb.fudan.edu.cn
 // ============================================================

 // 1. Environmental Science Bldg (林太珏环境楼). The two lawn crowns
 // are at different heights. Seat the furniture on the finished grade.
 at(1273,502,-13*rad,()=>{
  const frame=0x354146,rim=0x4b5451,cap=0xe7dfce
  for(const u of [-6.5,6.5])at(u,30,0,()=>{
   const y=site.level(...dot(0,0))
   soft(0,0,3.61,3.63,0,.89)
   B(0,0,y-.068,.417,.408,.173,0x716e66,6)
   B(0,0,y+.091,.346,.338,.051,0x8a857c,6)
   B(0,0,y+.119,.121,.121,3.089,frame,6)
   for(const h of [.143,.618,.792,1.737,2.359])B(0,0,y+h,.149,.149,.071,rim,6)
   // Table lip, narrow metal ribs, a through-pole and curved feet.
   disc(0,0,y+.683,.622,.057,frame,6,12)
   for(let j=-5;j<=5;j++)B(0,j*.101,y+.738,2*sqrt(.593**2-(j*.101)**2),.082,.019,rim,6)
   for(let k=0;k<4;k++)at(0,0,H*(k+.5),()=>{
    overheadBar(0,0,y+.562,0,.398,y+.695,.047,frame)
    overheadBar(0,0,y+.417,0,.24,y+.148,.031,frame)
    overheadBar(0,.24,y+.148,0,.424,site.level(...dot(0,.424))+.013,.033,frame)
    at(0,1.014,.048*sin(k+u),()=>{
     const seat=site.level(...dot(0,0))+.442
     soft(0,0,.69,.642)
     for(const s of duo){
      const x=s*.182
      for(const t of duo){
       const z=t*.172,b=site.level(...dot(x,z))
       B(x,z,b-.015,.054,.054,.044,0x242b2b,6)
       overheadBar(x,z,b+.021,x*.859,z*.852,seat,.031,frame)
      }
      B(x*.858,0,seat-.053,.055,.411,.044,frame,6)
      overheadBar(x,.141,seat-.024,x,.246,seat+.443,.034,frame)
      overheadBar(x,.183,seat+.196,x,-.117,seat+.174,.027,rim)
      overheadBar(x,-.117,seat+.174,x,-.151,seat,.024,frame)
     }
     for(let j=-2;j<=2;j++)B(0,j*.077,seat-.017,.413,.068,.029,rim,6)
     for(let j=-1;j<=1;j++)overheadBar(j*.083,.183,seat+.179,j*.083,.24,seat+.389,.022,frame)
     B(0,.189,seat+.145,.366,.037,.056,frame,6)
     B(0,.239,seat+.366,.397,.039,.092,rim,6)
     B(0,.241,seat+.456,.308,.039,.027,rim,6)
    })
   })
   // Each panel descends along a curved rib. Overlap adjacent edges by
   // the thickness of the seam so the underside remains closed.
   const fall=t=>y+2.336+.801*(1-t)**1.58
   for(let side=0;side<4;side++)at(0,0,side*H,()=>{
    const R=1.88
    for(let i=0;i<11;i++){
     const a=i/11,b=(i+1)/11,v=a*R,z=b*R,p=fall(a),q=fall(b)
     B(0,(v+z)*.5,(p+q-.063)*.5,hypot(z-v,q-p)+.007,2*z+.007,.063,i%3?0xf7f5e9:0xf6f3e7,overheadSteel,atan2(q-p,z-v),-H)
     overheadBar(0,v,p-.038,0,z,q-.038,.028,0xb5b6ae)
    }
    for(let i=0;i<4;i++){
     const a=i/4,b=a+.25
     overheadBar(a*R,a*R,fall(a)-.067,b*R,b*R,fall(b)-.067,.042,0x858681)
    }
    overheadBar(0,0,y+1.762,.774,.774,fall(.412)-.064,.033,0x777c76)
    B(0,R,fall(1)-.124,3.787,.058,.137,cap,6)
    B(0,R+.018,fall(1)-.128,3.805,.059,.023,0xb5ad9e,6)
   })
   B(0,0,y+3.126,.233,.237,.056,cap,6)
   B(0,0,y+3.184,.104,.104,.097,0x787770,6)
  })
 })

 // Southwest round tables are behind the raised beds, under the
 // crowns of the two plane trees. The walk beyond them stays clear.
 at(1038.295,485.641,25.8*rad,()=>{
  const stoneWhite=0xe7e7dd
  for(const [u,v] of [[-15.77,5.07],[-11.28,4.29]])at(u,v,-.157,()=>{
   soft(0,0,1.537,1.537,0,1.04)
   disc(0,0,0,.232,.035,0x858380,6,7)
   disc(0,0,.034,.168,.057,0xb6bab6,6,7)
   B(0,0,.087,.149,.149,.532,0xc9ccc7,6)
   disc(0,0,.617,.174,.051,0xb9bfbb,6,6)
   disc(0,0,.666,.495,.026,0x979d9b,6,11)
   disc(0,0,.692,.548,.045,0xd7d7d1,6,15)
   disc(0,0,.736,.534,.017,stoneWhite,6,13)
   for(let k=0;k<4;k++){
    const a=H*k+.425+.089*cos(u+k)
    at(cos(a)*.891,sin(a)*.891,-a,()=>{
     soft(0,0,.614,.566,0,1.2)
     // The shell swells at the waist and rolls into the flat seat.
     B(0,0,0,.191,.191,.029,0x767473,6,0,.17)
     for(const [y,r,h,c] of [[.027,.115,.049,0x979f9c],[.075,.173,.073,0xc5c7c3],
       [.147,.205,.146,0xe2e0d8],[.292,.191,.077,stoneWhite],[.368,.156,.051,0xefece2]])
      disc(0,0,y,r,h,c,6,7)
    })
   }
  },.068)

  // Parking groups flank the slatted boxes in the overhead view
  // (08-01). On the east and west the trees shade a low clipped hedge
  // along the street. The two tall lamps stand free of the front wheels.
  for(const s of duo){
   const center=s*13.359
   B(center,15.078,.051,8.381,2.157,.038,0x878884,12,-26.5)
   for(const t of duo){
    B(center+4.1*t,15.078,.088,.05,2.02,.005,0xdad8cb,6)
    B(center,15.078+t*1.01,.088,8.227,.048,.005,0xe3e1d6,6)
   }
   for(let i=0;i<5;i++){
    const j=i+(s>0?5:0),motor=j===2||j===6||j===9
    const x=s*(10.623+i*1.129+.071*sin(4*j)),z=15.071+.073*cos(3.27*j)
    parkJW(x,z,.089,H+(j%3===2?PI:0)+.164*sin(j*4.12),[0,1,5,2,4,3,1,0,5,2][j],motor,-1,false)
   }
   // Low stone coping slips under the overhanging branches of the hedge.
   at(s*14.041,17.257,0,()=>{
    const width=6.705
    B(0,0,.065,width,1.078,.101,0x9f9786,12)
    B(0,0,.156,width+.054,1.107,.073,0xc6bda7,6)
    B(0,0,.227,width-.218,.862,.017,0x60472b,6)
    for(let i=0;i<10;i++){
     const x=(i-4.5)*.647,h=.402+.047*sin(i*7+s)
     B(x,0,.236,.656,.739,h,0x415d30,2)
     B(x,.06*sin(i),.183+h,.694,.791,.161,i%3?0x567936:0x627b37,2)
     B(x+.031,.028,.303+h,.577,.684,.101,i%3?0x70943f:0x657e34,2)
    }
   })
  }
 })

 // 3. Old Living Area. Put the compact parcel bank at the wall instead of
 // blocking the middle of the crossing between the two arcaded wings.
 at(377.394,927.771,150.634*rad,()=>collectionBank(2.413,true),.058)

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

 // Raised western arcade, near the bins seen against the corner pier.
 // Vertical bin fronts, wheels and the public side of the board face west.
 at(886.992,351.611,49*rad,()=>{
  at(-20.053,2.306,-H,()=>{
   const colours=[0x246193,0xb23b2c,0x48535a,0x427752]
   const names=['可回收物','有害垃圾','干垃圾','湿垃圾']
   for(let i=0;i<4;i++){
    const x=(i-1.5)*.615,c=colours[i]
    for(const s of duo)B(x+.187*s,-.174,.003,.049,.131,.131,0x393835)
    B(x,0,.011,.391,.287,.072,0x383836)
    B(x,0,.077,.439,.463,.481,tint(c,.825))
    B(x,0,.535,.478,.477,.136,c)
    B(x,0,.665,.508,.512,.039,tint(c,.755))
    B(x,-.059,.701,.477,.379,.137,c)
    B(x,.149,.702,.377,.085,.093,0x2d3033)
    B(x,0,.827,.498,.514,.031,tint(c,1.14),6)
    B(x,.243,.414,.311,.033,.115,tint(c,1.13))
    lettering(x,.267,.474,names[i],.291,.071,chalk)
    for(const s of duo)B(x+s*.173,.235,.144,.022,.031,.233,tint(c,.91))
   }
  })
  at(-20.082,8.672,-H,()=>{
   for(const s of duo){
    B(.676*s,0,0,.211,.306,.059,0x646a68,6)
    B(.676*s,0,.052,.072,.08,1.876,0x374451)
   }
   B(0,0,.711,1.36,.097,1.169,0x283e50,6)
   B(0,.056,.804,1.22,.041,.726,0xf0ebda)
   B(0,.082,.857,1.106,.025,.044,0x344e71)
   B(-.359,.086,1.033,.236,.032,.396,0x558584)
   B(-.254,.085,1.072,.209,.026,.131,0x5e86a8)
   B(-.137,.086,1.211,.101,.018,.059,0xb96047)
   for(let k=0;k<5;k++)B(.281,.084,1.341-k*.078,.443-(k%3)*.049,.034,.024,0x888473)
   B(0,.017,1.878,1.567,.258,.059,0x6d797d,6)
   lettering(0,.066,1.695,'江湾北食堂',.934,.159,chalk)
  })
 },.476)

 // A freestanding folding sign next to the planter, clear of the treads.
 at(746.47,717.34,154*rad,()=>at(4.627,2.657,-.192,()=>{
  for(const s of duo){
   overheadBar(.267*s,.211,0,.267*s,0,.901,.033,0xecece4)
   overheadBar(.267*s,-.211,0,.267*s,0,.901,.033,0xecece4)
   B(.267*s,0,.269,.018,.34,.037,metal)
  }
  B(0,0,.856,.593,.073,.047,0x9c9b9a,6)
  B(0,.106,.262,.559,.065,.574,0xf6f4e9)
  B(0,.146,.451,.539,.022,.037,0xc54435)
  lettering(0,.154,.654,'禁止停车',.446,.112,0xb52c23)
 },.062))
 // The cones belong beside the final scooter bay, not across the walkway.
 at(886.992,351.611,49*rad,()=>{
  for(let i=0;i<3;i++){
   const x=35.525+1.027*i,z=9.579
   const y=site.level(...dot(x,z))
   B(x,z,y-.014,.315,.315,.058,0x34353a)
   for(let j=0;j<7;j++)B(x,z,y+.042+.081*j,.223-.024*j,.223-.024*j,.086,j===2||j===4?chalk:0xdd5f2a,6)
  }
 })

 // Pale blue campus banner at the back of the raised bed, above the hedge.
 // Both supports stay inside the planting. Leave a clear view across the bays.
 at(886.992,351.611,49*rad,()=>at(16.321,31.056,2*H,()=>{
  const sky=0xa5c8d0,grass=0x4c9278,cloud=0xe4e6db
  for(const x of [-4.711,0,4.711]){
   B(x,0,.419,.052,.051,1.589,0x4a5b5b,6)
   B(x,0,1.943,.067,.061,.079,0x909996,6)
  }
  for(let j=-3;j<=3;j++){
   const h=1.227+.067*(j/3)**2,x=1.326*j
   B(x,0,h,1.333,.027,.681,tint(sky,.993+.017*cos(j*5)))
   B(x,0,h,1.333,.031,.197,cloud)
   B(x,0,h+.665,1.333,.033,.044,0x73999f)
   for(const s of duo)B(x+s*.351,0,h+.172,.676,.041,.087+.077*sin(2.9*j+s*5.2),0xd1dfd8)
   B(x+.252,0,h+.469,.368,.042,.044,cloud)
   B(x+.193,0,h+.509,.174,.041,.042,cloud)
   if(j%2){
    for(let i=-1;i<=1;i++){
     const t=x+.183*i
     B(t,0,h+.061,.017,.057,.274,0x6b7663)
     B(t,0,h+.218,.163,.057,.153,grass)
     B(t,0,h+.363,.099,.056,.056,grass)
    }
   }else{
    B(x,0,h+.115,.923,.056,.221,0x84a4b4)
    for(const s of duo)B(x+s*.276,0,h+.327,.142,.056,.133,0x84a4b4)
    for(let i=-2;i<=2;i++)B(x+.16*i,0,h+.203,.077,.064,.041,cloud)
   }
  }
 }))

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

 // 2. Gym service court. The green ramp runs into the return between
 // the court and the lower lobby. Its edges follow the surveyed grade.
 at(715.015,897.617,1.524*rad,()=>{
  at(-8.64,-50.68,0,()=>{
   const grade=t=>.058-.154*t
   const vertex=(x,t)=>[...dot(x,t),grade(t),x,t]
   // Cut the paint into the concrete, sharing vertices at every V.
   // The two colours occupy disjoint faces even at grazing angles.
   const green=0x419e8d,paint=0xede9dc
   for(const s of duo){
    const edge=s*1.565
    // Share the centimetre-grid upper edge with the asphalt pavement.
    let previous=[[705.03,847.19,.058,0,0],
     [s<0?703.47:706.59,s<0?847.23:847.15,.058,edge,0]]
    function course(mid,side,color){
     const end=[vertex(0,mid),vertex(edge,side)]
     site.quad(previous[0],previous[1],end[1],end[0],color,91,1,false)
     previous=end
    }
    for(let i=0;i<18;i++){
     const t=.173+.725*i
     course(t+.658,t,green)
     course(t+.789,t+.131,paint)
    }
    course(14.404,14.404,green)
    const x=1.66*s
    B(x,7.251,-2.308,.24,14.502,2.702,0xbeb5a4,12)
    B(x,7.225,.388,.264,14.45,.053,0x827e76,6)
    for(let i=0;i<12;i++){
     B(x,(i+.5)*1.2,.44,.277,1.193,.055,0xdad5cc,12)
     if(i%2===0)B(x,i*1.2+.091,.49,.045,.047,.299,metal,6)
    }
    B(x,14.312,.49,.045,.047,.299,metal,6)
    B(x,7.2,.775,.052,14.331,.049,0xbdc3c1,6)
    // Include the full rail span in the walk index, not just its posts.
    const [u,v]=dot(x,7.25)
    ;(current.walkExtras??=[]).push({x:u,z:v,w:.12,d:7.25,c:aa,s:bb,base:-2.31,top:.823,n:part,kind:6})
    overheadBar(s*1.533,.043,.097,s*1.533,14.29,grade(14.29)+.046,.083,0x65676a)
   }

   // Small asphalt apron and the single yellow clear box by the track.
   // The pedestrian crossing stays flat at the lip of the ramp.
   at(.366,-3.011,0,()=>{
    for(const s of duo){
     B(s*1.368,0,.058,.082,2.815,.006,0xf5c04c,6)
     B(0,s*1.368,.058,2.654,.082,.006,0xf5c04c,6)
     B(0,0,.058,3.755,.081,.006,0xf5c04c,6,0,s*PI/4)
    }
   })
   B(.142,-.714,.054,3.074,.278,.029,0x333741,6)
   for(let i=-7;i<=7;i++){
    const x=.142+i*.201,color=i%2?0xeabc4c:0x272a30
    B(x,-.714,.08,.198,.22,.032,color,6)
    B(x,-.714,.111,.194,.141,.019,color,6)
   }
   at(1.108,.885,0,()=>{
    const y=grade(.885)
    B(0,0,y-.092,.423,.927,.182,0x8c8e89,12)
    B(0,0,y+.088,.438,.951,.036,0xe2ddce,6)
    B(0,0,y+.122,.295,.283,.082,0x554f42,6)
    B(0,0,y+.203,.235,.224,.874,0xe89525,6)
    B(0,0,y+1.077,.272,.246,.043,0xffb236,6)
    B(0,-.116,y+.765,.183,.015,.24,0x3e4241,6)
    B(0,-.13,y+.9,.107,.014,.052,0xb3d2c1,6)
    B(0,-.137,y+.795,.088,.026,.017,0x92968b,6)
   })

   // Flush shutter under a deep lintel. The solid end continues beneath
   // the lowest tread so it also stops a walker approaching from below.
   B(0,14.395,-2.316,3.254,.251,3.161,0x30333f,6)
   B(0,14.224,-2.227,3.047,.101,2.467,0x222734,6)
   for(let j=0;j<19;j++)B(0,14.172,-2.142+.125*j,2.784,.042,.109,
    j%3===0?0x343e4b:0x313943,6)
   for(const s of duo){
    B(s*1.467,14.099,-2.18,.133,.304,2.82,0x565962,6)
    B(s*1.455,13.941,-1.828,.103,.021,.481,0xddab46,6)
    B(s*1.455,13.939,-1.661,.106,.031,.101,0x423e3e,6)
   }
   B(0,14.152,.097,3.255,.538,.726,0x313547,6)
   B(0,14.132,.816,3.448,.62,.052,0x8e8f90,6)
   B(0,13.873,.175,3.104,.053,.569,0x323956,6)
   // A low grated channel across the door sill.
   const tilt=atan2(-.154,1)
   B(0,13.75,grade(13.75)-.034,.182,2.924,.041,0x24262e,overheadSteel,tilt,-PI/2)
   for(let i=-13;i<=13;i++)B(i*.107,13.75,grade(13.75)+.005,.181,.046,.013,0x6d7070,overheadSteel,tilt,-PI/2)
   B(-1.228,13.842,.266,.39,.023,.393,0x284e81,6)
   B(-1.141,13.825,.323,.047,.012,.274,chalk,6)
   B(-1.223,13.825,.552,.164,.012,.045,chalk,6)
   B(-1.223,13.825,.435,.164,.012,.045,chalk,6)
   B(-1.306,13.825,.46,.046,.012,.114,chalk,6)
   for(const s of duo)overheadBar(.916,13.824,.326,.916+s*.213,13.824,.527,.052,chalk)
   B(.916,13.825,.332,.058,.022,.291,chalk,6)
  })

  // A line of separate pale flags crosses the grass to the side doors.
  // Each flag rests at both ends on the measured crown of the lawn.
  function flag(x,z,w,d,i){
   const color=[0xbebcb3,0xcac8c1,0xbdbcb8,0xcac6bd][i%4]
   // Register only the top for walkers and to keep grass blades in
   // the gaps. The side faces descend a little below the turf.
   const corner=(u,v)=>{
    const [a,b]=dot(x+u*w/2,z+v*d/2)
    return [a,b,site.level(a,b)+.03]
   }
   const top=[corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)]
   site.quad(...top,color,91,1)
   for(let k=0;k<4;k++){
    const a=top[k],b=top[(k+1)%4]
    site.quad(a,b,[b[0],b[1],b[2]-.081],[a[0],a[1],a[2]-.081],0x8f8d81,91,1,false)
   }
  }
  for(let i=0;i<78;i++){
   // Roll the last stones inward to clear the mature tree at the bend.
   const x=6.36+i*.478,t=clamp((x-35.122)/3.915,0,1)
   flag(x,-46.801+.592*t*t*(3-2*t),.334,.876,i)
  }
  for(let i=0;i<2;i++)flag(32.165,-46.142+i*.337,.959,.244,i)

  // Low capped service well immediately beside the connecting walk.
  at(1.692,-44.709,0,()=>{
   B(0,0,-.07,2.667,2.684,.209,0x4a403b,12)
   B(0,0,.136,2.375,2.322,.025,0x272b30,6)
   for(const s of duo){
    B(s*1.168,0,.109,.198,2.584,.655,0x836353,12)
    B(s*1.168,0,.758,.253,2.628,.068,0x625048,6)
    B(0,s*1.196,.109,2.17,.191,.655,0x836353,12)
    B(0,s*1.196,.758,2.102,.236,.068,0x625048,6)
   }
   for(let i=0;i<6;i++){
    const x=.894-i*.274,y=.65-i*.089
    B(x,-.634,.149,.276,.853,y-.149,0x525359,12)
    B(x,-.634,y-.026,.272,.863,.036,0x77777b,6)
   }
   B(0,.424,.159,2.096,1.196,.067,0x393b3d,6)
   for(let i=-6;i<=6;i++)B(i*.149,.432,.218,.059,1.204,.021,0x5a5b5a,6)
   for(const s of duo)B(s*1.048,-.09,.229,.043,1.948,.58,0x6d6966,6)
   for(let i=0;i<=2;i++){
    const x=.897-i*.684
    B(x,-.218,.625-i*.223,.031,.031,.442,0x8e989e,6)
   }
   overheadBar(.932,-.218,1.081,-.511,-.218,.605,.037,0x9aa5aa)
  })

  // Five red Siamese couplers stand on one pad at the edge of the
  // eastern road, with an access lid on the same narrow verge.
  at(46.596,-48.497,0,()=>{
   B(0,0,-.057,.956,2.87,.112,0x8b8682,12)
   B(0,0,.053,.976,2.889,.027,0xd1ccc3,6)
   for(let i=-2;i<=2;i++){
    const z=i*.573
    B(-.206,z,.078,.446,.529,.015,0x9b9c94,6)
    B(-.206,z,.092,.412,.498,.009,0xb4b5ab,6)
    at(.179,z,0,()=>{
     B(0,0,.077,.271,.251,.042,0x632e26,6)
     B(0,0,.118,.203,.183,.048,0xb13327,6)
     B(0,0,.156,.146,.146,.412,0xb42f23,6)
     B(0,0,.418,.174,.174,.048,0x8d271c,6)
     B(0,0,.528,.398,.146,.13,0xbc382a,6)
     B(0,0,.617,.15,.132,.092,0xa62721,6)
     B(0,0,.707,.072,.066,.029,0x6e281f,6)
     for(const s of duo){
      B(s*.188,0,.509,.054,.183,.174,0x84281f,6)
      B(s*.221,0,.528,.037,.142,.135,0xc33325,6)
      B(s*.242,0,.568,.018,.073,.064,0x8e2821,6)
     }
    })
   }
   B(0,-3.618,-.058,.828,1.018,.143,0xb4b2a8,12)
   B(0,-3.618,.083,.758,.941,.019,0x635f5e,6)
   for(const s of duo){
    B(0,-3.618+s*.231,.099,.728,.442,.022,0xa19f96,6)
    B(.214*s,-3.618+s*.182,.12,.105,.03,.009,0x535455,6)
   }
  })
 })
 roadHydrant(...jwWorld(715.015,897.617,-1.524,-5.15,-49.27))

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

// The four curved iron panels at the guest lodge fold in pairs. The inner
// pivot first travels with the outer leaf. Rotate the original instance
// bases, including the pitches of the top bars, to avoid accumulating drift.
function jwGuestFold(q){
 const eye=walkState&&!walkState.skyLook?walkCam.position:null
 q.mesh.visible=walkState?abs(walkCam.position.x-q.x)<147&&abs(walkCam.position.z-q.z)<147:view.span<.637*D
 if(!q.mesh.visible)return
 const buffer=q.mesh.instanceMatrix
 const positions=buffer.array,base=q.base
 let t=0
 if(eye&&eye.y<6.18){
  const dist=p=>hypot(p.x-q.x,p.z-q.z)
  const r=walkState.third&&!walkState.shot?min(dist(eye),dist(walkState)):dist(eye)
  t=ease(clamp((11.7-r)/5.79,0,1))
 }
 if(abs(t-q.last)<.00004)return
 q.last=t
 const a=t*1.497,c=cos(a),b=sin(a)
 for(const h of q.panels){
  const {s,x,z}=h,k=h.inner?s*b:-s*b
  const dx=h.inner?s*q.half*(1-c):0,dz=h.inner?-q.half*b:0
  const u=x+q.c*dx+q.b*dz,v=z-q.b*dx+q.c*dz
  for(let j=h.start;j<h.end;j+=16){
   for(let i=j;i<j+12;i+=4){
    positions[i]=base[i]*c+base[i+2]*k
    positions[i+2]=base[i+2]*c-base[i]*k
   }
   const m=base[j+12]-x,n=base[j+14]-z
   positions[j+12]=u+c*m+k*n
   positions[j+14]=v+c*n-k*m
  }
 }
 buffer.needsUpdate=true
}
function jwGuestYard(){
 // The curved fence returns behind the public footway. Its right iron
 // hinge sits in the small round footing left by the paving survey.
 const black=0x222830,iron=0x323942,brick=0xb56d5e,lintel=0xbab5aa
 const pos=-.466,front=26.691,bearing=.576,gate=4.211,jamb=gate+.529
 function masonry(h,w,full=false){
  const d=w*.5,c=full?.694:.506
  B(0,0,-.067,w+.051,w+.051,c+.067,0x928980,12)
  B(0,0,c-.063,w+.084,w+.084,.076,lintel,6)
  B(0,0,c,w,w,h-c,brick,11)
  B(0,0,h-.116,w+.071,w+.071,.079,0x766e69,6)
  B(0,0,h-.041,w+.128,w+.128,.083,0xcec7bb,6)
  B(0,0,h+.04,w+.158,w+.158,.055,0x968f89,6)
  B(0,d+.009,h-.543,w*.55,.025,.29,0x5a4946,6)
  B(0,d+.027,h-.515,w*.437,.022,.232,0xaca290,6)
  if(full){
   B(0,d+.014,h-1.119,.188,.03,.111,0x27497d,6)
   B(0,d+.034,h-1.08,.146,.013,.029,0xeee4d2,6)
  }
 }
 at(pos,front,bearing,()=>{
  const data=[],hinge=gate-.234,half=(hinge-.045)*.5
  const entry=current.guestGate={x:X,z:Z,c:aa,b:bb,half,last:0,panels:[]}
  for(const s of duo){
   at(jamb*s,0,0,()=>masonry(2.633,.617,true))
   // Low striped road markers stand beside each pillar. Keep the centre
   // of the dropped crossing clear for an unbroken pedestrian route.
   const u=s*3.639,z=.752,h=jwGroundHeight(...dot(u,z))
   B(u,z,h-.018,.328,.344,.058,0x292c31,6)
   for(let j=0;j<5;j++){
    const d=.225-j*.032
    B(u,z,h+.04+j*.058,d,d,.058,j%2?0xf0ece2:0x262b31,6)
   }
   const p=gate*s
   B(p,0,-.017,.409,.462,3.31,black,6)
   B(p,0,3.263,.533,.575,.115,iron,6)
   B(p,0,-.03,.454,.533,.361,iron,6)
   for(const t of duo)B(p+t*.166,.245,.286,.061,.068,2.984,0x171d23,6)
   for(let j=0;j<24;j++)B(p,.239,.421+.115*j,.262,.047,.033,0x49515b,6)
   if(s<0){
    B(p,.277,1.174,.211,.046,.33,0xdab947,6)
    B(p,.302,1.382,.151,.014,.076,black,6)
   }
   for(let j=0;j<2;j++){
    const x=(hinge-j*half)*s,base=boxes.length
    const crest=u=>2.271+.88*(.5-.5*cos((j+u)*H))
    at(x,0,0,()=>{
     for(const t of [.019,half-.019]){
      B(-s*t,0,.167,.065,.093,crest(t/half)-.162,black,6)
     }
     for(let k=0;k<8;k++){
      const a=k/8,b=(k+1)/8,t=(a+b)*.5
      B(-s*t*half,0,.181,.032,.041,crest(t)-.181,iron,6)
      for(const y of [0,-.237])overheadBar(-s*a*half,0,crest(a)+y,-s*b*half,0,crest(b)+y,y?.026:.059,black)
     }
     for(const y of [.182,.974,1.137])B(-s*half*.5,0,y,half,.087,.054,black,6)
     for(const y of [.346,1.119,2.037])B(0,-.056,y,.077,.054,.154,iron,6)
     if(j&&s>0){
      B(-.983,.055,1.452,.663,.039,.178,black,6)
      B(-1.871,.073,1.064,.039,.064,.319,0x84734f,6)
     }
    })
    const start=data.length/11*16,[a,b]=dot(x,0)
    data.push(...boxes.splice(base))
    entry.panels.push({x:a,z:b,start,end:data.length/11*16,s,inner:j===1})
   }
  }
  const mesh=entry.mesh=blocksMesh(data)
  entry.base=mesh.instanceMatrix.array.slice()
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.layers.set(1)
  mesh.boundingSphere=new T.Sphere(V(X,1.671,Z),4.853)
  mesh.frustumCulled=true
  world.add(mesh)
 })
 const left=[[-7.58,31.38],[-10.65,33.36],[-14.07,35.064],[-17.72,36.525],
  [-21.55,37.923],[-24.759,38.911],[-27.81,40.208],[-30.467,40.546],[-33.811,41.406],[-36.868,42.093],
  [-40.855,42.806],[-44.61,43.255],[-48.394,43.539],[-52.005,43.687],[-55.77,43.692],[-59.6,43.776]]
 const right=[[7.074,21.935],[10.89,18.506],[12.631,16.971],[15.205,14.676],
  [17.933,12.305],[19.917,10.689],[21.242,9.239],[22.48,7.413],[24.415,5.069],
  [26.647,2.352],[28.634,-.416],[30.303,-3.011],[31.842,-5.369],[34.097,-7.443]]
 function gardenWall(ps,s){
  let u=pos+cos(bearing)*jamb*s,v=front-sin(bearing)*jamb*s
  for(const [x,z] of ps){
   const a=atan2((v-z)*s,(x-u)*s),w=hypot(x-u,z-v)
   // The strip between the bend and the drive narrows to 41 cm.
   // Slim mullions span it and skirt the hedge by the west wall.
   const neck=x>19&&x<22.6||x< -27&&x> -31,d=neck?.065:.312
   at((x+u)*.5,(z+v)*.5,a,()=>{
    B(0,0,-.036,w,d,.475,0xb3a899,12)
    B(0,0,.437,w,d+.047,.081,0xcfc4ae,6)
    B(0,0,.537,w-.103,.033,1.139,iron,52,.914)
    for(const y of [.531,.715,1.511,1.653])B(0,0,y,w,.058,.045,black,6)
   })
   at(x,z,a,()=>{
    if(x>19&&x<22||x===-27.81)B(0,0,.477,.096,.075,1.304,iron,6)
    else masonry(1.916,.422)
   })
   u=x;v=z
  }
 }
 gardenWall(left,-1);gardenWall(right,1)
 // Three bays west of the lodge approach, one inside the shorter east return.
 for(const s of duo){
  const n=s>0?1:3,z=s>0?18.626:19.761,w=2.626
  for(let i=0;i<=n;i++){
   const t=z+i*w
   B(s*5.028,t,.058,4.742,.075,.009,0xe5e1cd,6)
   if(i===n)break
   for(const v of duo){
    const p=t+w*.5+v*.532
    B(s*6.838,p,.058,.189,.606,.103,0x3a3939,6)
    B(s*6.838,p,.159,.154,.226,.012,0xe2b044,6)
   }
  }
  B(s*2.692,z+w*n*.5,.058,.092,w*n-.075,.009,0xd7af54,6)
 }
 // Paired saplings and clipped beds seen from the guest driveway.
 const hold=seed
 seed=263271
 function sapling(x,z,h,r,c,stake=false){
  tree(x,z,h,c,{planted:true,soil:r,trunk:.61,crown:stake?.847:1.071,clearance:stake?.276:.093})
  if(!stake)return
  const top=h*.304
  for(let j=0;j<3;j++){
   const a=j*TAU/3+.523,u=sin(a),v=cos(a)
   overheadBar(x+u*.487,z+v*.487,.021,x+u*.064,z+v*.064,top,.043,0x795737)
  }
  B(x,z,top-.037,.213,.213,.089,0x3e5145,6)
 }
 sapling(-9.616,25.883,9.458,.629,.157)
 sapling(-6.813,16.286,6.151,.501,.321,true)
 sapling(5.629,16.498,6.225,.461,.418,true)
 for(const s of duo){
  sapling(5.088*s,7.319,3.885,.376,.52,true)
  for(let j=0;j<13;j++){
   const x=(6.166+j*.619)*s,z=7.492
   const y=jwGroundHeight(...dot(x,z))
   const c=tint(0x577338,vary(.92,1.16))
   B(x,z,y-.031,.661,.512,vary(.246,.308),c,2)
   B(x+.036,z-.017,y+.166,.556,.428,vary(.118,.191),tint(c,1.123),2)
  }
 }
 seed=hold
}
