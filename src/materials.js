// A compact baked footprint for the pavement and low walls. Ground lights are
// continuous across tile seams while windows and lamp heads have their own colour.
function makeLightField(){
 const size=mobile?896:1536,scale=size/1536,values=new Uint8Array(size*size)
 function glow(x,z,r,power){
  x=(x-96)*scale-.5;z=(z+96)*scale-.5;r*=scale
  const diameter=r*r
  for(let j=max(0,floor(z-r));j<min(size,ceil(z+r));j++){
   for(let i=max(0,floor(x-r));i<min(size,ceil(x+r));i++){
    const t=1-((i-x)*(i-x)+(j-z)*(j-z))/diameter
    if(t<=0)continue
    const k=i+j*size
    values[k]+=min(255-values[k],round(power*t*t*(1-values[k]/298)))
   }
  }
 }
 for(let [x,y,z,s=8] of lamps){
  if(y>11||s<1.48)continue
  glow(x,z,clamp(1.22*s,3.22,10.8),clamp(15*s,52,164))
 }
 // Entrance washes. The glass lobby and area at the bottom of the stairs
 // are lit as well as the canopy. Small lanterns sit on the bridge piers.
 for(let l of [
  [841.96,682.2,8.6,226],[847.9,684.2,7.4,106],[705.889,741.15,8.3,215],
  [705.4,735.28,6.08,94],[1118.89,353.21,5.83,147],[1121.93,347.96,6.49,191],
  [1123,352.4,4.12,126],[1121.086,341.592,5.43,144],[1116.21,354.4,3.62,95],
  [1337.78,479.53,5.07,82],[1143.77,366.07,7.26,151],
  [960,628.13,8.2,181],[874.67,614.92,7.76,156],[921.32,354.41,6.25,97],
  [790.68,669.57,8.8,153],[366.04,876.75,4.66,134],[914.57,643.12,7.56,74]
 ])glow(...l)
 for(let d of current.entries||[])glow(d.x,d.z,7.97,199)
 const t=new T.DataTexture(values,size,size,T.RedFormat,T.UnsignedByteType)
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true
 uni.tLampField.value=t
 makeFloorField()
}
// One channel shared by all covered floors. Each square carries its own
// origin, height and extent. No second camera or per-piece shadow meshes.
const jwFloorSlices=[
 // x,z,deck,extent in metres. The first 16 use four rows of 2×2 cells.
 // The wider landings share a square with the ends of the atrium.
 [820,673,1.742,44],[814,671,6.246,36],[813,671,10.75,36],
 [774,655,1.742,32],[777,656,6.246,34],[779,656,10.75,39],
 [1139,344,.138,40],[1137,341,5.019,29],[1137,341,8.987,29],[1137,341,12.957,29],
 [981,625.5,.534,54],[991,636,.844,29],[993,635,4.903,26],
 [889,351,.476,59],[887,352,4.706,52],[887,352,8.936,52],
 // Last three values place each remaining square in the 12×12 atlas.
 // Sports centre, Law School, lecture hall and reading gallery.
 [715,898,.164,92,8,0,4],[715,898,7.913,92,8,4,4],[712,892,4.033,72,8,8,4],
 [873,614,3.746,29,0,8,2],[873,614,7.676,26,2,8,2],[873,614,11.61,26,4,8,2],
 [751,641,1.742,42,6,8,2],[988,637,.689,28,0,10,2],
 // Street-level dining, shops, community and residence entrances.
 [907,303,.121,30,2,10,2],[706,745,.693,16,4,10,1],[1227,487,.217,14,5,10,1],
 [362,881,.38,11,4,11,1],[411,951,.328,16,5,11,1]
].map(([x,z,y,span,u,v,n],i)=>({x,z,y,span,u:u??2*(i%4),v:v??2*Math.floor(i/4),n:n??2}))
function jwFloorSlice(x,z,y,w,d,c,s){
 const dx=(abs(c)*w+abs(s)*d)*.5,dz=(abs(s)*w+abs(c)*d)*.5
 for(let i=0;i<jwFloorSlices.length;i++){
  const p=jwFloorSlices[i]
  if(abs(p.y-y)<.024&&abs(p.x-x)+dx<p.span*.5-.26&&abs(p.z-z)+dz<p.span*.5-.26)return i+1
 }
 return 0
}
// Use the oriented footprint of the posts, cases and furniture already
// in the walk grid. Shadows stay put even when their caster leaves the view.
function jwFloorStamp(pixels,size,dst,side,x,z,y,scale,o){
 const lift=max(0,o.base-y),rise=min(1,o.top-y)
 const r=.17+.186*rise+.18*lift,rr=1/(r*r)
 const strength=225*(.38+.62*min(1,rise*1.7))*(1.-lift*.98)*min(1,.45+(o.w+o.d)*2.36)
 const wx=abs(o.c)*o.w+abs(o.s)*o.d+r,wz=abs(o.s)*o.w+abs(o.c)*o.d+r
 const cx=o.x-x,cz=o.z-z,step=1/scale
 const a=max(0,floor((cx-wx)*scale)),b=min(side,ceil((cx+wx)*scale))
 const i=max(0,floor((cz-wz)*scale)),j=min(side,ceil((cz+wz)*scale))
 // Tight spans for rotated walls avoid sweeping their whole bounding box.
 const clip=b-a>12&&abs(o.c)>.001&&abs(o.s)>.001
 const u=clip?o.s/o.c:0,v=clip?-o.c/o.s:0
 const ex=clip?(o.w+r)/abs(o.c):0,ez=clip?(o.d+r)/abs(o.s):0
 for(let row=i;row<j;row++){
  const dz=(row+.5)*step-cz,off=dst+row*size
  let first=a,last=b
  if(clip){
   first=max(a,floor((cx+max(u*dz-ex,v*dz-ez))*scale))
   last=min(b,ceil((cx+min(u*dz+ex,v*dz+ez))*scale))
  }
  for(let col=first;col<last;col++){
   const dx=(col+.5)*step-cx
   const along=max(0,abs(dx*o.c-dz*o.s)-o.w),across=max(0,abs(dx*o.s+dz*o.c)-o.d)
   const fall=1-(along*along+across*across)*rr
   if(fall>0)pixels[off+col]=max(pixels[off+col],fall*fall*strength)
  }
 }
}
function makeFloorField(){
 const cell=mobile?84:132,size=cell*12,pixels=new Uint8Array(size*size)
 const tex=new T.DataTexture(pixels,size,size,T.RedFormat,T.UnsignedByteType)
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 uni.tFloor.value=tex
 const seen=new Set()
 for(let id=0;id<jwFloorSlices.length;id++){
  const {x,z,y,span,u:col,v:row,n}=jwFloorSlices[id],left=x-span*.5,back=z-span*.5
  const side=cell*n,dst=(col+row*size)*cell,scale=side/span
  seen.clear()
  for(let u=floor(left/10);u<=floor((left+span)/10);u++){
   for(let v=floor(back/10);v<=floor((back+span)/10);v++){
    const list=current.walkCells.get(u+v*4096)
    if(!list)continue
    for(const o of list){
     if(o.top<y+.049||o.base>y+.82||o.w+o.d<.093||seen.has(o))continue
     seen.add(o)
     jwFloorStamp(pixels,size,dst,side,left,back,y,scale,o)
    }
   }
  }
 }
}
// Keep the notches and gaps in a leaf cluster in the same place for the
// main view and its projected shadow. No world-space noise or time offset.
function jwLeafMaskGL(){return `
vec3 leafMask(float k,float v){
 vec2 p=st*max(vec2(2.),floor(panelSize*(k==1.?6.26:4.3)+.5));
 vec2 coarse=st*max(vec2(1.),floor(panelSize*2.03+.45));
#ifdef JW_LEAF_CAST
 const float fade=1.;
#else
 vec2 dx=fwidth(p);
 float fade=1.-smoothstep(.21,1.85,max(dx.x,dx.y));
#endif
 float leaf=hash(floor(p)+floor(v*81.));
 float chunk=hash(floor(coarse)+floor(v*17.)+.1);
 vec2 side=abs(st-.5)*2.;
 float rim=.835*max(side.x,side.y)+.389*min(side.x,side.y);
 float flush=k==1.&&v>=.24?(quarter<.5?1.:quarter>1.5?.79:0.):0.;
 float cut=k==1.?.972-.053*flush:1.091;
 if(k==1.&&fade>.17&&chunk+leaf*.67<(.045+.268*smoothstep(.24,1.,rim)+.118*flush)*fade)discard;
 if(fade>.09&&rim>cut+(leaf-.46)*.219+(chunk-.5)*.232+.177*(1.-fade))discard;
 return vec3(leaf,chunk,fade);
}`}

function jwMaterialGL(){return `
uniform sampler2D tLampField;
uniform sampler2D tFloor;
uniform vec3 floorXY[${jwFloorSlices.length}];
#ifndef LANDING
${jwLeafMaskGL()}
// Hard little clusters of 10-25 cm pixels break up the outline of a crown.
// Indexing by the face makes the pattern stay put when the viewer moves.
vec3 canopyInk(vec3 c,vec3 n,float k,float v,float top){
 vec3 mask=leafMask(k,v);
 float leaf=mask.x,chunk=mask.y,fade=mask.z;
 vec2 coarse=st*max(vec2(1.),floor(panelSize*2.03+.45));
 float chips=step(.61,leaf)*.075-step(.763,chunk)*.107;
 float contour=1.-smoothstep(.086,.82,length(fwidth(coarse)));
 float level=.872+.21*top+.117*floor(st.y*4.001)*.25-.055*step(.19,-n.y);
 c*=level+contour*(chunk-.51)*.177+fade*((leaf-.57)*.192+chips);
 c+=vec3(.081,.080,.017)*step(.847,leaf)*step(.415,chunk)*fade;
 return c;
}
// Roof and tree silhouettes in glass share a horizon. Small interruptions in
// the casements, curtains and blinds make adjacent windows catch different light.
void jwPane(inout vec3 c,inout float win,vec3 n,vec2 cell,float grain,float visible,float mask){
 vec3 toEye=normalize(cameraPosition-wp);
 float level=abs(dot(toEye,n));
 vec3 ray=reflect(-toEye,n);
 float refHeight=floor(ray.y*25.)/25.;
 float horizontal=dot(wp.xz,vec2(-n.z,n.x));
 float skyline=horizontal+dot(ray.xz,vec2(-n.z,n.x))*14.;
 float tower=hash(vec2(floor(skyline/5.4),190.));
 float twigs=hash(vec2(floor(skyline*1.49),224.));
 float roofline=step(refHeight,.11*tower+.054*twigs-.047)*(1.-smoothstep(7.,15.,wp.y));
 float edge=min(min(cell.x,cell.y),min(1.-cell.x,1.-cell.y));
 float lift=smoothstep(.036,.132,edge);
 float dist=distance(cameraPosition,wp);
 float close=visible*(1.-smoothstep(46.,144.,dist));
 float blinds=step(.618,grain)*(1.-smoothstep(.33,.42,abs(cell.x-.5)));
 float linen=step(.61,cell.y)*step(.81,grain);
 vec3 body=mix(c,c.g*vec3(.84,.989,1.055),.34);
 body*=.75+.09*lift+.23*grain-.094*roofline;
 vec3 air=vec3(.63,.804,.939)*(.62+.43*smoothstep(.0,.5,refHeight));
 vec3 glint=mix(air,vec3(.187,.283,.239),roofline);
 float f=clamp(.18+.29*(1.-level)+.17*refHeight,.11,.49);
 vec3 glass=mix(body,glint,f);
 float cloth=close*(.105*blinds+.186*linen);
 float div=hash(floor(cell*vec2(13.,9.))+.134)*.048;
 glass+=vec3(.99,.956,.818)*cloth*(.81+div);
 glass+=close*(.034*step(.85,cell.y)-.045*step(edge,.082));
 glass+=step(.69,grain)*step(.072,cell.y)*step(cell.y,.16)*vec3(.073,.049,.061)*close;
 glass+=vec3(.13,.172,.216)*step(.921,fract((cell.x+cell.y*.67)*.46+grain))*.405*close;
 c=mix(c,glass,mask);
 float occlude=.85+.05*step(.17,cell.y)+.1*step(.41,cell.y);
 win*=occlude-.163*linen-.087*blinds;
}
float metalFlute(float r){
 return .71+.14*step(.087,r)+.29*step(.19,r)-.206*step(.355,r)-.246*step(.708,r)+.183*step(.867,r);
}
#endif
`}


