import Page from "../components/Page";
import { certifications } from "../data";

export default function Certifications() {
  return (
    <Page
      title="Certifications"
      intro="Training and credentials in software development, Java, and cloud computing."
    >
      <ul className="divide-y divide-line border-y border-line">
        {certifications.map((certification) => (
          <li
            key={certification.title}
            className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <h2 className="text-xl font-semibold">{certification.title}</h2>
            <p className="text-muted">{certification.issuer}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
