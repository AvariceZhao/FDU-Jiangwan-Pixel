// The two curved loggias on the entrance bridge follow the six radial bays
// surveyed for Jiangwan 18.1.1. A walkable ledge sits behind the outer arches.
function jwMainLanding(x,z){
 if(!current?.jwMainDeck||x<1054||x>1144||z<704||z>791)return false
 return jwInside(current.jwMainDeck,x,z)
}
function jwMainSquare(){
 jwCourtInscription()
 const shell=0xdbc5a6,mortar=0xae9075,border=0xf0dcba,faceStone=0xcbb393,iron=0x414345,base=0x726050,cap=0x7b756c
 function curve(s,r,a){return [s*(13.864+r*sin(a)),20.644-r*cos(a)]}
 const perimeter=Array.from({length:19},(_,i)=>curve(1,14.41,i*PI/36))
 // Finish at the kerb of the 17 m carriageway. Its tangent is 12.685°
 // off the gate axis, so the ends of the fan have different lengths.
 const right=[14.055,52.024],left=[-16.246,45.204]
 const edge=[[-12.328,-10.614],[12.383,-10.614],[12.401,4.092],[13.773,4.466],...perimeter,[27.667,22.964],[30.419,24.699],[30.648,27.18],[27.988,27.872],[21.477,32.276],[16.473,41.079],right,left,[-18.395,40.331],[-22.084,32.079],[-27.961,27.646],[-30.882,26.947],[-29.811,24.219],[-27.812,23.687],...perimeter.map(([u,v])=>[-u,v]).reverse(),[-13.773,4.466],[-12.401,4.092]]
 current.jwMainDeck=edge.map(([u,v])=>dot(u,v))
 face(current.jwMainDeck.map(([x,z])=>[x,.078,z]),[0,1,0],0xffffff,20)
 // Work along the street with the origin at the pedestrian crossing.
 const angle=atan2(left[1]-right[1],right[0]-left[0])
 const run=hypot(right[0]-left[0],right[1]-left[1]),near=12.392
 at(right[0]-near*cos(angle),right[1]+near*sin(angle),angle,()=>{
  const lip=2.331
  for(const [a,b] of [[near-run,-lip],[lip,near]]){
   const n=ceil((b-a)/1.029),w=(b-a)/n
   B((a+b)/2,.008,0,b-a,.292,.081,0x92867b,6)
   for(let j=0;j<n;j++){
    B(a+(j+.5)*w,.008,.017,w-.014,.297,.089,[0xc7baa5,0xbfb3a3,0xc4b8a6][j%3],6)
   }
  }
  // A low apron runs from paving level down to the crossing. Keep the
  // narrow warning strip behind it clear of both traffic lanes.
  for(let j=0;j<5;j++)B(0,.046+j*.092,0,lip*2,.092,.078-.015*j,0xbdaea1,6)
  for(let j=-7;j<=7;j++){
   const x=.304*j
   B(x,-.276,.077,.297,.297,.013,0xcd9a52,6)
   for(let k=-1;k<=1;k++)B(x+.086*k,-.276,.09,.038,.201,.009,0xe9b96b,6)
  }
 })
 function pier(u,v,w,d,h){
  B(u,v,.012,w,d,h,shell,stone)
  for(let [y,e,th,col] of [[.054,.116,.565,base],[.62,.178,.073,mortar],[3.544,.123,.16,mortar],[3.727,.196,.122,border],[3.912,.144,.084,mortar],[h-.057,.12,.129,faceStone],[h+.07,.288,.105,border],[h+.172,-.073,.071,cap]])B(u,v,y,w+e,d+e,th,col)
  for(let s of duo)at(u,v,s<0?PI:0,()=>{
   for(let k of duo){
    B(k*(w*.5-.178),d*.5,.72,.233,.196,2.822,faceStone,stone)
    B(k*(w*.5-.178),d*.5+.046,3.34,.316,.224,.166,border)
   }
   B(0,d*.5+.031,1.927,.724,.078,.805,mortar)
   B(0,d*.5+.065,1.998,.603,.106,.665,shell)
   for(let i=-2;i<=2;i++)B(i*w*.171,d*.5,h-.838,.116,.118,.477,mortar)
  })
  cover(u,v,w,d)
 }
 // At the water end of each arc the lantern steps back from a deep
 // stone frieze. Only the outside face has the inset rectangular window.
 function endPavilion(s){
  const w=3.177,d=3.259
  at(s*25.499,22.157,s*H,()=>{
   B(0,-.083,.012,w,d-.166,4.426,shell,stone)
   B(0,d*.5-.084,2.773,w,.168,1.635,shell,stone)
   for(const k of duo)B(1.143*k,d*.5-.083,.681,.891,.166,2.093,shell,stone)
   for(const [y,e,h,c] of [[.054,.116,.565,base],[.62,.178,.079,mortar],[3.544,.123,.16,mortar],
      [3.721,.156,.377,faceStone],[4.097,.19,.074,border],[4.328,.137,.14,faceStone]])
    B(0,0,y,w+e,d+e,h,c,stone)
   const z=d*.5
   B(0,z-.128,.711,1.417,.076,2.097,0x334752,pane,.481)
   B(0,z-.06,.734,.058,.065,2.04,iron)
   B(0,z-.058,2.219,1.398,.064,.071,iron)
   B(0,z-.017,.687,1.576,.305,.115,faceStone)
   B(0,z+.018,2.777,1.559,.143,.094,border)
   for(const k of duo){
    B(k*.679,z-.055,.746,.064,.078,2.049,iron)
    B(k*.747,z+.018,.791,.104,.1,2.157,faceStone,stone)
   }
   B(0,z+.024,2.875,1.613,.105,.088,faceStone)
   // A recessed three-slot panel is repeated on all four elevations.
   B(0,0,4.436,w-.318,d-.318,.998,0x957a5f,stone)
   for(let j=0;j<4;j++)at(0,0,j*H,()=>{
    const out=(j%2?w:d)*.5,u=(j%2?d:w)*.5
    for(const k of duo){
     B(k*(u-.198),out-.049,4.453,.417,.273,.937,faceStone,stone)
     B(k*(u-.199),out-.006,4.437,.468,.264,.071,border)
     B(k*.287,out-.104,4.455,.337,.175,.913,shell,stone)
     B(k*(u*.5+.156),out-.101,4.458,u-1.036,.165,.924,shell,stone)
    }
    B(0,out-.106,4.504,2*u-.789,.116,.047,mortar)
    B(0,out-.098,5.279,2*u-.814,.129,.043,mortar)
    if(!j||j===(s>0?1:3))return
    for(const k of duo)B(k*(u-.171),out,.705,.203,.133,2.833,faceStone,stone)
    B(0,out+.024,1.946,.609,.08,.637,mortar)
    B(0,out+.056,1.976,.551,.099,.566,shell)
    B(0,out+.103,2.074,.377,.089,.371,faceStone,overheadSteel,PI/4)
    B(0,out+.154,2.099,.308,.073,.318,border)
   })
   for(const [y,e,h,c] of [[5.364,.213,.071,border],[5.432,.028,.108,faceStone],
      [5.533,-.185,.105,shell],[5.621,-.426,.083,faceStone],[5.702,-.655,.087,shell],
      [5.785,-.878,.089,shell],[5.868,-1.111,.097,shell],[5.96,-1.272,.117,cap]])
    B(0,0,y,w+e,d+e,h,c,stone)
  })
  cover(s*25.499,22.157,d,w)
 }
 function arcade(w,d,width,height=4.291,grill=false){
  const start=1.902,rise=.929,gap=(width-w)*.5
  for(let k of duo){
   let u=k*(gap+w)*.5
   B(u,0,.024,gap,d,start+rise+.03,shell,stone)
   B(u,0,.07,gap+.054,d+.07,.526,base,stone)
   B(u,0,.588,gap+.082,d+.115,.103,mortar)
   B(u,0,start-.075,gap+.096,d+.128,.124,border)
   B(k*(w*.5+.07),0,.68,.113,d+.127,start-.71,border)
   cover(u,0,gap,d)
  }
  at(0,0,0,()=>vault(w+.062,rise+.031,d-.012,shell,stone,7),start)
  B(0,0,start+rise,width+.016,d,height-start-rise,shell,stone)
  // Each voussoir spans the full reveal. The radial blocks replace two
  // independent stepped trims, keeping the soffit continuous in side views.
  for(let i=0;i<13;i++){
   const a=(i+.5)*PI/13,rx=w*.5+.038,ry=rise+.038
   const u=rx*sin(a),v=ry*cos(a),h=i===6?.207:.162
   B(rx*cos(a),0,start+ry*sin(a)-h*.5,hypot(u,v)*.242+.041,d+(i===6?.184:i%2?.136:.149),h,
     i%2?0xe6cfac:border,overheadSteel,atan2(-v,u))
  }
  for(let k of duo)at(0,d*k*.5,0,()=>{
   B(0,0,3.085,w*.946,.052,.202,faceStone)
   B(0,0,3.13,w*.843,.087,.127,shell)
   for(let y of [3.385,3.617,3.981])B(0,0,y,width+.061,.173,.082,border)
  })
  if(grill){
   for(let i=-5;i<=5;i++){
    let u=w*i/11
    B(u,0,.139,.043,.063,1.747+.872*sqrt(1-(u*2/w)**2),iron)
   }
   for(let y of [.192,.374,1.257,1.431,1.814])B(0,0,y,w,.073,.053,iron)
   B(0,0,height-.127,width+.087,d+.168,.174,border)
  }
 }
 for(let s of duo){
  // The waterfront view crosses a low bowed apron to the arch between
  // the towers. Only the street end of this return is roofed and gated.
  at(s*10.448,5.743,0,()=>arcade(1.613,.753,2.749,4.26,true))
  B(s*10.378,4.661,3.046,2.906,1.502,1.174,shell,stone)
  B(s*10.395,4.991,4.219,2.883,2.09,.098,cap)
  B(s*10.444,4.026,3.12,2.732,.236,.207,faceStone)
  B(s*10.444,4.06,4.207,2.812,.368,.159,border)
  for(const k of duo){
   B(s*10.427,4.964+k*1.016,4.304,2.831,.172,.183,shell)
   B(s*10.427,4.964+k*1.016,4.486,2.921,.217,.063,border)
  }
  B(s*11.655,4.588,.04,.421,1.821,3.976,shell,stone)
  B(s*11.655,4.066,.096,.499,.886,.592,base,stone)
  B(s*11.695,4.104,3.494,.61,.972,.196,faceStone)
  B(s*11.695,4.104,3.69,.683,1.055,.096,border)
  // Preserve the old ledge below the water. On the curve the projecting
  // cap, ashlar and diamond-cut bosses step out independently from it.
  B(s*11.656,-.282,-2.71,1.214,11.638,2.64,0x554c41,stone)
  B(s*11.935,-.631,-1.481,.821,10.844,1.495,0x625549,stone)
  B(s*13.002,5.624,-2.4,1.719,2.987,2.48,base,stone)
  B(s*12.112,-6.123,-2.4,.467,.747,2.475,base,stone)
  const edgeAt=t=>[s*(12.217+.557*(1-(2*t-1)**2)),t*10.996-6.601]
  for(let i=0;i<9;i++){
   const [x,z]=edgeAt(i/9),[u,v]=edgeAt((i+1)/9),w=hypot(u-x,v-z)
   at((u+x)*.5,(v+z)*.5,atan2(u-x,v-z)+s*H,()=>{
    for(const [d,y,z,h,c] of [[1.494,-.522,-.623,.595,faceStone],[.883,.066,-.337,.194,0xc9b190],
          [.862,.26,-.34,.393,0xd5bb99],[.887,.653,-.34,.12,0xc6aa85],[1.004,.773,-.354,.077,border]])
     B(0,z,y,w+.049,d,h,c,stone)
    B(0,.117,.277,.387,.061,.351,0xa98e70)
    B(0,.152,.295,.345,.09,.316,0xb89e7f)
    B(0,.211,.354,.223,.058,.204,0xe1c6a0,overheadSteel,PI/4)
    B(0,.242,.401,.108,.052,.109,0xc1a581,overheadSteel,PI/4)
    if(i%3===1)B(0,-.155,-1.48,.379,.388,.992,base,stone)
   })
  }
  // A square return at the campus end closes the narrow exposed tip.
  B(s*10.615,-6.327,-.458,3.274,.636,1.223,faceStone,stone)
  B(s*10.615,-6.586,.076,3.263,.159,.191,0xbca181,stone)
  B(s*10.624,-6.317,.762,3.329,.704,.087,border)
  B(s*10.59,-6.317,.298,3.178,.661,.048,0xac9276)
  pier(s*12.651,5.903,2.376,2.628,5.387)
  pier(s*12.756,8.741,2.228,2.979,4.992)
  at(s*12.651,5.903,s*H,()=>{
   // One pane keeps the fanlight and lower sash in the same lighting state.
   B(0,1.194,.868,1.346,.062,1.894,0x385263,pane,.491)
   at(0,1.239,0,()=>vault(1.366,.69,.085,shell,stone,7),2.078)
   for(let i=0;i<8;i++){
    const a=PI*i/8,b=PI*(i+1)/8
    overheadBar(.674*cos(a),1.258,2.074+.683*sin(a),.674*cos(b),1.258,2.074+.683*sin(b),.091,iron)
   }
   for(let j=-1;j<=1;j++)B(.324*j,1.236,.859,.043,.074,j?1.209:1.891,iron)
   for(const k of duo)B(k*.682,1.235,.846,.066,.097,1.258,iron)
   B(0,1.236,2.043,1.382,.073,.063,iron)
   B(0,1.232,.78,1.567,.247,.099,faceStone)
   B(0,1.235,2.937,1.901,.165,.134,faceStone)
   B(0,1.257,3.062,1.986,.184,.054,border)
  })
  endPavilion(s)
  // Each bay has an arch on each face and a continuous roof. The space
  // between the two arches is open along the curve as well as radial.
  for(let i=0;i<6;i++){
   const a=(i+.5)*PI/12
   for(let [r,w] of [[10.322,1.808],[13.136,1.988]]){
    at(...curve(s,r*cos(PI/24),a),-s*a,()=>{
     arcade(w,.434,r*sin(PI/24)*2+.064)
     if(r<12)return
     // The short recessed tablets and round bosses face the lake.
     for(let k=-1;k<=1;k++){
      B(1.111*k,-.231,3.726,.949,.088,.215,mortar)
      B(1.111*k,-.259,3.766,.837,.085,.138,shell)
     }
     for(const k of duo){
      B(k*1.402,-.238,3.017,.388,.147,.074,border)
      B(k*1.402,-.252,3.084,.231,.127,.217,faceStone,overheadSteel,PI/4)
      B(k*1.402,-.272,3.091,.214,.13,.203,border)
     }
    })
   }
   at(...curve(s,11.723,a),-s*a,()=>{
    B(0,0,3.124,3.521,2.89,1.13,shell,stone)
    B(0,0,3.044,.321,.305,.103,iron)
    B(0,0,2.973,.222,.221,.087,0xfff1c6,bulb)
    const [x,z]=dot(0,0)
    lamps.push([x,3.011,z,3.621])
   })
  }
  for(let i=0;i<18;i++){
   const a=(i+.5)*PI/36
   at(...curve(s,11.724,a),-s*a,()=>{
    // Shelf, upper cornice and retaining wall.
    for(let [off,y,d,h,col] of [[-.621,-2.442,4.198,2.413,base],[-.637,-.544,4.222,.133,mortar],[-.669,-.421,4.241,.406,faceStone],[-.689,-.034,4.271,.098,border],[0,4.215,3.54,.098,mortar],[0,4.31,3.612,.104,border],[0,4.398,3.277,.094,cap],[1.649,4.427,.206,.183,shell],[-1.649,4.427,.206,.183,shell]]){
     B(0,off,y,(11.724-off+d*.5)*.08734+.019,d,h,col,6)
    }
    const w=1.259
    for(let y of [.161,.274,.872,.993])B(0,-2.629,y,w+.04,.057,.04,iron)
    for(let j=-2;j<=2;j++)if(j||i%3!==1)B(j*w/5,-2.629,.142,.038,.043,.854,iron)
    if(i%3===1)for(const k of duo){
     B(0,-2.628,.544+k*.251,.514,.06,.034,iron)
     overheadBar(-.239,-2.619,.559+k*.237,.239,-2.619,.559-k*.237,.043,iron)
    }
    if(i===17)B(s*.629,-2.629,.08,.109,.103,1.05,iron)
    if(i%3===0)B(-s*.629,-2.629,.08,.109,.103,1.05,iron)
   })
  }
  for(let i=0;i<4;i++){
   const u=s*(8.251+3.322*(i%2)),v=20.389+3.573*floor(i/2)
   at(u,v,0,()=>{
    B(0,0,.078,1.913,1.907,.307,0x968672,stone)
    B(0,0,.377,1.797,1.786,.041,0x624635)
    for(let k of duo){
     B(.921*k,0,.086,.163,1.998,.411,0xb9aa92);B(0,.921*k,.086,1.705,.156,.411,0xb9aa92)
     B(.921*k,0,.488,.192,1.998,.049,border);B(0,.921*k,.488,1.733,.188,.049,border)
     for(let m of duo)B(k*.499,m*.461,.39,.06,.057,1.745,0x59402d)
     B(k*.474,0,2.069,.063,1.133,.074,0x785841)
     B(0,k*.451,2.064,1.128,.068,.062,0x68462a)
    }
    cover(0,0,1.977,1.977)
    tree(0,0,5.58+sin(s*33+i*8.73)*.473,.333+i*.016,{trunk:.557,crown:.686,clearance:.512})
   })
  }
 }
}


// The central medallion uses the same engraved mark as the stone at Gate 2.
// Build a small enamel atlas locally so the pavement keeps its pixel grain at walking height.
function jwCourtInscription(){
 const n=512,m=432,c=canvas(n,m),g=c.getContext('2d')
 g.fillStyle='#ad9273';g.fillRect(0,0,n,m)
 const tile=(x,z,w,d,tone)=>{
  g.fillStyle='#594537';g.fillRect(x,z,w,d)
  g.fillStyle=tone;g.fillRect(x+1,z+1,w-2,d-2)
  g.fillStyle='#ffdc9755';g.fillRect(x+1,z+1,w-2,1)
 }
 for(let i=0;i<8;i++)for(let k=0;k<7;k++){
  const q=(i*11+k*3+i*k)%6
  tile(64*i,k*62,64,62,['#aa9276','#ac8351','#ba9770','#93755b','#8b745c','#d1b78f'][q])
 }
 tile(123,93,266,214,'#655349')
 g.strokeStyle='#bd9970';g.lineWidth=2;g.strokeRect(128,98,256,204)
 // Outer ring and seal in one even-odd path so all the engraved gaps remain open.
 g.save()
 g.translate(256,199);g.scale(.154,-.154);g.translate(-688,-1306)
 g.beginPath()
 for(const ring of jwEastInlay){
  if(ring.some((n,i)=>!(i%2)&&n>1235))continue
  g.moveTo(ring[0],ring[1])
  for(let j=2;j<ring.length;j+=2)g.lineTo(ring[j],ring[j+1])
  g.closePath()
 }
 g.fillStyle='#ead19a';g.fill('evenodd')
 g.restore()
 g.textAlign='center';g.textBaseline='middle'
 g.font='bold 30px "KaiTi","STKaiti","Kaiti SC","SimSun",serif'
 g.fillStyle='#edd1a1'
 for(let [chars,x] of [['日月光华',357],['旦复旦兮',155]])for(let i=0;i<4;i++)g.fillText(chars[i],x,136+i*43)
 for(let j=0;j<3;j++){
  const x=169+87*j
  tile(x-40,356,80,41,'#735b47')
  for(let i=0;i<4;i++){
   g.fillStyle='#c6a77d';g.fillRect(x-28,363+i*8,i===3?42:55,2)
  }
 }
 for(let i of [0,1,2])for(let k of duo){
  tile(k<0?31:423,74+i*96,58,75,'#836852')
  g.strokeStyle='#c1a380';g.lineWidth=1
  g.strokeRect(k<0?35:427,78+i*96,50,67)
  for(let j=0;j<6;j++)g.fillRect((k<0?42:434)+j*7,87+i*96,1,46)
 }
 const t=new T.CanvasTexture(c);t.flipY=false;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4
 uni.tMainStone.value=t
}
