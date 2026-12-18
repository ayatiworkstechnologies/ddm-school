import type { Metadata } from 'next';
import InquiryForm from '@/components/home/InquiryForm';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { campusVisit, closedDays, departments, faqs, mapEmbedUrl } from '@/data/contact';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact Us' };

const action = 'mt-4 inline-block font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent';

export default function ContactUsPage() {
  const channels = [
    {
      icon: 'map' as const,
      title: 'Campus location',
      body: <p>{site.address}</p>,
      link: { label: 'Get directions', href: site.mapUrl, external: true },
    },
    {
      icon: 'phone' as const,
      title: 'Admission helpline',
      body: (
        <p>
          <a href={site.phone.href} className="font-semibold text-brand hover:text-accent">{site.phone.label}</a>
          <span className="block text-slate-600">
            Alternate: <a href={site.phone2.href} className="hover:text-accent">{site.phone2.label}</a>
          </span>
        </p>
      ),
      link: { label: 'Call now', href: site.phone.href },
    },
    {
      icon: 'mail' as const,
      title: 'Email',
      body: <p className="break-all">{site.email}</p>,
      link: { label: 'Send an email', href: `mailto:${site.email}` },
    },
    {
      icon: 'clock' as const,
      title: 'Visiting hours',
      body: (
        <p>
          {site.hours}
          <span className="block text-slate-600">{closedDays}</span>
        </p>
      ),
    },
  ];

  return (
    <>
      <PageHero
        title="Contact Us"
        intro="Questions about admissions, the curriculum, bus routes or fees? Our academic and administrative desks are here to help."
      />

      <PageSection>
        <ul className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ icon, title, body, link }) => (
            <li key={title} className="flex flex-col bg-white p-6">
              <span className="grid size-11 place-items-center bg-brand text-gold">
                <Icon name={icon} className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-brand">{title}</h2>
              <div className="mt-2 flex-1 text-slate-800">{body}</div>
              {link && (
                <a href={link.href} className={action} {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}>
                  {link.label}
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              )}
            </li>
          ))}
        </ul>
      </PageSection>

      <section id="message" className="page-gutter scroll-mt-6 py-4">
        <Container className="grid gap-10 bg-brand p-6 text-white sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:p-14">
          <div>
            <h2 className="display text-4xl md:text-5xl">Send us a message</h2>
            <p className="mt-4 text-lg text-shirt">
              Fill in your details and our admissions and student relations team will get back to you within 24 business hours.
            </p>
          </div>
          <InquiryForm general />
        </Container>
      </section>

      <section className="page-gutter py-12">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="bg-shirt p-6 sm:p-10">
            <h2 className="display text-3xl text-brand md:text-4xl">Plan your campus visit</h2>
            <p className="mt-3 text-slate-700">
              Prospective parents and students are welcome to tour our classrooms, labs and sports grounds and meet our academic leadership.
            </p>
            <dl className="mt-6 space-y-4">
              {campusVisit.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-slate-600">{label}</dt>
                  <dd className="font-semibold text-brand">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border border-slate-200 p-6 sm:p-10">
            <h2 className="display text-3xl text-brand md:text-4xl">Department contacts</h2>
            <ul className="mt-6 divide-y divide-slate-200">
              {departments.map(({ name, purpose, contact }) => (
                <li key={name} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-semibold text-brand">{name}</p>
                  <p className="text-sm text-slate-600">{purpose}</p>
                  <p className="mt-1">
                    {contact === 'phone' ? (
                      <a href={site.phone.href} className="font-medium text-accent hover:underline">{site.phone.label}</a>
                    ) : contact === 'email' ? (
                      <a href={`mailto:${site.email}`} className="break-all font-medium text-accent hover:underline">{site.email}</a>
                    ) : (
                      <span className="font-medium text-slate-800">{contact}</span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <PageSection title="Find our campus">
        <iframe
          src={mapEmbedUrl}
          title="Map showing the location of D.D.M Public School, Korba"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full border border-slate-200 sm:aspect-[16/7]"
        />
      </PageSection>

      <PageSection title="Frequently asked questions">
        <div className="max-w-3xl border-t-2 border-brand">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group border-b border-slate-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-brand [&::-webkit-details-marker]:hidden">
                {question}
                <Icon name="chevron" className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-slate-700">{answer}</p>
            </details>
          ))}
        </div>
      </PageSection>
      <div className="pb-8" />
    </>
  );
}
