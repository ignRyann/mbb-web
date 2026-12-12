import type { Testimonial } from "../content/site";

export default function Quote({ t, large = false }: { t: Testimonial; large?: boolean }) {
  return (
    <figure className={`quote${large ? " quote--large" : ""}`}>
      <blockquote>
        {t.quote.map((q) => <p key={q}>{q}</p>)}
      </blockquote>
      <figcaption>
        <span className="quote-name">{t.name}</span>
        {t.title && <span className="quote-title">{t.title}</span>}
      </figcaption>
    </figure>
  );
}
