import type { StaticImageData } from 'next/image';
import accountant from '@/public/images/alumni/chartered-accountant.jpg';
import anesthesiologist from '@/public/images/alumni/consultant-anesthesiologist.jpg';
import tanya from '@/public/images/alumni/dr-tanya-shrivastava.jpg';
import iqvia from '@/public/images/alumni/iqvia.jpg';
import navy from '@/public/images/alumni/merchant-navy.jpg';
import adarsh from '@/public/images/toppers/1.jpg';

/** field: their line of work. title: a name, or a job title where ddmgroup.in/alumni gives no name. */
export type Alumnus = { field: string; title: string; quote: string; photo: StaticImageData };

/** Word for word from ddmgroup.in/alumni. No batch years are given there yet. */
export const alumni: Alumnus[] = [
  {
    field: 'Medical Practitioner',
    title: 'Dr. Tanya Shrivastava',
    quote: 'Opportunity strikes only once. And I am grateful to DDM Public School for providing me the right platform to pursue my dream of medicine. The school is equipped with world-class facilities and encouraging teachers.',
    photo: tanya,
  },
  {
    field: 'Maritime Defense & Navigation',
    title: 'Merchant Navy Officer',
    quote: 'When I arrived at DDM, my communication was limited. With dedicated mentorship and encouragement from faculty, I persevered. Today I proudly navigate global seas with absolute confidence.',
    photo: navy,
  },
  {
    field: 'Healthcare Analytics & Consulting',
    title: 'Consultant — IQVIA',
    quote: 'Each teacher at DDM gave a personal touch to our development. A unique schooling experience that made me who I am and gave me lifelong friends.',
    photo: iqvia,
  },
  {
    field: 'Finance & Corporate Law',
    title: 'Chartered Accountant (CA/CS)',
    quote: 'DDM Public School denotes a culture of excellence, empowerment, and enrichment. The school molded my personality and clarified my career vision.',
    photo: accountant,
  },
  {
    field: 'Critical Care & Medicine',
    title: 'Consultant Anesthesiologist',
    quote: 'My experience at DDM taught me that life is a perfect blend of joy and hardships. You learn to interact, understand different perspectives, and grow.',
    photo: anesthesiologist,
  },
  {
    field: 'Software Engineering',
    title: 'Adarsh Dwivedi',
    quote: 'Today I work in a leading tech company, and truly the credit goes to excellent teaching practices and interactive science labs at DDM Public School.',
    photo: adarsh,
  },
];
