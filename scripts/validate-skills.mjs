import fs from "node:fs";
import path from "node:path";

const skillsDir = path.resolve("skills");
const entries = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

let errors = 0;

for (const name of entries) {
  const dir = path.join(skillsDir, name);
  const skillMd = path.join(dir, "SKILL.md");
  if (!fs.existsSync(skillMd)) {
    console.error(`ERROR [${name}]: missing SKILL.md`);
    errors++;
    continue;
  }
  const content = fs.readFileSync(skillMd, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    console.error(`ERROR [${name}]: missing YAML frontmatter in SKILL.md`);
    errors++;
    continue;
  }
  const fm = fmMatch[1];
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  const descMatch = fm.match(/^description:\s*(.+)$/m);
  if (!nameMatch) {
    console.error(`ERROR [${name}]: missing 'name' in frontmatter`);
    errors++;
  } else if (nameMatch[1].trim().replace(/^["']|["']$/g, "") !== name) {
    console.error(`ERROR [${name}]: frontmatter name '${nameMatch[1].trim()}' does not match folder '${name}'`);
    errors++;
  }
  if (!descMatch || descMatch[1].trim().replace(/^["']|["']$/g, "").length < 10) {
    console.error(`ERROR [${name}]: missing or too-short 'description' in frontmatter`);
    errors++;
  }
  const evalsPath = path.join(dir, "evals", "evals.json");
  if (fs.existsSync(evalsPath)) {
    try {
      JSON.parse(fs.readFileSync(evalsPath, "utf8"));
    } catch (err) {
      console.error(`ERROR [${name}]: invalid JSON in evals/evals.json (${err.message})`);
      errors++;
    }
  }
}

for (const manifest of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", ".codex-plugin/plugin.json"]) {
  try {
    JSON.parse(fs.readFileSync(manifest, "utf8"));
  } catch (err) {
    console.error(`ERROR [${manifest}]: invalid JSON (${err.message})`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`OK: validated ${entries.length} skills and 3 plugin manifests.`);
