import type { SVGProps } from 'react';

export function SpotifyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
      <path d="M8.5 15.5c2.5-1 5.5-1.5 8-1" />
      <path d="M7.5 12.5c3-1.5 6.5-2 9.5-1" />
      <path d="M7 9.5c3.5-2 7.5-2.5 11-1" />
    </svg>
  );
}
