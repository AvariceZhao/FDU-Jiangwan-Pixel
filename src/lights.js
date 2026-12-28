// Small animated parts live in a separate instanced batch; the static shadow atlas is reused.
let dialBatch,dialMinute=-1,moving,lamplight,halllight,dynamicBoxes=[],actors=[],lightTexture
function lightMap(){
 if(lightTexture)return lightTexture
 let c=canvas(96),g=c.getContext('2d'),b=g.createRadialGradient(48,48,0,48,48,48)
 b.addColorStop(0,'rgba(255,239,167,1)');b.addColorStop(.16,'rgba(255,201,91,.88)')
 b.addColorStop(.47,'rgba(255,171,59,.41)');b.addColorStop(.83,'rgba(237,133,53,.09)');b.addColorStop(1,'rgba(243,148,61,0)')
 g.fillStyle=b;g.fillRect(0,0,96,96);lightTexture=new T.CanvasTexture(c);return lightTexture
}
function lamplights(){
 let tex=lightMap(),lights=[...lamps]
 let m=()=>new T.MeshBasicMaterial({map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})
 lamplight=new T.InstancedMesh(new T.PlaneGeometry(),m(),lights.length);halllight=new T.InstancedMesh(new T.PlaneGeometry(),m(),lights.length)
 for(let obj of [lamplight,halllight]){obj.layers.set(1);obj.frustumCulled=false;world.add(obj)}
 lights.forEach(([x,y,z,size=10],i)=>{
  halllight.setMatrixAt(i,mat4.makeRotationX(-H).scale(V(size*1.69,size*1.69,1)).setPosition(x,.32,z))
 })
 lamplight.userData.list=lights
}
function lightUpdate(cam){
 let k=uni.night.value
 if(dialBatch&&floor(minutes)!==dialMinute){
  dialMinute=floor(minutes)
  let j=0
  for(let [x,z,y,r,a,paint,relief] of dials)for(let i=0;i<2;i++){
   let t=(i?dialMinute/720:dialMinute/60)*TAU,co=cos(a),si=sin(a)
   if(relief){
    // One dark hand against a thin warm edge. Keep the shaft, counterweight and
    // tapered tip on separate planes so they still read when both hands align.
    const ct=cos(t),st=sin(t)
    const tip=i?.613:.766,base=i?.093:.065
    for(let m=0;m<6;m++){
     const body=m%3,outline=m<3
     const dist=r*(body===0?tip*.392:body===1?tip*.872:-.144),thick=.017
     const w=r*((body===0?base:body===1?.031:.093)+(outline?.034:0))
     const len=r*((body===0?tip*.824:body===1?tip*.264:.154)+(outline?.017:0))
     const dx=st*dist,dz=(i?0:.038)+(outline?0:.018)
     mat4.set(co*ct*w,co*st*len,si*thick,x+co*dx+si*dz,-st*w,ct*len,0,y+ct*dist,-si*ct*w,-si*st*len,co*thick,z-si*dx+co*dz,0,0,0,1)
     dialBatch.setMatrixAt(j++,mat4)
    }
    continue
   }
   for(let m=0;m<6;m++){
    let l=(m+1)*r*(i?.088:.125),u=l*sin(t),v=l*cos(t),h=r*(i?.213:.153)
    mat4.set(h*co,0,.23*si,x+co*u,0,h,0,y+v,-h*si,0,.23*co,z-si*u,0,0,0,1)
    dialBatch.setMatrixAt(j++,mat4)
   }
  }
  dialBatch.instanceMatrix.needsUpdate=true
 }
 if(!lamplight)return
 lamplight.visible=halllight.visible=k>.03
 if(k<.03)return
 lamplight.material.opacity=.38*k;halllight.material.opacity=.32*k
 // Every glow faces the same camera. Compute its rotation once, then
 // scale the first two matrix columns by each light's apparent size.
 const data=lamplight.userData,factor=walkState?.66:clamp((camera.top-camera.bottom)/570,.82,2.1)
 const q=cam.quaternion
 if(data.factor===factor&&Object.is(data.qx,q.x)&&Object.is(data.qy,q.y)&&Object.is(data.qz,q.z)&&Object.is(data.qw,q.w))return
 data.factor=factor;data.qx=q.x;data.qy=q.y;data.qz=q.z;data.qw=q.w
 const basis=mat4.makeRotationFromQuaternion(cam.quaternion).elements,out=lamplight.instanceMatrix.array
 for(let i=0,j=0;i<data.list.length;i++,j+=16){
  const row=data.list[i],m=(row[3]===undefined?10:row[3])*factor
  out[j]=basis[0]*m;out[j+1]=basis[1]*m;out[j+2]=basis[2]*m;out[j+3]=basis[3]*m
  out[j+4]=basis[4]*m;out[j+5]=basis[5]*m;out[j+6]=basis[6]*m;out[j+7]=basis[7]*m
  out[j+8]=basis[8];out[j+9]=basis[9];out[j+10]=basis[10];out[j+11]=0
  out[j+12]=row[0];out[j+13]=row[1];out[j+14]=row[2];out[j+15]=1
 }
 lamplight.instanceMatrix.needsUpdate=true
}
