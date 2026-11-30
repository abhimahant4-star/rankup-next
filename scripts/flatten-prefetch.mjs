// Post-build fix for `output: "export"` in Next 16: segment-prefetch payloads are written as nested
// folders (e.g. about/__next.about/__PAGE__.txt) but the client router requests the dot-joined name
// (about/__next.about.__PAGE__.txt). Copy each nested file to its flat name so prefetches resolve.
import fs from "fs";
import path from "path";

const OUT = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) flatten(full, dir, entry.name);
    else walk(full);
  }
}

function flatten(dir, base, prefix) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(full, base, name);
    else {
      fs.copyFileSync(full, path.join(base, name));
      copied++;
    }
  }
}

walk(OUT);
console.log(`flatten-prefetch: ${copied} prefetch files copied`);
