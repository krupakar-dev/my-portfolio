import { projects } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function ProjectsPreview() {
  return (
    <section id="projects" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div>
            <p className="section-label pt-1">Projects</p>
            <Button to="/projects" variant="surface" className="mt-6 px-4 py-2 text-sm">
              Explore projects
            </Button>
          </div>

          <div className="divide-y divide-[var(--home-border)] border-y border-[var(--home-border)]">
            {projects.map((project) => (
              <article key={project.title} className="py-7 first:pt-6 last:pb-6">
                {project.period && (
                  <p className="text-sm font-medium text-[var(--home-role-text)]">
                    {project.period}
                  </p>
                )}
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[var(--home-heading)] md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--home-body)]">
                  {project.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--home-role-text)]">
                  {project.tech.slice(0, 4).map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
