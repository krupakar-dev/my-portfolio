import { job } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function ExperiencePreview() {
  return (
    <section id="experience" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div>
            <p className="section-label pt-1">Experience</p>
            <Button to="/experience" variant="surface" className="mt-6 text-sm px-4 py-2">
              Full details
            </Button>
          </div>

          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--home-heading)] md:text-3xl">
                {job.role}
              </h2>
              <p className="shrink-0 text-sm font-medium text-[var(--home-body)]">
                {job.period}
              </p>
            </div>
            <p className="mt-1.5 text-lg text-[var(--home-role-text)]">
              {job.company} · {job.location}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[var(--home-border)] pt-6 text-base leading-7 text-[var(--home-body)]">
              {job.points.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-3 size-1.5 shrink-0 rounded-full bg-[var(--home-role-text)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
