import { profile } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function AboutPreview() {
  return (
    <section id="about" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <p className="section-label pt-1">About</p>
          <div>
            <SectionHeading
              label=""
              title="Building responsive apps and reliable backends."
              description="A software developer with 1.5 years of experience across React applications and Java/Spring Boot APIs. I enjoy turning complex workflows into clear, reliable software."
              className="max-w-3xl [&>p:first-child]:hidden [&_h2]:mt-0 [&_h2]:text-[var(--home-heading)] [&_p:last-child]:text-[var(--home-body)]"
            />

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button to="/about" variant="surface">
                Read about me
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
