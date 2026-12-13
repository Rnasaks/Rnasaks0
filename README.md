# RNASAKS 2.0 — Cyber Interface

A bilingual (English + বাংলা), responsive static portfolio and browser utility hub.

## Features

- Futuristic dark interface with neon green/cyan accents, glass panels, responsive layout, motion effects, and reduced-motion support.
- English/Bangla language toggle.
- About, capabilities, projects, community, and contact sections.
- Telegram profile: [@Rnasaks0](https://t.me/Rnasaks0)
- Telegram channel: [BD Hackers](https://t.me/bdhackers0)
- GitHub: [Rnasaks](https://github.com/Rnasaks)
- Browser utilities:
  - Public IP information (external lookup via ipwho.is; public IP is shared with that provider)
  - DNS lookup (Cloudflare DNS-over-HTTPS)
  - URL parser (local)
  - SHA-256 / SHA-512 hash generator (local Web Crypto)
  - JSON formatter (local)
  - Regex tester (bounded input)
  - Password strength meter (local; does not transmit or store input)

## Run locally

No build tools or dependencies are required. Open \`index.html\` in a browser, or run a static server:

\`\`\`bash
python -m http.server 8080
\`\`\`

Then open \`http://localhost:8080\`.

## Deploy to Vercel

The repository root contains \`index.html\`, \`favicon.svg\`, \`vercel.json\`, and the \`assets/\` folder. Use **Framework Preset: Other** and **Root Directory: ./**. No build command or output directory is required.

## Privacy and responsible use

- The IP and DNS tools call third-party public services; their use is disclosed in the interface.
- Other utilities run locally in the browser.
- This package does not include port scanning, exploitation, credential collection, or intrusive testing features.
- Add only verified personal achievements, certifications, and project claims before publishing.
