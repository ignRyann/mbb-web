import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; area?: string };

export default function Gallery({ photos }: { photos: readonly Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + photos.length) % photos.length),
    [photos.length]
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [step]);

  const current = photos[index];

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.src} className={p.area ? `g-${p.area}` : undefined}>
            <button type="button" onClick={() => open(i)} aria-label={`View larger: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <img src={current.src} alt={current.alt} />
        <p className="lightbox-count">{index + 1} of {photos.length}</p>
        <button type="button" className="lightbox-btn lightbox-close" onClick={() => dialog.current?.close()} aria-label="Close photo viewer">×</button>
        <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label="Previous photo">‹</button>
        <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label="Next photo">›</button>
      </dialog>
    </>
  );
}
