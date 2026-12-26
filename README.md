# Mizar: a free link-in-bio theme for Jekyll

Your own Linktree-style page on GitHub Pages, set up in one YAML file. For writers, creators and anyone who needs one link for their social bios, without another account, ads or tracking.

**[Live demo](https://mizar.tortoizthemes.com)** · **[Use this template](https://github.com/new?template_name=mizar-jekyll&template_owner=Tortoiz-Themes)** · **[Docs](https://tortoizthemes.com/docs/mizar/)** · MIT licence

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/screenshot-dark.jpg">
  <img src=".github/readme/screenshot-light.jpg" alt="Mizar on a desktop screen and a phone: a round avatar, the name Mizar, a short bio, a black Subscribe button, social icons and a list of links with small grey labels.">
</picture>

On 7 December 2026, Google PageSpeed Insights gave the demo 100 for Performance, Accessibility, Best Practices and SEO, on mobile and desktop.

Prefer Astro? [Mizar for Astro](https://github.com/Tortoiz-Themes/mizar-astro) looks exactly the same ([live demo](https://mizar-astro.tortoizthemes.com)). The Astro version also shows live data (your newest post, a countdown, GitHub stars) and makes a QR code of your page. Pick the one that fits the tools you like.

## Quick start: 5 steps, no terminal

1. Click **[Use this template](https://github.com/new?template_name=mizar-jekyll&template_owner=Tortoiz-Themes)**, then **Create repository**.
2. Name it `your-username.github.io`. (Any other name works too; see the note below.)
3. In the new repository, open **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. Open `_data/mizar.yml`, click the pencil icon, change it to your name, words and links, and commit.
5. Open `_config.yml` the same way and set `title`, `description` and `url` (`https://your-username.github.io`).

Your page is live at `https://your-username.github.io` a minute or two later. Paste that address into your Instagram, TikTok, X or YouTube bio.

> [!IMPORTANT]
> Use **Use this template**, not **Fork**. A template gives you a clean copy of your own. A fork stays linked to this repository, so your personal changes can end up as pull requests here.

- **Another repository name**, like `links`? Your page lives at `https://your-username.github.io/links`: set `url: "https://your-username.github.io"` and `baseurl: "/links"` in `_config.yml`.
- **Your own domain**, like `links.yourname.com`? Add it under **Settings → Pages → Custom domain**, and set `url` to it.

## Check your page once it's live

Before you share your address, take two minutes:

1. **Open your page.** Every picture, icon and link shows, and the address starts with `https://`.
2. **Check the share card.** Paste your address into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/). The card shows your title, description and share picture.
3. **Test it on a phone, signed out.** Open your page in a private tab and tap every button, icon and link. Each one opens the right public profile, even if the app opens instead of the browser or the site asks visitors to sign in.

The [full checklist](https://tortoizthemes.com/docs/mizar/deploy/#check-your-page-once-its-live) says what to do when something looks wrong.

## What you get

- **One file to edit.** Profile, links, icons, colours and the theme's own few words all live in `_data/mizar.yml`, with a comment on every field.
- **Free hosting on GitHub Pages.** No GitHub Actions, no build tools, no custom plugins. Edit on github.com and the page updates in about a minute.
- **Links that say where they go.** Each link can have a small label ("Newsletter", "Podcast"), a one-line note and a small picture, and shows the site it leads to. Headings split a long list into groups.
- **A featured link.** One line makes a link stand out from the rest.
- **Launch mode.** One setting sends every visitor straight to a new book, a sale or an event, then your page comes back by itself.
- **A badge after your name,** if you want one: a small tick in your preset's colour.
- **A "Save my contact" button,** if you want it. It opens a contact card people can add to their phone.
- **50 social icons,** from Instagram, TikTok and YouTube to Patreon, Ko-fi, Bandcamp and Discord.
- **Six colour presets** (ink, moss, clay, sea, plum, rose), each with a light and a dark version, picked with one line.
- **Light and dark mode** that follows the visitor's device, with a switch that remembers their choice.
- **Fast and private.** One small font, all CSS inside the page, under 1 KB of JavaScript, and no requests to anyone else's servers.
- **Accessible.** Every colour pair passes WCAG AA in both modes, every button is at least 44 px tall, and every icon has a name for screen readers.
- **Share-ready.** A share picture for social media, a sitemap, and structured data that tells search engines who the page is about.
- **Analytics if you want it.** Plausible, Umami, GoatCounter or Google Analytics with two lines of settings, including which links get clicked. Off until you add them.

## What Mizar is not

- **Not a website.** It's one page on purpose. For a blog or portfolio, see [Need more than one page?](#need-more-than-one-page) below.
- **No newsletter box or editor built in, and no tracking by default.** Out of the box it sends nothing anywhere, so there's no cookie banner to add. Analytics is there only if you switch it on.
- **Not a hosted service.** Your page lives in your own GitHub repository, and you own every file.

## Edit your page

All of it is in `_data/mizar.yml`:

```yaml
preset: ink            # ink | moss | clay | sea | plum | rose
color_scheme: auto     # auto follows the visitor | light | dark

profile:
  name: Mizar
  avatar: /assets/images/avatar.svg   # empty = your initials
  line: Essays and a weekly letter
  bio: A weekly letter about doing *fewer things, better*.
  button:                             # your one main link; delete to hide
    label: Subscribe to the letter
    url: https://example.com/subscribe

links:
  - group: Newsletter                 # optional small label
    title: Read this week's letter
    url: https://example.com/letters/41
    note: On keeping a notebook you never reread   # optional
    image: /assets/images/letter.jpg  # optional small picture
  - heading: Listen                   # a small heading between links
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
- **Link pictures:** set `image:` to a square picture (at least 112 × 112) in `assets/images/`. It shows beside the link.
- **Headings:** a line with only `heading:` starts a new group of links under a small heading.
- **Featured link:** add `featured: true` to a link and it gets an outline in your preset's colour. Best kept to one link.
- **Scheduled links:** `from:` and `until:` (dates like `2027-03-01`) set the first and last day a link shows. It comes and goes by itself, at midnight UTC.
- **Badge:** set `badge: true` under `profile:` for a small tick after your name. It's decoration, not proof of who you are.
- **Launch mode:** fill in `launch:` with a `url:` and every visitor goes there. `from:` and `until:` (dates like `2027-03-01`) are optional. To see your own page meanwhile, add `?stay` to its address.
- **Contact card:** fill in `contact:` with a `phone:` (in quotes, like `"+1 555 0100"`) or an `email:`, and a "Save my contact" button shows beside your main one. Anyone can read what you put there.
- **Social icons:** instagram, x, threads, bluesky, mastodon, linkedin, youtube, tiktok, github, medium, substack, spotify, facebook, whatsapp, telegram, signal, discord, reddit, pinterest, snapchat, tumblr, pixelfed, twitch, kick, vimeo, soundcloud, applemusic, applepodcasts, bandcamp, patreon, kofi, buymeacoffee, paypal, gumroad, etsy, behance, dribbble, figma, gitlab, devto, goodreads, letterboxd, strava, calendly, orcid, googlescholar, rss, phone, email and website. Any other name shows a globe. Add `label:` to change what screen readers say. Each web link carries `rel="me"`, so Mastodon can verify your page.
- **Analytics:** fill in `analytics:` with `provider:` (plausible, umami, goatcounter or google) and `id:`. It counts visits, and clicks on each link by name (Google: by address). Google Analytics sets cookies, so in many countries you'd need a cookie banner too.
- **Bio:** `*stars*` make words bold and `[text](https://…)` makes a link.
- **Your photo:** put a square picture (at least 192 × 192, JPG, PNG or WebP) in `assets/images/` and set `avatar:` to its path.
- **Share picture:** set `share_image:` to a 1200 × 630 JPG or PNG. Leave it empty and your avatar is used instead (unless it's an SVG, which social sites can't show).
- **Another language:** change the lines under `words:` at the bottom of the file, and set `lang:` in `_config.yml`.

## Colours and fonts

- The presets live in `_includes/css/tokens.css`. To make your own, copy the `moss` line, change the two colours (one for light mode, one for dark) and use its name in `preset:`. Check that text on your colours stays readable with a free contrast checker such as [WebAIM's](https://webaim.org/resources/contrastchecker/) (aim for AA).
- Your name and bio use Source Serif 4 (self-hosted, 51 KB). Everything else uses each visitor's own system font.
- The CSS is plain CSS, not Sass, because GitHub Pages runs an old Sass that can't read modern CSS.

## Bugs and feature ideas

- **Something not working?** [Open an issue](https://github.com/Tortoiz-Themes/mizar-jekyll/issues/new) with your page's address and the browser you used.
- **An idea for Mizar?** [Open an issue](https://github.com/Tortoiz-Themes/mizar-jekyll/issues/new) and tell us what you'd like and why. We read every one and add the ideas that keep Mizar simple.

## Show us your page

Made a page with Mizar? Post the link in **[Show your page](https://github.com/Tortoiz-Themes/mizar-jekyll/discussions)**. We add good ones to a "Built with Mizar" list here.

## The footer credit

The footer says "Theme by Tortoiz Themes" with a link. It's how other people find this free theme, so we'd be grateful if you keep it. To remove it, set `credit: false` under `footer:` in `_data/mizar.yml`.

If Mizar saved you time, a star on this repository helps other people find it.

## Need more than one page?

If you need a blog, a portfolio or a full website, take a look at our Jekyll themes:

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

## Licence and credits

MIT, for the code, the demo avatar and the share picture. See [LICENSE](LICENSE), and [NOTICE](NOTICE) for the font and the brand icons.

- [Source Serif 4](https://github.com/adobe-fonts/source-serif) by Adobe, under the SIL Open Font License.
- Brand icons from [Simple Icons](https://simpleicons.org) (CC0). The brands are trademarks of their owners.
