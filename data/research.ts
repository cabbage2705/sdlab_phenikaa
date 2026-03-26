export type ResearchSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type ResearchArea = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  figure: {
    src: string;
    alt: string;
    caption: string;
  };
  keyPoints: string[];
  sections: ResearchSection[];
};

export const researchAreas: ResearchArea[] = [
  {
    slug: "fundamentals-of-ald",
    title: "Sample Modeling Studies",
    shortTitle: "Sample Modeling",
    summary:
      "A sample research page for methods, conceptual frameworks, and introductory studies.",
    intro:
      "This page is a placeholder for foundational research. It demonstrates how SD Lab can present methods, background context, and core study directions in a compact format.",
    figure: {
      src: "/media/diagram-ald.svg",
      alt: "Sample conceptual diagram.",
      caption: "Sample concept figure used for an introductory research page.",
    },
    keyPoints: [
      "Sample content can stand in for theory, methods, and early-stage studies.",
      "Short summaries help keep the page readable and consistent.",
      "The layout is designed to work even when real project text is added later.",
    ],
    sections: [
      {
        title: "Scope",
        body: [
          "This section can describe what the research theme covers and why it matters in the context of the lab.",
          "For now, it remains generic so the page works as a reusable sample.",
        ],
      },
      {
        title: "Methods",
        body: [
          "This section can later hold summaries of analysis methods, modeling tools, or review approaches.",
        ],
        bullets: [
          "Sample workflow mapping",
          "Sample data review",
          "Sample report structure",
        ],
      },
      {
        title: "Outputs",
        body: [
          "This section can be used for expected outcomes such as internal notes, prototype documents, or publication-ready material.",
        ],
      },
    ],
  },
  {
    slug: "spatial-atomic-layer-deposition",
    title: "Sample Process Design",
    shortTitle: "Sample Process Design",
    summary:
      "A sample research page for planning workflows, system design, and repeatable process structures.",
    intro:
      "This placeholder page is useful for showing how SD Lab might describe process logic, design constraints, and iterative workflow planning.",
    figure: {
      src: "/media/diagram-spatial.svg",
      alt: "Sample process layout diagram.",
      caption: "Sample process-design diagram used as a placeholder figure.",
    },
    keyPoints: [
      "Useful for systems thinking and process planning content.",
      "Supports simple visual explanations and structured subsections.",
      "Keeps the page readable without excessive technical detail.",
    ],
    sections: [
      {
        title: "Process framing",
        body: [
          "This section can explain the design problem, the process steps involved, and the goals of the workflow.",
        ],
      },
      {
        title: "Iteration and review",
        body: [
          "This section can summarize how the team tests, reviews, and improves a workflow through multiple iterations.",
        ],
        bullets: [
          "Sample planning cycle",
          "Sample review checkpoints",
          "Sample revision notes",
        ],
      },
      {
        title: "Implementation notes",
        body: [
          "This section can later contain practical constraints, setup notes, or deployment details for a real project.",
        ],
      },
    ],
  },
  {
    slug: "fluidized-bed-atomic-layer-deposition",
    title: "Sample Experimental Platforms",
    shortTitle: "Sample Platforms",
    summary:
      "A sample page for experimental spaces, prototype systems, and evaluation platforms.",
    intro:
      "This placeholder topic shows how SD Lab can present testing spaces, shared setups, and practical experimental workflows using the same research page structure.",
    figure: {
      src: "/media/diagram-fluidized.svg",
      alt: "Sample experimental platform diagram.",
      caption: "Sample platform diagram used to represent testing or setup-based work.",
    },
    keyPoints: [
      "Useful for describing facilities and prototype platforms.",
      "Can support setup, validation, and documentation content.",
      "Designed as a neutral sample rather than a real project page.",
    ],
    sections: [
      {
        title: "Platform overview",
        body: [
          "This section can describe the purpose of a shared setup, prototype bench, or experimental platform in the lab.",
        ],
      },
      {
        title: "Testing workflow",
        body: [
          "This section can explain how the platform is used, how results are reviewed, and how changes are documented.",
        ],
        bullets: [
          "Sample setup checklist",
          "Sample trial sequence",
          "Sample evaluation notes",
        ],
      },
      {
        title: "Use cases",
        body: [
          "This section can list example tasks, educational uses, or project scenarios supported by the platform.",
        ],
      },
    ],
  },
  {
    slug: "applications-of-ald",
    title: "Sample Applied Projects",
    shortTitle: "Sample Applications",
    summary:
      "A sample page for demonstration projects, outputs, and application-focused examples.",
    intro:
      "This page is a generic stand-in for project outcomes and use cases. It shows how SD Lab can present practical examples without relying on real confidential work.",
    figure: {
      src: "/media/diagram-applications.svg",
      alt: "Sample project map.",
      caption: "Sample overview figure linking themes, outputs, and possible applications.",
    },
    keyPoints: [
      "Good for showing example outputs and project directions.",
      "Lets the site keep a realistic structure while using only sample content.",
      "Can later be replaced with real case studies if needed.",
    ],
    sections: [
      {
        title: "Project examples",
        body: [
          "This section can summarize a few example applications, case studies, or deployment ideas in a short and readable format.",
        ],
      },
      {
        title: "Expected outputs",
        body: [
          "This section can list outputs such as sample reports, concept demonstrations, teaching material, or prototype reviews.",
        ],
        bullets: [
          "Sample case note",
          "Sample visual report",
          "Sample review presentation",
        ],
      },
      {
        title: "Future extension",
        body: [
          "This section can describe how a sample page like this may later expand into real application stories or collaboration summaries.",
        ],
      },
    ],
  },
];

export function getResearchArea(slug: string) {
  return researchAreas.find((area) => area.slug === slug);
}
