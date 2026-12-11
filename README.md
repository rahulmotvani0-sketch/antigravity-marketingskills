# Antigravity Marketing Skills

53 ready-to-use marketing skills packaged for **Google Antigravity** (`~/.gemini/config/skills/`).

> **Attribution:** These skills are sourced from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) by Corey Haines under the **MIT License** (see [LICENSE](LICENSE)). This repository packages them with a one-command installer tailored for Google Antigravity.

## Quick Install (Google Antigravity)

### Linux / macOS
```bash
git clone https://github.com/rahulmotvani0-sketch/antigravity-marketingskills.git
cd antigravity-marketingskills
./install.sh
```

By default, skills are installed into `~/.gemini/config/skills/`. To install elsewhere:
```bash
ANTIGRAVITY_SKILLS_DIR="/path/to/skills" ./install.sh
```

### Windows (PowerShell)
```powershell
git clone https://github.com/rahulmotvani0-sketch/antigravity-marketingskills.git
$dest = "$HOME\.gemini\config\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "antigravity-marketingskills\skills\*" $dest
```

## Included Skills (53)

- **Conversion & Optimization:** `ab-testing`, `cro`, `onboarding`, `paywalls`, `popups`, `signup`, `offers`, `pricing`
- **Content & Copy:** `copywriting`, `copy-editing`, `content-strategy`, `social`, `video`, `image`, `emails`, `sms`, `cold-email`
- **SEO & Discovery:** `seo-audit`, `ai-seo`, `programmatic-seo`, `schema`, `site-architecture`, `link-building`, `aso`, `directory-submissions`
- **Growth & Acquisition:** `ads`, `ad-creative`, `launch`, `lead-magnets`, `free-tools`, `referrals`, `co-marketing`, `community-marketing`, `influencer-marketing`, `events`, `public-relations`, `marketing-ideas`, `marketing-loops`
- **Strategy & Research:** `product-marketing`, `marketing-plan`, `marketing-council`, `marketing-psychology`, `competitors`, `competitor-profiling`, `customer-research`, `reverse-engineer-marketing`, `churn-prevention`
- **Analytics & Revenue Ops:** `analytics`, `attribution`, `conversion-tracking`, `revops`, `sales-enablement`, `prospecting`

## License

MIT License — see [LICENSE](LICENSE). Original skills copyright (c) 2025 Corey Haines.
