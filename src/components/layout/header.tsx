import { DesignHeader } from "@/components/landing-pages/design-header";
import { TopHeader } from "@/components/layout/top-header";
import styles from "@/components/landing-pages/landing-pages.module.css";

export function Header() {
  return (
    <>
      <TopHeader className={`${styles.heritage} ${styles.heritageUtility}`} />
      <DesignHeader variant="heritage" className={styles.heritage} />
    </>
  );
}
