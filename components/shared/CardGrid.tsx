import Card from '@/components/ui/Card';
import type { NavLink } from '@/types';

export default function CardGrid({ links }: { links: NavLink[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => <Card key={link.href} title={link.label} href={link.href} />)}
    </div>
  );
}
