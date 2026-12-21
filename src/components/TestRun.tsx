import { useState } from "react";
import { FaCheck } from "react-icons/fa";

const checks = [
  "writes Java with OOP and data structures",
  "automates UI flows with Cypress",
  "has built 60+ API automation scripts",
  "tests APIs in a CI/CD pipeline",
  "builds full-stack apps with React and Node.js",
];

export default function TestRun() {
  const [run, setRun] = useState(0);

  return (
    <div className="rounded-xl border border-white/15 bg-white/5">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
        <h2 className="text-lg font-semibold">krupakar.spec</h2>
        <button onClick={() => setRun(run + 1)} className="rounded-md border border-white/25 px-3 py-1 text-sm hover:border-lilac">
          Run again
        </button>
      </div>
      <ul key={run} className="space-y-4 px-5 py-5">
        {checks.map((check, i) => (
          <li key={check} className="pass-in flex gap-3" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
            <FaCheck className="mt-1 shrink-0 text-pass" aria-label="Passed" />
            {check}
          </li>
        ))}
      </ul>
      <p key={`t${run}`} className="pass-in border-t border-white/15 px-5 py-3 font-semibold text-pass" style={{ animationDelay: "2.1s" }}>
        {checks.length} of {checks.length} passing
      </p>
    </div>
  );
}
