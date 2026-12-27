const drawings={
 step:'<circle cx="13" cy="4" r="2"/><path d="m5 12 3-3 4-1 3 4 4 1M12 8l-2 6 4 3 2 5m-6-8-2 4-4 3"/>',
 student:'<circle cx="12" cy="5" r="3"/><path d="M5 18v-4q0-4 4-4h6q4 0 4 4v4M9 10v12h6V10M9 16h6"/>',
 target:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/><circle cx="12" cy="12" r="3.4"/>',
 link:'<path d="M9 16H7a5 5 0 1 1 0-10h2m6 0h2a5 5 0 1 1 0 10h-2M8 11h8" transform="rotate(-40 12 12)"/>',
 route:'<circle cx="5" cy="18" r="2.7"/><circle cx="18" cy="5" r="2.7"/><path d="M8 18h9.2c4.4 0 4.4-6 0-6H7C2.5 12 2.5 5 7 5h8"/>',
 house:'<path d="M3 21h18M5 21V4l10-2v19m1-13 4 2v11M8 7h1m2-1h1m-4 5h1m2-1h1M8 15h1m2-1h1M9 21v-3h2v3"/>',
 list:'<path d="M3 20h18M4 20V7l8-4 8 4v13M2 7h20M7 10h10M7 13h10M7 16h6"/>',
 gate:'<path d="M2 5h20M6 3h12M4 21V6m16 15V6M8 21V9h8v12M2 21h5m10 0h5M4 16a2 2 0 0 1 4 0m8 0a2 2 0 0 1 4 0M8 14a4 4 0 0 1 8 0"/>',
 full:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',
 shrink:'<path d="M3 9h6V4m6 0v5h6M3 15h6v5m6 0v-5h6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',down:'<path d="m6 9 6 6 6-6"/>',
 move:'<path d="M2 12h20M12 2v20M9 5l3-3 3 3m0 14-3 3-3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
 home:'<path d="m2.5 11 9.5-8 9.5 8M5 10v10h5v-6h4v6h5V10"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 3-3 2.6-3 5m0 3v.1"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 x:'<path d="M6 6l12 12M6 18 18 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 back:'<path d="M20 12H4m6 6-6-6 6-6"/>',
 swap:'<path d="M7 21V3L3 7m14-4v18l4-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 pin:'<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 stop:'<path stroke-width="3.8" d="M8 5v14M16 5v14"/>',
 play:'<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',redo:'<path d="M4 12a8 8 0 1 0 2.5-5.9L4 9m0-5v5h5"/>',
 expand:'<path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>',
 rise:'<path d="M2 16h20M5 20h14M6.7 13.3a5.5 5.5 0 0 1 10.6 0M12 2v4m-3-1 3-3 3 3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7M18.3 5.7 20 4"/>',
 set:'<path d="M2 16h20M5 20h14M6.5 14v-.4a5.5 5.5 0 1 1 11 0v.4M12 1v4m-3-2 3 3 3-3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',
 moon:'<path d="M20.3 15.8a8.8 8.8 0 1 1-12-12A8.9 8.9 0 0 0 20.3 15.8ZM16 3v6m-3-3h6m2 4v2m-1-1h2"/>',
 weather:'<path d="M6 12a5 5 0 1 1 9-4M8 3V1m-5 3-1-1m1 6H1m15-5 2-1"/><path d="M8 20a3.6 3.6 0 0 1-.6-7.1A5.3 5.3 0 0 1 17.7 12 4 4 0 1 1 18 20Z"/>',
 cloud:'<path d="M6 18a4.4 4.4 0 0 1-.55-8.77A6.8 6.8 0 0 1 18.75 10a4.1 4.1 0 0 1-.85 8Z"/>',
 rain:'<path d="M12 2v2M2 13a10 9 0 0 1 20 0c-3-2.6-5-2.6-7.2-.1q-2.8-3-5.7 0Q6 9.4 2 13Zm10-9c-2.1 2-3 4-3 8m3-8c2 2 3 4 3 8m-3 0v7a2.4 2.4 0 0 0 4.8 0"/>',
 drop:'<path d="M5 14c0-4 7-12 7-12s7 8 7 12a7 7 0 0 1-14 0Z"/>',
 fog:'<path d="M4 5h12M2 10h8m4 0h7m-14 5h15M4 20h10m4 0h2"/>',
 snow:'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3.6 10.4l4-1.2-.71-4.1M17 19l-.6-4.1 4-1.24M3.5 13.7l4.1 1.1L7 19m10-14-.6 4.1 4 1.24"/>',
 petal:'<g stroke="none" fill="#f28f9b"><circle cx="12" cy="6" r="4.6"/><circle cx="5.9" cy="10" r="4.52"/><circle cx="8.38" cy="17.15" r="4.6"/><circle cx="15.76" cy="17.15" r="4.6"/><circle cx="18.1" cy="10" r="4.52"/><circle cx="12" cy="12" r="2.5" fill="#ffdc64"/></g>',
 leaf:'<path stroke="none" fill="#4c9764" d="M2 21C7 17 3 9 13 6q7-2 8-5 2 18-11 18 4-3 6-9-4 6-14 11"/>',
 maple:'<path stroke="none" fill="#d9792c" d="M11 20v-4L1 13l4-1-3-6 6 3-1-5 3 2 2-6 2 6 3-2-1 5 6-3-3 6 4 1-10 3v4Z"/>',
}
const ico=(n,s=18)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(drawings[n]||'')+'</svg>'
function inkIcons(root=document){root.querySelectorAll('i[data-i]').forEach(e=>{e.innerHTML=ico(e.dataset.i);e.removeAttribute('data-i')})}
function art(name){return '<canvas class="miniArt" data-art="'+name+'"></canvas>'}
function artAll(root=document){root.querySelectorAll('canvas[data-art]').forEach(c=>drawPixel(c,c.dataset.art))}

// Tiny 34 x 24 souvenirs are drawn in their own pixel grid, including the mast on the clock tower.

Object.assign(drawings,{
 minus:'<path d="M4 12h16"/>',chev:'<path d="m8 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m8 16 3-6 5-2-2 5Z"/>',
 rotate:'<path d="M4 10V4m0 6h6m-6 0A8.5 8.5 0 1 1 5.5 17"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
 map:'<path d="M2 5 9 3l6 3 7-2v15l-7 2-6-3-7 2ZM9 3v15m6-12v15"/>',
 walkIn:'<path d="M13 20h7V4h-7M2 12h13M9 6l6 6-6 6"/>',
 direction:'<path d="m3 11 18-8-8 18-2-8Z"/>',
 closeEye:'<path d="M3 3l18 18M10 5c5-1 10 3 12 7l-3 4M5 7l-3 5c4 6 8 8 14 6m-6-8a3 3 0 0 0 4 4"/>',
 dot:'<circle cx="12" cy="12" r="6" fill="currentColor" />',
 save:'<path d="M12 2v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 paw:'<path d="M12 11q3 0 5 4t-4 5h-2q-6 0-4-5t5-4Z"/><ellipse cx="8" cy="6" rx="2" ry="3"/><ellipse cx="16" cy="6" rx="2" ry="3"/><ellipse cx="3" cy="11" rx="1.5" ry="2"/><ellipse cx="21" cy="11" rx="1.5" ry="2"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.4"/><path d="m4 19 6-6 2 2 4-5 5 5"/>',
 heart:'<path d="M12 21 3 12A5.5 5.5 0 1 1 12 5a5.5 5.5 0 1 1 9 7Z"/>'
})
function drawPixel(el,id){
 el.width=36;el.height=26
 const g=el.getContext('2d')
 const b=(x,y,w,h,c)=>{g.fillStyle='#'+c;g.fillRect(x,y,w,h)}
 const C='ffecbe',G='f7b757',S='d98c48',O='824733',Dk='243d5c',R='af4e36',V='498052',Wc='fff7db',Q='4f90ad',L='91d4e9',Bz='426880',K='41623d'
 const tree=(x,y,h=6,c=V)=>{b(x,y-h,1,h,O);b(x-2,y-h,5,h-3,c);b(x-1,y-h-1,3,2,'93bd40');b(x-2,y-h+1,2,2,'6daa41');b(x+1,y-4,2,1,K)}
 const foot=()=>{b(2,22,32,1,K);b(3,21,30,1,'a8bd44');b(6,23,24,1,'618d54');b(12,22,12,1,'cc8d60');b(11,23,14,1,'efc786');b(10,24,16,1,O)}
 const top=(x,y,w)=>{b(x,y,w,1,O);b(x,y-1,w,1,Wc);b(x+1,y-2,w-2,1,Bz)}
 function tower(x,y,w,dy){
  b(x,y,w,dy,S);b(x+1,y,w-2,dy,C);b(x+1,y,1,dy,Wc);b(x+w-2,y,1,dy,G)
  b(x-1,y-1,w+2,1,O);b(x-1,y-2,w+2,1,C);b(x+1,y-3,w-2,1,Bz)
  b(x+1,y+1,w-2,1,S);b(x+floor(w/2),y,1,2,Dk)
  b(x-1,y+3,w+2,1,G);b(x+2,y+4,w-4,dy-6,Dk)
  b(x+2,y+4,1,dy-7,Q)
  b(x,y+dy-2,w,2,O)
 }
 foot()
 if(id==='gate1'||id==='brand'||id.startsWith('gate')){
  b(2,16,32,5,G);b(3,17,30,4,C);b(3,20,30,1,O)
  b(11,12,14,10,'a0d9dc');b(13,13,10,8,'daead8')
  for(let j=11;j<=24;j+=2)b(j,round(13+(j-17)**2*.076),1,round(9-(j-17)**2*.076),Dk)
  for(let j=0;j<12;j++)b(j+12,round(12+(j-5.5)**2*.091),1,1,Dk)
  b(11,19,14,1,Dk);b(11,15,14,1,Dk)
  b(15,16,2,2,G);b(19,16,2,2,G)
  for(let x of [9,22])tower(x,8,5,14)
  for(let x of [5,24])tower(x,5,7,17)
  tree(3,22,7);tree(32,22,6)
  if(id==='brand'){b(17,2,1,9,Dk);b(18,2,5,3,'e54a32');b(23,3,1,2,'bb3b32');b(19,3,1,1,'ffcf58')}
 }else if(id==='library'||id==='law'){
  const law=id==='law',w=law?Q:L
  b(4,12,28,9,R);b(5,12,26,7,C);top(4,12,28)
  for(let j=6;j<31;j+=3){b(j,13,2,5,Dk);b(j,14,1,3,w);b(j,17,2,1,S)}
  for(let x of [3,28])tower(x,10,5,11)
  if(law){b(7,9,22,1,S);b(8,8,20,1,G);b(10,7,16,1,C);b(12,6,12,1,S);b(13,5,10,1,Bz);b(15,4,6,1,G)}
  b(12,8,12,13,C);b(13,8,10,11,S);b(14,8,8,11,C)
  b(15,11,6,10,Dk);b(16,10,4,1,Dk);b(16,12,4,8,w);b(17,11,1,10,Bz)
  b(14,15,8,1,Wc);b(12,8,12,1,G)
  if(!law){top(11,7,14);b(13,4,10,1,Q);b(16,3,4,1,L)}
  else {for(let j=13;j<23;j+=3)b(j,10,1,10,Wc);b(13,19,10,2,O)}
  for(let j=0;j<3;j++)b(13-j,20+j,10+j*2,1,j%2?S:C)
  tree(3,22,5);tree(32,22,6)
 }else if(id==='teachArch'){
  for(let x of [2,22]){
   b(x,9,12,12,R);b(x,9,12,10,C);top(x-1,9,14)
   for(let k=0;k<3;k++)for(let j=0;j<3;j++)b(x+2+k*3,10+j*3,2,2,Dk)
  }
  b(10,6,16,15,G);b(12,6,12,15,C);top(9,6,18)
  b(14,12,8,10,Dk);b(15,11,6,1,Dk);b(16,10,4,1,Dk);b(16,14,4,7,'97cbca')
  b(12,7,12,1,S);b(14,7,8,1,O)
  tree(3,22,6);tree(32,22,6)
 }else if(id==='sunLake'||id==='moonLake'||id==='lotusPond'){
  tree(8,16,12);tree(29,17,14);tree(5,18,10);tree(31,18,8)
  b(1,18,34,5,Q);b(3,16,30,5,'42abbf');b(5,14,24,4,L);b(6,23,24,1,Bz);b(9,24,18,1,Q)
  b(12,18,13,2,O);b(13,19,11,2,R);b(14,19,7,1,S);b(17,7,1,11,O)
  for(let k=1;k<=8;k++){b(18,k+7,k,1,C);b(17-ceil(k*.6),k+8,ceil(k*.6),1,Wc)}
  for(let [x,y] of [[5,20],[25,21],[10,22],[27,17],[5,16],[19,22]])b(x,y,4,1,Wc)
 }else if(id==='track'||id==='gym'||id==='basket'||id==='tennis'||id==='volley'){
  for(let x of [6,28]){
   b(x,6,1,10,Dk);b(x-2,5,6,4,Bz);b(x-2,5,6,1,Dk)
   for(let k=-1;k<4;k+=2)b(x+k,6,1,2,Wc)
  }
  for(let j=0;j<13;j++){
   let e=round(5+9*sqrt(1-((j-6)/6.35)**2))
   b(18-e,10+j,e*2,1,R)
   if(j>0&&j<12)b(19-e,10+j,e*2-2,1,'ed7540')
   if(j>1&&j<11)b(21-e,10+j,e*2-6,1,'f0cf9e')
   if(j>2&&j<10)b(22-e,10+j,e*2-8,1,'77ad4a')
  }
  b(18,13,1,7,C);b(9,15,3,3,C);b(24,15,3,3,C);b(17,15,3,3,'e2eb92')
 }else if(id==='cats'){
  b(7,16,22,6,O);b(8,16,20,5,S)
  for(let j=0;j<5;j++)b(5+2*j,18-j,26-4*j,1,j%2?R:G)
  b(9,6,18,8,Dk);b(11,4,14,11,Dk);b(10,3,3,5,Dk);b(23,3,3,5,Dk)
  b(10,11,16,3,Wc);b(16,7,4,8,Wc);b(14,13,8,3,Wc)
  b(12,9,3,1,G);b(21,9,3,1,G);b(17,11,2,1,'fc9082');b(9,15,4,2,C);b(23,15,4,2,C)
 }else if(id==='dine'||id==='northDine'||id==='shops'||id==='kfc'||id==='family'){
  b(5,10,26,11,'a65032');b(6,10,24,9,C)
  for(let j=0;j<4;j++){b(7+j*6,13,4,6,Dk);b(7+j*6,13,3,4,Q)}
  for(let i=0;i<9;i++)b(4+i*3,10,3,4,i%2?Wc:'e75f39')
  b(5,8,26,2,R);b(7,6,22,2,S);b(13,4,10,5,O);b(14,5,8,3,C);b(16,6,4,1,R)
  tree(4,22,6);tree(31,22,6)
 }else{
  b(5,8,26,13,S);b(5,8,26,11,C);top(4,8,28)
  for(let y of [9,12,15])for(let j=7;j<31;j+=3){b(j,y,2,2,Bz);b(j,y,2,1,Q)}
  b(12,6,12,15,Wc);top(11,6,14);b(14,7,8,12,Q)
  for(let y of [8,11,14]){b(14,y,8,1,Dk);b(17,y,1,3,C)}
  b(12,16,12,5,O);b(13,16,10,1,G);b(16,18,4,3,Bz);b(14,21,8,1,Wc)
  tree(4,22,9);tree(31,22,7)
 }
}

