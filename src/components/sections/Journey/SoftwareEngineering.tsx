import { ExperienceItem } from "@/components/ui/ExperienceItem";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import styles from "./Journey.module.css";
import { Subsection } from "./Subsection";

export function SoftwareEngineering() {
  return (
    <div className={styles.panel}>
      <Subsection title="Professional experience">
        <div>
          {experience.map((item) => (
            <ExperienceItem key={`${item.organization.name} ${item.position}`} experience={item} />
          ))}
        </div>
      </Subsection>
      <Subsection title="Personal projects">
        <ProjectShowcase projects={projects} />
      </Subsection>
    </div>
  );
}
