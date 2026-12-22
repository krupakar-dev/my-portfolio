import { certifications } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function CertificationsPreview() {
  return (
    <section id="certifications" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div>
            <p className="section-label pt-1">Certifications</p>
            <Button to="/certifications" variant="surface" className="mt-6 px-4 py-2 text-sm">
              View certifications
            </Button>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-[var(--home-body)]">
            {certifications.length} credentials covering Java full-stack development, AWS
            cloud fundamentals, and programming.
          </p>
        </div>
      </Container>
    </section>
  );
}
