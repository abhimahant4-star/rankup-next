// Draws the themed images for the homepage ("What We Do" cards and the Kharar announcement): public/photos/art-*.webp (1200x675).
// Drawn in code so they match the site colours exactly; brand logos come from public/logos.
import fs from "fs";
import sharp from "sharp";

const G = "#39ff14";
const L = "#b6f500";
const T = "#f1f7ee";
const M = "#6f836b";
const FONT = `font-family="Segoe UI, Arial, sans-serif"`;

const logoHref = (id) => `data:image/svg+xml;base64,${fs.readFileSync(`public/logos/${id}.svg`).toString("base64")}`;
const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const panel = (x, y, w, h, r = 22) =>
  rect(x, y, w, h, r, "#000", 'opacity=".55" transform="translate(0 16)" filter="url(#soft)"') + rect(x, y, w, h, r, "url(#panel)", `stroke="${G}" stroke-opacity=".38" stroke-width="2"`);
const dots = (x, y) => ["#ff5f57", "#febc2e", "#28c840"].map((c, i) => `<circle cx="${x + i * 24}" cy="${y}" r="7" fill="${c}"/>`).join("");
const tile = (id, x, y, s = 118) =>
  rect(x, y, s, s, 28, G, 'opacity=".28" filter="url(#glow)"') + rect(x, y, s, s, 28, "#0d170d", `stroke="${G}" stroke-opacity=".6" stroke-width="2"`) +
  `<image href="${logoHref(id)}" x="${x + s * 0.22}" y="${y + s * 0.22}" width="${s * 0.56}" height="${s * 0.56}"/>`;
const text = (s, x, y, size, fill = T, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${FONT} ${extra}>${s}</text>`;

const frame = (body, glowX = 600) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1a0a"/><stop offset=".55" stop-color="#050a05"/><stop offset="1" stop-color="#101a04"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="${G}" stop-opacity=".34"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
  <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142114"/><stop offset="1" stop-color="#0a110a"/></linearGradient>
  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G}" stop-opacity=".5"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient>
  <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${G}"/><stop offset="1" stop-color="${L}"/></linearGradient>
  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="${G}" stroke-opacity=".09"/></pattern>
  <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#bg)"/><rect width="1200" height="675" fill="url(#grid)"/>
<ellipse cx="${glowX}" cy="320" rx="560" ry="360" fill="url(#halo)"/>${body}</svg>`;

/* ---------- Digital marketing: campaign dashboard ---------- */
const pts = [[250, 420], [345, 385], [440, 398], [535, 330], [630, 342], [725, 262], [820, 228], [905, 165]];
const curve = pts.map(([x, y], i) => (i ? `C${(pts[i - 1][0] + x) / 2} ${pts[i - 1][1]} ${(pts[i - 1][0] + x) / 2} ${y} ${x} ${y}` : `M${x} ${y}`)).join(" ");
const marketing = frame(
  panel(190, 62, 820, 500) + dots(226, 96) + text("Campaign growth", 320, 104, 24, T, 'font-weight="600"') +
    [0, 1, 2, 3].map((i) => `<path d="M236 ${170 + i * 84}H964" stroke="${G}" stroke-opacity=".12" stroke-width="2"/>`).join("") +
    pts.map(([x], i) => rect(x - 16, 430 - [40, 62, 54, 92, 84, 130, 150, 190][i], 32, [40, 62, 54, 92, 84, 130, 150, 190][i], 7, G, `opacity="${0.12 + i * 0.025}"`)).join("") +
    `<path d="${curve} L905 430 L250 430Z" fill="url(#area)"/><path d="${curve}" fill="none" stroke="${G}" stroke-width="14" opacity=".5" filter="url(#glow)"/><path d="${curve}" fill="none" stroke="url(#brand)" stroke-width="8" stroke-linecap="round"/>` +
    pts.slice(1, -1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#0a110a" stroke="${G}" stroke-width="5"/>`).join("") +
    `<circle cx="905" cy="165" r="26" fill="${G}" opacity=".35"/><circle cx="905" cy="165" r="13" fill="${L}"/>` +
    ["SEO", "Google Ads", "Meta Ads", "Social Media"].map((s, i) => rect(236 + i * 184, 466, 168, 56, 28, "#0d1a0d", `stroke="${G}" stroke-opacity=".4" stroke-width="2"`) + text(s, 320 + i * 184, 502, 22, T, 'text-anchor="middle" font-weight="600"')).join("") +
    tile("google-ads", 84, 120) + tile("google-analytics", 66, 350) + tile("meta", 1000, 100) + tile("instagram", 1018, 330),
);

/* ---------- Job-ready skills: laptop, graduation cap, certificate, checklist ---------- */
const codeLine = (x, y, parts) => {
  let cx = x;
  return parts.map(([w, c]) => { const r = rect(cx, y, w, 12, 6, c); cx += w + 12; return r; }).join("");
};
const tick = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="${G}"/><path d="M${x - 8} ${y}l6 7 11-13" fill="none" stroke="#04120a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const training = frame(
  // laptop
  panel(350, 214, 500, 316, 24) + rect(372, 236, 456, 272, 12, "#050905") +
    [[[70, L], [130, T]], [[40, G], [90, M], [110, "#5ac8fa"]], [[30, M], [160, G]], [[60, "#5ac8fa"], [80, T], [60, L]], [[30, M], [120, M]], [[90, G], [70, T]], [[50, L], [150, M]]].map((p, i) => codeLine(404 + (i % 3) * 26, 290 + i * 29, p)).join("") +
    `<path d="M280 530H920L962 580Q966 592 950 592H250Q234 592 238 580Z" fill="#172417" stroke="${G}" stroke-opacity=".5" stroke-width="2"/>` + rect(530, 530, 140, 14, 7, "#0a110a") +
    // graduation cap
    `<ellipse cx="600" cy="168" rx="190" ry="84" fill="${G}" opacity=".35" filter="url(#glow)"/><path d="M506 160V216Q600 268 694 216V160Z" fill="#1a8f0a"/><path d="M600 58 792 138 600 218 408 138Z" fill="url(#brand)"/><path d="M600 138 752 154V232" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/><path d="M740 228h24l8 48h-40Z" fill="${L}"/>` +
    // checklist
    panel(62, 190, 262, 300) + text("Skills", 92, 240, 28, T, 'font-weight="700"') +
    ["Learn", "Practise", "Build projects", "Interview prep"].map((s, i) => tick(108, 284 + i * 54) + text(s, 140, 292 + i * 54, 23, T)).join("") +
    // certificate
    `<g transform="rotate(5 1010 330)">` + rect(884, 214, 252, 224, 14, "#f4f9f0") + rect(898, 228, 224, 196, 8, "none", `stroke="#1a8f0a" stroke-width="3"`) +
    text("CERTIFICATE", 1010, 272, 24, "#0d3a06", 'text-anchor="middle" font-weight="700" letter-spacing="2"') + rect(936, 296, 148, 10, 5, "#9fb39a") + rect(956, 318, 108, 10, 5, "#c3d1bf") + rect(926, 384, 84, 6, 3, "#1a8f0a") +
    `<path d="M1050 392l-12 62 24-16 24 16-12-62Z" fill="#1a8f0a"/><circle cx="1062" cy="378" r="31" fill="url(#brand)"/><path d="M1048 378l9 11 18-21" fill="none" stroke="#04120a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
);

/* ---------- Web development: code editor, website, phone ---------- */
const webdev = frame(
  // code editor
  panel(66, 96, 520, 440) + dots(102, 132) + text("index.tsx", 196, 140, 22, M) + `<path d="M66 160H586" stroke="${G}" stroke-opacity=".2" stroke-width="2"/>` +
    [[[60, "#ff7ab6"], [110, "#5ac8fa"], [60, T]], [[50, "#ff7ab6"], [40, M]], [[46, G], [150, L]], [[46, G], [96, "#5ac8fa"], [90, L]], [[120, T], [80, M]], [[56, G]], [[46, G], [120, "#5ac8fa"]], [[180, T]], [[56, G]], [[40, M]]].map((p, i) => text(i + 1, 92, 204 + i * 33, 18, "#3d4d3a") + codeLine(128 + [0, 0, 28, 56, 84, 56, 56, 84, 28, 0][i], 192 + i * 33, p)).join("") +
    // browser
    panel(430, 168, 650, 410) + dots(466, 204) + rect(556, 188, 490, 32, 16, "#0a110a", `stroke="${G}" stroke-opacity=".25" stroke-width="2"`) + `<circle cx="578" cy="204" r="6" fill="${G}"/>` + rect(596, 199, 150, 10, 5, M) +
    rect(448, 238, 614, 190, 14, "#0f2a0b") + `<circle cx="920" cy="330" r="110" fill="url(#halo)"/>` + rect(482, 272, 250, 24, 12, T) + rect(482, 308, 190, 24, 12, G) + rect(482, 350, 220, 10, 5, M) + rect(482, 380, 124, 34, 17, "url(#brand)") +
    `<path d="M830 400V350h40v50ZM890 400V320h40v80ZM950 400V284h40v116Z" fill="url(#brand)"/>` +
    [0, 1, 2].map((i) => rect(448 + i * 208, 444, 198, 112, 12, "#121d12", `stroke="${G}" stroke-opacity=".22" stroke-width="2"`) + `<circle cx="${478 + i * 208}" cy="476" r="14" fill="${[G, L, "#5ac8fa"][i]}"/>` + rect(464 + i * 208, 504, 130, 10, 5, T) + rect(464 + i * 208, 526, 90, 8, 4, M)).join("") +
    // phone
    panel(996, 286, 150, 306, 28) + rect(1008, 300, 126, 278, 18, "#081008") + rect(1048, 308, 46, 8, 4, "#1d2b1d") + rect(1020, 330, 102, 74, 10, "#0f2a0b") + rect(1030, 344, 66, 9, 4, T) + rect(1030, 360, 48, 9, 4, G) + rect(1030, 380, 40, 14, 7, L) + [0, 1, 2].map((i) => rect(1020, 416 + i * 50, 102, 40, 8, "#142014") + `<circle cx="1038" cy="${436 + i * 50}" r="9" fill="${G}"/>` + rect(1054, 431 + i * 50, 54, 8, 4, M)).join("") +
    tile("react", 612, 44, 104) + tile("html5", 742, 44, 104) + tile("nodejs", 872, 44, 104),
  700,
);

/* ---------- Kharar branch: shopfront at night with a "Coming soon" banner ---------- */
const signLogo = `data:image/png;base64,${(await sharp("public/images/rank-logo.png").resize({ width: 640 }).png().toBuffer()).toString("base64")}`;
const win = (x, y, w, h) =>
  rect(x, y, w, h, 8, G, 'opacity=".25" filter="url(#glow)"') + rect(x, y, w, h, 8, "#12300c", `stroke="${G}" stroke-opacity=".5" stroke-width="2"`) + `<path d="M${x + w / 2} ${y}v${h}" stroke="${G}" stroke-opacity=".35" stroke-width="2"/>`;
const desk = (x) => rect(x, 470, 92, 8, 4, M) + rect(x + 18, 428, 56, 38, 5, "#050905", `stroke="${G}" stroke-width="2"`) + rect(x + 26, 438, 30, 5, 2, G) + rect(x + 26, 449, 20, 5, 2, L) + rect(x + 10, 478, 5, 46, 2, M) + rect(x + 77, 478, 5, 46, 2, M);
const kharar = frame(
  // neighbouring buildings
  rect(40, 250, 190, 340, 6, "#0b150b") + rect(970, 210, 190, 380, 6, "#0b150b") +
    [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => rect(68 + c * 48, 282 + r * 62, 26, 34, 3, G, `opacity="${(r + c) % 3 ? 0.1 : 0.3}"`) + rect(998 + c * 48, 242 + r * 62, 26, 34, 3, G, `opacity="${(r * c) % 2 ? 0.28 : 0.1}"`))).join("") +
    // shop
    rect(210, 110, 780, 480, 14, "#0e190e", `stroke="${G}" stroke-opacity=".4" stroke-width="2"`) +
    rect(250, 138, 700, 170, 16, G, 'opacity=".3" filter="url(#glow)"') + rect(250, 138, 700, 170, 16, "#030603", `stroke="${G}" stroke-width="3"`) +
    `<image href="${signLogo}" x="420" y="146" width="360" height="154" preserveAspectRatio="xMidYMid meet"/>` +
    win(250, 372, 250, 176) + win(700, 372, 250, 176) + desk(272) + desk(384) + desk(722) + desk(834) +
    // door
    rect(530, 372, 140, 218, 8, "#0a140a", `stroke="${G}" stroke-opacity=".6" stroke-width="3"`) + rect(546, 390, 108, 120, 6, "#12300c") + `<circle cx="652" cy="500" r="6" fill="${L}"/>` +
    // ground
    `<path d="M0 590H1200" stroke="${G}" stroke-opacity=".5" stroke-width="3"/><ellipse cx="600" cy="600" rx="430" ry="26" fill="${G}" opacity=".16"/>` +
    // banner
    `<g transform="rotate(-3 600 352)">` + rect(330, 312, 540, 84, 14, "#000", 'opacity=".6" filter="url(#soft)" transform="translate(0 12)"') + rect(330, 312, 540, 84, 14, "url(#brand)") + text("COMING SOON", 600, 371, 50, "#04120a", 'text-anchor="middle" font-weight="800" letter-spacing="7"') + "</g>",
);

for (const [id, svg] of Object.entries({ "art-marketing": marketing, "art-training": training, "art-webdev": webdev, "art-kharar": kharar })) {
  const out = await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(`public/photos/${id}.webp`);
  console.log(id, `${(out.size / 1024) | 0} KB`);
}
if (process.argv[2]) {
  const parts = await Promise.all([kharar].map((s) => sharp(Buffer.from(s)).resize(800).toBuffer()));
  await sharp({ create: { width: 800, height: 450, channels: 3, background: "#000" } }).composite(parts.map((input, i) => ({ input, left: 0, top: i * 460 }))).jpeg({ quality: 90 }).toFile(process.argv[2]);
}
