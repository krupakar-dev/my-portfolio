import { FaArrowRight } from "react-icons/fa";
import { profile } from "../../data";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SparkIcon from "../ui/SparkIcon";

export default function Hero() {
  return (
    <section className="archive-hero relative isolate min-h-[calc(100svh-74px)] overflow-hidden bg-[var(--home-bg)]">
      <div className="compass-scene" aria-hidden="true">
        <img className="compass-art" src="/images/vintage-compass-scene.jpg" alt="" />
      </div>

      <Container className="relative z-10 flex min-h-[calc(100svh-74px)] flex-col justify-center py-16 md:py-20">
        <div className="max-w-xl lg:w-[46%]">
          <p className="hero-location font-ui text-xs font-medium uppercase tracking-[0.16em] text-[var(--home-body)]">
            {profile.location}
            <span aria-hidden="true" />
          </p>

          <h1 className="mt-5 max-w-[10ch] font-display text-[clamp(3.25rem,7vw,6.25rem)] font-medium leading-[0.88] tracking-[-0.035em] text-[var(--home-heading)]">
            {profile.role}
          </h1>

          <p className="mt-6 max-w-lg font-ui text-base leading-7 text-[var(--home-body)] md:text-lg md:leading-8">
            I build responsive web applications and REST APIs using React, Java, and Spring Boot.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/projects">
              View Projects
              <FaArrowRight size={11} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="surface">
              Contact Me
            </Button>
          </div>
        </div>

        <a
          href="#featured-projects"
          className="hero-scroll absolute bottom-7 left-0 inline-flex items-center gap-3 font-ui text-[0.65rem] font-medium uppercase tracking-[0.14em] text-[var(--home-heading-soft)]"
        >
          <SparkIcon className="size-3.5 text-[var(--home-role-text)]" />
          <span>Scroll to explore</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
