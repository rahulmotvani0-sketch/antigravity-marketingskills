# Antigravity Marketing Skills

[![Validate Skills](https://github.com/rahulmotvani0-sketch/antigravity-marketingskills/actions/workflows/validate-skills.yml/badge.svg)](https://github.com/rahulmotvani0-sketch/antigravity-marketingskills/actions/workflows/validate-skills.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**56 ready-to-use marketing skills** packaged for **Google Antigravity** and compatible with Claude Code, OpenAI Codex, Cursor, Windsurf, and any agent supporting the `SKILL.md` open standard.

Covers CRO, copywriting, SEO, AI search optimization (GEO/AEO), paid ads, social content, email, onboarding, analytics, launches, growth engineering, **India-first social marketing**, **direct APK indie game launches**, and **fair-play game UX copy**.

## Quick Install

### Google Antigravity (Linux / macOS)
```bash
git clone https://github.com/rahulmotvani0-sketch/antigravity-marketingskills.git
cd antigravity-marketingskills
./install.sh
```
Installs into `~/.gemini/config/skills/` (override with `ANTIGRAVITY_SKILLS_DIR="/path/to/skills" ./install.sh`).

### Google Antigravity (Windows PowerShell)
```powershell
git clone https://github.com/rahulmotvani0-sketch/antigravity-marketingskills.git
$dest = "$HOME\.gemini\config\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "antigravity-marketingskills\skills\*" $dest
```

### Other AI Coding Agents
- **Claude Code / Codex:** Includes [`.claude-plugin/`](.claude-plugin/) and [`.codex-plugin/`](.codex-plugin/) manifests pointing to `./skills`.
- **Cursor / Windsurf / Custom Agents:** Copy any folder from `skills/` into your agent skills directory.

## All 56 Skills

| Skill | Description |
|---|---|
| [ab-testing](skills/ab-testing/) | When the user wants to plan, run, or read A/B tests, or asks a judgement call on one: is the result real, can we... |
| [ad-creative](skills/ad-creative/) | When the user wants to write or judge ad creative, or asks which ad, hook, or angle to run or kill: headlines, p... |
| [ads](skills/ads/) | When the user wants to plan, run, or fix paid ads on Google, Meta, and LinkedIn, or asks a judgement call on the... |
| [ai-seo](skills/ai-seo/) | When the user wants to get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews), or asks why... |
| [analytics](skills/analytics/) | When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what t... |
| [aso](skills/aso/) | When the user wants to audit or optimize an App Store or Google Play listing, or asks which title, keywords, or... |
| [attribution](skills/attribution/) | When the user wants to work out which marketing drives revenue, or asks whether a channel is really working, whi... |
| [churn-prevention](skills/churn-prevention/) | When the user wants to reduce churn, or asks why customers cancel, whether to offer a discount or pause: cancell... |
| [co-marketing](skills/co-marketing/) | When the user wants co-marketing partners or joint campaigns, or asks whether a partner fits, a size mismatch ma... |
| [cold-email](skills/cold-email/) | When the user wants to write or run B2B cold outbound, or asks whether an opener, reason to reach out, or email... |
| [community-marketing](skills/community-marketing/) | When the user wants to build or grow an online community, or asks whether a community is worth it, where to host... |
| [competitor-profiling](skills/competitor-profiling/) | When the user wants to research competitors into dated profiles, or asks what a rival charges, claims, or is doi... |
| [competitors](skills/competitors/) | When the user wants to create or audit comparison and alternative pages ('X vs Y', 'X alternative', 'best X alte... |
| [content-strategy](skills/content-strategy/) | When the user wants to plan content, or asks which topic or piece to prioritize, what to write about, or why pos... |
| [conversion-tracking](skills/conversion-tracking/) | When the user wants to set up, audit, or fix conversion tracking to Google Ads, Meta, GA4, LinkedIn, and TikTok,... |
| [copy-editing](skills/copy-editing/) | When the user wants to edit, tighten, proofread, or refresh existing copy, or asks whether to keep, cut, or chan... |
| [copywriting](skills/copywriting/) | When the user wants to write or rewrite page copy (homepage, landing, pricing, feature), or asks which headline,... |
| [cro](skills/cro/) | When the user wants more conversions from a page or form, or asks why a page isn't converting, what to change fi... |
| [customer-research](skills/customer-research/) | When the user wants to run or synthesize customer research, or asks what customer quotes, reviews, or feedback r... |
| [directory-submissions](skills/directory-submissions/) | When the user wants to list a product in startup, SaaS, AI, MCP, and review directories, or asks which directori... |
| [emails](skills/emails/) | When the user wants to create or improve automated email sequences, or asks what to send, when, or whether an em... |
| [events](skills/events/) | When the user wants to plan, run, sponsor, or speak at events, or asks whether an event or booth is worth the mo... |
| [fair-play-game-copy](skills/fair-play-game-copy/) | When the user wants transparent, trust-first player copy for games with chance, rewards, virtual coins, or odds:... |
| [free-tools](skills/free-tools/) | When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or... |
| [image](skills/image/) | When the user wants to create, generate, edit, or optimize marketing images, or asks which approach to take (gen... |
| [india-social-marketing](skills/india-social-marketing/) | When the user wants India-first organic social media content in English, Hindi, or Hinglish for Instagram, YouTu... |
| [indie-game-apk-launch](skills/indie-game-apk-launch/) | When the user wants to launch or distribute an Android game or app APK directly from their own website (without... |
| [influencer-marketing](skills/influencer-marketing/) | When the user wants creator, influencer, or ambassador partnerships, or asks which creators fit, what to pay, wh... |
| [launch](skills/launch/) | When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to... |
| [lead-magnets](skills/lead-magnets/) | When the user wants to plan or improve a lead magnet, or asks what to give away for emails or how much to ask in... |
| [link-building](skills/link-building/) | When the user wants backlinks and mentions that lift rankings and AI citations, or asks how to get sites to link... |
| [marketing-council](skills/marketing-council/) | When the user wants several expert takes on a marketing decision, or asks what a famous marketer would say about... |
| [marketing-ideas](skills/marketing-ideas/) | When the user wants marketing ideas or growth tactics for a software product, or asks what to try to get attenti... |
| [marketing-loops](skills/marketing-loops/) | When the user wants a recurring marketing job an AI agent runs on a cadence or trigger, or asks what a weekly or... |
| [marketing-plan](skills/marketing-plan/) | When the user wants a full marketing or go-to-market plan for a client, an advised company, or their own product... |
| [marketing-psychology](skills/marketing-psychology/) | When the user wants to apply psychology to marketing, or asks why buyers behave or value things as they do, or w... |
| [offers](skills/offers/) | When the user wants to design or improve the offer itself, or asks why it isn't selling or how to add urgency ho... |
| [onboarding](skills/onboarding/) | When the user wants better onboarding and activation, or asks why new users don't stick or what the first sessio... |
| [paywalls](skills/paywalls/) | When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask fr... |
| [popups](skills/popups/) | When the user wants to create or improve popups, modals, slide-ins, sticky bars, and banners, or asks whether on... |
| [pricing](skills/pricing/) | When the user wants to set pricing and packaging, or asks what to charge, whether to raise prices, or how to mov... |
| [product-marketing](skills/product-marketing/) | When the user wants to create or update the product marketing context doc (.agents/product-marketing.md), or ask... |
| [programmatic-seo](skills/programmatic-seo/) | When the user wants SEO pages at scale from templates and data, or asks whether a page set will rank or look thi... |
| [prospecting](skills/prospecting/) | When the user wants to find and qualify prospects for outbound, or asks who to target first, which signal to pri... |
| [public-relations](skills/public-relations/) | When the user wants press and media coverage, or asks what to say to a reporter, whether a story is newsworthy,... |
| [referrals](skills/referrals/) | When the user wants referral and affiliate programs or word of mouth, or asks what to reward, how much to pay, o... |
| [reverse-engineer-marketing](skills/reverse-engineer-marketing/) | When the user wants to know how another company grew and what to copy, or asks what a competitor did and when: a... |
| [revops](skills/revops/) | When the user wants to design revenue operations, or asks when a lead is ready for sales or why sales and market... |
| [sales-enablement](skills/sales-enablement/) | When the user wants sales collateral, or asks what to give a champion or rep, or how to answer an objection or m... |
| [schema](skills/schema/) | When the user wants to add, fix, or validate schema markup (JSON-LD), or asks which type fits a page or whether... |
| [seo-audit](skills/seo-audit/) | When the user wants to audit or diagnose SEO, or asks why traffic dropped, a page won't rank, or whether a setup... |
| [signup](skills/signup/) | When the user wants better signup, registration, and trial start flows, or asks which fields or steps to cut or... |
| [site-architecture](skills/site-architecture/) | When the user wants to plan or restructure a website, or asks which pages they need or where something belongs:... |
| [sms](skills/sms/) | When the user wants SMS, MMS, or WhatsApp marketing, or asks whether texting is worth it or a message is allowed... |
| [social](skills/social/) | When the user wants organic social content for LinkedIn, X, Instagram, TikTok, or Facebook, or asks what to post... |
| [video](skills/video/) | When the user wants to create video with AI tools or code, or asks which approach to use (screen recording, AI a... |

## Validation & Security

Run the same checks used in CI:
```bash
node scripts/validate-skills.mjs
node scripts/check-hidden-content.mjs
```

## Contributing & Changelog

- See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on adding or updating skills.
- See [VERSIONS.md](VERSIONS.md) for release notes.

## License

MIT License — see [LICENSE](LICENSE).
