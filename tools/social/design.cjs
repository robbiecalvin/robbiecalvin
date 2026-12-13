// Route-specific editorial choices. Keep each lesson paired with its subject.
// Use the lesson slug as the key, so adding a lesson never shifts unrelated images.
const topics = require('./topics.json');
const plugins = {
 'batch-image-branding-for-woocommerce':'Images', 'clever-coding':'CodeXml',
 'customer-loyalty-for-woocommerce':'Gift', 'digital-accounting-for-woocommerce':'Calculator',
 'form-harbor':'ClipboardList', 'importer-express':'FileSpreadsheet', 'intellimail-wiz':'MailCheck',
 'multirow-product-creator':'TableProperties','multirow-product-editor-for-woocommerce':'SquarePen',
 'multirow-variations-for-woocommerce':'Blocks','optimization-auditor':'ScanSearch',
 'quote-harbor':'FileText','schedule-harbor':'CalendarCheck','seo-gladiator':'SearchCheck',
 'shipping-wiz-for-woocommerce':'Truck','site-amphetamine':'Gauge','traffic-gladiator':'ChartNoAxesCombined'
};
const pages = {
 '':['Digital technology studio','Build better. Work smarter. Grow further.','Box',204],
 'aboutme':['Vancouver, BC','Meet Robbie Calvin','UserRound',28],
 'intake':['Project intake','Start a project','MessageSquareText',200],
 'aeoseo':['SEO & AEO','Get found in search and AI answers','Radar',163],
 'wpmanagement':['WordPress services','WordPress development & care','Settings',214],
 'vibecoding':['Vibe coding','Think it. Describe it. Build it.','Terminal',269],
 'landingpages':['Web design','$100 landing pages','PanelsTopLeft',262],
 'ai-lessons':['AI Unlocked','From beginner to builder','BrainCircuit',330],
 'ai-lessons/course':['AI Unlocked  /  Course 01','Understanding artificial intelligence','GraduationCap',330],
 'ai-lessons/verify':['AI Unlocked','Verify a certificate','BadgeCheck',330],
 'ai-lessons/software-workshop':['AI Unlocked','AI software workshop','CodeXml',327],
 'plugins':['WordPress & WooCommerce','Explore the plugin collection','Puzzle',159],
 'blog':['Robbie Calvin','The Journal','BookOpen',30],
 'blog/ai-unlocked':['The Journal','AI Unlocked lesson library','LibraryBig',326],
 'blog/podcast':['The Journal','AI Podcasts','Podcast',320],
 'blog/projects-and-tools':['The Journal','Projects & tools','Blocks',207],
 'blog/accessible-landing-pages':['The Journal','Why I offer $100 landing pages','PanelTop',273],
 'blog/ai-development-workflow':['The Journal','How I build apps with AI','Laptop',207],
 'blog/independent-digital-ecosystem':['The Journal','Building a digital ecosystem on my own','Network',183],
 'blog/rise-of-vibe-coding':['The Journal','The rise of vibe coding','Terminal',267],
 'blog/seo-rules-changing':['The Journal','SEO isn’t dead. The rules are changing.','Search',156],
 'blog/wordpress-plugin-overload':['The Journal','The problem with WordPress plugin overload','Puzzle',26]
};
const projects={
 'badehaus-x':'UsersRound',chatgpt:'MessagesSquare',claude:'FileText',cloudflare:'Cloud',codex:'Terminal',codexmaster:'CodeXml',
 'crystal-eye':'Orbit',electron:'Monitor',fobfather:'KeyRound',gemini:'Sparkles','github-pages':'PanelTop',github:'GitBranch',
 grok:'MessageCircle',kimix:'AudioLines',launchboard:'Rocket',make:'Workflow','meta-business':'Share2',
 'multirow-product-creator':'Table2',muse:'Palette',myra:'Server',neon:'Database',quickwoo:'ShoppingBag','red-door':'DoorOpen',
 render:'CloudUpload',resend:'Send','robbiecalvin-digital-ecosystem':'Network',speechflow:'Mic',stripe:'CreditCard',
 supabase:'DatabaseZap','trusted-cash-loans':'Wallet','typing-school':'Keyboard',zapier:'Zap'
};
module.exports = function design(route, title, seed){
 const slug=route.split('/').pop();
 if(pages[route]) return pages[route];
 if(route.startsWith('plugins/')){
   const woo=title.endsWith(' for WooCommerce');
   return [woo?'WooCommerce plugin':'WordPress plugin',title.replace(' for WooCommerce',''),plugins[slug],151+seed%28];
 }
 if(route.startsWith('blog/projects-and-tools/')){
   const [name,...rest]=title.split(': ');
   return ['Projects & tools',name,projects[slug],(seed%300)+25,rest.join(': ')];
 }
 if(route.startsWith('blog/podcast/')){
   const [series,headline]=title.split(': ');
   return ['Podcast  /  '+series.replace(' — ','  /  '),headline,'MicVocal',285+seed%55];
 }
 if(route.startsWith('blog/ai-unlocked/')){
   const lesson=topics[route];
   if(!lesson)return ['AI Unlocked  /  Lesson series',title,'BookOpen',210+seed%125];
   return ['AI Unlocked  /  '+lesson.code,title,lesson.icon,lesson.hue];
 }
 return ['Robbie Calvin',title,'Globe',seed%360];
};
