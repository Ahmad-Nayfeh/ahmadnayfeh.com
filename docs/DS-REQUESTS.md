# Requests to the design system

The design system (`Ahmad-Nayfeh/STANDARDS`) is the standard for every look and movement here; nothing is invented in this repository. This is the list of what the site needs from it: things it does not define, or defines in two ways. "Meanwhile" is what the site does until then, always built from existing tokens. A row is removed when the answer has arrived here.

| Date | Need | Meanwhile |
|---|---|---|
| 2026-12-23 | A row of screenshots that scrolls sideways below 600. Only the chip row is described | the chip row's behaviour, 86 % or 62 % of the width per picture |
| 2026-12-25 | The space in the Arabic files of the font pack (`unicode-range`): Safari moves words that end in a mark off their line when the space comes from another file (WebKit bug 285708) | the pack's Arabic files declared again with the space, for `lang="ar"`, in `app/globals.css` |
| 2026-12-23 | A viewer for pictures that open large. No section describes one | a full-window dialog on `bg.raised` with icon buttons |
