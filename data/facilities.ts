export type Facility = {
  name: string;
  category: string;
  description: string;
  image: string;
  caption: string;
};

export const facilityInventory = [
  "Sample workstation cluster for simulation and review work",
  "Sample prototype bench for mock setup and layout testing",
  "Sample measurement corner for simple evaluation tasks",
  "Sample collaboration room for workshops and group review",
  "Sample archive area for reports, boards, and project material",
];

export const facilities: Facility[] = [
  {
    name: "Sample workstation cluster",
    category: "Digital workspace",
    description:
      "A sample area representing modeling, documentation, and general computer-based research work.",
    image: "/media/diagram-spatial.svg",
    caption: "Sample workspace illustration used as a generic digital-lab visual.",
  },
  {
    name: "Sample prototype bench",
    category: "Prototype area",
    description:
      "A sample area for layout checks, physical mockups, and simple design-review sessions.",
    image: "/media/photo-lab.svg",
    caption: "Sample bench illustration used as a neutral prototype-space placeholder.",
  },
  {
    name: "Sample testing platform",
    category: "Testing",
    description:
      "A sample platform for trial runs, setup validation, and short evaluation routines.",
    image: "/media/diagram-fluidized.svg",
    caption: "Sample testing-platform illustration used as a generic process visual.",
  },
  {
    name: "Sample review wall",
    category: "Visualization",
    description:
      "A sample zone for charts, visual summaries, and design-review material during meetings.",
    image: "/media/photo-micrographs.svg",
    caption: "Sample visual-review board used as a placeholder for analysis content.",
  },
  {
    name: "Sample collaboration room",
    category: "Shared space",
    description:
      "A sample room for seminars, small group discussions, and student project presentations.",
    image: "/media/photo-seminar.svg",
    caption: "Sample collaboration-room illustration used for workshop and meeting scenes.",
  },
];
