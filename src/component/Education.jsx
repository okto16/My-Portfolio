import { certifications, education } from "../data/content";
import ExternalLink from "./ExternalLink";

const Education = () => (
  <section id="education" className="bg-ink-raised py-20 sm:py-28">
    <div className="page grid gap-x-10 gap-y-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="text-2xl font-bold tracking-[-0.015em]">Education</h2>
        <p className="mt-8 text-[clamp(1.625rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
          {education.school}
        </p>
        <p className="mt-3 text-lg">{education.degree}</p>
        <p className="narrow mt-1 text-lg text-fog-muted">{education.period}</p>
        <p className="mt-6">GPA {education.gpa}</p>
        <p className="mt-1 max-w-[44ch] text-fog-muted">Thesis: {education.thesis}</p>
      </div>

      <div className="lg:col-span-7">
        <h2 className="text-2xl font-bold tracking-[-0.015em]">Certifications</h2>
        <ul className="mt-5">
          {certifications.map(({ title, issuer, date, url }) => (
            <li
              key={title}
              className="grid gap-x-8 gap-y-1 border-b border-ink-line py-5 sm:grid-cols-[minmax(0,1fr)_12.5rem]"
            >
              <div>
                <h3 className="font-semibold leading-snug">{title}</h3>
                <p className="mt-1 text-fog-muted">{issuer}</p>
                {url && <ExternalLink href={url}>View certificate</ExternalLink>}
              </div>
              <p className="narrow text-lg text-fog-muted sm:text-right">{date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Education;
