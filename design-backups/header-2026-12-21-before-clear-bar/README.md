# Header before the see-through bar (21 Dec 2026)

To go back to the always-white bar: in components/layout/HeaderBar.tsx set `clearAtTop` to false.
To remove it completely: copy Header.tsx.txt back over components/layout/Header.tsx, delete HeaderBar.tsx,
and delete the "Header: see-through at the top" block in app/globals.css.
