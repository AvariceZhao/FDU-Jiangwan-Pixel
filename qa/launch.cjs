const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
function deps(){
 for(let p of ['playwright-core','playwright'])try{return require(p)}catch{}
 throw new Error('Missing playwright-core. Please use npm install before running the tests.')
}
const {chromium}=deps()
async function run(fn,opt={}){
 const {file='test.html',width=1040,height=640,mobile=false,channel=process.env.CHANNEL||'chrome',hash='',cssReduced=false}=opt
 const browser=await chromium.launch({channel:channel==='default'?undefined:channel,headless:true,args:['--no-default-browser-check','--enable-unsafe-swiftshader','--mute-audio','--disable-background-networking','--disable-component-update',...(opt.args||[])]})
 const href=pathToFileURL(path.resolve(__dirname,file)).href
 const context=await browser.newContext({offline:true,viewport:{width,height},deviceScaleFactor:opt.scale||1,isMobile:mobile,hasTouch:mobile,reducedMotion:cssReduced?'reduce':'no-preference'})
 const page=await context.newPage(),errors=[],start=Date.now()
 page.setDefaultTimeout(55000)
 page.on('pageerror',e=>{console.error(e.stack||e);errors.push(e.message)})
 page.on('console',e=>{
  if(e.type()==='error'){console.error(e.text().slice(0,1600));errors.push(e.text().slice(0,100))}
  if(e.type()==='log'||e.type()==='warning'&&!e.text().includes('ReadPixels'))console.log(e.text().slice(0,1500))
 })
 page.on('request',r=>{if(/^(http|ws)/i.test(r.url()))errors.push('external '+r.url().slice(0,200))})
 try{
  await page.goto(href+hash,{timeout:60000})
  await page.waitForFunction(()=>document.body.dataset.ready==='1'||!!window.__failed)
  const err=await page.evaluate(()=>window.__failed)
  if(err)throw Error(err)
  console.log('Ready '+(Date.now()-start)+'ms, '+width+'×'+height)
  const report=await fn(page,{context,browser,href})
  if(errors.length)throw Error(errors.join('\n'))
  return report
 }finally{await browser.close()}
}
module.exports={run,fs,path,pathToFileURL}

