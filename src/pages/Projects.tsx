import { FaGithub } from "react-icons/fa";
import Page from "../components/Page";
import { projects } from "../data";

export default function Projects() {
  return (
    <Page title="Projects" intro="Full-stack web systems and event-driven Java microservices.">
      <div className="divide-y divide-line border-y border-line">
        {projects.map((project) => (
          <article key={project.title} className="grid gap-8 py-12 md:grid-cols-[1fr_1.5fr]">
            <div>
              {project.period && <p className="text-sm text-muted">{project.period}</p>}
              <h2 className="mt-1 text-3xl font-bold">{project.title}</h2>
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="mt-6 h-52 w-full object-contain object-left"
                />
              )}
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-md bg-violet/10 px-3 py-1 text-sm font-medium text-violet">
                    {t}
                  </li>
                ))}
              </ul>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-line mt-6">
                  <FaGithub /> View code
                </a>
              )}
            </div>
            <div className="self-center">
              <p className="text-lg leading-7 text-muted">{project.summary}</p>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-7 marker:text-violet">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
