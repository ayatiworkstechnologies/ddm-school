import { type Assessment, type CalendarSection, calendarSections } from '@/data/assessments';

/** Reads the date text in data/assessments.ts, so each date is typed only once. Days are counted in whole UTC days. */
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const dayNumber = (year: number, month: number, date: number) => Date.UTC(year, month, date) / 86_400_000;

const toDay = (date: string, month: string, year: string) => dayNumber(Number(year), monthNames.indexOf(month), Number(date));

/** "13 – 18 Jul 2026", "27 Apr – 1 May 2026" or "First week of Jul 2026" */
function parseRange(text: string): [number, number] {
  const range = text.match(/^(\d+)(?: (\w{3}))? – (\d+) (\w{3}) (\d{4})$/);
  if (range) {
    const [, start, startMonth, end, endMonth, year] = range;
    return [toDay(start, startMonth ?? endMonth, year), toDay(end, endMonth, year)];
  }
  const week = text.match(/^First week of (\w{3}) (\d{4})$/);
  if (week) return [toDay('1', week[1], week[2]), toDay('7', week[1], week[2])];
  throw new Error(`Cannot read exam dates: "${text}"`);
}

/** "25 Jul 2026", or "11 Dec 2026 (IX & XI), 19 Dec 2026 (X & XII)", where each date is for the classes after it */
function parseOpenHouse(text: string | undefined, classes: string): number | undefined {
  const dates = [...(text ?? '').matchAll(/(\d+) (\w{3}) (\d{4})(?: \(([^)]+)\))?/g)];
  const match = dates.find(([, , , , only]) => !only || only === classes);
  return match && toDay(match[1], match[2], match[3]);
}

export type Exam = Assessment & { start: number; end: number; openDay?: number };

/** The exams one group of classes sits, in date order. */
const examsFor = (section: CalendarSection, classes: string): Exam[] =>
  section.assessments
    .filter((row) => !row.classes || row.classes === 'IX – XII' || row.classes === classes)
    .map((row) => {
      const [start, end] = parseRange(row.dates);
      return { ...row, start, end, openDay: parseOpenHouse(row.openHouse, classes) };
    })
    .sort((a, b) => a.start - b.start);

export const formatDay = (day: number) => {
  const date = new Date(day * 86_400_000);
  return `${date.getUTCDate()} ${monthNames[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

const section = (id: string) => calendarSections.find((item) => item.id === id)!;

/** `id` is also the link target: /academics/assessment-and-evaluation-calendar#middle opens Classes VI–VIII. */
export const examGroups = [
  { id: 'primary', label: 'I & II', section: section('primary') },
  { id: 'upper-primary', label: 'III – V', section: section('primary') },
  { id: 'middle', label: 'VI – VIII', section: section('middle') },
  { id: 'secondary', label: 'IX & XI', section: section('secondary') },
  { id: 'boards', label: 'X & XII', section: section('secondary') },
].map((group) => ({ ...group, exams: examsFor(group.section, group.label) }));

/** Today in the visitor's own time zone. Call it in the browser only. */
export const readToday = () => {
  const now = new Date();
  return dayNumber(now.getFullYear(), now.getMonth(), now.getDate());
};

/** Names of all exams on the same dates, such as "Evaluation III & Term II" */
export const namesWith = (exams: Exam[], exam: Exam) => exams.filter(({ start }) => start === exam.start).map(({ name }) => name).join(' & ');
