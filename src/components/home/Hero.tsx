import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { profile } from "../../data";
import Container from "../ui/Container";
import Compass from "./Compass";

export default function Hero() {
  return (
    <section className="archive-hero relative flex min-h-[calc(100vh-74px)] flex-col justify-between overflow-hidden bg-[var(--home-bg)]">
      {/* Foreground editorial copy */}
      <Container className="relative z-10 flex flex-1 items-center py-16 md:py-20">
        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span className="font-ui text-sm font-normal text-[var(--home-body)]">
              {profile.fullName} &middot; {profile.location}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-[var(--home-border-strong)] sm:block"
            />
          </div>

          <h1 className="mt-6 max-w-2xl font-display text-[clamp(3.5rem,7vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[var(--home-heading)]">
            {profile.role}
          </h1>

          <p className="mt-6 max-w-lg font-ui text-lg leading-8 text-[var(--home-body)] sm:text-xl">
            I build responsive web applications and REST APIs using React, Java, and
            Spring Boot.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-[2px] bg-[var(--btn-solid-bg)] px-6 py-3 font-ui text-sm font-medium text-[var(--btn-solid-text)]"
            >
              <span>View projects</span>
              <FaArrowRight size={11} aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="font-ui text-base font-medium text-[var(--home-heading-soft)] underline decoration-[var(--home-border-strong)] underline-offset-4"
            >
              Contact me
            </Link>
          </div>
        </div>
      </Container>

      <Compass />

      <div className="relative z-10 pb-8">
        <Container>
          <a
            href="#about"
            className="inline-flex items-center gap-3 font-ui text-xs font-medium tracking-[0.12em] text-[var(--home-body)] uppercase"
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-[var(--home-role-text)]" />
            <span>Explore my work</span>
          </a>
        </Container>
      </div>
    </section>
  );
}
