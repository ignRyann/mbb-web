import { site, type Plan, type Testimonial } from "./site";
import { asset } from "../asset";

export const about = [
  "Miah Brothers Boxing is a family owned private boxing and fitness gym located in North London, Enfield.",
  "We are highly experienced personal trainers and coaches offering workouts for athletes of all levels from beginner to advanced.",
  "At MBB we provide boxing, strength, fitness and boxercise lessons via one-to-one sessions or group classes.",
  "Miah Brothers Boxing was founded by three brothers with a pure passion for people, fitness and boxing. Our goals, ambitions and inspirations have come together to form a truly amazing gym that all of us are proud to be a part of.",
];

export const features = [
  {
    kicker: "Private gym",
    title: "Train in peace",
    body: [
      "Stepping into a crowded gym can be an anxious experience for most people. The thought of being judged and criticised is enough to make most people avoid the gym entirely.",
      "At MBB your sessions will take place in a fully equipped, private gym, so you can focus solely on yourself.",
    ],
  },
  {
    kicker: "Family owned",
    title: "Make yourself at home",
    body: [
      "Finding a new trainer doesn't have to be an intimidating process. Here at Miah Brothers Boxing we do everything we can to make you feel comfortable.",
    ],
  },
  {
    kicker: "Experienced trainers",
    title: "Knowledgeable professionals",
    body: [
      "We've been boxing longer than we can remember. Along the way, we picked up fitness wisdom from sources all over the world, so you don't have to.",
      "You can trust what we teach you has been tried, tested and proven through first-hand experience.",
    ],
  },
  {
    kicker: "Tailored workouts",
    title: "Unique to your needs",
    body: [
      "We know that every person is different, and when it comes to fitness there isn't always a one-size-fits-all solution.",
      "That's why every workout you have with us is custom made to your unique fitness goals, your body and your lifestyle.",
    ],
  },
];

export const services = [
  {
    name: "One to one sessions",
    tagline: "Customised just for you",
    image: asset("images/strength-square.jpg"),
    imageAlt: "Coach guiding a client through a dumbbell press",
    body: [
      "In a one to one session, we can better understand your unique strengths and weaknesses and best prepare you to continue moving forward. You can expect to improve at a significantly faster rate.",
    ],
  },
  {
    name: "Olympic style boxing",
    tagline: "Train like a boxer",
    image: asset("images/bout.jpg"),
    imageAlt: "MBB boxer throwing a jab during an amateur bout",
    body: [
      "Learn the art of boxing and get fit in our Olympic Style Boxing lessons.",
      "For people of all experience levels, whether you're a complete beginner or a seasoned fighter.",
    ],
    includes: [
      "Padwork", "Technical sparring", "Olympic style technique", "HIIT", "Callisthenics",
      "Nutrition consulting", "Plyometrics", "Cardio training", "Strength training",
      "Circuit training", "Flexibility training", "Conditioning",
    ],
  },
  {
    name: "Strength and fitness",
    tagline: "Get in fighting shape",
    image: asset("images/bagwork.jpg"),
    imageAlt: "Client working the heavy bag",
    body: [
      "Improve your health with our strength and fitness sessions.",
      "Whether your goal is to improve upper body strength, develop your glutes, improve your flexibility, burn fat or anything else, we've got you covered.",
    ],
    includes: [
      "HIIT", "Callisthenics", "Nutrition consulting", "Plyometrics", "Cardio training",
      "Strength training", "Flexibility training", "Conditioning",
    ],
  },
  {
    name: "Group sessions",
    tagline: "Bring your gym partner",
    image: asset("images/group-session.jpg"),
    imageAlt: "Three young boxers gloved up by the ring",
    body: [
      "Workouts are always more fun with friends.",
      "The extra motivation and competition can help you reach heights you didn't think were possible. Research shows training with a group increases the likelihood you keep your commitment to exercise.",
    ],
  },
];

export const gallery = [
  { src: asset("images/gym-ring.jpg"), alt: "Padwork in the ring under the speed bag", area: "ring" },
  { src: asset("images/strength-wide.jpg"), alt: "Strength session in front of the red gym wall", area: "wide" },
  { src: asset("images/bagwork.jpg"), alt: "Heavy bag session", area: "bag" },
  { src: asset("images/group-session.jpg"), alt: "Three young boxers gloved up by the ropes", area: "group" },
  { src: asset("images/win-red-corner.jpg"), alt: "Red corner boxer with his hand raised by the referee", area: "win" },
  { src: asset("images/strength-square.jpg"), alt: "Coach spotting a dumbbell shoulder press", area: "sq" },
] as const;

const checkout = site.gymPlansCheckout;

export const plans: Plan[] = [
  {
    name: "Group coaching",
    price: 100,
    period: "month",
    description: [
      "Train in a small group environment focused on improving fitness, technique, and overall boxing ability.",
      "Best for beginners, fitness, and building a solid boxing foundation.",
    ],
    includes: [
      { text: "1x group class per week" },
      { text: "Small group (max 4 people)" },
      { text: "Structured boxing sessions" },
    ],
    href: checkout,
    cta: "Choose group coaching",
  },
  {
    name: "Performance coaching",
    price: 180,
    period: "month",
    saving: "Save £60 (worth £240)",
    popular: true,
    description: [
      "Perfect balance of private coaching and group training for faster progress.",
      "Best for athletes who want faster progress, better fitness, and to apply skills in a real training environment.",
    ],
    includes: [
      { text: "1x one-to-one session every 2 weeks" },
      { text: "1x group class weekly" },
      { text: "Small group (max 4 people)" },
      { text: "Personalised coaching & feedback" },
      { text: "Structured boxing sessions" },
      { text: "More training volume and consistency" },
      { text: "Exposure to training with others" },
    ],
    href: checkout,
    cta: "Choose performance coaching",
  },
  {
    name: "Private coaching",
    price: 200,
    period: "month",
    saving: "Save £40 (worth £240)",
    description: [
      "One-to-one coaching focused entirely on your development, with personalised attention every session.",
      "Best for fast progress, improving technique, and focused development.",
    ],
    includes: [
      { text: "1x one-to-one session per week" },
      { text: "Personalised coaching & feedback" },
      { text: "Structured boxing sessions" },
      { text: "Guaranteed weekly slot" },
    ],
    href: checkout,
    cta: "Choose private coaching",
  },
  {
    name: "Elite performance coaching",
    price: 320,
    period: "month",
    saving: "Save £65 (worth £385)",
    description: [
      "The highest level coaching we offer. Maximum sessions in person, structured online system. Full development inside and outside the gym.",
      "For those who really want to transform. Limited spaces.",
    ],
    includes: [
      { tag: "In person", text: "1x one-to-one session every week" },
      { tag: "In person", text: "1x group session weekly" },
      { tag: "In person", text: "Guaranteed weekly coaching slots" },
      { tag: "In person", text: "Personal coaching, feedback & development" },
      { tag: "Online", text: "Structured weekly boxing workouts (at home/gym)" },
      { tag: "Online", text: "Monthly training plan PDF with weekly focus" },
      { tag: "Online", text: "Custom training app" },
      { tag: "Online", text: "Weekly live group call & Q&A" },
      { tag: "Online", text: "Weekly check-ins (accountability, adjustments etc)" },
      { tag: "Online", text: "Habit tracking system" },
      { tag: "Online", text: "Weekly boxing film study & homework to improve IQ" },
      { tag: "Online", text: "Community group chat with other boxers" },
    ],
    href: checkout,
    cta: "Choose elite coaching",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Danielle Thornton",
    quote: [
      "I joined a few months ago because I wanted to burn some of the weight I gained during the lockdown and feel confident again. Our sessions were fun yet challenging, the trainers have extensive knowledge of various training methods and techniques to promote fat loss and muscle gain. If you are looking for coaches with drive and passion to help you improve, you're in the right place.",
    ],
  },
  {
    name: "Okon Obioma",
    quote: [
      "I've been to over thirty different personal trainers in my life, none of whom come close to the trainers at MBB. From the beginning, they were calculated, methodical and precise. Everything that was done in our sessions was done with a specific purpose. I began to see results in a matter of weeks.",
    ],
  },
  {
    name: "Elliott Murray",
    quote: [
      "Miah Brothers Boxing is a great place to improve your boxing skills and your general health and wellbeing. The coaches are friendly and very professional which makes it a very enjoyable experience. Highly recommend.",
    ],
  },
];
