/* eslint-disable react/prop-types */
const paths = {
  arrow: "M7 17 17 7M8 7h9v9",
  down: "M12 4v12m0 0 5-5m-5 5-5-5M5 20h14",
  plus: "M12 5v14M5 12h14",
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d={paths[name]} />
  </svg>
);

export default Icon;
