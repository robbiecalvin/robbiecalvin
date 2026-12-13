import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const jsFiles = ["assets/js/robbie-header.js","assets/js/robbie-footer.js","script.js","aboutme/script.js","aeoseo/script.js","blog/script.js","intake/script.js","landingpages/script.js","plugins/script.js","vibecoding/script.js","wpmanagement/script.js","assets/js/lesson-post.js","assets/js/longform-post.js","assets/js/podcast-post.js"];
const cssFiles = ["style.css","aboutme/style.css","aeoseo/style.css","blog/style.css","intake/style.css","landingpages/style.css","plugins/style.css","vibecoding/style.css","wpmanagement/style.css","assets/css/lesson-post.css","assets/css/longform-post.css","assets/css/podcast-post.css","assets/css/related-posts.css"];
const banner = (kind, file) => "\n/* ===== " + kind + ": " + file + " ===== */\n";
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const js = jsFiles.map(file => banner("JS", file) + read(file)).join("\n");
const css = cssFiles.map(file => banner("CSS", file) + read(file)).join("\n");
fs.mkdirSync(path.join(root, "assets/js"), { recursive: true });
fs.mkdirSync(path.join(root, "assets/css"), { recursive: true });
fs.writeFileSync(path.join(root, "assets/js/main.js"), js);
fs.writeFileSync(path.join(root, "assets/css/main.css"), css);

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(root);
for (const file of htmlFiles) {
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/<link\s+rel=["']stylesheet["'][^>]*>/gi, match => {
    if (!/href=/i.test(match)) return match;
    return match.includes("assets/css/main.css") ? '<link rel="stylesheet" href="/assets/css/main.css">' : "";
  });
  html = html.replace(/<script\b[^>]*src=["'][^"']+["'][^>]*><\/script>/gi, match => {
    const src = match.match(/src=["']([^"']+)["']/i)?.[1] ?? "";
    if (!src || src.includes("assets/js/main.js")) return match;
    if (/tools\//.test(src) || /stripe|supabase/i.test(src)) return match;
    return "";
  });
  if (!/assets\/css\/main\.css/i.test(html)) html = html.replace(/<\/head>/i, '  <link rel="stylesheet" href="/assets/css/main.css">\n</head>');
  html = html.replace(/\/assets\/js\/main\.js(?:\?[^"']*)?/gi, "/assets/js/main.js?v=20261207-2");
  if (!/assets\/js\/main\.js\?v=20261207-2/i.test(html)) html = html.replace(/<\/body>/i, '  <script src="/assets/js/main.js?v=20261207-2" defer></script>\n</body>');
  fs.writeFileSync(file, html);
}
console.log(JSON.stringify({ htmlFiles: htmlFiles.length, jsFiles: jsFiles.length, cssFiles: cssFiles.length, jsBytes: Buffer.byteLength(js), cssBytes: Buffer.byteLength(css) }));
