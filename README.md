# Mizar

A free link-in-bio page for Jekyll and GitHub Pages. Your photo, name and a few words, one main button, your social icons and a list of links, laid out like a writer's page rather than a stack of identical buttons. Everything lives in one file.

**[Live demo](https://mizar.tortoizthemes.com)** · MIT licence · by [Tortoiz Themes](https://tortoizthemes.com)

## What you get

- **One file to edit.** Your profile, links, icons, colours and even the theme's own few words are in `_data/mizar.yml`, with a comment on every field.
- **Free hosting on GitHub Pages.** No GitHub Actions, no build tools, no custom plugins. Edit the file on github.com and your page updates in about a minute.
- **Links that tell people where they go.** Each link can have a small label ("Newsletter", "Podcast") and a one-line note, and shows the site it leads to, so visitors know what they're tapping.
- **Three colour presets** (ink, moss, clay), each with a light and a dark version. Pick one with one line.
- **Light and dark mode.** It follows the visitor's phone or computer, with a switch that remembers their choice.
- **Fast.** One small font, all CSS inside the page, under 1 KB of JavaScript, and no requests to anyone else's servers.
- **Accessible.** Every colour pair passes WCAG AA in both modes, every button is at least 44 px tall, and every icon has a name for screen readers.
- **Share-ready.** A share picture for social media, a sitemap, and structured data that tells search engines who the page is about.

## Quick start

1. Click **Use this template** at the top of this page, then **Create a new repository**.
2. Name it `your-username.github.io`. (Any other name works too; see the note below.)
3. In the new repository, open **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. Open `_data/mizar.yml`, click the pencil icon, change it to your name, words and links, and commit.
5. Open `_config.yml` the same way and set `title`, `description` and `url` (`https://your-username.github.io`).

Your page is live at `https://your-username.github.io` a minute or two later. Paste that address into your Instagram, TikTok, X or YouTube bio.

Named the repository something else, like `links`? Then your page lives at `https://your-username.github.io/links`: set `url: "https://your-username.github.io"` and `baseurl: "/links"` in `_config.yml`.

Want your own domain, like `links.yourname.com`? Add it under **Settings → Pages → Custom domain**, and set `url` to it.

## Edit your page

All of it is in `_data/mizar.yml`:

```yaml
preset: ink            # ink | moss | clay
color_scheme: auto     # auto follows the visitor | light | dark

profile:
  name: Mizar Hale
  avatar: /assets/images/avatar.svg   # empty = your initials
  line: Essays on slow work · Lisbon
  bio: Writing *The Long Way*, a weekly letter about doing fewer things, better.
  button:                             # your one main link; delete to hide
    label: Subscribe to the letter
    url: https://example.com/subscribe

links:
  - group: Newsletter                 # optional small label
    title: Read this week's letter
    url: https://example.com/letters/41
    note: On keeping a notebook you never reread   # optional
  - title: An old essay
    url: https://example.com/essays/draft
    hidden: true                      # stays in the file, off the page

social:
  - icon: instagram
    url: https://instagram.com/you
  - icon: email
    url: mailto:you@example.com
```

- **Links** can go to a web page, an email address (`mailto:you@example.com`), a phone number (`tel:+15550100`) or a file in your repository (`/assets/cv.pdf`).
- **Social icons:** instagram, x, threads, bluesky, mastodon, linkedin, youtube, tiktok, github, medium, substack, spotify, website and email. Any other name shows a globe. Add `label:` to change what screen readers say.
- **Bio:** `*stars*` make words bold and `[text](https://…)` makes a link.
- **Your photo:** put a square picture (at least 192 × 192, JPG, PNG or WebP) in `assets/images/` and set `avatar:` to its path.
- **Share picture:** the image shown when someone shares your page. Set `share_image:` to a 1200 × 630 JPG or PNG. Leave it empty and your avatar is used instead (unless it's an SVG, which social sites can't show).
- **Another language:** change the lines under `words:` at the bottom of the file, and set `lang:` in `_config.yml`.

## Colours and fonts

- The presets live in `_includes/css/tokens.css`. To make your own, copy the `moss` line, change the two colours (one for light mode, one for dark) and use its name in `preset:`. Check that white text on your light colour still reads well.
- Your name and bio use Source Serif 4 (self-hosted, 51 KB). Everything else uses each visitor's own system font.
- The CSS is plain CSS, not Sass, because GitHub Pages runs an old Sass that can't read modern CSS.

## The footer credit

The footer says "Theme by Tortoiz Themes" with a link. It's how other people find this free theme, so we'd be grateful if you keep it. To remove it, set `credit: false` under `footer:` in `_data/mizar.yml`.

## Need more than one page?

Mizar is one page on purpose. If you need a blog, a portfolio or a full website, take a look at our Jekyll themes:

- [Alcor](https://tortoizthemes.com/products/alcor/) (free): a one-page site for freelancers and studios
- [Spica](https://tortoizthemes.com/products/spica/): a personal blog with a fixed sidebar
- [Capella](https://tortoizthemes.com/products/capella/): an editorial blog and magazine
- [Izar](https://tortoizthemes.com/products/izar/): a developer portfolio

All Tortoiz themes: [tortoizthemes.com](https://tortoizthemes.com)

## Run it on your computer

You need Ruby and Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. The `Gemfile` uses the same versions GitHub Pages runs (Jekyll 3.10), so what you see locally is what goes live.

## Licence

MIT, for the code, the demo avatar and the share picture. Source Serif 4 is under the SIL Open Font License, and the brand icons come from [Simple Icons](https://simpleicons.org) (CC0). See [LICENSE](LICENSE).
