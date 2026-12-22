import { FaArrowRight } from "react-icons/fa";
import { profile } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Compass from "./Compass";

export default function Hero() {
  return (
    <section className="archive-hero overflow-hidden bg-[var(--home-bg)]">
      <div className="relative flex min-h-[calc(100svh-74px)] flex-col justify-center">
        <Container className="relative z-10 py-14 md:py-20">
          <div className="max-w-xl">
            <p className="font-ui text-sm text-[var(--home-body)]">
              {profile.fullName} &middot; {profile.location}
            </p>

            <h1 className="mt-5 font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[var(--home-heading)]">
              {profile.role}
            </h1>

            <p className="mt-5 max-w-lg font-ui text-lg leading-8 text-[var(--home-body)]">
              I build responsive web applications and REST APIs using React, Java, and Spring Boot.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/projects">
                View projects
                <FaArrowRight size={11} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="surface">
                Contact me
              </Button>
              <a
                href={profile.resume}
                download
                className="font-ui font-medium text-[var(--home-heading-soft)] underline decoration-[var(--home-border-strong)] underline-offset-4"
              >
                Download CV
              </a>
            </div>
          </div>
        </Container>

        <Compass />
      </div>
    </section>
  );
}
