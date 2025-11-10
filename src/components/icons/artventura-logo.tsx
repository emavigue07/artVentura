import type { SVGProps } from 'react';

export function ArtventuraLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="140"
      height="35"
      {...props}
    >
      <text
        x="0"
        y="35"
        fontFamily="Belleza, sans-serif"
        fontSize="40"
        fill="currentColor"
      >
        ArtVentura
      </text>
    </svg>
  );
}
