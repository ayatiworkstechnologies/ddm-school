import Link from 'next/link';

const variants = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  /** Outline for navy backgrounds */
  light: 'btn-light',
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export default function ButtonLink({ href, children, variant = 'primary', className = '' }: Props) {
  return <Link href={href} className={`btn ${variants[variant]} ${className}`}>{children}</Link>;
}
