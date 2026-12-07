# Contributing to Mizar

Thanks for helping. Mizar stays small on purpose, so the best changes are small too: a new icon, a translation, a colour preset, a bug fix. For anything bigger, open an issue first so we can agree on it before you spend time.

## Good first changes

Look for issues labelled [good first issue](https://github.com/Tortoiz-Themes/mizar-jekyll/labels/good%20first%20issue). The usual ones:

- **A social icon.** Add a `when` line to `_includes/icon.html` (take the SVG path from [Simple Icons](https://simpleicons.org), which is CC0) and its screen-reader name to `_includes/icon-label.html`. Add the name to the icon list in `_data/mizar.yml` and the README.
- **A translation.** Post the `words:` block from `_data/mizar.yml` in your language in an issue. We collect them in the docs so people can copy them.
- **A colour preset.** Add one `[data-preset='name']` line to `_includes/css/tokens.css` with a light and a dark colour, add the same colours to `scripts/contrast.mjs`, and run `node scripts/contrast.mjs`. It must say "all pass".

## Run it on your computer

You need Ruby and Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. The `Gemfile` matches what GitHub Pages runs (Jekyll 3.10), so don't add plugins GitHub Pages doesn't support.

## Four checks every change must pass

Look at the page at **1280 px** and **375 px** wide, in **light and dark** mode (your browser's device toolbar does both):

1. **No text smaller than 12 px.**
2. **Every link and button is at least 44 px tall** on a phone (links inside the bio are the exception).
3. **No sideways scrolling**, even with a very long name or link title.
4. **Every colour pair passes WCAG AA** (`node scripts/contrast.mjs` for presets).

Also: plain CSS only (GitHub Pages can't read modern Sass), no new JavaScript unless there's no other way, and no requests to other servers.

## Pull requests

- One change per pull request, with a line on what it does and a screenshot if it changes how the page looks.
- Keep the demo content fictional: example.com links only.
- By sending a pull request you agree it's released under the [MIT licence](LICENSE).
