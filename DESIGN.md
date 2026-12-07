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
- **Character.** Exact, hands-on, restrained.
- **World.** A deep navy field, the colour of a night desk. One blue is the only accent. Projects are told apart by what they show, not by a different hue.
- **Moments.**
  1. The hero is a bar field in navy, slate and that one blue. The motion is a slow wave. The pointer shifts the emphasis. Johannesburg and the live SAST time sit in the corner.
  2. The four projects share one treatment: type on the left or right, the product frame beside it, a hairline between them.
- **Signature.** Three bars in the accent blue, used as the favicon and beside section labels.

Marlon asked for this after the multi-colour version. One palette, professional, the same on every section.

Idea: on this page, the work sits in one navy room, and the only colour that moves is a single blue.

Competitor test: “a developer portfolio with a gradient name and three cards” still fits any other person. A hearth section whose fire is inventory does not.

## Argument

1. He builds specific things, and you can see them.
2. The tools listed are the ones those projects use.
3. He is in Johannesburg, and the real links are the ones filled in.

## Tokens

One palette. The values live in `palette` in `src/site.ts`, and the page reads them from there.

| Role | Value |
| --- | --- |
| Page | `#0b1220` |
| Raised | `#111a2e` |
| Card | `#162033` |
| Ink | `#f8fafc` |
| Secondary | `#94a3b8` |
| Muted | `#7d8da3` |
| Accent | `#3b82f6` |
| Text on the accent | `#0b1220` |

Near-white and slate on navy clear 4.5:1. Navy text on the blue button does too. The accent as a link on navy also clears it.

Type stays Newsreader, Instrument Sans, and IBM Plex Mono. Weights stay 400–600. Sentence case.

Easing stays `cubic-bezier(0.22, 1, 0.36, 1)`. The hero bars move slowly and pause off screen. `prefers-reduced-motion` holds them on one frame. Hover lifts are 4px, transform only. Lenis still runs for a mouse only.

## What this page refuses

Purple-to-blue gradients, glowing orbs, gradient text, emoji icons, sparkle badges, hype lines, exclamation marks, greeting headlines, skill bars, and a centered stack of equal cards.
