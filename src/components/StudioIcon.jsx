// Vector paths from the Concept 03 artboards, sharing the surrounding text color.
const paths = {
  outward: 'M5 19L19 5M5 5H19V19',
  down: 'M12 3V21M5 14L12 21L19 14',
  left: 'M21 12H3M10 5L3 12L10 19',
  right: 'M3 12H21M14 5L21 12L14 19',
  menu: 'M1 8H23M1 16H23',
  close: 'M4 4L20 20M20 4L4 20',
  chevron: 'M5 9L12 16L19 9',
  plus: 'M3 12H21M12 3V21',
};
export default function StudioIcon({ name = 'outward', size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
