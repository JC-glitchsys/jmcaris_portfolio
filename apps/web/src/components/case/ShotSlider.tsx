import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePrefersReducedMotion } from "../sumi/hooks";

export default function ShotSlider({ images, label }: { images: string[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: ((n + images.length) % images.length) * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => go(index + 1), 3500);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced]);

  return (
    <div
      className="shots"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="relative">
        <div ref={track} className="shots-track" tabIndex={0} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {images.map((src, i) => (
            <img key={src} src={src} alt={`${label}, screen ${i + 1} of ${images.length}`} loading={i ? "lazy" : "eager"} />
          ))}
        </div>
        <span className="shots-count" aria-hidden="true">{index + 1}/{images.length}</span>
        <button type="button" className="shots-arrow left-2" onClick={() => go(index - 1)} aria-label="Previous screen"><ChevronLeft className="size-4" /></button>
        <button type="button" className="shots-arrow right-2" onClick={() => go(index + 1)} aria-label="Next screen"><ChevronRight className="size-4" /></button>
      </div>
      <div className="mt-2 flex justify-center">
        {images.map((src, i) => (
          <button key={src} type="button" className="shots-dot" aria-current={i === index} aria-label={`Show screen ${i + 1}`} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  );
}
