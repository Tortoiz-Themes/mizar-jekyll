# Changelog

## 1.2.0 (2026-12-22)

- **Click counts.** With `analytics:` on, Plausible, Umami and GoatCounter now count clicks on your button, social icons and links by name, such as "Instagram". Google Analytics counts clicks to other sites by address, on its own.
- Plausible now loads its `script.tagged-events.js`. If you host Plausible yourself and set `script:`, change the end of that address to match, or clicks won't be counted.

## 1.1.0 (2026-12-20)

- **Link pictures.** Add `image:` to a link for a small square picture beside it.
- **Headings between links.** A line with only `heading:` starts a new group under a small heading.
- **50 social icons**, up from 14: Facebook, WhatsApp, Telegram, Discord, Twitch, Patreon, Ko-fi, Bandcamp, Apple Music and more, plus a phone icon.
- **Analytics, if you want it.** Set `analytics:` for Plausible, Umami, GoatCounter or Google Analytics. Off unless you fill it in.
- Still no GitHub Actions and no plugins beyond GitHub's own: everything above works on plain GitHub Pages.

## 1.0.1 (2026-12-08)

- The demo page now belongs to "Mizar", with plain sample links, and the tab title reads "Mizar — Link-in-bio theme for Jekyll". New share picture to match.

## 1.0.0 (2026-12-07)

First release: a one-page link-in-bio theme for Jekyll and GitHub Pages.

- Profile (avatar or initials, name, one line, bio), a main button, social icons and a list of links, all set in `_data/mizar.yml`.
- Three colour presets (ink, moss, clay), light and dark mode with a remembered switch.
- Source Serif 4 for the name and bio, the system font for everything else.
- Share picture, ProfilePage structured data, sitemap and a 404 page.
