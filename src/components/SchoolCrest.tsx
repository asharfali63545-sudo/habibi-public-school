interface SchoolCrestProps {
  className?: string;
}

export function SchoolCrest({ className = 'w-9 h-9' }: SchoolCrestProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 4L40 10V23C40 33.4 33.1 41.3 24 44C14.9 41.3 8 33.4 8 23V10L24 4Z"
        fill="#0F3D2E"
        stroke="#C59633"
        strokeWidth="2"
      />
      <path
        d="M24 8.5L36 13V22.8C36 30.8 30.7 37.1 24 39.5C17.3 37.1 12 30.8 12 22.8V13L24 8.5Z"
        stroke="#D9B158"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M16 19.5C19 18.2 21.8 18.8 24 20.4C26.2 18.8 29 18.2 32 19.5V29.5C29 28.2 26.2 28.8 24 30.3C21.8 28.8 19 28.2 16 29.5V19.5Z"
        fill="#FAFBF9"
        stroke="#D9B158"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M24 20.4V30.3" stroke="#0F3D2E" strokeWidth="1.2" />
      <circle cx="24" cy="14.2" r="1.6" fill="#D9B158" />
    </svg>
  );
}
