import { Facebook, Instagram, Youtube } from "lucide-react";
import { socialLinks } from "@/config/school";
import styles from "./social-links.module.css";

const icons = { Facebook, Instagram, YouTube: Youtube };

export function SocialLinks({ light = false }: { light?: boolean }) {
  return (
    <nav
      aria-label="School social media"
      className={`${styles.links} ${light ? styles.light : ""}`}
    >
      {socialLinks.map((account) => {
        const Icon = icons[account.label as keyof typeof icons];
        return (
          <a
            key={account.label}
            href={account.href}
            aria-label={`Gurukul School on ${account.label} (opens in a new tab)`}
            title={account.label}
            target="_blank"
            rel="noopener noreferrer"
          >
            {Icon ? <Icon size={20} strokeWidth={1.6} aria-hidden="true" /> : (
              <span className={styles.xMark} aria-hidden="true">𝕏</span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
