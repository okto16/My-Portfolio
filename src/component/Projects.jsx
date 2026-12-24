/* eslint-disable react/prop-types */
import { featuredProjects, moreProjects } from "../data/content";
import ExternalLink from "./ExternalLink";
import Icon from "./Icon";

const Screenshot = ({ project, className = "" }) => (
  <img
    src={project.image}
    width={project.size[0]}
    height={project.size[1]}
    alt={project.alt}
    loading="lazy"
    decoding="async"
    className={`h-auto w-full rounded-md ${className}`}
  />
);

const ProjectFacts = ({ project }) => (
  <>
    <dl className="space-y-4">
      <div>
        <dt className="font-semibold">Goal</dt>
        <dd className="text-fog-muted">{project.goal}</dd>
      </div>
      <div>
        <dt className="font-semibold">My contribution</dt>
        <dd className="text-fog-muted">{project.contribution}</dd>
      </div>
      <div>
        <dt className="font-semibold">Built with</dt>
        <dd className="text-fog-muted">{project.stack.join(", ")}</dd>
      </div>
    </dl>
    <ExternalLink href={project.github} className="mt-5 text-signal">
      Source on GitHub<span className="sr-only">: {project.title}</span>
    </ExternalLink>
  </>
);

const Projects = () => (
  <section id="projects" className="border-t border-ink-line py-20 sm:py-28 lg:py-36">
    <div className="page">
      <h2 className="section-title">Projects</h2>
      <p className="mt-5 max-w-[56ch] text-lg text-fog-muted">
        Personal, internship and academic work with public source code. My work on hospital systems
        belongs to my employer, so it is described under Experience only.
      </p>

      <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
        {featuredProjects.map((project) => (
          <article key={project.title} className="group">
            <div className="reveal overflow-hidden rounded-md bg-paper lg:w-10/12 lg:group-even:ml-auto">
              <Screenshot
                project={project}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
            </div>
            <div className="mt-7 grid gap-x-10 gap-y-6 lg:w-10/12 lg:grid-cols-2 lg:group-even:ml-auto">
              <div>
                <h3 className="wide text-[clamp(1.625rem,2.8vw,2.375rem)] leading-[1.05]">
                  {project.title}
                </h3>
                <p className="narrow mt-3 text-lg text-fog-muted">{project.period}</p>
                <p className="mt-4 max-w-[40ch] text-lg">{project.description}</p>
              </div>
              <div>
                <ProjectFacts project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-24 text-2xl font-bold tracking-[-0.015em] lg:mt-32">More projects</h3>
      <div className="mt-6 border-b border-ink-line">
        {moreProjects.map((project) => (
          <details key={project.title} name="more-projects" className="group border-t border-ink-line">
            <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-6 transition-colors duration-200 hover:text-signal md:grid-cols-[minmax(0,1fr)_16rem_auto]">
              <span className="text-[1.375rem] font-semibold leading-tight tracking-[-0.015em] md:text-[1.75rem]">
                {project.title}
              </span>
              <span className="narrow text-lg text-fog-muted max-md:row-start-2">
                {project.period}
              </span>
              <Icon
                name="plus"
                className="h-6 w-6 transition-transform duration-300 group-open:rotate-45 max-md:row-span-2"
              />
            </summary>
            <div className="grid gap-x-10 gap-y-7 pb-10 pt-2 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Screenshot project={project} />
              </div>
              <div className="lg:col-span-5">
                <p className="mb-5 text-lg">{project.description}</p>
                <ProjectFacts project={project} />
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
