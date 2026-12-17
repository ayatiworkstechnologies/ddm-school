'use client';

import Image, { type StaticImageData } from 'next/image';
import type { RefObject } from 'react';
import Icon from '@/components/ui/Icon';

type Props = {
  ref: RefObject<HTMLDialogElement | null>;
  id?: string;
  title: string;
  image: StaticImageData;
  imagePosition?: string;
  children: React.ReactNode;
};

/** Pop-up with a photo and message. Closes with the button, the Escape key, a link inside it or a click outside. */
export default function Popup({ ref, id, title, image, imagePosition = '', children }: Props) {
  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={title}
      tabIndex={-1}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target === event.currentTarget || target.closest('a')) event.currentTarget.close();
      }}
      className="popup m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto bg-white text-brand outline-none backdrop:bg-brand-deep/70"
    >
      {/* Sticky and without height, so it stays in the corner when a small screen has to scroll */}
      <form method="dialog" className="sticky top-0 z-10 flex h-0 justify-end">
        <button aria-label="Close" className="mr-3 mt-3 grid size-11 shrink-0 cursor-pointer place-items-center bg-white text-brand hover:text-accent">
          <Icon name="close" className="size-6" />
        </button>
      </form>
      <div className="grid md:grid-cols-2 short:grid-cols-2">
        <div className="relative h-44 md:h-auto md:min-h-[29rem] short:h-auto short:min-h-0">
          <Image src={image} alt="" fill sizes="(min-width: 768px) 700px, 100vw" className={`object-cover ${imagePosition}`} />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10 short:p-6 short:pr-16">
          <h2 className="display text-balance text-5xl md:text-6xl short:text-4xl">{title}</h2>
          {children}
        </div>
      </div>
    </dialog>
  );
}
