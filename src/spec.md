# Specification

## Summary
**Goal:** Create a mobile-friendly “Lylaex Anarchy” landing page with a cafe/beige futuristic theme, a prominent Discord link, and live Minecraft server status.

**Planned changes:**
- Build a responsive landing page with the header text “Lylaex Anarchy” and consistent subtle glow styling in a cafe/beige futuristic theme.
- Add a prominent Discord Server button labeled “//lylaex” linking to https://discord.gg/kSVqG6Pqfa (opens safely in a new tab).
- Display static server details: “Up to 900 players”, “CrossPlay Available”, and “Bedrock port: 25246”.
- Fetch live status from https://api.mcsrvstat.us/2/lylaex.pikz.online:25246 and show loading, error, offline/online states, plus live player count and available online stats; refresh periodically.
- Organize content into scannable sections: hero/title, live status panel, server details panel, and call-to-action area.
- Add and reference required generated image assets from `frontend/public/assets/generated`.

**User-visible outcome:** Visitors see a polished, mobile-friendly server landing page with a Discord join button, key server details, and automatically refreshing live server status/player stats.
