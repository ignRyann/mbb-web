import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../content/site";
import { asset } from "../asset";

const links = [
  { to: "/gym", label: "The Gym (London)" },
  { to: "/onlineacademy", label: "The Online Academy" },
  { to: "/store", label: "The Store" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`site-header${open ? " is-open" : ""}`}>
      <div className="wrap nav">
        <Link to="/" className="brand" aria-label="Miah Brothers Boxing home">
          <img src={asset("images/logo-red.png")} alt="" width="669" height="358" />
        </Link>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" /><span aria-hidden="true" />
        </button>

        <nav id="nav-links" className="nav-links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
          ))}
          <a className="btn btn--red btn--small" href={site.bookNow} target="_blank" rel="noreferrer">
            Book a free session
          </a>
        </nav>
      </div>
    </header>
  );
}
