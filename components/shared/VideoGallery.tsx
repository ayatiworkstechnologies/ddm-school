'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { galleryVideos, videoCategories, type GalleryVideo, type VideoCategorySlug } from '@/data/gallery';

const control = 'grid size-12 shrink-0 cursor-pointer place-items-center bg-white text-brand transition-colors hover:bg-gold';
const sliderArrow =
  'grid size-11 shrink-0 cursor-pointer place-items-center border border-brand/25 bg-white text-brand transition-colors hover:border-brand hover:bg-gold disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white';

const getYoutubeId = (url: string) =>
  url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1];

const categoryName = (slug: VideoCategorySlug) =>
  videoCategories.find((c) => c.slug === slug)?.name ?? slug;

const comingSoonSlots = [
  { label: 'Sports & Events', hint: 'Match highlights & Annual Sports Day' },
  { label: 'Cultural Moments', hint: 'Cultural programmes & school assemblies' },
  { label: 'Campus Highlights', hint: 'Activities, labs & student showcases' },
];

function VideoCard({
  video,
  index,
  onOpen,
  compact,
}: {
  video: GalleryVideo;
  index: number;
  onOpen: (video: GalleryVideo) => void;
  compact?: boolean;
}) {
  const isPortrait = video.orientation === 'portrait';
  const thumb = video.poster;

  return (
    <article
      style={{ '--i': index } as React.CSSProperties}
      className={`video-card-in group flex min-w-0 flex-col transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none ${
        compact ? 'w-[12.5rem] shrink-0 snap-start sm:w-[14rem] lg:w-[15rem]' : ''
      }`}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Play ${video.title}`}
        onClick={() => onOpen(video)}
        className={`relative block w-full cursor-pointer overflow-hidden bg-brand-deep text-left ${
          isPortrait ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {thumb ? (
          <Image
            src={thumb}
            alt={video.title}
            fill
            sizes={
              isPortrait
                ? '(min-width: 1024px) 240px, 200px'
                : '(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw'
            }
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : !getYoutubeId(video.url) ? (
          <video
            src={`${video.url}#t=0.5`}
            preload="metadata"
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-brand text-gold">
            <span className="display text-3xl text-white/80">DDM Video</span>
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-brand-deep/25 transition-colors group-hover:bg-brand-deep/10" />
        <span
          aria-hidden="true"
          className={`video-play-chip absolute inset-0 m-auto grid place-items-center bg-gold text-brand shadow-lg ${
            isPortrait ? 'size-12' : 'size-14'
          }`}
        >
          <Icon name="play" className={`translate-x-0.5 ${isPortrait ? 'size-5' : 'size-6'}`} />
        </span>
        {video.duration && (
          <span className="absolute right-3 bottom-3 bg-brand-deep/85 px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
            {video.duration}
          </span>
        )}
      </button>
      <p className="mt-3 text-xs font-semibold tracking-widest text-accent uppercase">
        {categoryName(video.category)}
      </p>
      <h4 className={`mt-1 font-semibold text-brand group-hover:text-accent ${isPortrait ? 'text-base leading-snug' : 'text-xl'}`}>
        {video.title}
      </h4>
      <p className={`mt-1 leading-relaxed text-slate-700 ${isPortrait ? 'line-clamp-2 text-sm' : ''}`}>
        {video.description}
      </p>
    </article>
  );
}

/** Video gallery with Landscape videos grid (16:9), School Reels slider (9:16), and popup playlist. */
export default function VideoGallery() {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategorySlug | 'all'>('all');
  const [playing, setPlaying] = useState<GalleryVideo | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reelsTrack = useRef<HTMLDivElement>(null);
  const [reelsAtStart, setReelsAtStart] = useState(true);
  const [reelsAtEnd, setReelsAtEnd] = useState(false);

  const usedCategories = videoCategories.filter((c) => galleryVideos.some((v) => v.category === c.slug));
  const visibleVideos =
    selectedCategory === 'all' ? galleryVideos : galleryVideos.filter((v) => v.category === selectedCategory);

  const landscapeVideos = visibleVideos.filter((v) => v.orientation === 'landscape');
  const portraitVideos = visibleVideos.filter((v) => v.orientation === 'portrait');

  const updateReelsBounds = () => {
    const el = reelsTrack.current;
    if (!el) return;
    setReelsAtStart(el.scrollLeft < 8);
    setReelsAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  useEffect(() => {
    updateReelsBounds();
    window.addEventListener('resize', updateReelsBounds);
    return () => window.removeEventListener('resize', updateReelsBounds);
  }, [selectedCategory, portraitVideos.length]);

  const scrollReels = (direction: -1 | 1) => {
    const el = reelsTrack.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(240, el.clientWidth * 0.7), behavior: 'smooth' });
  };

  const open = (video: GalleryVideo) => {
    setPlaying(video);
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  const playlist = visibleVideos;
  const activeIndex = playing ? playlist.findIndex((v) => v.url === playing.url) : -1;
  const otherVideos = playing ? playlist.filter((v) => v.url !== playing.url) : [];
  const stepVideo = (step: -1 | 1) => {
    if (!playlist.length || activeIndex === -1) return;
    setPlaying(playlist[(activeIndex + step + playlist.length) % playlist.length]);
  };

  if (galleryVideos.length === 0) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {comingSoonSlots.map(({ label, hint }) => (
          <div
            key={label}
            className="flex aspect-video flex-col items-center justify-center border border-dashed border-brand/25 bg-shirt p-6 text-center"
          >
            <span className="grid size-12 place-items-center bg-brand/10 text-brand">
              <Icon name="play" className="size-5 translate-x-0.5" />
            </span>
            <p className="display mt-4 text-2xl text-brand">{label}</p>
            <p className="mt-1 text-sm text-slate-600">{hint}</p>
            <p className="mt-3 text-xs font-semibold tracking-widest text-accent uppercase">Videos coming soon</p>
          </div>
        ))}
      </div>
    );
  }

  const youtubeId = playing ? getYoutubeId(playing.url) : undefined;
  const playingPortrait = playing?.orientation === 'portrait';

  return (
    <>
      {usedCategories.length > 1 && (
        <div role="group" aria-label="Filter videos by category" className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'border-brand bg-brand text-white'
                : 'border-brand/20 bg-white text-brand hover:border-brand'
            }`}
          >
            All
            <span className={`ml-1.5 tabular-nums ${selectedCategory === 'all' ? 'text-gold' : 'text-slate-500'}`}>
              {galleryVideos.length}
            </span>
          </button>
          {usedCategories.map((category) => {
            const count = galleryVideos.filter((v) => v.category === category.slug).length;
            const isSelected = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category.slug)}
                className={`min-h-11 min-w-11 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-brand bg-brand text-white'
                    : 'border-brand/20 bg-white text-brand hover:border-brand'
                }`}
              >
                {category.name}
                <span className={`ml-1.5 tabular-nums ${isSelected ? 'text-gold' : 'text-slate-500'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Landscape videos (16:9) */}
      {landscapeVideos.length > 0 && (
        <div key={`land-${selectedCategory}`} data-reveal="rise">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-brand/15 pb-3">
            <h3 className="display text-3xl text-brand sm:text-4xl">School Moments</h3>
            <span className="text-sm font-medium text-slate-500 tabular-nums">
              {landscapeVideos.length} {landscapeVideos.length === 1 ? 'video' : 'videos'}
            </span>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {landscapeVideos.map((video, index) => (
              <VideoCard key={video.url} video={video} index={index} onOpen={open} />
            ))}
          </div>
        </div>
      )}

      {/* Portrait slider (9:16) */}
      {portraitVideos.length > 0 && (
        <div key={`port-${selectedCategory}`} data-reveal="rise" className={landscapeVideos.length > 0 ? 'mt-14 pt-2' : ''}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-brand/15 pb-3">
            <div className="flex items-baseline gap-4">
              <h3 className="display text-3xl text-brand sm:text-4xl">School Moments</h3>
              <span className="text-sm font-medium text-slate-500 tabular-nums">
                {portraitVideos.length} {portraitVideos.length === 1 ? 'video' : 'videos'}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous reels"
                disabled={reelsAtStart}
                onClick={() => scrollReels(-1)}
                className={sliderArrow}
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                type="button"
                aria-label="Next reels"
                disabled={reelsAtEnd}
                onClick={() => scrollReels(1)}
                className={sliderArrow}
              >
                <Icon name="arrowRight" />
              </button>
            </div>
          </div>
          <div
            ref={reelsTrack}
            onScroll={updateReelsBounds}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none]"
          >
            {portraitVideos.map((video, index) => (
              <VideoCard key={video.url} video={video} index={index} onOpen={open} compact />
            ))}
          </div>
        </div>
      )}

      {/* Video player popup with other video tiles */}
      <dialog
        ref={dialog}
        aria-label={playing?.title ?? 'Video player'}
        onClose={() => setPlaying(null)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') stepVideo(1);
          if (event.key === 'ArrowLeft') stepVideo(-1);
        }}
        className="popup m-auto max-h-[calc(100dvh-1rem)] w-[min(76rem,calc(100%-1.5rem))] max-w-none overflow-y-auto bg-brand-deep text-white outline-none backdrop:bg-brand-deep/90"
      >
        {playing && (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 py-2 pr-2 pl-4 sm:pl-6">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                  {categoryName(playing.category)}
                </p>
                <h3 className="display truncate text-2xl sm:text-3xl">{playing.title}</h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden text-sm text-shirt tabular-nums sm:inline">
                  {activeIndex + 1} of {playlist.length}
                </span>
                <button type="button" aria-label="Previous video" onClick={() => stepVideo(-1)} className={control}>
                  <Icon name="arrowLeft" />
                </button>
                <button type="button" aria-label="Next video" onClick={() => stepVideo(1)} className={control}>
                  <Icon name="arrowRight" />
                </button>
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={control}>
                  <Icon name="close" className="size-6" />
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_20rem]">
              <div className="flex flex-col bg-black">
                <div className="flex flex-1 items-center justify-center bg-black">
                  {youtubeId ? (
                    <iframe
                      key={playing.url}
                      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                      title={playing.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className={playingPortrait ? 'aspect-[9/16] h-[65dvh] max-h-[42rem] w-auto' : 'aspect-video w-full'}
                    />
                  ) : (
                    <video
                      key={playing.url}
                      src={playing.url}
                      controls
                      autoPlay
                      playsInline
                      className={
                        playingPortrait
                          ? 'aspect-[9/16] h-[65dvh] max-h-[42rem] w-auto max-w-full bg-black object-contain'
                          : 'aspect-video w-full bg-black object-contain'
                      }
                    />
                  )}
                </div>
                <p className="border-t border-white/10 bg-brand-deep p-4 text-base leading-relaxed text-shirt sm:px-6">
                  {playing.description}
                </p>
              </div>

              {/* Other video tiles inside the popup */}
              <aside className="flex flex-col border-t border-white/10 bg-brand/60 lg:max-h-[78dvh] lg:border-t-0 lg:border-l">
                <p className="border-b border-white/10 px-4 py-3 text-xs font-semibold tracking-widest text-gold uppercase">
                  More videos ({otherVideos.length})
                </p>
                <div className="flex gap-3 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto">
                  {otherVideos.map((video) => (
                    <button
                      key={video.url}
                      type="button"
                      onClick={() => open(video)}
                      className="group flex w-[13rem] shrink-0 cursor-pointer items-start gap-3 bg-white/5 p-2 text-left transition-colors hover:bg-white/15 lg:w-full"
                    >
                      <span
                        className={`relative shrink-0 overflow-hidden bg-black ${
                          video.orientation === 'portrait' ? 'aspect-[9/16] w-12' : 'aspect-video w-20'
                        }`}
                      >
                        {!getYoutubeId(video.url) && (
                          <video
                            src={`${video.url}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 m-auto grid size-6 place-items-center bg-gold/90 text-brand"
                        >
                          <Icon name="play" className="size-3 translate-x-0.5" />
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-semibold tracking-wider text-gold uppercase">
                          {categoryName(video.category)}
                        </span>
                        <span className="mt-0.5 block line-clamp-2 text-sm font-semibold leading-snug text-white group-hover:text-gold">
                          {video.title}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
