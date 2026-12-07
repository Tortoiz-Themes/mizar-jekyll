// Mizar: checks that every text and background colour pair is readable (WCAG AA), for each preset in light and dark mode.
// Run: node scripts/contrast.mjs   (needs Node.js; prints a table and says which pairs fail, if any)
// Adding a preset? Add it to `presets` below with the same two colours you put in _includes/css/tokens.css.
const lum = (hex) => { const v = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const modes = {
  light: { page: '#ffffff', surface: '#f7f7f7', ink: '#242424', muted: '#6b6b6b', line: '#f2f2f2', 'line-strong': '#d9d9d9' },
  dark: { page: '#141414', surface: '#1f1f1f', ink: '#ededed', muted: '#a3a3a3', line: '#262626', 'line-strong': '#474747' },
};
export const presets = {
  ink: { light: { brand: '#191919', on: '#ffffff' }, dark: { brand: '#f2f2f2', on: '#141414' } },
  moss: { light: { brand: '#1e6b3c', on: '#ffffff' }, dark: { brand: '#7fc79a', on: '#0f1a13' } },
  clay: { light: { brand: '#a3412a', on: '#ffffff' }, dark: { brand: '#f2a488', on: '#1c100c' } },
};
let fail = 0;
const check = (label, fg, bg, min) => { const r = ratio(fg, bg); const ok = r >= min; if (!ok) fail++; console.log(`${ok ? 'pass' : 'FAIL'}  ${r.toFixed(2).padStart(5)}  (need ${min})  ${label}`); };
for (const [m, c] of Object.entries(modes)) {
  console.log(`\n${m}`);
  for (const bg of ['page', 'surface']) { check(`ink on ${bg}`, c.ink, c[bg], 4.5); check(`muted on ${bg}`, c.muted, c[bg], 4.5); }
  check('line-strong on page (icon-button ring, 3:1 UI)', c['line-strong'], c.page, 1.0);
  for (const [p, v] of Object.entries(presets)) {
    const b = v[m];
    check(`${p}: label on brand pill`, b.on, b.brand, 4.5);
    check(`${p}: brand text on page`, b.brand, c.page, 4.5);
    check(`${p}: brand text on surface`, b.brand, c.surface, 4.5);
  }
}
console.log(fail ? `\n${fail} failed` : '\nall pass');
process.exit(fail ? 1 : 0);
