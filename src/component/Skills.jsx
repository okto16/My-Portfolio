import { skills } from "../data/content";

const Skills = () => (
  <section id="skills" className="py-20 sm:py-28 lg:py-36">
    <div className="page">
      <h2 className="section-title">Technical skills</h2>
      <p className="mt-5 max-w-[56ch] text-lg text-fog-muted">
        Split by where I have used them, so you can see what I work with every day and what I know
        from internships, projects and study.
      </p>

      <table className="mt-12 w-full border-collapse text-left max-md:block lg:mt-16">
        <thead className="max-md:sr-only">
          <tr className="align-bottom text-fog-muted">
            <th scope="col" className="w-[26%] pb-4 pr-6 font-normal">Area</th>
            <th scope="col" className="w-[37%] pb-4 pr-6 font-normal">In my current job</th>
            <th scope="col" className="pb-4 font-normal">Internships, projects and study</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {skills.map(({ category, work, other }) => (
            <tr
              key={category}
              className="border-t border-ink-line align-top max-md:block max-md:py-6"
            >
              <th scope="row" className="pr-6 font-normal text-fog-muted max-md:block md:py-7">
                {category}
              </th>
              <td className="text-xl font-semibold leading-snug max-md:mt-2 max-md:block md:py-7 md:pr-6 lg:text-2xl lg:leading-snug">
                {work.join(", ")}
              </td>
              <td className="leading-relaxed max-md:mt-2 max-md:block md:py-7 md:pt-8">
                <span className="text-fog-muted md:hidden">Also: </span>
                {other.join(", ")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Skills;
