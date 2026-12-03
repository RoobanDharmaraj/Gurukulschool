"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Mail, Phone, Sparkles } from "lucide-react";
import { pageCtaContent } from "@/config/page-cta";
import { school } from "@/config/school";
import styles from "./page-cta.module.css";

export function PageCta() {
  const pathname = usePathname();
  const path = pathname.replace(/\/$/, "") || "/";
  const content = pageCtaContent[path];
  if (!content) return null;

  const href = content.href || "/contact/#enquiry";
  const ActionIcon = href.startsWith("mailto:") ? Mail : ClipboardList;

  return (
    <section
      id={content.anchor || "page-cta"}
      className={styles.section}
      data-page-cta
      aria-labelledby="page-cta-title"
    >
      <div className={styles.card}>
        <span className={styles.badge}>
          <Sparkles size={17} strokeWidth={1.6} aria-hidden="true" />
          {content.badge}
        </span>
        <h2 id="page-cta-title" className={styles.title}>
          {content.title} <span>{content.highlight}</span>
        </h2>
        <p className={styles.description}>{content.description}</p>
        <div className={styles.actions}>
          <Link href={href} className={styles.primary}>
            <ActionIcon size={20} strokeWidth={1.6} aria-hidden="true" />
            <span>{content.action}</span>
          </Link>
          <a href={school.phoneHref} className={styles.secondary}>
            <Phone size={20} strokeWidth={1.6} aria-hidden="true" />
            <span>Call {school.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
