import { Link } from "react-router-dom";
import { pages, profile } from "../data";
import SocialLinks from "./SocialLinks";
import Container from "./ui/Container";
import SparkIcon from "./ui/SparkIcon";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--home-border)] bg-[var(--home-bg)] text-[var(--home-body)]">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-2xl font-medium text-[var(--home-heading)]"
          >
            <span>{profile.name[0]}</span>
            <SparkIcon className="size-2.5 text-[var(--home-role-text)]" />
            <span className="ml-1 text-lg">{profile.fullName}</span>
          </Link>
          <p className="font-ui text-xs tracking-[0.06em]">
            Hyderabad, India &middot; Java, Spring Boot &amp; React.js
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-base">
          {pages.map(({ path, label }) => (
            <li key={path}>
              <Link to={path}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="text-[var(--home-heading)]">
          <SocialLinks />
        </div>
      </Container>
    </footer>
  );
}
