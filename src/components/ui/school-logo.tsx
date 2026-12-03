import Image from "next/image";
import styles from "./school-logo.module.css";

export function SchoolLogo({
  footer = false,
}: {
  footer?: boolean;
}) {
  return (
    <Image
      className={`${styles.logo} ${footer ? styles.footer : ""}`}
      src="/logo-2.png"
      alt="S.V. Missions Gurukul English Medium School"
      width={2172}
      height={724}
      sizes={footer ? "300px" : "(max-width: 360px) 140px, (max-width: 760px) 150px, 216px"}
      priority={!footer}
    />
  );
}
