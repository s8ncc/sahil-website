import type { Metadata } from "next";
import Fold from "../components/fold";
import Footer from "../components/footer";
import ProjectsList from "../components/projects-list";
import SiteNav from "../components/site-nav";
import { ExternalLink, linkTexts } from "../data/links";
import {
  ADDITIONAL_PROJECTS,
  MAJOR_PROJECTS,
  RECOGNITION_GROUPS,
  RESOURCE_INTRO,
  RESOURCES,
  SKILLS,
} from "./projects-data";

export const metadata: Metadata = {
  title: "Project Portfolio — Sahil Singh",
  description:
    "A structured index of Sahil Singh's research, engineering projects, recognition, and technical work.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <SiteNav active="projects" />
      <main className="page">
        <h1 className="page-title">Projects</h1>
        <ProjectsList projects={MAJOR_PROJECTS} />

        <div className="folds">
          <Fold id="recognition" title="Recognition">
            <ul>
              {RECOGNITION_GROUPS.map((group) => (
                <li key={group.label}>{linkTexts([group.text])}</li>
              ))}
            </ul>
          </Fold>

          <Fold id="builds" title="Other projects">
            <ul>
              {ADDITIONAL_PROJECTS.map((project) => (
                <li key={project.name}>
                  <strong>
                    {"href" in project ? (
                      <ExternalLink href={project.href}>{project.name}</ExternalLink>
                    ) : (
                      project.name
                    )}
                  </strong>
                  : {project.body}
                </li>
              ))}
            </ul>
          </Fold>

          <Fold id="skills" title="Skills">
            <p>{SKILLS.join(", ")}</p>
          </Fold>

          <Fold id="archive" title="Earlier work">
            <p>{RESOURCE_INTRO}</p>
            <ul>
              {RESOURCES.map((resource) => (
                <li key={resource.href}>
                  <a href={resource.href} target="_blank" rel="noreferrer">
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </Fold>
        </div>
      </main>
      <Footer />
    </>
  );
}
