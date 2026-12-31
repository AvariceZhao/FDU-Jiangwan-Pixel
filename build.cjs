const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const esbuild=require('esbuild');
const read=file=>fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n').trimEnd();
const final=process.argv.includes('final'), draft=process.argv.includes('draft');
const parts=['seasons','materials','engine','paper','models','facade','forest','doors','climate','lights','walker','places','../land/ground','../land/kerbs','../land/relief','../land/courts','../land/entrances','../land/pavements','../land/meadow','../land/flora','../land/shore','willows','southbank','ginkgo','waterlife','../core/monuments','../district/faculties','reliefs','colonnade','sidegates','gateways','gateapproach','courtplan','wheels','catscape','westcourt','parlor','residence','garden','people','perimeter','procession','forecourts','crossgreen','archstreet','campuslife','indoors','space','routes','render','art','map','walk','plates','views','vistas','insideviews','ui','waymarks','reflection','start'];
const src=parts.map(n=>'src/'+n+'.js');
if(!final)src.push('qa/debug.js');
const source=src.map(f=>{if(draft&&!fs.existsSync(f))return '';return '// '+f+'\n'+read(f)}).join('\n;\n');
const js=esbuild.buildSync({
  stdin:{contents:source,sourcefile:'jiangwan.js',resolveDir:path.join(__dirname,'src')},
  bundle:true,format:'iife',platform:'browser',target:'es2020',minify:final,legalComments:'none',
  write:false,charset:'utf8',define:{DEBUG:final?'false':'true'}
}).outputFiles[0].text;
const licensing=['LICENSE','vendor/LICENSE'].map(read).join('\n\n');
const html=read('src/index.html').replace('{{style}}',()=>'<style>'+read('src/style.css')+'</style>').replace('{{app}}',()=>'<script>\n/*\n'+licensing+'\n*/\n'+js.replace(/<\/script/gi,'<\\/script')+'\n</script>');
const file=final?'docs/index.html':'qa/test.html';
fs.mkdirSync(path.dirname(file),{recursive:true});
fs.writeFileSync(file,html);
console.log(path.resolve(file), (Buffer.byteLength(html)/1048576).toFixed(2)+' MiB');



