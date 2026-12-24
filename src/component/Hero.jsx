import { profile } from "../data/content";
import Badge from "./Badge";
import ExternalLink from "./ExternalLink";
import Icon from "./Icon";

const Hero = () => (
  <section id="top" className="overflow-hidden">
    <div className="page grid lg:min-h-[min(calc(100dvh-4rem),50rem)] lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="flex flex-col justify-center py-14 sm:py-20 lg:py-12">
        <h1>
          <span className="wide -ml-[0.04em] block text-[clamp(3.25rem,16.4vw,9rem)] leading-[0.86] tracking-[-0.05em] lg:text-[clamp(7.5rem,12vw,10.25rem)]">
            Oktorino
          </span>
          <span className="mt-5 block text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-tight tracking-[-0.02em] text-signal lg:mt-7">
            Software Developer
          </span>
        </h1>
        <p className="mt-6 max-w-[36rem] text-lg text-fog sm:text-xl sm:leading-relaxed">
          I build and maintain enterprise applications with ASP.NET, C# and SQL Server. For the past
          two years that has meant Hospital Information Systems.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary max-[400px]:w-full">
            View my work
          </a>
          <a href={profile.cvEnglish} download className="btn btn-secondary max-[400px]:w-full">
            Download CV
            <Icon name="down" />
          </a>
        </div>
        <div className="mt-6 flex gap-7">
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>
      <Badge />
    </div>
  </section>
);

export default Hero;
