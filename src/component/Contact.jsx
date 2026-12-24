import { useState } from "react";
import { profile } from "../data/content";
import ExternalLink from "./ExternalLink";
import Icon from "./Icon";

const Contact = () => {
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email address copied");
    } catch {
      setStatus("Copying was blocked, please select the address instead");
    }
    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-36">
      <div className="page">
        <h2 className="section-title max-w-[16ch]">Have a role or a project in mind?</h2>
        <p className="mt-6 max-w-[52ch] text-lg text-fog-muted">
          Email is the best way to reach me, whether you are hiring for enterprise application work
          or looking for someone to build with.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="link mt-10 inline-block min-h-11 max-w-full py-1 break-words text-[clamp(1.5rem,5.4vw,4rem)] font-semibold leading-tight tracking-[-0.03em] text-signal hover:text-fog lg:mt-14"
        >
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copyEmail} className="btn btn-secondary">
            Copy email
          </button>
          <p role="status" className="text-fog-muted">
            {status}
          </p>
        </div>

        <dl className="mt-16 grid gap-x-10 gap-y-8 border-t border-ink-line pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-fog-muted">Profiles</dt>
            <dd className="mt-1 flex gap-7">
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
            </dd>
          </div>
          <div>
            <dt className="text-fog-muted">CV (PDF)</dt>
            <dd className="mt-1 flex gap-7">
              <a href={profile.cvEnglish} download className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
                English <Icon name="down" className="h-4 w-4" />
              </a>
              <a href={profile.cvIndonesian} download hrefLang="id" className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
                Indonesian <Icon name="down" className="h-4 w-4" />
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-fog-muted">Based in</dt>
            <dd className="mt-1 flex min-h-11 items-center">{profile.location}, Indonesia</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default Contact;
