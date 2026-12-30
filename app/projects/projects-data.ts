import { SITES } from "../data/links";

export type MajorProject = {
  id: string;
  name: string;
  shortName: string;
  blurb: string;
  lead?: string;
  links?: readonly { label: string; href: string }[];
  problem: string;
  approach: string;
  contribution: string;
  status: string;
  supplementalSections?: readonly {
    label: string;
    items: readonly string[];
  }[];
  technicalStack?: readonly {
    label: string;
    items: string;
  }[];
};

export const MAJOR_PROJECTS: readonly MajorProject[] = [
  {
    id: "magnetoionography",
    name: "Magnetoionography Framework for Cardiac Inverse Feature Extraction",
    shortName: "Magnetoionography",
    blurb: "Reconstructing the heart's electrical activity from its magnetic field.",
    links: [{ label: "BPC-FNO paper", href: "/read/bpc-fno" }],
    lead: "My main research project, building on magnetocardiography: measuring the heart through its magnetic field.",
    problem:
      "Current cardiac diagnostic and inverse-mapping methods such as ECGI and MCG can suffer from non-uniqueness, weak localization, and limited feature extraction under complex electrophysiology. The project proposes a MIG-style framework that treats cardiac magnetic signatures as a route to higher-accuracy inverse features for disease diagnosis.",
    approach:
      "The pipeline generates simulated electrophysiology through the Bueno-Cherry-Fenton model using openCARP and CellML, converts electrical activity into magnetic-field structure through a Biot-Savart forward model, and uses the Kiel Cardio Database only as a reference for realistic MCG signal scale and sensor geometry, not as patient-derived training data. The inverse stage is driven by an iFNO / neural-operator model for feature extraction and localization.",
    contribution:
      "The main contribution is an end-to-end research pipeline connecting cardiac electrophysiology, magnetic forward modeling, neural operators, ablations, and uncertainty-aware evaluation. The goal is not only to classify signals, but to reconstruct clinically meaningful inverse features that can be compared against ECGI/MCG-style baselines.",
    status:
      "Active research. The pipeline is being expanded toward larger datasets and external mentorship.",
    technicalStack: [
      {
        label: "Modeling",
        items:
          "BOCF electrophysiology, openCARP, CellML, magnetic-field generation, Biot-Savart physics.",
      },
      {
        label: "Machine learning",
        items:
          "iFNO/FNO, CNN/FNO ablations, uncertainty quantification, feature extraction, inverse modeling.",
      },
      {
        label: "Research outputs",
        items: "Benchmarking reports and a paper manuscript.",
      },
    ],
  },
  {
    id: "mit-star-lab-skyscraper",
    name: "SkyScraper Satellite-Imagery Event Validation",
    shortName: "SkyScraper",
    blurb:
      "Checking that events reported in the news are visible in satellite images, with MIT STAR Lab.",
    links: [
      { label: "SkyScraper paper", href: SITES.skyscraper },
      { label: "Dataset", href: "https://source.coop/planet/skyscraper" },
    ],
    problem:
      "Turning news-reported events into useful remote-sensing datasets requires more than matching a location and date. Each candidate must be checked to determine whether the claimed event is actually visible in the satellite imagery and whether the proposed temporal window is accurate.",
    approach:
      "The SkyScraper workflow extracts event locations and timelines from news, gathers temporal satellite imagery, and uses model-assisted verification before human review. The validation work examines the article context, location, and image sequence; records Yes, No, or Unsure visibility decisions; corrects first and last visible dates; and documents ambiguous cases.",
    contribution:
      "The human-validation stage provides quality control for a large-scale geospatial data pipeline. Careful visibility judgments and date corrections help separate visually supported events from plausible but unsupported matches, creating stronger training and evaluation data for remote-sensing models.",
    status:
      "Active work with the MIT STAR Lab SkyScraper team, focused on satellite-imagery review, annotation consistency, and quality control.",
    technicalStack: [
      {
        label: "Validation",
        items:
          "Temporal satellite-imagery review, event visibility labels, date-boundary correction, and annotation notes.",
      },
      {
        label: "Tooling",
        items: "Python, Streamlit, structured metadata, and CSV-based review feedback.",
      },
      {
        label: "Research context",
        items:
          "Human-in-the-loop verification for news-derived geospatial event sequences and remote-sensing datasets.",
      },
    ],
  },
  {
    id: "rit-opencarp-s1s2",
    name: "RIT openCARP S1–S2 Scar-Substrate Study",
    shortName: "Cardiac scar study",
    blurb: "Simulating how scar tissue changes the path of a heartbeat, with RIT.",
    problem:
      "Scar and remodeled border-zone tissue can create asymmetric conduction pathways that may support re-entry. The study tested where a premature S2 stimulus captures tissue, how activation travels around a scar substrate, and whether the resulting activity becomes sustained.",
    approach:
      "The study used a 40 × 40 mm TP06 monodomain sheet in openCARP with healthy, remodeled border-zone, and near-insulating scar regions. It swept 19 coupling intervals from 250–420 ms, refined the capture boundary at 1 ms resolution, and extended a selected 380 ms case to 1.6 seconds for directional and persistence analysis.",
    contribution:
      "The work built a reproducible simulation and analysis pipeline for capture, propagation coverage, scar-ring activation, directional delay, repeated activation, and late activity. The selected case produced a 46 ms directional delay and activated all 24 scar-ring sectors while preserving a strict distinction between transient asymmetric propagation and sustained re-entry.",
    status:
      "Validated study complete. The protocol-specific capture boundary was 368–369 ms; the selected case was a credible transient unidirectional-block candidate, but it did not sustain re-entry or VT.",
    technicalStack: [
      {
        label: "Simulation",
        items:
          "openCARP, ten Tusscher–Panfilov 2006, monodomain tissue, scar and border-zone remodeling.",
      },
      {
        label: "Analysis",
        items:
          "Coupling-interval sweeps, activation mapping, scar-ring sector timing, repeat-activation and late-activity tests.",
      },
      {
        label: "Outputs",
        items:
          "Validated parameter file, reproducible Docker workflow, quantitative summaries, and figures.",
      },
    ],
  },
  {
    id: "gas-localization",
    name: "Distributed Gas-Leak Source Localization System",
    shortName: "Gas leak localization",
    blurb: "A network of low-cost sensors that estimates where a leak is coming from.",
    problem:
      "Unsafe gases and particulate concentrations can be invisible and odorless, making manual source identification unreliable in maker labs, garages, workshops, and small manufacturing lines.",
    approach:
      "The system uses a graph of distributed sensor nodes, each powered by a central ESP32-style microcontroller architecture and equipped with sensors such as PM2.5 and CO2. Sensor readings are fused on a central cluster of two Raspberry Pi 5 units. A lightweight U-Net performs partial, feature-focused inverse reconstruction to estimate high-concentration regions and likely source zones.",
    contribution:
      "The system is modular: more sensing nodes can be added to increase coverage without changing the core reconstruction concept. This makes the system more practical for real environments than a single-point detector, because the model learns spatial structure rather than just thresholding one sensor.",
    status:
      "Prototype concept complete, and ready for further testing in a controlled lab or workshop.",
    supplementalSections: [
      {
        label: "Potential applications",
        items: [
          "Maker labs with CNC machines, laser cutters, 3D printers, soldering stations, and resin printers.",
          "Garages and workshops where CO2, particulate matter, fumes, or combustion products can accumulate.",
          "Small to medium manufacturing lines where low-cost spatial sensing may be more feasible than industrial-grade imaging.",
        ],
      },
    ],
  },
  {
    id: "epidemic-simulator",
    name: "Epidemic Forecasting Simulator - MIT Blueprint Hackathon",
    shortName: "Epidemic simulator",
    blurb:
      "Forecasting disease spread from 7,300 past outbreak records, for the MIT Blueprint hackathon.",
    links: [{ label: "Project page", href: SITES.cascade }],
    problem:
      "Public-health forecasting requires both predictive models and uncertainty estimates. A raw prediction is less useful if it cannot communicate confidence or scenario variability.",
    approach:
      "The project used an RNN to forecast disease spread from 7,300 past outbreak records, including COVID-19, dengue, malaria, measles, and related outbreaks. It incorporated a SEIR simulation engine to represent disease-state transitions and Monte Carlo dropout/simulation for confidence-aware outputs.",
    contribution:
      "The project combined data-driven forecasting with epidemiological structure, giving the system a more interpretable simulation layer than a simple black-box predictor.",
    status:
      "Completed at the MIT Blueprint hackathon.",
  },
  {
    id: "passive-energy-generator",
    name: "Passive Energy Generator for Edge IoT Devices",
    shortName: "Energy harvester",
    blurb: "Powering small devices from vibration and sound. Best in Category at GSEF.",
    links: [
      {
        label: "Slides",
        href: "https://view.genially.com/67c10c9a987e743fe72eb508/presentation-gsef-2025-energy-harvester",
      },
    ],
    problem:
      "Small IoT systems often need long-duration, low-maintenance power. Environmental energy sources such as vibration, sound, electrostatic changes, and electromagnetic frequency are usually wasted at small scales.",
    approach:
      "The project explored piezoelectric and triboelectric conversion, pressure-plate geometries, vibration mechanisms, and multi-source energy capture. It was designed to power small edge-IoT devices, not as a high-power generator.",
    contribution:
      "The novel contributions included a custom pressure-plate design and vibration mechanism intended to improve mechanical coupling into the energy-harvesting elements.",
    status:
      "Recognized at GSEF with Best in Category and a creative problem-solving special award.",
  },
  {
    id: "agriculture-drone",
    name: "Autonomous Agriculture Drone",
    shortName: "Agriculture drone",
    blurb: "A hand-built drone that drops seeds only where they are likely to grow.",
    problem:
      "Many agriculture drones disperse seeds broadly without directly evaluating local soil conditions. This wastes seeds and reduces planting precision.",
    approach:
      "The drone was built from individual parts and used a standard flight controller for the aircraft, with an Arduino-based payload system for seed deployment. The concept used soil/environmental measurements such as humidity, temperature, and soil-related indicators to estimate whether seed clusters should be dropped.",
    contribution:
      "The main contribution was coupling autonomous flight with local decision-making: seed clusters were dropped only when the estimated growth probability exceeded a threshold.",
    status:
      "Won 2nd place at the school CPS Expo. Work continued afterward on improving its efficiency.",
  },
  {
    id: "cubesat-power",
    name: "CubeSAT Power Subsystem",
    shortName: "CubeSat power",
    blurb: "Modeling the power budget for my school's satellite. Presented at SmallSat 2026.",
    links: [{ label: "SmallSat paper", href: SITES.smallSatPaper }],
    problem:
      "CubeSAT power budgets require careful modeling of generation, storage, duty cycles, and subsystem load. Even small errors can cause mission-level instability.",
    approach:
      "I co-lead the power subsystem team for my school's CubeSat. The work covers power simulation, analysis, and a research paper.",
    contribution:
      "The simulation translates engineering requirements into a model that can guide subsystem decisions.",
    status:
      "Active. Presented at SmallSat 2026, the NCSS Student Research Conference 2026 and the FreeFlyer Educational Webinar 2026.",
  },
] as const;

export const ADDITIONAL_PROJECTS = [
  {
    name: "IRIS AI Face Recognition Attendance System",
    href: "https://view.genially.com/65a5aa05b1978a00148b8fa1/presentation-2024-gastc-robotic-project-by-sahil-singh-iris",
    body: "Raspberry Pi-based attendance project using face-recognition models and spreadsheet logging.",
  },
  {
    name: "Helios AI Door Lock",
    body: "ESP32/AI access-control system that recognized known users and opened a door; won first place at state-level technology competition.",
  },
  {
    name: "Smart Plant Monitoring System",
    body: "IoT plant-health system measuring humidity and temperature; won Outstanding 6th Grade Project Award at GSEF.",
  },
  {
    name: "Augmented Reality Smart Glasses Prototype",
    body: "Arduino Nano and OLED reflection prototype displaying basic data such as date, time, and IoT notifications.",
  },
  {
    name: "LEGO Mindstorms Rubik's Cube Solver",
    body: "Python-programmed 3x3 solver using color sensing and Korf's algorithm; averaged about 15 seconds with 100% solve accuracy.",
  },
  {
    name: "Custom FPV Drone Build",
    body: "Scratch-built drone assembled from individual components with soldered electronics and simulator-based flight training.",
  },
] as const;

export const RECOGNITION_GROUPS = [
  {
    label: "Competitive programming",
    text: "Cambridge Battlecode — 2nd worldwide out of 1,300+ teams (3,800+ participants) at the Grand Finals.",
  },
  {
    label: "Science fair",
    text: "Fulton County Science and Engineering Fair qualifier 3/3 times; Best in Category and GSEF qualifier 2x; GSEF Best in Category both appearances with multiple scholarship/special awards.",
  },
  {
    label: "National recognition",
    text: "Thermo Fisher Scientific Junior Innovators Challenge Top 300.",
  },
  {
    label: "Technology competitions",
    text: "GaSTC state qualification from 6th-8th grade and 1st in category twice.",
  },
  {
    label: "Speaking",
    text: "Top 3 Speaker Award at Ivy Bridge Debate.",
  },
] as const;

export const SKILLS = [
  "Python",
  "C++",
  "PyTorch",
  "neural operators",
  "U-Net",
  "RNNs",
  "Monte Carlo dropout",
  "Raspberry Pi",
  "ESP32",
  "Arduino",
  "sensors",
  "soldering",
  "drones",
  "ArduPilot",
  "Tinkercad",
  "Blender",
  "technical writing",
  "openCARP",
  "geospatial data validation",
] as const;

export const RESOURCES = [
  {
    label: "Google Drive selected photographs",
    href: "https://drive.google.com/drive/folders/1VuAYSX86NH_fakkvUtGWqohpPG2DmO-a?usp=sharing",
  },
  {
    label: "COPS presentation",
    href: "https://view.genially.com/657b7b48e9579d00142e34ac/presentation-cops-cybersecurity-offline-protection-system",
  },
  {
    label: "IRIS presentation",
    href: "https://view.genially.com/65a5aa05b1978a00148b8fa1/presentation-2024-gastc-robotic-project-by-sahil-singh-iris",
  },
  {
    label: "Smart System presentation",
    href: "https://view.genially.com/63d329835a1b7a0019a60771/presentation-smart-system-by-sahil-singh",
  },
  {
    label: "GaSTC Robotic Project presentation",
    href: "https://view.genially.com/63c308cd77385300175a2d7a/presentation-gastc-robotic-project-by-sahil",
  },
  {
    label: "Energy Harvester presentation",
    href: "https://view.genially.com/67c10c9a987e743fe72eb508/presentation-gsef-2025-energy-harvester",
  },
] as const;

export const RESOURCE_INTRO = "Photos and slides from projects I made in middle school.";
