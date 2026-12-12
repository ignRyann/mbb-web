import { useEffect, useState } from "react";
import type { Testimonial } from "../content/site";
import Quote from "./Quote";

const INTERVAL_MS = 9000;

/**
 * Shows one testimonial at a time and rotates through them.
 * Has a pause button, pauses while a keyboard user is inside it, and stays still for
 * reduced-motion users. Clicking next/previous/a dot restarts the timer.
 * All quotes share one grid cell, so the height never jumps between slides.
 */
export default function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [keyboardInside, setKeyboardInside] = useState(false);

  const rotating = !paused && !keyboardInside;

  useEffect(() => {
    if (!rotating || items.length < 2) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % items.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [rotating, items.length, index]); // index: manual navigation restarts the timer

  const go = (i: number) => setIndex((i + items.length) % items.length);

  const hasPhotos = items.some((t) => t.photo);

  // one quote: nothing to rotate, so no arrows or circles
  if (items.length < 2) {
    return items[0] ? <Quote t={items[0]} large /> : null;
  }

  return (
    <div
      className={`carousel${hasPhotos ? " carousel--photos" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onFocus={(e) => {
        // only keyboard focus pauses; a mouse click on a control shouldn't
        if (e.target.matches(":focus-visible")) setKeyboardInside(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setKeyboardInside(false);
      }}
    >
      {hasPhotos && (
        <div className="carousel-photo">
          {items.map((t, i) =>
            t.photo ? (
              <img
                key={t.name}
                src={t.photo.src}
                alt={i === index ? t.photo.alt : ""}
                aria-hidden={i !== index}
                className={i === index ? "is-active" : undefined}
                style={t.photo.position ? { objectPosition: t.photo.position } : undefined}
                loading="lazy"
              />
            ) : null
          )}
        </div>
      )}

      <button type="button" className="carousel-arrow carousel-prev" onClick={() => go(index - 1)} aria-label="Previous testimonial">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 3.5 6 10l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
      </button>

      <div className="carousel-slides" aria-live={rotating ? "off" : "polite"}>
        {items.map((t, i) => (
          <div
            key={t.name}
            className={`carousel-slide${i === index ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <Quote t={t} large />
          </div>
        ))}
      </div>

      <button type="button" className="carousel-arrow carousel-next" onClick={() => go(index + 1)} aria-label="Next testimonial">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 3.5 14 10l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
      </button>

      <div className="carousel-nav">
        {items.map((t, i) => (
          <button
            key={t.name}
            type="button"
            className="carousel-dot"
            aria-label={`Show testimonial from ${t.name}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
        <button
          type="button"
          className="carousel-pause"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
        >
          <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
            {paused ? (
              <path d="M3 1.5v11l9-5.5z" />
            ) : (
              <>
                <rect x="2.5" y="1.5" width="3" height="11" />
                <rect x="8.5" y="1.5" width="3" height="11" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
