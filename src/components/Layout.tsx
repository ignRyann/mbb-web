import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const titles: Record<string, string> = {
  "/": "Miah Brothers Boxing | Boxing & Fitness Gym in Enfield, North London",
  "/gym": "The Gym (London) | Miah Brothers Boxing",
  "/onlineacademy": "The Online Academy | Miah Brothers Boxing",
  "/store": "The Store | Miah Brothers Boxing",
};

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? "Page not found | Miah Brothers Boxing";
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
