import { Link } from "react-router-dom";
import { site } from "../content/site";
import { categories } from "../content/store";
import HeroPhotos from "../components/HeroPhotos";
import { asset } from "../asset";

export default function Home() {
  return (
    <div className="corner-red">
      <section className="bill" aria-labelledby="bill-title">
        <HeroPhotos />
        <div className="bill-panel">
          <p className="bill-line bill-where">Boxing &amp; fitness, {site.location}</p>
          <h1 id="bill-title" className="bill-title">
            <span className="bill-line bill-l1">Miah</span>{" "}
            <span className="bill-line bill-l2">Brothers</span>{" "}
            <span className="bill-line bill-l3">Boxing</span>
          </h1>
          <p className="bill-line bill-sub">
            Founded by three brothers. Coaching boxers of every level, in our private gym and online.
          </p>
          <div className="bill-line bill-actions">
            <a className="btn btn--black" href={site.bookNow} target="_blank" rel="noreferrer">Book your free first session</a>
            <Link className="btn btn--outline-light" to="/onlineacademy">Train with us online</Link>
          </div>
        </div>
      </section>

      <section className="corners" aria-label="Ways to train">
        <Link to="/gym" className="corner corner--red">
          <img src={asset("images/strength-wide.jpg")} alt="" loading="lazy" />
          <div className="corner-body">
            <p className="corner-label">Red corner</p>
            <h2>The Gym (London)</h2>
            <p>One-to-one and small group boxing, strength and fitness sessions in a fully equipped private gym in Enfield.</p>
            <span className="corner-link">See sessions and prices</span>
          </div>
        </Link>
        <Link to="/onlineacademy" className="corner corner--blue">
          <img className="corner-img--academy" src={asset("images/online-academy-coaching.jpg")} alt="" loading="lazy" />
          <div className="corner-body">
            <p className="corner-label">Blue corner</p>
            <h2>The Online Academy</h2>
            <p>Structured online coaching that develops skill, conditioning and ring intelligence together. For all levels.</p>
            <span className="corner-link">See the programme</span>
          </div>
        </Link>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="h-section">Three brothers, one gym</h2>
            <div className="prose">
              <p>Miah Brothers Boxing was founded by three brothers with a pure passion for people, fitness and boxing.</p>
              <p>We've competed across the UK and Europe, winning gold and silver medals and earning national and international titles. Our goals, ambitions and inspirations have come together to form a gym that all of us are proud to be a part of.</p>
            </div>
            <Link className="btn" to="/gym">Meet us at the gym</Link>
          </div>
          <figure className="framed">
            <img src={asset("images/coaches.jpg")} alt="Two of the Miah brothers in MBB training tops" width="760" height="935" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="section section--grey">
        <div className="wrap">
          <div className="section-intro">
            <h2 className="h-section">The Store</h2>
            <p>MBB t-shirts, hoodies and fight passes.</p>
          </div>
          <ul className="products">
            {categories.map((c) => (
              <li key={c.name}>
                <a className="product" href={c.href}>
                  <img src={c.image} alt={c.alt} loading="lazy" />
                  <span className="product-name">{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
