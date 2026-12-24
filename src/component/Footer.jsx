import { navigation, profile } from "../data/content";

const Footer = () => (
  <footer className="border-t border-ink-line py-8 text-fog-muted">
    <div className="page flex flex-col gap-x-10 gap-y-4 lg:flex-row lg:items-center lg:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.fullName}
      </p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="flex min-h-11 items-center transition-colors duration-200 hover:text-fog">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="flex min-h-11 items-center transition-colors duration-200 hover:text-fog">
              Back to top
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;
