import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Experience from "./component/Experience";
import Skills from "./component/Skills";
import Projects from "./component/Projects";
import Education from "./component/Education";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

const App = () => (
  <>
    <a
      href="#main"
      className="fixed left-4 top-3 z-50 -translate-y-20 rounded bg-signal px-4 py-3 font-semibold text-ink focus:translate-y-0"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
    <Footer />
    <Analytics />
    <SpeedInsights />
  </>
);

export default App;
