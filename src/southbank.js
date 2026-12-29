// Moon Lake. North-bank reeds are on the bank lip, separate from the
// plants below the cut. Opposite-shore furniture shares the gym's local frame.
function jwSouthBank(gym,redwood){
 const save=seed
 seed=793277
 const banks=jwClosed(jwSurvey.rings[0])
 jwPathSample(banks,.319,(x,z,dx,dz,t)=>{
  if(x<639||x>803||z<949||z>1025||jwBridge(x,z,-.838)||hypot(x-765.019,z-975.693)<7.38)return
  const u=dz,v=-dx,g=.5+.28*sin(t*.467)+.18*sin(t*1.841)
  let s=.26+ran()*.617
  x+=s*u;z+=s*v
  if(!jwGrass(x,z)||ran()>.367+g*.857)return
  const h=.199+g*(.221+.618*ran()),w=.121+.059*ran()
  const c=pick([0x637434,0x617935,0x34683d,0x788949,0x5d8543,0x5f8034])
  // Root the fans on the new brow. The green blades fall back in
  // winter while broken rushes and their ripe seed heads remain.
  for(let i=-2;i<=2;i++){
   const r=ran(),a=atan2(-dz,dx)+r*1.432-.716+(i<0?PI:0)
   const len=h*(1.17-abs(i)*.167)*(.829+r*.403)
   jwReedBlade(x,z,.009,len,w*.43,.067+abs(i)*.226,a,tint(c,.871+.313*r))
   if(abs(i)===1&&g>.47)jwReedBlade(x,z,.009,len*.88,w*.329,.485,a+1.21,tint(c,1.128))
  }
  if(g>.528&&ran()>.646){
   B(x,z,.012,.027,.029,h*1.192,0x9c904f,77,.83)
   B(x,z,.012+h*1.157,.048,.051,h*.231,0xa17844,77,.42)
  }
 })
 at(gym[0],gym[1],-gym[2]*jwDegree,()=>{
  const clumps=[[-123.24,115.39],[-119.57,114.24],[-115.71,113.818],[-86.241,111.651],[-82.056,112.364],[-79.006,113.67],[-58.88,130.736],[-55.76,133.899],[-53.363,136.486],[-50.289,139.964],[-47.602,142.766],[-35.682,150.715],[-32.179,152.54],[-28.951,154.198],[-9.325,156.784],[-6.077,156.57],[-2.341,156.681],[1.893,156.336],[4.784,156.717],[10.072,156.65],[35.003,165.619],[38.927,166.594],[42.331,167.349],[44.595,168.736],[51.071,170.812],[55.279,169.489],[69.848,163.232],[72.331,161.982],[75.617,160.421],[79.818,158.436]]
  const open=(x,z)=>jwGrass(...dot(x,z),.23)
  for(let i=0;i<clumps.length;i++){
   const [x,z]=clumps[i],a=i*4.091
   if(open(x,z))redwood(x,z,8.774+2.232*sin(a)+.843*cos(a*1.46),1.891+.283*cos(a),2.086+.276*sin(i))
  }
  for(let j=0;j<32;j++){
   let x=j*6.565-140,z=204.411+.052*x+2.74*sin(j*2.411)
   if(j%7!==1&&open(x,z))tree(x,z,7.29+2.483*sin(j*3.79)+1.441*cos(j*1.71),j%4===1?.24:.31,{trunk:.541,crown:.819,planted:true})
  }
  // Stepped barrel roofs, translucent green shadow in the end glazing.
  for(let [x,z,w,h,a] of [[-83.921,138.851,17.223,4.488,22.36],[-64.273,149.74,19.021,4.376,28.814],[-56.537,159.356,32.392,4.201,25.456]]){
   at(x,z,-a*jwDegree,()=>{
    cover(0,0,w,7.073)
    B(0,0,0,w,7.023,h-1.921,0x9dafa1,3,.101)
    B(0,0,0,w+.121,7.167,.418,0x877968)
    let n=ceil(w/2.152)
    for(let k=0;k<5;k++){
     let d=7.168*sqrt(1-((k+.49)/5)**2)
     B(0,0,h-1.947+k*.386,w,d,.387,k<2?0xb1c2b2:0xc0caba,6)
     for(let j=0;j<=n;j++)B(w*(j/n-.5),0,h-1.96+k*.386,.112,d+.064,.438,0x869686,6)
    }
    for(let j=0;j<=n;j++)for(let side of duo)B(w*(j/n-.5),3.49*side,.371,.108,.128,h-2.225,0x96a08e,6)
    for(let side of duo){
     B(0,side*3.537,h-1.976,w,.134,.113,0x929580)
     B(w*.5*side,0,.18,.134,1.811,h-1.414,0x899381,3,.02)
     B((w*.5+.076)*side,0,.18,.043,.068,h-1.419,0xd4d8bb)
    }
   })
  }
 })
 seed=save
}
