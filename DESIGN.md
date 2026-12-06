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
- **Character.** Exact, hands-on, a little warm.
- **World.** A drawing sheet in a Highveld workshop. Plaster-warm paper, charcoal ink, cut masonry, one ember. The firebox is where the heat and the stock live.
- **Moments.**
  1. The hero is an interactive section through a hearth. Cut brick is dark poche. The opening is paper. Bars in the opening are a stock of heat and follow the pointer. A title block carries Johannesburg and the live SAST time.
  2. Each project is shown as itself, in a frame: the Felonzo site as a page with a fireplace elevation, FelonzoBuy as the browse screen of the app, SmartStock as a WhatsApp thread beside its agents, StudyChommie as a ruled classroom week and a leaderboard.
- **Signature.** The Felonzo fireplace mark (chimney, opening, hearth), in ember, used as the favicon, the nav mark, and the mark before every section label. One mark, not a set of icons.

Idea: on this page, a fireplace section becomes the instrument. The flue is a title block, the fire is stock, and the projects sit on the sheet like drawings pinned beside it.

Competitor test: “a developer portfolio with a gradient name and three cards” still fits any other person. A hearth section whose fire is inventory does not.

## Argument

1. He builds specific things, and you can see them.
2. The tools listed are the ones those projects use.
3. He is in Johannesburg, and the real links are the ones filled in.

## Tokens

Warm ramp, landing page (the world is plaster and soot):

| Role | Value |
| --- | --- |
| Page | `#f7f4ee` |
| Card | `#fdfbf7` |
| Raised | `#efe9df` |
| Ink | `#1f1b16` |
| Secondary | `#5e554a` |
| Muted | `#6f675c` |
| Hairline | ink at 8% |
| Accent | `#9a3412` (the ember already used in FelonzoBuy) |

Accent on the page and white on the accent both clear 4.5:1. The primary button is ink, not ember, so the accent stays on the mark, the fire, and focus.

Type: Newsreader for headlines (500), Instrument Sans for the interface (400–500, 600 only on the nav wordmark), IBM Plex Mono for the sheet, indexes and time. StudyChommie previews use Space Grotesk, because that is the product’s face. Weights stay in 400–600. Sentence case. Display tracking no tighter than `-0.02em`.

Easing, everywhere: `cubic-bezier(0.22, 1, 0.36, 1)`. Durations 160ms for hover and press, 420ms for entrances, 8px rise, stagger 50ms, at most six items. Lenis runs for a fine pointer only. Touch keeps native scrolling so mid-range phones stay at 60fps. `prefers-reduced-motion` removes the intro, the scroll motion, the hearth animation and Lenis.

Product color stays inside the frames. WhatsApp green and StudyChommie lime do not leak into the navigation, the page or the buttons.

## What this page refuses

Purple-to-blue gradients, glowing orbs, gradient text, emoji icons, sparkle badges, hype lines, exclamation marks, greeting headlines, skill bars, and a centered stack of equal cards.
