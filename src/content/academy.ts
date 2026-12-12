import { site, type Plan, type Testimonial } from "./site";
import { asset } from "../asset";

export const credentials = [
  {
    title: "Proven competitive experience",
    body: [
      "We've competed across the UK and Europe, winning gold and silver medals and earning national and international titles in some of the sport's biggest tournaments.",
    ],
  },
  {
    title: "Mentored at the highest level",
    body: [
      "Our development has been shaped by Olympic-level coaches and championship-producing professionals. We've learned from their decades of experience and give it to our boxers.",
    ],
  },
  {
    title: "Active boxers, always learning",
    body: [
      "We're still active boxers, training daily, studying the sport, and refining our own skills. What you see in the app reflects what we're currently using, testing, teaching and improving.",
    ],
  },
  {
    title: "Our method",
    body: [
      "We've coached hundreds of athletes, in person and online. We've seen what works and what doesn't. Our focus is on structure, understanding, and long-term development.",
    ],
  },
];

export const program = [
  {
    name: "Tailored boxing workouts",
    title: "Structured training with clear purpose",
    body: "We offer structured boxing workouts designed around skill development, tactics, and conditioning. Every session has a clear purpose, so you're not just working hard, you're improving the parts of your game that actually win rounds.",
  },
  {
    name: "Technique & drill library",
    title: "Sharpen your skills anytime",
    body: "A growing video library of drills and technique breakdowns covering footwork, defence, combinations, counters, and ring control. Use it to learn techniques, revisit fundamentals, or solve specific problems in your boxing. For beginners and advanced boxers.",
  },
  {
    name: "Progressive training plan",
    title: "Train with direction, not random sessions",
    body: "Every boxer follows a clear progression, with structured plans and focus points that build over time. Higher tiers unlock deeper customisation, but everyone trains with intent and direction.",
  },
  {
    name: "Support & accountability",
    title: "Guidance when you need it",
    body: "All members have access to support and structure to stay consistent and accountable, including in-app messaging with us. Higher tiers unlock deeper feedback and communication: monthly calls, sparring breakdowns, habit tracking, nutrition plans, and program adaptations for injuries, goals and equipment.",
  },
  {
    name: "Sport-specific strength & conditioning",
    title: "Move faster, punch harder, last longer",
    body: "Strength & conditioning built for athletic performance, improving power, speed, durability and endurance.",
  },
  {
    name: "Monthly plan & weekly targets",
    title: "Always know what you're working on",
    body: "Each month is organised around clear priorities, with weekly targets that keep your training focused and consistent.",
  },
  {
    name: "Community access",
    title: "Train alongside serious boxers",
    body: "Be part of a community focused on real development. Share progress, ask questions, and stay motivated alongside boxers who take their training seriously.",
  },
];


export const promise = [
  "Real progress takes time. That's why our money-back guarantee applies to members who commit to at least 3 months. If you complete 90 days and aren't satisfied, we'll refund you. We stand behind the process, but it only works if you give it time.",
  "Memberships under 3 months do not include a money-back guarantee.",
];

const checkout = site.academyPlansCheckout;

export const plans: Plan[] = [
  {
    name: "The Intelligent Boxer 14-day challenge",
    price: 14,
    period: "2 weeks",
    perDay: "Only £1.15 a day",
    description: [
      "Two weeks inside a structured fight camp setting.",
      "You'll train with purpose and structure, sharpen your fundamentals, rebuild discipline, and experience how real boxing progression should feel.",
    ],
    includes: [
      { text: "Structured 14-day training plan" },
      { text: "Fully guided boxing sessions / workout plan" },
      { text: "Strength & conditioning sessions / workout plan" },
      { text: "Curated selection of technical boxing drills (video)" },
      { text: "Daily performance objectives so you know what to focus on" },
      { text: "Access to the challenge performance group of athletes" },
      { text: "Priority invitation into the Contender/Champion tier" },
      { text: "Certificate upon completion" },
    ],
    href: checkout,
    cta: "Start the challenge",
  },
  {
    name: "The Intelligent Boxer",
    price: 85,
    period: "month",
    perDay: "Only £2.70 a day",
    popular: true,
    description: [
      "Serious group coaching for boxers who want structure, accountability, and real improvement.",
      "Train inside an online fight camp with driven boxers. Improve with feedback. Progress with intention.",
    ],
    includes: [
      { text: "Full access to technique & drill library" },
      { text: "Structured weekly boxing workouts" },
      { text: "Structured weekly strength & conditioning workouts" },
      { text: "Monthly training plan PDF with weekly targets" },
      { text: "Community group chat access with other boxers" },
      { text: "Weekly live group call and Q&A" },
      { text: "Weekly check-ins (accountability, fatigue, modifications)" },
      { text: "Habit tracking" },
      { text: "Weekly boxing film study / homework to improve IQ" },
      { text: "Direct messaging during communication windows" },
    ],
    href: checkout,
    cta: "Join The Intelligent Boxer",
  },
  {
    name: "The Intelligent Champion",
    price: 175,
    period: "month",
    perDay: "Only £5.60 a day",
    description: [
      "Fully coached, individualised programming from top to bottom. Training, conditioning, analysis, and nutrition aligned around you.",
      "For all levels and experience. Committed athletes only. 4 spots remaining.",
    ],
    includes: [
      { text: "Full access to technique & drill library" },
      { text: "Fully customised boxing sessions" },
      { text: "Individualised strength & conditioning sessions" },
      { text: "Personalised monthly training roadmap" },
      { text: "Community group chat with other boxers" },
      { text: "In-app messaging with us (priority)" },
      { text: "Weekly 1-1 check-ins (form, fatigue, performance, goals)" },
      { text: "Weekly boxing film study / homework to improve IQ" },
      { text: "Habit tracking & accountability" },
      { text: "Request a monthly 15 minute 1-1 performance call" },
      { text: "Monthly sparring/training analysis (up to 10 mins footage)" },
      { text: "Detailed metrics tracking, notes & adjustments" },
      { text: "Nutrition accountability and guidance" },
    ],
    href: checkout,
    cta: "Apply for The Intelligent Champion",
  },
];

/** Online Academy testimonials, rotated in the carousel with their photos. */
export const testimonials: Testimonial[] = [
  {
    name: "Ife Adebayo",
    title: "New amateur boxer",
    quote: [
      "I went from never having boxed before to winning my first fight.",
      "The Miah Brothers' approach to boxing is unlike anything else I've seen. Very methodical and deliberate, more like scientists than traditional boxing coaches. They taught me the absolute basics from feet positioning all the way to competition.",
      "They are great people too. They really care about their athletes and go above expectations.",
    ],
    photo: {
      src: asset("images/ife-adebayo.jpg"),
      alt: "Ife Adebayo raising his fist in the ring after winning his first fight",
      position: "52% center",
    },
  },
  {
    name: "Ellison Suci",
    title: "Professional boxer",
    quote: [
      "I joined them during my professional career after feeling stagnant in my training. Within a year, my sharpness, conditioning, and overall understanding of the sport improved massively.",
      "The structure and detail they bring makes every session purposeful – it's proper development, not just going through the motions.",
    ],
    photo: {
      src: asset("images/ellison-suci.jpg"),
      alt: "Ellison Suci flexing in the ring after a professional fight",
      position: "center 40%",
    },
  },
  {
    name: "Jawad Ilyas",
    title: "Amateur London champion, amateur national finalist, professional boxer",
    quote: [
      "At first I thought training online would be difficult, but the attention to detail, explanations, support, feedback is amazing.",
      "I've been training with Naseem and Adil under MBB Online for 3 years, and the improvement in my boxing has been massive. My skill level, conditioning, and understanding of the sport have all gone up year after year.",
      "Everything is structured, intentional, and actually translates into the ring.",
    ],
    photo: {
      src: asset("images/ring-walk.jpg"),
      alt: "Jawad Ilyas in the ring at a tournament",
      position: "center 30%",
    },
  },
  {
    name: "Laura McMillan",
    title: "Beginner boxer",
    quote: [
      "I originally joined just to lose weight, but it turned into so much more than that. I dropped the weight, got fitter than I've ever been, and gained confidence I didn't have before. The training is challenging but structured, and you always feel like you're progressing.",
      "They kept me accountable, monitored my nutrition, and helped me build sustainable habits.",
    ],
    photo: {
      src: asset("images/laura-mcmillan.jpg"),
      alt: "Boxer in red gloves throwing a jab during training",
      position: "center 35%",
    },
  },
];
