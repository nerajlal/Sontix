export default function SontixLogo({ compact = false }) {
  return (
    <span className="sontix-logo-lockup">
      <svg
        width={compact ? 42 : 52}
        height={compact ? 22 : 27}
        viewBox="0 0 120 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sontixInfinityGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--logo-edge, #ffffff)" />
            <stop offset="28%" stopColor="#f10909" />
            <stop offset="50%" stopColor="#ff2e2e" />
            <stop offset="72%" stopColor="#f10909" />
            <stop offset="100%" stopColor="var(--logo-edge, #ffffff)" />
          </linearGradient>
        </defs>
        <path
          d="M32 10C17.5 10 8 19.2 8 30C8 40.8 17.5 50 32 50C44.5 50 53.5 39.5 60 30C66.5 20.5 75.5 10 88 10C102.5 10 112 19.2 112 30C112 40.8 102.5 50 88 50C75.5 50 66.5 39.5 60 30C53.5 20.5 44.5 10 32 10Z"
          stroke="url(#sontixInfinityGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sontix-wordmark">
        <span className="sontix-title">SONTIX</span>
        <span className="sontix-sub">DIGITAL CONNECT</span>
      </span>
    </span>
  );
}
