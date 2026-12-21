'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { tourStops, virtualTourVideo } from '@/data/gallery';
import { openOnce, openPopup } from '@/lib/popup';

const key = 'school-tour';
const control = 'grid size-12 shrink-0 cursor-pointer place-items-center bg-white text-brand transition-colors hover:bg-gold';

/** Video id from any usual YouTube link: watch, share, shorts, live or embed */
const youtubeId = virtualTourVideo.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1];

/** Starts without sound, because browsers block videos that start by themselves with sound. */
function TourVideo() {
  return youtubeId ? (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&rel=0`}
      title="Tour of D.D.M Public School"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      className="aspect-video w-full"
    />
  ) : (
    <video src={virtualTourVideo} controls autoPlay muted playsInline className="aspect-video w-full" />
  );
}

/** Stands in for the video: the school's photos, one after another. With reduced motion it moves on only by button. */
function PhotoTour() {
  const [stop, setStop] = useState(0);
  const [paused, setPaused] = useState(false);
  const { src, title, text, alt } = tourStops[stop];
  const last = stop === tourStops.length - 1;
  const move = (step: number) => setStop((index) => Math.min(Math.max(index + step, 0), tourStops.length - 1));

  return (
    <div data-paused={paused || undefined}>
      <div className="relative aspect-4/3 overflow-hidden sm:aspect-video">
        <Image key={title} src={src} alt={alt} fill placeholder="blur" sizes="(min-width: 1088px) 1024px, 100vw" className="tour-photo object-cover" />
        {/* Fetches the next photo early, so the tour does not wait for it */}
        {!last && <Image src={tourStops[stop + 1].src} alt="" fill loading="eager" sizes="(min-width: 1088px) 1024px, 100vw" className="invisible" />}
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-deep to-transparent p-5 pt-20 sm:p-8 sm:pt-28">
          <p aria-live="polite">
            <span className="display block text-4xl sm:text-6xl">{title}</span>
            <span className="text-lg sm:text-xl">{text}</span>
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-1 bg-brand-deep pt-1">
        {tourStops.map(({ title: name }, index) => (
          <span key={name} className="h-1.5 flex-1 bg-white/25">
            {index <= stop && (
              <span
                key={index === stop ? 'now' : 'done'}
                onAnimationEnd={() => move(1)}
                className={`block h-full bg-gold ${index === stop ? 'tour-bar' : ''}`}
              />
            )}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 bg-brand-deep p-4 sm:px-8">
        <Link href="/contact-us" className="inline-flex min-h-11 items-center font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
          Plan a real visit
        </Link>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous stop" disabled={stop === 0} onClick={() => move(-1)} className={`${control} disabled:cursor-default disabled:opacity-40`}><Icon name="arrowLeft" /></button>
          {last ? (
            <button type="button" onClick={() => setStop(0)} className={`${control} w-auto px-4 font-semibold`}>Play again</button>
          ) : (
            <button type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)} className={control}><Icon name={paused ? 'play' : 'pause'} /></button>
          )}
          <button type="button" aria-label="Next stop" disabled={last} onClick={() => move(1)} className={`${control} disabled:cursor-default disabled:opacity-40`}><Icon name="arrowRight" /></button>
        </div>
      </div>
    </div>
  );
}

/**
 * Button and pop-up for the school tour. The pop-up also opens by itself, once per page load,
 * when the visitor scrolls to the section whose id is `openAt`. Closing it stops the tour.
 */
export default function SchoolTour({ openAt }: { openAt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const section = document.getElementById(openAt);
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !openOnce(dialog.current, key)) return;
        if (dialog.current?.open) setOpen(true);
        observer.disconnect();
      },
      // Waits until the section has come well into view
      { rootMargin: '0px 0px -45% 0px' },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [openAt]);

  const play = () => {
    if (!dialog.current) return;
    openOnce(dialog.current, key);
    if (!dialog.current.open) openPopup(dialog.current);
    setOpen(true);
  };

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={play} className="btn btn-primary">Play the school tour</button>
      <dialog
        ref={dialog}
        aria-label="School tour"
        tabIndex={-1}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.closest('a')) event.currentTarget.close();
        }}
        className="popup m-auto max-h-[calc(100dvh-1rem)] w-[min(64rem,calc(100%-1.5rem),calc((100dvh-13rem)*16/9))] min-w-[min(20rem,calc(100%-1.5rem))] max-w-none overflow-y-auto bg-brand-deep text-white outline-none backdrop:bg-brand-deep/85 max-sm:w-[calc(100%-1.5rem)]"
      >
        <div className="flex items-center justify-between gap-4 pl-4 sm:pl-8">
          <h2 className="display text-3xl">School tour</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={control}><Icon name="close" className="size-6" /></button>
        </div>
        {open && (virtualTourVideo ? <TourVideo /> : <PhotoTour />)}
      </dialog>
    </>
  );
}
