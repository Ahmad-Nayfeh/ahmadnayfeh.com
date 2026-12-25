#!/usr/bin/env node
// Design-system check. Zero dependencies; the same file in every app, configured only by ds.config.json.
// It scans text with regular expressions: a tripwire, not a parser.
//
//   node design-system/tools/ds-check.mjs                    check against the ratchet baseline
//   node design-system/tools/ds-check.mjs --write-baseline   record today's counts (never raises a number)
//   node design-system/tools/ds-check.mjs --verify           only prove the vendored files are untouched
//   options: --app-root DIR (default: cwd) · --config FILE · --baseline FILE · --all (print every finding) · --json · --read-only (never write the baseline)
//
// Ratchet: a file may never have more findings of a rule than its baseline, a file that is not in the
// baseline must be clean, and suppressions may not rise. Lower numbers are saved automatically.
// The only accepted way to silence one line is a comment with "ds-allow: <reason>" on it or on the line above.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const flag = n => args.includes(n);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const appRoot = path.resolve(opt('--app-root', '.'));
const configPath = path.resolve(opt('--config', path.join(appRoot, 'ds.config.json')));
const die = msg => { console.error(`ds-check: ${msg}`); process.exit(2); };
if (!fs.existsSync(configPath)) die(`no config at ${configPath}. Write ds.config.json first (see the adoption guide).`);
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const check = config.check ?? {};
const docsDir = config.docs ?? 'design-system';
const baselinePath = path.resolve(appRoot, opt('--baseline', check.baseline ?? `${docsDir}/ds-baseline.json`));
const posix = p => p.split(path.sep).join('/');
const under = (file, list) => (list ?? []).some(p => file === p || file.startsWith(p.replace(/\/$/, '') + '/'));

const DEFAULT_LEVEL = { 'motion-literal': 'warn', 'text-direction': 'warn', 'unknown-token': 'warn', 'arabic-type': 'warn', 'full-width-button': 'warn' }; // everything else: error
// Rules that became errors, or began to see more, after apps wrote their baselines: [mark, rule]. A baseline that does not
// list the mark in "ratcheted" may admit the rule's current count once, with --write-baseline; after that it only goes down
// like every other rule.
const LATE = [
  ['native-select', 'native-select'],                  // error from 1.4.0 (rule F-16)
  ['native-dialog', 'native-dialog'],                  // confirm( and alert( (S-09)
  ['raw-color:named', 'raw-color'],                    // named CSS colours (white, red, black …) count as raw colours
  ['off-scale:sizes', 'off-scale'],                    // width, height, min-/max-, top/bottom, and numeric inline styles in TSX/JSX
  ['physical-direction:inline', 'physical-direction'], // marginLeft, paddingRight, left: 8 … in inline styles
  ['off-scale:rem-sizes', 'off-scale'],                // a size in rem (height: 3rem): only type follows the reader's font size, sizes are px (T-02)
];
const LATE_MARKS = LATE.map(([mark]) => mark);
const level = rule => check.rules?.[rule] ?? DEFAULT_LEVEL[rule] ?? 'error';

// ───────────── rules: [rule, regex, message]. One finding per match. ─────────────
// The CSS colour names. `transparent`, `currentColor` and the system colours are not raw colours.
const NAMED_COLORS = 'aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgr[ae]y|darkgreen|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategr[ae]y|darkturquoise|darkviolet|deeppink|deepskyblue|dimgr[ae]y|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gr[ae]y|green|greenyellow|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgr[ae]y|lightgreen|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategr[ae]y|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategr[ae]y|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen';
const ARABIC_TYPE = 'letter-spacing, uppercase or italics: Arabic text takes none of them (rule T-04). If only Latin text is ever styled here, scope it (:lang(en), ltr:) or mark the line ds-allow';
const FULL_WIDTH = 'full-width button: buttons take only the space they need. Full width is right in exactly two places, both below 600 wide: the single submit action at the bottom of a phone form and the single apply action of a bottom sheet (L-26, F-11; at most one per screen, L-27). Check by eye';
const HEX = '(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})';
const COLOR_FN = /\b(?:rgba?|hsla?|oklch|oklab|hwb)\(\s*(?!var\(|from\b)/g; // rgb(var(--x-rgb) / .5) is a token use, not a literal
const RULES = {
  css: [
    ['raw-color', new RegExp(`(?<=:\\s*|:[^;{}]*[\\s,(])#${HEX}\\b`, 'g'), 'raw hex colour; use a --ds-* colour token'],
    ['raw-color', COLOR_FN, 'raw colour function; use a --ds-* colour token'],
    ['physical-direction', /(?<![\w-])(?:margin|padding|border)-(?:left|right)\b|(?<![\w-])(?:left|right)\s*:|text-align\s*:\s*(?:left|right)\b|(?<![\w-])float\s*:/g, 'physical direction; use logical properties (inline-start / inline-end)'],
    ['font-literal', /(?<![\w-])font-family\s*:\s*(?!var\(|inherit|unset|initial)/g, 'font-family literal; use var(--ds-font-family-*)'],
    ['motion-literal', /(?<![\w-])(?:transition|animation)[\w-]*\s*:[^;]*?(?:\b\d*\.?\d+m?s\b|cubic-bezier\()/g, 'motion literal; use --ds-motion-* tokens'],
    ['z-literal', /(?<![\w-])z-index\s*:\s*-?\d+/g, 'z-index literal; use var(--ds-z-*)'],
    ['arabic-type', /(?<![\w-])letter-spacing\s*:(?!\s*(?:0(?:px|em|rem)?\s*(?:[;}!]|$)|normal\b|inherit\b|unset\b|initial\b|var\())|(?<![\w-])text-transform\s*:\s*uppercase\b|(?<![\w-])font-style\s*:\s*(?:italic|oblique)\b/g, ARABIC_TYPE],
    ['full-width-button', /(?<![\w-])(?:width|inline-size)\s*:\s*100%/g, FULL_WIDTH],
  ],
  code: [ // ts, tsx, js, jsx, html: quoted colours, inline styles and Tailwind classes
    ['raw-color', new RegExp(`['"\`]#${HEX}['"\`]`, 'g'), 'raw hex colour; import it from tokens.ts or use a token class'],
    ['native-select', /<select[\s>]/g, 'native <select>; use the design-system Select (rule F-16)'],
    ['text-direction', /<(?:div|p|section|article|li|ul|ol|h[1-6]|td|th|blockquote|figure|header|footer|main|label)\b[^>]*\bdir=["'{]+(?:ltr|auto)\b/g, 'dir on a block; keep the block in the interface direction and isolate the value inline with <bdi> (rules R-13, T-10)'],
    ['raw-color', /['"`]\s*(?:rgba?|hsla?|oklch)\(\s*(?!var\()/g, 'raw colour string; use a token'],
    ['raw-color', new RegExp(`[\\w-]+-\\[#${HEX}(?:/[\\d.]+)?\\]`, 'g'), 'Tailwind arbitrary colour; use a ds-* colour class'],
    ['off-scale', /(?<![\w-])(?:[mp][xytrblse]?|gap(?:-[xy])?|inset(?:-[xy])?|top|bottom|start|end|text|leading|rounded(?:-[a-z]{1,2})?|space-[xy])-\[\d*\.?\d+(?:px|rem)\]/g, 'Tailwind arbitrary size; use a scale step or a ds-* alias'],
    ['physical-direction', /(?<![\w-])-?(?:ml|mr|pl|pr)-(?=[\d[])|(?<![\w-])-?(?:left|right)-(?=[\d[])|(?<![\w-])text-(?:left|right)\b|(?<![\w-])rounded-[lr]\b|(?<![\w-])rounded-[tb][lr]\b/g, 'physical direction class; use ms-/me-/ps-/pe-/start-/end-/text-start'],
    ['font-literal', /\bfontFamily\s*:\s*['"`]/g, 'fontFamily literal; use the font tokens'],
    ['motion-literal', /\btransition[\w-]*\s*[:=][^;\n]*?(?:\b\d+m?s\b|cubic-bezier\()/g, 'motion literal; use the motion tokens'],
    ['z-literal', /(?<![\w-])z-\[-?\d+\]|\bzIndex\s*:\s*-?\d/g, 'z-index literal; use the z tokens'],
    ['raw-color', new RegExp(`(?<![\\w$.-])(?:color|background|fill|stroke|\\w*Color)\\s*[:=]\\s*['"\`](?:${NAMED_COLORS})['"\`]`, 'gi'), 'named colour; import it from tokens.ts or use a token class'],
    ['native-dialog', /(?<![\w$.])(?<!function\s+)(?<!await\s+)(?:(?:window|globalThis)\.)?(?:confirm|alert)\((?!\s*\)\s*\{)/g, 'browser confirm() / alert(); use the design-system Dialog (COMPONENTS, Dialog; S-09)'],
    ['arabic-type', /\bletterSpacing\s*:\s*(?!0\b|['"`](?:0|normal)\b)\S|\btextTransform\s*:\s*['"`]uppercase|\bfontStyle\s*:\s*['"`]italic/g, ARABIC_TYPE],
  ],
  kotlin: [
    ['raw-color', /\bColor\(\s*0x|\bColor\.(?:Red|Green|Blue|Black|White|Gray|DarkGray|LightGray|Yellow|Cyan|Magenta)\b|\bparseColor\(/g, 'raw colour; use DsColors'],
    ['native-select', /\bDropdownMenu\s*\(|\bExposedDropdownMenu\s*\(/g, 'Material dropdown; make sure it is the design-system Select or Menu with DsColors and radius (rule F-16)'],
    ['text-direction', /\bTextDirection\.Content(?:OrLtr|OrRtl)?\b/g, 'TextDirection.Content; take the paragraph direction from the layout and isolate values (rule R-13)'],
    ['off-scale', /(?<![\w.])(?!(?:0|1|2)\.dp\b)(?!0\.sp\b)\d+(?:\.\d+)?\.(?:dp|sp)\b/g, 'dp/sp literal; use DsSpace, DsSize, DsRadius or DsType'],
    ['physical-direction', /\babsolutePadding\b|\bAbsoluteAlignment\b|\babsoluteOffset\b/g, 'physical direction; use start/end APIs'],
    ['font-literal', /\bFontFamily\(/g, 'FontFamily built outside the theme file'],
    ['motion-literal', /\btween\(\s*\d|\bdurationMillis\s*=\s*\d/g, 'motion literal; use DsMotion'],
    ['arabic-type', /\bletterSpacing\s*=\s*(?!0(?:\.0)?\.(?:sp|em)\b)[\d(.]|\bFontStyle\.Italic\b/g, ARABIC_TYPE],
  ],
  xml: [
    ['raw-color', /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})\b/g, 'raw colour; use @color/ds_*'],
    ['native-select', /<Spinner[\s>]/g, 'native Spinner; use the design-system Select (rule F-16)'],
    ['text-direction', /android:textDirection="(?:firstStrong|firstStrongLtr|firstStrongRtl|anyRtl)"/g, 'content-based text direction; use textDirection="locale" with textAlignment="viewStart" (rule R-13)'],
    ['off-scale', /(?<![\w.])(?!0(?:dp|sp)\b)\d+(?:\.\d+)?(?:dp|sp)\b/g, 'dp/sp literal; use @dimen/ds_*'],
    ['physical-direction', /layout_margin(?:Left|Right)\b|\bandroid:padding(?:Left|Right)\b|[gG]ravity="[^"]*\b(?:left|right)\b/g, 'physical direction; use Start/End'],
    ['arabic-type', /android:letterSpacing="(?!0(?:\.0+)?")|android:textAllCaps="true"|android:textStyle="[^"]*italic/g, ARABIC_TYPE],
  ],
};
// CSS spacing, radius and type sizes: any non-zero px/rem literal in these properties.
const CSS_SIZED = /(?<![\w-])(?:margin|padding|gap|row-gap|column-gap|inset|border(?:-[a-z]+)*-radius|font-size|line-height)[\w-]*\s*:\s*([^;{}]*)/g;
const CSS_LITERAL = /(?<![\w.#-])(?!0(?:\.0+)?(?:px|rem)\b)\d*\.?\d+(?:px|rem)\b/g;
// CSS colour properties whose value may hold a named colour (also a custom property whose whole value is one).
const CSS_COLOR_DECL = /(?<![\w.#-])(color|background(?:-color)?|border(?:-[a-z]+)*|outline(?:-color)?|fill|stroke|box-shadow|text-shadow|caret-color|accent-color|text-decoration(?:-color)?|column-rule(?:-color)?|--[\w-]+)\s*:\s*([^;{}]*)/g;
const CSS_NAMED = new RegExp(`(?<![\\w.#-])(?:${NAMED_COLORS})(?![\\w-])`, 'gi');
// CSS sizes and offsets: a px literal that is not a step of the scale, and any rem literal: the tokens are px on the web and only type
// follows the reader's font size (T-02), so a size in rem doubles at 200 % text where the token does not. 0 and a 1px hairline stay.
// "(min-width: 600px)" in a media query is not a declaration.
const CSS_DIMENSION = /(?<![\w(-])(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|top|bottom|left|right)\s*:\s*([^;{}]*)/g;
const CSS_DIM_LITERAL = /(?<![\w.#-])(\d*\.?\d+)(px|rem)\b/g;
// Inline styles in TSX/JSX: numbers and px strings typed where a token belongs.
const INLINE_SPACING = /(?<![\w$.-])(?:fontSize|(?:margin|padding)(?:Top|Bottom|Left|Right|Start|End|Horizontal|Vertical|Inline(?:Start|End)?|Block(?:Start|End)?)?|gap|rowGap|columnGap|border(?:(?:Top|Bottom|Start|End)(?:Left|Right|Start|End))?Radius)\s*:\s*(?:-?(\d*\.?\d+)(?![\w.%])|['"`]-?(\d*\.?\d+)(?:px|rem)\b)/g;
const INLINE_DIMENSION = /(?<![\w$.-])(?:(?:min|max)(?:Width|Height)|width|height|top|bottom|left|right|inset(?:Inline|Block)?(?:Start|End)?)\s*:\s*(?:-?(\d*\.?\d+)(?![\w.%])|['"`]-?(\d*\.?\d+)(px|rem)\b)/g;
const INLINE_PHYSICAL = /(?<![\w$.-])(?:(?:margin|padding)(?:Left|Right)|border(?:Left|Right)\w*)\s*:|(?<![\w$.-])(?:left|right)\s*:\s*(?:-?\d|['"`]-?\d)|\btextAlign\s*:\s*['"`](?:left|right)\b/g;
const CLASS_ATTR = /\bclass(?:Name)?\s*=\s*(?:"[^"]*"|'[^']*'|\{\s*`[^`]*`\s*\}|\{\s*["'][^"']*["']\s*\})/g;
// Rules that need more than one line: [rule, regex over the whole file, message]. The finding is on the line where the match starts.
const TEXT_RULES = {
  css: [],
  code: [['full-width-button', /<(?:button|(?:[A-Z]\w*)?Button)\b(?:=>|[^>])*?(?:(?<![\w:-])w-full\b|\bwidth\s*:\s*['"`]100%)/g, FULL_WIDTH]],
  kotlin: [['full-width-button', /\b(?!Radio|Icon|IconToggle|FloatingAction)[A-Z]?\w*Button\s*\((?:[^(){}]|\((?:[^()]|\([^()]*\))*\)|\{[^{}]*\})*?\bfillMaxWidth\(\s*\)/g, FULL_WIDTH]],
  xml: [['full-width-button', /<(?!Radio|Image|Compound|Toggle)[\w.]*Button\b[^>]*android:layout_width="match_parent"/g, FULL_WIDTH]],
};
const LINTER_ESCAPE = /stylelint-disable|eslint-disable|@ts-ignore|@Suppress(?:Lint)?\b|tools:ignore|noinspection/;
const KIND = { '.css': 'css', '.scss': 'css', '.ts': 'code', '.tsx': 'code', '.js': 'code', '.jsx': 'code', '.mjs': 'code', '.cjs': 'code', '.html': 'code', '.kt': 'kotlin', '.kts': 'kotlin', '.xml': 'xml' };
const SKIP_DIRS = new Set(['node_modules', '.git', 'build', 'dist', 'out', '.gradle', '.next', '.expo', 'coverage']);

// Names of every --ds-* custom property the app can read: the vendored CSS plus anything the app declares itself.
// Empty when the app has no vendored CSS (a native app): the rule is then off.
let KNOWN_TOKENS = null;
// Read from the vendored tokens: the px sizes of the scale (space, size, border width), and the values of bg.canvas
// (the only colours a <meta name="theme-color"> may hold, rule C-14).
let SCALE_PX = new Set([2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64]);
let CANVAS = new Set();
const onScale = (n, unit) => { const px = unit === 'rem' ? n * 16 : n; return px === 0 || px === 1 || SCALE_PX.has(Math.round(px * 1000) / 1000); };
// A size in rem, on the scale or not: it grows with the reader's text, and the size tokens (px) do not.
const REM_SIZE = (literal, n) => `${literal} is a size in rem: it grows with the reader's font size, and only type does that (T-02). Use a --ds-size-* or --ds-space-* token (px${onScale(n, 'rem') ? `; ${Math.round(n * 16 * 1000) / 1000}px is a step of the scale` : ''}), or a %, fr or ch measure`;
// The selector (or at-rule prelude) of the CSS block that holds the text at `offset`.
function selectorAt(text, offset) {
  let depth = 0;
  for (let i = offset - 1; i >= 0; i--) {
    if (text[i] === '}') depth++;
    else if (text[i] === '{') { if (depth) depth--; else { let j = i - 1; while (j >= 0 && !'{};'.includes(text[j])) j--; return text.slice(j + 1, i).trim(); } }
  }
  return '';
}
const LATIN_ONLY = /:lang\(\s*en\b|\[lang[|^]?=["']?en|\[dir=["']?ltr/;
const BUTTON_SELECTOR = /(?<![\w-])button\b|(?<![a-z])btn|-button\b|\[role=["']?button|\[type=["']?(?:submit|button)/i;
function scanFile(rel, text, deprecated) {
  const ext = path.extname(rel), kind = KIND[ext], findings = [], lines = text.split('\n');
  const palette = under(rel, check.paletteFiles), themeFile = under(rel, check.themeFiles);
  const add = (line, rule, message) => findings.push({ file: rel, line, rule, message });
  // Comments are blanked, not removed, so every offset still points at the same place (CSS only: block comments).
  const clean = kind === 'css' ? text.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')) : text;
  const cleanLines = clean.split('\n'), starts = [];
  { let o = 0; for (const l of cleanLines) { starts.push(o); o += l.length + 1; } }
  const perLine = new Map(); // line number → [[rule, message]]
  const put = (n, rule, message) => { if (!perLine.has(n)) perLine.set(n, []); perLine.get(n).push([rule, message]); };
  const inline = ext === '.tsx' || ext === '.jsx';
  cleanLines.forEach((rawLine, i) => {
    const n = i + 1, at = m => selectorAt(clean, starts[i] + m.index);
    let line = rawLine;
    // <meta name="theme-color" content="#f0efeb">: the browser reads no variable there, so the hex of bg.canvas is the token (C-14).
    if (kind === 'code') line = line.replace(/<meta\b[^>]*\bname=["']theme-color["'][^>]*>/gi, tag => { const c = /\bcontent=["'](#[0-9a-fA-F]{3,8})["']/.exec(tag); return c && CANVAS.has(c[1].toLowerCase()) ? tag.replace(c[1], 'ds-bg-canvas') : tag; });
    for (const [rule, re, message] of RULES[kind]) {
      if (rule === 'raw-color' && palette) continue;       // declared domain palettes are the only exempt place
      if (rule === 'font-literal' && themeFile) continue;  // the theme entry file may name fonts
      for (const m of line.matchAll(re)) {
        if (kind === 'css') {
          // The theme reveal of M-17 stacks its two snapshots with z-index 0 and 1 inside ::view-transition-*: part of the standard's own code.
          if (rule === 'z-literal' && /:\s*[01]$/.test(m[0]) && !/\d/.test(line[m.index + m[0].length] ?? '') && /::view-transition-/.test(at(m))) continue;
          if (rule === 'arabic-type' && LATIN_ONLY.test(at(m))) continue;
          if (rule === 'full-width-button' && !BUTTON_SELECTOR.test(at(m).split(',').map(x => x.trim().split(/[\s>+~]+/).pop()).join(','))) continue;
        }
        put(n, rule, message);
      }
    }
    if (kind === 'css') {
      for (const m of line.matchAll(CSS_SIZED)) for (const _ of m[1].matchAll(CSS_LITERAL)) put(n, 'off-scale', 'px/rem literal; use a --ds-space-* or --ds-radius-* token (px), or a --ds-type-* token (rem) for a font size');
      for (const m of line.matchAll(CSS_DIMENSION)) for (const v of m[1].matchAll(CSS_DIM_LITERAL)) {
        if (v[2] === 'rem' && Number(v[1]) !== 0) put(n, 'off-scale', REM_SIZE(v[0], Number(v[1])));
        else if (!onScale(Number(v[1]), v[2])) put(n, 'off-scale', `${v[0]} is not a step of the scale; use a --ds-size-* or --ds-space-* token (or a %, fr or ch measure)`);
      }
      if (!palette) for (const m of line.matchAll(CSS_COLOR_DECL)) {
        const value = m[2].replace(/(["'])(?:(?!\1).)*\1/g, '').replace(/\b(?:var|url|env|attr)\((?:[^()]|\([^()]*\))*\)/g, '');
        if (m[1].startsWith('--') ? new RegExp(`^(?:${NAMED_COLORS})$`, 'i').test(value.trim()) : false) put(n, 'raw-color', 'named colour; use a --ds-* colour token');
        else if (!m[1].startsWith('--')) for (const _ of value.matchAll(CSS_NAMED)) put(n, 'raw-color', 'named colour; use a --ds-* colour token');
      }
    }
    if (inline) {
      for (const m of line.matchAll(INLINE_SPACING)) if (Number(m[1] ?? m[2]) !== 0) put(n, 'off-scale', 'number in an inline style; use the space, radius and type tokens (tokens.ts) or a class');
      for (const m of line.matchAll(INLINE_DIMENSION)) {
        if (m[3] === 'rem' && Number(m[2]) !== 0) put(n, 'off-scale', REM_SIZE(`${m[2]}rem`, Number(m[2])));
        else if (!onScale(Number(m[1] ?? m[2]), m[3] ?? 'px')) put(n, 'off-scale', 'size in an inline style that is not a step of the scale; use the size tokens (tokens.ts) or a class');
      }
      for (const _ of line.matchAll(INLINE_PHYSICAL)) put(n, 'physical-direction', 'physical direction in an inline style; use marginInlineStart / paddingInlineEnd / insetInlineStart / textAlign: "start"');
    }
    if (kind === 'code') for (const c of line.matchAll(CLASS_ATTR)) for (const _ of c[0].matchAll(/(?<![\w:-])(?:uppercase|italic|tracking-(?:tighter|tight|wide|wider|widest|\[[^\]]+\]))(?![\w-])/g)) put(n, 'arabic-type', ARABIC_TYPE);
    if (KNOWN_TOKENS && KNOWN_TOKENS.size) for (const m of line.matchAll(/var\(\s*(--ds-[\w-]+)\s*[,)]/g)) if (!KNOWN_TOKENS.has(m[1]) && !m[1].startsWith('--ds-vt-')) put(n, 'unknown-token', `${m[1]} is not a design-system token: the declaration fails silently (lesson munazara-028)`); // --ds-vt-*: set by the theme reveal's script (MOTION.md)
    for (const d of deprecated) for (const name of d.names) if (line.includes(name)) put(n, 'deprecated-token', `${name} is deprecated: ${d.reason}`);
  });
  const lineOf = offset => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= offset) lo = mid; else hi = mid - 1; } return lo + 1; };
  for (const [rule, re, message] of TEXT_RULES[kind]) for (const m of clean.matchAll(re)) put(lineOf(m.index), rule, message);
  lines.forEach((raw, i) => {
    const n = i + 1, allowed = /ds-allow:\s*\S/.test(raw) || /ds-allow:\s*\S/.test(lines[i - 1] ?? '');
    const found = perLine.get(n) ?? [];
    if (/ds-allow:\s*\S/.test(raw)) add(n, 'suppression', 'ds-allow comment');
    if (!found.length) return;
    if (LINTER_ESCAPE.test(raw) || LINTER_ESCAPE.test(lines[i - 1] ?? '')) add(n, 'suppression', 'linter disabled next to a design-system finding');
    if (!allowed) for (const [rule, message] of found) add(n, rule, message);
  });
  return findings;
}

function walk(dirRel, out = []) {
  const abs = path.join(appRoot, dirRel);
  if (!fs.existsSync(abs)) return out;
  if (fs.statSync(abs).isFile()) { out.push(posix(dirRel)); return out; }
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dirRel, e.name), out); }
    else if (e.isFile() && KIND[path.extname(e.name)]) out.push(posix(path.join(dirRel, e.name)));
  }
  return out;
}

// verify: every vendored file still has the hash ds-sync recorded.
function verify() {
  const findings = [], sums = path.join(appRoot, docsDir, 'CHECKSUMS.sha256');
  const add = (file, message) => findings.push({ file, line: 0, rule: 'verify', message });
  if (!fs.existsSync(path.join(appRoot, docsDir, 'DS_VERSION'))) add(`${docsDir}/DS_VERSION`, 'missing: run ds-sync');
  if (!fs.existsSync(sums)) { add(`${docsDir}/CHECKSUMS.sha256`, 'missing: run ds-sync'); return findings; }
  for (const row of fs.readFileSync(sums, 'utf8').split('\n').filter(Boolean)) {
    const [hash, rel] = [row.slice(0, 64), row.slice(66)];
    const abs = path.join(appRoot, rel);
    if (!fs.existsSync(abs)) add(rel, 'vendored file is missing: re-run ds-sync');
    else if (crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex') !== hash) add(rel, 'vendored file was edited: change it upstream and re-sync');
  }
  return findings;
}

// ───────────── run ─────────────
let findings = level('verify') === 'off' ? [] : verify();
let scanned = 0;
if (!flag('--verify')) {
  const depFile = path.join(appRoot, docsDir, 'deprecated.json');
  const deprecated = fs.existsSync(depFile) ? JSON.parse(fs.readFileSync(depFile, 'utf8')) : [];
  // Vendored files (exactly the ones ds-sync recorded) are not scanned; "verify" guards them instead.
  const sums = path.join(appRoot, docsDir, 'CHECKSUMS.sha256');
  const vendored = new Set(fs.existsSync(sums) ? fs.readFileSync(sums, 'utf8').split('\n').filter(Boolean).map(r => r.slice(66)) : []);
  const skip = [docsDir, ...(check.exclude ?? [])];
  const files = [...new Set((check.include ?? ['src']).flatMap(d => walk(d)))].filter(f => !vendored.has(f) && !under(f, skip)).sort();
  KNOWN_TOKENS = new Set();
  for (const rel of vendored) if (rel.endsWith('.css') && fs.existsSync(path.join(appRoot, rel))) for (const m of fs.readFileSync(path.join(appRoot, rel), 'utf8').matchAll(/(--ds-[\w-]+)\s*:/g)) KNOWN_TOKENS.add(m[1]);
  if (KNOWN_TOKENS.size) for (const rel of files) for (const m of fs.readFileSync(path.join(appRoot, rel), 'utf8').matchAll(/(--ds-[\w-]+)\s*:/g)) KNOWN_TOKENS.add(m[1]);
  const scale = new Set();
  for (const rel of vendored) {
    if (!/\.(?:css|ts)$/.test(rel) || !fs.existsSync(path.join(appRoot, rel))) continue;
    const t = fs.readFileSync(path.join(appRoot, rel), 'utf8');
    for (const m of t.matchAll(/--ds-(?:space|size|border-width)-[\w-]+\s*:\s*(\d*\.?\d+)(px|rem)\s*;/g)) scale.add(Math.round(Number(m[1]) * (m[2] === 'rem' ? 16 : 1) * 1000) / 1000);
    for (const m of t.matchAll(/(?:--ds-bg-canvas\s*:|\bbgCanvas\s*:)([^;\n]*)/g)) for (const h of m[1].matchAll(/#[0-9a-fA-F]{3,8}\b/g)) CANVAS.add(h[0].toLowerCase());
  }
  if (scale.size) SCALE_PX = scale;
  for (const rel of files) { findings.push(...scanFile(rel, fs.readFileSync(path.join(appRoot, rel), 'utf8'), deprecated)); scanned++; }
}
findings = findings.filter(f => level(f.rule) !== 'off');

// Counts per file and rule (errors only; warnings and verify are never ratcheted).
const counts = {};
for (const f of findings) if (level(f.rule) === 'error' && f.rule !== 'verify') ((counts[f.file] ??= {})[f.rule] = (counts[f.file][f.rule] ?? 0) + 1);
const baselineDoc = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, 'utf8')) : null;
const baseline = baselineDoc ? baselineDoc.files : null;
const late = new Set(baseline ? LATE.filter(([mark]) => !(baselineDoc.ratcheted ?? []).includes(mark)).map(([, rule]) => rule) : []); // not admitted yet
const over = []; // [file, rule, now, allowed]
for (const [file, rules] of Object.entries(counts)) for (const [rule, now] of Object.entries(rules)) {
  const allowed = baseline?.[file]?.[rule] ?? 0;
  if (now > allowed) over.push([file, rule, now, allowed]);
}
const overLate = over.filter(([, rule]) => late.has(rule)), overOld = over.filter(([, rule]) => !late.has(rule));
// Sorts keys at every level, so two baselines with the same numbers always compare equal.
const sortObj = o => (o && typeof o === 'object' && !Array.isArray(o)) ? Object.fromEntries(Object.keys(o).sort().map(k => [k, sortObj(o[k])])) : o;
const saveBaseline = files => {
  fs.mkdirSync(path.dirname(baselinePath), { recursive: true });
  fs.writeFileSync(baselinePath, JSON.stringify({ note: 'ds-check ratchet baseline. Numbers may only go down. Do not edit by hand.', ratcheted: LATE_MARKS, files: sortObj(Object.fromEntries(Object.entries(files).map(([f, r]) => [f, sortObj(r)]))) }, null, 2) + '\n');
};

if (flag('--write-baseline')) {
  if (baseline && overOld.length) { // a rule in LATE_RULES is admitted once; nothing else may rise
    console.error('ds-check: refusing to raise the baseline. Fix these first:');
    for (const [file, rule, now, allowed] of overOld) console.error(`  ${file}  ${rule}: ${now} (baseline ${allowed})`);
    process.exit(1);
  }
  saveBaseline(counts);
  console.log(`ds-check: baseline written to ${posix(path.relative(appRoot, baselinePath))} (${Object.keys(counts).length} files with findings).`);
  process.exit(0);
}
// Lowering is automatic: keep the smaller number, drop what is now clean.
const lowered = baseline && JSON.stringify(sortObj(baseline)) !== JSON.stringify(sortObj(counts));
if (baseline && !over.length && !flag('--verify') && !flag('--read-only') && (lowered || late.size)) {
  saveBaseline(counts); // also records "ratcheted" in a baseline written before a late rule existed
  if (lowered) (flag('--json') ? console.error : console.log)('ds-check: findings went down; baseline lowered.');
}

const verifyFails = findings.filter(f => f.rule === 'verify');
const failed = over.length > 0 || verifyFails.length > 0;
if (flag('--json')) {
  console.log(JSON.stringify({ ok: !failed, scanned, findings, over: over.map(([file, rule, now, allowed]) => ({ file, rule, now, allowed })) }, null, 2));
  process.exit(failed ? 1 : 0);
}
const overKey = new Set(over.map(([file, rule]) => `${file}\0${rule}`));
for (const f of findings) {
  const show = flag('--all') || f.rule === 'verify' || overKey.has(`${f.file}\0${f.rule}`);
  if (show) console.log(`${f.file}:${f.line} ${f.rule} ${f.message}${level(f.rule) === 'warn' ? ' (warning)' : ''}`);
}
const totals = {};
for (const f of findings) (totals[f.rule] ??= { now: 0, base: 0, over: 0 }).now++;
for (const rules of Object.values(baseline ?? {})) for (const [rule, n] of Object.entries(rules)) (totals[rule] ??= { now: 0, base: 0, over: 0 }).base += n;
for (const [, rule, now, allowed] of over) totals[rule].over += now - allowed;
console.log(`\nds-check: ${scanned} files scanned${baseline ? '' : ' (no baseline: every finding counts)'}`);
console.log(`${'rule'.padEnd(20)} ${'findings'.padStart(8)} ${'baseline'.padStart(8)} ${'over'.padStart(6)}`);
for (const rule of Object.keys(totals).sort()) {
  const t = totals[rule], lv = level(rule);
  console.log(`${rule.padEnd(20)} ${String(t.now).padStart(8)} ${String(lv === 'warn' ? 'warn' : rule === 'verify' ? '-' : t.base).padStart(8)} ${String(rule === 'verify' ? t.now : t.over).padStart(6)}`);
}
console.log(failed ? `\nFAILED: ${over.length} file/rule pairs over the baseline, ${verifyFails.length} verify problems.` : '\nOK');
if (overLate.length) console.log(`Note: ${[...new Set(overLate.map(([, rule]) => rule))].join(', ')} became an error, or began to see more, after this baseline was written (${LATE.filter(([mark, rule]) => !(baselineDoc.ratcheted ?? []).includes(mark) && overLate.some(([, r]) => r === rule)).map(([mark]) => mark).join(', ')}). Fix the findings, or run --write-baseline once to record today's count; from then on it may only go down.`);
process.exit(failed ? 1 : 0);
