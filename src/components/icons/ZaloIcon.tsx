import React from 'react';

export function ZaloIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path
        d="M12.5 8.5H6.5V15.5H12.5V13.5L14.5 15.5V8.5L12.5 10.5V8.5Z M17.5 8.5H15.5V15.5H17.5V8.5Z"
        stroke="white"
        fill="white"
        strokeWidth="1"
      />
    </svg>
  );
}
