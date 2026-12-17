import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import ButtonLink from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" intro="This page may have moved, or the address may be mistyped." />
      <PageSection title="Find your way">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </PageSection>
    </>
  );
}
