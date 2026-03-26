export type NavLink = {
  label: string;
  href: string;
  description?: string;
  children?: NavLink[];
};

export const navItems: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  {
    label: "Research",
    href: "/research",
    description: "Sample research themes used to demonstrate the site structure.",
    children: [
      {
        label: "Sample Modeling Studies",
        href: "/research/fundamentals-of-ald",
        description: "A compact sample page for theory, methods, and foundations.",
      },
      {
        label: "Sample Process Design",
        href: "/research/spatial-atomic-layer-deposition",
        description: "A sample page for workflows, systems, and process planning.",
      },
      {
        label: "Sample Experimental Platforms",
        href: "/research/fluidized-bed-atomic-layer-deposition",
        description: "A sample page for facilities, prototypes, and testing setups.",
      },
      {
        label: "Sample Applied Projects",
        href: "/research/applications-of-ald",
        description: "A sample page for use cases, outputs, and deployment ideas.",
      },
    ],
  },
  { label: "Publications", href: "/publications" },
  { label: "Lab facilities", href: "/lab-facilities" },
  { label: "Galeries", href: "/galeries" },
  {
    label: "People",
    href: "/people",
    description: "Sample team structure, current members, and archived members.",
    children: [
      {
        label: "Former members",
        href: "/people/former-members",
        description: "Archived sample profiles for alumni and past contributors.",
      },
    ],
  },
  { label: "Student projects", href: "/student-projects" },
  { label: "Vacancies", href: "/vacancies" },
  { label: "Contact us", href: "/contact-us" },
];
