import Link from "next/link";
import { SchoolLogo } from "./school-logo";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Gurukul School home"
    >
      <SchoolLogo />
    </Link>
  );
}
