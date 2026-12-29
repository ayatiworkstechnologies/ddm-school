import type { StaticImageData } from 'next/image';
import { stats } from '@/data/home';
import assembly from '@/public/images/about-us/about-ddm-school/pillar-safety.png';
import classroom from '@/public/images/about-us/about-ddm-school/pillar-curriculum.png';
import lab from '@/public/images/about-us/about-ddm-school/pillar-labs.png';
import sports from '@/public/images/about-us/about-ddm-school/pillar-sports.png';

/** Shown in large type on the About page. Each word starts with one letter of DDM. */
export const schoolWords = ['Discipline', 'Dedication', 'Merit'];

/** Import the founder's portrait and set it here. The page shows it once it is set. */
export const founderPhoto = null as StaticImageData | null;

/** One string per paragraph. The page shows the principal's message once this has text approved by the school. */
export const principalMessage: string[] = [];

/** `count` makes a figure count up from zero as it scrolls into view. Only for amounts, not years or ID numbers. */
export const schoolFacts: { label: string; value: string; count?: true }[] = [
  { label: 'Opened', value: '2001' },
  { label: 'Classes', value: 'Nursery to XII' },
  { label: 'Students', value: stats[0].value, count: true },
  { label: 'Teachers', value: stats[1].value, count: true },
  { label: 'CBSE affiliation number', value: '3330063' },
];

export const vision =
  'To help learners achieve intellectual distinction, emotional resilience and responsible global citizenship, ready to contribute to a changing world.';

export const mission =
  'To combine academic rigor with co-curricular opportunities, nurturing creativity, ethical integrity, scientific curiosity and leadership in a safe environment.';

export const values = [
  { title: 'Integrity', text: 'Stand for truth.' },
  { title: 'Inclusivity', text: 'Respect diversity.' },
  { title: 'Excellence', text: 'Understand, don’t just memorise.' },
  { title: 'Compassion', text: 'Lead with empathy.' },
];

type Pillar = { title: string; text: string; image: StaticImageData; alt: string; link: { label: string; href: string } };

export const pillars: Pillar[] = [
  {
    title: 'CBSE curriculum',
    text: 'Continuous and comprehensive evaluation that puts real understanding ahead of learning by rote.',
    image: classroom,
    alt: 'Primary DDM students practicing outdoor mindfulness and learning activities with a teacher',
    link: { label: 'See the curriculum', href: '/academics/curriculum-overview' },
  },
  {
    title: 'Digital classrooms and labs',
    text: 'Smart boards, interactive simulations, and computer and science labs for hands-on learning.',
    image: lab,
    alt: 'A DDM student working on a desktop computer in the lab',
    link: { label: 'See classrooms and labs', href: '/facilities#smart-classrooms' },
  },
  {
    title: 'Sports and athletics',
    text: 'Grounds for cricket, football, basketball, yoga and athletics, with trained physical education coaches.',
    image: sports,
    alt: 'A DDM student in cricket whites jumping over agility hurdles on the school ground',
    link: { label: 'See sports', href: '/facilities#sports' },
  },
  {
    title: 'Safety and care',
    text: 'CCTV around the clock, fire-safety certified buildings, medical emergency response and a verified bus fleet.',
    image: assembly,
    alt: 'Young DDM students in yellow uniforms standing beside the school bus with an attendant',
    link: { label: 'See school transport', href: '/facilities#transport' },
  },
];
