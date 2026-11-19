import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Oakfield School home"
    >
      <svg
        className="brand-mark"
        viewBox="0 0 48 54"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 2C10 9 4 17 4 28c0 11 8 20 20 24 12-4 20-13 20-24C44 17 38 9 24 2Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M24 42V15m0 18-9-8m9 2 10-8m-10 2-5-5m5 22 8-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12 39c7 4 17 4 24 0"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span className="brand-text">
        oakfield<span>S C H O O L · B E N G A L U R U</span>
      </span>
    </Link>
  );
}
