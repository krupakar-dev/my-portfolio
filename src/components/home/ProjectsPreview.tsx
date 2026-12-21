import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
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
            <Button to="/projects" variant="surface" className="mt-6 text-sm px-4 py-2">
              All projects
            </Button>
          </div>

          <div className="divide-y divide-[var(--home-border)] border-y border-[var(--home-border)]">
            {projects.map((project, index) => (
              <article key={project.title} className="py-10 first:pt-8 last:pb-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-mono text-xs font-medium tracking-[0.16em] text-[var(--home-role-text)] uppercase">
                    0{index + 1}
                    {project.period ? ` · ${project.period}` : ""}
                  </p>
                </div>

                <div className={`mt-3 grid gap-8 ${project.image ? "md:grid-cols-[1fr_240px] md:items-start" : ""}`}>
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--home-heading)] md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[var(--home-body)]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-[15px] leading-7 text-[var(--home-body)]">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            className="mt-3 size-1.5 shrink-0 rounded-full bg-[var(--home-role-text)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 font-mono text-xs leading-6 text-[var(--home-role-text)]">
                      {project.tech.join(" · ")}
                    </p>

                    <Link
                      to="/projects"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--home-heading)]"
                    >
                      View project details
                      <FaArrowRight size={11} aria-hidden="true" />
                    </Link>
                  </div>

                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-44 w-full object-contain object-left opacity-95 md:object-right"
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
