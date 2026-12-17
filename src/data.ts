export const skills = {
  Frontend: [
    "React.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
  ],
  Backend: ["Node.js", "Express.js", "REST APIs", "Python", "FastAPI", "PHP"],
  Database: ["MongoDB", "Mongoose", "Data persistence", "API workflows"],
  Tools: ["Git", "GitHub", "Postman", "VS Code", "Clerk Auth", "OpenAI API"],
};

export const education = [
  {
    period: "2025 — 2027",
    course: "M.Sc. Computer Applications",
    institute: "MES Abasaheb Garware College, Pune",
    meta: "Pursuing",
  },
  {
    period: "2021 — 2025",
    course: "B.Sc. Computer Science",
    institute: "MES Abasaheb Garware College, Pune",
    meta: "Completed",
  },
  {
    period: "2019 — 2021",
    course: "Higher Secondary Education",
    institute: "Shri Jayntrao Wanjari Junior College, Wadoda, Nagpur",
    meta: "12th",
  },
  {
    period: "2015 — 2019",
    course: "Secondary School Education",
    institute: "Annasaheb Dange Public School, Ashta, Sangli",
    meta: "10th",
  },
];

export const certifications = [
  {
    title: "Cloud 101",
    provider: "Anthropic Academy",
    link: "https://verify.skilljar.com/c/fhuz8cgfrvej",
  },
  {
    title: "Postman API Beginner",
    provider: "Postman",
    link: "https://verify.skilljar.com/c/c4cp75rd6hi9",
  },
];

export const contactLinks = {
  email: "mailto:tanmaypawar200@gmail.com",
  phone: "tel:+919022620336",
  github: "https://github.com/tanmaypawar4912",
  linkedin: "https://www.linkedin.com/in/tanmay-pawar315835821",
};

export const projects = [
  {
    title: "CareerForge AI",
    category: "Career tools",
    image: "/carrerForge-preview.jpeg",
    url: "",
    description:
      "Compare a resume with a job description, find missing skills and practice for the interview.",
    stack: ["React", "FastAPI", "Python", "MongoDB", "Clerk", "Groq", "Gemini"],
    features: [
      "Build an ATS-friendly resume and check its match score.",
      "Match candidates to job requirements in the recruiter view.",
      "Practice AI-generated questions and review interview feedback.",
    ],
  },
  {
    title: "AutoLux",
    category: "Automotive marketplace",
    image: "/autoLux-preview.jpg",
    url: "https://auto-lux-frontend.vercel.app/",
    description:
      "Browse used cars, compare up to three vehicles side by side and book a test drive.",
    stack: [
      "React 19",
      "TypeScript",
      "Express 5",
      "MongoDB",
      "Tailwind CSS",
      "Clerk",
      "Cloudinary",
    ],
    features: [
      "Filter listings, view photos and reviews, and save a shortlist.",
      "Estimate vehicle value and submit a seller listing.",
      "Manage bookings, enquiries, listings and reviews from an admin dashboard.",
    ],
  },
  {
    title: "Safar Logistics",
    category: "Logistics & dispatch",
    image: "/safar.jpg",
    url: "https://safar-frontend-nine.vercel.app/",
    description:
      "Manage bookings and dispatches, track cash on delivery and reconcile driver payouts.",
    stack: ["React", "Node.js", "Express.js", "Vite", "JWT"],
    features: [
      "Validate booking details before dispatch.",
      "Track driver commissions and payouts in a ledger.",
      "Record cash collections and test payment status changes with automated tests.",
    ],
  },
  {
    title: "TaskFlow",
    category: "Productivity",
    image: "/TaskFlow-preview.jpg",
    url: "https://task-flow-frontend-dusky.vercel.app/",
    description:
      "Plan daily priorities, find tasks with filters and follow progress in a personal dashboard.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Google OAuth",
      "JWT",
    ],
    features: [
      "Sign in with Google or email and restore a session.",
      "Edit, duplicate, complete and restore tasks.",
      "Review progress charts and manage appearance and notification preferences.",
    ],
  },
];
