import Page from "../components/Page";
import { skills } from "../data";

export default function Skills() {
  return (
    <Page title="Skills" intro="The languages, tools and fundamentals I work with.">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-4 py-7 md:grid-cols-[1fr_2fr]">
            <dt className="font-display text-2xl font-semibold">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md border border-line bg-white px-4 py-2">{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Page>
  );
}
