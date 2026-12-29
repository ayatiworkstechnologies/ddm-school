import { galleryCategories, galleryPhotos } from '@/data/gallery';
import { site } from '@/lib/site';

// Content from https://ddmgroup.in/ (home, About, Academics, Admissions, Alumni and Toppers pages).
// Figures come only from the school's CBSE Mandatory Public Disclosure and its Toppers page.

/**
 * Notices from the ddmgroup.in home page.
 * REVIEW: the 2025 events have passed, so they are no longer marked New. The site's "98.5% pass rate (12 students
 * above 90%)" is left out: the signed 2024–25 results are 68.08% (Class X) and 79.48% (Class XII).
 */
export const notices: { text: string; href?: string; isNew?: boolean }[] = [
  { text: `Admissions open for academic session ${site.admissionSession} (Classes Nursery to XII)`, href: '/admissions', isNew: true },
  { text: 'CBSE Board Results 2025: see our school toppers', href: '/about-us/school-toppers' },
  { text: 'Annual Sports Day 2025: registrations open for all events', href: '/facilities#sports' },
  { text: 'Parent-Teacher Meeting (PTM) scheduled for Classes Nursery to XII' },
  { text: 'Inter-School Science & Innovation Exhibition 2025' },
];

/**
 * Home page figures. The first two sit on the About photo, the last two in Why DDM.
 * From the Mandatory Public Disclosure (teachers, smart classrooms, campus area) and the Toppers page (90% and above).
 * They replace 2,500+ students, 120+ teachers, 150+ awards and a 98.5% pass rate, which nothing on ddmgroup.in supports.
 */
export const stats = [
  { value: '42', label: 'Teachers' },
  { value: '41', label: 'Smart classrooms' },
  { value: '15', label: 'Students with 90%+ in CBSE boards' },
  { value: '6,909', label: 'Square metre campus' },
];

export const highlights = [
  'CBSE affiliated curriculum',
  'Smart interactive classrooms',
  'Expert and dedicated faculty',
  'Sports and cultural activities',
  'Safe and secure campus',
  'Reliable transport fleet',
];

export const programs = [
  {
    stage: 'Foundation',
    classes: 'Nursery–UKG',
    title: 'Pre-primary wing',
    text: 'Joyful, activity-centered early education for Nursery, LKG & UKG. We foster natural curiosity, communicative fluency, and emotional confidence.',
    feature: 'Activity-based',
    href: '/academics/ddm-kids-pre-school',
  },
  {
    stage: 'Primary',
    classes: 'Class I–V',
    title: 'Primary wing',
    text: 'Classes I–V focusing on strong conceptual grounding in Mathematics, Environmental Science, English, and Hindi using smart multimedia tools.',
    feature: 'Smart classes',
    href: '/academics/curriculum-overview',
  },
  {
    stage: 'Middle school',
    classes: 'Class VI–VIII',
    title: 'Middle school',
    text: 'Classes VI–VIII with subject-specialised teaching, hands-on experiments in the physics, chemistry and biology labs, a third language and personality development.',
    feature: 'Science labs',
    href: '/academics/curriculum-overview',
  },
  {
    stage: 'High school',
    classes: 'Class IX–X',
    title: 'Secondary wing',
    text: 'Classes IX–X with CBSE board alignment, intensive mentorship, mock testing series, and individualized academic assistance for excellence.',
    feature: 'CBSE board',
    href: '/academics/curriculum-overview',
  },
  {
    stage: 'Senior secondary',
    classes: 'Class XI–XII',
    title: 'Senior secondary',
    text: 'Classes XI–XII offering Science (PCM / PCB) and Commerce streams with specialized preparation for competitive entrance exams (JEE, NEET, CUET).',
    feature: 'Stream focused',
    href: '/academics/curriculum-overview',
  },
  {
    stage: 'Co-curricular',
    classes: 'All classes',
    title: 'Sports & co-curricular activities',
    text: 'Cricket, football, athletics, yoga, classical dance, choir music, art exhibitions, drama, debate tournaments, and Scout & Guide activities.',
    feature: 'Tournaments',
    href: '/facilities#sports',
  },
];

/** REVIEW: the original also claims top district results year after year and alumni at IITs, NITs and in civil services; neither is supported, so both are replaced. */
export const reasons = [
  'CBSE curriculum with continuous and comprehensive evaluation, building deep understanding rather than rote learning.',
  'Individual attention with a balanced student-teacher ratio and regular remedial sessions.',
  'Alumni working in medicine, the merchant navy, chartered accountancy, consulting and software engineering.',
];

export const strengths = [
  { title: 'Expert faculty', text: 'Experienced, qualified, and child-centered educators committed to unlocking every student’s true potential.' },
  { title: 'Modern infrastructure', text: 'Smart interactive digital boards, advanced physics, chemistry and biology labs, and computer centers.' },
  { title: 'Value-based education', text: 'Strong moral ethics, cultural heritage, leadership training, and civic responsibility integrated into daily routine.' },
  { title: 'Safe transport fleet', text: 'GPS-enabled school buses with trained staff covering all key residential colonies across Korba.' },
];

/** Live gallery category links shown in the home page "Moments from our campus" section. */
export const albums = galleryCategories.map(({ slug, name }) => ({
  name,
  href: `/gallery?category=${slug}#album`,
  count: galleryPhotos.filter((photo) => photo.category === slug).length,
}));

/** Parent and alumni feedback, word for word from the ddmgroup.in home page. REVIEW: confirm with the school that each is real and may be published. Add a new { quote, name, role } here and it joins the home page slider (the About page also shows the ones whose role starts with "Parent"). */
export const testimonials = [
  {
    quote: 'Both of my children have studied at D.D.M Public School from primary up to Class XII. The teachers are exceptionally devoted, kind, and focused on holistic personality growth.',
    name: 'Rajesh Sharma',
    role: 'Parent of Class XII student',
  },
  {
    quote: 'The foundation I built at DDM helped me crack JEE Advanced and secure admission in IIT. The science lab facilities and conceptual clarity given by mentors are second to none.',
    name: 'Priyanka Agrawal',
    role: 'Alumni, batch of 2022, IITian',
  },
  {
    quote: 'Safe campus environment, modern computer facilities, sports coaching, and transparent parent-school communication make DDM the number one choice in Korba.',
    name: 'Sunil Verma',
    role: 'Parent of Class VIII student',
  },
];

/** "From the blog" on the home page: the three articles the ddmgroup.in home page lists. */
export const homeBlogSlugs = [
  'importance-of-yoga-and-mindfulness-for-school-children',
  'significance-of-sports-and-physical-education',
  'role-of-personality-development-in-shaping-young-minds',
];

/** Classes offered in the inquiry forms, as listed in the ddmgroup.in home page form. */
export const classOptions = [
  'Nursery / LKG / UKG',
  'Class I – V (Primary)',
  'Class VI – VIII (Middle)',
  'Class IX – X (Secondary)',
  'Class XI – Science (PCM/PCB)',
  'Class XI – Commerce',
];
