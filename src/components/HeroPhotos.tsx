import { useEffect, useState } from "react";
import { asset } from "../asset";

const photos = [
  {
    src: asset("images/bout.jpg"),
    alt: "Boxer in the red corner throwing a jab during an amateur bout",
    position: "30% center",
  },
  {
    src: asset("images/win-red-corner.jpg"),
    alt: "Red corner boxer with his hand raised by the referee after a win",
    position: "center 25%",
  },
];

const INTERVAL_MS = 6000;

/** Home hero photo: cross-fades between photos. Pausable; stays still for reduced-motion users. */
export default function HeroPhotos() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % photos.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="bill-photo">
      {photos.map((p, i) => (
        <img
          key={p.src}
          src={p.src}
          alt={i === index ? p.alt : ""}
          aria-hidden={i !== index}
          className={i === index ? "is-active" : undefined}
          style={{ objectPosition: p.position }}
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}
      <button
        type="button"
        className="bill-photo-toggle"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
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
  );
}
