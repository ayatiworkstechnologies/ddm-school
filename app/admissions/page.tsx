import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/home/InquiryForm';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { admissionDocuments, admissionPolicies, admissionSteps } from '@/data/admissions';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Admissions' };

const helpfulLinks = [
  { label: 'Current fee structure (2026–27)', href: '/mandatory-disclosure#fees-results' },
  { label: 'Pre-school age groups', href: '/academics/ddm-kids-pre-school' },
  { label: 'Curriculum overview', href: '/academics/curriculum-overview' },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        intro={`Admissions for the ${site.admissionSession} academic session. Join the D.D.M Public School family. We welcome students from Nursery to Class XII into an environment designed for academic distinction and character development.`}
      />

      <PageSection title="How to apply">
        <ol className="mt-4 grid gap-10 md:grid-cols-3 md:gap-8">
          {admissionSteps.map((step, index) => (
            <li key={step.title} className="relative border-t-2 border-brand pt-6">
              <span className="display absolute -top-px left-0 -translate-y-1/2 bg-white pr-3 text-3xl leading-none text-accent">
                <span className="sr-only">Step </span>
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold text-brand">{step.title}</h3>
              <p className="mt-2 text-slate-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <section className="page-gutter py-12">
        <Container className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="border border-slate-200 p-6 sm:p-10">
            <h2 className="display text-3xl text-brand md:text-4xl">Documents to bring</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {admissionDocuments.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-800">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-shirt p-6 sm:p-10">
            <h2 className="display text-3xl text-brand md:text-4xl">Withdrawal & fees</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {admissionPolicies.map((policy) => (
                <li key={policy} className="flex gap-3 before:mt-2.5 before:size-1.5 before:shrink-0 before:bg-accent">
                  {policy}
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Container className="mt-8">
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-700">
            <span>Before you apply:</span>
            {helpfulLinks.map(({ label, href }) => (
              <Link key={href} href={href} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-accent">
                {label}
              </Link>
            ))}
          </p>
        </Container>
      </section>

      <section id="inquiry" className="page-gutter scroll-mt-6 pt-4 pb-16">
        <Container className="grid gap-10 bg-brand p-6 text-white sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:p-14">
          <div>
            <h2 className="display text-4xl text-white md:text-5xl">Admission inquiry</h2>
            <p className="mt-4 text-lg text-shirt">Send us your details to receive our prospectus and fee structure.</p>
            <dl className="mt-8 space-y-4">
              <div>
                <dt className="text-sm text-shirt">Phone</dt>
                <dd className="text-lg font-semibold"><a href={site.phone.href} className="hover:text-gold">{site.phone.label}</a></dd>
              </div>
              <div>
                <dt className="text-sm text-shirt">Email</dt>
                <dd className="break-all text-lg font-semibold"><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></dd>
              </div>
              <div>
                <dt className="text-sm text-shirt">Office hours</dt>
                <dd className="text-lg font-semibold">{site.hours}</dd>
              </div>
            </dl>
          </div>
          <InquiryForm />
        </Container>
      </section>
    </>
  );
}
