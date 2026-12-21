import { education, profile } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const stats = [
  { value: "1.5 yrs", label: "Experience" },
  { value: education[0].cgpa, label: "B.Tech CSE GPA" },
  { value: "4", label: "Certifications" },
];

export default function AboutPreview() {
  return (
    <section id="about" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <p className="section-label pt-1">Summary</p>
          <div>
            <SectionHeading
              label=""
              title="Building responsive web apps and scalable Java backends."
              description={profile.summary}
              className="max-w-3xl [&>p:first-child]:hidden [&_h2]:mt-0 [&_h2]:text-[var(--home-heading)] [&_p:last-child]:text-[var(--home-body)]"
            />

            <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-[var(--home-border)] py-6 max-w-2xl">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-2xl font-bold text-[var(--home-heading)] sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--home-body)]">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button to="/about" variant="surface">
                More about me
              </Button>
              <Button href={profile.resume} download>
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
