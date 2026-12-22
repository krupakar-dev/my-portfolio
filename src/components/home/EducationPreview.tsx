import { education } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function EducationPreview() {
  return (
    <section id="education" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div>
            <p className="section-label pt-1">Education</p>
            <Button to="/education" variant="surface" className="mt-6 px-4 py-2 text-sm">
              Education details
            </Button>
          </div>

          {education.map((item) => (
            <article key={item.degree}>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--home-heading)] md:text-3xl">
                B.Tech in Computer Science and Engineering
              </h2>
              <p className="mt-3 text-base leading-7 text-[var(--home-body)]">
                {item.college} · {item.year} · GPA {item.cgpa}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
