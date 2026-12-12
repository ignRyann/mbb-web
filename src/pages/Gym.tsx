import { site } from "../content/site";
import { about, features, gallery, plans, services, testimonials } from "../content/gym";
import { PlanGrid } from "../components/PlanCard";
import Gallery from "../components/Gallery";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ContactForm from "../components/ContactForm";
import { asset } from "../asset";

export default function Gym() {
  return (
    <div className="corner-red">
      <header className="page-hero">
        <div className="wrap page-hero-grid">
          <div className="page-hero-text">
            <p className="page-hero-label">The Gym, {site.location}</p>
            <h1 className="h-page">Welcome to Miah Brothers Boxing</h1>
            <p className="page-lede">{about[0]}</p>
            <div className="btn-row">
              <a className="btn btn--black" href={site.bookNow} target="_blank" rel="noreferrer">Book your free first session</a>
              <a className="btn btn--outline-light" href="#prices">See prices</a>
            </div>
          </div>
          <img className="page-hero-img" src={asset("images/gym-ring.jpg")} alt="Padwork in the ring at the MBB gym" width="1231" height="1280" />
        </div>
      </header>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap split">
          <div>
            <h2 id="about-title" className="h-section">About our company</h2>
            <div className="prose">
              {about.slice(1).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className="photo-pair">
            <img src={asset("images/coaches.jpg")} alt="Two of the Miah brothers in MBB training tops" loading="lazy" />
            <img src={asset("images/win-red-corner.jpg")} alt="MBB boxer with his hand raised after a win" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="free-title">
        <div className="wrap band-inner">
          <img className="band-logo" src={asset("images/logo-boxing-fitness.jpg")} alt="" width="1519" height="1518" loading="lazy" />
          <div>
            <h2 id="free-title" className="h-band">Get your first session free</h2>
            <p>For details on our pricing, offers and discounts, visit our booking page.</p>
          </div>
          <a className="btn btn--red" href={site.bookNow} target="_blank" rel="noreferrer">Book now</a>
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <div className="wrap">
          <h2 id="features-title" className="h-section">Why train at MBB</h2>
          <div className="features">
            {features.map((f) => (
              <article key={f.kicker} className="feature">
                <h3>{f.kicker}</h3>
                <p className="feature-sub">{f.title}</p>
                {f.body.map((b) => <p key={b}>{b}</p>)}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="services-title" className="h-section">Services</h2>
            <p>Visit our <a href={site.bookingPage} target="_blank" rel="noreferrer">booking page</a> for pricing and additional information.</p>
          </div>
          <div className="services">
            {services.map((s) => (
              <article key={s.name} className="service">
                <div className="service-img"><img src={s.image} alt={s.imageAlt} loading="lazy" /></div>
                <div className="service-body">
                  <h3>{s.name}</h3>
                  <p className="feature-sub">{s.tagline}</p>
                  {s.body.map((b) => <p key={b}>{b}</p>)}
                  {s.includes && (
                    <>
                      <p className="service-includes-label">Sessions include</p>
                      <ul className="tags">
                        {s.includes.map((i) => <li key={i}>{i}</li>)}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className="h-section">Gallery</h2>
          <Gallery photos={gallery} />
        </div>
      </section>

      <section id="prices" className="section section--grey" aria-labelledby="prices-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="prices-title" className="h-section">Memberships</h2>
            <p>Monthly coaching plans for every level. Your first session is free.</p>
          </div>
          <PlanGrid plans={plans} note="By signing up, you agree to a recurring monthly payment. Your subscription will renew each month unless cancelled." />
        </div>
      </section>

      <section className="section" aria-labelledby="quotes-title">
        <div className="wrap testimonials">
          <h2 id="quotes-title" className="h-section">What they're saying</h2>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      <section id="contact" className="section section--grey" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div>
            <h2 id="contact-title" className="h-section">Contact us</h2>
            <dl className="contact-list">
              <div><dt>Book</dt><dd><a href={site.bookingPage} target="_blank" rel="noreferrer">Booking page</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>Where</dt><dd>{site.location}. The gym address is sent by automated email after booking.</dd></div>
              <div><dt>Parking</dt><dd>Free on-site parking</dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
