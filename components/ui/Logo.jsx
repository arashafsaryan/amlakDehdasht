import Link from "next/link";

export default function Logo({ compact = false }) {
  return (
    <Link href="/" className="brand" aria-label="املاک دهدشت، صفحه اصلی">
      <svg className="brandLogo" viewBox="0 0 64 68" aria-hidden="true">
        <path
          d="M8 29 31 9l24 20v28H40V40H23v17H8V29Z"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="m19 24 12-11 17 14" fill="none" stroke="#7147e7" strokeWidth="4" strokeLinecap="round" />
        <path d="M43 14V7h7v15" fill="none" stroke="#4f88dc" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="brandCopy">
          <strong>املاک دهدشت</strong>
          <small>مشاور املاک معتبر</small>
        </span>
      )}
    </Link>
  );
}
