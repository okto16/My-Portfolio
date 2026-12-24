import { useEffect, useRef, useState } from "react";
import { navigation, profile } from "../data/content";

const useActiveSection = () => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-40% 0px -59%" },
    );
    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
};

const Navbar = () => {
  const active = useActiveSection();
  const menu = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-ink-line bg-ink">
      <nav aria-label="Main" className="page flex h-16 items-center justify-between">
        <a href="#top" className="wide flex min-h-11 items-center text-xl">
          Oktorino
        </a>

        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="flex h-16 items-center border-b-[3px] border-transparent pt-[3px] text-base text-fog-muted transition-colors duration-200 hover:text-fog aria-[current]:border-signal aria-[current]:text-fog"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current.showModal()}
          className="-mr-3 min-h-11 px-3 font-semibold md:hidden"
        >
          Menu
        </button>
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-fog"
      >
        <div className="page flex min-h-full flex-col pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="wide text-xl">Oktorino</span>
            <button
              type="button"
              onClick={() => menu.current.close()}
              className="-mr-3 min-h-11 px-3 font-semibold"
            >
              Close
            </button>
          </div>
          <ul className="my-auto py-6">
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-b border-ink-line">
                <a
                  href={`#${id}`}
                  onClick={() => menu.current.close()}
                  className="wide block py-4 text-[2rem]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.cvEnglish} download className="btn btn-primary">
            Download CV
          </a>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
