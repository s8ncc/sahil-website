import type { DocumentSlug } from "../read/documents";
import { SITES } from "./links";

export const CONTACT_EMAIL = "gensahilsingh@gmail.com";

export const LINK_TARGETS = {
  resume: "/read/resume",
  github: "https://github.com/s8ncc",
  linkedin: "https://www.linkedin.com/in/gensahilsingh",
  x: "https://x.com/s8ncc",
} as const;

/** Roles, dates and results below match the résumé PDF. Update both together. */
export const RESEARCH = [
  {
    place: "MIT STAR Lab",
    url: SITES.starLab,
    role: "Research Assistant",
    dates: "Sept 2026 – present",
    text: "Validate news-reported events against satellite image sequences for SkyScraper, refining when each event is visible and documenting ambiguous cases.",
  },
  {
    place: "Rochester Institute of Technology",
    url: SITES.rit,
    role: "Research Assistant, Linwei Wang Lab",
    dates: "July 2026 – present",
    text: "Simulate how heartbeats travel around scar tissue in openCARP, with a reproducible workflow that tests for conduction block and sustained reentry.",
  },
] as const;

/**
 * From the workshop's OpenReview page on 2026-12-30: 59 papers accepted, and
 * submission numbers run to at least 122 (only accepted ones are public).
 */
const PHYS_WORLD_ACCEPTANCE = { value: "59 of 120+", label: "PhysWorldAI submissions accepted" };

type PaperEntry = {
  slug: DocumentSlug;
  shortName: string;
  title: string;
  venue: { name: string; url: string };
  /** Accepted here too, then withdrawn by the authors. */
  alsoAccepted?: { name: string; url: string };
  finding: string;
  /** Each number is stated in the paper, or sourced above. */
  stats: readonly { value: string; label: string }[];
  codeUrl: string;
  /** The conference's own page for the paper. */
  official?: { label: string; url: string };
};

/** The NeurIPS workshop papers. First author on all of these. */
export const PAPERS: readonly PaperEntry[] = [
  {
    slug: "mig-pino",
    shortName: "MIG-PINO",
    title: "Neural Operators for Cardiac Field Reconstruction from Simulated Magnetic Sensors",
    venue: { name: "PhysWorldAI", url: SITES.physWorld },
    finding:
      "Recovers the timing of a heartbeat from simulated magnetic sensors, with a test R² of 0.968 for activation time.",
    stats: [
      PHYS_WORLD_ACCEPTANCE,
      { value: "500", label: "heart tissue simulations" },
      { value: "1,500", label: "simulated sensor recordings" },
    ],
    codeUrl: "https://github.com/s8ncc/cardiac-neural-operators",
    official: { label: "NeurIPS page", url: "https://neurips.cc/virtual/2026/loc/atlanta/165830" },
  },
  {
    slug: "mineocclude",
    shortName: "MineOcclude",
    title: "MineOcclude: Separating Visual Evidence, History, and Motion Predictability",
    venue: { name: "PhysWorldAI", url: SITES.physWorld },
    alsoAccepted: { name: "ESR", url: SITES.esr },
    finding:
      "Tests whether a world model can track an object it can no longer see. Position error rises from about 0.1 blocks to 1.6.",
    stats: [
      PHYS_WORLD_ACCEPTANCE,
      { value: "512", label: "Minecraft captures" },
      { value: "108,870", label: "predictions reproduced" },
    ],
    codeUrl: "https://github.com/atharv-santosh/MineOcclude",
    official: { label: "OpenReview", url: "https://openreview.net/forum?id=IilgGQrKeY" },
  },
  {
    slug: "geml",
    shortName: "GEML",
    title: "One Operator, Larger Graphs: Learning to Compare Symbolic Expressions",
    venue: { name: "VeriCodeGen", url: SITES.veriCodeGen },
    finding:
      "Tests whether rewriting math with a single operator helps models compare expressions. Expression trees grow 41× and baseline models stay near chance on variable swaps.",
    stats: [
      { value: "250,000", label: "math expressions measured" },
      { value: "126,642", label: "compiler checks passed" },
    ],
    codeUrl: "https://github.com/saidlaboratory/GEML",
    official: { label: "OpenReview", url: "https://openreview.net/forum?id=QVMtk7UO2c" },
  },
];

export const AFFILIATIONS = [
  { name: "Cly Robotics", role: "CTO" },
  { name: "MIT STAR Lab", role: "Research Assistant" },
  { name: "RIT", role: "Cardiac Modeling" },
  { name: "Algoverse", role: "AI Research" },
  { name: "PTMC", role: "Leading Officer" },
  { name: "KORUCUSAT-2", role: "Power Co-Lead" },
  { name: "Fulton Science Academy", role: "Class of 2029" },
] as const;
