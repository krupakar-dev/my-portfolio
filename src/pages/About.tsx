import { FaArrowUp, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import Photo from "../components/Photo";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import { coreIdentity, profile } from "../data";

const socialActions = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
].filter((item) => item.href);

const railButton =
  "grid size-11 place-items-center rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] text-[var(--home-heading)] shadow-[var(--home-card-shadow)]";

export default function About() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="home-surface relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <Container className="py-16 md:py-20 lg:pr-24">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.15fr] lg:gap-16">
          {/* Editorial monochrome portrait */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="about-portrait-glow pointer-events-none absolute inset-0 rounded-full blur-2xl"
            />
            <div className="relative w-full max-w-[360px] md:max-w-[420px]">
              <Photo className="about-portrait-mask aspect-square w-full object-contain object-center grayscale contrast-[1.06] md:scale-105" />
            </div>
          </div>

          {/* Bio content */}
          <div className="max-w-xl">
            <h1 className="font-display text-5xl font-bold tracking-[-0.03em] text-[var(--home-heading)] md:text-6xl">
              About Me
            </h1>
            <div
              aria-hidden="true"
              className="mt-4 h-px w-16 bg-[var(--home-role-text)]"
            />

            <div className="mt-8 space-y-5 text-base leading-8 text-[var(--home-body)] md:text-[17px]">
              <p>
                {profile.summary}
              </p>
              <p>
                Currently working as a Trainee Programmer at Olive Technology Pvt. Ltd. in
                Hyderabad, building responsive React.js and JavaScript applications in an
                Agile Scrum team, integrating REST APIs, and collaborating closely across
                backend and QA.
              </p>
            </div>

            <div className="mt-9">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[var(--home-body)] uppercase">
                Core Identity
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {coreIdentity.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] px-4 py-2 text-sm font-medium text-[var(--home-heading)] shadow-[var(--home-card-shadow)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button href={profile.resume} download>
                Download CV
              </Button>
              <Button to="/contact" variant="surface">
                Contact Me
              </Button>
            </div>

            {/* Inline social buttons for smaller screens */}
            <div className="mt-8 flex items-center gap-3 lg:hidden">
              {socialActions.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={label}
                  className={railButton}
                >
                  <Icon size={16} />
                </a>
              ))}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className={railButton}
              >
                <FaArrowUp size={15} />
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Floating right-edge social rail (desktop) */}
      <aside
        aria-label="Social links and page actions"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      >
        {socialActions.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
            aria-label={label}
            className={railButton}
          >
            <Icon size={16} />
          </a>
        ))}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={railButton}
        >
          <FaArrowUp size={15} />
        </button>
      </aside>
    </section>
  );
}
