const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const transcriptDir = path.join(root, 'assets/podcasts/transcripts');
const outRoot = path.join(root, 'blog/podcast');
const site = 'https://robbiecalvin.com';

const episodes = [
  ['01-how-to-use-ai-properly-ep01-pilot-cosmos-mercury-transcript.txt','how-to-use-ai-properly-cosmos-and-mercury-version-2026-12-06.mp3','how-to-use-ai-properly-episode-1-pilot','How to Use AI Properly — Episode 1: Pilot','How to Use AI Properly','Cosmos and Mercury','2026-12-06','How to use AI well without losing your judgment, privacy, or your own thinking.'],
  ['02-how-to-use-ai-properly-ep02-prompting-in-practice-cosmos-mars-transcript.txt','prompting-in-practice-cosmos-and-mars-version-2026-12-06.mp3','how-to-use-ai-properly-episode-2-prompting-in-practice','How to Use AI Properly — Episode 2: Prompting in Practice','How to Use AI Properly','Cosmos and Mars','2026-12-06','A practical guide to writing clearer AI prompts and getting more useful, verifiable results.'],
  ['03-how-to-use-ai-properly-ep03-learning-a-new-skill-with-ai-cosmos-saturn-transcript.txt','learning-a-new-skill-with-ai-cosmos-and-saturn-version-2026-12-06.mp3','how-to-use-ai-properly-episode-3-learning-a-new-skill-with-ai','How to Use AI Properly — Episode 3: Learning a New Skill with AI','How to Use AI Properly','Cosmos and Saturn','2026-12-06','How to use an AI tutor to learn a new skill while keeping practice, feedback, and judgment in your hands.'],
  ['04-how-to-use-ai-properly-ep04-checking-ais-work-cosmos-jupiter-transcript.txt','checking-ais-work-cosmos-and-jupiter-version-2026-12-06.mp3','how-to-use-ai-properly-episode-4-checking-ais-work','How to Use AI Properly — Episode 4: Checking AI’s Work','How to Use AI Properly','Cosmos and Jupiter','2026-12-06','A step-by-step conversation about verifying AI outputs before you trust or publish them.'],
  ['05-ai-unlocked-lesson01-what-exactly-is-artificial-intelligence-jupiter-robbie-transcript.txt','what-exactly-is-artificial-intelligence-2026-11-29.mp3','ai-unlocked-lesson-1-what-exactly-is-artificial-intelligence','AI Unlocked — Lesson 1: What Exactly Is Artificial Intelligence?','AI Unlocked','Jupiter and Robbie','2026-11-29','Start with the foundations: what artificial intelligence is, what it is not, and how to test the idea with examples.'],
  ['06-ai-unlocked-lesson02-how-ai-actually-works-jupiter-robbie-transcript.txt','how-ai-actually-works-2026-11-29.mp3','ai-unlocked-lesson-2-how-ai-actually-works','AI Unlocked — Lesson 2: How AI Actually Works','AI Unlocked','Jupiter and Robbie','2026-11-29','A plain-language introduction to models, patterns, predictions, limitations, and why confident answers can still be wrong.'],
  ['07-ai-unlocked-lesson03-the-ai-ecosystem-jupiter-robbie-transcript.txt','the-ai-ecosystem-2026-11-29.mp3','ai-unlocked-lesson-3-the-ai-ecosystem','AI Unlocked — Lesson 3: The AI Ecosystem','AI Unlocked','Jupiter and Robbie','2026-11-29','Map the modern AI ecosystem and understand how tools, models, products, and workflows fit together.'],
  ['08-ai-unlocked-lesson04-what-ai-can-do-jupiter-robbie-transcript.txt','what-ai-can-do-2026-11-29.mp3','ai-unlocked-lesson-4-what-ai-can-do','AI Unlocked — Lesson 4: What AI Can Do','AI Unlocked','Jupiter and Robbie','2026-11-29','Explore practical AI capabilities across writing, research, design, data, coding, and automation.'],
  ['09-ai-unlocked-lesson05-where-ai-goes-wrong-jupiter-robbie-transcript.txt','where-ai-goes-wrong-2026-11-29.mp3','ai-unlocked-lesson-5-where-ai-goes-wrong','AI Unlocked — Lesson 5: Where AI Goes Wrong','AI Unlocked','Jupiter and Robbie','2026-11-29','Learn why AI can sound convincing while being incorrect, biased, incomplete, or unsafe.'],
  ['10-ai-unlocked-lesson06-your-first-ai-conversation-jupiter-robbie-transcript.txt','your-first-ai-conversation-2026-11-29.mp3','ai-unlocked-lesson-6-your-first-ai-conversation','AI Unlocked — Lesson 6: Your First AI Conversation','AI Unlocked','Jupiter and Robbie','2026-11-29','A beginner-friendly way to start an AI conversation with a clear goal, useful context, and a review step.'],
  ['11-ai-unlocked-lesson07-memory-context-personalization-jupiter-robbie-transcript.txt','memory-context-personalization-2026-11-29.mp3','ai-unlocked-lesson-7-memory-context-and-personalization','AI Unlocked — Lesson 7: Memory, Context and Personalization','AI Unlocked','Jupiter and Robbie','2026-11-29','Understand how memory and context shape AI interactions, and how to personalize responsibly.'],
  ['12-ai-unlocked-lesson08-privacy-security-responsible-ai-jupiter-robbie-transcript.txt','privacy-security-responsible-ai-2026-11-29.mp3','ai-unlocked-lesson-8-privacy-security-and-responsible-ai','AI Unlocked — Lesson 8: Privacy, Security and Responsible AI','AI Unlocked','Jupiter and Robbie','2026-11-29','Practical guardrails for protecting sensitive information and using AI responsibly.'],
  ['13-ai-unlocked-lesson09-thinking-with-ai-jupiter-robbie-transcript.txt','thinking-with-ai-2026-11-29.mp3','ai-unlocked-lesson-9-thinking-with-ai','AI Unlocked — Lesson 9: Thinking with AI','AI Unlocked','Jupiter and Robbie','2026-11-29','Use AI as a thinking partner without outsourcing your judgment, curiosity, or ability to decide.'],
  ['14-ai-unlocked-lesson10-building-your-personal-ai-assistant-jupiter-robbie-transcript.txt','building-your-personal-ai-assistant-2026-11-29.mp3','ai-unlocked-lesson-10-building-your-personal-ai-assistant','AI Unlocked — Lesson 10: Building Your Personal AI Assistant','AI Unlocked','Jupiter and Robbie','2026-11-29','Bring the lessons together into a reusable, useful, and responsible personal AI assistant.']
];

const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const iso = d => `${d}T09:00:00-08:00`;

function parseTranscript(raw) {
  const lines = raw.replace(/\r/g,'').split('\n');
  const start = lines.findIndex(line => line.startsWith('Full transcript'));
  const body = lines.slice(start + 1).join('\n').trim();
  return body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => {
    const match = paragraph.match(/^([^:]{2,32}):\s*(.*)$/s);
    const speaker = match ? match[1].trim() : '';
    const text = match ? match[2].trim() : paragraph.trim();
    return `<p id="transcript-${index + 1}">${speaker ? `<strong>${esc(speaker)}:</strong> ` : ''}${esc(text)}</p>`;
  }).join('\n');
}

function page(ep, index) {
  const [transcript, audio, slug, title, series, hosts, date, description] = ep;
  const url = `${site}/blog/podcast/${slug}/`;
  const audioUrl = `${site}/assets/podcasts/${audio}`;
  const keywords = `${series}, AI podcast, artificial intelligence, ${hosts}, ${title}`;
  const transcriptHtml = parseTranscript(fs.readFileSync(path.join(transcriptDir, transcript), 'utf8'));
  const schema = {
    '@context':'https://schema.org','@type':'PodcastEpisode','name':title,'headline':title,
    'description':description,'url':url,'datePublished':date,'inLanguage':'en-CA',
    'author':{'@type':'Person','name':'Robbie Calvin','url':`${site}/aboutme/`},
    'publisher':{'@type':'Person','name':'Robbie Calvin'},
    'partOfSeries':{'@type':'PodcastSeries','name':series,'url':`${site}/blog/podcast/`},
    'episodeNumber':index + 1,'keywords':keywords,'about':['artificial intelligence','AI literacy','responsible technology'],
    'associatedMedia':{'@type':'AudioObject','contentUrl':audioUrl,'encodingFormat':'audio/mpeg','name':title},
    'speakable':{'@type':'SpeakableSpecification','cssSelector':['.podcast-dek','.podcast-transcript h2','.podcast-transcript p']}
  };
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | Robbie Calvin</title><meta name="description" content="${esc(description)}"><meta name="author" content="Robbie Calvin"><meta name="keywords" content="${esc(keywords)}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)} | Robbie Calvin"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:site_name" content="Robbie Calvin"><meta property="og:image" content="${site}/assets/images/podcasts/${slug}.svg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${site}/assets/images/podcasts/${slug}.svg"><link rel="stylesheet" href="../../../assets/css/podcast-post.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><div id="rch-mount"></div><script src="../../../assets/js/robbie-header.js" defer></script><main class="podcast-page" data-episode="${slug}"><header class="podcast-hero"><div class="podcast-container"><nav class="podcast-breadcrumbs"><a href="/blog/">The Journal</a><span>/</span><a href="../">Podcast</a><span>/</span><span>${esc(series)}</span></nav><div class="podcast-hero-grid"><div><p class="podcast-kicker">${esc(series)} · ${esc(hosts)}</p><h1>${esc(title)}</h1><p class="podcast-dek">${esc(description)}</p><div class="podcast-meta"><span>Published ${date}</span><span>Full transcript</span><span>Audio episode</span></div><audio controls preload="metadata" src="../../../assets/podcasts/${audio}"><a href="../../../assets/podcasts/${audio}">Play or download this episode</a></audio></div><div class="podcast-visual" aria-label="Animated audio visualizer for ${esc(title)}"><div class="podcast-orbit"></div><div class="podcast-core">RC<span> / </span>AI</div><div class="podcast-bars" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><span class="podcast-visual-label">LISTEN / THINK / VERIFY</span></div></div></div></header><section id="transcript" class="podcast-container podcast-layout"><article class="podcast-transcript"><p class="podcast-section-label">Transcript</p><h2>Read the full conversation.</h2><p class="podcast-intro">This transcript follows the supplied episode script and is presented for accessible reading alongside the recording.</p><div class="podcast-transcript-body">${transcriptHtml}</div></article><aside class="podcast-aside"><div><strong>Episode guide</strong><a href="#transcript">Jump to transcript</a><a href="../">All podcast episodes</a><button type="button" data-copy-link>Copy episode link</button></div><div class="podcast-aside-note"><span>Answer engine ready</span><p>Clear headings, explicit speakers, canonical metadata, and a readable transcript make this episode easy to discover and cite.</p></div></aside></section></main><div id="rcf-mount"></div><script src="../../../assets/js/robbie-footer.js" defer></script><script src="../../../assets/js/podcast-post.js" defer></script></body></html>`;
}

fs.mkdirSync(outRoot, {recursive:true});
fs.mkdirSync(path.join(root,'assets/images/podcasts'), {recursive:true});
const cards = [];
episodes.forEach((ep, i) => {
  const [transcript, audio, slug, title, series, hosts, date, description] = ep;
  const dir = path.join(outRoot, slug); fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'), page(ep,i));
  const hue = (i * 31 + 185) % 360;
  fs.writeFileSync(path.join(root,'assets/images/podcasts',`${slug}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#08111e"/><stop offset=".55" stop-color="hsl(${hue} 56% 18%)"/><stop offset="1" stop-color="#100c09"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="38"/></filter></defs><rect width="1200" height="630" fill="url(#g)"/><circle cx="600" cy="315" r="240" fill="none" stroke="hsl(${hue} 80% 66% / .35)" stroke-width="2"/><circle cx="600" cy="315" r="160" fill="none" stroke="hsl(${hue} 80% 66% / .2)" stroke-width="2" stroke-dasharray="8 16"/><circle cx="600" cy="315" r="95" fill="hsl(${hue} 80% 66% / .18)" filter="url(#b)"/><text x="70" y="92" fill="#9bd5ff" font-family="Arial,sans-serif" font-size="20" letter-spacing="6">ROBBIE CALVIN / PODCAST</text><text x="70" y="360" fill="#fff5eb" font-family="Arial,sans-serif" font-size="48" font-weight="700">${esc(title).replace(/&amp;/g,'&amp;')}</text><text x="70" y="420" fill="#b9a698" font-family="Arial,sans-serif" font-size="24">${esc(series)} · ${esc(hosts)}</text><text x="70" y="560" fill="#9bd5ff" font-family="Arial,sans-serif" font-size="18" letter-spacing="4">LISTEN / THINK / VERIFY</text></svg>`);
  cards.push({slug,title,series,description,date,hosts});
});
fs.writeFileSync(path.join(outRoot,'episodes.json'), JSON.stringify(cards,null,2));
console.log(`Generated ${episodes.length} podcast pages.`);
