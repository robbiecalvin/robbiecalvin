// Run from the site root after regenerating static pages. No runtime JS is required.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright'),lucide=require('lucide');
const card=require('./card.cjs'), designFor=require('./design.cjs');
const base='https://robbiecalvin.com/';
const files=execFileSync('git',['ls-files','--cached','--others','--exclude-standard','*index.html'],{encoding:'utf8'})
  .trim().split('\n').filter(f=>!f.split('/').some(s=>s.startsWith('.')||s==='node_modules')&&/(^|\/)index\.html$/.test(f));
const logo='data:image/png;base64,'+fs.readFileSync('assets/images/robbie-calvin-cube-logo.png','base64');
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const images=new Set(),changes=[];
const relevant=new Set(['Article','BlogPosting','PodcastEpisode','SoftwareApplication','Course','CollectionPage','Service','WebSite','ProfessionalService','WebPage','Blog','ProfilePage','PodcastSeries']);
function metadata(head,info,url,image,alt){
  const tags={
    'og:type':info.type,'og:site_name':'Robbie Calvin','og:url':url,
    'og:title':info.title,'og:description':info.description,
    'og:image':image,'og:image:secure_url':image,'og:image:type':'image/jpeg',
    'og:image:width':'1200','og:image:height':'630','og:image:alt':alt,
    'twitter:card':'summary_large_image','twitter:title':info.title,
    'twitter:description':info.description,'twitter:image':image,'twitter:image:alt':alt
  };
  const block=Object.entries(tags).map(([key,value])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+escape(value)+'">').join('\n');
  const clean=head.replace(/<meta\s+[^>]*>/gi,tag=>{
    const key=tag.match(/(?:name|property)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
    return Object.hasOwn(tags,key)||/^(og|twitter):image(:|$)/.test(key)?'':tag;
  }).replace(/(<script\s+type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/gi,(original,start,data,end)=>{
    const obj=JSON.parse(data);let changed=false;
    for(const item of obj['@graph']||[obj]){
      if(relevant.has(item['@type'])&&item.image!==image){item.image=image;changed=true}
    }
    return changed?start+JSON.stringify(obj).replaceAll('<','\\u003c')+end:original;
  });
  return clean.replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n').trimEnd()+'\n'+block+'\n';
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const page=await browser.newPage();
  await page.route('**/*',r=>r.abort());
  for(const file of files){
    const src=fs.readFileSync(file,'utf8'),pos=src.indexOf('</head>');
    assert(pos>0,file);
    const head=src.slice(0,pos),url=base+file.slice(0,-10),route=file.replace(/\/?index\.html$/,'');
    const info=await page.evaluate(html=>{
      const doc=new DOMParser().parseFromString(html,'text/html');
      const get=k=>doc.querySelector('meta[property="'+k+'"],meta[name="'+k+'"]')?.content.trim();
      const clean=s=>s.replace(/\s+/g,' ').trim();
      return {title:clean(get('og:title')||doc.title),pageTitle:clean(doc.title).split(' |')[0],
       description:clean(get('og:description')||get('description')),type:get('og:type')||'website',
       canonical:doc.querySelector('link[rel=canonical]')?.href};
    },head+'</head>');
    assert.equal(info.canonical,url,file);
    assert(info.description&&info.title,file);
    const seed=parseInt(hash(url).slice(0,7),16),design=designFor(route,info.pageTitle,seed);
    if(route.startsWith('plugins/')){
      const pitch=src.slice(pos).match(/<h3 class="rcp-gradient">([^<]+)<\/h3>/);
      if(pitch)design[4]=pitch[1].replaceAll('&amp;','&');
    }
    const [series,title,icon,,sub]=design;
    assert(title&&lucide[icon],file);
    const paths=lucide[icon].map(([node,attrs])=>'<'+node+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('');
    const jpeg=Buffer.from(await page.evaluate(card,{design,seed,logo,paths,route}),'base64');
    const digest=hash(jpeg);
    assert(!images.has(digest),'Duplicate artwork for '+file);images.add(digest);
    const dest='assets/social/'+(route.replaceAll('/','--')||'home')+'-'+digest.slice(0,10)+'.jpg';
    const alt=[series,title,sub].filter(Boolean).join(' — ');
    const result=metadata(head,info,url,base+dest,alt)+src.slice(pos);
    changes.push({file,result,dest,jpeg});
  }
  fs.mkdirSync('assets/social',{recursive:true});
  for(const {file,result,dest,jpeg} of changes){
    if(!fs.existsSync(dest))fs.writeFileSync(dest,jpeg);
    if(fs.readFileSync(file,'utf8')!==result)fs.writeFileSync(file,result);
  }
  console.log('Built '+images.size+' unique cards.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
