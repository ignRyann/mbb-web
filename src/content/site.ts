/**
 * Site-wide details. Links marked "LIVE SITE" still point at the current Wix site
 * (checkout, store and legal pages) — swap them when those move.
 */
export const site = {
  name: "Miah Brothers Boxing",
  email: "miahbrothersboxing@hotmail.com",
  phone: "07831 663629",
  phoneHref: "tel:+447831663629",
  location: "Enfield, North London",
  instagram: "https://www.instagram.com/miahbrothersboxing/",
  facebook: "https://www.facebook.com/miahbrothersboxing",

  bookingPage: "https://miahbrothersboxing.setmore.com/",
  bookNow: "https://booking.setmore.com/scheduleappointment/1d5bbe6768707eed88011c3e26e99b96ab29e06d",

  // LIVE SITE
  privacy: "https://www.miahbrothersboxing.com/privacy-policy",
  terms: "https://www.miahbrothersboxing.com/terms-and-conditions",
  gymPlansCheckout: "https://www.miahbrothersboxing.com/gym",
  academyPlansCheckout: "https://www.miahbrothersboxing.com/onlineacademy",
  storeAccount: "https://www.miahbrothersboxing.com/account/my-account",
};

export type Plan = {
  name: string;
  price: number;
  period: string;
  perDay?: string;
  saving?: string;
  popular?: boolean;
  description: string[];
  includes: { text: string; tag?: string }[];
  href: string;
  cta: string;
};

export type Testimonial = {
  name: string;
  title?: string;
  quote: string[];
  /** Optional photo shown beside the quote (changes with it in the carousel). */
  photo?: { src: string; alt: string; position?: string };
};
