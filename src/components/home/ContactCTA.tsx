import { profile } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function ContactCTA() {
  return (
    <section className="section border-t border-[var(--home-border)]">
      <Container className="text-center">
        <SectionHeading
          label="Contact"
          title="Let's build something reliable together."
          description="Open to software development roles with Java, Spring Boot, React.js, and REST APIs. Reach out directly or download my resume."
          align="center"
          className="[&_h2]:text-[var(--home-heading)] [&_p:last-child]:text-[var(--home-body)]"
        />
        <p className="mt-5 text-sm text-[var(--home-body)]">
          {profile.email} · {profile.phone}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button to="/contact" className="shadow-[var(--shadow-primary)]">
            Let&apos;s Talk
          </Button>
          <Button href={profile.resume} download variant="surface">
            Download CV
          </Button>
        </div>
      </Container>
    </section>
  );
}
