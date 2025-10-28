import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 12h7.5" />
      <path d="M12 7.5v9" />
      <path d="M4.5 12h3" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}
