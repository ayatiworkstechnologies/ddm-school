import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact Us' };

export default function ContactUsPage() {
  return (
    <>
      <PageHero title="Contact Us" intro="Get in touch with the campus office." />
      <PageSection title="Campus office">
        <dl className="grid gap-6 md:grid-cols-3">
          <div>
            <dt className="font-semibold">Address</dt>
            <dd className="mt-2 text-slate-600">{site.address}</dd>
          </div>
          <div>
            <dt className="font-semibold">Email</dt>
            <dd className="mt-2 break-all text-brand underline">
              <a className="tap" href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Office hours</dt>
            <dd className="mt-2 text-slate-600">{site.hours}</dd>
          </div>
        </dl>
      </PageSection>
    </>
  );
}
