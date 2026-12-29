/**
 * CBSE Mandatory Public Disclosure, from ddmgroup.in/mandatory-public-disclosure
 * and the PDFs it links to (copied into public/documents/disclosure).
 */
export const generalInfo = [
  { label: 'Name of the school', value: 'DDM Public School Korba' },
  { label: 'Affiliation number', value: '3330055' },
  { label: 'School code', value: '15005' },
  { label: 'Address', value: 'Behind Indira Stadium, TP Nagar, Korba (C.G.) 495677' },
  { label: 'Principal', value: 'Ashok Kumar Dogra, M.Phil (Chemistry), M.Ed (Education)' },
  { label: 'Official email', value: 'principal@ddmgroup.in', href: 'mailto:principal@ddmgroup.in' },
  // Only the first number is complete; the other two are one digit short on the source page
  { label: 'Phone', value: '+91\u00a091091\u00a038010, +91\u00a0910938011, +91\u00a0910938012' },
];

const dir = '/documents/disclosure';

/** The 15 documents, sorted by the question each one answers */
export const documentGroups = [
  {
    question: 'Is the school recognised?',
    documents: [
      { title: 'Affiliation / upgradation letter & recent extensions', href: `${dir}/affiliation.pdf`, size: '730 KB' },
      { title: 'Society / trust / company registration & renewal certificate', href: `${dir}/society-registration.pdf`, size: '470 KB' },
      { title: 'Recognition certificate under RTE Act, 2009 & its renewal', href: `${dir}/recognition-rte.pdf`, size: '375 KB' },
    ],
  },
  {
    question: 'Is the building safe?',
    documents: [
      { title: 'Building safety certificate as per National Building Code', href: `${dir}/building-safety.pdf`, size: '640 KB' },
      { title: 'Fire safety certificate & acknowledgement', href: `${dir}/fire-safety.pdf`, size: '260 KB' },
      { title: 'Total built-up area certificate (by licensed architect)', href: `${dir}/built-up-area.pdf`, size: '355 KB' },
      { title: 'Certified land certificate of school campus', href: `${dir}/land-certificate.pdf`, size: '1.2 MB' },
    ],
  },
  {
    question: 'Is the water clean?',
    documents: [
      { title: 'Water testing report', href: `${dir}/water-testing-report.pdf`, size: '2.2 MB' },
      { title: 'Water and sanitary certificate', href: `${dir}/water-sanitary.pdf`, size: '440 KB' },
    ],
  },
  {
    question: 'How is the school run?',
    documents: [
      { title: 'School Management Committee (SMC) 2026–27', href: `${dir}/smc-2026-27.pdf`, size: '545 KB' },
      { title: 'Parent Teacher Association (PTA) 2026–27', href: `${dir}/pta-2026-27.pdf`, size: '615 KB' },
      { title: 'Details of six months’ staff salary disbursement', href: `${dir}/staff-salary-six-months.pdf`, size: '11.6 MB' },
    ],
  },
  {
    question: 'Fees, results and calendar',
    documents: [
      { title: 'Fee structure 2026–27', href: `${dir}/fee-structure-2026-27.pdf`, size: '1.7 MB' },
      { title: 'Board results, last three years', href: `${dir}/results-last-3-years.pdf`, size: '250 KB' },
      { title: 'Annual academic calendar 2026–27', href: '/documents/assessment-evaluation-calendar-2026-27.pdf', size: '505 KB' },
    ],
  },
];

export const affiliationCertificate = `${dir}/affiliation.pdf`;
export const feeNotice = `${dir}/fee-structure-2026-27.pdf`;

/** Fees for 2026–27 in rupees. Tuition is paid in four equal instalments. */
export const feeDueDates = ['24 April', '10 July', '10 October', '10 January'];

export const fees = [
  { classes: 'Playgroup', tuition: 7500, annual: 2500, total: 32500 },
  { classes: 'Nursery – Senior KG', tuition: 9000, annual: 3250, total: 39250 },
  { classes: 'I', tuition: 10800, annual: 4500, total: 47700 },
  { classes: 'II – III', tuition: 11490, annual: 4500, total: 50460 },
  { classes: 'IV – V', tuition: 13440, annual: 4500, total: 58260 },
  { classes: 'VI – VIII', tuition: 13920, annual: 4500, total: 60180 },
  { classes: 'IX – X', tuition: 14550, annual: 6500, total: 64700 },
  { classes: 'XI – XII (Science / Commerce)', tuition: 16185, annual: 6500, total: 71240 },
];

export const boardResults = [
  { year: '2024–25', classLevel: 'X', appeared: 47, passed: 32, percent: '68.08' },
  { year: '2024–25', classLevel: 'XII', appeared: 39, passed: 31, percent: '79.48' },
  { year: '2023–24', classLevel: 'X', appeared: 38, passed: 33, percent: '86.8' },
  { year: '2023–24', classLevel: 'XII', appeared: 78, passed: 60, percent: '76.9' },
  { year: '2022–23', classLevel: 'X', appeared: 29, passed: 25, percent: '86.2' },
  { year: '2022–23', classLevel: 'XII', appeared: 72, passed: 64, percent: '88.8' },
];

export const infrastructure = [
  { label: 'Total campus area', value: '6,909.03 sq. m' },
  { label: 'Classrooms', value: '4,272.84 sq. m (41 smart classrooms)' },
  { label: 'Science & computer labs', value: '3 fully equipped labs (Physics, Chemistry, Biology)' },
  { label: 'Internet', value: 'Yes, high-speed broadband & Wi-Fi' },
  { label: 'Girls’ toilets', value: '12, with running water' },
  { label: 'Boys’ toilets', value: '12, with running water' },
  { label: 'Barrier-free (CWSN) access', value: 'Yes, with ramps and railings' },
];

/** 42 teachers in all, not counting the Principal */
export const teacherLevels = [
  { level: 'PGT', name: 'Postgraduate teachers', count: 14 },
  { level: 'TGT', name: 'Trained graduate teachers', count: 18 },
  { level: 'PRT', name: 'Primary teachers', count: 10 },
];

export const staff = [
  { label: 'Principal', value: '1' },
  { label: 'Teacher–section ratio', value: '1.5 : 1' },
  { label: 'Special educator', value: '1 trained special educator' },
  { label: 'Counsellor & wellness teacher', value: '1 certified wellness counsellor' },
];
