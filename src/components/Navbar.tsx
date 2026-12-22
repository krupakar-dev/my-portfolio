import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { profile } from "../data";
import Container from "./ui/Container";
import SparkIcon from "./ui/SparkIcon";

const navItems = [
  { path: "/about", label: "About" },
  { path: "/education", label: "Education" },
  { path: "/skills", label: "Skills" },
  { path: "/experience", label: "Experience" },
  { path: "/projects", label: "Projects" },
  { path: "/certifications", label: "Certifications" },
];

type ThemeMode = "dark" | "light";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("portfolio-theme");
  return saved === "light" ? "light" : "dark";
}

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const { pathname } = useLocation();
  const open = openPath === pathname;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleMenu = () => setOpenPath(open ? null : pathname);

  const renderLinks = (mobile = false) =>
    navItems.map(({ path, label }) => (
      <li key={path}>
        <NavLink
          to={path}
          onClick={() => setOpenPath(null)}
          className={({ isActive }) =>
            `block font-ui text-base font-normal ${
              mobile ? "py-2.5" : "py-1"
            } ${
              isActive
                ? "text-[var(--home-heading)]"
                : "text-[var(--home-body)]"
            }`
          }
        >
          {label}
        </NavLink>
      </li>
    ));

  const isLight = theme === "light";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--home-border)] bg-[var(--home-nav-bg)] backdrop-blur-md">
      <Container className="flex h-[74px] items-center justify-between gap-6">
        {/* Left monogram logo K ✦ | */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            aria-label={`${profile.name} home`}
            className="flex items-center gap-2 font-display text-[32px] font-medium leading-none text-[var(--home-heading)]"
          >
            <span>{profile.name[0]}</span>
            <SparkIcon className="size-2.5 text-[var(--home-role-text)]" />
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-[var(--home-border)] md:block"
          />
        </div>

        {/* Center serif links */}
        <ul className="hidden items-center gap-9 md:flex">{renderLinks()}</ul>

        {/* Right dual theme toggle + Let's Talk ✦ */}
        <div className="hidden items-center gap-3.5 md:flex">
          <div
            role="group"
            aria-label="Theme switcher"
            className="inline-flex items-center gap-0.5 rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] p-1"
          >
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-label="Light mode"
              aria-pressed={isLight}
              className={`grid size-7 place-items-center rounded-full ${
                isLight
                  ? "bg-[var(--home-heading)] text-[var(--home-bg)]"
                  : "text-[var(--home-body)]"
              }`}
            >
              <FaSun size={12} />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-label="Dark mode"
              aria-pressed={!isLight}
              className={`grid size-7 place-items-center rounded-full ${
                !isLight
                  ? "bg-[var(--home-heading)]/15 text-[var(--home-heading)]"
                  : "text-[var(--home-body)]"
              }`}
            >
              <FaMoon size={11} />
            </button>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] px-5 py-2 font-ui text-sm font-medium text-[var(--home-heading)]"
          >
            <span>Let&apos;s Talk</span>
            <SparkIcon className="size-2.5 text-[var(--home-role-text)]" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="grid size-9 place-items-center rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] text-[var(--home-heading)]"
          >
            {isLight ? <FaMoon size={13} /> : <FaSun size={13} />}
          </button>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] text-[var(--home-heading)]"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <FaTimes size={15} /> : <FaBars size={15} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-[var(--home-border)] bg-[var(--home-bg)] md:hidden">
          <Container className="py-5">
            <ul className="flex flex-col">{renderLinks(true)}</ul>
            <Link
              to="/contact"
              onClick={() => setOpenPath(null)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--home-border-strong)] bg-[var(--home-surface)] px-5 py-2.5 font-ui text-base font-medium text-[var(--home-heading)]"
            >
              <span>Let&apos;s Talk</span>
              <SparkIcon className="size-2.5 text-[var(--home-role-text)]" />
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
