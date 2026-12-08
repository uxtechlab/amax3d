export type PortfolioCategory = 'all' | 'plant' | 'defense' | 'civil';
export type ConversionTab = 'rfq' | 'training';
export type EngagementTrackOption =
  | 'Technical Training Program'
  | 'Turnkey Lab Setup Consultancy'
  | 'Combined Turnkey Lab Setup + Training';

export interface AssetSlot {
  slotId: string;
  src: string;
  filename: string;
  alt: string;
  category: 'scale-model' | 'uav' | 'facility' | 'training' | 'cohort';
}

export const GENERATED_ASSETS = {
  heroTrainingDrone: '/src/assets/images/hero_training_drone_1796726943017.jpg',
  infraFdmFleet: '/src/assets/images/infra_fdm_fleet_1796726941670.jpg',
  seg1DfamPrototyping: '/src/assets/images/seg1_dfam_prototyping_1796726940980.jpg',
  seg2TurnkeyDroneLab: '/src/assets/images/seg2_turnkey_drone_lab_1796726942724.jpg',
} as const;

export const COMPANY_CONTACT = {
  brandName: 'AMAX 3D TECHNOLOGIES',
  tagline: 'Engineered to Build. Driven to Fly.',
  established: 'Est. 2020 • Bhilai, C.G. • GeM & MSME',
  address: 'Near Friends Cafe, Gurunanak Market, Vaishali Nagar, Bhilai – 490023, Chhattisgarh, India',
  reachNote: 'PAN-India Service, Delivery & On-Site Training Reach',
  phoneDisplay: '+91 70004 25042',
  phoneDial: '+917000425042',
  whatsappNumber: '917000425042',
  email: 'amax3dtechnologies@gmail.com',
  instagramHandle: '@amax3dt',
  instagramUrl: 'https://instagram.com/amax3dt',
} as const;

export const HERO_CAPABILITY_TABS = {
  additive: {
    id: 'additive' as const,
    label: '01. Additive & Models',
    kicker: 'Segment 01 • Industrial Fabrication & DfAM',
    headline: 'Drawing-Verified 3D Printing & Exhibition Scale Models',
    summary:
      '8-unit FDM production fleet and 2-unit high-resolution SLA bay converting 2D industrial layouts and 3D CAD into functional prototypes, engineering polymer parts, and flight-case plant replicas.',
    highlights: [
      'Direct 2D industrial drawing to 3D CAD reconstruction',
      'Compulsory on-site facility survey for complex plant models',
      'Flight-case & modular knock-down exhibition deliverables',
    ],
  },
  uav: {
    id: 'uav' as const,
    label: '02. UAV Training',
    kicker: 'Segment 02 • Drone Systems & Institutional Labs',
    headline: 'Hardware-Backed UAV Engineering & Turnkey Lab Setup',
    summary:
      'Structured 2-day workshops to 2-week intensive bootcamps covering flight physics, airframe assembly, avionics calibration, simulation conditioning, and small-drone/FPV operations—with 100% of equipment supplied by Amax 3D.',
    highlights: [
      'Led by ex-IIT expert & UAV-certified trainers (9+ yrs experience)',
      'Simulation-first progression before live small-drone & FPV flights',
      'Turnkey Drone Lab & 3D Printing Lab commissioning consultancy',
    ],
  },
};

export const HERO_TRUST_METRICS = [
  {
    value: '50+',
    label: 'Industrial Projects Completed',
    detail: 'Plant scale models, PSU engineering replicas & functional prototypes',
  },
  {
    value: '500+',
    label: '3D Printed Models Delivered',
    detail: 'Precision FDM & SLA polymer components across India',
  },
  {
    value: '30+',
    label: 'Institutes Trained',
    detail: 'Hands-on UAV and 3D printing programs for colleges & forces',
  },
] as const;

export const VENDOR_READINESS_BADGES = [
  {
    code: 'PROCUREMENT 01',
    title: 'GeM Registered',
    description: 'Government e-Marketplace verified procurement readiness for PSUs, ministries, and academic institutes.',
  },
  {
    code: 'PROCUREMENT 02',
    title: 'MSME / Udyam Certified',
    description: 'Registered Indian micro/small engineering enterprise compliant with institutional vendor onboarding.',
  },
  {
    code: 'PROCUREMENT 03',
    title: 'GST Registered Firm',
    description: 'Compliant B2B, PSU, defense, and institutional tax invoicing across all states in India.',
  },
] as const;

export const LAB_HARDWARE_INVENTORY = [
  {
    system: 'FDM Production Fleet',
    configuration: '8 FDM 3D Printers (incl. industrial-grade)',
    application: 'Functional mechanical parts, reinforced polymers & large multi-part assemblies.',
  },
  {
    system: 'High-Resolution SLA Fleet',
    configuration: '2 SLA 3D Printers + Ultrasonic Bay',
    application: 'Intricate resin parts, miniature plant valves, micro-piping & smooth display finishes.',
  },
  {
    system: 'Finishing & Assembly Bay',
    configuration: 'In-house fabrication & finishing equipment',
    application: 'Surface finishing, technical color coding, electrical integration & flight cases.',
  },
  {
    system: 'Mobile Training Fleet',
    configuration: 'Portable drone & 3D printing kits',
    application: 'Rapid on-campus deployment for college workshops & defense force training.',
  },
  {
    system: 'Turnkey Lab Consultancy',
    configuration: 'End-to-end 3D & Drone Lab setup',
    application: 'Hardware provisioning, repair & diagnostic toolkits, calibration rigs & faculty training.',
  },
] as const;

export const LAB_VISUAL_CARDS: (AssetSlot & { title: string; subtitle: string })[] = [
  {
    slotId: 'LAB-01',
    src: '/assets/lab-sla-ultrasonic-cleaning.jpg',
    filename: '/assets/lab-sla-ultrasonic-cleaning.jpg',
    alt: 'SLA resin photopolymer 3D printing and ultrasonic cleaning bay at Amax 3D Technologies',
    title: 'SLA Resin & Ultrasonic Cleaning',
    subtitle: 'Fine-detail resin post-processing for miniature plant valves and micro-piping assemblies.',
    category: 'facility',
  },
  {
    slotId: 'LAB-02',
    src: '/assets/lab-cad-design-session.jpg',
    filename: '/assets/lab-cad-design-session.jpg',
    alt: 'CAD modeling and digital engineering workstation at Amax 3D Technologies',
    title: 'CAD & Digital Engineering Bay',
    subtitle: 'Translating 2D plant schematics and scaled technical layouts into verified 3D assemblies.',
    category: 'facility',
  },
  {
    slotId: 'LAB-03',
    src: GENERATED_ASSETS.infraFdmFleet,
    filename: '/assets/infra-fdm-fleet.jpg',
    alt: 'Row of enclosed industrial FDM 3D printers printing reinforced black polymer brackets',
    title: 'Industrial & Production FDM Fleet (8 Units)',
    subtitle: 'Dedicated multi-printer production capacity for reinforced polymers and large multi-part builds.',
    category: 'facility',
  },
];

export const QA_STANDARDS = {
  additive: {
    segmentTag: 'Segment 01 Quality Protocol',
    title: 'Additive Manufacturing & Scale-Model QA',
    points: [
      {
        heading: 'Scaled Drawing Control',
        detail: 'Dimensional geometry and part layout are verified directly against actual client-supplied scaled engineering drawings.',
      },
      {
        heading: 'Technical Color & Piping Verification',
        detail: 'Process piping routing, plant sub-zones, and technical color coding are cross-checked to match original engineering requirements.',
      },
      {
        heading: 'Exhibition-Ready Standard',
        detail: 'Completed models are delivered in custom transit flight cases or modular knock-down exhibition tables ready for institutional display.',
      },
    ],
  },
  uav: {
    segmentTag: 'Segment 02 Quality Protocol',
    title: 'UAV & Technical Training QA',
    points: [
      {
        heading: 'Ex-IIT Expert & UAV-Certified Trainers',
        detail: 'Instruction delivered by domain specialists bringing 9+ years of hands-on engineering and technical skilling experience.',
      },
      {
        heading: 'Simulation-First Flight Readiness',
        detail: 'Structured conditioning on simulation-ready flight stations precedes live operations to enforce safe control habits.',
      },
      {
        heading: 'Core Engineering Rigor',
        detail: 'Curriculum bridges flight physics, airframe assembly, multimeter diagnostics, and avionics calibration through small-drone and FPV flying.',
      },
    ],
  },
} as const;

export const SEGMENT1_SERVICES = [
  {
    index: '01',
    title: 'Rapid Prototyping',
    description:
      'Accelerated physical iteration of mechanical enclosures, fixtures, and engineering assemblies using industrial FDM and high-resolution SLA systems.',
  },
  {
    index: '02',
    title: 'Functional End-Use Parts',
    description:
      'Production-ready components fabricated in engineering polymers and fiber-reinforced polymer composites tailored to mechanical application demands.',
  },
  {
    index: '03',
    title: 'DfAM & Drawing-to-3D CAD',
    description:
      'Design for Additive Manufacturing and full 3D geometric reconstruction directly from client-supplied 2D industrial drawings and facility layouts.',
  },
  {
    index: '04',
    title: 'Industrial Plant Scale Models',
    description:
      'Drawing-verified miniature replicas of process plants, manufacturing units, and industrial machinery complete with technical color coding and flight cases.',
  },
  {
    index: '05',
    title: 'Infrastructure & Defense Models',
    description:
      'Exhibition-grade civil bridges, structural assemblies, and naval/defense display replicas built to rigorous geometric proportions.',
  },
  {
    index: '06',
    title: 'Low-Volume Batch Production',
    description:
      'Repeatable multi-unit polymer manufacturing utilizing our 8-unit FDM production fleet and 2-unit SLA fleet without conventional tooling delays.',
  },
] as const;

export const CAPABILITY_MATRIX = [
  {
    parameter: 'Additive Processes',
    specification: 'Industrial & Production FDM (8 Units) + High-Resolution SLA (2 Units)',
  },
  {
    parameter: 'Supported Materials',
    specification: 'All Standard Engineering Polymers, Fiber-Reinforced Polymer Composites & Photopolymer Resins',
  },
  {
    parameter: 'Large-Format Build',
    specification: 'Precision multi-part 3D printing & engineered assembly',
  },
  {
    parameter: 'Resolution & Tolerance',
    specification: 'Variable layer resolution customized to client requirement; dimensional accuracy verified against scaled drawings',
  },
  {
    parameter: 'Scale Ratios',
    specification: 'All scaled ratios supported (minimum scale governed by smallest part requiring distinct physical resolution)',
  },
  {
    parameter: 'Secondary & Electronics',
    specification: 'All secondary fabrication materials + custom electrical/electronic attachments + modular tabletop knock-down exhibition models',
  },
  {
    parameter: 'Survey & Lead Time',
    specification: 'Compulsory client-funded on-site plant visit for larger models; standard lead time starts at min. 15 days from order & design confirmation',
  },
] as const;

export interface FlagshipCaseStudy {
  id: string;
  client: string;
  projectTitle: string;
  sector: string;
  challenge: string;
  solution: string;
  outcome: string;
  image?: AssetSlot;
}

export const FLAGSHIP_CASE_STUDIES: FlagshipCaseStudy[] = [
  {
    id: 'hil-mosquito-net',
    client: 'Hindustan Insecticides Limited (HIL)',
    projectTitle: 'Mosquito Net Manufacturing Unit',
    sector: 'PSU Industrial Process Replica',
    challenge:
      'Dense arrangement of small-scale specialized manufacturing machinery requiring faithful spatial clarity at miniature display scale.',
    solution:
      'Individual 3D CAD modeling of micro-machineries directly from facility references prior to precision multi-process 3D printing and assembly.',
    outcome:
      'Exhibition-ready manufacturing unit replica delivering accurate visual walkthrough of the full production line.',
  },
  {
    id: 'unido-sail-pcb',
    client: 'UNIDO & SAIL–Bhilai Steel Plant (BSP)',
    projectTitle: 'PCB Destruction Facility, Bhilai',
    sector: 'International Environmental & Process Plant',
    challenge:
      'Complex multi-source piping networks spanning NaD, Dechlorination, and Evaporator areas alongside tiny critical process equipment.',
    solution:
      'Purposeful scale-emphasis for critical micro-equipment paired with drawing-verified color coding and faithful piping routing across every process zone.',
    outcome:
      'High-clarity environmental showcase model built for institutional inspection and international stakeholder presentation.',
    image: {
      slotId: 'CS-02',
      src: '/assets/model-pcb-destruction-facility.jpg',
      filename: '/assets/model-pcb-destruction-facility.jpg',
      alt: 'UNIDO and SAIL Bhilai Steel Plant PCB Destruction Facility exhibition scale model',
      category: 'scale-model',
    },
  },
  {
    id: 'sail-bsp-ins-vikrant',
    client: 'SAIL–Bhilai Steel Plant (BSP)',
    projectTitle: 'INS Vikrant Complete Ship & Naval Aviation Wing',
    sector: 'Defense & Maritime Tribute Replica',
    challenge:
      'Restricted defense dimensions covering the full INS Vikrant aircraft carrier hull and superstructure plus carrier-borne aircraft: MiG-29K, Kamov Ka-31, HAL ALH Dhruv, and Chetak.',
    solution:
      'Verified geometric reconstruction of the vessel profile combined with high-resolution miniature aircraft 3D printing and precision deck assembly.',
    outcome:
      'Flagship display-grade defense tribute model commemorating naval engineering and Indian steel contribution.',
    image: {
      slotId: 'CS-03',
      src: '/assets/model-ins-vikrant-carrier.jpg',
      filename: '/assets/model-ins-vikrant-carrier.jpg',
      alt: 'INS Vikrant complete aircraft carrier and naval aviation wing display scale model',
      category: 'scale-model',
    },
  },
];

export interface PortfolioModelItem extends AssetSlot {
  id: string;
  title: string;
  filterKey: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  summary: string;
}

export const SCALE_MODEL_PORTFOLIO: PortfolioModelItem[] = [
  {
    id: 'bti-plant',
    slotId: 'M-01',
    title: 'BTI Manufacturing Plant',
    filterKey: 'plant',
    categoryLabel: 'Plant & Process',
    src: '/assets/bti-manufacturing-plant-model.jpg',
    filename: '/assets/bti-manufacturing-plant-model.jpg',
    alt: 'BTI Manufacturing Plant turnkey flight-case industrial process scale model',
    summary: 'Turnkey flight-case industrial process model engineered for clean transport and institutional exhibition.',
    category: 'scale-model',
  },
  {
    id: 'pcb-destruction',
    slotId: 'M-02',
    title: 'PCB Destruction Facility',
    filterKey: 'plant',
    categoryLabel: 'Plant & Process',
    src: '/assets/model-pcb-destruction-facility.jpg',
    filename: '/assets/model-pcb-destruction-facility.jpg',
    alt: 'PCB Destruction Facility scale model for UNIDO and SAIL Bhilai Steel Plant',
    summary: 'UNIDO & SAIL–BSP facility replica detailing NaD, Dechlorination, and Evaporator multi-source piping.',
    category: 'scale-model',
  },
  {
    id: 'ins-vikrant',
    slotId: 'M-03',
    title: 'INS Vikrant & Aviation Wing',
    filterKey: 'defense',
    categoryLabel: 'Defense & Maritime',
    src: '/assets/model-ins-vikrant-carrier.jpg',
    filename: '/assets/model-ins-vikrant-carrier.jpg',
    alt: 'INS Vikrant aircraft carrier scale model with MiG-29K, Kamov Ka-31, HAL ALH Dhruv, and Chetak',
    summary: 'Display-grade aircraft carrier replica with miniature MiG-29K, Kamov Ka-31, HAL ALH Dhruv, and Chetak wing.',
    category: 'scale-model',
  },
  {
    id: 'metallic-process-plant',
    slotId: 'M-04',
    title: 'Metallic Process Plant Model',
    filterKey: 'plant',
    categoryLabel: 'Plant & Process',
    src: '/assets/model-metallic-process-plant.jpg',
    filename: '/assets/model-metallic-process-plant.jpg',
    alt: 'Metallic industrial process plant scale model with detailed multi-level equipment',
    summary: 'Multi-level metallic process facility replica integrating structural bays, vessels, and process interconnects.',
    category: 'scale-model',
  },
  {
    id: 'bowstring-girder-bridge',
    slotId: 'M-05',
    title: 'Bowstring Girder Bridge',
    filterKey: 'civil',
    categoryLabel: 'Civil & Structural',
    src: '/assets/model-bowstring-girder-bridge.jpg',
    filename: '/assets/model-bowstring-girder-bridge.jpg',
    alt: 'Bowstring Girder Bridge structural steel engineering scale model',
    summary: 'Precision-scaled bowstring arch girder span showcasing tie-beam geometry and suspender hanger layout.',
    category: 'scale-model',
  },
  {
    id: 'open-web-girder-bridge',
    slotId: 'M-06',
    title: 'Open Web Girder Bridge',
    filterKey: 'civil',
    categoryLabel: 'Civil & Structural',
    src: '/assets/model-open-web-girder-bridge.jpg',
    filename: '/assets/model-open-web-girder-bridge.jpg',
    alt: 'Open Web Girder Bridge truss structural engineering scale model',
    summary: 'Detailed open-web steel truss bridge replica accurately representing bracing, gusset nodes, and deck framing.',
    category: 'scale-model',
  },
  {
    id: 'road-over-bridge',
    slotId: 'M-07',
    title: 'Road Over Bridge (ROB)',
    filterKey: 'civil',
    categoryLabel: 'Civil & Structural',
    src: '/assets/model-road-over-bridge.jpg',
    filename: '/assets/model-road-over-bridge.jpg',
    alt: 'Road Over Bridge civil infrastructure engineering scale model',
    summary: 'Civil infrastructure ROB engineering model illustrating pier alignment, approach ramps, and span clearance.',
    category: 'scale-model',
  },
  {
    id: 'star-column',
    slotId: 'M-08',
    title: 'Star Column Assembly',
    filterKey: 'civil',
    categoryLabel: 'Civil & Structural',
    src: '/assets/model-star-column.jpg',
    filename: '/assets/model-star-column.jpg',
    alt: 'Star Column heavy structural steel assembly scale model',
    summary: 'Heavy structural steel star-column assembly replica demonstrating plate stiffeners and load-transfer joints.',
    category: 'scale-model',
  },
];

export const SEGMENT2_COHORTS = [
  {
    index: '01',
    title: 'Defense & Security Forces',
    audience: 'CRPF, BSF, Indian Army, State Police',
    description:
      'Mission-oriented technical training covering UAV architecture, bench diagnostics, avionics calibration, flight simulation, and controlled field operations.',
  },
  {
    index: '02',
    title: 'Universities & Engineering',
    audience: 'B.Tech, Diploma, Polytechnic bootcamps & FDPs',
    description:
      'Hardware-backed student bootcamps and Faculty Development Programs spanning flight physics, airframe integration, and hands-on laboratory commissioning.',
  },
  {
    index: '03',
    title: 'Corporate & PSU Teams',
    audience: 'Public Sector Undertakings & Industrial Engineering Teams',
    description:
      'Applied technical upskilling on unmanned aerial systems engineering, operational safety protocols, and institutional UAV readiness.',
  },
  {
    index: '04',
    title: 'ITI, Skill India & STEM',
    audience: 'Vocational & Technical Skilling Institutions',
    description:
      'Foundational hands-on exposure to drone subsystems, safe soldering practices, component inspection, simulator practice, and guided flying.',
  },
] as const;

export const UAV_SYLLABUS_MODULES = [
  {
    number: '01',
    title: 'Introduction to Drone Systems',
    scope: 'System architecture, operational domains, safety fundamentals, and regulatory awareness for institutional and tactical operators.',
    deliverables: ['UAV system overview & subsystem taxonomy', 'Pre-flight safety checklists & risk protocols'],
  },
  {
    number: '02',
    title: 'Engineering Behind Drones',
    scope: 'Structural frame load paths, propulsion system matching, battery chemistry & power distribution architecture, and thermal/vibration management.',
    deliverables: ['Airframe structural design principles', 'Power distribution & LiPo safety engineering'],
  },
  {
    number: '03',
    title: 'Physics of Flight',
    scope: 'Aerodynamic lift, thrust-to-weight equilibrium, multirotor torque cancellation, roll/pitch/yaw mechanics, and flight stability envelopes.',
    deliverables: ['Multirotor flight dynamics & control axes', 'Center-of-gravity & payload balance fundamentals'],
  },
  {
    number: '04',
    title: 'Types of Drones & Applications',
    scope: 'Classification across multirotor, fixed-wing, hybrid VTOL, and FPV platforms mapped to defense, industrial inspection, mapping, and academic use cases.',
    deliverables: ['Platform selection criteria by mission profile', 'Small training drone & FPV architecture comparison'],
  },
  {
    number: '05',
    title: 'Drone Parts & Avionics Equipment',
    scope: 'Deep-dive hardware walkthrough of flight controllers, ESCs, brushless motors, receivers, telemetry radios, GPS/compass modules, and video links.',
    deliverables: ['Avionics wiring schematics & signal flow', 'Component selection, pinouts & interface checks'],
  },
  {
    number: '06',
    title: 'Assembly, Calibration & Control',
    scope: 'Full hands-on workbench build covering airframe assembly, precision soldering, digital weight balancing, sensor/IMU/ESC calibration, and multimeter diagnostics.',
    deliverables: ['Bench assembly, soldering & digital weight balancing', 'Sensor/IMU/ESC calibration & multimeter diagnostics'],
  },
  {
    number: '07',
    title: 'Drone Flying Simulation',
    scope: 'Structured stick-control conditioning on simulation-ready flight stations provided by Amax 3D to build muscle memory prior to live airspace operation.',
    deliverables: ['Orientation & hover stabilization drills', 'Emergency recovery & controlled landing practice'],
  },
  {
    number: '08',
    title: 'Real Flight & FPV Operations',
    scope: 'Supervised live flying sessions using small training drones and FPV systems 100% supplied by Amax 3D, reinforcing pre-flight checks and controlled maneuvers.',
    deliverables: ['Live line-of-sight small training drone flights', 'Guided FPV flight operations & post-flight debrief'],
  },
] as const;

export const TRAINING_GALLERY: (AssetSlot & { caption: string; detail: string })[] = [
  {
    slotId: 'TRN-01',
    src: '/assets/training-drone-bench-assembly.jpg',
    filename: '/assets/training-drone-bench-assembly.jpg',
    alt: 'Participants performing hands-on drone bench assembly, soldering, and weight calibration',
    caption: 'Hands-On Assembly, Soldering & Weight Calibration',
    detail: 'Workbench hardware integration, continuity testing, and digital balance checks.',
    category: 'training',
  },
  {
    slotId: 'TRN-02',
    src: '/assets/training-drone-outdoor-telemetry.jpg',
    filename: '/assets/training-drone-outdoor-telemetry.jpg',
    alt: 'Outdoor field telemetry verification and flight preparation with training drones',
    caption: 'Field Telemetry & Flight Prep',
    detail: 'Pre-flight radio link verification, arming checks, and controlled outdoor flight briefings.',
    category: 'training',
  },
  {
    slotId: 'TRN-03',
    src: '/assets/training-cohort-certificates.jpg',
    filename: '/assets/training-cohort-certificates.jpg',
    alt: 'Industry-certified UAV training cohort receiving completion certificates',
    caption: 'Industry-Certified Cohorts',
    detail: 'Structured assessment and formal technical certification upon bootcamp completion.',
    category: 'cohort',
  },
];

export const TURNKEY_LAB_COMPONENTS = [
  'Calibrated training drone fleets & FPV kits',
  'Dedicated dual-monitor flight simulation stations',
  'ESD-safe drone repair workbenches & soldering bays',
  'Diagnostic multimeters, power supplies & calibration rigs',
  'Industrial FDM & SLA 3D printing lab provisioning',
  'Faculty enablement & industry-certified curriculum outcomes',
] as const;

export const FOUNDER_PROFILE = {
  name: 'Aman Arora',
  role: 'Founder, Amax 3D Technologies',
  experience: '9+ Years Experience',
  credentials: [
    {
      institution: 'Germany',
      detail: 'Master’s degree in Additive Manufacturing',
    },
    {
      institution: 'Fraunhofer ILT (Aachen, Germany)',
      detail: 'Worked with a global leader in 3D printing research',
    },
    {
      institution: 'VIT Vellore',
      detail: 'Research Associate — medical 3D printing applications',
    },
    {
      institution: 'IIT Jammu',
      detail: 'Project Officer — skilling & training students in advanced 3D printing',
    },
  ],
  quote:
    '“Technology has the power to transform ideas into impact. My journey has been about learning, creating and enabling that transformation — for a smarter, more innovative future.”',
  quoteAttribution: '— Aman Arora, Founder',
  academicProof: {
    slotId: 'PRF-01',
    src: '/assets/trust-iit-jammu-cohort.jpg',
    filename: '/assets/trust-iit-jammu-cohort.jpg',
    alt: 'Technical Skilling Cohort at IIT Jammu',
    caption: 'Technical Skilling Cohort — IIT Jammu',
    category: 'cohort' as const,
  },
};

export const PARTNER_TIERS = [
  {
    tier: 'Tier 01',
    title: 'PSUs, Ministries & International Agencies',
    partners: [
      'SAIL–New Delhi',
      'SAIL–Bhilai Steel Plant (BSP)',
      'UNIDO',
      'Global Environment Facility (GEF)',
      'MoEF&CC Govt. of India',
      'Govt. of Chhattisgarh',
      'Hindustan Insecticides Limited (HIL)',
    ],
  },
  {
    tier: 'Tier 02',
    title: 'Private Industrial & Steel Enterprises',
    partners: ['Jindal Steels', 'Struc-Rite', 'Metall-Shaping Steel'],
  },
  {
    tier: 'Tier 03',
    title: 'Defense & Security Forces',
    partners: [
      'Border Security Force (BSF)',
      'Central Reserve Police Force (CRPF)',
      'Indian Army',
      'State Police',
    ],
  },
  {
    tier: 'Tier 04',
    title: 'Premier Academic Institutions',
    partners: [
      'IIT Bhilai',
      'IIT Jammu',
      'NID Haryana',
      'University of Ladakh',
      'University of Jammu',
      'SKUAST Jammu',
    ],
  },
] as const;
