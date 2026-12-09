export type ServiceCategory =
  | "All"
  | "QA/QC & Safety"
  | "Manufacturing & Tech"
  | "Building & MEP"
  | "Design & Build";

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  shortDescription: string;
  description: string;
  deliverables: string[];
  standards: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const SITE_CONFIG = {
  name: "BMV Engineers",
  shortName: "bmv",
  tagline: "Engineering Excellence With Innovation & Precision",
  description:
    "BMV Engineers delivers mechanical and civil QA/QC, workplace safety services, multi-axis CNC machining, MEP & HVAC, and 3D printing across Kerala and industrial sites.",
  domain: "https://bmvengineers.com",
  email: "hrbmvengineers@gmail.com",
  phoneDisplay: "+91 90744 50935",
  whatsappNumber: "919074450935",
  whatsappUrl:
    "https://wa.me/919074450935?text=Hello%20BMV%20Engineers%2C%20I%20would%20like%20to%20discuss%20an%20engineering%20project.",
  instagramUrl: "https://www.instagram.com/bmv_engineers",
  linkedinUrl: "https://linkedin.com",
  address: {
    lines: [
      "Door No: 2951/A, Ground Floor, Neeloth Plaza",
      "Holy Cross IMT Road, East Nadakkavu",
      "Opp Malayala Manorama, Wayanad Road",
      "Kozhikode, Kerala",
    ],
    full: "Door No: 2951/A, Ground Floor, Neeloth Plaza, Holy Cross IMT Road, East Nadakkavu, Opp Malayala Manorama, Wayanad Road, Kozhikode, Kerala",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Neeloth+Plaza+East+Nadakkavu+Kozhikode",
  },
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 6:00 PM IST" },
    { days: "Sunday", time: "By Appointment" },
  ],
};

export const NAV_LINKS = [
  { href: "/", label: "INSPIRATION" },
  { href: "/services", label: "SERVICES" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "QA/QC & Safety",
  "Manufacturing & Tech",
  "Building & MEP",
  "Design & Build",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "mechanical-qa-qc",
    code: "ENG-01",
    title: "Mechanical QA/QC",
    category: "QA/QC & Safety",
    featured: true,
    image: "/images/industrial-plant.jpg",
    imageAlt: "Industrial piping installation and mechanical QA/QC inspection",
    shortDescription:
      "Precision inspection, welding verification, and pressure-system compliance.",
    description:
      "Ensuring mechanical systems, fabrication assemblies, and plant piping meet international quality benchmarks through systematic inspection, NDT coordination, and rigorous documentation.",
    deliverables: [
      "Welding & NDT Inspection Coordination",
      "Piping, Vessel & Dimensional Verification",
      "ITP Preparation & Quality Dossiers",
      "Rotating & Static Equipment QA Audits",
    ],
    standards: ["ASME", "ISO 9001", "AWS D1.1"],
  },
  {
    id: "civil-qa-qc",
    code: "ENG-02",
    title: "Civil QA/QC",
    category: "QA/QC & Safety",
    featured: true,
    image: "/images/construction-crane.jpg",
    imageAlt: "Multi-story concrete structural construction and tower crane",
    shortDescription:
      "Structural reliability, material testing oversight, and site compliance.",
    description:
      "Delivering long-term structural integrity across foundations, concrete pours, reinforcement detailing, and civil infrastructure through disciplined field inspection and compliance reporting.",
    deliverables: [
      "Concrete & Rebar Quality Control",
      "Structural Steel & Earthwork Audits",
      "Material Submittal & Lab Test Review",
      "As-Built Verification & Punch Listing",
    ],
    standards: ["ASTM", "IS Codes", "ACI"],
  },
  {
    id: "safety-services",
    code: "ENG-03",
    title: "Safety Services",
    category: "QA/QC & Safety",
    featured: true,
    image: "/images/industrial-plant.jpg",
    imageAlt: "Engineer wearing safety helmet supervising industrial site work",
    shortDescription:
      "Proactive HSE engineering, risk assessments, and site safety compliance.",
    description:
      "Comprehensive occupational health, safety, and environmental (HSE) solutions built to protect workforces, minimize operational hazards, and maintain full statutory compliance.",
    deliverables: [
      "HIRA & Method Statement Audits",
      "Site HSE Supervision & Toolbox Programs",
      "Permit-to-Work & PPE Compliance Systems",
      "Emergency Preparedness & Safety Audits",
    ],
    standards: ["ISO 45001", "OSHA", "NEBOSH"],
  },
  {
    id: "cnc-machining",
    code: "MFG-04",
    title: "CNC Machining",
    category: "Manufacturing & Tech",
    featured: true,
    image: "/images/cnc-machining.jpg",
    imageAlt: "Precision 5-axis CNC machining centers on shop floor",
    shortDescription:
      "High-tolerance multi-axis machining for custom industrial components.",
    description:
      "High-precision CNC milling and turning services engineered for tight tolerances, repeatable batch production, and bespoke industrial components across metals and engineering polymers.",
    deliverables: [
      "Precision Turning & Multi-Axis Milling",
      "Custom Jigs, Fixtures & Flanges",
      "Tight-Tolerance Batch Production",
      "First-Article Dimensional Inspection",
    ],
    standards: ["ISO 2768", "GD&T", "±0.01 mm"],
  },
  {
    id: "3d-printing",
    code: "MFG-05",
    title: "3D Printing",
    category: "Manufacturing & Tech",
    image: "/images/prototypes-3d.jpg",
    imageAlt: "3D printer creating functional mechanical prototypes alongside CAD workstation",
    shortDescription:
      "Rapid prototyping and functional additive manufacturing parts.",
    description:
      "Accelerating product development and maintenance turnaround with industrial additive manufacturing for functional prototypes, custom enclosures, and low-volume end-use parts.",
    deliverables: [
      "Rapid CAD-to-Part Prototyping",
      "Functional Polymer & Composite Parts",
      "Fit-Check & Assembly Mockups",
      "Reverse-Engineering Replacement Parts",
    ],
    standards: ["CAD/CAM", "DFAM", "Rapid Turnaround"],
  },
  {
    id: "mep-hvac",
    code: "BLD-06",
    title: "MEP & HVAC",
    category: "Building & MEP",
    image: "/images/industrial-plant.jpg",
    imageAlt: "Mechanical piping and facility MEP systems",
    shortDescription:
      "Integrated mechanical, electrical, plumbing, and climate control systems.",
    description:
      "End-to-end engineering, installation oversight, testing, commissioning, and preventive maintenance of Mechanical, Electrical, Plumbing, and HVAC infrastructure.",
    deliverables: [
      "HVAC Load Calculation & Ducting Layout",
      "Electrical & Plumbing Coordination",
      "Testing, Adjusting & Balancing (TAB)",
      "Preventive Maintenance & Retrofits",
    ],
    standards: ["ASHRAE", "NBC", "IEC"],
  },
  {
    id: "building-services",
    code: "BLD-07",
    title: "Building Services",
    category: "Building & MEP",
    image: "/images/construction-crane.jpg",
    imageAlt: "Commercial building construction and engineering services",
    shortDescription:
      "Integrated facility engineering for efficiency, durability, and lifecycle value.",
    description:
      "Comprehensive building engineering and facility maintenance services focused on structural reliability, energy performance, utility optimization, and sustainable asset lifecycle management.",
    deliverables: [
      "Commercial & Industrial Facility Audits",
      "Utility Systems & Energy Optimization",
      "Preventive & Corrective Maintenance",
      "Turnkey Technical Fit-Out Support",
    ],
    standards: ["ISO 50001", "Green Building", "Lifecycle QA"],
  },
  {
    id: "interior-designing",
    code: "DSN-08",
    title: "Interior Designing",
    category: "Design & Build",
    image: "/images/architecture-concrete.jpg",
    imageAlt: "Minimalist modern architectural interior atrium",
    shortDescription:
      "Functional, modern interior architecture backed by engineering rigor.",
    description:
      "Crafting contemporary commercial, workspace, and residential interiors that unite clean spatial ergonomics, acoustic and lighting performance, and durable material execution.",
    deliverables: [
      "Space Planning & 3D Visualization",
      "Custom Joinery & Lighting Integration",
      "MEP-Coordinated Ceiling & Partition Plans",
      "Turnkey Site Supervision & Handover",
    ],
    standards: ["Ergonomics", "BIM / CAD", "Turnkey"],
  },
  {
    id: "landscaping-development",
    code: "DSN-09",
    title: "Landscaping & Development",
    category: "Design & Build",
    image: "/images/architecture-concrete.jpg",
    imageAlt: "Architectural concrete structure and site development",
    shortDescription:
      "Sustainable exterior environments, grading, and civil site development.",
    description:
      "Designing and developing resilient outdoor environments for campuses, industrial estates, and commercial properties—combining drainage engineering, hardscaping, and sustainable greenery.",
    deliverables: [
      "Site Grading & Stormwater Drainage",
      "Hardscape Pathways & Retaining Works",
      "Sustainable Planting & Irrigation Systems",
      "Campus & Commercial Exterior Development",
    ],
    standards: ["Sustainable Design", "Site Civil", "Drainage QA"],
  },
];

export const HERO_SLIDES = [
  {
    id: "cnc",
    tabLabel: "CNC MACHINING",
    eyebrow: "SOLUTIONS FOR",
    title: "PRODUCTION",
    image: "/images/cnc-machining.jpg",
    href: "/services#cnc-machining",
  },
  {
    id: "mechanical",
    tabLabel: "MECHANICAL QA/QC",
    eyebrow: "CERTIFIED INSPECTION",
    title: "MECHANICAL QA/QC",
    image: "/images/industrial-plant.jpg",
    href: "/services#mechanical-qa-qc",
  },
  {
    id: "civil",
    tabLabel: "CIVIL QA/QC",
    eyebrow: "STRUCTURAL INTEGRITY",
    title: "CIVIL QA/QC",
    image: "/images/construction-crane.jpg",
    href: "/services#civil-qa-qc",
  },
  {
    id: "safety",
    tabLabel: "SAFETY SERVICES",
    eyebrow: "OCCUPATIONAL HSE",
    title: "SAFETY SERVICES",
    image: "/images/industrial-plant.jpg",
    href: "/services#safety-services",
  },
  {
    id: "3d",
    tabLabel: "3D PRINTING",
    eyebrow: "ADDITIVE TECH",
    title: "3D PRINTING",
    image: "/images/prototypes-3d.jpg",
    href: "/services#3d-printing",
  },
  {
    id: "company",
    tabLabel: "COMPANY",
    eyebrow: "ABOUT US",
    title: "BMV ENGINEERS",
    image: "/images/architecture-concrete.jpg",
    href: "/about",
  },
];

export const INSPIRE_TABS = [
  {
    id: "safety-culture",
    label: "OCCUPATIONAL SAFETY",
    title: "SAFETY SERVICES",
    description:
      "Protecting workforces on site and in industrial plants through HIRA audits, method statement verification, and active HSE governance.",
    image: "/images/industrial-plant.jpg",
    href: "/services#safety-services",
  },
  {
    id: "cnc-precision",
    label: "CNC PRECISION",
    title: "MULTI-AXIS CNC MACHINING",
    description:
      "Delivering tight-tolerance components, custom flanges, and production fixtures inspected to ISO 2768 and GD&T benchmarks.",
    image: "/images/cnc-machining.jpg",
    href: "/services#cnc-machining",
  },
  {
    id: "civil-control",
    label: "CIVIL QA/QC",
    title: "STRUCTURAL QUALITY CONTROL",
    description:
      "From foundation testing to high-rise steel and concrete audits, ensuring every structural element meets ASTM and IS specifications.",
    image: "/images/construction-crane.jpg",
    href: "/services#civil-qa-qc",
  },
  {
    id: "mep-design",
    label: "BUILDING & MEP",
    title: "MEP, HVAC & ARCHITECTURE",
    description:
      "Integrated mechanical, electrical, plumbing, and interior solutions designed for long-term building performance.",
    image: "/images/architecture-concrete.jpg",
    href: "/services#mep-hvac",
  },
];

export const ROLE_CARDS = [
  { label: "SAFETY MANAGERS", service: "Safety Services" },
  { label: "PLANT ENGINEERS", service: "Mechanical QA/QC" },
  { label: "CIVIL CONTRACTORS", service: "Civil QA/QC" },
  { label: "MANUFACTURERS", service: "CNC Machining" },
  { label: "FACILITY OWNERS", service: "MEP & HVAC" },
];

export const SERVICE_BENTO = [
  {
    title: "ON-SITE QA/QC & SAFETY",
    subtitle: "LEARN MORE",
    image: "/images/industrial-plant.jpg",
    href: "/services#mechanical-qa-qc",
    span: "md:col-span-6",
  },
  {
    title: "ONLINE ENGINEERING CONSULTATION",
    subtitle: "REQUEST SCOPE",
    image: "/images/cnc-machining.jpg",
    href: "/contact",
    span: "md:col-span-6",
  },
  {
    title: "CIVIL INSPECTIONS",
    subtitle: "VIEW SPECS",
    image: "/images/construction-crane.jpg",
    href: "/services#civil-qa-qc",
    span: "md:col-span-4",
  },
  {
    title: "3D PROTOTYPING",
    subtitle: "VIEW SPECS",
    image: "/images/prototypes-3d.jpg",
    href: "/services#3d-printing",
    span: "md:col-span-4",
  },
  {
    title: "BUILDING & INTERIORS",
    subtitle: "VIEW SPECS",
    image: "/images/architecture-concrete.jpg",
    href: "/services#interior-designing",
    span: "md:col-span-4",
  },
];

export const HIGHLIGHTS = [
  {
    tag: "QA/QC",
    title: "TRACEABLE MECHANICAL & WELDING DOSSIERS",
    summary:
      "Structured ITP execution, NDT tracking, and dimensional inspection logs ready for third-party and client audits.",
    image: "/images/industrial-plant.jpg",
    href: "/services#mechanical-qa-qc",
  },
  {
    tag: "MANUFACTURING",
    title: "TIGHT-TOLERANCE CNC & ADDITIVE PRODUCTION",
    summary:
      "Combining multi-axis CNC machining with functional 3D prototyping to accelerate custom industrial part delivery.",
    image: "/images/cnc-machining.jpg",
    href: "/services#cnc-machining",
  },
  {
    tag: "INFRASTRUCTURE",
    title: "INTEGRATED CIVIL, MEP & BUILDING SERVICES",
    summary:
      "Coordinated structural QA/QC, HVAC commissioning, and architectural fit-outs under one accountable engineering team.",
    image: "/images/construction-crane.jpg",
    href: "/services#civil-qa-qc",
  },
];

export const SCHEDULE_ROWS = [
  {
    code: "ISO 9001",
    sub: "QA/QC",
    title: "MECHANICAL & WELDING INSPECTION",
    location: "Industrial Plants & Fabrication Yards • Kerala",
    href: "/contact?service=Mechanical%20QA%2FQC",
  },
  {
    code: "ISO 45001",
    sub: "HSE",
    title: "WORKPLACE SAFETY & HIRA AUDITS",
    location: "Construction & Manufacturing Sites • Kozhikode",
    href: "/contact?service=Safety%20Services",
  },
  {
    code: "±0.01 MM",
    sub: "CNC",
    title: "CUSTOM CNC BATCHES & 3D PROTOTYPING",
    location: "CAD/CAM Production Support • Turnkey Delivery",
    href: "/contact?service=CNC%20Machining",
  },
  {
    code: "ASHRAE",
    sub: "MEP",
    title: "HVAC, MEP & BUILDING COMMISSIONING",
    location: "Commercial & Institutional Facilities • Kerala",
    href: "/contact?service=MEP%20%26%20HVAC",
  },
];

export const VALUES = [
  {
    title: "Precision First",
    description:
      "Whether inspecting a structural weld or milling a custom flange, measurable accuracy guides every decision.",
  },
  {
    title: "Zero-Harm Safety",
    description:
      "Safety is engineered directly into our method statements—protecting teams, schedules, and assets.",
  },
  {
    title: "Practical Innovation",
    description:
      "Uniting foundational civil and mechanical engineering with modern CNC machining and additive manufacturing.",
  },
  {
    title: "Accountable Delivery",
    description:
      "Clear documentation, responsive support from our Kozhikode office, and dependable follow-through.",
  },
];
