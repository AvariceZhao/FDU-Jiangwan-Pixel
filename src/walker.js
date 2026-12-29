function makeWalker(){
 if(current.student)return current.student
 const model=new T.Group(),coat=0x2578ba,trim=0x153d74,pants=0x2c4856,hair=0x432e2b,skin=0xf7b384,sole=0x6b4837
 const pose=(x,y,z,parts)=>{
  let cube=[]
  for(let [u,v,b,w,h,d,col,kind=0] of parts)cube.push(u,b,v,w,d,h,col,kind,.62,0,0)
  let mesh=blocksMesh(cube)
  mesh.position.set(x,y,z);mesh.layers.set(1);model.add(mesh)
  return mesh
 }
 let torso=pose(0,0,0,[
  [0,1.52,0,1.01,1.02,.68,coat],[0,1.09,0,1.03,.19,.73,trim],[0,1.9,0,1.1,.25,.76,0x57b2dc],
  [0,1.83,-.358,.3,.51,.07,ivory],[0,1.88,-.4,.11,.29,.052,0xffb735],[0,2.01,0,.51,.34,.46,skin],
  [0,1.9,.41,1.02,.29,.34,trim],[0,1.87,.49,.74,.32,.31,coat],
  [0,1.46,.531,.96,.92,.47,0xae5c22],[0,1.51,.58,.89,.89,.48,0xf0a333],
  [0,1.65,.83,.95,.31,.11,0xffc558],[0,1.57,.888,.19,.21,.075,0xaa4e26],[0,1.34,.813,.67,.22,.12,0xc8711e],
  [0,1.37,.863,.61,.2,.094,0xf7a935],[0,1.76,.9,.28,.088,.045,0xffffd7],
  [0,1.99,.528,.4,.11,.12,0x94502b]
 ])
 for(let s of duo)pose(0,0,0,[
   [s*.392,1.68,-.368,.125,.65,.091,0x884525],[s*.392,1.92,.02,.127,.2,.835,0xa24c23],
   [s*.494,1.18,.526,.15,.36,.3,0xcd721f],[s*.5,1.43,.54,.149,.22,.22,s>0?0x72bbc4:0xffcb57]
 ])
 let head=pose(0,2.1,0,[
  [0,.389,-.03,1.02,.8,.89,skin],[0,.717,0,1.16,.45,1.02,hair],
  [0,.886,.02,1.032,.247,.916,0x4c342e],[0,.992,.13,.72,.113,.48,hair],
  [0,.45,.325,1.132,.637,.43,hair],[0,.186,.39,.91,.247,.24,hair],
  [-.27,.515,-.503,.43,.245,.117,hair],[.288,.587,-.509,.51,.205,.127,hair],
  [-.083,.538,-.51,.2,.39,.12,hair],[.154,.78,.514,.543,.113,.058,0x65483a],
  [.152,.98,.274,.178,.231,.23,hair],[.284,1.093,.22,.21,.099,.12,hair],
  [-.138,.25,-.497,.112,.176,.057,0x222731],[.285,.25,-.497,.112,.176,.057,0x222731]
 ])
 let legs=[],arms=[]
 for(let s of duo){
  legs.push(pose(s*.247,1.13,0,[
   [0,-.484,0,.441,.933,.535,pants],[0,-.874,.012,.455,.135,.543,0x567079],
   [0,-.972,-.066,.47,.184,.681,0xf7efce],[0,-1.077,-.08,.484,.102,.705,sole],
   [0,-.957,.23,.474,.111,.122,0xec833e]
  ]))
  arms.push(pose(s*.641,1.928,0,[
   [0,-.315,0,.317,.753,.477,coat],[0,-.628,0,.33,.155,.49,trim],[0,-.79,-.03,.289,.28,.36,skin],
   [0,-.404,0,.322,.075,.482,0xf4e5b9]
  ]))
 }
 const shadow=new T.Mesh(new T.CircleGeometry(.93,14),new T.MeshBasicMaterial({transparent:true,opacity:.34,color:0x27271a,depthWrite:false}))
 shadow.rotation.x=-H;shadow.layers.set(1)
 model.scale.setScalar(.64);shadow.scale.setScalar(.64);world.add(model,shadow)
 current.student={model,torso,head,legs,arms,shadow,normal:V(0,1,0),flat:V(0,0,1)}
 return current.student
}
function animateStudent(o,force=false){
 let {model,head,arms,legs,shadow,normal,flat}=current.student
 // A small dead band keeps the student and shadow from flashing
 // when an orbit brushes a corner. Never show them closer than before.
 model.visible=shadow.visible=o.third&&o.boom>(force||model.visible?2.08:2.27)
 if(!model.visible)return
 let stride=sin(o.beat)*o.power,bob=abs(sin(o.beat))*o.power
 // Keep shoes on the grade, independently of camera smoothing.
 normal.set(0,1,0)
 let onDeck=bridgeLevel(o.x,o.z,o.y,normal)>=0
 model.position.set(o.x,(onDeck?o.y:o.alt)+.072*bob,o.z)
 shadow.quaternion.setFromUnitVectors(flat,normal)
 model.rotation.y=-o.facing
 head.rotation.x=clamp(o.pitch*.63,-.24,.27)
 head.rotation.y=clamp(o.facing-o.yaw,-.47,.47)
 shadow.position.set(o.x,o.y+.048,o.z)
 for(let j=0;j<2;j++){
  legs[j].rotation.x=(j?1:-1)*stride*.515
  arms[j].rotation.x=(j?-1:1)*stride*.468+.065
 }
}
function walkSky(g,t){
 let o=walkState,m=skyData,F=D/(2*Math.tan(walkCam.fov*PI/360))
 let tilt=o.camTilt||0,horizon=D/2+F*Math.tan(tilt),b=max(2,round(D/252))
 let topCol=m.c[0],baseCol=m.c[1],mist=blendColor(baseCol,m.c[2],.43)
 let grad=g.createLinearGradient(0,horizon-D*1.06,0,horizon+D*.28)
 grad.addColorStop(0,hx(topCol));grad.addColorStop(.46,hx(topCol));grad.addColorStop(.72,hx(baseCol))
 grad.addColorStop(.801,hx(mist));grad.addColorStop(1,hx(blendColor(baseCol,0x498887,.69)))
 g.fillStyle=grad;g.fillRect(0,0,W,D)
 const projected=(a,alt)=>{
   let delta=a-o.yaw,u=cos(delta),y=Math.tan(alt),f=u*cos(tilt)+y*sin(tilt)
   return f<.04?[-5000,-5000]:[round(W*.5+F*sin(delta)/f),round(D*.5-F*(y*cos(tilt)-u*sin(tilt))/f)]
 }
 let saved=seed;seed=8291
 if(m.night>.2)for(let i=0;i<520;i++){
  let [x,y]=projected(ran()*TAU,.072+ran()*1.453)
  g.fillStyle=cssAlpha(0xfffbcb,(.49+.36*sin(i+t))*m.night*(1-m.cloudy));g.fillRect(x,y,b,b)
 }
 if(m.cloudy<.75){
  let [x,y]=projected(m.bearing,m.altitude),R=12*b
  if(x>=-R*4&&x<=W+R*4&&y<horizon){
   const phase=fade(m.night,.42,.58)
   let grad=g.createRadialGradient(x,y,b,x,y,R*4)
   grad.addColorStop(0,cssAlpha(0xffffdb,.89*(1-m.cloudy)));grad.addColorStop(.37,cssAlpha(blendColor(0xffdc82,0xb1cfee,phase),(.18+.23*m.tw)*(1-m.cloudy)))
   grad.addColorStop(1,cssAlpha(0xffcb83,0))
   g.fillStyle=grad;g.fillRect(x-4*R,y-4*R,8*R,8*R)
   // Keep the crescent bright while the rest of the pixel disk fades.
   const color=blendColor(0xfffac9,0xfff9d5,phase)
   const lit=cssAlpha(color,.976),dim=cssAlpha(color,.976*(1-phase))
   g.fillStyle=lit
   for(let j=-9;j<=9;j++){
    const k=round(sqrt(85-j*j)),cut=phase?round(sqrt(max(0,70-(j+2)*(j+2)))):0
    const right=cut?min(k,5-cut):k
    if(right>-k)g.fillRect(x-k*b,y+j*b,(k+right)*b,b+.07)
    if(phase<1&&right<k){
     g.fillStyle=dim;g.fillRect(x+right*b,y+j*b,(k-right)*b,b+.07)
     g.fillStyle=lit
    }
   }
  }
 }
 // Stars have a separate random stream so sunset does not move the clouds.
 seed=8291
 for(let i=0;i<32;i++){
  let [x,y]=projected((i*.193+ran()*.136+t*.00187)%TAU,.09+ran()*.76)
  let r=(1+round(ran()*2))*b
  if(x<-r*50||x>W+r*50)continue
  g.fillStyle=cssAlpha(m.cloud,lerp(.68,.15,m.night)*(.75+.14*sin(i)))
  for(let [u,v,w,h] of [[-16,0,37,2],[-10,-3,23,3],[-5,-6,13,3],[-2,-7,8,1],[13,-2,4,2],[-19,1,3,1]])g.fillRect(x+u*r,y+v*r,w*r,h*r)
 }
 seed=saved
 // A low pixel skyline beyond the illustrative edge of the island.
 if(horizon>0&&horizon<D*1.36)for(let j=0;j<2;j++){
  let bw=b*6,jump=floor(o.yaw*F/bw),f=o.yaw*F-jump*bw
  for(let i=-1;i<W/bw+2;i++){
   let k=i+jump,h=b*round((j?6:10)+sin(k*.6)*3+sin(k*13.2+j)*3),x=i*bw-round(f)
   g.fillStyle=cssAlpha(j?0x4e8180:0x87adb5,(j?.45:.34)*(1-m.cloudy*.64))
   g.fillRect(x,horizon-h,bw,h+10*b)
  }
 }
}
