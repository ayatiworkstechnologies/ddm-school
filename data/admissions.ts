/** Admission procedure and policies, worded as on ddmgroup.in/admissions. Change only with the school's approval. */
export const admissionSteps = [
  {
    title: 'Knock: ask and register',
    text: 'Send an inquiry from this page, or collect the prospectus and admission form from the school desk.',
    points: ['Registration does not guarantee admission.'],
  },
  {
    title: 'Step in: meet us',
    text: 'We get to know your child in the way that suits their age.',
    points: [
      'Pre-primary: a friendly, informal talk with the child and parents.',
      'Class I and above: a short assessment in English and Mathematics.',
    ],
  },
  {
    title: 'Welcome: confirm the seat',
    text: 'Once your child is selected, finish these within 5 working days.',
    points: [
      'Submit the original Transfer Certificate, with copies of the birth certificate and Aadhaar card.',
      'Pay the admission fee.',
    ],
  },
];

export const admissionDocuments = [
  { name: 'Birth certificate', note: 'Municipal copy' },
  { name: 'Transfer Certificate (TC)', note: 'Counter-signed, from the previous school' },
  { name: 'Report card', note: 'From the previous school' },
  { name: '4 photos of the student', note: 'Passport size' },
  { name: '2 photos of the parents', note: 'Passport size' },
  { name: 'Aadhaar cards', note: 'Of the child and parents' },
];

export const admissionPolicies = [
  'Withdrawal requires one month’s written notice before the session closes.',
  'All dues must be cleared before the School Leaving Certificate is issued.',
  'The school management reserves the right to revise fee schedules in line with state guidelines.',
];
