import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import ExamCalendar from '@/components/shared/ExamCalendar';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import { calendarYear } from '@/data/assessments';
import library from '@/public/images/academics/assessment-evaluation-calendar/banner.webp';

export const metadata: Metadata = {
  title: 'Assessment & Evaluation Calendar',
  description: `Exam dates and open house days for Classes I to XII at D.D.M Public School, Korba, ${calendarYear}.`,
};

const heading = 'display text-balance text-5xl md:text-6xl';

export default function AssessmentEvaluationCalendarPage() {
  return (
    <>
      <PhotoHero
        title="Assessment & Evaluation Calendar"
        intro={`Exam dates and open house days for ${calendarYear}.`}
        parent={{ label: 'Academics', href: '/academics' }}
        photo={{ src: library, alt: 'Senior students reading at a long table in the school library', position: 'object-top' }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>What’s next for your child?</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            Choose their class to see the next exam and the next day you can meet their teachers.
          </p>
          <ExamCalendar />
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
