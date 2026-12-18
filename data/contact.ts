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

export const departments = [
  { name: 'Admissions coordinator', purpose: 'New registrations and entrance counselling', contact: 'phone' },
  { name: 'Transport & bus fleet', purpose: 'Route allocation and bus stop queries', contact: 'Through the campus desk' },
  { name: 'Examination & CBSE cell', purpose: 'Board records, migration certificates and verification', contact: 'email' },
] as const;

export const faqs = [
  {
    question: 'When do admissions open?',
    answer:
      'Admissions for Pre-Primary (Nursery, LKG, UKG) and Classes I to IX and XI usually open in January each year. You can send an inquiry from this page or collect the registration form from the school campus.',
  },
  {
    question: 'What documents are needed for admission?',
    answer:
      'The student’s birth certificate (municipal copy), Transfer Certificate (TC) from the previous school, previous class report card, Aadhaar cards of the student and parents, and passport-size photographs. The full list is on the Admissions page.',
  },
  {
    question: 'Does the school bus cover my area?',
    answer:
      'The school runs a GPS-enabled bus fleet covering the major colonies, townships and residential areas of Korba, with experienced drivers and female attendants. Ask the campus desk about the route nearest you.',
  },
  {
    question: 'How can parents meet the Principal or class teachers?',
    answer:
      'On Parent–Teacher Meeting (PTM) days, or during visiting hours between 11:30 AM and 1:30 PM with a prior appointment made at the reception desk.',
  },
];
