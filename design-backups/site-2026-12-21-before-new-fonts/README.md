# Fonts before the EHWS-style font trial (21 Dec 2026)

The trial switches the whole site from Anek Latin (text) and League Gothic (headings)
to Jost (text) and Cormorant Garamond (headings).

To go back: in app/layout.tsx, remove `type-serif` from the <html> className.
Everything else then falls back to the old fonts. The trial's rules are one block at the end of
app/globals.css, marked "Fonts: Jost + Cormorant Garamond (trial)"; delete it, and the two new font
imports in layout.tsx, if the trial is dropped for good. Copies of both files as they were are here.
