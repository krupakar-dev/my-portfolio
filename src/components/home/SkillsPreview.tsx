import { skills } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function SkillsPreview() {
  return (
    <section id="skills" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div>
            <p className="section-label pt-1">Technical Skills</p>
            <Button to="/skills" variant="surface" className="mt-6 text-sm px-4 py-2">
              View all
            </Button>
          </div>

          <dl className="divide-y divide-[var(--home-border)] border-y border-[var(--home-border)]">
            {skills.map((group) => (
              <div
                key={group.title}
                className="grid gap-3 py-5 sm:grid-cols-[170px_1fr] sm:items-baseline"
              >
                <dt className="font-display text-lg font-semibold text-[var(--home-heading)]">
                  {group.title}
                </dt>
                <dd className="text-base leading-7 text-[var(--home-body)]">
                  {group.items.join("  ·  ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
