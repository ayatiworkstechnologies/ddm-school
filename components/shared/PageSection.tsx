import Container from '@/components/ui/Container';

export default function PageSection({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="page-gutter py-12">
      <Container>
        {title && <h2 className="display mb-6 text-4xl md:text-5xl">{title}</h2>}
        {children}
      </Container>
    </section>
  );
}
