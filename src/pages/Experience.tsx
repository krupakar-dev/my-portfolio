import Page from "../components/Page";
import { job } from "../data";

export default function Experience() {
  return (
    <Page title="Experience" intro="Building responsive React.js applications in Agile Scrum teams.">
      <div className="grid gap-6 border-t border-line py-10 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-3xl font-bold">{job.role}</h2>
          <p className="mt-2 text-lg text-violet">{job.company}</p>
          <p className="mt-1 text-muted">{job.location}</p>
          <p className="mt-1 text-sm text-muted">{job.period}</p>
        </div>
        <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-7 marker:text-violet">
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
