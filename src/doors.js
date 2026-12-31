// One dynamic draw for pairs of leaves at walkable entrances. Offset in the
// local wall plane so even the splayed teaching wings use the same mechanism.
function jwPairOfDoors(x,z,y,opening,height,coat=0x3e5661){
 const list=current.entries??=[],data=current.entryBlocks??=[]
 const [u,v]=dot(x,z),dx=aa,dz=-bb,a=A
 const r=opening*.5,w=r-.013,h=height-.035
 let foyer={x:u,z:v,y:Y+y,dx,dz,height,leaves:[],last:-1}
 list.push(foyer)
 const edge=0x30343c,sill=0x645041
 const isLibrary=part===by.library.num,isA=part===by.teachA.num
 const paint=isLibrary?0x854843:isA?0x35424e:coat
 for(const sign of duo){
  let start=data.length/11,base=boxes.length
  at(x+sign*r*.5,z,0,()=>{
   B(0,0,.032,w,.062,h-.032,paint,76,isLibrary?.16:isA?.66:.41)
   for(let s of duo){
    B((w-.046)*.5*s,0,.018,.055,.085,h-.021,edge,6)
    B(0,0,s===1?h-.104:.014,w,.089,s===1?.093:.132,s===1?edge:sill,6)
    const pos=sign*(.108-r*.5)
    B(pos,.11*s,.806,.031,.029,.831,0xc29a62,74)
    for(let y of [.846,1.586])B(pos,.072*s,y,.034,.085,.031,0x7e715b)
    B(.069*sign,.034*s,1.226,w-.248,.008,.049,0xe6d4b2,6)
    B(.069*sign,.034*s,1.289,w-.248,.009,.013,0xd7ccaa,6)
    for(let j=0;j<4;j++)B((.184+j*.031-r*.5)*sign,.036*s,1.487,.028,.009,.107,0xa53933,6)
    B(sign*(.217-r*.5),.042*s,1.526,.063,.006,.014,0xfff1d6)
    B(sign*(.218-r*.5),.042*s,1.501,.014,.006,.054,0xfff1d6)
   }
   B(0,0,h*.754,w,.078,.047,edge,6)
  },y)
  data.push(...boxes.splice(base))
  foyer.leaves.push({start,end:data.length/11,sign,open:r+.012})
 }
}
function jwEntrySetup(){
 if(!current.entryBlocks?.length)return
 let mesh=current.entryBatch=blocksMesh(current.entryBlocks)
 mesh.layers.set(1);world.add(mesh)
 current.closedEntries=mesh.instanceMatrix.array.slice()
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.frustumCulled=true
 mesh.computeBoundingSphere();mesh.boundingSphere.radius+=2
 current.entryBlocks=null
}
function jwMoveEntries(){
 const gate=current.guestGate
 if(gate)jwGuestFold(gate)
 if(!current.entryBatch)return
 const m=current.entryBatch,positions=m.instanceMatrix.array,base=current.closedEntries
 const eye=walkState&&!walkState.skyLook?walkCam.position:null
 let changed=false
 for(const q of current.entries){
  let slide=0
  if(eye&&eye.y>=q.y-.77&&eye.y<q.y+q.height+1.3){
   const dx=eye.x-q.x,dz=eye.z-q.z
   let r=hypot(dx,dz)
   if(walkState.third&&!walkState.shot)r=min(r,hypot(walkState.x-q.x,walkState.z-q.z))
   slide=ease(clamp((4.48-r)/2.476,0,1))
  }
  if(abs(slide-q.last)<.00004)continue
  q.last=slide;changed=true
  for(let l of q.leaves){
   const d=l.open*slide*l.sign
   for(let j=l.start*16+12;j<l.end*16;j+=16){
    positions[j]=base[j]+q.dx*d;positions[j+2]=base[j+2]+q.dz*d
   }
  }
 }
 if(changed)m.instanceMatrix.needsUpdate=true
}
