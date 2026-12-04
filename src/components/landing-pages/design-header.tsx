"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import type { DesignSlug } from "@/config/designs";
import { navigation, school } from "@/config/school";
import { SchoolLogo } from "@/components/ui/school-logo";
import styles from "./landing-pages.module.css";

const scholarshipHref = "/scholarship/";
const scholarshipLabel = "Scholarship Test";

export function DesignHeader({
  variant,
  className = "",
}: {
  variant: DesignSlug;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const currentPath = pathname === "/" ? "/" : `${pathname.replace(/\/$/, "")}/`;
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.headerInner}>
        <Link
          href="/"
          className={styles.wordmark}
          aria-label="Gurukul School home"
        >
          <SchoolLogo />
        </Link>
        <nav
          className={styles.desktopLinks}
          aria-label="Main navigation"
        >
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPath === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.headerCall} href={school.phoneHref}>
            <Phone size={16} aria-hidden="true" /> Call
          </a>
          <a
            className={styles.headerWhatsapp}
            href={school.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
          <Link
            className={styles.headerEnquire}
            href={scholarshipHref}
            aria-current={currentPath === scholarshipHref ? "page" : undefined}
          >
            {scholarshipLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={`design-menu-${variant}`}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav
          id={`design-menu-${variant}`}
          className={styles.mobileLinks}
          aria-label="Mobile navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
        >
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPath === link.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className={`${styles.headerEnquire} ${styles.mobileScholarship}`}
            href={scholarshipHref}
            aria-current={currentPath === scholarshipHref ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {scholarshipLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
