import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import archiveHero from "../../assets/images/curiosity-archive-hero.png";
import heroBg from "../../assets/images/hero-archive-bg.jpg";
import { profile } from "../../data";
import Container from "../ui/Container";
import SparkIcon from "../ui/SparkIcon";
import CosmicOrbitCanvas from "./CosmicOrbitCanvas";

export default function Hero() {
  return (
    <section className="archive-hero relative flex min-h-[calc(100vh-74px)] flex-col justify-between overflow-hidden bg-[var(--home-bg)]">
      {/* Artwork + moving orbits. Below the text on small screens, behind it on large ones. */}
      <div className="archive-stage relative order-last aspect-square w-full [--fx:0.74] lg:absolute lg:inset-0 lg:aspect-auto lg:[--fx:0.35]">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover [object-position:calc(var(--fx)*100%)_100%] lg:hidden"
        />
        <img
          src={archiveHero}
          alt=""
          className="absolute inset-0 hidden h-full w-full object-cover object-center lg:block"
        />
        <CosmicOrbitCanvas />
      </div>

      {/* Foreground editorial copy */}
      <Container className="relative z-10 flex flex-1 items-center py-16 md:py-20 lg:sr-only">
        <div className="max-w-xl">
          {/* Eyebrow + hairline rule */}
          <div className="flex items-center gap-4">
            <span className="font-ui text-[10px] font-medium tracking-[0.26em] text-[var(--home-body)] uppercase sm:text-[11px]">
              The Curiosity Archive &mdash; Vol. 001
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-[var(--home-border-strong)] sm:block"
            />
          </div>

          {/* High-contrast editorial display headline */}
          <h1 className="mt-6 font-display text-[clamp(3.1rem,6.5vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.02em] text-[var(--home-heading)]">
            What lies <em className="font-normal italic text-[var(--home-role-text)]">beyond</em>
            <br />
            what we know?
          </h1>

          {/* Name + hairline rule */}
          <div className="mt-8 flex items-center gap-5">
            <p className="font-display text-2xl font-normal tracking-[0.08em] text-[var(--home-heading)] sm:text-[26px]">
              I&rsquo;m {profile.name}.
            </p>
            <span
              aria-hidden="true"
              className="h-px w-16 bg-[var(--home-border-strong)] sm:w-20"
            />
          </div>

          {/* Subtitle */}
          <p className="mt-4 max-w-sm text-[17px] leading-7 text-[var(--home-body)]">
            A curious mind exploring the intersection of technology, creativity and
            possibility.
          </p>

          {/* CTA row matching exact reference silhouette */}
          <div className="mt-9 flex flex-wrap items-center gap-7">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-[2px] bg-[var(--btn-solid-bg)] px-6 py-3 font-ui text-[13px] font-medium tracking-[0.02em] text-[var(--btn-solid-text)] lg:hidden"
            >
              <span>View My Work</span>
              <FaArrowRight size={11} aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="border-b border-[var(--home-border-strong)] pb-1.5 font-display text-[17px] tracking-[0.03em] text-[var(--home-heading-soft)] lg:hidden"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </Container>

      {/* Bottom-left compass star + scroll prompt */}
      <div className="relative z-10 pb-8 lg:sr-only">
        <Container>
          <a
            href="#about"
            className="inline-flex items-center gap-3 font-ui text-[10px] font-medium tracking-[0.26em] text-[var(--home-body)] uppercase lg:hidden"
          >
            <SparkIcon className="spark-twinkle size-4 text-[var(--home-heading)]" />
            <span>Scroll to explore</span>
          </a>
        </Container>
      </div>

      <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
        <a
          href="#projects"
          aria-label="View my work"
          className="pointer-events-auto absolute focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-heading)]"
          style={{ left: "6.1%", top: "60.7%", width: "11.4%", height: "6%" }}
        />
        <Link
          to="/contact"
          aria-label="Get in touch"
          className="pointer-events-auto absolute focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-heading)]"
          style={{ left: "20.1%", top: "60.7%", width: "7%", height: "6%" }}
        />
        <a
          href="#about"
          aria-label="Scroll to explore"
          className="pointer-events-auto absolute focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-heading)]"
          style={{ left: "5%", top: "87.5%", width: "29%", height: "9%" }}
        />
      </div>
    </section>
  );
}
