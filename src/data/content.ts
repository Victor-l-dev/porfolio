// All site content lives here, so updating the portfolio never requires touching the layout.

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  tech: string[];
  image: string;
  links: ProjectLink[];
  note?: string;
};

export const profile = {
  name: "Victor Lemos",
  role: "Full-Stack Developer",
  location: "Brazil · UTC-3",
  headline: "I build web apps, mobile apps and APIs that are clean, fast and ready for real users.",
  intro:
    "Full-stack developer working with React, Next.js and React Native on the front end and Java Spring Boot or Node.js on the back end. I take projects from idea to deployment, with clear communication along the way.",
  email: "Victor.lemos1103@gmail.com",
  links: {
    github: "https://github.com/Victor-l-dev",
    linkedin: "https://www.linkedin.com/in/victorlemosbar",
    upwork: "https://www.upwork.com/freelancers/~010504b70f2597db9f",
    freelas: "https://www.99freelas.com.br/user/Victor__lemos",
  },
};

export const projects: Project[] = [
  {
    slug: "smart-clinic",
    title: "Smart Clinic",
    kind: "Mobile app · Team project",
    summary:
      "Mobile app that lets patients book medical appointments in 3 steps and keep track of upcoming visits.",
    highlights: [
      "Booking flow by specialty, doctor and time slot",
      "Secure session login with biometric sign-in",
      "Appointment details, cancellation and reminders",
    ],
    tech: ["React Native", "Expo", "React Navigation", "REST API"],
    image: "/projects/smart-clinic.webp",
    links: [{ label: "Repository", href: "https://github.com/TatianaGSilva7/proj-clinica-smartclinic" }],
  },
  {
    slug: "medpro",
    title: "MedPro API",
    kind: "Back end · REST API",
    summary:
      "REST API for clinic management: doctors, patients, appointment booking and cancellation, protected by JWT.",
    highlights: [
      "Scheduling rules: opening hours, advance notice, no double-booking",
      "Spring Security with JWT authentication",
      "Versioned database migrations with Flyway",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker"],
    image: "/projects/medpro.webp",
    links: [{ label: "Repository", href: "https://github.com/Victor-l-dev/medpro-back" }],
  },
  {
    slug: "wave",
    title: "Wave",
    kind: "Full-stack · AI · Work in progress",
    summary:
      "AI-powered marketing assistant for small businesses: imports store data, finds marketing opportunities with the Claude API and turns them into Instagram posts.",
    highlights: [
      "Spreadsheet import with row-by-row validation and revert",
      "AI insights with monthly limits per plan",
      "JWT session in an httpOnly cookie, Zod validation, parameterized SQL",
    ],
    tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Claude API"],
    image: "/projects/wave.webp",
    links: [],
    note: "Private repository",
  },
  {
    slug: "aurora-studio",
    title: "Aurora Studio",
    kind: "Website · Landing page",
    summary:
      "Responsive landing page for a digital agency, with services, portfolio and a working quote request form.",
    highlights: [
      "Dark theme with gradient highlights",
      "Quote form that sends emails with EmailJS",
      "Fast loading and mobile-first layout",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS"],
    image: "/projects/aurora-studio.webp",
    links: [{ label: "Live demo", href: "https://aurora-studio-chi.vercel.app" }],
  },
  {
    slug: "arte-aconchego",
    title: "Arte & Aconchego",
    kind: "Website · Landing page",
    summary:
      "Landing page for a handmade crafts store, with a product showcase and a warm, earthy visual style.",
    highlights: [
      "Product showcase with photos and prices",
      "Content blocks about quality and value",
      "Responsive layout that highlights product photos",
    ],
    tech: ["React", "Vite", "CSS3"],
    image: "/projects/arte-aconchego.webp",
    links: [{ label: "Repository", href: "https://github.com/Victor-l-dev/art-landing-page" }],
  },
];

export const stack = [
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "Tailwind CSS"] },
  { group: "Mobile", items: ["React Native", "Expo"] },
  { group: "Back end", items: ["Java", "Spring Boot", "Spring Security", "Node.js", "Express", "REST APIs", "JWT"] },
  { group: "Data & tools", items: ["PostgreSQL", "MySQL", "Flyway", "Docker", "Git", "Vercel"] },
];

export const experience = [
  {
    title: "Junior IT Analyst",
    place: "StepWise",
    period: "Sep 2025 – present",
    text: "Building interactive analytics dashboards for the company's platform: responsive interfaces, data visualizations and integration with APIs and SQL databases.",
  },
  {
    title: "Associate's degree in Systems Analysis and Development",
    place: "SENAI Antônio Adolpho Lobbe College of Technology",
    period: "Graduated",
    text: "Software development, databases, software engineering and team projects such as Smart Clinic and Godoc.",
  },
];
