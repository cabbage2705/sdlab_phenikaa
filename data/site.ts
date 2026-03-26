export const siteConfig = {
  name: "SD Lab",
  shortName: "SD Lab",
  fullName: "Simulation and Design Lab",
  siteUrl: "http://localhost:3000",
  description:
    "A responsive academic sample website for the Simulation and Design Lab.",
  department: "Simulation, Modeling, and Design Studies",
  institution: "Hosted by a sample research university",
  tagline:
    "Sample research, sample projects, and sample academic content for a clean university-lab website.",
  email: "hello@sdlab-demo.edu",
  address: ["Sample Research Building", "Sample Campus", "Hanoi, Vietnam"],
};

export const homeHighlights = [
  { label: "Sample research themes", value: "4" },
  { label: "Sample facilities", value: "5" },
  { label: "Sample team groups", value: "4" },
  { label: "Sample project tracks", value: "4" },
];

export const welcomeContent = {
  title: "Welcome to SD Lab",
  paragraphs: [
    "This website is a sample front end for the Simulation and Design Lab. It is intentionally structured like a real academic lab website, but the copy, people, projects, and publication entries are all demo content.",
    "The goal is to keep the site clean, content-first, and easy to scan. Each page now uses shorter sample text so the interface feels more consistent and less cluttered.",
  ],
  figure: {
    src: "/media/photo-lab.svg",
    alt: "Sample illustrated laboratory interior.",
    caption: "Sample lab illustration used as a neutral placeholder visual.",
  },
};

export const institutionBlock = {
  title: "About the host institution",
  paragraphs: [
    "This section is also sample content. It stands in for the kind of short university introduction often placed near the bottom of a laboratory homepage.",
    "The wording is intentionally general so the focus stays on layout, spacing, and information hierarchy rather than on real institutional details.",
  ],
  figure: {
    src: "/media/photo-campus.svg",
    alt: "Sample illustrated campus facade.",
    caption: "Sample campus illustration used for the institutional block.",
  },
};

export const contactDetails = [
  {
    label: "General email",
    value: siteConfig.email,
  },
  {
    label: "Office location",
    value: "Level 5, Sample Research Building",
  },
  {
    label: "Visiting hours",
    value: "By appointment",
  },
];

export const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Research", href: "/research" },
      { label: "Publications", href: "/publications" },
      { label: "Facilities", href: "/lab-facilities" },
      { label: "People", href: "/people" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Student projects", href: "/student-projects" },
      { label: "Vacancies", href: "/vacancies" },
      { label: "News", href: "/news" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
];
