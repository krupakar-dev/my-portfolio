import { certifications } from "../../data";
import Container from "../ui/Container";

export default function CertificationsPreview() {
  return (
    <section id="certifications" className="section border-t border-[var(--home-border)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <p className="section-label pt-1">Certifications</p>

          <ul className="divide-y divide-[var(--home-border)] border-y border-[var(--home-border)]">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-display text-lg font-semibold text-[var(--home-heading)]">
                  {cert.title}
                </span>
                <span className="text-sm text-[var(--home-body)]">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
