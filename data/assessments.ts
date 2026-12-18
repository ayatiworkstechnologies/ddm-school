/**
 * Exam schedule and open house dates for 2026–27, from the school's
 * "Assessment & Evaluation calendar" PDF (public/documents). Rows are in date order.
 */
export type Assessment = {
  name: string;
  /** Leave out when every class in the section takes it */
  classes?: string;
  dates: string;
  marks: string;
  openHouse?: string;
};

export type CalendarSection = {
  id: string;
  title: string;
  assessments: Assessment[];
  notes: string[];
};

export const calendarYear = '2026–27';
export const calendarPdf = '/documents/assessment-evaluation-calendar-2026-27.pdf';

export const calendarSections: CalendarSection[] = [
  {
    id: 'primary',
    title: 'Primary section',
    assessments: [
      { name: 'PT I', dates: '13 – 18 Jul 2026', marks: '40', openHouse: '25 Jul 2026' },
      { name: 'Evaluation I', classes: 'I & II', dates: '17 – 25 Aug 2026', marks: 'W 30, O 10, EA 10 (total 50)', openHouse: '29 Aug 2026' },
      { name: 'Term I', dates: '15 – 30 Sep 2026', marks: '80', openHouse: '10 Oct 2026' },
      { name: 'Evaluation II', classes: 'I & II', dates: '16 – 25 Nov 2026', marks: 'W 30, O 10, EA 10 (total 50)', openHouse: '5 Dec 2026' },
      { name: 'PT II', dates: '30 Nov – 5 Dec 2026', marks: '40', openHouse: '12 Dec 2026' },
      { name: 'Evaluation III', classes: 'I & II', dates: '15 Feb – 5 Mar 2027', marks: 'W 30, O 10, EA 10 (total 50)', openHouse: '15 Mar 2027' },
      { name: 'Term II', dates: '15 Feb – 5 Mar 2027', marks: '80', openHouse: '15 Mar 2027' },
    ],
    notes: [
      'Class test after completion of each chapter in all subjects.',
      'Parent–teacher meeting every month for Classes I – V, as required.',
      'Evaluations I – III are for Classes I & II only.',
    ],
  },
  {
    id: 'middle',
    title: 'Middle section',
    assessments: [
      { name: 'Mock PT', dates: '27 Apr – 1 May 2026', marks: '20' },
      { name: 'Mock PT', dates: '25 – 30 Jun 2026', marks: '20' },
      { name: 'PT I', dates: '13 – 18 Jul 2026', marks: '40', openHouse: '25 Jul 2026' },
      { name: 'Term I', dates: '15 – 30 Sep 2026', marks: '80', openHouse: '10 Oct 2026' },
      { name: 'PT II', dates: '30 Nov – 5 Dec 2026', marks: '40', openHouse: '12 Dec 2026' },
      { name: 'Mock annual exam', dates: '18 – 21 Jan 2027', marks: '40' },
      { name: 'Term II', dates: '15 Feb – 5 Mar 2027', marks: '80', openHouse: 'Result 15 Mar 2027' },
    ],
    notes: [
      'Class test after completion of each chapter in all subjects.',
      'A monthly test is held between the 25th and 30th of every month.',
    ],
  },
  {
    id: 'secondary',
    title: 'Secondary & senior secondary section',
    assessments: [
      { name: 'Mock PT', classes: 'IX – XII', dates: '25 Apr – 1 May 2026', marks: '20', openHouse: '6 May 2026' },
      { name: 'Mock PT', classes: 'IX – XII', dates: 'First week of Jul 2026', marks: '20' },
      { name: 'PT I', classes: 'IX – XII', dates: '13 – 18 Jul 2026', marks: '40', openHouse: '24 Jul 2026' },
      { name: 'Term I', classes: 'IX – XII', dates: '15 – 25 Sep 2026', marks: '70 / 80', openHouse: '9 Oct 2026' },
      {
        name: 'PT II / Preboard I',
        classes: 'IX – XII',
        dates: '30 Nov – 10 Dec 2026',
        marks: '40 / 70 / 80',
        openHouse: '11 Dec 2026 (IX & XI), 19 Dec 2026 (X & XII)',
      },
      { name: 'Preboard II', classes: 'X & XII', dates: '4 – 12 Jan 2027', marks: '70 / 80', openHouse: '18 Jan 2027' },
      { name: 'Preboard III', classes: 'X & XII', dates: '27 Jan – 6 Feb 2027', marks: '70 / 80' },
      { name: 'Annual practical', classes: 'IX & XI', dates: '5 – 10 Feb 2027', marks: '20 / 30' },
      { name: 'Annual exam', classes: 'IX & XI', dates: '15 Feb – 5 Mar 2027', marks: '70 / 80', openHouse: '17 Mar 2027 (IX & XI)' },
    ],
    notes: [],
  },
];

export const specialWeeks = [
  'Book Week', 'Mathematics Week', 'Science Week', 'English Week', 'Environment Week', 'Cyber Safety Week',
  'Safety Awareness Week', 'Healthy Eating Week', 'Performing Arts Week', 'Exhibitions', 'संस्कृत सप्ताह', 'हिन्दी पखवाड़ा',
];

export const clubs = ['Eco Club', 'Literary & Creative Club', 'Science Club', 'Sports Club', 'Entrepreneurship Club', 'Techno Club'];

export const coCurricular = [
  { name: 'Special assemblies', text: 'To mark special days and events, and to display learning outcomes through skits, plays and songs.' },
  { name: 'Celebrations', text: 'National and religious festivals.' },
  {
    name: 'Field trips & excursions',
    text: 'Field trips and adventure camps take learning beyond the classroom, letting students explore and reinforcing experiential learning.',
  },
  {
    name: 'Guest lectures & webinars for students',
    text: 'Held level-wise by experts, according to students’ areas of interest, with career counselling workshops.',
  },
  {
    name: 'Workshops & webinars for parents',
    text: 'Keeping parents updated on the best child-rearing practices, parenting styles and handling the challenges of a child’s development.',
  },
];

export const coCurricularNotes = [
  'Co-curricular activities are based on life skills and value education.',
  'Club activities are for students of Classes I – IX and XI.',
];
