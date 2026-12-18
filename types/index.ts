export type NavLink = { label: string; href: string };
/** overview: false leaves the "… overview" link out of the dropdown. */
export type NavItem = NavLink & { children?: NavLink[]; overview?: boolean };
export type FooterGroup = { title: string; links: NavLink[] };
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Academics' | 'Parenting' | 'Wellbeing' | 'Sports';
  /** ISO date, e.g. 2026-12-10 */
  date: string;
  readMinutes: number;
  image: import('next/image').StaticImageData;
  alt: string;
  /** Shown large at the top of the blog page */
  featured?: boolean;
  /** Paragraphs; a string starting with "## " is a subheading */
  body: string[];
};
