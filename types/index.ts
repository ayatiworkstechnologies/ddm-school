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
  image: import('next/image').StaticImageData;
  alt: string;
  /** Banner photo when `image` is too small or shows one student up close; Tailwind object-position class in `position` */
  banner?: { src: import('next/image').StaticImageData; alt: string; position?: string };
  /** Opens the blog page; without one, the newest article does */
  featured?: boolean;
  /** Paragraphs; a string starting with "## " is a subheading */
  body: string[];
};
