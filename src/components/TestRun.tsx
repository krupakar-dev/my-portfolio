import { FaCheck } from "react-icons/fa";

const checks = [
  "writes Java with OOP and data structures",
  "automates UI flows with Cypress",
  "has built 60+ API automation scripts",
  "tests APIs in a CI/CD pipeline",
  "builds full-stack apps with React and Node.js",
];

export default function TestRun() {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
        <h2 className="text-lg font-semibold">krupakar.spec</h2>
        <span className="text-sm text-[var(--home-body)]">Test results</span>
      </div>
      <ul className="space-y-4 px-5 py-5">
        {checks.map((check) => (
          <li key={check} className="flex gap-3">
            <FaCheck className="mt-1 shrink-0 text-pass" aria-label="Passed" />
            {check}
          </li>
        ))}
      </ul>
      <p className="border-t border-white/15 px-5 py-3 font-semibold text-pass">
        {checks.length} of {checks.length} passing
      </p>
    </div>
  );
}
