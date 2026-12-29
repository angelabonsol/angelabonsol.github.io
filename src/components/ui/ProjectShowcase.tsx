import type { Project } from "@/types/content";
import { Button } from "./Button";
import { MediaFrame } from "./MediaFrame";
import styles from "./ProjectShowcase.module.css";
import { TechList } from "./TechList";

function ProjectEntry({ project }: { project: Project }) {
  const { title, description, preview, technologies, status, credit } = project;
  const { featured, githubUrl, demo, caseStudyUrl } = project;
  const links = [
    demo,
    githubUrl && { label: "GitHub", href: githubUrl },
    caseStudyUrl && { label: "Case study", href: caseStudyUrl },
  ].filter((link) => !!link);

  return (
    <li className={featured ? styles.featured : styles.project}>
      <MediaFrame slot={preview} />
      <div className={styles.copy}>
        <p className={`label ${styles.status}`}>{status}</p>
        <h5 className={styles.title}>{title}</h5>
        {description && <p>{description}</p>}
        {credit && <p>{credit}</p>}
        <TechList items={technologies} />
        {links.length > 0 && (
          <ul className={styles.links}>
            {links.map(({ label, href }) => {
              const onThisPage = href.startsWith("/#");
              return (
                <li key={href}>
                  <Button
                    href={href}
                    variant="text"
                    arrow={onThisPage ? undefined : "up-right"}
                    external={!onThisPage}
                  >
                    {label}
                    <span className="visually-hidden">: {title}</span>
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </li>
  );
}

/** Renders any list of projects; add new ones in `src/content/projects.ts`. */
export function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <ProjectEntry key={project.title} project={project} />
      ))}
    </ul>
  );
}
