"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const SLIDE_MS = 3200;

type ProjectSlideCardProps = {
  id?: string;
  title: string;
  href: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  images: readonly string[];
  index?: number;
};

export function ProjectSlideCard({
  id,
  title,
  href,
  dates,
  description,
  technologies,
  images,
  index = 0,
}: ProjectSlideCardProps) {
  const slides = images.filter(Boolean);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const current = slides[active] ?? "";

  function showSlide(nextIndex: number) {
    if (slides.length < 2) {
      return;
    }
    setActive((nextIndex + slides.length) % slides.length);
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || paused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActive((currentIndex) => (currentIndex + 1) % slides.length);
    }, SLIDE_MS);

    return () => window.clearInterval(intervalId);
  }, [paused, slides.length]);

  return (
    <motion.article
      id={id}
      className="group relative scroll-mt-8 overflow-hidden rounded-2xl bg-neutral-950 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-2/1 w-full overflow-hidden sm:aspect-[2.15/1]">
        {current ? (
          <AnimatePresence initial={false}>
            <motion.img
              key={current}
              src={encodeURI(current)}
              alt={`${title} screenshot ${active + 1} of ${slides.length}`}
              className="absolute inset-0 h-full w-full object-cover object-top"
              initial={reduceMotion ? false : { opacity: 0, x: 72, scale: 1.04 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -72, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.16),transparent_42%),linear-gradient(150deg,#161616,#2c2c2c)]" />
        )}
        <div className="pointer-events-none absolute inset-0 z-1 bg-linear-to-t from-black/80 via-black/25 to-black/10" />
        {slides.length > 1 && !paused && (
          <motion.span
            key={`progress-${active}`}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 h-0.5 bg-white"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: reduceMotion ? 0 : SLIDE_MS / 1000, ease: "linear" }}
          />
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          className="absolute inset-0 z-10 focus-visible:outline-none"
        />
        <span className="pointer-events-none absolute top-4 right-4 z-20 flex size-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
        {slides.length > 1 && (
          <>
            <button
              type="button"
              aria-label={`Previous ${title} image`}
              onClick={() => showSlide(active - 1)}
              className="absolute top-1/2 left-4 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-xl bg-neutral-600/85 text-white shadow-sm backdrop-blur-sm transition hover:bg-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <div className="absolute top-1/2 right-4 z-20 flex -translate-y-1/2 flex-col gap-2">
              <button
                type="button"
                aria-pressed={paused}
                aria-label={paused ? `Play ${title} slideshow` : `Pause ${title} slideshow`}
                onClick={() => setPaused((value) => !value)}
                className="flex size-11 items-center justify-center rounded-xl bg-neutral-600/85 text-white shadow-sm backdrop-blur-sm transition hover:bg-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
              <button
                type="button"
                aria-label={`Next ${title} image`}
                onClick={() => showSlide(active + 1)}
                className="flex size-11 items-center justify-center rounded-xl bg-neutral-600/85 text-white shadow-sm backdrop-blur-sm transition hover:bg-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </>
        )}
        {slides.length > 1 && (
          <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5">
            {slides.map((src, slideIndex) => (
              <button
                key={src}
                type="button"
                aria-label={`Show ${title} image ${slideIndex + 1} of ${slides.length}`}
                aria-current={slideIndex === active}
                onClick={() => setActive(slideIndex)}
                className={cn(
                  "h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  slideIndex === active ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
                )}
              />
            ))}
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1.5 p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-white sm:text-2xl">
              {title}
            </h3>
            <span className="shrink-0 text-xs tabular-nums text-white/60">{dates}</span>
          </div>
          <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-white/75">
            {description}
          </p>
          <p className="text-xs text-white/55">{technologies.slice(0, 4).join(" · ")}</p>
        </div>
      </div>
    </motion.article>
  );
}
