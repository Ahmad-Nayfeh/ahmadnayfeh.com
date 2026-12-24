# Requests to the design system

The design system (`Ahmad-Nayfeh/STANDARDS`) is the standard for every look and movement here; nothing is invented in this repository. This is the list of what the site needs from it: things it does not define, or defines in two ways. "Meanwhile" is what the site does until then, always built from existing tokens. A row is removed when the answer has arrived here.

| Date | Need | Meanwhile |
|---|---|---|
| 2026-12-23 | The PNG icons in `icons/website/` (seen: `apple-touch-icon-180.png`, version 1.3.1) are a black square with a broken-image mark. The SVG files are fine | `scripts/og.mjs` makes the PNG from the SVG |
| 2026-12-23 | A size for the title of a website page on wide screens. The largest style is `type.display` (34), made for app screens | every page title is `type.display` |
| 2026-12-23 | A page width for a multi-column website page. L-03 covers reading text only | 1152 (`.wrap` in `app/globals.css`) |
| 2026-12-23 | Website navigation. N-02 asks for a bottom bar or a rail; PATTERNS 8 speaks of a header on the public website, and no section describes one | a header with the links from 1200, a menu below that |
| 2026-12-23 | Control fills on a raised surface (menu, dialog). In dark, `bg.sunken` and `bg.raised` are the same colour, so a secondary button disappears | `bg.hover`, one step on (`.on-raised`) |
| 2026-12-23 | A row of screenshots that scrolls sideways below 600. Only the chip row is described | the chip row's behaviour, 86 % or 62 % of the width per picture |
| 2026-12-23 | A viewer for pictures that open large. No section describes one | a full-window dialog on `bg.raised` with icon buttons |
| 2026-12-23 | The "What's new" note: rule X-31 is a draft, and a dialog's body is "one or two sentences" | the dialog (section 21) with at most three lines |
| 2026-12-23 | Does the app bar stay still when the screen changes? MOTION.md moves "the screen" | it stays still |
| 2026-12-23 | Two values for one thing: dialogs, menus and snackbars enter with 16 px and `slow` in MOTION.md, 8 px and `base` in COMPONENTS.md; inputs are 48 in L-05, 40 with a pointer in COMPONENTS.md | MOTION.md (newer) and L-05 |
| 2026-12-24 | `font.family.reading` falls back to "IBM Plex Sans", which `fonts.css` does not ship, so Latin letters and digits in Arabic reading text come out in the device's serif | the name defined in `app/globals.css` with the Latin files of IBM Plex Sans Arabic |
