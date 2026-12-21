'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { galleryAlbums, galleryPhotos, type GalleryPhoto } from '@/data/gallery';

/** Most photos that fit on two facing pages: a large one on the left, up to six on the right */
const perSpread = 7;

type Spread = { album: string; note: string; photos: GalleryPhoto[]; total: number };

/** Two facing pages at a time. A big album runs over several spreads, filled evenly. */
const spreads: Spread[] = galleryAlbums
  .map(({ name, note }) => ({ album: name, note, photos: galleryPhotos.filter((photo) => photo.album === name) }))
  .sort((a, b) => Number(b.photos.length > 0) - Number(a.photos.length > 0))
  .flatMap(({ album, note, photos }) => {
    const pages = Math.max(Math.ceil(photos.length / perSpread), 1);
    const size = Math.ceil(photos.length / pages);
    return Array.from({ length: pages }, (_, page) => ({
      album, note, total: photos.length, photos: photos.slice(page * size, (page + 1) * size),
    }));
  });
const albums = [...new Map(spreads.map((spread) => [spread.album, spread])).values()];

/** Buttons of the large view */
const control = 'grid size-12 shrink-0 cursor-pointer place-items-center bg-white text-brand transition-colors hover:bg-gold';

/** Plain arrows at the foot of the pages */
const arrow =
  'grid size-11 cursor-pointer place-items-center text-brand transition-colors hover:text-accent disabled:cursor-default disabled:text-slate-300';

/** Fuller pages use flatter photos, so every spread fits on a laptop screen */
const pageShape = (count: number, wide: boolean) =>
  count > 4 ? (wide ? 'aspect-5/2' : 'aspect-2/1') : wide && count > 1 ? 'aspect-2/1' : 'aspect-3/2';

function Photo({ photo, index, shape, sizes, className = '', lead, onOpen }: {
  photo: GalleryPhoto; index: number; shape: string; sizes: string; className?: string; /** The main photo also shows its caption */ lead?: boolean; onOpen: (photo: GalleryPhoto) => void;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onOpen(photo)}
      style={{ '--i': index } as React.CSSProperties}
      className={`album-photo group block w-full cursor-pointer text-left ${className}`}
    >
      <span className="block overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          placeholder="blur"
          sizes={sizes}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none ${shape}`}
        />
      </span>
      <span className="mt-2.5 block leading-snug text-slate-700">
        <span className="font-semibold text-brand group-hover:text-accent">{photo.title}</span>
        {lead && <span className="block">{photo.caption}</span>}
      </span>
    </button>
  );
}

/** The school album as an open book: index tabs for the events, facing pages, and a large view of every photo. */
export default function PhotoAlbum() {
  const [turn, setTurn] = useState({ at: 0, back: false, count: 0 });
  const [shown, setShown] = useState<GalleryPhoto | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touchStart = useRef(0);

  const { album, note, photos, total } = spreads[turn.at];
  const [first, ...rest] = photos;
  const goTo = (at: number) => {
    if (at === turn.at || !spreads[at]) return;
    setTurn({ at, back: at < turn.at, count: turn.count + 1 });
    // Turning from the foot of a long page on a phone: start the new page from its top
    if (tabs.current && tabs.current.getBoundingClientRect().top < 0) tabs.current.scrollIntoView();
  };

  // Keep the chosen tab in view where the tabs scroll sideways
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && tab && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - 24, behavior: 'smooth' });
  }, [album]);

  const inAlbum = shown ? galleryPhotos.filter((photo) => photo.album === shown.album) : [];
  const position = shown ? inAlbum.indexOf(shown) : 0;
  const move = (step: number) => setShown(inAlbum[(position + step + inAlbum.length) % inAlbum.length]);
  const open = (photo: GalleryPhoto) => {
    setShown(photo);
    dialog.current?.showModal();
  };

  return (
    <>
      <div ref={tabs} role="group" aria-label="Choose an album" className="relative -mx-6 flex gap-7 overflow-x-auto px-6 [scrollbar-width:none] lg:mx-0 lg:px-0">
        {albums.map(({ album: name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === album}
            onClick={() => goTo(spreads.findIndex((spread) => spread.album === name))}
            className={`min-h-12 shrink-0 cursor-pointer border-b-2 font-semibold whitespace-nowrap transition-colors ${
              name === album ? 'border-accent text-brand' : 'border-transparent text-slate-600 hover:text-brand'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Two plain pages with a thin line for the fold */}
      <div className="relative mt-5 bg-white perspective-[120rem]">
        <div key={turn.count} className="grid lg:min-h-[38rem] lg:grid-cols-2">
          <div className="flex flex-col p-6 sm:p-10 xl:p-14 xl:pb-8">
            <h3 className="display text-5xl text-brand sm:text-6xl">{album}</h3>
            <p className="mt-3 mb-8 text-xl text-slate-700">{note}</p>
            <p role="status" className={total ? 'sr-only' : 'text-lg font-semibold text-accent'}>
              {total ? `${album}, ${total} photos` : 'Photos coming soon'}
            </p>
            {first && <Photo photo={first} index={0} lead shape="aspect-3/2" sizes="(min-width: 1024px) 560px, 90vw" className="mt-auto" onOpen={open} />}
          </div>
          <div className={`grid grid-cols-2 content-end items-start gap-x-5 gap-y-6 p-6 max-lg:pt-0 sm:p-10 lg:border-l lg:border-slate-200 xl:p-14 xl:pb-8 ${first ? '' : 'max-lg:hidden'}`}>
            {rest.map((photo, index) => {
              // An odd photo out opens the page at full width
              const wide = index === 0 && rest.length % 2 === 1;
              return (
                <Photo
                  key={photo.title}
                  photo={photo}
                  index={index + 1}
                  lead={rest.length === 1}
                  shape={pageShape(rest.length, wide)}
                  sizes={wide ? '(min-width: 1024px) 560px, 90vw' : '(min-width: 1024px) 270px, 45vw'}
                  className={wide ? 'col-span-2' : ''}
                  onOpen={open}
                />
              );
            })}
            {!first && <span aria-hidden="true" className="col-span-2 block aspect-3/2 self-center bg-shirt" />}
          </div>
        </div>
        {turn.count > 0 && (
          <div
            key={`leaf ${turn.count}`}
            aria-hidden="true"
            data-back={turn.back || undefined}
            className="album-leaf pointer-events-none absolute inset-y-0 left-1/2 w-1/2 origin-left bg-linear-to-r from-shirt to-white opacity-0 shadow-xl max-lg:hidden"
          />
        )}
        <div className="flex items-center justify-between border-t border-slate-200 px-3 py-2 sm:px-7 xl:px-11">
          <button type="button" aria-label="Previous page" disabled={turn.at === 0} onClick={() => goTo(turn.at - 1)} className={arrow}><Icon name="arrowLeft" /></button>
          <p className="text-slate-600 tabular-nums">{turn.at + 1} of {spreads.length}</p>
          <button type="button" aria-label="Next page" disabled={turn.at === spreads.length - 1} onClick={() => goTo(turn.at + 1)} className={arrow}><Icon name="arrowRight" /></button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo"
        onClose={() => setShown(null)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1);
        }}
        className="popup m-auto max-h-none w-full max-w-none bg-transparent p-4 text-white outline-none backdrop:bg-brand-deep/95 sm:p-8"
      >
        {shown && (
          <figure className="mx-auto w-fit max-w-full">
            <Image
              key={shown.title}
              src={shown.src}
              alt={shown.alt}
              placeholder="blur"
              sizes="100vw"
              style={{ maxWidth: `min(100%, ${shown.src.width}px, calc(72dvh * ${shown.src.width / shown.src.height}))` }}
              className="mx-auto h-auto w-[76rem]"
            />
            <figcaption aria-live="polite" className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
              <span className="min-w-0 flex-1 basis-60">
                <span className="display block text-4xl">{shown.title}</span>
                <span className="mt-1 block text-lg text-shirt">{shown.caption}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="mr-3 text-shirt tabular-nums">{position + 1} of {inAlbum.length}</span>
                <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={control}><Icon name="arrowLeft" /></button>
                <button type="button" aria-label="Next photo" onClick={() => move(1)} className={control}><Icon name="arrowRight" /></button>
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={control}><Icon name="close" /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
