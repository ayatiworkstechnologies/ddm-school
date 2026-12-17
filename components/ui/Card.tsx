import Link from 'next/link';

type Props = { title: string; text?: string; href?: string };

export default function Card({ title, text, href }: Props) {
  const content = (
    <>
      <h3 className="text-xl font-semibold">{title}</h3>
      {text && <p className="mt-3 text-slate-600">{text}</p>}
      {href && <p className="mt-4 text-brand">Explore <span aria-hidden="true">→</span></p>}
    </>
  );
  const style = 'block border border-slate-200 p-8';

  return href ? (
    <Link href={href} className={`${style} hover:bg-slate-50`}>{content}</Link>
  ) : (
    <div className={style}>{content}</div>
  );
}
