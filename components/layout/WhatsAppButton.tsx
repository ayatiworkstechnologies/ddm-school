import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';

const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

/** Round floating WhatsApp button anchored bottom-right, stacked above BackToTop so they never overlap. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-20 z-30 inline-flex h-12 min-w-12 items-center justify-center rounded-full bg-[#25D366] px-3 text-white shadow-lg shadow-brand-deep/25 transition-colors hover:bg-[#1ebe5d] md:right-6 md:bottom-22"
    >
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:mr-2.5 group-hover:max-w-44 max-sm:hidden">
        Chat on WhatsApp
      </span>
      <Icon name="whatsapp" className="size-6 shrink-0" />
    </a>
  );
}
