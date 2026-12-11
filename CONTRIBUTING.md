# Contributing

Contributions are welcome! To add or improve a skill:

1. Create or edit `skills/<skill-name>/SKILL.md` with valid YAML frontmatter:
   ```yaml
   ---
   name: your-skill-name
   description: "Clear trigger description explaining when an agent should load this skill."
   metadata:
     version: 1.0.0
   ---
   ```
2. Keep `SKILL.md` focused and practical; put deeper checklists or examples in `skills/<skill-name>/references/`.
3. Add or update `skills/<skill-name>/evals/evals.json` with realistic prompts.
4. Run validation locally before opening a PR:
   ```bash
   node scripts/validate-skills.mjs
   node scripts/check-hidden-content.mjs
   ```
