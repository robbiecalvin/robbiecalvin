const fs=require('fs'),path=require('path');
const root=path.join(process.cwd(),'blog');
const links=[['AI Unlocked lesson library','/blog/ai-unlocked/'],['Podcast archive','/blog/podcast/'],['Projects & tools','/blog/projects-and-tools/'],['Vibe Coding lab','/vibecoding/'],['WordPress plugins','/plugins/'],['Start a project','/intake/'],['About Robbie','/aboutme/'],['Professional services','/landingpages/']];
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.name==='index.html'?[path.join(dir,e.name)]:[])}
const files=walk(root);let changed=0;
for(const file of files){let html=fs.readFileSync(file,'utf8');if(html.includes('class="sitewide-related"'))continue;const rel=path.relative(path.dirname(file),path.join(process.cwd(),'assets/css/related-posts.css')).replace(/\\/g,'/');const cssHref=rel.startsWith('.')?rel:`./${rel}`;const block=`<section class="sitewide-related" aria-labelledby="sitewide-related-title"><h2 id="sitewide-related-title">Keep exploring</h2><ul>${links.map(([label,href])=>`<li><a href="${href}">${label}</a></li>`).join('')}</ul></section>`;html=html.replace('</head>',`<link rel="stylesheet" href="${cssHref}"></head>`).replace('</main>',`${block}</main>`);fs.writeFileSync(file,html);changed++}
console.log(`Added sitewide related links to ${changed} blog pages.`);
