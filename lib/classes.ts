export type ClassStyle = { t: string; d: string; href?: string };
export type ClassGroup = { key: string; label: string; image: string; items: ClassStyle[] };

export const levels = [
  { t: "Beginners", d: "Never practised, or fewer than 20 classes. Expect basic asanas and hands-on guidance.", href: "/beginner-yoga-bali/", cta: "Beginner guide" },
  { t: "Intermediate", d: "Comfortable with the basics and ready for more flow, sequencing and discovery.", href: "/timetables-and-yoga-schedule/", cta: "Find a class" },
  { t: "Advanced", d: "Years of practice or a YTT. Arm balances, backbends and challenging sequences.", href: "/yoga-teacher-training-bali/", cta: "Teacher training" },
];

export const classGroups: ClassGroup[] = [
  {
    key: "flow",
    label: "Flow & Power",
    image: "/media/2025/07/7c387cc7a8994ed1c85a8d7a48801073.webp",
    items: [
      { t: "Vinyasa Flow", d: "Dynamic, breath-led sequences that build strength and balance.", href: "/vinyasa-yoga-classes-bali-canggu-and-seminyak/" },
      { t: "Power Vinyasa", d: "Strong, athletic practice with longer holds and faster movement.", href: "/power-yoga-classes-in-bali-power-yoga-studio-bali/" },
      { t: "Vinyasa Krama", d: "Build gradually towards a peak pose, with strong focus on breath." },
      { t: "Wake Up Flow", d: "An energising morning flow to build heat and focus." },
      { t: "Empowering Vinyasa + Sound", d: "Vinyasa finished with Nepalese singing bowls." },
      { t: "Yoga HIIT", d: "Hatha warm-up, power vinyasa and bootcamp-style cardio." },
      { t: "Budokon", d: "Yoga meets martial arts, calisthenics and animal movement." },
      { t: "Slow Mo Flow", d: "Vinyasa done slowly and strongly — balance and grace." },
    ],
  },
  {
    key: "gentle",
    label: "Gentle & Sunset",
    image: "/media/2025/12/page-05-img-01.webp",
    items: [
      { t: "Sunset Bliss Flow", d: "Playful, fluid movement and creative sequences at golden hour." },
      { t: "Rooftop Sunset Gentle Stretch", d: "Slow flows and long holds to release the day." },
      { t: "Gentle Vinyasa Flow", d: "Moderate flow with mindful breath — reset and unwind." },
      { t: "Vinyasa Flow & Restore", d: "Fluid vinyasa followed by supported restorative poses." },
      { t: "Detox Gentle Flow", d: "A soft start to the week to recover from the weekend." },
      { t: "Hip Mobility", d: "Focus on hips and pelvis for flexibility and release." },
      { t: "Gentle Stretch", d: "Easy full-body stretch to start or finish the day." },
      { t: "Easy Flow", d: "Light vinyasa for every body." },
    ],
  },
  {
    key: "traditional",
    label: "Hatha & Traditional",
    image: "/media/2025/11/unnamed-3.webp",
    items: [
      { t: "Traditional Hatha", d: "Postures held longer, one after another — no linking flow.", href: "/hatha-yoga-bali/" },
      { t: "Hatha Union", d: "Classic Hatha with philosophy, breathwork and meditation.", href: "/traditional-yoga-bali/" },
      { t: "Deep Hatha", d: "Strong, grounding holds that refine alignment and breath." },
      { t: "Gentle Hatha", d: "Soft stretch and relaxation, suitable for all levels." },
      { t: "Partner Gentle Hatha", d: "Gentle Hatha with playful partner poses — come solo.", href: "/acro-yoga/" },
      { t: "Kundalini Yoga", d: "Breath, movement and mantra to awaken energy.", href: "/kundalini-yoga-bali-canggu/" },
      { t: "Beginner Slow Flow", d: "Learn postures, alignment and the basics of yoga.", href: "/beginner-yoga-bali/" },
    ],
  },
  {
    key: "slow",
    label: "Yin & Restorative",
    image: "/media/2026/01/content.webp",
    items: [
      { t: "Yin Yoga", d: "Passive poses held for minutes to reach fascia and connective tissue.", href: "/yin-yoga-bali/" },
      { t: "Restorative Yoga", d: "Supported poses with bolsters to calm the nervous system.", href: "/restorative-yoga-bali/" },
      { t: "Yang to Yin", d: "Half strong practice, half deep passive release." },
    ],
  },
  {
    key: "breath",
    label: "Breath & Mind",
    image: "/media/2025/03/alo-blog-media-1-2019-05-breathwork1.webp",
    items: [
      { t: "Pranayama & Meditation", d: "Traditional breathing to wake prana and prepare for meditation.", href: "/meditation/" },
      { t: "Quantum Breathwork", d: "Slow, coherent breathing that relaxes and energises." },
      { t: "Wim Hof & Restorative", d: "Powerful modern breathwork with gentle restorative poses." },
      { t: "Qi Gong", d: "Ancient Chinese energy practice for body, breath and mind.", href: "/best-tai-chi-and-qigong-classes-in-bali-canggu/" },
    ],
  },
];

export const guidelines = [
  { t: "Tell your teacher", d: "Always mention pregnancy, injuries or conditions before class." },
  { t: "Listen to your body", d: "Never push past your limits — rest whenever you need." },
  { t: "Consent-based adjustments", d: "Hands-on adjustments only with your consent. Verbal cues in every class." },
  { t: "Arrive early", d: "Check our studio etiquette before your first visit." },
];
