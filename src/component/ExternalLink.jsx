/* eslint-disable react/prop-types */
import Icon from "./Icon";

const ExternalLink = ({ href, children, className = "" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`link inline-flex min-h-11 items-center gap-1.5 font-semibold ${className}`}
  >
    {children}
    <Icon name="arrow" className="h-4 w-4" />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

export default ExternalLink;
