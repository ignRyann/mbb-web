import { Link } from "react-router-dom";
import { site } from "../content/site";
import { asset } from "../asset";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img className="footer-logo" src={asset("images/logo-white.png")} alt="Miah Brothers Boxing" width="669" height="358" />
          <p>A family owned boxing and fitness gym in {site.location}, with structured online coaching for boxers everywhere.</p>
          <div className="socials">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src={asset("images/icon-instagram.png")} alt="" width="148" height="148" />
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <img src={asset("images/icon-facebook.png")} alt="" width="79" height="150" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer-heading">Miah Brothers Boxing</h2>
          <ul>
            <li><Link to="/store">The Store</Link></li>
            <li><Link to="/gym">The Gym (London)</Link></li>
            <li><Link to="/onlineacademy">The Online Academy</Link></li>
            <li><a href={site.privacy}>Privacy policy</a></li>
            <li><a href={site.terms}>Terms and conditions</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="footer-heading">Contact us</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={site.bookingPage} target="_blank" rel="noreferrer">Booking page</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2022–{new Date().getFullYear()} by Miah Brothers Boxing.</p>
      </div>
    </footer>
  );
}
