import Link from "next/link";
import Fold from "./components/fold";
import Footer from "./components/footer";
import SiteNav from "./components/site-nav";
import { ExternalLink, linkTexts, SITES } from "./data/links";
import { CONTACT_EMAIL, LINK_TARGETS, PAPERS, RESEARCH } from "./data/portfolio";
import { documentViewerPath } from "./read/documents";

export default function Home() {
  return (
    <>
      <SiteNav active="home" />
      <main className="page">
        <header className="hero">
          <h1>Sahil Singh</h1>
          <p className="hero-role">
            Student researcher in machine learning, computational cardiology and robotics
          </p>
          <div className="hero-links">
            <a className="button" href={LINK_TARGETS.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
            <a href={LINK_TARGETS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={LINK_TARGETS.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </header>

        <div className="summary">
          <p>
            I&rsquo;m a high school sophomore at{" "}
            <ExternalLink href={SITES.fsa}>Fulton Science Academy</ExternalLink>, and I take math
            and computer science at{" "}
            <mark>
              <ExternalLink href={SITES.gatech}>Georgia Tech</ExternalLink>
            </mark>{" "}
            through dual enrollment. I do research with{" "}
            <mark>
              <ExternalLink href={SITES.starLab}>MIT STAR Lab</ExternalLink>
            </mark>{" "}
            and{" "}
            <mark>
              <ExternalLink href={SITES.rit}>RIT</ExternalLink>
            </mark>
            , and I&rsquo;m <mark>first author on three papers</mark> at NeurIPS 2026 workshops. My
            team placed <mark>2nd worldwide</mark> at{" "}
            <ExternalLink href={SITES.battlecode}>Cambridge Battlecode</ExternalLink>, out of 1,300+
            teams and 3,800+ participants. I&rsquo;m also{" "}
            <mark>
              CTO of <ExternalLink href={SITES.cly}>Cly Robotics</ExternalLink>
            </mark>
            , a startup building a desktop robot arm.
          </p>
          <p>
            Most of my work is machine learning for things you can&rsquo;t observe directly, like
            what a heart is doing from its magnetic field, or where an object went after it moved
            out of sight.
          </p>
        </div>

        <div className="folds">
          <Fold
            id="research"
            title="Research experience"
            hint="MIT STAR Lab and Rochester Institute of Technology"
          >
            {RESEARCH.map((item) => (
              <div className="entry" key={item.place}>
                <h3>
                  <ExternalLink href={item.url}>{item.place}</ExternalLink>
                </h3>
                <p className="entry-date">{item.dates}</p>
                <p className="entry-role">{item.role}</p>
                <p>{linkTexts([item.text])}</p>
              </div>
            ))}
          </Fold>

          <Fold
            id="publications"
            title="Publications"
            hint="First author on three NeurIPS 2026 workshop papers and a SmallSat 2026 paper"
          >
            {PAPERS.map((paper) => (
              <div className="entry" key={paper.slug}>
                <h3>
                  <ExternalLink href={documentViewerPath(paper.slug)}>{paper.title}</ExternalLink>
                </h3>
                <p className="entry-role">
                  First author, NeurIPS 2026{" "}
                  <ExternalLink href={paper.venue.url}>{paper.venue.name}</ExternalLink>
                  {paper.alsoAccepted ? (
                    <>
                      . Also accepted to{" "}
                      <ExternalLink href={paper.alsoAccepted.url}>
                        {paper.alsoAccepted.name}
                      </ExternalLink>
                    </>
                  ) : null}
                </p>
                <p>{paper.finding}</p>
                <p className="entry-stats">
                  {paper.stats.map((stat) => (
                    <span key={stat.label}>
                      <strong>{stat.value}</strong> {stat.label}
                    </span>
                  ))}
                </p>
                <p className="entry-links">
                  <a
                    href={documentViewerPath(paper.slug)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${paper.shortName} paper`}
                  >
                    Paper
                  </a>
                  <a
                    href={paper.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${paper.shortName} code`}
                  >
                    Code
                  </a>
                  {paper.official ? (
                    <ExternalLink href={paper.official.url}>{paper.official.label}</ExternalLink>
                  ) : null}
                </p>
              </div>
            ))}
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.smallSatPaper}>
                  Power Simulation Framework for KORUCUSAT-2 Using FreeFlyer
                </ExternalLink>
              </h3>
              <p className="entry-role">
                First author,{" "}
                <ExternalLink href="https://digitalcommons.usu.edu/smallsat/2026/">
                  Small Satellite Conference 2026
                </ExternalLink>{" "}
                (poster session)
              </p>
              <p>
                Simulates a CubeSat&rsquo;s orbit, sunlight, subsystem loads and battery charge to
                test its power budget before launch.
              </p>
              <p className="entry-stats">
                {/* 91 on 2026-12-30. */}
                <span>
                  <strong>90+</strong> downloads since August 2026
                </span>
              </p>
              <p className="entry-links">
                <a
                  href={SITES.smallSatPaper}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="KORUCUSAT-2 power simulation paper"
                >
                  Paper
                </a>
              </p>
            </div>
          </Fold>

          <Fold
            id="startup"
            title="Startup"
            hint="CTO of Cly Robotics, backed by 1517 Medici, Bagel Fund and Starseed Fund"
          >
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.cly}>Cly Robotics</ExternalLink>
              </h3>
              <p className="entry-role">CTO</p>
              <p>
                Building <ExternalLink href="https://www.cly.one/cubit">Cubit</ExternalLink>, a
                desktop robot arm that follows plain-language directions for small physical tasks.
                It&rsquo;s in development, with a target price under $1,000.
              </p>
              <p>
                Backed by{" "}
                <ExternalLink href="https://www.1517fund.com/grants">1517 Medici</ExternalLink>,{" "}
                <ExternalLink href="https://bagel.fund/">Bagel Fund</ExternalLink> and{" "}
                <ExternalLink href="https://www.starseedgrant.com/">Starseed Fund</ExternalLink>,
                with $10,000 in AWS credits from 1517. Accepted into{" "}
                <ExternalLink href="https://claude.com/programs/startups">
                  Claude for Startups
                </ExternalLink>
                , with Claude credits and seats worth up to an estimated $360,000 in API usage.
              </p>
            </div>
          </Fold>

          <Fold id="awards" title="Awards" hint="2nd place worldwide at Cambridge Battlecode">
            <div className="entry">
              <h3>
                2nd place worldwide,{" "}
                <ExternalLink href={SITES.battlecode}>Cambridge Battlecode</ExternalLink>
              </h3>
              <p className="entry-date">Nov 2026</p>
              <p>
                Programmed an autonomous bot on a team of four and reached the Grand Finals from a
                field of 1,300+ teams and 3,800+ participants.
              </p>
            </div>
            <div className="entry">
              <h3>
                Best in Category,{" "}
                <ExternalLink href={SITES.gsef}>
                  Georgia Science &amp; Engineering Fair
                </ExternalLink>
              </h3>
              <p>Won in both appearances.</p>
            </div>
            <div className="entry">
              <h3>
                Top 300,{" "}
                <ExternalLink href={SITES.jic}>
                  Thermo Fisher Scientific Junior Innovators Challenge
                </ExternalLink>
              </h3>
            </div>
          </Fold>

          <Fold
            id="engineering"
            title="Engineering"
            hint="CubeSat power systems, robotics and open source"
          >
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.korucusat}>KORUCUSAT-2</ExternalLink>
              </h3>
              <p className="entry-role">Power subsystem co-lead</p>
              <p>
                Model solar generation, battery storage and subsystem loads for my school&rsquo;s
                CubeSat. Presented at{" "}
                <ExternalLink href={SITES.smallSatPaper}>SmallSat 2026</ExternalLink>, the{" "}
                <ExternalLink href={SITES.ncss}>NCSS Student Research Conference 2026</ExternalLink>{" "}
                and the{" "}
                <ExternalLink href={SITES.freeFlyerWebinar}>
                  FreeFlyer Educational Webinar 2026
                </ExternalLink>
                .
              </p>
            </div>
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.geneton}>FTC Team Geneton #26507</ExternalLink>
              </h3>
              <p className="entry-role">Building and programming</p>
              <p>
                Also made{" "}
                <ExternalLink href="https://github.com/s8ncc/ftc-game">FieldLab</ExternalLink>, a
                browser game where you build and drive a robot, and{" "}
                <ExternalLink href="https://github.com/s8ncc/penguin-pathing">
                  penguin-pathing
                </ExternalLink>
                , a fork of{" "}
                <ExternalLink href="https://pedropathing.com/">Pedro Pathing</ExternalLink>.
              </p>
            </div>
            <div className="entry">
              <h3>Open source</h3>
              <p>
                {/* By commits on GitHub, 2026-12-30: 4 commits, tied 39th to 47th of 342. */}
                Top 15% contributor to{" "}
                <a
                  href="https://github.com/NousResearch/hermes-official-plugins"
                  target="_blank"
                  rel="noreferrer"
                >
                  Hermes official plugins
                </a>{" "}
                by <ExternalLink href="https://nousresearch.com/">Nous Research</ExternalLink>. Also
                working on{" "}
                <a href="https://github.com/projnanda/nandatown" target="_blank" rel="noreferrer">
                  NandaTown
                </a>{" "}
                for <ExternalLink href="https://projectnanda.org/">MIT NANDA</ExternalLink>.
              </p>
            </div>
            <p>
              <Link href="/projects">See all projects</Link>
            </p>
          </Fold>

          <Fold
            id="education"
            title="Education"
            hint="Fulton Science Academy and Georgia Tech dual enrollment"
          >
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.gatech}>Georgia Institute of Technology</ExternalLink>
              </h3>
              <p className="entry-date">Aug 2026 – present</p>
              <p className="entry-role">Dual enrollment</p>
              <p>MATH 1554, MATH 2551, CS 1301, CS 1331</p>
            </div>
            <div className="entry">
              <h3>
                <ExternalLink href={SITES.fsa}>Fulton Science Academy</ExternalLink>
              </h3>
              <p className="entry-date">Expected May 2029</p>
              <p className="entry-role">High school sophomore</p>
            </div>
          </Fold>
        </div>
      </main>
      <Footer />
    </>
  );
}
