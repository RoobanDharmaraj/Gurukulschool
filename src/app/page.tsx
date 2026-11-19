import type { Metadata } from "next";
import HeritagePage from "@/app/designs/heritage/page";
import styles from "@/components/landing-pages/landing-pages.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className={styles.designRoot}>
      <HeritagePage />
    </div>
  );
}
