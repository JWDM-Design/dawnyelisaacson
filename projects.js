/* =========================================================
   EDIT THIS FILE to update your website.
   Everything visitors see — your info and your projects —
   comes from here. You never need to touch the other files.
   ========================================================= */

window.SITE = {
  name: "Dawnyel Isaacson",

  // One or two sentences under your name at the top of the page.
  tagline: "Collecting, aggregating, and visualizing data. I transforms complex concepts into easy to understand visuals resulting in reliable, decision-ready insights.",

  // The "About" section near the bottom of the page.
  about: "With a master's in Big Data Analytics from San Diego State University combined with 27 years in the Nuclear Industry. I like projects that start with a real questions and end with click on and explore insightful data visualizations.",

  // GitHub username. When you rename your account, change ONLY this line
  // to "dawnyelisaacson" and every project link updates automatically.
  githubUser: "JWDM-Design",

  // Paste your full LinkedIn address between the quotes,
  // e.g. "https://www.linkedin.com/in/dawnyelisaacson".
  // Left empty, the LinkedIn link stays hidden.
  linkedin: "",

  // Your email address (optional). Left empty, it stays hidden.
  email: "",

  // Upload your resume to this repository as resume.pdf
  // (or change this name to match your file).
  resume: "resume.pdf",
};

/* ---------------------------------------------------------
   PROJECTS
   Each project is one block between { and }.
   published: true  -> shows on the site
   published: false -> hidden (use for future projects)

   repo:   the repository name on GitHub (for the "View code" link)
   live:   the full web address of the live map/site, if there is one
   images: put image files in an "images" folder, then list them like
           { src: "images/bike-map.png", alt: "...", caption: "..." }
   --------------------------------------------------------- */

window.PROJECTS = [
  {
    id: "sd-bike-restaurants",
    published: true,
    title: "Eating along San Diego's bike paths",
    summary: "An interactive web map that links restaurants and their ratings to San Diego's bike paths, so riders can see where the good food is along their route.",
    category: "Web map",
    year: "2025",
    tools: ["HTML", "JavaScript"],
    data: {
      sources: [
        "San Diego bike path network",
        "Restaurant locations and ratings",
      ],
      steps: [
        "Collected bike path lines and restaurant point locations.",
        "Cleaned the restaurant records and joined in their ratings.",
        "Matched restaurants to the paths they sit along.",
        "Prepared the layers for the web map.",
      ],
    },
    visuals: {
      description: "Bike paths and rated restaurants are layered on one map, so riders can compare their food options along each route.",
      images: [],
    },
    repo: "SD-Bike-Map-w-Restaurant-Ratings-",
    live: "",
  },
  {
    id: "web-mapping-portfolio",
    published: true,
    title: "Web mapping portfolio",
    summary: "A collection of the web maps I built while learning web cartography, from embedding a basic map to publishing styled, interactive layers.",
    category: "Web map",
    year: "2025",
    tools: ["HTML", "CSS", "JavaScript"],
    data: {
      sources: ["Varies by map"],
      steps: [
        "Built each map as its own exercise.",
        "Gathered them into one site so they can be browsed together.",
      ],
    },
    visuals: {
      description: "Each map in the collection practices a different web-mapping skill: basemaps, markers, popups, and layer styling.",
      images: [],
    },
    repo: "Disaacson.github.io-",
    live: "",
  },
  {
    id: "arcgis-map",
    published: true,
    title: "ArcGIS web map",
    summary: "A map built and published with ArcGIS as part of my web mapping coursework.",
    category: "Web map",
    year: "2025",
    tools: ["ArcGIS"],
    data: {
      sources: ["Add the datasets you used here"],
      steps: ["Add the steps you took to prepare the data here."],
    },
    visuals: {
      description: "Describe how you styled the map and why.",
      images: [],
    },
    repo: "MOD-5-ARCGis-Map",
    live: "",
  },
  {
    id: "embedded-map",
    published: true,
    title: "Embedded web map",
    summary: "An exercise in embedding an interactive map inside a web page.",
    category: "Web map",
    year: "2025",
    tools: ["HTML"],
    data: {
      sources: ["Add the datasets you used here"],
      steps: ["Add the steps you took to prepare the data here."],
    },
    visuals: {
      description: "Describe what the map shows and how it's styled.",
      images: [],
    },
    repo: "MOD-4-Exercise-Embed-Map-",
    live: "",
  },
  {
    id: "bda594",
    published: true,
    title: "Business data analytics notebooks",
    summary: "Python notebooks from my Fall 2025 business data analytics course at SDSU, covering data cleaning, analysis, and visualization.",
    category: "Data analysis",
    year: "2025",
    tools: ["Python", "Jupyter"],
    data: {
      sources: ["Course datasets"],
      steps: [
        "Loaded and inspected raw datasets.",
        "Cleaned and reshaped the data for analysis.",
        "Summarized results with tables and charts.",
      ],
    },
    visuals: {
      description: "Charts built in the notebooks to explain each finding.",
      images: [],
    },
    repo: "BDA594-Dada",
    live: "",
  },
  {
    id: "sdsu-bda-problems",
    published: true,
    title: "SDSU analytics problem sets",
    summary: "My worked answers to classroom problems from SDSU's Fall 2025 business data analytics program.",
    category: "Data analysis",
    year: "2025",
    tools: ["Python"],
    data: {
      sources: ["Course problem sets"],
      steps: ["Solved each problem and documented the approach."],
    },
    visuals: {
      description: "",
      images: [],
    },
    repo: "SDSU-FALL-2025-BDA",
    live: "",
  },

  /* ----- FUTURE PROJECTS (hidden until published: true) ----- */
  {
    id: "final-project",
    published: false,
    title: "Final project",
    summary: "Describe your final project in one or two sentences.",
    category: "Web map",
    year: "2026",
    tools: [],
    data: { sources: [], steps: [] },
    visuals: { description: "", images: [] },
    repo: "",
    live: "",
  },
  {
    id: "future-project-2",
    published: false,
    title: "Future project",
    summary: "",
    category: "",
    year: "",
    tools: [],
    data: { sources: [], steps: [] },
    visuals: { description: "", images: [] },
    repo: "",
    live: "",
  },
  {
    id: "future-project-3",
    published: false,
    title: "Future project",
    summary: "",
    category: "",
    year: "",
    tools: [],
    data: { sources: [], steps: [] },
    visuals: { description: "", images: [] },
    repo: "",
    live: "",
  },
];
