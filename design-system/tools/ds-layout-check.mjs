#!/usr/bin/env node
// Layout stress check for web screens (rules L-32 to L-36, L-06, L-29, T-11, T-12, L-30). Run it against the app's
// own build or dev server. It needs Playwright with Chromium in the app (most web apps here have it); nothing else.
//
//   node design-system/tools/ds-layout-check.mjs --base http://localhost:5173 [--routes /,/library,/settings]
//        [--config ds-layout.config.json] [--shots DIR] [--shots-all] [--lang ar] [--json out.json]
//
// For every route it opens the page in Arabic (dir=rtl) on a touch screen (pointer: coarse) at 360 and 412 px wide,
// with the browser's font size at 100 %, 130 % and 200 %, in light and dark, and fails when:
//   overflow-x      something is wider than the screen; only the outermost such element is named     (L-32)
//   clipped-text    a text element is cut by its box without an ellipsis                            (T-11, L-04)
//   clipped-control a button, link, input or progress bar is cut by a clipping ancestor             (L-32)
//   touch-target    a control takes a touch on less than 48 by 48 CSS px, counting its padding and a
//                   positioned ::before / ::after that widens it; or two controls are under 8 apart  (L-06, L-29)
//   uneven-gap      siblings in one list have gaps that differ by more than 2 px                    (L-33)
//   mixed-heights   controls side by side in one row differ in height by more than 2 px             (L-34)
//   under-bar       scrolled content shows through a fixed or sticky top bar                        (L-35)
// and when the state it asked for did not happen, because then the other answers prove nothing:
//   theme-not-applied  the page looks the same in light and dark. The check sets prefers-color-scheme (the System
//                      choice) and data-theme on <html>; an app that follows neither was only seen in one theme
//   text-scale         text is the same size at 130 % as at 100 %: its size is in px, so it ignores the reader's
//                      font size (T-12), and the larger states measured the normal size again
//
// Text size is the browser's own setting (Chrome: Page.setFontSizes, the default font size), set before the page
// loads. It is never the root font size set from a script: `em` and `rem` media queries do not follow that (T-12).
//
// One fault is one line, however many widths, text sizes and themes show it; the line says where it was seen.
// --shots DIR saves a picture of every state with a finding; --shots-all saves every state (in DIR, or
// ds-layout-shots/ when no DIR is given), named <route>_<width>_text-<percent>_<theme>.png. Read the pictures:
// a broken word or an ugly wrap is not measured.
//
// The check is only as good as the content on screen: the app must show its WORST case. Give it a fixture
// state with very long Arabic titles, many items and items in progress (config: "setup" script path, or
// routes that load fixture data such as /library?fixture=stress). Without such a state it proves little.
//
// Config file (optional), all keys optional:
//   { "base": "http://localhost:5173", "routes": ["/", "/library"], "lang": "ar",
//     "setup": "tests/layout-setup.mjs",        // default export: async (page, route, state) => {} run before measuring;
//                                               // state is { theme, scale, width }: an app with its own way to set the theme does it here
//     "ignore": [".map-canvas", "[data-scroll-x]"],   // selectors allowed to overflow (real horizontal scrollers)
//     "widths": [360, 412], "fontScales": [1, 1.3, 2], "themes": ["light", "dark"] }
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// ───────────── pure helpers (exported for the tests; nothing below them runs on import) ─────────────
/** File name of one state's picture: route, width, text scale, theme. */
export function shotName(route, width, scale, theme) {
  const r = String(route).replace(/^[/#]+/, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'home';
  return `${r}_${width}_text-${Math.round(scale * 100)}_${theme}.png`;
}
/** One line per fault: findings of the same rule and key, whatever the state, become one entry with the states that show it. */
export function groupFindings(findings) {
  const groups = new Map();
  for (const f of findings) {
    const k = `${f.rule}\0${f.key ?? f.what}`;
    const g = groups.get(k) ?? { rule: f.rule, what: f.what, where: f.where, count: 0, routes: [], widths: [], scales: [], themes: [] };
    g.count++;
    for (const [list, v] of [[g.routes, f.route], [g.widths, f.width], [g.scales, f.scale], [g.themes, f.theme]]) if (v !== undefined && !list.includes(v)) list.push(v);
    groups.set(k, g);
  }
  return [...groups.values()].sort((a, b) => a.rule.localeCompare(b.rule) || a.what.localeCompare(b.what));
}
/** "Did the theme and the text size take effect?" from what each state looked like. probes: [{ route, width, scale, theme, bg, sizes: [[name, px]] }]. */
export function verifyStates(probes) {
  const out = [], by = new Map();
  const group = (p, ...keys) => keys.map(k => p[k]).join('\0');
  // Theme: the same route, width and text size must not look the same in two themes.
  for (const p of probes) { const k = group(p, 'route', 'width', 'scale'); by.set(k, [...(by.get(k) ?? []), p]); }
  for (const list of by.values()) for (let i = 1; i < list.length; i++) {
    const a = list[0], b = list[i];
    if (a.theme !== b.theme && a.bg === b.bg) out.push({ rule: 'theme-not-applied', key: 'theme', route: a.route, width: a.width, scale: a.scale, theme: b.theme,
      what: `the ${b.theme} state looks like the ${a.theme} one (page background and text colour ${a.bg} in both). The check sets prefers-color-scheme: ${b.theme} and data-theme="${b.theme}" on <html>; this page follows neither, so it was seen in one theme only. Follow the theme contract (System / Light / Dark, ADOPTION step 5), or set the theme the app's own way in the "setup" script` });
  }
  // Text size: at a larger browser font size, text must be larger than at 100 %.
  const scaleBy = new Map();
  for (const p of probes) { const k = group(p, 'route', 'width', 'theme'); scaleBy.set(k, [...(scaleBy.get(k) ?? []), p]); }
  for (const list of scaleBy.values()) {
    const one = list.find(p => p.scale === 1) ?? list.slice().sort((a, b) => a.scale - b.scale)[0];
    for (const p of list) {
      if (p === one || p.scale <= one.scale) continue;
      const before = new Map(one.sizes), want = p.scale / one.scale, fixed = [], grew = [];
      for (const [name, px] of p.sizes) { const was = before.get(name); if (!was) continue; (px / was >= 1 + (want - 1) / 2 ? grew : fixed).push([name, was]); }
      if (!fixed.length) continue;
      const names = fixed.slice(0, 3).map(([n, px]) => `${n} (${px}px)`).join(', ');
      out.push({ rule: 'text-scale', key: grew.length ? `${p.route}\0${names}` : 'all', route: p.route, width: p.width, scale: p.scale, theme: p.theme,
        what: grew.length
          ? `${p.route}: ${fixed.length} text(s) keep their size when the browser's font size is ${Math.round(p.scale * 100)} %: ${names}${fixed.length > 3 ? ' …' : ''}. Their size is in px; use the type tokens (rem)`
          : `no text grows when the browser's font size is ${Math.round(p.scale * 100)} % (${names}${fixed.length > 3 ? ' …' : ''}). Font sizes are in px, so the reader's font size is ignored (T-12) and this state measured the normal size again. Use the type tokens (rem)` });
    }
  }
  return out;
}

// Runs in the page. Returns { findings, probe }.
export function measure(ignoreSelectors) {
  const out = [];
  const vw = document.documentElement.clientWidth;
  const ignored = el => ignoreSelectors.some(s => { try { return el.closest(s); } catch { return false; } });
  const tag = el => {
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return `${el.tagName.toLowerCase()}${id}${cls}`;
  };
  const name = el => {
    const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${tag(el)}${text ? ' "' + text + '"' : ''}`;
  };
  const visible = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
  // A horizontal scroller on purpose: its children may be wider than the screen.
  const inScrollerX = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth + 1) return true; } return false; };
  const clipAncestor = el => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX === 'hidden' || s.overflowX === 'clip' || s.overflowY === 'hidden' || s.overflowY === 'clip') return p; } return null; };
  const ownText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);

  const all = [...document.body.querySelectorAll('*')].filter(el => visible(el) && !ignored(el));
  // Wider than the screen: only the outermost element is a fault of its own; what is inside it sticks out because it does.
  const sticksOut = el => { const r = el.getBoundingClientRect(); return (r.left < -1 || r.right > vw + 1) && !inScrollerX(el) && getComputedStyle(el).position !== 'fixed' && r.width <= vw * 3; };
  const wide = new Set(all.filter(sticksOut));
  const outermost = [...wide].filter(el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (wide.has(p)) return false; return true; });
  const pageWide = document.documentElement.scrollWidth > vw + 1;
  // Like elements (the cards of one list) are one fault: the first is named, the others are counted.
  const alike = list => { const m = new Map(); for (const el of list) m.set(tag(el), [...(m.get(tag(el)) ?? []), el]); return [...m.values()]; };
  const more = n => (n > 1 ? ` (and ${n - 1} more like it)` : '');
  for (const group of alike(outermost)) { const el = group[0], r = el.getBoundingClientRect(); out.push({ rule: 'overflow-x', key: tag(el), what: `${name(el)}${more(group.length)} is wider than the screen: it spans ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}${pageWide ? ` (the page scrolls sideways, ${document.documentElement.scrollWidth}px)` : ''}` }); }
  if (pageWide && !outermost.length) out.push({ rule: 'overflow-x', key: 'page', what: `the page is ${document.documentElement.scrollWidth}px wide in a ${vw}px viewport` });
  for (const el of all) {
    const r = el.getBoundingClientRect();
    // Text cut by its own box with no ellipsis.
    const s = getComputedStyle(el);
    if (ownText(el) && (s.overflowX === 'hidden' || s.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis')
      out.push({ rule: 'clipped-text', key: name(el), what: `${name(el)} text is ${el.scrollWidth}px in a ${el.clientWidth}px box` });
    if (ownText(el) && (s.overflowY === 'hidden' || s.overflowY === 'clip') && el.scrollHeight > el.clientHeight + 2 && !s.webkitLineClamp?.match(/\d/))
      out.push({ rule: 'clipped-text', key: name(el), what: `${name(el)} text is ${el.scrollHeight}px tall in a ${el.clientHeight}px box` });
    // A control cut by a clipping ancestor.
    if (el.matches('button, a[href], input, select, textarea, [role="button"], [role="progressbar"], progress')) {
      const c = clipAncestor(el);
      if (c && !inScrollerX(el)) { const cr = c.getBoundingClientRect(); if (r.left < cr.left - 1 || r.right > cr.right + 1) out.push({ rule: 'clipped-control', key: name(el), what: `${name(el)} is cut by ${name(c)}` }); }
    }
  }
  // Touch targets (L-06, L-29). The area that takes the touch is the control's own box (padding counts) joined with a
  // positioned ::before or ::after that widens it, and with the label of a checkbox, radio or switch.
  const TOUCH = 48, GAP = 8, SLACK = 0.5;
  const controls = all.filter(el => el.matches('button, a[href], select, textarea, summary, input:not([type="hidden"]), [role="button"], [role="link"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"], [role="option"]') && !el.disabled && getComputedStyle(el).pointerEvents !== 'none');
  const hitBox = el => {
    const r = el.getBoundingClientRect(); let l = r.left, t = r.top, rt = r.right, b = r.bottom;
    for (const pseudo of ['::before', '::after']) {
      const s = getComputedStyle(el, pseudo);
      if (!s || s.content === 'none' || s.content === 'normal' || s.position !== 'absolute' || s.pointerEvents === 'none' || getComputedStyle(el).position === 'static') continue;
      const cs = getComputedStyle(el), px = v => parseFloat(v), pl = r.left + px(cs.borderLeftWidth), pt = r.top + px(cs.borderTopWidth), pr = r.right - px(cs.borderRightWidth), pb = r.bottom - px(cs.borderBottomWidth);
      const w = px(s.width), h = px(s.height), left = px(s.left), right = px(s.right), top = px(s.top), bottom = px(s.bottom);
      const x0 = Number.isFinite(left) ? pl + left : Number.isFinite(right) && Number.isFinite(w) ? pr - right - w : null, y0 = Number.isFinite(top) ? pt + top : Number.isFinite(bottom) && Number.isFinite(h) ? pb - bottom - h : null;
      if (x0 === null || y0 === null || !Number.isFinite(w) || !Number.isFinite(h)) continue;
      l = Math.min(l, x0); t = Math.min(t, y0); rt = Math.max(rt, x0 + w); b = Math.max(b, y0 + h);
    }
    if (el.matches('input[type="checkbox"], input[type="radio"]')) {
      const label = el.closest('label') || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
      if (label) { const q = label.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); rt = Math.max(rt, q.right); b = Math.max(b, q.bottom); }
    }
    return { l, t, r: rt, b };
  };
  // A link inside a sentence is not a control of its own size (it is as high as its line).
  const inSentence = el => el.matches('a[href]') && getComputedStyle(el).display === 'inline' && el.parentElement && [...el.parentElement.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 2);
  const targets = controls.filter(el => !inSentence(el) && !controls.some(o => o !== el && o.contains(el)) && !(el.matches('input[type="checkbox"], input[type="radio"]') && el.closest('label') && controls.includes(el.closest('label'))));
  const small = targets.filter(el => { const h = hitBox(el); return Math.min(h.r, vw) - Math.max(h.l, 0) < TOUCH - SLACK || h.b - h.t < TOUCH - SLACK; });
  for (const group of alike(small)) {
    const el = group[0], h = hitBox(el), w = Math.min(h.r, vw) - Math.max(h.l, 0), ht = h.b - h.t;
    out.push({ rule: 'touch-target', key: `size ${tag(el)}`, what: `${name(el)}${more(group.length)} takes a touch on ${Math.round(w)} by ${Math.round(ht)}, under 48 by 48 (L-06): give it min-inline-size and min-block-size of --ds-size-touch-min, or widen its hit area with padding or a ::before` });
  }
  const oneControl = (a, b) => { const set = '[role="tablist"], [role="radiogroup"], .ds-segmented, [data-segmented]'; return a.closest(set) && a.closest(set) === b.closest(set); };
  for (let i = 0; i < targets.length; i++) for (let j = i + 1; j < targets.length; j++) {
    const p = targets[i], q = targets[j]; if (oneControl(p, q)) continue; // tabs and the choices of one set are one control cut in parts
    const a = p.getBoundingClientRect(), b = q.getBoundingClientRect();
    const dx = Math.max(a.left, b.left) - Math.min(a.right, b.right), dy = Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom);
    const pair = [name(p), name(q)].sort().join(' | ');
    if (dx < -1 && dy < -1) { out.push({ rule: 'touch-target', key: `on ${pair}`, what: `two controls lie on each other: ${name(p)} and ${name(q)} (L-29)` }); continue; }
    const rows = a.width > vw * 0.8 && b.width > vw * 0.8; // list rows under each other touch by design
    if (dy < -1 && dx >= -1 && dx < GAP - SLACK) out.push({ rule: 'touch-target', key: `gap ${pair}`, what: `${Math.round(dx)} apart side by side, less than 8 (L-29): ${name(p)} | ${name(q)}` });
    else if (dx < -1 && dy >= -1 && dy < GAP - SLACK && !rows) out.push({ rule: 'touch-target', key: `gap ${pair}`, what: `${Math.round(dy)} apart above each other, less than 8 (L-29): ${name(p)} | ${name(q)}` });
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
      if (Math.max(...gaps) - Math.min(...gaps) > 2) out.push({ rule: 'uneven-gap', key: tag(box), what: `${name(box)} items are ${[...new Set(gaps)].join(', ')}px apart` });
    }
    const inRow = rects.every(r => Math.abs((r.top + r.bottom) / 2 - (rects[0].top + rects[0].bottom) / 2) < 6);
    const rowControls = kids.filter(k => k.matches('button, select, input, [role="button"], [role="tab"], [role="radio"], .chip, .ds-chip, .ds-select'));
    if (inRow && rowControls.length >= 2 && rowControls.length === kids.length) {
      const hs = rowControls.map(k => Math.round(k.getBoundingClientRect().height));
      if (Math.max(...hs) - Math.min(...hs) > 2) out.push({ rule: 'mixed-heights', key: tag(box), what: `${name(box)} controls are ${[...new Set(hs)].join(', ')}px high` });
    }
  }
  // What this state looked like, to prove afterwards that the theme and the text size took effect.
  const paint = el => { const s = getComputedStyle(el); return `${s.backgroundColor} / ${s.color}`; };
  const sizes = [], seen = new Set();
  for (const el of all) {
    if (sizes.length >= 40 || !ownText(el) || !/\p{L}{2}/u.test(el.textContent)) continue;
    const n = name(el); if (seen.has(n)) continue; seen.add(n);
    sizes.push([n, Math.round(parseFloat(getComputedStyle(el).fontSize) * 100) / 100]);
  }
  return { findings: out, probe: { bg: `${paint(document.documentElement)} · ${paint(document.body)}`, sizes } };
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

async function run() {
  const args = process.argv.slice(2);
  const opt = (n, d) => (args.includes(n) && args[args.indexOf(n) + 1] && !args[args.indexOf(n) + 1].startsWith('--') ? args[args.indexOf(n) + 1] : d);
  const cwd = process.cwd();
  const cfgPath = path.resolve(cwd, opt('--config', 'ds-layout.config.json'));
  const cfg = fs.existsSync(cfgPath) ? JSON.parse(fs.readFileSync(cfgPath, 'utf8')) : {};
  const base = opt('--base', cfg.base);
  if (!base) { console.error('ds-layout-check: give --base URL (or "base" in ds-layout.config.json)'); process.exit(2); }
  const routes = (opt('--routes') ? opt('--routes').split(',') : cfg.routes) || ['/'];
  const lang = opt('--lang', cfg.lang || 'ar');
  const widths = cfg.widths || [360, 412];
  const fontScales = cfg.fontScales || [1, 1.3, 2];
  const themes = cfg.themes || ['light', 'dark'];
  const ignore = cfg.ignore || [];
  const shotsAll = args.includes('--shots-all');
  const shots = opt('--shots', shotsAll ? 'ds-layout-shots' : undefined);
  let chromium;
  try { ({ chromium } = createRequire(path.join(cwd, 'package.json'))('playwright')); }
  catch { try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { console.error('ds-layout-check: Playwright is not installed in this project (npm i -D playwright).'); process.exit(2); } }
  const setup = cfg.setup ? (await import(pathToFileURL(path.resolve(cwd, cfg.setup)).href)).default : null;

  const browser = await chromium.launch();
  const findings = [], probes = [];
  let pictures = 0;
  for (const route of routes) for (const width of widths) for (const scale of fontScales) for (const theme of themes) {
    // A phone: a touch screen (pointer: coarse, hover: none), the system theme, and the reader's font size.
    const context = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: theme, locale: lang, hasTouch: true });
    const page = await context.newPage();
    const state = { route, width, scale, theme }, label = `${route} · ${width}px · text ${Math.round(scale * 100)}% · ${theme}`;
    try {
      // The browser's own font size (Settings → Font size), before the page loads: rem, em and media queries all follow it.
      const cdp = await context.newCDPSession(page);
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: Math.round(16 * scale), fixed: Math.round(13 * scale) } });
      await page.goto(new URL(route, base).href, { waitUntil: 'networkidle', timeout: 30000 });
      await page.evaluate(([l, t]) => {
        document.documentElement.lang = l; document.documentElement.dir = ['ar', 'fa', 'he', 'ur'].includes(l) ? 'rtl' : 'ltr';
        document.documentElement.dataset.theme = t;
      }, [lang, theme]);
      if (setup) await setup(page, route, { theme, scale, width });
      await page.evaluate(() => document.fonts && document.fonts.ready); await page.waitForTimeout(250);
      const { findings: measured, probe } = await page.evaluate(measure, ignore);
      const found = [...measured, ...await underBar(page)];
      probes.push({ ...state, ...probe });
      for (const f of found) findings.push({ ...f, ...state, where: label });
      if (shots && (shotsAll || found.length)) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, shotName(route, width, scale, theme)), fullPage: true }); pictures++; }
    } catch (e) { findings.push({ rule: 'error', what: String(e.message).split('\n')[0], ...state, where: label }); }
    await context.close();
  }
  await browser.close();
  for (const f of verifyStates(probes)) findings.push({ ...f, where: `${f.route} · ${f.width}px · text ${Math.round(f.scale * 100)}% · ${f.theme}` });

  const list = groupFindings(findings);
  const states = routes.length * widths.length * fontScales.length * themes.length;
  if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify({ base, routes, widths, fontScales, themes, states, findings: list }, null, 2));
  const seenIn = g => {
    const parts = [];
    if (routes.length > 1) parts.push(g.routes.length === routes.length ? 'every route' : g.routes.join(', '));
    parts.push(g.widths.length === widths.length ? 'every width' : `${g.widths.join(', ')}px`);
    parts.push(g.scales.length === fontScales.length ? 'every text size' : `text ${g.scales.map(s => Math.round(s * 100) + ' %').join(', ')}`);
    parts.push(g.themes.length === themes.length ? 'both themes' : g.themes.join(', '));
    return `${g.count} of ${states} states (${parts.join(' · ')})`;
  };
  const shotLine = shots && pictures ? `\n${pictures} picture(s) in ${shots}/: read them, a broken word or an ugly wrap is not measured.` : '';
  if (!list.length) { console.log(`ds-layout-check: OK (${routes.length} route(s), ${states} states, ${lang}; touch targets, theme and text size verified).${shotLine}`); process.exit(0); }
  console.log(`ds-layout-check: ${list.length} problem(s) in ${states} states:\n` + list.map(f => `  [${f.rule}] ${f.what}\n      first seen: ${f.where} · in ${seenIn(f)}`).join('\n') + shotLine);
  process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) await run();
