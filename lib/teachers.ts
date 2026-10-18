const p = (t: string) => `/media/2026/02/screenshot-2026-02-11-${t}.webp`;

export type Teacher = {
  name: string;
  role: string;
  tags: string[];
  certs: string[];
  quote: string;
  photo: string;
  /** Extra classes to crop the photo, e.g. to hide text printed on the image. */
  crop?: string;
};

export const teachers: Teacher[] = [
  {
    name: "Besral (Bez)",
    role: "Vinyasa & Hatha",
    tags: ["Vinyasa", "Hatha", "Strong Flow"],
    certs: ["RYT 200 Hatha Vinyasa", "Advanced Vinyasa Methodology"],
    quote: "Presence matters more than performance. Awareness matters more than shape.",
    photo: p("231756"),
  },
  {
    name: "Made Semaraputra",
    role: "Hatha, Mantra & Sound",
    tags: ["Hatha", "Mantra", "Sound Healing"],
    certs: ["500hr YTT — Rishikesh", "Ashram Gandhi Puri"],
    quote: "My practice connects us to Mother Earth through mantra, breath and movement.",
    photo: p("231852"),
  },
  {
    name: "Ayu Wilianti",
    role: "Hatha & Partner Yoga",
    tags: ["Hatha", "Partner Yoga", "Acro"],
    certs: ["200hr Hatha YTT", "Partner Yoga Specialist"],
    quote: "I hope good things on the mat happen in each participant's life.",
    photo: p("231942"),
  },
  {
    name: "Novi",
    role: "Kundalini & Meditation",
    tags: ["Kundalini", "Meditation", "Pranayama"],
    certs: ["KRI Kundalini Teacher", "Meditation Facilitator"],
    quote: "Kundalini is a powerful technology to enhance vitality and connect within.",
    photo: p("232026"),
  },
  {
    name: "Dian",
    role: "Hatha & Sound Healing",
    tags: ["Hatha", "Vinyasa", "Sound Healing"],
    certs: ["450hr+ YTT", "Reiki & Sound Healing", "9+ years teaching"],
    quote: "Honoured to share yoga and sound healing with my community.",
    photo: p("232116"),
  },
  {
    name: "Alina",
    role: "Kundalini Activation",
    tags: ["Kundalini Activation", "Retreats", "Women's Circles"],
    certs: ["KA Facilitator", "ThetaHealing Practitioner"],
    quote: "I am not the source of the energy. I'm a channel for it — and so are you.",
    photo: p("235343"),
    crop: "origin-top scale-[1.3]",
  },
  {
    name: "Anastacia",
    role: "Vinyasa & Mental Health",
    tags: ["Vinyasa", "Hatha", "Pranayama"],
    certs: ["200hr YTT", "Mental Health Focus"],
    quote: "Yoga is the most effective transformational tool for mental health.",
    photo: p("235437"),
  },
  {
    name: "Shein",
    role: "Vinyasa & Arm Balances",
    tags: ["Vinyasa Flow", "Arm Balances", "Strength"],
    certs: ["RYT 200 — Pranava Yoga", "Teaching since 2023"],
    quote: "The bridge between physical recovery and spiritual discovery.",
    photo: p("235510"),
  },
  {
    name: "Metta",
    role: "Sustainable Hatha",
    tags: ["Hatha", "Alignment", "Vinyasa"],
    certs: ["Vinyasa & Hatha Certified", "Sustainable Yoga Method"],
    quote: "A practice that supports long-term well-being — meeting students where they are.",
    photo: p("235543"),
  },
  {
    name: "Anna Maria",
    role: "Vinyasa & Breath",
    tags: ["Vinyasa Flow", "Breath Awareness", "Alignment"],
    certs: ["200hr YTT — Yoga Union Ubud"],
    quote: "I hope each student leaves grounded, empowered and at home within themselves.",
    photo: p("235609"),
  },
  {
    name: "Dwix Wahyu Prayoga",
    role: "Transcendental Meditation",
    tags: ["Meditation", "Deep Relaxation"],
    certs: ["TM Teacher", "Yoga & Health degree"],
    quote: "Experience deep relaxation and a truly calm mind.",
    photo: p("235635"),
  },
  {
    name: "Niki",
    role: "Multi-style Teacher",
    tags: ["Hatha", "Power", "Yin", "Prenatal"],
    certs: ["200hr YTT", "8+ years teaching"],
    quote: "Helping people improve their health and lifestyle through yoga.",
    photo: p("235656"),
  },
];
