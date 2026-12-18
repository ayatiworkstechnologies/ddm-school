import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';

/** Closing prompt at the foot of an inner page: points families to Admissions and Contact. */
export default function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="page-gutter pb-16">
      <Container>
        <div className="flex flex-col gap-6 border-l-4 border-accent bg-shirt p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="display text-3xl text-brand md:text-4xl">{title}</h2>
            <p className="mt-2 max-w-xl text-slate-700">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/admissions">Admissions</ButtonLink>
            <ButtonLink href="/contact-us" variant="outline">Contact the school</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
