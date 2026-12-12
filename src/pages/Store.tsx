import { categories } from "../content/store";
import { site } from "../content/site";

export default function Store() {
  return (
    <div className="corner-red">
      <header className="page-head">
        <div className="wrap">
          <h1 className="h-page">The Store</h1>
          <p className="page-lede">MBB t-shirts, hoodies and fight passes. Choose a category to shop.</p>
        </div>
      </header>

      <section className="section section--tight">
        <div className="wrap">
          <ul className="products products--large">
            {categories.map((c) => (
              <li key={c.name}>
                <a className="product" href={c.href}>
                  <img src={c.image} alt={c.alt} loading="lazy" />
                  <span className="product-name">Shop {c.name.toLowerCase()}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="store-account">
            Already ordered? <a href={site.storeAccount}>Go to your account</a> to see orders, favourites and subscriptions.
          </p>
        </div>
      </section>
    </div>
  );
}
