interface PhotoPlaceholderProps {
  label?: string;
  className?: string;
}

export default function PhotoPlaceholder({ label, className = '' }: PhotoPlaceholderProps) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1524] via-[#0a101b] to-[#07090d] p-4 text-center ${className}`}
    >
      <svg
        viewBox="0 0 64 24"
        fill="none"
        className="h-6 w-16 text-[#ffb627]/70"
        aria-hidden="true"
      >
        <path
          d="M2 14c5-6 10-6 15 0s10 6 15 0 10-6 15 0 10 6 15 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8 20c4-4 8-4 12 0s8 4 12 0 8-4 12 0 8 4 12 0"
          stroke="#2f6bff"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <p className="mt-2 text-xs font-medium tracking-wide text-white/75">Photo coming soon</p>
      {label ? <p className="mt-0.5 text-[11px] text-[#a1aab8]/80">{label}</p> : null}
    </div>
  );
}
