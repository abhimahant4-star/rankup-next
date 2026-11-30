import * as cheerio from "cheerio";
import fs from "fs";
const $ = cheerio.load(fs.readFileSync(process.argv[2], "utf8"));
$("script,style,svg,noscript,link,meta,canvas").remove();
$("*").each((_, el) => { const a = el.attribs || {}; for (const k of Object.keys(a)) if (!["class","href","src","alt","id"].includes(k)) delete a[k]; });
let h = $(process.argv[3] || "body").html();
h = h.replace(/\n\s*\n/g, "\n").replace(/^\s+/gm, "");
process.stdout.write(h);
