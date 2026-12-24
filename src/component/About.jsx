const About = () => (
  <section id="about" className="border-t border-ink-line py-20 sm:py-28 lg:py-36">
    <div className="page grid gap-x-10 gap-y-10 lg:grid-cols-12">
      <h2 className="sr-only">About me</h2>
      <p className="reveal text-[clamp(1.75rem,3.9vw,3.25rem)] font-medium leading-[1.14] tracking-[-0.025em] lg:col-span-9">
        Most of my work happens inside software that hospitals already depend on. I add what is
        missing, fix what is broken, and keep the rest running.
      </p>
      <div className="reveal grid gap-6 text-fog-muted sm:grid-cols-2 sm:gap-10 lg:col-span-9 lg:col-start-4">
        <p>
          I studied Information Systems at Universitas Amikom Yogyakarta, where my thesis was a
          working system for a local fertilizer kiosk. Internships in frontend and full stack
          development followed, and in 2024 I joined PT Quantum Infra Solusindo to work on Hospital
          Information Systems.
        </p>
        <p>
          There I work from the SQL query to the screen: understanding the requirement, reading the
          module that already exists, and tracing a defect to its cause before changing code. Outside
          ASP.NET I keep learning by building, mostly with Laravel and Vue.js.
        </p>
      </div>
    </div>
  </section>
);

export default About;
