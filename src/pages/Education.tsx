import Page from "../components/Page";
import { education } from "../data";

export default function Education() {
  return (
    <Page title="Education" intro="From school to a B.Tech in Computer Science, most recent first.">
      <ol className="ml-2 border-l-2 border-line">
        {education.map((item) => (
          <li key={item.degree} className="relative pb-12 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[9px] top-2 size-4 rounded-full border-4 border-paper bg-violet" />
            <p className="text-muted">{item.year}</p>
            <h2 className="mt-1 text-2xl font-bold">{item.degree}</h2>
            <p className="mt-1">{item.college}</p>
            <p className="mt-2 font-semibold text-violet">CGPA {item.cgpa}</p>
          </li>
        ))}
      </ol>
    </Page>
  );
}
