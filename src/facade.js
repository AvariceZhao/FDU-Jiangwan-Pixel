// Building details. Distinct profiles are assigned in the block where the
// building is placed. No postal photos or remote textures enter the scene.
const fired=11,stone=12,pantile=13,sash=14,curtain=15,screenWall=18,condenser=19,roofFelt=49
let glyphTable=new Map(),glyphCanvas=null
function letterSlot(ch,brush=false){
 const code=(brush?'b':'p')+ch
 if(glyphTable.has(code))return glyphTable.get(code)
 const n=glyphTable.size,row=floor(n/32)
 if(!glyphCanvas)glyphCanvas=canvas(2048,1024)
 if(row*64>=glyphCanvas.height){
  const page=canvas(2048,glyphCanvas.height+256)
  page.getContext('2d').drawImage(glyphCanvas,0,0)
  glyphCanvas=page
 }
 const g=glyphCanvas.getContext('2d'),x=n%32*64,z=floor(n/32)*64
 g.save()
 g.translate(x+32,z+32)
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic'
 g.font=brush?'bold 56px "KaiTi","STKaiti","Kaiti SC","Noto Serif CJK SC","SimSun",serif':'bold 53px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
 const m=g.measureText(ch)
 g.fillText(ch,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,57)
 g.restore()
 glyphTable.set(code,n)
 return n
}
// Lettering and the hand-drawn seals share one atlas. Upload only occupied
// rows, and only the coverage channel. Keep every stroke at 64 px per glyph.
function jwBakeLetters(){
 if(!glyphCanvas)return
 const w=glyphCanvas.width,h=ceil(glyphTable.size/32)*64
 const pixels=glyphCanvas.getContext('2d').getImageData(0,0,w,h).data
 const coverage=new Uint8Array(w*h)
 for(let i=0;i<coverage.length;i++)coverage[i]=pixels[i*4+3]
 const atlas=new T.DataTexture(coverage,w,h,T.RedFormat)
 atlas.magFilter=T.NearestFilter
 atlas.minFilter=T.LinearMipmapLinearFilter
 atlas.generateMipmaps=true
 atlas.needsUpdate=true
 uni.tLetters.value?.dispose()
 uni.tLetters.value=atlas
 glyphCanvas.width=glyphCanvas.height=1
 glyphCanvas=null
}
// Position is the centre of a line. Each character is a separate, shallow
// panel, allowing upright vertical inscriptions on a pillar or a wall.
function lettering(x,z,y,text,length,size,c=milk,vertical=false,lit=false,brush=false){
 let chars=Array.from(text)
 chars.forEach((ch,i)=>{
  if(ch===' ')return
  let u=(i+.5-chars.length*.5)*length/chars.length,n=letterSlot(ch,brush)
  if(n<0)return
  B(x+(vertical?0:u),z,y-(vertical?u:0)-size*.5,size,.036,size,c,lit?17:16,n)
 })
}
function lineOf(n,width,action){
 let step=width/n
 for(let i=0;i<n;i++)action((i+.5-n*.5)*step,step,i)
}
function terrace(w,d,y,parapet=0xe9e2d0,deck=0x929596,lift=0,surface=roof){
 B(0,0,y-.19,w+.46,d+.46,.34,parapet,6)
 B(0,0,y+.15,w-.58,d-.58,.13,deck,surface)
 edges(w,d,(l,i)=>B(0,-.13,y+.12,l,.43,.69,parapet,6))
 if(lift&&min(w,d)>5){
  at((w*.31)*Math.sign(lift),-d*.19,0,()=>{
   let a=min(7,w*.22),b=min(4.8,d*.46)
   B(0,0,y+.27,a,b,2.22,parapet,stone)
   B(0,b/2+.017,y+.69,a*.72,.14,1.24,ink,screenWall)
   B(0,0,y+2.46,a+.31,b+.42,.25,tint(parapet,1.12),5)
  })
 }
}
function steps(w,depth,h,count=6,col=0xc9c3b8){
 let u=depth/count
 for(let j=0;j<count;j++){
  let t=h*(1-j/count)
  B(0,(j+.5)*u,0,w,u+.02,t,tint(col,1-.029*(j%2)),stone)
 }
}
function solarTubes(w,n=4){
 lineOf(n,w,(x,step)=>{
  B(x,0,0,step*.91,2.8,.55,0x717c89,6)
  for(let i=0;i<3;i++)B(x,.82-.88*i,.53+.26*i,step*.87,.86,.27,[0x42789b,0x5391a8,0x376b88][i],5)
  B(x,-1.49,1.07,step*.92,.64,.72,0xe8e3d8,6)
 })
}
function verticalPiers(w,n,y,h,b,d,c,kind=stone){
 for(let j=0;j<=n;j++)B(w*(j/n-.5),0,y,b,d,h,c,kind)
}
// A stepped arch in a plane. The upper surface closes flush against the spandrel.
function vault(w,h,depth,c,k=stone,n=7){
 for(let i=0;i<n;i++){
  let a=w*.5*(1-sqrt(1-((i+.5)/n)**2))
  for(let s of duo)B(s*(w-a)*.5,0,h*i/n,a+.012,depth,h/n+.012,c,k)
 }
}
function archTrim(w,r,band,d,c,kind=stone,segments=11){
 const a=w/2
 for(let i=0;i<segments;i++){
  let t=(i+.5)/segments
  let inner=a*sqrt(max(0,1-((t*(r+band))/r)**2)),outer=(a+band)*sqrt(max(0,1-(i/segments)**2))
  for(let s of duo)B(s*(outer+inner)*.5,0,(r+band)*i/segments,outer-inner+.033,d,(r+band)/segments+.019,c,kind)
 }
}
function gateGlass(w,h,d=.39,c=0x355566,frame=0x999e98,n=4){
 B(0,0,0,w,d,h,c,curtain,.796)
 B(0,d*.5,h*.78,w,.12,.16,frame)
 for(let i=0;i<=n;i++)B((i/n-.5)*w,d*.5,0,.108,.128,h,frame)
 for(let s of duo)B(s*.235,d*.5+.093,h*.32,.062,.13,h*.3,0xe0d2ac,6)
}
function wallSign(x,z,y,txt,span,h,paint=0x6a3528,letter=milk,glow=true){
 B(x,z,y,span,.38,h,paint,6)
 lettering(x,z+.21,y+h*.5,txt,span*.90,min(h*1.04,span/txt.length),letter,false,glow)
}
function frieze(w,d,y,h,c,kind=fired){
 edges(w,d,l=>B(0,.08,y,l+.34,.28,h,c,kind))
}
function acUnits(x,z,y,n,f=3.6){
 for(let i=0;i<n;i++)B(x,z,y+i*f,1.29,.61,.87,0xf2eee2,condenser)
}
function glazedBay(w,h,n,c=0x3c6676,trim=0xb3bbb7,floors=1){
 B(0,.061,0,w,.35,h,c,curtain,.25)
 verticalPiers(w,n,0,h,.16,.66,trim)
 for(let j=1;j<floors;j++)B(0,.28,h*j/floors-.27,w,.13,.5,trim)
}
// Triangular gable that reads clearly against a roof even from a walking camera.
function gable(w,d,y,h,c,edge,ridge,steps=8){
 let dz=h/steps
 for(let i=0;i<steps;i++){
  let a=w*(1-(i+.31)/steps)
  B(0,0,y+i*dz,a,d,dz+.022,c,fired)
  for(let s of duo)B(s*a*.5,0,y+i*dz,w/(2*steps)+.52,d+1.34,dz+.32,edge,pantile,1)
 }
 B(0,0,y+h,1.22,d+1.65,.58,ridge,5)
}
