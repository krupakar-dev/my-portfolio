import { education } from "../../data";
import Container from "../ui/Container";

export default function EducationPreview() {
  return (
    <section id="education" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <p className="section-label pt-1">Education</p>

          <div className="divide-y divide-[var(--home-border)]">
            {education.map((item) => (
              <article key={item.degree} className="py-1 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--home-heading)] md:text-3xl">
                    {item.degree}
                  </h2>
                  <p className="shrink-0 text-sm font-medium text-[var(--home-body)]">
                    {item.year}
                  </p>
                </div>
                <p className="mt-2 text-lg text-[var(--home-body)]">{item.college}</p>
                <p className="mt-2 text-sm font-semibold text-[var(--home-role-text)]">
                  GPA: {item.cgpa}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
