/**
 * Single source of truth for portfolio content and contact details.
 * Components only render what is defined here — keep it factual: no invented
 * experience, clients or achievements. The practice projects shown in the
 * Projects section are defined in src/data/projects.ts.
 */

/* ------------------------------------------------------------------ */
/* Identity & contact                                                  */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Abdullah Imdad Lakho",
  firstName: "Abdullah",
  lastName: "Imdad Lakho",
  title: "Bachelor of Science in Artificial Intelligence student at Dawood University of Engineering and Technology, Karachi",
  tagline: "Building a strong foundation in Artificial Intelligence, one concept at a time.",
  siteUrl: "https://abdullahimdadlakho.vercel.app",
} as const;

export const CONTACT = {
  email: "abdullah17.imdad@gmail.com",
  location: "Karachi, Pakistan",
  /** wa.me needs country code + number, with no "+", spaces, or leading zero.
   *  Used only inside the WhatsApp link: the number is never shown as text on the page. */
  whatsappNumber: "923033313312",
  linkedin: "https://www.linkedin.com/in/abdullah-imdad-lakho-150347364/",
  instagram: "https://www.instagram.com/abdullahimdadlakho",
  x: "https://x.com/AbdullahImdad_",
} as const;

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappNumber}`;
export const MAILTO_URL = `mailto:${CONTACT.email}`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type SectionId = "top" | "about" | "work" | "projects" | "experience" | "achievements" | "contact";

export const NAV_LINKS: { label: string; href: `#${SectionId}`; id: SectionId }[] = [
  { label: "Home", href: "#top", id: "top" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#work", id: "work" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/** Sections that drive the active nav indicator, in page order. */
export const SPY_SECTIONS: SectionId[] = ["top", "about", "work", "projects", "experience", "achievements", "contact"];

/** Sections without their own nav item highlight the closest related one. */
export const NAV_ALIAS: Partial<Record<SectionId, SectionId>> = {
  achievements: "experience",
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/** Exact counts of what the page lists (no "+"): the certificates of participation and
 *  the academic achievement in ACHIEVEMENTS, and the cards in `interests`. Keep in sync. */
export const HERO_STATS = [
  { value: 3, label: "Certificates of Participation" },
  { value: 6, label: "Areas of Interest" },
  { value: 1, label: "Academic Achievement" },
] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  paragraphs: [
    "I am a Bachelor of Science in Artificial Intelligence student at Dawood University of Engineering and Technology, Karachi, admitted on open merit in 2026. I am at the beginning of my journey in technology, focused on programming, problem-solving, analytical thinking and mathematics.",
    "My interest in Artificial Intelligence comes from curiosity about how computers, algorithms and data can be used to understand problems and build practical solutions.",
    "I am a motivated and detail-oriented learner with a working foundation in C programming, Microsoft Word, Excel and PowerPoint, data analysis and digital literacy. I have taken part in competitions in Mathematics and English Linguistics, and I work on combining analytical thinking, clear communication and teamwork.",
    "I am looking for internships and entry-level opportunities in Artificial Intelligence, Software Development, Information Technology support, Marketing or Administration, where I can apply what I am learning and keep growing.",
    "Languages: English, Sindhi and Urdu. Based in Karachi, Pakistan, and open to relocation and remote work.",
  ],
} as const;

export type EducationIcon = "graduation" | "book" | "school" | "community" | "session";

export const EDUCATION: { icon: EducationIcon; title: string; meta: string[] }[] = [
  {
    icon: "graduation",
    title: "Bachelor of Science in Artificial Intelligence",
    meta: [
      "Dawood University of Engineering and Technology, Karachi",
      "2026 to present",
      "Admitted on open merit, Department of Artificial Intelligence",
    ],
  },
  { icon: "book", title: "Intermediate", meta: ["D.J. Sindh Government Science College, Karachi", "Completed 2026"] },
  { icon: "school", title: "Secondary School Certificate Part Two", meta: ["Noor Eastern Collegiate, Nawabshah", "2024"] },
  {
    icon: "community",
    title: "Artificial Intelligence Community (AICP)",
    meta: ["Dawood University of Engineering and Technology", "Interested in participation and coordination"],
  },
  {
    icon: "session",
    title: "IEEE Education Society",
    meta: [
      "Dawood University of Engineering and Technology Student Chapter",
      "Attended the “AI Automation in E-Commerce” expert session it organised with the Artificial Intelligence Community (AICP) in October 2026",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Areas of interest                                                  */
/* ------------------------------------------------------------------ */

export type InterestIcon = "cpu" | "code" | "laptop" | "chart" | "database" | "bulb";

export type Interest = {
  id: string;
  title: string;
  icon: InterestIcon;
  summary: string;
};

export const interests: Interest[] = [
  {
    id: "ai-foundations",
    title: "Artificial Intelligence",
    icon: "cpu",
    summary: "Exploring intelligent systems.",
  },
  {
    id: "software-dev",
    title: "Software Development",
    icon: "code",
    summary: "Turning ideas into real projects.",
  },
  {
    id: "programming",
    title: "Programming",
    icon: "laptop",
    summary: "Strengthening core programming skills in C.",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    icon: "chart",
    summary: "Learning the mathematics behind intelligent models.",
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: "database",
    summary: "Understanding data and finding insights in it.",
  },
  {
    id: "technology",
    title: "Technology",
    icon: "bulb",
    summary: "Exploring computing and digital technologies.",
  },
];

/* ------------------------------------------------------------------ */
/* Skills in progress (compact block inside the Work section)          */
/* ------------------------------------------------------------------ */

export const SKILL_GROUPS: { title: string; items: string[] }[] = [
  {
    title: "Programming fundamentals",
    items: ["C programming", "Variables, loops and conditionals", "Functions", "Problem-solving logic"],
  },
  {
    title: "Artificial Intelligence and computing foundations",
    items: ["Artificial Intelligence fundamentals", "Intelligent systems", "Mathematics for computing"],
  },
  {
    title: "Data and productivity tools",
    items: ["Data analysis fundamentals", "Microsoft Word, Excel and PowerPoint"],
  },
  {
    title: "Working with others",
    items: ["Analytical thinking and logical reasoning", "Communication and teamwork", "Time management"],
  },
];

/* ------------------------------------------------------------------ */
/* How I learn                                                         */
/* ------------------------------------------------------------------ */

export const LEARNING_STEPS = [
  { n: "01", title: "Learn", desc: "Understanding programming, Artificial Intelligence and computing concepts properly." },
  { n: "02", title: "Build", desc: "Turning what I learn into practical skills through exercises and coursework." },
  { n: "03", title: "Improve", desc: "Seeking feedback, fixing weak spots and refining my approach." },
  { n: "04", title: "Repeat", desc: "Continuous learning and steady practice." },
] as const;

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */

export type Achievement = {
  id: string;
  icon: "award" | "result";
  kicker: string;
  title: string;
  detail: string;
  /** Spans the full row on large screens (used for the newest, most detailed entry). */
  featured?: boolean;
};

/** Newest first. */
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ai-automation-ecommerce-2026",
    icon: "award",
    kicker: "Certificate of Participation · 28 October 2026",
    title: "“AI Automation in E-Commerce” expert session.",
    detail:
      "Delivered by Muhammad Assad, Chief Executive Officer of Rocket Courier, on Artificial Intelligence, automation, autonomous systems and cybersecurity. Organised by the IEEE Education Society, Dawood University of Engineering and Technology Student Chapter, together with the Artificial Intelligence Community (AICP), Dawood University of Engineering and Technology. Held at High End Lab II.",
    featured: true,
  },
  {
    id: "icats-2020",
    icon: "award",
    kicker: "Certificate of Participation · 21 to 22 October 2020",
    title: "ICATS English Linguistics Contest 2020.",
    detail: "Organised by International CATS Contests.",
  },
  {
    id: "maarif-maths-olympiad-2019",
    icon: "award",
    kicker: "Certificate of Participation · November 2019",
    title: "15th Maarif Inter-School Maths Olympiad.",
    detail: "Organised by Pak-Turk Maarif International Schools.",
  },
  {
    id: "secondary-school-certificate-2024",
    icon: "result",
    kicker: "Academic achievement · 2024",
    title: "Secondary School Certificate Part Two Annual Examination 2024.",
    detail: "Noor Eastern Collegiate, Nawabshah. Grade A1.",
  },
];
