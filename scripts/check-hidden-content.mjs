import fs from "node:fs";
import path from "node:path";

// Detect invisible bidi/zero-width characters often abused for hidden prompt text
const SUSPICIOUS_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

const files = walk(path.resolve("skills"));
let findings = 0;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const matches = text.match(SUSPICIOUS_RE);
  if (matches) {
    console.error(`WARN [${path.relative(process.cwd(), file)}]: ${matches.length} invisible Unicode control char(s)`);
    findings++;
  }
}

console.log(`Scanned ${files.length} markdown files; ${findings} file(s) with invisible Unicode characters.`);
