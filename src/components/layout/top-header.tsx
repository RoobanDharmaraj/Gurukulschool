import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./top-header.module.css";

export function TopHeader({ className }: { className: string }) {
  return (
    <div className={`${className} ${styles.bar}`}>
      <div className={styles.contacts}>
        <a href="tel:+919059056013">+91 90590 56013</a>
        <a href="mailto:admin@adityaschool.info">admin@adityaschool.info</a>
        <span>Sajjapuram, Tanuku</span>
      </div>
      <div className={styles.admissions}>
        <span>Admissions Open 2026–27</span>
        <Link href="/admissions/">
          APPLY NOW <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}
