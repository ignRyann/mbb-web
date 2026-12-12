import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="corner-red">
      <header className="page-head page-head--center">
        <div className="wrap">
          <h1 className="h-page">Page not found</h1>
          <p className="page-lede">This page doesn't exist or has moved. Head back to the home page to find the gym, the online academy or the store.</p>
          <Link className="btn btn--black" to="/">Go to the home page</Link>
        </div>
      </header>
    </div>
  );
}
