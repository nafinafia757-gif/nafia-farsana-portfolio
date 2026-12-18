import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-8">
        {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>
    </Section>
  );
}
