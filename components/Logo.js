export default function Logo({ variant = 'full', className = '' }) {
  return (
    <span className={`logo ${className}`.trim()}>
      <svg
        className="logo-mark"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="32" cy="32" r="30.4" stroke="currentColor" strokeWidth="1" opacity="0.85" />
        <path
          d="M32 14.5 19 46.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M32 14.5 43 43v4.6c0 3.5-2.6 5-5.6 3.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 35h13.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="49.5" cy="18.5" r="1.4" fill="currentColor" />
      </svg>
      {variant === 'full' && (
        <span className="logo-text">
          <span className="logo-name">Adriano Júnior</span>
          <span className="logo-sub">Fotografia</span>
        </span>
      )}
    </span>
  );
}
