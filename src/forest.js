const row=(x,z,u,v,dist=12,h=12,t=-1,o={})=>{let n=max(1,floor(hypot(u-x,v-z)/dist));for(let j=0;j<=n;j++)tree(lerp(x,u,j/n)+vary(-.7,.7),lerp(z,v,j/n)+vary(-.67,.67),h*vary(.79,1.13),Array.isArray(t)?pick(t)+ran()*.03:t,o)}
function inLane(x,z,extra=0){
 for(let r of roads)if(!r.deck)for(let j=1;j<r.ps.length;j++)if(distLine(x,z,...r.ps[j-1],...r.ps[j])<r.w*.46+extra)return true
 return false
}
function tree(x,z,h=12,t=-1,o={}){
 let c=t<0?ran():t,n=c<.124||o.pine,r=h*(n?.186:.316)*(o.crown??1)*vary(.86,1.10),a=tint(0x815437,vary(.74,1.04)),s=round(h*.084*4)*.25*(o.trunk??1)
 if(o.strict&&!allows(x,z,r*.56,true))return
 let [u,v]=dot(x,z);if(!o.planted&&!part&&inLane(u,v,.41))return
 busy.push([u,v,r*.79]);treeCount++
 const lift=o.clearance||0
 if(!n)s=min(s,h*.057)
 B(x,z,0,s,s,n?h*.61:h*.412+lift,a,87)
 soft(x,z,r*1.89,r*1.79,0,n||c<.24?1.19:.24);soft(x,z,s*2,s*2,0,1.09)
 if(n){
  let c=pick([0x287951,0x3c8651,0x2b7860,0x4e9147,0x397d57])
  for(let i=0;i<4;i++){
   let d=r*(2.26-i*.437)
   B(x,z,h*(.22+i*.188),d,d,h*.23,tint(c,.82+i*.118),2)
  }
  B(x,z,h*.957,r*.57,r*.57,h*.097,tint(c,1.33),2)
 }else{
  // Keep the layout RNG in step with the original nine/thirteen crown draws.
  for(let i=0;i<(h>11?13:9);i++)ran()
  const entry=[u,v,Y+lift,h,r,s,a,c,Y]
  if(o.soil)entry.soil=o.soil
  // Cross II west court. Clearance is measured to the outside edge of the
  // window sill on each splayed wing and the cornice on the return wall.
  if(X===WCT[0]&&Z===WCT[1]){
   if(abs(z)>9){
    const side=z<0?1:-1
    entry[10]=[side*bb,side*aa,11.348-abs(z)]
   }else if(x> -3){
    const nx=-cos(7*rad),nz=sin(7*rad)
    entry[10]=[nx,nz,(u-X)*nx+(v-Z)*nz-.456]
   }
  }
  ;(current.groveTrees??=[]).push(entry)
  if(c>=.24)jwFallSite(u,v,r,c)
  if(part&&spots[part-1])spots[part-1].peak=max(spots[part-1].peak,Y+lift+h)
 }
}
function hedge(x,z,u,v,w=2,h=1.75,c=0x6a9e46){
 stroke(x,z,u,v,0,w,h,c,2)
 let n=ceil(hypot(u-x,v-z)/2.76)
 for(let j=0;j<=n;j++)B(lerp(x,u,j/n),lerp(z,v,j/n),h*.53,w*.96,w*.91,h*vary(.45,.83),tint(c,vary(.91,1.14)),2)
}
function bush(x,z,w=3.2,c=0x77aa42){
 B(x,z,0,w*.89,w,.55*w,tint(c,.8),2);B(x,z,w*.41,w*.74,w*.79,w*.37,c,2)
 B(x-.4*w,z+.21*w,0,w*.52,w*.71,w*.54,tint(c,1.09),2);soft(x,z,w,w)
}
function flowers(x,z,w,d,count=20){
 rect(x,z,w,d,'#6e9d47',0,.7)
 for(let j=0;j<count;j++){
  let u=x+vary(-.48,.48)*w,v=z+vary(-.48,.48)*d,h=vary(.67,1.36)
  B(u,v,0,1.15,1.1,h,0x7fa342,2);B(u,v,h,.87,.84,.55,pick([0xff8543,0xff6682,0xfff4d1,0xffd82d]),6)
 }
 reserve(x,z,w,d)
}
function forest(x,z,u,v,n,h1=7,h2=16,t=-1){
 groves.push([x,z,u,v,n,h1,h2,t])
}
function allows(x,z,r,strict=false){
 for(let [u,v,w,d,c,s] of blocks)if(abs((x-u)*c-(z-v)*s)<w+r+.5&&abs((z-v)*c+(x-u)*s)<d+r+.5)return false
 for(let [u,v,R] of busy)if(abs(x-u)<R+r&&hypot(x-u,z-v)<(R+r)*(strict?.826:.98))return false
 for(let [u,v,s,t,b] of rivers)if(distLine(x,z,u,v,s,t)<r*.5+b)return false
 for(let o of roads)for(let j=1;j<o.ps.length;j++)if(distLine(x,z,...o.ps[j-1],...o.ps[j])<r*.67+o.w*.5+.94)return false
 return true
}
function garden(){
 let save=part,previous=seed;part=0
 for(let [x,z,u,v,n,h1,h2,t] of groves){
  // A change in one building must not move the trees on every other campus road.
  seed=(Math.imul(x*11+z,837187)^Math.imul(u*19+v,268337)^site)>>>0
  let i=0
  for(let j=0;j<n*5&&i<n;j++){
   let a=round(vary(x,u)*2)/2,b=round(vary(z,v)*2)/2,h=vary(h1,h2),shrub=ran()<.206
   if(!allows(a,b,shrub?1.73:h*.247))continue
   if(shrub){bush(a,b,vary(2.2,5),pick([0x769d3c,0x609744,0x96b440]));busy.push([a,b,2])}
   else tree(a,b,h,Array.isArray(t)?pick(t)+ran()*.034:t)
   i++
  }
 }
 part=save;seed=previous
}
function lotus(x,z,w,d,n=32){
 for(let i=0;i<n;i++){
  let a=ran()*TAU,r=sqrt(ran())*.94,u=x+w*.48*r*cos(a),v=z+d*.48*r*sin(a),b=vary(.72,1.74)
  B(u,v,.08,b,b,.11,pick([0x528b46,0x76a64c,0x95b858]),2)
  if(ran()<.3)B(u,v,.17,.72,.72,.57,pick([0xffc9ca,0xff94af,0xffeada]),6)
 }
}
function lampRow(x,z,u,v,d=32){
 let n=max(1,floor(hypot(u-x,v-z)/d))
 for(let i=0;i<=n;i++)lamp(lerp(x,u,i/n),lerp(z,v,i/n))
}
