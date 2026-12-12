import { useState, type FormEvent } from "react";
import { site } from "../content/site";

/**
 * No server yet: submitting opens the visitor's email app with the message filled in.
 * Swap handleSubmit for a form service (Formspree, Netlify Forms, etc.) when hosting is chosen.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone") || "-"}`,
      `Address: ${get("address") || "-"}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href =
      `mailto:${site.email}?subject=${encodeURIComponent(get("subject") || "Website enquiry")}` +
      `&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div><label htmlFor="cf-name">Name</label><input id="cf-name" name="name" autoComplete="name" required /></div>
      <div><label htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" autoComplete="email" required /></div>
      <div><label htmlFor="cf-phone">Phone</label><input id="cf-phone" name="phone" type="tel" autoComplete="tel" /></div>
      <div><label htmlFor="cf-address">Address</label><input id="cf-address" name="address" autoComplete="street-address" /></div>
      <div className="form-full"><label htmlFor="cf-subject">Subject</label><input id="cf-subject" name="subject" /></div>
      <div className="form-full"><label htmlFor="cf-message">Message</label><textarea id="cf-message" name="message" required /></div>
      <div className="form-full form-actions">
        <button className="btn" type="submit">Send message</button>
        <p className="form-status" role="status">
          {sent && "Thanks for getting in touch. Your email app should now be open with your message ready to send."}
        </p>
      </div>
    </form>
  );
}
