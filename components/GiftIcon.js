// Simple gift-box icon (inline SVG, inherits currentColor). Use `size` in px.
export default function GiftIcon({ size = 18, className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="10" width="18" height="11" rx="1.5" />
      <path d="M2.5 7.5h19v3h-19z" />
      <path d="M12 7.5v13.5" />
      <path d="M12 7.5c-2.2 0-4.6-1-4.6-3a1.9 1.9 0 0 1 3.3-1.3C11.8 4.3 12 7.5 12 7.5zm0 0c2.2 0 4.6-1 4.6-3a1.9 1.9 0 0 0-3.3-1.3C12.2 4.3 12 7.5 12 7.5z" />
    </svg>
  );
}
