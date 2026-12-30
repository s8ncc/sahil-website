import { ExternalLink, linkTexts } from "../data/links";
import type { MajorProject } from "../projects/projects-data";

function ProjectBody({ project }: { project: MajorProject }) {
  const [lead, problem, approach, contribution, status] = linkTexts([
    project.lead ?? "",
    project.problem,
    project.approach,
    project.contribution,
    project.status,
  ]);

  return (
    <div className="project-body">
      <h3>{project.name}</h3>
      {project.links ? (
        <p className="entry-links">
          {project.links.map((link) => (
            <ExternalLink href={link.href} key={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </p>
      ) : null}
      {project.lead ? <p>{lead}</p> : null}
      <h4>Problem</h4>
      <p>{problem}</p>
      <h4>Approach</h4>
      <p>{approach}</p>
      <h4>Contribution</h4>
      <p>{contribution}</p>
      <h4>Status</h4>
      <p>{status}</p>
      {project.supplementalSections?.map((section) => (
        <div key={section.label}>
          <h4>{section.label}</h4>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      {project.technicalStack?.map((item) => (
        <div key={item.label}>
          <h4>{item.label}</h4>
          <p>{item.items}</p>
        </div>
      ))}
    </div>
  );
}

export default function ProjectsList({ projects }: { projects: readonly MajorProject[] }) {
  return (
    <div className="projects">
      {projects.map((project) => (
        <details className="project" id={project.id} key={project.id} name="project">
          <summary>
            <span className="project-name">{project.shortName}</span>
            <span className="project-blurb">{project.blurb}</span>
          </summary>
          <ProjectBody project={project} />
        </details>
      ))}
    </div>
  );
}
