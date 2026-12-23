import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { projects } from "../../data";
import Container from "../ui/Container";

export default function FeaturedProjects() {
  return (
    <section id="featured-projects" className="border-t border-[var(--home-border)] py-14">
      <Container>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="section-label">Selected projects</h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-ui text-sm font-medium text-[var(--home-heading)]"
          >
            All projects
            <FaArrowRight size={11} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <li key={project.title}>
              <Link
                to="/projects"
                className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--home-border)] bg-[var(--home-surface)] p-6"
              >
                <h3 className="font-display text-2xl font-medium text-[var(--home-heading)]">
                  {project.title}
                </h3>
                <p className="mt-3 font-ui text-base leading-7 text-[var(--home-body)]">
                  {project.summary}
                </p>
                <p className="mt-auto pt-5 font-ui text-sm text-[var(--home-role-text)]">
                  {project.tech.slice(0, 4).join(" · ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
