import { useState, type FormEvent } from "react";
import Page from "../components/Page";
import SocialLinks from "../components/SocialLinks";
import { profile } from "../data";

const field = "mt-2 w-full rounded-md border border-line bg-white px-4 py-3";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copy = () => navigator.clipboard.writeText(profile.email).then(() => setCopied(true), () => {});

  return (
    <Page title="Contact" intro="Hiring, or want to talk about a project? Send me an email.">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Direct contact</h2>
          <p className="mt-3 break-all text-lg">{profile.email}</p>
          <p className="mt-1 text-muted">{profile.phone}</p>
          <p className="mt-1 text-muted">{profile.location}</p>
          <button onClick={copy} className="btn-line mt-5">{copied ? "Email copied" : "Copy email"}</button>
          <div className="mt-8 text-violet"><SocialLinks /></div>
        </div>
        <form onSubmit={send} className="space-y-5">
          <label className="block font-semibold">
            Your name
            <input name="name" required className={field} />
          </label>
          <label className="block font-semibold">
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>
          <button className="btn-solid">Open in email app</button>
        </form>
      </div>
    </Page>
  );
}
