import { site } from "../content/site";
import { credentials, plans, program, promise, testimonials } from "../content/academy";
import { PlanGrid } from "../components/PlanCard";
import TestimonialCarousel from "../components/TestimonialCarousel";
import { asset } from "../asset";

export default function Academy() {
  return (
    <div className="corner-blue">
      <header className="page-hero">
        <div className="wrap page-hero-grid">
          <div className="page-hero-text">
            <p className="page-hero-label">MBB Online</p>
            <h1 className="h-page h-page--long">We develop intelligent, well-rounded boxers through structured online coaching</h1>
            <p className="page-lede">
              Train smarter. Perform better. Progress with intent. MBB Online is a structured online boxing
              programme designed to develop skill, conditioning and ring intelligence together. For all levels.
            </p>
            <div className="btn-row">
              <a className="btn btn--black" href="#plans">See plans and prices</a>
              <a className="btn btn--outline-light" href="#programme">What's included</a>
            </div>
          </div>
          <img className="page-hero-img" src={asset("images/coaches.jpg")} alt="Two of the Miah brothers in MBB training tops" width="760" height="935" />
        </div>
      </header>

      <section className="section" aria-labelledby="creds-title">
        <div className="wrap split split--top">
          <div>
            <h2 id="creds-title" className="h-section">Coached by boxers who still compete</h2>
            <div className="creds">
              {credentials.map((c, i) => (
                <article key={c.title} className="cred">
                  {i < 2 && <img className="cred-medal" src={asset("images/medal.png")} alt="" width="64" height="64" loading="lazy" />}
                  <div>
                    <h3>{c.title}</h3>
                    {c.body.map((b) => <p key={b}>{b}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="photo-pair">
            <img src={asset("images/win-red-corner.jpg")} alt="MBB boxer with his hand raised by the referee after a win" loading="lazy" />
            <img src={asset("images/bout.jpg")} alt="MBB boxer throwing a jab during an amateur bout" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="programme" className="section section--grey" aria-labelledby="programme-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="programme-title" className="h-section">Train like a professional</h2>
            <p>Everything in the programme is built around one aim: boxing that improves round after round.</p>
          </div>
          <dl className="programme">
            {program.map((p) => (
              <div key={p.name} className="programme-row">
                <dt>{p.name}</dt>
                <dd>
                  <p className="programme-title">{p.title}</p>
                  <p>{p.body}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="testimonial-title">
        <div className="wrap">
          <h2 id="testimonial-title" className="visually-hidden">Testimonials</h2>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="promise-title">
        <div className="wrap">
          <div className="promise">
            <img src={asset("images/guarantee-90-day.png")} alt="90 day money back guarantee" width="520" height="478" loading="lazy" />
            <div>
              <h2 id="promise-title" className="h-band">Our promise</h2>
              {promise.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section id="plans" className="section section--grey" aria-labelledby="plans-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="plans-title" className="h-section">Choose your plan</h2>
            <p>Start with the 14-day challenge, or join a monthly plan. Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
          <PlanGrid plans={plans} note="By signing up, you agree to a recurring monthly payment. Your subscription will renew each month unless cancelled." />
        </div>
      </section>
    </div>
  );
}
