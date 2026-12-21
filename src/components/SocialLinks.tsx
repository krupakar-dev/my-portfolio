import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data";

const links = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
].filter((l) => l.href);

export default function SocialLinks() {
  return (
    <ul className="flex gap-5 text-xl">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="block p-1 opacity-85">
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
