# Design direction

Direction format from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Inventory

Things that belong to this page and not to a generic developer portfolio:

- Marlon Amos Makuyana, Johannesburg, South Africa (Africa/Johannesburg, SAST)
- He is a builder, developer and entrepreneur, and he runs a fireplace business
- Felonzo Fireplaces: the business, and the website he redesigned
- FelonzoBuy: a South African marketplace (Expo / React Native, Express, Postgres on Supabase, Render, JWT, image storage, seller KYC, Android build for testers). The app’s own accent is hearth ember `#9a3412`, and its mark is a small fireplace
- SmartStock AI: WhatsApp-first assistant for small shops. Agents for intake, inventory, invoices, forecasting, insights, and growth, coordinated by an orchestrator
- StudyChommie: Django student community. Rooms, shared papers and projects, teammates, a rand marketplace, and an AI-hosted classroom (a syllabus becomes a week, a test and a leaderboard). Its own accent is a lime paper mark `#d6f34a`
- The public code is at github.com/makuyana

No client logos, testimonials, traffic numbers or employers are on the page. None were given.

## Direction

- **Product.** The first link Marlon sends when someone asks what he builds: software, and a fireplace business, from Johannesburg.
- **Character.** Exact, hands-on, and loud in the colour.
- **World.** Night in Johannesburg, so the work can be bright. The page is a dark field. Each build arrives as its own solid colour: fire orange, market gold, shop green, study blue.
- **Moments.**
  1. The hero grate is a canvas of those four colours. The bars keep a slow wave and lean toward the pointer. Johannesburg and the live SAST time sit in the corner.
  2. Scrolling moves through full-bleed colour blocks, one per project, with the product frame sitting on that colour. Felonzo Fireplaces is fire, FelonzoBuy is gold, SmartStock is a WhatsApp green, StudyChommie is electric blue.
- **Signature.** Four bars, one per project colour, in the favicon, the nav, and the night-section labels.

This replaces the earlier single-ember paper sheet. Marlon asked for a portfolio that does not look like his other sites. Colour is allowed to be confident. It is still flat colour, not a purple-to-blue glow, not gradient text, not sparkle.

Idea: on this page, the four builds are four colours, and the hero is the grate where they move together.

Competitor test: “a developer portfolio with a gradient name and three cards” still fits any other person. A hearth section whose fire is inventory does not.

## Argument

1. He builds specific things, and you can see them.
2. The tools listed are the ones those projects use.
3. He is in Johannesburg, and the real links are the ones filled in.

## Tokens

Dark field, then four solid hues. Hex values also live in `palette` inside `src/site.ts`.

| Role | Value |
| --- | --- |
| Page | `#0c0e0b` |
| Card | `#171915` |
| Raised | `#24261f` |
| Ink | `#f6f1e6` |
| Secondary | `#c9c2b6` |
| Muted | `#9c958a` |
| Fireplaces | `#ff4b1f` on `#1a0903` |
| FelonzoBuy | `#ffe14a` on `#1a1400` |
| SmartStock | `#1ed760` on `#04150c` |
| StudyChommie | `#2a52e8` on `#f4f7ff` |

Text on each band is the ink listed with it, and both pairings clear 4.5:1. The night page uses cream on near-black.

Type stays Newsreader, Instrument Sans, and IBM Plex Mono. Weights stay 400–600. Sentence case.

Easing stays `cubic-bezier(0.22, 1, 0.36, 1)`. The grate animates with transform-free canvas paints and pauses off screen. Scroll reveals and hover lifts use transform and opacity. `prefers-reduced-motion` holds the grate on one frame and drops the reveals. Lenis still runs for a mouse only.

## What this page refuses

Purple-to-blue gradients, glowing orbs, gradient text, emoji icons, sparkle badges, hype lines, exclamation marks, greeting headlines, skill bars, and a centered stack of equal cards.
