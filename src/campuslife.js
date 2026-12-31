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

 // 1. 校区内宣传栏 · 弧形校车候车长廊 (SW corner of 经三路 / A教学楼南路口)
 // Verified against 2024 Fudan Environment School guide photo & Bilibili BV1kXn1zTEGs
 // Serves Handan, Fenglin and Zhangjiang inter-campus shuttle lines.
 ;(function shuttleArcade(){
  const cx=841.0,cz=725.5
  const rIn=12.6,rOut=16.6,rRoofIn=12.1,rRoofOut=17.35,rApronIn=11.9,rApronOut=18.0
  const a0=-84*rad,a1=12*rad,bays=6,hPier=3.55,hPlinth=.86,hTop=4.48
  const groundY=.02

  function pt(r,th){return [cx+r*cos(th),cz+r*sin(th)]}
  function segBox(rMid,thA,thB,y,radW,h,c,k=0,v=0,pad=.06){
   const tm=(thA+thB)*.5
   const span=2*rMid*sin(abs(thB-thA)*.5)+pad
   const [x,z]=pt(rMid,tm)
   const yaw=-tm-H
   B(x,z,y,span,radW,h,c,k,v,yaw)
  }

  // Curved raised light-grey paved platform apron following the arcade arc
  const aprSegs=18
  for(let i=0;i<aprSegs;i++){
   const t0=lerp(a0-.04,a1+.04,i/aprSegs),t1=lerp(a0-.04,a1+.04,(i+1)/aprSegs)
   segBox((rApronIn+rApronOut)*.5,t0,t1,groundY,rApronOut-rApronIn,.09,0xc9c4b8,12,-.55,.16)
   segBox(rApronOut-.08,t0,t1,groundY,.22,.11,0xd8d3c8,6,0,.16)
  }

  // Smooth continuous roof cap ring (eliminates angular chord corner wedges from above)
  const capSegs=24
  for(let i=0;i<capSegs;i++){
   const t0=lerp(a0-.015,a1+.015,i/capSegs),t1=lerp(a0-.015,a1+.015,(i+1)/capSegs)
   const rMid=(rRoofIn+rRoofOut)*.5
   segBox(rMid,t0,t1,groundY+hPier,.001+rRoofOut-rRoofIn,.24,0xd1c4a9,12,0,.38)
   segBox(rMid,t0,t1,groundY+hPier+.24,rRoofOut-rRoofIn+.12,.56,cornice,12,0,.44)
   segBox(rMid,t0,t1,groundY+hTop-.16,rRoofOut-rRoofIn+.22,.16,0xe2d8c5,12,0,.48)
   segBox(rRoofOut+.06,t0,t1,groundY+hTop-.14,.18,.18,0x8f9698,6,0,.22)
   segBox(rRoofOut+.03,t0,t1,groundY+hTop-.44,.14,.28,stone,12,0,.22)
   segBox(rRoofIn-.06,t0,t1,groundY+hTop-.14,.18,.18,0x8f9698,6,0,.22)
  }

  // Back wall, bulletin boards ("宣传栏"), wainscot & upper glazed transom per bay
  for(let i=0;i<bays;i++){
   const t0=lerp(a0,a1,i/bays),t1=lerp(a0,a1,(i+1)/bays),tm=(t0+t1)*.5
   const yaw=-tm-H
   const bayW=2*rIn*sin((t1-t0)*.5)

   // Solid lower stone wall backing + dark granite base
   segBox(rIn,t0,t1,groundY+.08,.36,.78,plinth,12,0,.18)
   segBox(rIn,t0,t1,groundY+.86,.28,.34,stone,12,0,.18)
   // Vertical dark-framed bulletin board zone (eye-level)
   segBox(rIn+.02,t0,t1,groundY+1.20,.24,1.38,0x2c3338,6,0,.14)
   for(const s of [-.24,.24]){
    const tb=tm+s*(t1-t0)
    const [bx,bz]=pt(rIn+.16,tb)
    B(bx,bz,groundY+1.30,bayW*.38,.08,1.16,0xebe8df,6,0,yaw)
    B(bx,bz,groundY+2.36,bayW*.38,.10,.12,0x8b2c2a,6,0,yaw)
    B(bx,bz,groundY+1.24,bayW*.38,.10,.08,0x5e2524,6,0,yaw)
    for(const q of [-.30,0,.30]){
     const [px,pz]=pt(rIn+.21,tb+q*(t1-t0)*.18)
     B(px,pz,groundY+1.44,bayW*.09,.02,.76,q===0?0xe8f0f4:0xf7f2e4,6,0,yaw)
     B(px,pz,groundY+2.06,bayW*.09,.025,.12,q<0?0x26528f:q>0?0xb33832:0x3f7854,6,0,yaw)
    }
   }
   for(let j=-4;j<=4;j++){
    const ts=tm+(j/9.5)*(t1-t0)
    const [wx,wz]=pt(rIn+.19,ts)
    B(wx,wz,groundY+.82,.09,.06,.38,0xd7c8ab,6,0,yaw)
   }
   // Upper glazed transom windows with dark mullions letting greenery peek through
   segBox(rIn,t0,t1,groundY+2.58,.14,.98,0x344c59,15,.42,.14)
   for(let j=-2;j<=2;j++){
    const ts=tm+(j/5.2)*(t1-t0)
    const [mx,mz]=pt(rIn+.04,ts)
    B(mx,mz,groundY+2.58,.08,.18,1.0,dark,6,0,yaw)
   }
   segBox(rIn,t0,t1,groundY+3.06,.18,.07,dark,6,0,.14)

   // Shallow segmental arch + two concentric recessed molding bands + keystone
   const archSteps=8
   for(let k=0;k<archSteps;k++){
    const f0=k/archSteps,f1=(k+1)/archSteps,fm=(f0+f1)*.5
    const u=fm*2-1
    const rise=.54*(1-u*u)
    const ta=lerp(t0,t1,f0),tb=lerp(t0,t1,f1)
    segBox(rOut,ta,tb,groundY+hPier-.54+rise,.62,.58-rise+.06,stone,12)
    segBox(rOut+.32,ta,tb,groundY+hPier-.54+rise,.09,.12,0xcab999,6)
    segBox(rOut+.33,ta,tb,groundY+hPier-.40+rise,.07,.08,0xf0e6d2,6)
   }
   const [kx,kz]=pt(rOut+.34,tm)
   B(kx,kz,groundY+hPier-.10,.34,.18,.34,0xf1e8d6,6,0,yaw)
   // Angled dark roof floodlight along top fascia
   const [fx,fz]=pt(rRoofOut-.12,tm)
   B(fx,fz,groundY+hTop+.02,.10,.10,.36,dark,6)
   B(fx+.18*cos(tm),fz+.18*sin(tm),groundY+hTop+.32,.22,.28,.08,0x434a52,6,0,yaw)
   B(fx+.20*cos(tm),fz+.20*sin(tm),groundY+hTop+.28,.16,.20,.04,0xfff2cc,4,0,yaw)

   // Interior concrete waiting benches against back wall
   if(i>=1&&i<=4){
    const [sx,sz]=pt(rIn+.68,tm)
    B(sx,sz,groundY+.09,2.15,.54,.44,0xd2ccc0,6,0,yaw)
    B(sx,sz,groundY+.49,2.24,.60,.08,0x9e724b,6,0,yaw)
    soft(sx,sz,2.3,.7,yaw,.8)
   }
   // Stainless-steel retractable queue stanchions with red belt
   if(i>=1&&i<=4){
    const qR=rOut-.38
    for(let q=0;q<=2;q++){
     const tq=lerp(t0+.032,t1-.032,q/2)
     const [qx,qz]=pt(qR,tq)
     disc(qx,qz,groundY+.09,.15,.04,0x767c7f,6,8)
     B(qx,qz,groundY+.13,.06,.06,.86,metal,6)
     B(qx,qz,groundY+.96,.09,.09,.07,dark,6)
     if(q<2){
      const tq2=lerp(t0+.032,t1-.032,(q+1)/2)
      const [qx2,qz2]=pt(qR,tq2)
      overheadBar(qx,qz,groundY+.88,qx2,qz2,groundY+.88,.04,0xb82e2b,6)
     }
    }
   }
  }

  // Heavy square neoclassical stone piers + dark granite plinths + wall sconces
  for(let i=0;i<=bays;i++){
   const th=lerp(a0,a1,i/bays),yaw=-th-H
   const [px,pz]=pt(rOut,th)
   soft(px,pz,1.05,1.05,yaw,1.05)
   B(px,pz,groundY+.08,.82,.82,hPlinth,plinth,12,0,yaw)
   B(px,pz,groundY+.08+hPlinth,.88,.88,.08,0x6d655d,6,0,yaw)
   B(px,pz,groundY+.16+hPlinth,.70,.70,hPier-hPlinth-.14,stone,12,0,yaw)
   B(px,pz,groundY+hPier-.18,.86,.86,.16,cornice,6,0,yaw)
   B(px,pz,groundY+hPier-.02,.94,.94,.12,0xf0e6d2,6,0,yaw)
   const [lx,lz]=pt(rOut+.42,th)
   B(lx,lz,groundY+2.42,.10,.16,.08,dark,6,0,yaw)
   B(lx,lz,groundY+2.50,.18,.18,.26,0xffe8a6,bulb,.92,yaw)
   B(lx,lz,groundY+2.76,.26,.26,.08,dark,6,0,yaw)
   B(lx,lz,groundY+2.84,.14,.14,.06,dark,6,0,yaw)
   if(i%2===0)lamps.push([lx+0.5*cos(th),groundY+2.65,lz+0.5*sin(th),6.8])
   const [rx,rz]=pt(rIn,th)
   B(rx,rz,groundY+.08,.56,.52,hPier,stone,12,0,yaw)
   const [bx,bz]=pt((rIn+rOut)*.5,th)
   B(bx,bz,groundY+hPier-.04,.40,rOut-rIn,.22,0xcab99b,6,0,yaw)
  }

  // Tall freestanding silver-grey digital shuttle timetable kiosk ("站点大屏")
  {
   const tk=lerp(a0,a1,3.5/bays)-.06
   const [kx,kz]=pt(rOut+.72,tk)
   const yaw=atan2(cos(tk),sin(tk))
   at(kx,kz,yaw,()=>{
    soft(0,0,.95,.65,0,1.0)
    B(0,0,groundY+.09,.82,.42,.18,0x676f76,6)
    B(0,0,groundY+.27,.72,.28,2.08,0xbec6cc,6)
    B(0,0,groundY+2.35,.78,.32,.10,0x8d979f,6)
    B(0,.15,groundY+.74,.56,.04,1.38,0x1d2630,6)
    B(0,.16,groundY+1.94,.52,.05,.16,fudanBlue,4)
    lettering(0,.19,groundY+2.02,'校车时刻',.42,.085,chalk,false,true)
    for(let j=0;j<5;j++)B(0,.16,groundY+.92+j*.19,.46,.045,.06,j%2?0x4fa37e:0xdde6eb,4)
   })
  }
  // Red/orange vertical trash bin inside center-right bay
  {
   const tb=lerp(a0,a1,4.2/bays),yaw=-tb-H
   const [bx,bz]=pt(rIn+.72,tb)
   B(bx,bz,groundY+.09,.44,.38,.78,0xc94a30,6,0,yaw)
   B(bx,bz,groundY+.87,.48,.42,.09,0x43484c,6,0,yaw)
  }
  // Blue-topped roadside shuttle stop sign poles at both ends
  for(const th of [a0-.02,a1+.03]){
   const [sx,sz]=pt(rOut+1.05,th)
   const yaw=atan2(cos(th),sin(th))
   at(sx,sz,yaw,()=>{
    B(0,0,groundY+.09,.24,.24,.18,0x737a7f,6)
    B(0,0,groundY+.27,.08,.08,2.28,metal,6)
    B(0,0,groundY+2.10,.78,.09,.98,fudanBlue,6)
    for(const s of duo)at(0,0,s>0?0:PI,()=>{
     B(0,.055,groundY+2.18,.68,.02,.56,chalk,6)
     lettering(0,.068,groundY+2.82,'校车',.46,.16,chalk,false,true)
     for(let j=0;j<3;j++)B(0,.068,groundY+2.28+j*.14,.52,.02,.05,j===2?0xc43c32:fudanBlue,6)
    })
   })
  }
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

 // A. Sun Lake East Black Swan Habitat (明溪植物园旁 · 黑天鹅栖息地)
 // Dark-green wire-mesh enclosure, 4 square masonry pillars, timber dual-door hut,
 // open thatched-roof shelter, and two black swans.
 ;(function blackSwanHabitat(){
  const hx=1198.5,hz=632.0,yaw=atan2(-1,.28)
  at(hx,hz,yaw,()=>{
   const gy=max(0,jwGroundHeight(hx,hz))
   const hw=2.4,hd=3.1,fh=1.22
   soft(0,0,hw*2+.4,hd*2+.4,0,.85)
   // Compact dark soil / straw bedding pad inside habitat
   B(0,0,gy-.02,hw*2-.1,hd*2-.1,.08,0x6d5f46,12)
   B(-.4,.6,gy+.04,2.8,2.6,.05,0x8f7a4d,6)
   // 4 square sandstone corner pillars with coping caps
   for(const sx of duo)for(const sz of duo){
    const px=sx*hw,pz=sz*hd
    B(px,pz,gy,.42,.42,.18,plinth,12)
    B(px,pz,gy+.18,.34,.34,1.28,stone,12)
    B(px,pz,gy+1.46,.42,.42,.10,cornice,6)
   }
   // Dark-green wire-mesh perimeter fence (horizontal rails + vertical pickets + mesh bars)
   const meshC=0x264c32,wireC=0x336341
   for(const sz of duo){
    const z=sz*hd
    B(0,z,gy+.04,hw*2,.06,.16,plinth,6)
    for(const y of [.26,.72,1.18])B(0,z,gy+y,hw*2,.045,.045,meshC,6)
    for(let i=-5;i<=5;i++)B(i*(hw/5.5),z,gy+.22,.03,.03,.98,wireC,6)
    for(let i=-4;i<=3;i++){
     const x0=i*(hw/4),x1=(i+1)*(hw/4)
     overheadBar(x0,z,gy+.26,x1,z,gy+1.16,.018,wireC)
     overheadBar(x0,z,gy+1.16,x1,z,gy+.26,.018,wireC)
    }
   }
   for(const sx of duo){
    const x=sx*hw
    B(x,0,gy+.04,.06,hd*2,.16,plinth,6)
    for(const y of [.26,.72,1.18])B(x,0,gy+y,.045,hd*2,.045,meshC,6)
    for(let i=-6;i<=6;i++)B(x,i*(hd/6.5),gy+.22,.03,.03,.98,wireC,6)
    for(let i=-5;i<=4;i++){
     const z0=i*(hd/5),z1=(i+1)*(hd/5)
     overheadBar(x,z0,gy+.26,x,z1,gy+1.16,.018,wireC)
     overheadBar(x,z0,gy+1.16,x,z1,gy+.26,.018,wireC)
    }
   }
   // Dark-stained timber dual-door swan hut (north-back corner)
   at(-.55,-1.25,8*rad,()=>{
    const hutW=1.95,hutD=1.42,hutH=1.18
    B(0,0,gy,hutW+.12,hutD+.12,.10,0x4a392c,6)
    B(0,0,gy+.10,hutW,hutD,hutH,0x5e412c,6)
    // Vertical timber siding ribs on front & back
    for(const s of duo)for(let j=-3;j<=3;j++)B(j*.26,s*(hutD*.5+.02),gy+.12,.04,.03,hutH-.04,0x483121,6)
    // Dual dark doorway openings facing Sun Lake (+Z)
    for(const s of duo){
     B(s*.44,hutD*.5+.02,gy+.12,.56,.05,.72,0x231d19,6)
     B(s*.44,hutD*.5+.04,gy+.84,.64,.06,.07,0x8a6443,6)
    }
    // Pitched dark-timber gable roof
    for(let k=0;k<5;k++){
     const t=k/4
     B(0,0,gy+1.26+k*.11,hutW+.28,lerp(hutD+.34,.22,t),.12,k%2?0x4c3424:0x5b3e2b,6)
    }
   })
   // Open-sided wooden shelter with pitched golden-tan thatched roof
   at(.55,1.15,-10*rad,()=>{
    const sw=2.35,sd=1.85,sh=1.42
    for(const sx of duo)for(const sz of duo){
     B(sx*(sw*.43),sz*(sd*.43),gy,.13,.13,sh,0x6a492e,6)
    }
    for(const s of duo)B(0,s*(sd*.43),gy+sh-.08,sw,.11,.10,0x5c3e26,6)
    for(const s of duo)B(s*(sw*.43),0,gy+sh-.08,.11,sd,.10,0x5c3e26,6)
    // Layered stepped straw thatch roof
    for(let k=0;k<6;k++){
     const t=k/5,col=k%2?0xc49c54:0xb68d46
     B(0,0,gy+sh+k*.12,lerp(sw+.68,.38,t*.88),lerp(sd+.56,.28,t),.14,col,6)
    }
    B(0,0,gy+sh+.72,sw*.38,.24,.10,0x9e7738,6)
   })
   // Two static voxel black swans (0x1b1e23 plumage, S-neck, red-orange bill)
   function blackSwan(sx,sz,sa){
    at(sx,sz,sa*rad,()=>{
     const p=0x1b1e23,wing=0x2a2f38,bill=0xd83b28
     B(0,0,gy+.06,.42,.66,.26,p,6)
     B(0,-.04,gy+.28,.48,.48,.18,wing,6)
     for(const s of duo)B(s*.22,-.06,gy+.22,.08,.44,.22,wing,6)
     B(0,-.34,gy+.22,.22,.22,.16,p,6)
     // Graceful S-curve neck & head facing +Z
     B(0,.28,gy+.26,.11,.12,.22,p,6)
     B(0,.33,gy+.46,.10,.11,.22,p,6)
     B(0,.29,gy+.66,.12,.16,.12,p,6)
     B(0,.41,gy+.66,.07,.14,.06,bill,6)
     B(0,.46,gy+.665,.075,.035,.065,0xf2ede2,6)
    })
   }
   blackSwan(-.65,.85,12)
   blackSwan(.35,-.25,-28)
  })
 })()

 // B. 2025 Circular Wooden "Treehouse" Pods (树屋)
 // Open-ended dark-stained slatted ring pods with twin benches, armrests & center table.
 function treehousePod(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const r=1.18,cy=gy+r+.04,depth=1.88,segs=16
   soft(0,0,2.9,2.5,0,.88)
   // Timber cradle base & flat interior deck floor so shell never floats
   B(0,0,gy,1.76,depth+.10,.16,0x4c3626,6)
   B(0,0,gy+.16,1.42,depth-.04,.10,0x7d573a,6)
   // Slatted circular outer timber arch shell (XY ring ribs along Z)
   for(let j=0;j<segs;j++){
    const a0=j*TAU/segs,a1=(j+1)*TAU/segs
    const x0=r*cos(a0),y0=cy+r*sin(a0)
    const x1=r*cos(a1),y1=cy+r*sin(a1)
    const c=j%2?0x6c4930:0x5d3e28
    for(let row=-3;row<=3;row++){
     const zr=row*.26
     overheadBar(x0,zr,y0,x1,zr,y1,.19,c)
    }
    // Front & back trimmed rim rings
    for(const s of duo)overheadBar(x0,s*depth*.5,y0,x1,s*depth*.5,y1,.13,0x432d1e)
   }
   // Two opposing built-in curved wood benches + brushed steel pipe armrests
   for(const s of duo){
    B(s*.74,0,gy+.48,.46,depth-.32,.07,0xa6744c,6)
    B(s*.92,0,gy+.55,.10,depth-.32,.36,0x94653f,6)
    for(const sz of duo){
     overheadBar(s*.54,sz*.58,gy+.55,s*.86,sz*.58,gy+.72,.04,metal)
     overheadBar(s*.54,sz*.58,gy+.48,s*.54,sz*.58,gy+.72,.04,metal)
    }
   }
   // Central square timber table on cylindrical pedestal + subtle warm interior glow
   disc(0,0,gy+.26,.11,.46,0x555c63,6,8)
   disc(0,0,gy+.26,.24,.04,0x454b52,6,8)
   B(0,0,gy+.72,.58,.72,.06,0x9e6c45,6)
   B(0,0,cy+r-.18,.18,.18,.08,0xffe7ad,bulb,.82)
   lamps.push([x,cy+r-.22,z,2.8])
  })
 }
 // Pod #1: Sun Lake east/north-east lawn overlooking Lee Shau Kee Library
 treehousePod(1142.0,581.5,-125)
 // Pod #2: Lotus Pond SE lawn facing the pond
 treehousePod(923.5,797.5,-85)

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

 // D. Campus Express Service Center / 菜鸟驿站 (江湾校区快递服务中心)
 // Single-story steel-and-glass pavilion, wood-slat signboard, 3-step podium & left ramp.
 function expressPavilion(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const w=8.2,d=3.8,podH=.42,wallH=2.82
   soft(0,0,w+1.8,d+2.2,0,.94)
   // 3-step tiled podium + wide front apron
   for(let i=0;i<3;i++){
    const s=.42-.14*i
    B(0,.15+i*.18,gy+i*.14,w+.8+i*.32,d+1.0+.42-i*.36,.14,i%2?0xc4c0b8:0xd2cec6,12)
   }
   // Left wheelchair/cart ramp
   B(-w*.5-.78,.95,gy,.92,2.15,.22,0xbcb8b0,6,.19,0)
   // Interior parcel shelves & warm kraft boxes
   const iy=gy+podH
   for(const sx of [-2.4,0,2.4]){
    B(sx,-.78,iy,1.65,.62,2.05,0x434a52,6)
    for(let r=0;r<4;r++){
     const sy=iy+.18+r*.48
     B(sx,-.76,sy,1.56,.58,.04,0x7d848a,6)
     for(let b=-1;b<=1;b++)B(sx+b*.48,-.74,sy+.04,.38,.42,.26+.06*((r+b+4)%2),((r+b)&1)?0xc49562:0xaa7c4c,6)
    }
   }
   // Full-height dark-mullioned glass facade & side walls
   B(0,-d*.5+.08,iy,w,.14,wallH,0xe8e4db,12) // back solid wall
   B(0,d*.5-.08,iy,w,0.09,wallH,0x7fa4b0,15,.36) // front clear glass
   for(const s of duo)B(s*(w*.5-.06),0,iy,.09,d,wallH,0x7fa4b0,15,.36)
   for(let i=-4;i<=4;i++)B(i*(w/8),d*.5-.06,iy,.08,.12,wallH,dark,6)
   // Front double sliding glass door frame (open perimeter frame so shelves show inside)
   for(const s of duo)B(s*.94,d*.5-.02,iy+.02,.09,.12,2.22,0x272e35,6)
   B(0,d*.5-.02,iy+2.18,1.97,.12,.09,0x272e35,6)
   B(0,d*.5-.01,iy+.05,1.80,.06,2.13,0x9ac1cc,15,.22)
   B(0,d*.5+.02,iy+.05,.05,.04,2.13,0x374049,6)
   // Cantilevered light-grey flat roof canopy + cylindrical grey columns
   B(0,.42,iy+wallH,w+1.2,d+1.6,.22,0xd6dad9,6)
   B(0,.42,iy+wallH+.22,w+1.3,d+1.7,.08,0x8d9599,6)
   for(const sx of [-3.95,-1.65,1.65,3.95])disc(sx,d*.5+.68,iy,.10,wallH,0x98a0a3,6,8)
   // Warm wood-slat accent signboard fascia + blue CAI NIAO badge
   B(0,d*.5+1.18,iy+wallH-.04,w+.8,.18,.68,0xa67448,6)
   for(let i=-12;i<=12;i++)B(i*.32,d*.5+1.27,iy+wallH-.02,.04,.03,.64,0x7d5330,6)
   B(-2.85,d*.5+1.29,iy+wallH+.06,1.65,.04,.46,0x1f62c9,4)
   lettering(-2.85,d*.5+1.32,iy+wallH+.29,'CAI NIAO',1.42,.18,chalk,false,true)
   lettering(.95,d*.5+1.30,iy+wallH+.30,'江湾校区快递服务中心',4.8,.28,chalk,false,true)
   // Flanking white rectangular bamboo planters
   for(const s of duo){
    const px=s*(w*.5+.68),pz=d*.5+.55
    B(px,pz,gy,.96,.52,.44,0xeceae3,6)
    B(px,pz,gy+.42,.84,.40,.06,0x523f2e,6)
    for(const k of [-.24,0,.24]){
     B(px+k,pz,gy+.48,.045,.045,1.35,0x6e8d44,6)
     B(px+k,pz,gy+1.22,.28,.28,.62,0x4c7c35,2)
    }
   }
   // Warm night interior lighting
   B(0,.10,iy+wallH-.08,w-1.2,.26,.06,0xffe8b0,bulb,.82)
   lamps.push([x,iy+wallH-.3,z,4.8])
  })
 }
 expressPavilion(385.5,914.5,61)  // Old Living Area open courtyard plaza facing Gate 7
 expressPavilion(1077.5,462.5,116) // Physics Bldg east open red-brick plaza (快递服务点)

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

 // G. Timed Four-Category Trash Sorting Sheds (定时定点垃圾分类投放亭)
 function trashSortingShed(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const w=3.8,d=1.55,h=2.35
   soft(0,0,w+.5,d+.7,0,.92)
   B(0,0,gy,w+.24,d+.24,.10,0xbcb8b0,12)
   B(0,-d*.5+.06,gy+.10,w,.10,h-.10,0x434c54,6)
   for(const s of duo)B(s*(w*.5-.05),0,gy+.10,.10,d,h-.10,0x434c54,6)
   B(0,.12,gy+h,w+.42,d+.48,.14,0x35404a,6)
   B(0,d*.5+.18,gy+h-.12,w+.22,.08,.36,0x2a6d5b,4)
   lettering(0,d*.5+.23,gy+h+.06,'生活垃圾定时投放点',2.4,.18,chalk,false,true)
   // 4 color-coded sorting bins (recyclable blue, wet brown, dry dark grey, hazardous red)
   const cols=[0x1f5ca8,0x785334,0x3d4147,0xb8302a]
   for(let i=0;i<4;i++){
    const bx=-1.26+i*.84
    B(bx,.12,gy+.10,.62,.58,.88,cols[i],6)
    B(bx,.12,gy+.98,.66,.62,.09,tint(cols[i],1.18),6)
   }
   B(0,.20,gy+h-.06,w-.6,.16,.05,0xffe7aa,bulb,.72)
   lamps.push([x,gy+h-.12,z,2.8])
  })
 }
 trashSortingShed(656.5,681.5,0)  // Gate 5 interior north lawn edge (clear of asphalt)
 trashSortingShed(395.0,916.5,61) // Old Living Area dorm court facing plaza

 // H. E-Bike Charging Sheds (电动车充电棚)
 // Steel-truss frame, translucent blue-grey roof, QR socket rail & parked e-bikes.
 function chargingShed(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   const w=6.8,d=2.6,h=2.38
   soft(0,0,w+.6,d+.6,0,.92)
   B(0,0,gy,w+.20,d+.20,.08,0xb8b5ae,12)
   // Steel posts & roof purlins
   for(const sx of [-3.2,-1.05,1.05,3.2]){
    for(const sz of [-1.15,1.15])B(sx,sz,gy+.08,.09,.09,h-.08,dark,6)
    B(sx,0,gy+h-.06,.08,d+.12,.09,dark,6)
   }
   B(0,0,gy+h,w+.32,d+.48,.09,0x557b96,15,.48)
   B(0,-d*.46,gy+1.25,w-.16,.08,.16,0xdfe4e8,6) // QR charging socket rail
   for(let i=-5;i<=5;i++){
    B(i*.58,-d*.40,gy+1.31,.09,.05,.09,i%3===0?0xe8b63a:0x36c76b,bulb,.82)
   }
   // 5 parked voxel e-bikes
   for(let i=0;i<5;i++){
    const bx=-2.5+i*1.25,col=[0x2c68b8,0xd9433a,0x34a874,0xe8eaed,0x49525e][i]
    at(bx,.08,((i%2)*8-4)*rad,()=>{
     B(0,-.48,gy+.08,.10,.46,.46,0x25282c,6)
     B(0,.46,gy+.08,.10,.46,.46,0x25282c,6)
     B(0,0,gy+.34,.32,.96,.30,col,6)
     B(0,-.18,gy+.64,.26,.46,.12,0x2c3035,6)
     B(0,.42,gy+.56,.10,.14,.48,col,6)
     B(0,.42,gy+1.04,.60,.08,.08,0x333940,6)
    })
   }
   B(0,0,gy+h-.05,w-1.0,.14,.05,0xfff0c4,bulb,.72)
   lamps.push([x,gy+h-.10,z,3.6])
  })
 }
 chargingShed(755.0,895.5,18)   // Gymnasium east grassy pocket (clear of driveway)
 chargingShed(1051.5,442.5,-64) // Physics north paved apron (clear of brick wall & stalls)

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

 // Helper: red-and-white lifebuoy ring hung on bridge balustrade or lakeside rescue post
 // Verified in archive 25-10, 25-16 & v3_tour 13:17s
 function lifebuoyRing(x,z,y,ang){
  at(x,z,ang*rad,()=>{
   const r=.29,n=8
   for(let j=0;j<n;j++){
    const a0=j*TAU/n,a1=(j+1)*TAU/n
    const c=j%2===0?0xe03d2d:0xf4f2eb
    overheadBar(r*cos(a0),.05,y+r*sin(a0),r*cos(a1),.05,y+r*sin(a1),.105,c)
   }
  })
 }

 // A. Bridge balustrade lifebuoy rings on 5 major campus stone arch bridges
 for(const [bx,bz,ba,bw,bd] of [
  [942.056,467.965,-36,28.51,9.8],   // Science canal bridge
  [995.843,540.474,-36,26.06,11.0],  // 日湖北桥
  [631.0,694.0,0,46.0,12.0],         // 西桥
  [865.668,1054.084,109.071,21.914,12.873], // 学德路桥
  [888.7,408.6,-40.5,33.0,9.0],      // North river bridge
 ]){
  at(bx,bz,-ba*rad,()=>{
   for(const s of duo){
    lifebuoyRing(0,s*(bd*.5-.02),.92,s>0?0:180)
   }
  })
 }

 // B. Lakeside Lifebuoy Rescue Stations (救生圈 + 救生杆 + 水深危险牌)
 function rescueStation(x,z,ang){
  at(x,z,ang*rad,()=>{
   const gy=max(0,jwGroundHeight(x,z))
   B(0,0,gy,.24,.24,.10,0x787d80,6)
   B(0,0,gy+.10,.075,.075,1.82,0xf0ede6,6)
   B(0,0,gy+1.52,.085,.085,.14,0xd9352b,6)
   // Red-and-white lifebuoy mounted facing +Z
   lifebuoyRing(0,.04,gy+1.16,0)
   // Blue/white safety warning sign plaque
   B(0,.045,gy+1.62,.52,.03,.32,0x1f4b8e,4)
   B(0,.06,gy+1.65,.46,.02,.26,chalk,6)
   lettering(0,.075,gy+1.78,'水深危险',.38,.09,0xc92c24,false,false)
   // Yellow rescue hook pole leaning alongside
   overheadBar(.22,-.02,gy+.08,.18,-.02,gy+2.35,.04,0xe6b430)
   B(.18,-.02,gy+2.36,.16,.05,.09,0xe6b430,6)
  })
 }
 rescueStation(760.5,971.0,142)  // Moon Lake north timber lookout edge
 rescueStation(1152.5,583.5,175) // Sun Lake NE lawn bank
 rescueStation(1017.5,668.5,112) // Sun Lake SW promenade edge
 rescueStation(892.0,742.5,180)  // Lotus Pond north shore edge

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

 // 1. Black Swan Habitat science plaque (科普宣传牌, 2026 official update)
 at(1193.5,628.5,atan2(-1,.28),()=>{
  const gy=max(0,jwGroundHeight(1193.5,628.5))
  for(const s of duo)B(s*.44,0,gy,.08,.08,1.58,0x4c3726,6)
  B(0,0,gy+.72,1.02,.08,.76,0x2c5c3e,6)
  B(0,.045,gy+.78,.90,.02,.64,0xf0f2ea,6)
  B(0,.06,gy+.82,.82,.015,.28,0x3a7a8c,6)
  lettering(0,.065,gy+1.28,'黑天鹅科普',.72,.12,0x1d4b32,false,false)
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

 // 4. North Dorms white arched translucent bike/e-bike shed (official Q&A 12)
 at(978.5,246.5,-49*rad,()=>{
  const gy=max(0,jwGroundHeight(978.5,246.5))
  const w=7.2,d=2.8,h=2.18
  soft(0,0,w+.6,d+.6,0,.92)
  // Blue painted non-motorized parking bay with white borders
  B(0,0,gy,w+.24,d+.24,.04,0xf2f2ec,6)
  B(0,0,gy+.04,w-.10,d-.10,.03,0x2c6eb0,6)
  // White steel arch frames & translucent curved roof
  for(const sx of [-3.4,-1.1,1.1,3.4]){
   for(const sz of [-1.25,1.25])B(sx,sz,gy+.06,.09,.09,h-.32,0xeef2f2,6)
   for(let j=0;j<6;j++){
    const a0=PI*j/6,a1=PI*(j+1)/6
    overheadBar(sx,cos(a0)*1.35,gy+h-.32+sin(a0)*.58,sx,cos(a1)*1.35,gy+h-.32+sin(a1)*.58,.07,0xeef2f2)
   }
  }
  for(let j=0;j<6;j++){
   const th=PI*(j+.5)/6
   B(0,cos(th)*1.35,gy+h-.32+sin(th)*.58,w+.30,.52,.05,0xdce8f0,15,.44)
  }
  B(0,-d*.46,gy+1.15,w-.2,.08,.14,0xdfe4e8,6) // charging strip
  for(let i=-4;i<=4;i++)B(i*.70,-d*.40,gy+1.20,.08,.04,.08,0x36c76b,bulb,.80)
 })

 seed=prior
}
