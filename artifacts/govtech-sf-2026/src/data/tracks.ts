export interface Track {
  name: string;
  tagline: string;
  subtracks: string[];
}

export const TRACKS: Track[] = [
  {
    name: "GovTech, Civic Innovation & AI for Public Good",
    tagline: "Building and deploying AI in municipal service delivery.",
    subtracks: [
      "Generative AI & Open Data for Municipal Services",
      "Scaling Digital Citizen Portals & Engagement",
    ],
  },
  {
    name: "Data Protection, Privacy & Digital Trust",
    tagline: "What it takes to earn trust with the data cities hold.",
    subtracks: [
      "Privacy by Design for IoT & Municipal Data",
      "Digital Identity & Citizen Consent Frameworks",
    ],
  },
  {
    name: "Responsible AI, Ethics & Global Governance",
    tagline: "Governing and regulating AI at a global level — includes UN policy dialogue.",
    subtracks: [
      "Algorithmic Bias & Automated Decisions",
      "Global AI Policy & Digital Sovereignty",
    ],
  },
  {
    name: "Smart Cities, Connected Transit & Mobility",
    tagline: "How people and goods move through a city built for both.",
    subtracks: [
      "Autonomous Vehicles & Road Infrastructure",
      "Transit Equity & Micro-Mobility",
    ],
  },
  {
    name: "Frontier DeepTech & Robotics in Public Infrastructure",
    tagline: "Where hardware automation meets public works.",
    subtracks: [
      "Robotics in Construction & Public Works",
      "Data Infrastructure for City-Scale Robotics",
    ],
  },
  {
    name: "FinTech for Public Good & Procurement",
    tagline: "How cities pay, and how cities buy.",
    subtracks: [
      "Modernizing Municipal Payments & Tax",
      "Faster Tech Procurement for Cities",
    ],
  },
  {
    name: "Public Health Tech & Municipal Preventative Care",
    tagline: "Publicly-funded preventative health delivered through city systems.",
    subtracks: [
      "Diagnostic & Preventative Wearables",
      "Community Preventative Health Platforms",
    ],
  },
  {
    name: "Geospatial Tech, Housing & Climate Resilience",
    tagline: "Mapping, building, and preparing for what's coming.",
    subtracks: [
      "GIS for Disaster Mapping & Resilience",
      "Tech-Enabled Affordable Housing",
    ],
  },
];
