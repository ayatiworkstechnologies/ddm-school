'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import {
  galleryCategories,
  galleryPhotos,
  type GalleryCategorySlug,
  type GalleryEventSlug,
  type GalleryPhoto,
} from '@/data/gallery';

/** Most photos that fit on two facing pages: a large one on the left, up to six on the right */
const perSpread = 7;

type EventFilter = GalleryEventSlug | 'all';
type Spread = {
  category: GalleryCategorySlug;
  categoryName: string;
  event: EventFilter;
  title: string;
  note: string;
  photos: GalleryPhoto[];
  total: number;
};

/** Build facing pages for a given set of photos, splitting evenly when an album spans several spreads. */
function makeSpreads(
  category: GalleryCategorySlug,
  categoryName: string,
  event: EventFilter,
  title: string,
  note: string,
  photos: GalleryPhoto[],
): Spread[] {
  const pages = Math.max(Math.ceil(photos.length / perSpread), 1);
  const size = Math.ceil(photos.length / pages);
  return Array.from({ length: pages }, (_, page) => ({
    category,
    categoryName,
    event,
    title,
    note,
    total: photos.length,
    photos: photos.slice(page * size, (page + 1) * size),
  }));
}

/** Order categories so those with photos open first, keeping the configured order within each group. */
const orderedCategories = [...galleryCategories].sort(
  (a, b) =>
    Number(galleryPhotos.some((p) => p.category === b.slug)) -
    Number(galleryPhotos.some((p) => p.category === a.slug)),
);

/** Buttons of the large view */
const control = 'grid size-12 shrink-0 cursor-pointer place-items-center bg-white text-brand transition-colors hover:bg-gold';

/** Plain arrows at the foot of the pages */
const arrow =
  'grid size-11 cursor-pointer place-items-center text-brand transition-colors hover:text-accent disabled:cursor-default disabled:text-slate-300';

/** Every photo sits in a consistent 3:2 landscape frame. */
const pageShape = () => 'aspect-3/2';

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
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          className={`w-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none ${shape}`}
        />
      </span>
      <span className="mt-2.5 block leading-snug text-slate-700">
        <span className="font-semibold text-brand group-hover:text-accent">{photo.title}</span>
        {lead && <span className="block">{photo.caption}</span>}
      </span>
    </button>
  );
}

/** Format a day slug like 'day-1' as 'Day 1'. */
const formatDay = (day: string) =>
  day.replace(/^day-(\d+)$/, 'Day $1').replace(/-/g, ' ');

/** The school album as an open book: category tabs, event sub-albums, day filters, facing pages, and a large view of every photo. */
export default function PhotoAlbum() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategorySlug>(orderedCategories[0].slug);
  const [selectedEvent, setSelectedEvent] = useState<EventFilter>('all');
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [turn, setTurn] = useState({ page: 0, back: false, count: 0 });
  const [shown, setShown] = useState<GalleryPhoto | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touchStart = useRef(0);

  const activeCategory = orderedCategories.find((c) => c.slug === selectedCategory) ?? orderedCategories[0];
  const categoryPhotos = galleryPhotos.filter((photo) => photo.category === activeCategory.slug);
  const activeEvent = selectedEvent === 'all' ? null : activeCategory.events.find((e) => e.slug === selectedEvent) ?? null;

  const eventPhotos = activeEvent
    ? categoryPhotos.filter((photo) => photo.event === activeEvent.slug)
    : categoryPhotos;

  const availableDays = activeEvent
    ? [...new Set(eventPhotos.map((p) => p.day).filter((d): d is string => Boolean(d)))].sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true }),
      )
    : [];

  const activeDay = availableDays.includes(selectedDay) ? selectedDay : 'all';
  const activePhotos = activeDay === 'all'
    ? eventPhotos
    : eventPhotos.filter((photo) => photo.day === activeDay);

  const displayTitle = activeEvent
    ? activeDay === 'all'
      ? activeEvent.name
      : `${activeEvent.name} — ${formatDay(activeDay)}`
    : activeCategory.name;

  const spreads = makeSpreads(
    activeCategory.slug,
    activeCategory.name,
    activeEvent ? activeEvent.slug : 'all',
    displayTitle,
    activeEvent ? activeEvent.note : activeCategory.note,
    activePhotos,
  );

  const pageIndex = Math.min(turn.page, spreads.length - 1);
  const { categoryName, title, note, photos, total } = spreads[pageIndex];
  const [first, ...rest] = photos;

  const selectCategory = (slug: GalleryCategorySlug) => {
    if (slug === selectedCategory) return;
    setSelectedCategory(slug);
    setSelectedEvent('all');
    setSelectedDay('all');
    setTurn((prev) => ({ page: 0, back: false, count: prev.count + 1 }));
    if (tabs.current && tabs.current.getBoundingClientRect().top < 0) tabs.current.scrollIntoView();
  };

  const selectEvent = (event: EventFilter) => {
    if (event === selectedEvent) return;
    setSelectedEvent(event);
    setSelectedDay('all');
    setTurn((prev) => ({ page: 0, back: false, count: prev.count + 1 }));
  };

  const selectDay = (day: string) => {
    if (day === activeDay) return;
    setSelectedDay(day);
    setTurn((prev) => ({ page: 0, back: false, count: prev.count + 1 }));
  };

  const goTo = (nextPage: number) => {
    if (nextPage === pageIndex || !spreads[nextPage]) return;
    setTurn((prev) => ({ page: nextPage, back: nextPage < pageIndex, count: prev.count + 1 }));
    // Turning from the foot of a long page on a phone: start the new page from its top
    if (tabs.current && tabs.current.getBoundingClientRect().top < 0) tabs.current.scrollIntoView();
  };

  // Allow deep-linking straight to a category via /gallery?category=<slug>#album
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('category');
    if (!param) return;
    const match = orderedCategories.find((c) => c.slug === param);
    if (match) {
      setSelectedCategory(match.slug);
      setSelectedEvent('all');
      setSelectedDay('all');
    }
  }, []);

  // Keep the chosen category tab in view where the tabs scroll sideways
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && tab && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - 24, behavior: 'smooth' });
  }, [selectedCategory]);

  const position = shown ? activePhotos.indexOf(shown) : 0;
  const move = (step: number) => {
    if (!activePhotos.length) return;
    setShown(activePhotos[(position + step + activePhotos.length) % activePhotos.length]);
  };
  const open = (photo: GalleryPhoto) => {
    setShown(photo);
    dialog.current?.showModal();
  };

  return (
    <>
      <div ref={tabs} role="group" aria-label="Choose a gallery category" className="relative -mx-6 flex gap-7 overflow-x-auto px-6 [scrollbar-width:none] lg:mx-0 lg:px-0">
        {orderedCategories.map((category) => {
          const count = galleryPhotos.filter((p) => p.category === category.slug).length;
          const isSelected = category.slug === activeCategory.slug;
          return (
            <button
              key={category.slug}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectCategory(category.slug)}
              className={`min-h-12 shrink-0 cursor-pointer border-b-2 font-semibold whitespace-nowrap transition-colors ${
                isSelected ? 'border-accent text-brand' : 'border-transparent text-slate-600 hover:text-brand'
              }`}
            >
              {category.name}
              {count > 0 && (
                <span className="ml-2 text-xs font-medium text-slate-500 tabular-nums">({count})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Event sub-albums inside the chosen category */}
      <div role="group" aria-label={`${activeCategory.name} albums`} className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={selectedEvent === 'all'}
          onClick={() => selectEvent('all')}
          className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
            selectedEvent === 'all'
              ? 'border-brand bg-brand text-white'
              : 'border-brand/20 bg-white text-brand hover:border-brand'
          }`}
        >
          All
          <span className={`ml-1.5 tabular-nums ${selectedEvent === 'all' ? 'text-gold' : 'text-slate-500'}`}>
            {categoryPhotos.length}
          </span>
        </button>
        {activeCategory.events.map((event) => {
          const count = categoryPhotos.filter((p) => p.event === event.slug).length;
          const isSelected = selectedEvent === event.slug;
          return (
            <button
              key={event.slug}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectEvent(event.slug)}
              className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
                isSelected
                  ? 'border-brand bg-brand text-white'
                  : 'border-brand/20 bg-white text-brand hover:border-brand'
              }`}
            >
              {event.name}
              {count > 0 && (
                <span className={`ml-1.5 tabular-nums ${isSelected ? 'text-gold' : 'text-slate-500'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Optional day filter for multi-day events */}
      {activeEvent && availableDays.length > 0 && (
        <div role="group" aria-label={`${activeEvent.name} days`} className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeDay === 'all'}
            onClick={() => selectDay('all')}
            className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
              activeDay === 'all'
                ? 'border-accent bg-accent text-white'
                : 'border-brand/20 bg-white text-brand hover:border-accent'
            }`}
          >
            All Days
            <span className={`ml-1.5 tabular-nums ${activeDay === 'all' ? 'text-gold' : 'text-slate-500'}`}>
              {eventPhotos.length}
            </span>
          </button>
          {availableDays.map((day) => {
            const count = eventPhotos.filter((p) => p.day === day).length;
            const isSelected = activeDay === day;
            return (
              <button
                key={day}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectDay(day)}
                className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-accent bg-accent text-white'
                    : 'border-brand/20 bg-white text-brand hover:border-accent'
                }`}
              >
                {formatDay(day)}
                <span className={`ml-1.5 tabular-nums ${isSelected ? 'text-gold' : 'text-slate-500'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Two plain pages with a thin line for the fold */}
      <div className="relative mt-5 bg-white perspective-[120rem]">
        <div key={turn.count} className="grid lg:min-h-[38rem] lg:grid-cols-2">
          <div className="flex flex-col p-6 sm:p-10 xl:p-14 xl:pb-8">
            {activeEvent && (
              <p className="mb-2 text-xs font-semibold tracking-widest text-accent uppercase">{categoryName}</p>
            )}
            <h3 className="display text-5xl text-brand sm:text-6xl">{title}</h3>
            <p className="mt-3 mb-8 text-xl text-slate-700">{note}</p>
            <p role="status" className={total ? 'sr-only' : 'text-lg font-semibold text-accent'}>
              {total ? `${title}, ${total} photos` : 'Photos coming soon'}
            </p>
            {first && <Photo photo={first} index={0} lead shape="aspect-3/2" sizes="(min-width: 1024px) 560px, 90vw" className="mt-auto" onOpen={open} />}
          </div>
          <div className={`grid grid-cols-2 content-end items-start gap-x-5 gap-y-6 p-6 max-lg:pt-0 sm:p-10 lg:border-l lg:border-slate-200 xl:p-14 xl:pb-8 ${first ? '' : 'max-lg:hidden'}`}>
            {rest.map((photo, index) => {
              // An odd photo out opens the page at full width
              const wide = index === 0 && rest.length % 2 === 1;
              return (
                <Photo
                  key={photo.src}
                  photo={photo}
                  index={index + 1}
                  lead={rest.length === 1}
                  shape={pageShape()}
                  sizes={wide ? '(min-width: 1024px) 560px, 90vw' : '(min-width: 1024px) 270px, 45vw'}
                  className={wide ? 'col-span-2' : ''}
                  onOpen={open}
                />
              );
            })}
            {!first && (
              <div aria-hidden="true" className="col-span-2 flex aspect-3/2 flex-col items-center justify-center self-center border border-dashed border-brand/25 bg-shirt p-6 text-center">
                <p className="display text-3xl text-brand/70">{title}</p>
                <p className="mt-2 text-sm text-slate-600">Photos will appear here once added.</p>
              </div>
            )}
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
          <button type="button" aria-label="Previous page" disabled={pageIndex === 0} onClick={() => goTo(pageIndex - 1)} className={arrow}><Icon name="arrowLeft" /></button>
          <p className="text-slate-600 tabular-nums">{pageIndex + 1} of {spreads.length}</p>
          <button type="button" aria-label="Next page" disabled={pageIndex === spreads.length - 1} onClick={() => goTo(pageIndex + 1)} className={arrow}><Icon name="arrowRight" /></button>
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
          <figure className="mx-auto w-[min(100%,76rem,calc(72dvh*1.5))] max-w-full">
            <div className="aspect-3/2 w-full overflow-hidden bg-brand-deep">
              <Image
                key={shown.src}
                src={shown.src}
                alt={shown.alt}
                width={shown.width}
                height={shown.height}
                sizes="(min-width: 1280px) 1216px, 95vw"
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <figcaption aria-live="polite" className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
              <span className="min-w-0 flex-1 basis-60">
                <span className="display block text-4xl">{shown.title}</span>
                <span className="mt-1 block text-lg text-shirt">{shown.caption}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="mr-3 text-shirt tabular-nums">{position + 1} of {activePhotos.length}</span>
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
