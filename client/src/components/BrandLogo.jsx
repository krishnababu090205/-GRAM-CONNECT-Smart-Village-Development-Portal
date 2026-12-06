export default function BrandLogo({ size = 42 }) {
  return (
    <div className="brand-mark" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 28 28" fill="none">
        {/* Stylized leaf + connected network nodes representing GRAM CONNECT */}
        <path
          d="M6 21C6 12.5 12 6.5 22 6C21.5 16 15.5 22 7 22"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 22L16.5 11.5"
          stroke="#A7F3D0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="17" cy="11" r="2.3" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.4" />
        <circle cx="10.5" cy="17.5" r="2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
