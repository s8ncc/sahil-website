import type { ReactNode } from "react";

export const SITES = {
  starLab: "https://aeroastro.mit.edu/starlab/",
  rit: "https://www.rit.edu/cblwang/",
  gatech: "https://www.gatech.edu/",
  fsa: "https://www.fultonscienceacademy.org/",
  battlecode: "https://battlecode.co.uk/",
  gsef: "https://www.georgiacenter.uga.edu/youth-programs/pre-collegiate-competitions/georgia-science-and-engineering-fair/",
  /** The 2023 list, which has Sahil on it. */
  jic: "https://www.societyforscience.org/jic/2023-top-300-junior-innovators/",
  smallSatPaper: "https://digitalcommons.usu.edu/smallsat/2026/all2026/118/",
  ncss: "https://stemschools.org/2026-student-research-conference/",
  freeFlyer: "https://ai-solutions.com/freeflyer-features/",
  /** a.i. solutions' post listing Sahil as a presenter, December 9, 2026. */
  freeFlyerWebinar:
    "https://www.linkedin.com/posts/aisolutionsinc_freeflyer-spaceeducation-aerospaceengineering-activity-7526718823962447872-nc11",
  cly: "https://www.cly.one/",
  korucusat: "https://www.nanosats.eu/sat/korucusat-2",
  skyscraper: "https://arxiv.org/abs/2604.12772",
  geneton: "https://teamgenetonfsa.com/",
  physWorld: "https://physworld-org.github.io/physworld.github.io/",
  esr: "https://embodiedsr.github.io/",
  veriCodeGen: "https://vericodegen.github.io/",
  openCarp: "https://opencarp.org/",
  blueprint: "https://blueprint.hackmit.org/",
  cascade: "https://plume.hackmit.org/project/lwjjl-xrsqe-ucvue-rsqap",
  ptmc: "https://www.ptmath.com/",
  algoverse: "https://algoverseairesearch.org/",
} as const;

/** Phrases that become links wherever they appear in longer copy. Longest first. */
const PHRASES: readonly (readonly [string, string])[] = [
  ["Thermo Fisher Scientific Junior Innovators Challenge Top 300", SITES.jic],
  ["FreeFlyer Educational Webinar 2026", SITES.freeFlyerWebinar],
  ["Professor Linwei Wang’s lab", SITES.rit],
  ["NCSS Student Research Conference 2026", SITES.ncss],
  ["Rochester Institute of Technology", "https://www.rit.edu/"],
  ["Georgia Institute of Technology", SITES.gatech],
  ["Fulton Science Academy", SITES.fsa],
  ["Kiel Cardio Database", "https://physionet.org/content/kiel-cardio/"],
  ["Cambridge Battlecode", SITES.battlecode],
  ["a new universal operator", "https://arxiv.org/abs/2603.21852"],
  ["FTC Team Geneton", SITES.geneton],
  ["MIT Blueprint", SITES.blueprint],
  ["SmallSat 2026", SITES.smallSatPaper],
  ["MIT STAR Lab", SITES.starLab],
  ["Cly Robotics", SITES.cly],
  ["KORUCUSAT-2", SITES.korucusat],
  ["VeriCodeGen", SITES.veriCodeGen],
  ["SkyScraper", SITES.skyscraper],
  ["Algoverse", SITES.algoverse],
  ["FreeFlyer", SITES.freeFlyer],
  ["OpenCARP", SITES.openCarp],
  ["openCARP", SITES.openCarp],
  ["Amprius", "https://amprius.com/"],
  ["BPC-FNO", "/read/bpc-fno"],
  ["CASCADE", SITES.cascade],
  ["CellML", "https://www.cellml.org/"],
  ["USACO", "https://usaco.org/"],
  ["GaSTC", "https://www.gastc.org/"],
  ["GEML", "/read/geml"],
  ["GSEF", SITES.gsef],
  ["PTMC", SITES.ptmc],
  ["AMC", "https://maa.org/student-programs/amc/"],
  ["RIT", SITES.rit],
];

const URLS = new Map(PHRASES);
const PATTERN = new RegExp(
  `(?<![\\w-])(${PHRASES.map(([phrase]) => phrase).join("|")})(?![\\w-])`,
  "g",
);

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** Links known names in a run of texts. Each destination is linked once per run. */
export function linkTexts(texts: readonly string[]): ReactNode[] {
  const used = new Set<string>();
  return texts.map((text) =>
    text.split(PATTERN).map((part, index) => {
      const href = index % 2 === 1 ? URLS.get(part) : undefined;
      if (!href || used.has(href)) return part;
      used.add(href);
      return (
        <ExternalLink href={href} key={index}>
          {part}
        </ExternalLink>
      );
    }),
  );
}
