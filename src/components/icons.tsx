import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 60"
      width="130"
      height="30"
      {...props}
    >
      <g>
        <path
          d="M38.6,26.5c0-6.1-4.9-11-11-11H12.1c-2.3,0-4.2,1.9-4.2,4.2v9.5c0,2.3,1.9,4.2,4.2,4.2h9.5l7,7V35.9 C36.2,34.1,38.6,30.6,38.6,26.5z"
          fill="#F24423"
        />
        <path d="M18,22l6,4.5l-6,4.5V22z" fill="#FFF" />
        <text
          x="50"
          y="35"
          fontFamily="Arial, sans-serif"
          fontSize="30"
          fontWeight="bold"
          fill="#4D4D4D"
        >
          DS Kargas
        </text>
        <text
          x="135"
          y="48"
          fontFamily="Arial, sans-serif"
          fontSize="12"
          fontWeight="bold"
          fill="#F24423"
        >
          ENGENHOSOS
        </text>
      </g>
    </svg>
  );
}
