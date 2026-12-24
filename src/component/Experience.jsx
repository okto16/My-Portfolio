/* eslint-disable react/prop-types */
import { currentJob, internships } from "../data/content";

const Stack = ({ items }) => (
  <p className="mt-5 font-semibold text-signal-deep">
    <span className="sr-only">Technologies: </span>
    {items.join(", ")}
  </p>
);

const Points = ({ items }) => (
  <ul className="mt-5 space-y-3">
    {items.map((point) => (
      <li key={point} className="relative max-w-[62ch] pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-0.5 before:w-3 before:bg-signal-deep">
        {point}
      </li>
    ))}
  </ul>
);

const Experience = () => (
  <section id="experience" className="on-paper bg-paper py-20 text-paper-ink sm:py-28 lg:py-32">
    <div className="page">
      <h2 className="section-title">Experience</h2>

      <article className="mt-12 grid gap-x-10 gap-y-10 border-t-[3px] border-paper-ink pt-7 lg:mt-16 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="narrow text-lg text-paper-muted">
              {currentJob.period}
            </p>
            <h3 className="mt-2 text-[1.75rem] font-bold leading-tight tracking-[-0.02em]">
              {currentJob.company}
            </h3>
            <p className="mt-2 text-lg">{currentJob.role}</p>
            <p className="text-paper-muted">{currentJob.type}</p>
          </div>
        </header>
        <div className="space-y-12 lg:col-span-8">
          {currentJob.workstreams.map((stream) => (
            <section key={stream.title}>
              <h4 className="text-2xl font-bold leading-tight tracking-[-0.015em]">
                {stream.title}
              </h4>
              <p className="mt-3 max-w-[62ch] text-lg text-paper-muted">{stream.summary}</p>
              <Points items={stream.points} />
              <Stack items={stream.stack} />
            </section>
          ))}
        </div>
      </article>

      <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {internships.map((job) => (
          <article key={job.company} className="border-t border-paper-ink pt-6">
            <p className="narrow text-lg text-paper-muted">{job.period}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.015em]">{job.company}</h3>
            <p className="mt-1">{job.role}</p>
            <Points items={job.points} />
            <Stack items={job.stack} />
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
