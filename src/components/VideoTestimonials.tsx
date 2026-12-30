import { useCallback, useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';

export type VideoStory = {
  src: string;
  /** Business or person. Without it, the designation leads the panel. */
  name?: string;
  brand: string;
  /** Role / designation shown in the feedback panel. */
  designation?: string;
  quote?: string;
  logo?: string;
  poster?: string;
  /** Default portrait (9:16 reels). Use landscape for horizontal clips. */
  orientation?: 'portrait' | 'landscape';
};

function VideoStoryCard({
  story,
  active,
  onPlay,
}: {
  story: VideoStory;
  active: boolean;
  onPlay: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantPlayRef = useRef(false);
  const activeRef = useRef(active);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const isLandscape = story.orientation === 'landscape';

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Don't pause while this card is active — scroll-to-center can
        // briefly drop intersection below threshold (esp. the first clip).
        if (!entry.isIntersecting && !activeRef.current && !wantPlayRef.current) {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.2, rootMargin: '40px 0px' },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (!active && playing) {
      wantPlayRef.current = false;
      videoRef.current?.pause();
      setPlaying(false);
    }
  }, [active, playing]);

  useEffect(() => {
    const onForeignPlay = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== story.src && videoRef.current) {
        wantPlayRef.current = false;
        videoRef.current.pause();
        setPlaying(false);
      }
    };
    window.addEventListener('video-testimonial-play', onForeignPlay);
    return () => window.removeEventListener('video-testimonial-play', onForeignPlay);
  }, [story.src]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      wantPlayRef.current = false;
      video.pause();
      setPlaying(false);
      return;
    }

    wantPlayRef.current = true;
    onPlay();
    window.dispatchEvent(new CustomEvent('video-testimonial-play', { detail: story.src }));

    // Autoplay policies + scroll-to-center: keep muted for a reliable start.
    video.muted = true;
    setMuted(true);

    const start = async () => {
      try {
        if (video.readyState < 2) {
          video.load();
          await new Promise<void>((resolve) => {
            const done = () => {
              video.removeEventListener('loadeddata', done);
              resolve();
            };
            video.addEventListener('loadeddata', done);
          });
        }
        await video.play();
        if (wantPlayRef.current) setPlaying(true);
      } catch {
        // Retry once after layout/scroll settles (common on the first slide).
        await new Promise((r) => setTimeout(r, 280));
        if (!wantPlayRef.current) return;
        try {
          video.muted = true;
          await video.play();
          if (wantPlayRef.current) setPlaying(true);
        } catch {
          wantPlayRef.current = false;
          setPlaying(false);
        }
      }
    };

    void start();
  };

  return (
    <article
      className={`flex h-full flex-col transition duration-500 ease-out ${
        active ? 'scale-100 opacity-100' : 'scale-[0.94] opacity-50'
      }`}
    >
      <div className="relative overflow-hidden rounded-[1.35rem] bg-[#0c0c0c] shadow-[0_18px_40px_rgba(23,23,23,0.14)] ring-1 ring-black/10">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${playing ? 'Pause' : 'Play'} ${story.name ?? story.brand}`}
          className="relative block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] focus-visible:ring-inset"
        >
          <div className={isLandscape ? 'aspect-[16/10] w-full' : 'aspect-[9/16] w-full'}>
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={asset(story.src)}
              poster={story.poster ? asset(story.poster) : undefined}
              playsInline
              preload={story.poster ? 'none' : 'metadata'}
              muted={muted}
              loop
              onEnded={() => setPlaying(false)}
            />
          </div>

          {!playing ? (
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10">
              <span
                className={`flex items-center justify-center rounded-full bg-white/95 text-[#171717] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition duration-300 ${
                  active ? 'h-12 w-12' : 'h-10 w-10'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-0.5">
                  <path d="M8 5.5v13l11-6.5L8 5.5z" />
                </svg>
              </span>
            </span>
          ) : null}
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="absolute right-2.5 top-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md ring-1 ring-white/20 transition hover:bg-black/50"
        >
          {muted ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 9l-6 6M16 9l6 6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </article>
  );
}

function FeedbackPanel({ story, index, total }: { story: VideoStory; index: number; total: number }) {
  return (
    <div
      key={story.src}
      className="flex h-full flex-col justify-center animate-[fadeRise_420ms_ease-out]"
      aria-live="polite"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF641F]">
        Client voice
        <span className="ml-2 font-medium tracking-[0.08em] text-slate-400">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </p>

      <blockquote className="mt-5">
        <p className="font-serif text-[clamp(1.25rem,2.4vw,1.65rem)] leading-[1.45] tracking-[-0.015em] text-[#171717]">
          <span className="text-[#FF641F]">“</span>
          {story.quote ??
            'A connected system for jewellery operations — without settling for off-the-shelf software.'}
          <span className="text-[#FF641F]">”</span>
        </p>
      </blockquote>

      <div className="mt-8 flex items-center gap-4 border-t border-[#171717]/[0.08] pt-6">
        {story.logo ? (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-[#171717]/[0.08] shadow-sm">
            <img
              src={asset(story.logo)}
              alt=""
              className="h-10 w-10 object-contain"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E8] text-[18px] font-semibold text-[#FF641F]">
            {(story.name ?? story.brand).charAt(0)}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold tracking-[-0.01em] text-[#171717]">
            {story.name ?? story.designation ?? story.brand}
          </p>
          {story.name && story.designation ? (
            <p className="mt-0.5 truncate text-[13px] text-slate-600">{story.designation}</p>
          ) : null}
          <p className="mt-0.5 truncate text-[12px] text-slate-500">{story.brand}</p>
        </div>
      </div>
    </div>
  );
}

export default function VideoTestimonials({ stories }: { stories: VideoStory[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  /** Clip picked by button, dot or play; holds until the visitor scrolls by hand. */
  const pickedRef = useRef<number | null>(null);
  const canPrev = active > 0;
  const canNext = active < stories.length - 1;

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || pickedRef.current !== null) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const slides = Array.from(el.children) as HTMLElement[];
    if (!slides.length) return;
    // The first and last clips can't reach the centre on wider screens.
    if (scrollLeft <= 12) {
      setActive(0);
      return;
    }
    if (scrollLeft + clientWidth >= scrollWidth - 12) {
      setActive(slides.length - 1);
      return;
    }
    const mid = scrollLeft + clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const center = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const release = () => {
      pickedRef.current = null;
    };
    const releaseOn = ['wheel', 'touchstart', 'pointerdown', 'focusin'] as const;
    syncScrollState();
    releaseOn.forEach((type) => el.addEventListener(type, release, { passive: true }));
    el.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState);
    return () => {
      releaseOn.forEach((type) => el.removeEventListener(type, release));
      el.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [syncScrollState, stories.length]);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    const slide = el?.children[index] as HTMLElement | undefined;
    if (!el || !slide) return;
    pickedRef.current = index;
    setActive(index);
    const left = Math.max(0, slide.offsetLeft - Math.max(0, (el.clientWidth - slide.offsetWidth) / 2));
    // Skip no-op scrolls — smooth-scrolling the first clip into place was
    // racing play() and pausing via IntersectionObserver.
    if (Math.abs(el.scrollLeft - left) < 4) return;
    el.scrollTo({ left, behavior: 'smooth' });
  }, []);

  const step = useCallback(
    (dir: -1 | 1) => {
      scrollToIndex(Math.min(stories.length - 1, Math.max(0, active + dir)));
    },
    [active, scrollToIndex, stories.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const activeStory = stories[active] ?? stories[0];

  return (
    <div className="relative mx-auto w-full max-w-[1120px]">
      <style>{`
        @keyframes fadeRise {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16">
        {/* Left — feedback for the active / playing video */}
        <div className="order-2 lg:order-1 lg:pr-2">
          {activeStory ? (
            <FeedbackPanel story={activeStory} index={active} total={stories.length} />
          ) : null}

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/[0.1] bg-white text-[#171717] shadow-sm transition enabled:hover:border-[#171717]/[0.18] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel pages">
              {stories.map((story, i) => (
                <button
                  key={story.src}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => scrollToIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active === i ? 'w-5 bg-[#FF641F]' : 'w-1.5 bg-[#171717]/[0.16] hover:bg-[#171717]/[0.28]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/[0.1] bg-white text-[#171717] shadow-sm transition enabled:hover:border-[#171717]/[0.18] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right — video carousel */}
        <div className="relative order-1 lg:order-2">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F7F7F5] to-transparent sm:w-14"
          />

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 pt-1 pr-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Video testimonials carousel"
          >
            {stories.map((story, i) => (
              <div
                key={story.src}
                className={
                  story.orientation === 'landscape'
                    ? 'w-[min(72vw,300px)] shrink-0 snap-center sm:w-[320px]'
                    : 'w-[min(52vw,200px)] shrink-0 snap-center sm:w-[220px]'
                }
              >
                <VideoStoryCard
                  story={story}
                  active={active === i}
                  onPlay={() => scrollToIndex(i)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
