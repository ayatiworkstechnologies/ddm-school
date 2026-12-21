# Home page colours before the "soft colours" trial (21 Dec 2026)

Copies of the two files the trial touches, saved before the change.

To go back to the old colours, either:
1. In app/page.tsx, remove the `<div className="home-soft contents">` wrapper (keep what is inside it), or
2. Copy page.tsx.txt back over app/page.tsx.

The trial's colours are one block at the end of app/globals.css, marked "Home page: soft colours (trial)".
With the wrapper gone, that block does nothing; delete it too if the trial is dropped for good.
