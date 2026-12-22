import Button from "../ui/Button";
import Container from "../ui/Container";

const highlightedSkills = ["Java", "Spring Boot", "React.js", "REST APIs", "MySQL"];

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

          <div>
            <p className="max-w-2xl text-lg leading-8 text-[var(--home-body)]">
              A full-stack toolkit spanning responsive interfaces, Java services, REST APIs,
              and relational databases.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {highlightedSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[var(--home-border-strong)] px-4 py-2 text-sm font-medium text-[var(--home-heading)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
