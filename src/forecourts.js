// Clipped boxwood around the plaza. Keep the footprint inside the original
// round edging and leave the trunk and bare dirt visible under the leaves.
function jwBoxwood(x,z,y,r,h,colour,foot=y){
 const saved=seed
 seed=(Math.imul(round(x*37),163187)^Math.imul(round(z*41),2647783))>>>0
 const base=colour||pick([0x385d2c,0x396431,0x43692f,0x4d702d])
 B(x,z,foot,.18*r,.18*r,h*.53+y-foot,0x60402b)
 B(x,z,y+h*.073,r*1.32,r*1.6,h*.741,tint(base,.87),2)
 B(x,z,y+h*.139,r*1.843,r*1.248,h*.562,base,2)
 B(x,z,y+h*.694,r*1.11,r*1.224,h*.311,tint(base,1.12),2)
 for(let i=0;i<9;i++){
  const a=i*TAU/9+.126,b=.68*r,ht=vary(.46,.727)
  B(x+sin(a)*b,z+cos(a)*b,y+h*vary(.103,.25),r*.636,r*.579,h*ht,tint(base,vary(.91,1.19)),2,0,a)
  if(i%3!==2)B(x+sin(a)*b*.85,z+cos(a)*b*.85,y+h*.629,r*.49,r*.47,h*vary(.148,.32),tint(base,vary(1,1.25)),2,0,a)
 }
 soft(x,z,2.43*r,2.26*r,0,1.05);seed=saved
}
// Library trees trained to low spreading crowns. Small satellite blocks are
// supported by forked branches which are silhouetted against the front windows.
function jwPlazaTree(x,z,y,h,r,cv){
 const [X,Z]=dot(x,z)
 if(cv>=.24)jwFallSite(X,Z,r,cv)
 at(x,z,0,()=>{
  const bark=0x694330,d=h*.041
  B(0,0,0,d,d,h*.672,bark)
  B(0,0,.023,d+.08,d+.075,min(.879,h*.189),0xdbd3bf)
  // Spring scales every leaf cluster towards its own centre. Put those
  // centres on the forks so both the buds and the bare wood stay attached.
  overheadBar(0,0,h*.65,.145,-.175,h*.914,d*.431,bark)
  for(let i=0;i<6;i++){
   const a=i*TAU/6+.26,R=r*(.467+.217*ran())
   const tx=sin(a)*R,tz=cos(a)*R,ty=h*(.65+.121*ran())
   const start=h*(.27+ran()*.165),shade=vary(.775,.924)
   const turn=vary(-.151,.151)*r,spread=vary(.117,.174)*r,lift=vary(.11,.142)*h
   const dx=cos(a),dz=-sin(a)
   const fx=1.218*tx-dx*spread*.531,fz=1.218*tz-dz*spread*.531,fy=ty-h*.021
   const ux=.86*tx-dx*turn,uz=.86*tz-dz*turn,uy=ty+lift
   const sx=tx*1.095+dx*spread,sz=tz*1.095+dz*spread,sy=ty+lift*.356
   overheadBar(0,0,start,tx,tz,ty,d*.476,bark)
   overheadBar(tx*.687,tz*.687,start+(ty-start)*.687,fx,fz,fy,d*.251,0x5a4031)
   overheadBar(tx,tz,ty,ux,uz,uy,d*.191,bark)
   overheadBar(tx,tz,ty,sx,sz,sy,d*.147,0x5a4031)
   B(tx,tz,ty-h*.095,r*.816,r*.8,h*.222,tint(0xe7e3df,shade),1,cv)
   B(fx,fz,fy-h*.066,r*.556,r*.485,h*.158,tint(0xe2e2df,.81),1,cv)
   B(ux,uz,uy-h*.087,r*.653,r*.608,h*.187,tint(0xe1dce3,.95),1,cv)
   if(i)B(sx,sz,sy-h*.06,r*.473,r*.432,h*.123,0xe9e5dd,1,cv)
   B((tx+ux)*.5,(tz+uz)*.5,ty+lift*.5-h*.08,r*.512,r*.482,h*.184,0xebdfde,1,cv)
  }
  B(0,0,h*.502,r*1.557,r*1.554,h*.408,0xc0c1bc,1,cv)
  B(.145,-.175,h*.725,r*1.031,r*1.019,h*.302,0xece6e0,1,cv)
  soft(0,0,r*2.34,r*2.28,0,cv>=.24?.31:1.34);soft(0,0,d*3,d*3)
 },y)
 busy.push([X,Z,.757*r]);treeCount++
}
function jwForecourts(){
 const saved=seed;seed=377332
 function lampPost(x,z){
  let post=0x52606a,h=3.795
  B(x,z,.01,.192,.19,.398,post)
  B(x,z,.28,.094,.098,h-.279,post)
  for(let i=0;i<3;i++){
   let a=i*2.0944
   overheadBar(x,z,h-.248,x+.227*sin(a),z+.227*cos(a),h,.029,post)
  }
  B(x,z,h,.538,.539,.058,0xffe6af,4,.881)
  B(x,z,h+.053,.618,.623,.078,post)
  B(x,z,h+.126,.382,.384,.043,0x7e877d)
  let [u,v]=dot(x,z);lamps.push([u,h,v,4.976])
 }
 function border(x,z,w,d,h){
  B(x,z,.024,w,d,h-.096,0xaf8665,12)
  B(x,z,h-.072,w+.048,d+.047,.076,0xd9b593)
  B(x,z,h,w-.172,d-.174,.036,0x635341)
  for(let i of duo){
   B(x,z+i*(d*.5-.037),h,.083+w,.152,.046,0xe4caaa)
   B(x+i*(w*.5-.038),z,h,.153,d+.044,.046,0xe4caaa)
  }
  for(let j=0;j<w/.349;j++){
   let u=x-w*.5+.232+j*.34,v=z+.281*sin(j*6.78)
   B(u,v,h+.023,.398,d*.354,vary(.163,.259),pick([0x364c2d,0x517636,0x739233]),2)
   if(ran()<.69)B(u,v,h+.235,.122,.148,.091,pick([0xffdf6a,0xfff0d4,0xb8422c,0xf38458]),6)
  }
 }
 at(918,642,-71.824*rad,()=>{
  // The brick carpet continues the axis of the bridge across the grey pavers.
  B(0,-31.614,.009,9.768,5.372,.042,0xd8aa90,12,-.892)
  for(let s of duo){
   B(s*4.803,-31.612,.051,.145,5.352,.009,0xe4c6af,6)
   B(0,-31.61+s*2.526,.051,9.677,.103,.011,0xe7c6a7,6)
   border(s*8.796,-34.676,3.764,1.716,.355)
   border(s*12.738,-33.511,3.346,1.691,.284)
   jwPlazaTree(s*7.914,-34.811,.371,5.468,2.348,s>0?.264:.293)
   jwPlazaTree(s*12.772,-33.564,.313,4.673,2.226,s>0?.178:.14)
   lampPost(s*7.061,-32.668)
   for(let [i,k] of [12,3,1,0,4,5,2].entries()){
    const x=s*(5.944+i*.848),motor=i===0||i===3||i===6
    parkJW(x,-30.852+.11*cos(i*3.71),.031,H+s*.102*sin(.132+i*1.24),s===1?k:k+4,motor,-1,true)
   }
  }
  B(0,-32.01,.051,3.2,1.179,.008,0xc4ada1)
  B(0,-32.01,.059,2.984,1.008,.008,0xd9b299,12,-.532)
 })
 at(794,667,-21.099*rad,()=>at(24.199,-3.956,H,()=>{
  for(let s of duo){
   for(let [x,z,w,d] of [[s*7.69,28.681,6.47,1.23],[s*4.936,26.143,.947,4.477]]){
    B(x,z,.034,w,d,.612,0x887666,12)
    B(x,z,.646,w+.096,d+.084,.124,0xbdb6a5)
    B(x,z,.765,w-.107,d-.103,.057,0x42372c)
    B(x,z,.819,w-.088,d-.067,.62,0x355625,2)
    const n=ceil(max(w,d)/.46)
    for(let j=0;j<n;j++)B(x+w*(w>d?(j+.5)/n-.5:0),z+d*(d>w?(j+.5)/n-.5:0),1.29,w>d?.535:w,d>w?.543:d,vary(.202,.453),pick([0x3e6a2a,0x2d5426,0x436931]),2)
   }
   jwBoxwood(s*6.503,26.838,1.448,2.247,2.857,0x31562d,-.026)
   jwBoxwood(s<0?-7.59:8.889,s<0?25.82:26.162,.411,1.702,2.552,0x416232,-.026)
  }
  jwPlazaTree(-7.579,46.036,0,10.729,5.498,.236)
  jwPlazaTree(9.46,46.012,0,8.894,3.732,.318)
  for(let [x,z,r] of [[8.527,42.414,1.285],[8.683,44.715,1.173],[7.952,46.678,1.089],[6.479,42.792,1.099],[-8.188,48.884,.994]])jwBoxwood(x,z,.17,r,1.591,undefined,-.026)
  jwPlazaTree(-6.144,32.688,0,8.781,2.753,.355)
  jwBoxwood(-6.18,32.688,.328,1.615,3.741,0x2d562d,-.026)
  let branch=[[-6.144,5.318,32.688],[-4.806,6.619,33.338],[-4.269,6.541,33.646],[-3.657,6.239,33.72],[-3.291,6.319,33.948],[-2.789,6.071,34.117],[-2.484,6.04,34.046]]
  for(let i=1;i<branch.length;i++){
   const [x,y,z]=branch[i],[u,h,v]=branch[i-1]
   overheadBar(u,v,h,x,z,y,.075-i*.009,0x543e30)
   if(i<3)continue
   // The lateral shoot belongs to the same deciduous tree.
   for(let f=0;f<5;f++){
    const t=f*.25,j=vary(-.025,.025)
    B(lerp(x,u,t)+.038*cos(f*2),lerp(z,v,t)+.033*sin(f*2),lerp(y,h,t)+j-.07,.286,.25,.14,0xe2e2df,1,.355)
   }
  }
  for(let [x,z] of [[-8.101,43.181],[-10.768,35.138],[-13.13,29.188],[8.646,34.038]])lampPost(x,z)
  at(-6.685,48.238,-44*rad,()=>{
   B(0,0,0,1.308,.364,.187,0x77756a)
   B(0,0,.162,1.192,.194,2.726,0x9a9a93)
   for(let s of duo){
    B(0,.113*s,.222,1.123,.027,2.536,0xa0a499)
    B(0,.134*s,2.186,.704,.026,.266,0x83877a)
    B(s*.578,0,.165,.048,.208,2.709,0x5e6562)
   }
  })
 }))
 seed=saved
}

// Use the four surveyed individual marks from eastLettering178 in the
// original scene. The pixel edition rasterizes them only once, in the same
// nearest-filtered lettering atlas as the rest of the campus.
const jwAStrokes=[[[45,116],[46,113],[52,112],[55,109],[77,45],[80,44],[105,108],[108,112],[114,113],[114,116],[89,116],[89,113],[94,112],[95,109],[90,94],[65,94],[60,109],[61,112],[67,113],[67,116]],
 [[135,60,2],[141,62,6],[152,59,5],[162,55,3]],
 [[148,45,4],[154,49,8],[154,57,5],[151,69,3]],
 [[125,76,2],[132,79,7],[147,73,5],[160,69,4],[169,66,2]],
 [[166,50,3],[169,54,8],[163,64,6],[152,76,4],[139,86,3],[126,91,1]],
 [[149,81,2],[156,79,4],[162,80,5],[154,89,3],[155,101,5],[153,113,7],[144,108,4],[140,101,1]],
 [[131,102,3],[136,103,6],[152,96,4],[167,87,1]],
 [[170,47,3],[176,52,8],[174,62,6],[167,76,4],[161,84,1]],
 [[169,71,3],[173,72,4],[185,67,6],[194,65,3]],
 [[184,71,3],[186,77,7],[181,89,5],[172,103,4],[159,112,2]],
 [[170,83,2],[174,88,5],[185,99,6],[198,107,9],[207,110,1]],
 [[222,53,3],[227,60,6],[232,69,8],[233,73,2]],
 [[235,44,2],[241,49,7],[246,58,8],[248,61,2]],
 [[258,40,3],[262,44,9],[257,53,6],[250,61,1]],
 [[227,68,2],[225,76,4],[220,87,7],[218,93,4]],
 [[226,71,3],[239,69,5],[261,64,5],[270,66,7],[266,72,4],[256,78,1]],
 [[233,82,3],[237,83,6],[250,80,4],[256,81,5],[246,90,3],[244,92,2]],
 [[247,91,2],[251,97,6],[252,107,7],[248,118,7],[242,118,5],[233,110,2]],
 [[224,102,3],[229,103,6],[245,98,4],[262,95,6],[273,95,2]],
 [[286,72,2],[291,74,6],[306,69,4],[311,66,1]],
 [[299,52,3],[303,57,7],[302,72,5],[300,96,5],[301,112,7],[302,120,1]],
 [[300,74,3],[293,86,5],[284,96,3],[281,98,1]],
 [[303,80,2],[310,84,5],[313,89,2]],
 [[313,59,2],[317,64,5],[322,67,2]],
 [[327,48,3],[331,54,8],[329,68,5],[329,85,6],[328,91,2]],
 [[343,54,3],[344,59,6],[334,66,2]],
 [[311,75,3],[316,76,6],[332,71,4],[345,69,5],[350,70,2]],
 [[327,74,3],[319,82,6],[310,88,1]],
 [[331,73,2],[340,78,5],[350,83,8],[357,84,2]],
 [[309,94,2],[314,96,5],[332,91,5],[347,90,6],[357,92,2]],
 [[323,85,2],[325,89,6],[318,101,4],[319,104,3],[336,109,5],[348,117,8],[351,121,2]],
 [[339,92,3],[338,98,6],[332,108,6],[324,114,5],[309,120,2]]]
function jwEastName(){
 const w=2.671,h=.998,y=5.017,z=1.74
 B(0,z-.267,y,w,.534,h,0x85776f,6)
 for(let [i,u] of [78,166,246,320].entries()){
  const n=letterSlot('✧'+i,true)
  if(n<0)continue
  const g=glyphCanvas.getContext('2d'),k=floor(n/32)*64,t=n%32*64
  g.save();g.clearRect(t,k,64,64);g.translate(t+32,k+32)
  g.scale(.849*64/98,64/98);g.translate(-u,-83)
  g.fillStyle='#fff'
  function paint(points){g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();g.fill()}
  if(!i){
   paint(jwAStrokes[0]);g.globalCompositeOperation='destination-out'
   paint([[66.6,89.1],[88.3,89.1],[77.25,60.4]])
  }else for(let j=1;j<jwAStrokes.length;j++){
   const line=jwAStrokes[j],x=line[0][0],id=x<211?1:x<280?2:3
   if(id!==i)continue
   const path=new T.CatmullRomCurve3(line.map(p=>new T.Vector3(...p)),false,'catmullrom',.388)
   const a=[],b=[],len=4*(line.length-1)
   for(let f=0;f<=len;f++){
    const p=path.getPoint(f/len),v=path.getTangent(f/len)
    const r=max(.613,p.z*.518)/max(.01,hypot(v.x,v.y))
    a.push([p.x+v.y*r,p.y-v.x*r]);b.push([p.x-v.y*r,p.y+v.x*r])
   }
   paint(a.concat(b.reverse()))
  }
  g.restore()
  const cx=(u/397-.5)*w,cy=y+h*(.5-45.5*.984/173)
  B(cx+.009,z+.008,cy-.01,98*w/397,.011,98*h*.984/173,0x635250,16,n)
  B(cx,z+.036,cy,98*w/397,.046,98*h*.984/173,0x221f2a,16,n)
 }
}
function jwLectureGlass(H,top,foot){
 const d=0x413c3b
 // Six panels under two clerestory bands. Moving centre doors are separate.
 jwPairOfDoors(0,1.143,H,2.405,2.347)
 for(let s of duo){
  for(let k=0;k<2;k++){
   const x=s*(1.692+.931*k)
   B(x,1.052,H,.921,.071,2.384,0x313f4a,76,.836)
   B(x,1.102,2.716,.884,.041,.023,0xa7a599,6)
   B(x,1.092,3.054,.406,.021,.411,0x57544c,76,.792)
   B(x,1.114,3.31,.392,.009,.132,k===0?0x776d5d:0x795a4b)
   for(let j=0;j<4;j++)B(x,1.119,3.09+j*.048,.285,.013,.014,0x65625f)
  }
  for(let x of [1.205,2.151,3.073]){
   B(x*s,1.105,H,.066,.098,3.571,d,6)
   B((x+.023)*s,1.158,H,.011,.016,3.536,0x77614d,6)
  }

  // Landing handrails and pale carved finials on the two end posts.
  const x=s*3.588
  for(let u of [.571,.956]){
   overheadBar(x,1.137,H+u,x,top,H+u,.047,0x8e918e,jwTube)
   overheadBar(x,top,H+u,x,foot,.076+u,.053,0x8e918e,jwTube)
  }
  for(let pos of [1.387,top,foot-.125])B(x,pos,pos<=top?H:.088,.054,.053,.975,0x889091,74)
  for(let [v,y] of [[top+.062,H],[foot-.094,.067]]){
   const u=3.849*s
   B(u,v,y+.601,.626,.643,.119,0xaea698)
   B(u,v,y+.714,.372,.368,.112,0x8e8273)
   for(let i=-2;i<=2;i++){
    let b=.486*sqrt(1-(i/2.45)**2)
    B(u,v,y+1.012+i*.094,b,b,.095,0xd8cbb9)
   }
  }
 }
 B(0,1.018,3.983,6.161,.091,1.151,0x333e4a,76,.91)
 B(0,1.112,3.981,.066,.085,1.151,d)
 for(let [u,h] of [[3.924,.084],[4.592,.055],[5.052,.08]])B(0,1.126,u,6.187,.132,h,0x2d3032)
 for(let j=0;j<10;j++){
  const z=foot-(j+.5)*.331,y=.067+(j+1)*.156
  B(0,z,y,7.437,.331,.009,0xa3988e,12,-.694)
  B(0,z+.162,y-.031,7.437,.037,.035,0x615858)
  B(0,z+.106,y+.008,7.419,.029,.009,0x756c65)
  B(0,z+.053,y+.008,7.419,.019,.008,0xd6c7b2)
  B(0,z+.159,y-.142,7.424,.023,.101,0x766f6b,12)
 }
 B(0,1.513,H,3.572,.582,.016,0x8e4738)
 // The dark granite wraps three sides of the recess. The steps,
 // entrance glass and reflection plane keep their original coordinates.
 B(0,.59,5.165,7.983,1.707,.511,0x685851,12)
 B(0,1.344,4.956,7.647,.384,.271,0x796760,12)
 B(0,1.402,4.907,6.482,.297,.068,0x403834,6)
 B(0,1.213,4.879,6.105,.553,.024,0xb1aa9f,6)
 B(0,1.583,4.978,2.718,.257,.062,0x524944,6)
 for(let x of [-2.218,-.798,.798,2.218]){
  B(x,1.309,4.843,.175,.158,.044,0x786e66)
  B(x,1.309,4.829,.094,.092,.024,0xfff6d9,4,.453)
 }
 for(let s of duo){
  B(3.533*s,1.271,H,.845,.526,3.664,0x695954,12)
  B(3.177*s,1.411,H,.102,.254,3.287,0x82716a,6)
  B(3.221*s,1.549,H,.072,.078,3.307,0x453a36,6)
  B(3.348*s,1.543,H,.185,.099,3.304,0x75635b,6)
  B(3.705*s,1.469,H,.525,.279,3.696,0x695953,12)
  for(let i=0;i<5;i++)B(3.552*s,1.592,H+.352+i*.686,.679,.051,.026,0x4d403b,6)
  B(3.556*s,1.484,H,.807,.31,.137,0x554941,6)
 }
 B(0,.867,5.649,7.752,1.157,.431,0xe2ccae,12)
 B(0,1.182,6.079,7.642,.699,.088,0xb39e86,6)
 B(0,1.204,6.164,7.714,.789,.108,0xf3dbb9,6)
 for(let [y,c] of [[5.099,0x373031],[4.964,0x423839],[4.902,0x2e282a]])
  B(0,1.105,y,6.238,.166,.071,c)

 jwEastName()
}
