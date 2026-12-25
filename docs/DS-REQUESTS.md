# Requests to the design system

The design system (`Ahmad-Nayfeh/STANDARDS`) is the standard for every look and movement here; nothing is invented in this repository. This is the list of what the site needs from it: things it does not define, or defines in two ways. "Meanwhile" is what the site does until then, always built from existing tokens. A row is removed when the answer has arrived here.

| Date | Need | Meanwhile |
|---|---|---|
| 2026-12-25 | On a slow line an Arabic page moves when its fonts arrive: the phone's own Arabic letters are wider or narrower, so a button or a line changes place (layout shift up to 0.29 on slow 4G; good is 0.1). Wanted: fallback faces with `size-adjust` for the Arabic fonts of Android and iPhone, measured on real phones. Fetching all four weights early was tried and does not help | nothing |
| 2026-12-23 | A row of screenshots that scrolls sideways below 600. Only the chip row is described | the chip row's behaviour, 86 % or 62 % of the width per picture |
| 2026-12-23 | A viewer for pictures that open large. No section describes one | a full-window dialog on `bg.raised` with icon buttons |
