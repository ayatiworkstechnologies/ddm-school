import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/home/InquiryForm';
import ScrollReveal from '@/components/home/ScrollReveal';
import AdmissionSteps from '@/components/shared/AdmissionSteps';
import DocumentChecklist from '@/components/shared/DocumentChecklist';
import PhotoHero from '@/components/shared/PhotoHero';
import SectionNav from '@/components/shared/SectionNav';
import Container from '@/components/ui/Container';
import { admissionPolicies } from '@/data/admissions';
import { site } from '@/lib/site';
import classroom from '@/public/images/classroom.jpg';

export const metadata: Metadata = {
  title: 'Admissions',
  description: `Admissions to D.D.M Public School, Korba, for ${site.admissionSession}: how to apply, documents to bring, fees and the inquiry form.`,
};

const sections = [
  { id: 'how-to-apply', label: 'How to apply' },
  { id: 'documents', label: 'Documents' },
  { id: 'fees-and-rules', label: 'Fees & rules' },
  { id: 'inquiry', label: 'Send an inquiry' },
];

const heading = 'display text-balance text-5xl md:text-6xl';
const band = 'page-gutter scroll-mt-14 py-14 md:py-20';

const questions = [
  { question: 'How much are the fees?', link: 'Choose a class to see its fees', href: '/mandatory-disclosure#fees-results' },
  { question: 'Which pre-school group?', link: 'Find it by date of birth', href: '/academics/ddm-kids-pre-school' },
  { question: 'What will they study?', link: 'See the curriculum', href: '/academics/curriculum-overview' },
];

export default function AdmissionsPage() {
  return (
    <>
      <PhotoHero
        title="Admissions"
        intro={`Our door is open for ${site.admissionSession}, from Nursery to Class XII. Here is how to come in.`}
        photo={{ src: classroom, alt: 'DDM students in class, one smiling with a hand raised to answer', position: 'object-[50%_48%]' }}
      />

      <div>
        <SectionNav links={sections} />

        <section id="how-to-apply" className={band}>
          <Container>
            <h2 data-reveal="title" className={`${heading} text-brand`}>Three steps to a place at DDM</h2>
            <AdmissionSteps />
          </Container>
        </section>

        <section id="documents" className={`bg-shirt ${band}`}>
          <Container className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 data-reveal="title" className={`${heading} text-brand`}>Get your papers ready</h2>
              <p data-reveal="rise" className="mt-4 max-w-prose text-xl leading-relaxed">
                Tick each one as you find it. Your ticks are only for you: they are not saved or sent to us.
              </p>
            </div>
            <DocumentChecklist />
          </Container>
        </section>

        <section id="fees-and-rules" className={band}>
          <Container>
            <h2 data-reveal="title" className={`${heading} text-brand`}>Good to know before you apply</h2>
            <ul data-reveal="cards" className="mt-8 grid gap-8 md:grid-cols-3">
              {questions.map(({ question, link, href }) => (
                <li key={href} className="border-t-4 border-gold pt-4">
                  <h3 className="display text-3xl text-brand">{question}</h3>
                  <Link
                    href={href}
                    className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
            <div data-reveal="rise" className="mt-12 grid gap-4 border-l-4 border-accent bg-shirt p-6 sm:p-8 lg:grid-cols-[1fr_3fr] lg:gap-10">
              <h3 className="display text-3xl text-brand">School rules</h3>
              <ul className="space-y-3 text-lg leading-snug text-slate-800">
                {admissionPolicies.map((policy) => (
                  <li key={policy} className="flex gap-3 before:mt-2 before:size-2 before:shrink-0 before:bg-accent">{policy}</li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section id="inquiry" className={`bg-brand text-white ${band}`}>
          <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 data-reveal="title" className={heading}>Knock on our door</h2>
              <p data-reveal="rise" className="mt-4 max-w-prose text-xl leading-relaxed text-shirt">
                Tell us about your child, and ask us for the prospectus or anything else you need. You can also call or visit.
              </p>
              <dl data-reveal="cards" className="mt-8 space-y-5">
                <div>
                  <dt className="text-shirt">Admission helpline</dt>
                  <dd className="display text-5xl text-gold"><a href={site.phone.href} className="hover:text-white">{site.phone.label}</a></dd>
                </div>
                <div>
                  <dt className="text-shirt">Email</dt>
                  <dd className="text-lg font-semibold break-all"><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></dd>
                </div>
                <div>
                  <dt className="text-shirt">Office hours</dt>
                  <dd className="text-lg font-semibold">{site.hours}</dd>
                </div>
              </dl>
            </div>
            <div data-reveal="rise"><InquiryForm /></div>
          </Container>
        </section>
      </div>
      <ScrollReveal />
    </>
  );
}
