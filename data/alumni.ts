import type { StaticImageData } from 'next/image';
import accountant from '@/public/images/about-us/student-alumni/chartered-accountant.webp';
import anesthesiologist from '@/public/images/about-us/student-alumni/consultant-anesthesiologist.webp';
import tanya from '@/public/images/about-us/student-alumni/dr-tanya-shrivastava.webp';
import iqvia from '@/public/images/about-us/student-alumni/iqvia.webp';
import navy from '@/public/images/about-us/student-alumni/merchant-navy.webp';
import adarsh from '@/public/images/about-us/school-toppers/topper-01.webp';

/** field: their line of work. title: a name, or a job title where ddmgroup.in/alumni gives no name. */
export type Alumnus = { field: string; title: string; quote: string; /** What they took from DDM, in words from their own quote */ carried: string; photo: StaticImageData; /** Set when the face is off-centre, so narrow crops keep it in view */ focus?: string };

/** Word for word from ddmgroup.in/alumni. No batch years are given there yet. */
export const alumni: Alumnus[] = [
  {
    field: 'Medical Practitioner',
    title: 'Dr. Tanya Shrivastava',
    quote: 'Opportunity strikes only once. And I am grateful to DDM Public School for providing me the right platform to pursue my dream of medicine. The school is equipped with world-class facilities and encouraging teachers.',
    carried: 'The right platform',
    photo: tanya,
    focus: '34% 0%',
  },
  {
    field: 'Maritime Defense & Navigation',
    title: 'Merchant Navy Officer',
    quote: 'When I arrived at DDM, my communication was limited. With dedicated mentorship and encouragement from faculty, I persevered. Today I proudly navigate global seas with absolute confidence.',
    carried: 'Dedicated mentorship',
    photo: navy,
  },
  {
    field: 'Healthcare Analytics & Consulting',
    title: 'Consultant — IQVIA',
    quote: 'Each teacher at DDM gave a personal touch to our development. A unique schooling experience that made me who I am and gave me lifelong friends.',
    carried: 'Lifelong friends',
    photo: iqvia,
  },
  {
    field: 'Finance & Corporate Law',
    title: 'Chartered Accountant (CA/CS)',
    quote: 'DDM Public School denotes a culture of excellence, empowerment, and enrichment. The school molded my personality and clarified my career vision.',
    carried: 'Career vision',
    photo: accountant,
  },
  {
    field: 'Critical Care & Medicine',
    title: 'Consultant Anesthesiologist',
    quote: 'My experience at DDM taught me that life is a perfect blend of joy and hardships. You learn to interact, understand different perspectives, and grow.',
    carried: 'Different perspectives',
    photo: anesthesiologist,
  },
  {
    field: 'Software Engineering',
    title: 'Adarsh Dwivedi',
    quote: 'Today I work in a leading tech company, and truly the credit goes to excellent teaching practices and interactive science labs at DDM Public School.',
    carried: 'Interactive science labs',
    photo: adarsh,
  },
];

/** Senior secondary streams taught at DDM, and the careers each one usually leads to. */
export const streams = [
  { name: 'Science with Biology', subjects: 'Physics, Chemistry, Biology', careers: 'Medicine, anaesthesia, healthcare', exam: 'NEET' },
  { name: 'Science with Maths', subjects: 'Physics, Chemistry, Mathematics', careers: 'Engineering, software, merchant navy', exam: 'JEE' },
  { name: 'Commerce', subjects: 'For business and finance', careers: 'Chartered accountancy, corporate law, management', exam: 'CA Foundation, CUET' },
];
