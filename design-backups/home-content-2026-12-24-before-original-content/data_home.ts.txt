import { site } from '@/lib/site';

// Content carried over from https://ddmgroup.in/

export const notices: { text: string; href?: string; isNew?: boolean }[] = [
  { text: `Admissions open for academic session ${site.admissionSession} (Classes Nursery to XII)`, href: '/admissions', isNew: true },
  { text: 'CBSE Board Results 2025: 98.5% pass rate (12 students scored above 90%)', href: '/about-us/school-toppers', isNew: true },
  { text: 'Annual Sports Day 2025: registrations open for all events', href: '/facilities#sports', isNew: true },
  { text: 'Parent-Teacher Meeting (PTM) scheduled for Classes Nursery to XII' },
  { text: 'Inter-School Science & Innovation Exhibition 2025' },
];

export const stats = [
  { value: '2,500+', label: 'Happy students' },
  { value: '120+', label: 'Expert teachers' },
  { value: '150+', label: 'Awards won' },
  { value: '98.5%', label: 'Board pass rate, 2025' },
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
    text: 'Classes VI–VIII bridging essential concepts with subject specialization, foundational science experiments, coding, robotics, and sports.',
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
    title: 'Sports & holistic arts',
    text: 'Cricket, football, athletics, yoga, classical dance, choir music, art exhibitions, drama, debate tournaments, and Scout & Guide activities.',
    feature: 'Tournaments',
    href: '/facilities#sports',
  },
];

export const reasons = [
  'Consistently outstanding CBSE Board results in Korba district year after year.',
  'Individual attention with balanced student-teacher ratio and regular remedial sessions.',
  'Successful alumni across premier IITs, NITs, medical colleges, and civil services.',
];

export const strengths = [
  { title: 'Expert faculty', text: 'Experienced, qualified, and child-centered educators committed to unlocking every student’s true potential.' },
  { title: 'Modern infrastructure', text: 'Smart interactive digital boards, advanced physics, chemistry and biology labs, and computer centers.' },
  { title: 'Value-based education', text: 'Strong moral ethics, cultural heritage, leadership training, and civic responsibility integrated into daily routine.' },
  { title: 'Safe transport fleet', text: 'GPS-enabled school buses with trained staff covering all key residential colonies across Korba.' },
];

export const albums = [
  'Campus grounds and infrastructure',
  'Smart interactive classrooms',
  'Advanced science laboratories',
  'Annual sports meet',
  'Cultural fest and annual function',
  'Central library and resource center',
];

/** Parent and alumni feedback. Add a new { quote, name, role } here and it joins the home page slider (the About page also shows the ones whose role starts with "Parent"). */
export const testimonials = [
  {
    quote: 'Both of my children have studied at D.D.M Public School from primary up to Class XII. The teachers are exceptionally devoted, kind, and focused on holistic personality growth.',
    name: 'Rajesh Sharma',
    role: 'Parent of Class XII student',
  },
  {
    quote: 'The foundation I built at DDM helped me crack JEE Advanced and secure admission in IIT. The science lab facilities and conceptual clarity given by mentors are second to none.',
    name: 'Priyanka Agrawal',
    role: 'Alumni, batch of 2022',
  },
  {
    quote: 'Safe campus environment, modern computer facilities, sports coaching, and transparent parent-school communication make DDM the number one choice in Korba.',
    name: 'Sunil Verma',
    role: 'Parent of Class VIII student',
  },
];

/** Classes offered in the inquiry forms, as listed on ddmgroup.in/admissions. */
export const classOptions = [
  'Pre-Primary (Nursery / KG)',
  'Primary (Class I – V)',
  'Middle School (Class VI – VIII)',
  'Secondary (Class IX – X)',
  'Senior Secondary Science (PCM / PCB)',
  'Senior Secondary Commerce',
];
