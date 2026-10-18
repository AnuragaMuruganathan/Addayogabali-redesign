export const site = {
  name: "ADDA Yoga Bali",
  tagline: "Yoga Studio Bali",
  url: "https://addayogabali.com",
  email: "addaflowyoga@gmail.com",
  phone: "+62 878 1553 9543",
  phoneRaw: "6287815539543",
  address: "Jl. Kayu Manis, Canggu, Kec. Kuta Utara, Kabupaten Badung, Bali 80351",
  addressShort: "Jl. Kayu Manis, Canggu, Bali",
  mapsUrl: "https://maps.app.goo.gl/?q=ADDA+Yoga+Bali+Canggu",
  mapsEmbed:
    "https://www.google.com/maps?q=ADDA%20Yoga%20Bali%2C%20Jl.%20Kayu%20Manis%2C%20Canggu&output=embed",
  instagram: "https://www.instagram.com/addayogacanggu",
  facebook: "https://www.facebook.com/addayogabali/",
  motto: "Movement united with breath, meditation & sound.",
};

export const whatsapp = (text = "Hi ADDA Yoga! I'd like to book a class.") =>
  `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(text)}`;

export type NavLink = { label: string; href: string; note?: string; external?: boolean };
export type NavItem = { label: string; href: string; children?: NavLink[]; image?: string };

export const nav: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "The Studio Vibe", href: "/the-studio-vibe/" },
  {
    label: "Classes & Membership",
    href: "/classes-membership/",
    image: "/media/2025/03/vinyasa-yoga-canggu.webp",
    children: [
      { label: "Class Styles", href: "/classes-membership/", note: "Vinyasa, Hatha, Yin & more" },
      { label: "Timetable & Schedule", href: "/timetables-and-yoga-schedule/", note: "This week at the studio" },
      { label: "Pricing & Membership", href: "/pricing-and-membership/", note: "Drop-ins, packs, unlimited" },
      { label: "Our Yoga Teachers", href: "/our-yoga-teachers-in-bali/", note: "Meet the team" },
      { label: "Private Yoga Bali", href: "/private-yoga-bali/", note: "A teacher at your villa" },
      { label: "Studio Etiquette", href: "/studio-etiquettes/" },
      { label: "Yoga Mats for Sale", href: "/yoga-mats-for-sale/" },
      { label: "Yoga Mats for Rent", href: "/yoga-mats-for-rent-yoga-props-and-bolsters-rental/" },
    ],
  },
  {
    label: "Teacher Training",
    href: "/yoga-teacher-training-bali/",
    image: "/media/2025/12/home-page-extracted-p2-1.webp",
    children: [
      { label: "Yoga Teacher Training Bali", href: "/yoga-teacher-training-bali/", note: "Yoga Alliance certified" },
      { label: "200 Hour YTT", href: "/200-hour-yoga-teacher-training-bali/", note: "Foundation course" },
      { label: "300 Hour YTT", href: "/300-hour-yoga-teacher-training-bali/", note: "Advanced course" },
    ],
  },
  { label: "Events", href: "/events-and-workshops/" },
  {
    label: "Contact",
    href: "/contact/",
    children: [
      { label: "Location & Contact", href: "/contact/" },
      { label: "Coworking & Café", href: "/co-working-space-and-cafe/" },
      { label: "Venue for Hire", href: "/venue-for-hire/" },
      { label: "FAQs", href: "/faqs/" },
    ],
  },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "/about/" },
      { label: "The Studio Vibe", href: "/the-studio-vibe/" },
      { label: "Timetable", href: "/timetables-and-yoga-schedule/" },
      { label: "Pricing", href: "/pricing-and-membership/" },
      { label: "Teachers", href: "/our-yoga-teachers-in-bali/" },
      { label: "Journal", href: "/blog-page/" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Private Yoga", href: "/private-yoga-bali/" },
      { label: "Events & Workshops", href: "/events-and-workshops/" },
      { label: "Teacher Training", href: "/yoga-teacher-training-bali/" },
      { label: "Yoga Retreats", href: "/yoga-retreat-bali/" },
      { label: "Sound Healing", href: "/sound-healing-canggu-bali-adda-yoga-bali/" },
      { label: "Meditation", href: "/meditation/" },
    ],
  },
  {
    title: "Info",
    links: [
      { label: "Contact", href: "/contact/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "Studio Etiquette", href: "/studio-etiquettes/" },
      { label: "Coworking & Café", href: "/co-working-space-and-cafe/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms", href: "/terms-and-conditions/" },
    ],
  },
];
