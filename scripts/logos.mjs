// Writes public/logos/<brand>.svg from open-licensed icon sets (logos CC0, simple-icons CC0, devicon/vscode-icons MIT).
// Simple Icons ship without colour, so the brand colour is given here; logos that are black by design use
// their white version because the site background is black. Matching rules live in lib/brands.ts.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const sets = {};
const load = (p) => (sets[p] ??= require(`@iconify-json/${p}/icons.json`));
const W = "#ffffff";

// brand: "set:icon" or ["set:icon", colour]
const SOURCES = {
  // Google
  google: "logos:google-icon", "google-ads": "logos:google-ads", "google-analytics": "logos:google-analytics",
  "google-tag-manager": "logos:google-tag-manager", "google-search-console": "logos:google-search-console",
  "google-maps": "logos:google-maps", looker: "logos:looker-icon", chrome: "logos:chrome", gmail: "logos:google-gmail",
  "google-drive": "logos:google-drive", "google-meet": "logos:google-meet", "google-colab": "devicon:googlecolab",
  gemini: "logos:google-gemini-icon", pagespeed: ["simple-icons:pagespeedinsights", "#4285F4"],
  // Social + ads
  meta: "logos:meta-icon", facebook: "logos:facebook", instagram: "skill-icons:instagram", whatsapp: "logos:whatsapp-icon",
  linkedin: "logos:linkedin-icon", youtube: "logos:youtube-icon", pinterest: "logos:pinterest", behance: ["simple-icons:behance", "#1769FF"],
  dribbble: "logos:dribbble-icon", amazon: ["simple-icons:amazon", "#FF9900"],
  // Marketing
  semrush: ["simple-icons:semrush", "#FF642D"], yoast: ["simple-icons:yoast", "#D87BB5"], hotjar: "logos:hotjar-icon",
  mailchimp: "logos:mailchimp-freddie", shopify: "logos:shopify", wordpress: ["simple-icons:wordpress", W],
  hubspot: ["simple-icons:hubspot", "#FF7A59"], intellij: "logos:intellij-idea",
  upwork: ["simple-icons:upwork", "#6FDA44"], fiverr: ["simple-icons:fiverr", "#1DBF73"],
  // Design
  canva: "devicon:canva", figma: "logos:figma", photoshop: "logos:adobe-photoshop", illustrator: "logos:adobe-illustrator",
  indesign: "logos:adobe-indesign", "after-effects": "logos:adobe-after-effects", "adobe-xd": "logos:adobe-xd",
  adobe: "logos:adobe-icon", coreldraw: ["simple-icons:coreldraw", "#00A55B"],
  // Office
  microsoft: "logos:microsoft-icon", windows: "logos:microsoft-windows-icon", word: "vscode-icons:file-type-word",
  excel: "vscode-icons:file-type-excel", powerpoint: "vscode-icons:file-type-powerpoint",
  // AI
  openai: ["simple-icons:openai", W], claude: "logos:claude-icon", copilot: ["simple-icons:githubcopilot", W],
  perplexity: "logos:perplexity-icon", midjourney: ["logos:midjourney", W], elevenlabs: ["simple-icons:elevenlabs", W],
  huggingface: "logos:hugging-face-icon", langchain: ["simple-icons:langchain", W], zapier: "logos:zapier-icon",
  make: ["simple-icons:make", "#B02DE9"], n8n: "logos:n8n-icon", jupyter: "devicon:jupyter", numpy: "devicon:numpy",
  pandas: ["simple-icons:pandas", W], matplotlib: "devicon:matplotlib", scikit: "devicon:scikitlearn", tensorflow: "devicon:tensorflow",
  // Web development
  html5: "devicon:html5", css3: "devicon:css3", javascript: "devicon:javascript", typescript: "devicon:typescript",
  react: "logos:react", nextjs: ["simple-icons:nextdotjs", W], redux: "devicon:redux", "react-router": ["simple-icons:reactrouter", "#F44250"],
  "react-query": "logos:react-query-icon", "react-hook-form": ["simple-icons:reacthookform", "#EC5990"],
  zustand: "devicon:zustand", vite: "logos:vitejs", angular: "logos:angular-icon", rxjs: "devicon:rxjs", nodejs: "logos:nodejs-icon",
  express: ["simple-icons:express", W], nestjs: "logos:nestjs", mongodb: "logos:mongodb-icon", mongoose: ["simple-icons:mongoose", "#E0403E"],
  mysql: ["simple-icons:mysql", "#5A9BC4"], socketio: ["simple-icons:socketdotio", W], bootstrap: "devicon:bootstrap", tailwind: "logos:tailwindcss-icon",
  sass: "logos:sass", git: "logos:git-icon", github: ["simple-icons:github", W], vscode: "logos:visual-studio-code",
  postman: "logos:postman-icon", npm: "logos:npm-icon", vercel: ["simple-icons:vercel", W], netlify: "logos:netlify-icon",
  docker: "logos:docker-icon", aws: "skill-icons:aws-dark", nginx: "logos:nginx", apache: "devicon:apache", jira: "logos:jira", trello: "logos:trello",
  // Languages
  python: "logos:python", java: "devicon:java", php: "logos:php", cplusplus: "devicon:cplusplus", laravel: "logos:laravel", android: "logos:android-icon",
};

const OUT = path.resolve("public/logos");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const missing = [];
for (const [brand, src] of Object.entries(SOURCES)) {
  const [id, colour] = [].concat(src);
  const [set, name] = id.split(":");
  const json = load(set);
  let icon = json.icons[name];
  const alias = json.aliases?.[name];
  if (!icon && alias) icon = { ...json.icons[alias.parent], ...alias };
  if (!icon) {
    missing.push(`${brand} (${id})`);
    continue;
  }
  const w = icon.width ?? json.width ?? 16;
  const h = icon.height ?? json.height ?? 16;
  let body = icon.body;
  if (colour) body = body.replaceAll("currentColor", colour).replace(/fill="#(?!fff)[0-9a-f]{3,8}"/gi, `fill="${colour}"`);
  const open = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${icon.left ?? 0} ${icon.top ?? 0} ${w} ${h}" width="${w}" height="${h}">`;
  let svg = `${open}${body}</svg>\n`;
  // A few logos are very detailed vectors; at icon size a small embedded bitmap looks the same and is far lighter.
  if (svg.length > 15000) {
    const big = svg.replace(/ width="[^"]+" height="[^"]+">/, ' width="512" height="512">');
    const webp = await sharp(Buffer.from(big)).resize({ width: 112, height: 112, fit: "inside" }).webp({ quality: 88 }).toBuffer();
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112" width="112" height="112"><image width="112" height="112" href="data:image/webp;base64,${webp.toString("base64")}"/></svg>\n`;
  }
  fs.writeFileSync(path.join(OUT, `${brand}.svg`), svg);
}
console.log(`${fs.readdirSync(OUT).length} logos written`, missing.length ? `MISSING: ${missing.join(", ")}` : "");
