/** Contact page details, worded as on ddmgroup.in/contact-us. Phone, email and address come from lib/site. */

/** Google Maps embed of the school's pinned location, from the school's current site */
export const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.873231880891!2d82.69636477529421!3d22.358414979644742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a278f2ceb13e3a3%3A0xf5ff6c961b5bc78e!2sDDM%20Public%20School!5e0!3m2!1sen!2sin!4v1789147728729!5m2!1sen!2sin';

export const closedDays = 'Sundays & national holidays: closed';

export const campusVisit = [
  { label: 'Campus walkthrough', value: 'Monday to Friday, 9:00 AM – 1:00 PM' },
  { label: 'Meeting the Principal', value: 'By prior appointment at the front desk' },
  { label: 'Admission kit', value: 'Collect the printed prospectus and syllabus booklet from the school office' },
];

/** Office hours in India time, used to show whether the office is open right now. Keep in step with site.hours. */
export const officeHours = { days: [1, 2, 3, 4, 5, 6], open: 7 * 60 + 30, close: 14 * 60 + 30 };

export type HelpTopic = {
  name: string;
  answer: string;
  /** Who deals with it */
  desk: string;
  /** How to reach that desk: call the helpline, email the school, or write with the form on this page */
  reach: 'phone' | 'email' | 'form';
  /** Subject line when the visitor emails */
  subject: string;
  link?: { label: string; href: string };
};

/** "What is it about?" on the contact page: each reason for getting in touch, and who answers it */
export const helpTopics: HelpTopic[] = [
  {
    name: 'Admission',
    answer: 'Ask about seats, registration and entrance counselling for your child. The steps, documents and fees are on the Admissions page.',
    desk: 'Admissions coordinator',
    reach: 'phone',
    subject: 'Admission inquiry',
    link: { label: 'See how to apply', href: '/admissions' },
  },
  {
    name: 'Visiting the school',
    answer: 'Campus walkthroughs are on Monday to Friday, 9:00 AM – 1:00 PM. Call before you come so we can expect you.',
    desk: 'Front desk',
    reach: 'phone',
    subject: 'Campus visit',
  },
  {
    name: 'Meeting a teacher or the Principal',
    answer: 'Meet class teachers on Parent–Teacher Meeting days, or between 11:30 AM and 1:30 PM with an appointment. Meetings with the Principal are by prior appointment at the front desk.',
    desk: 'Front desk',
    reach: 'phone',
    subject: 'Request for an appointment',
  },
  {
    name: 'School bus',
    answer: 'School buses cover the major colonies, townships and residential areas of Korba. Ask which route and stop is nearest to your home.',
    desk: 'Transport desk, through the front desk',
    reach: 'phone',
    subject: 'School bus route',
    link: { label: 'About school transport', href: '/facilities' },
  },
  {
    name: 'Fees',
    answer: 'The fee for each class is published on the Mandatory Disclosure page. For anything else about fees, contact the school office.',
    desk: 'School office',
    reach: 'phone',
    subject: 'Fee query',
    link: { label: 'Find the fee for a class', href: '/mandatory-disclosure#fees-results' },
  },
  {
    name: 'Board records and certificates',
    answer: 'Email the cell for Board records, migration certificates and verification. Include the student’s name, class and year.',
    desk: 'Examination & CBSE cell',
    reach: 'email',
    subject: 'Board records and certificates',
  },
  {
    name: 'Something else',
    answer: 'Write to us with the form below, and the school office will pass your message to the right person.',
    desk: 'School office',
    reach: 'form',
    subject: 'General inquiry',
  },
];
