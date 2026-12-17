export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };
export type FooterGroup = { title: string; links: NavLink[] };
export type BlogPost = { slug: string; title: string; excerpt: string; body: string[] };
