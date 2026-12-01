import { projects } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";

export function Work() {
  return (
    <section id="work" className="column mt-44 scroll-mt-28">
      <h2 className="title reveal mb-10">Selected work</h2>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
