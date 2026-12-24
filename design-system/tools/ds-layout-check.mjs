#!/usr/bin/env node
// Layout stress check for web screens (rules L-32 to L-36, T-11, T-12, L-30). Run it against the app's
// own build or dev server. It needs Playwright with Chromium in the app (most web apps here have it).
//
//   node design-system/tools/ds-layout-check.mjs --base http://localhost:5173 [--routes /,/library,/settings]
//        [--config ds-layout.config.json] [--shots DIR] [--lang ar] [--json out.json]
//
// For every route it opens the page in Arabic (dir=rtl) at 360 and 412 px wide, at normal text size and
// with a 130 % root font, in light and dark, and fails when:
//   overflow-x      the page is wider than the screen, or an element sticks out of the viewport   (L-32)
//   clipped-text    a text element is cut by its box without an ellipsis                            (T-11, L-04)
//   clipped-control a button, link, input or progress bar is cut by a clipping ancestor             (L-32)
//   uneven-gap      siblings in one list have gaps that differ by more than 2 px                    (L-33)
//   mixed-heights   controls side by side in one row differ in height by more than 2 px             (L-34)
//   under-bar       scrolled content shows through a fixed or sticky top bar                        (L-35)
//
// The check is only as good as the content on screen: the app must show its WORST case. Give it a fixture
// state with very long Arabic titles, many items and items in progress (config: "setup" script path, or
// routes that load fixture data such as /library?fixture=stress). Without such a state it proves little.
//
// Config file (optional), all keys optional:
//   { "base": "http://localhost:5173", "routes": ["/", "/library"], "lang": "ar",
//     "setup": "tests/layout-setup.mjs",        // default export: async (page, route) => {} run before measuring
//     "ignore": [".map-canvas", "[data-scroll-x]"],   // selectors allowed to overflow (real horizontal scrollers)
//     "widths": [360, 412], "fontScales": [1, 1.3], "themes": ["light", "dark"] }
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const cwd = process.cwd();
const cfgPath = path.resolve(cwd, opt('--config', 'ds-layout.config.json'));
const cfg = fs.existsSync(cfgPath) ? JSON.parse(fs.readFileSync(cfgPath, 'utf8')) : {};
const base = opt('--base', cfg.base);
if (!base) { console.error('ds-layout-check: give --base URL (or "base" in ds-layout.config.json)'); process.exit(2); }
const routes = (opt('--routes') ? opt('--routes').split(',') : cfg.routes) || ['/'];
const lang = opt('--lang', cfg.lang || 'ar');
const widths = cfg.widths || [360, 412];
const fontScales = cfg.fontScales || [1, 1.3];
const themes = cfg.themes || ['light', 'dark'];
const ignore = cfg.ignore || [];
const shots = opt('--shots');

let chromium;
try { ({ chromium } = createRequire(path.join(cwd, 'package.json'))('playwright')); }
catch { try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { console.error('ds-layout-check: Playwright is not installed in this project (npm i -D playwright).'); process.exit(2); } }
const setup = cfg.setup ? (await import(pathToFileURL(path.resolve(cwd, cfg.setup)).href)).default : null;

// Runs in the page. Returns a list of findings.
function measure(ignoreSelectors) {
  const out = [];
  const vw = document.documentElement.clientWidth;
  const ignored = el => ignoreSelectors.some(s => { try { return el.closest(s); } catch { return false; } });
  const name = el => {
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${text ? ' "' + text + '"' : ''}`;
  };
  const visible = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
  // A horizontal scroller on purpose: its children may be wider than the screen.
  const inScrollerX = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth + 1) return true; } return false; };
  const clipAncestor = el => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX === 'hidden' || s.overflowX === 'clip' || s.overflowY === 'hidden' || s.overflowY === 'clip') return p; } return null; };

  if (document.documentElement.scrollWidth > vw + 1) out.push({ rule: 'overflow-x', what: `page is ${document.documentElement.scrollWidth}px wide in a ${vw}px viewport` });
  const all = [...document.body.querySelectorAll('*')].filter(el => visible(el) && !ignored(el));
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if ((r.left < -1 || r.right > vw + 1) && !inScrollerX(el) && getComputedStyle(el).position !== 'fixed' && r.width <= vw * 3)
      out.push({ rule: 'overflow-x', what: `${name(el)} spans ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}` });
    // Text cut by its own box with no ellipsis.
    const s = getComputedStyle(el);
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (ownText && (s.overflowX === 'hidden' || s.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis')
      out.push({ rule: 'clipped-text', what: `${name(el)} text is ${el.scrollWidth}px in a ${el.clientWidth}px box` });
    if (ownText && (s.overflowY === 'hidden' || s.overflowY === 'clip') && el.scrollHeight > el.clientHeight + 2 && !s.webkitLineClamp?.match(/\d/))
      out.push({ rule: 'clipped-text', what: `${name(el)} text is ${el.scrollHeight}px tall in a ${el.clientHeight}px box` });
    // A control cut by a clipping ancestor.
    if (el.matches('button, a[href], input, select, textarea, [role="button"], [role="progressbar"], progress')) {
      const c = clipAncestor(el);
      if (c && !inScrollerX(el)) { const cr = c.getBoundingClientRect(); if (r.left < cr.left - 1 || r.right > cr.right + 1) out.push({ rule: 'clipped-control', what: `${name(el)} is cut by ${name(c)}` }); }
    }
  }
  // Uneven gaps and mixed heights among siblings of one container.
  for (const box of all) {
    const kids = [...box.children].filter(k => visible(k) && getComputedStyle(k).position !== 'absolute' && getComputedStyle(k).position !== 'fixed');
    if (kids.length < 3) continue;
    const rects = kids.map(k => k.getBoundingClientRect());
    const sameTag = kids.every(k => k.tagName === kids[0].tagName);
    const stacked = rects.every((r, i) => i === 0 || r.top >= rects[i - 1].bottom - 1);
    if (stacked && sameTag && box.matches('ul, ol, [role="list"], .list, .cards, .rows, [data-list]')) {
      const gaps = rects.slice(1).map((r, i) => Math.round(r.top - rects[i].bottom));
      if (Math.max(...gaps) - Math.min(...gaps) > 2) out.push({ rule: 'uneven-gap', what: `${name(box)} items are ${[...new Set(gaps)].join(', ')}px apart` });
    }
    const inRow = rects.every(r => Math.abs((r.top + r.bottom) / 2 - (rects[0].top + rects[0].bottom) / 2) < 6);
    const controls = kids.filter(k => k.matches('button, select, input, [role="button"], [role="tab"], [role="radio"], .chip, .ds-chip, .ds-select'));
    if (inRow && controls.length >= 2 && controls.length === kids.length) {
      const hs = controls.map(k => Math.round(k.getBoundingClientRect().height));
      if (Math.max(...hs) - Math.min(...hs) > 2) out.push({ rule: 'mixed-heights', what: `${name(box)} controls are ${[...new Set(hs)].join(', ')}px high` });
    }
  }
  return out;
}

// Scroll a little and see whether page content is painted where a fixed or sticky top bar sits.
async function underBar(page) {
  return page.evaluate(async () => {
    const bars = [...document.querySelectorAll('header, [role="banner"], .appbar, .ds-appbar, [data-appbar]')].filter(b => { const p = getComputedStyle(b).position; return p === 'fixed' || p === 'sticky'; });
    if (!bars.length) return [];
    const scroller = document.scrollingElement; if (scroller.scrollHeight <= innerHeight + 40) return [];
    scroller.scrollTo(0, 200); await new Promise(r => setTimeout(r, 150));
    const out = [];
    for (const bar of bars) {
      const s = getComputedStyle(bar), r = bar.getBoundingClientRect();
      const m = s.backgroundColor.match(/rgba?\(([^)]+)\)/); const a = m ? (m[1].split(',')[3] === undefined ? 1 : +m[1].split(',')[3]) : 0;
      if (r.height > 0 && a < 0.95 && !s.backdropFilter?.includes('blur')) out.push({ rule: 'under-bar', what: `top bar background is ${Math.round(a * 100)}% opaque: scrolled content shows through it` });
    }
    scroller.scrollTo(0, 0);
    return out;
  });
}

const browser = await chromium.launch();
const findings = [];
for (const route of routes) for (const width of widths) for (const scale of fontScales) for (const theme of themes) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, colorScheme: theme, locale: lang });
  const label = `${route} · ${width}px · text ${Math.round(scale * 100)}% · ${theme}`;
  try {
    await page.goto(new URL(route, base).href, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(([l, t, sc]) => {
      document.documentElement.lang = l; document.documentElement.dir = ['ar', 'fa', 'he', 'ur'].includes(l) ? 'rtl' : 'ltr';
      document.documentElement.dataset.theme = t; document.documentElement.style.fontSize = sc * 100 + '%';
    }, [lang, theme, scale]);
    if (setup) await setup(page, route);
    await page.evaluate(() => document.fonts && document.fonts.ready); await page.waitForTimeout(250);
    const found = [...await page.evaluate(measure, ignore), ...await underBar(page)];
    for (const f of found) findings.push({ ...f, where: label });
    if (shots && found.length) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, label.replace(/[^\w]+/g, '-') + '.png'), fullPage: true }); }
  } catch (e) { findings.push({ rule: 'error', what: String(e.message).split('\n')[0], where: label }); }
  await page.close();
}
await browser.close();

// One line per distinct problem, with the first place it was seen and how many states show it.
const groups = new Map();
for (const f of findings) { const k = f.rule + '\0' + f.what; const g = groups.get(k) || { ...f, count: 0 }; g.count++; groups.set(k, g); }
const list = [...groups.values()].sort((a, b) => a.rule.localeCompare(b.rule));
if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify({ base, routes, widths, fontScales, themes, findings: list }, null, 2));
const states = routes.length * widths.length * fontScales.length * themes.length;
if (!list.length) { console.log(`ds-layout-check: OK (${routes.length} route(s), ${states} states, ${lang}).`); process.exit(0); }
console.log(`ds-layout-check: ${list.length} problem(s) in ${states} states:\n` + list.map(f => `  [${f.rule}] ${f.what}\n      first seen: ${f.where}${f.count > 1 ? ` (+${f.count - 1} more states)` : ''}`).join('\n'));
process.exit(1);
