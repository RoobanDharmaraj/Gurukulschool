import styles from "@/components/landing-pages/landing-pages.module.css";

export default function DesignsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={styles.designRoot}>{children}</div>;
}
