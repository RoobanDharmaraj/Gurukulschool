"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Flower2,
  Leaf,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import type { DesignSlug } from "@/config/designs";
import { DesignDropdown } from "@/components/ui/design-dropdown";
import styles from "./landing-pages.module.css";

const marks = {
  heritage: Shield,
  horizon: Sparkles,
  bloom: Flower2,
  grove: Leaf,
};
export function DesignHeader({ variant }: { variant: DesignSlug }) {
  const [open, setOpen] = useState(false);
  const Mark = marks[variant];
  const links = [
    { href: "#school", label: "Our school" },
    { href: "#learning", label: "Learning" },
    { href: "#life", label: "School life" },
  ];
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          href={variant === "heritage" ? "/" : `/designs/${variant}/`}
          className={styles.wordmark}
          aria-label="Oakfield School landing page"
        >
          <span className={styles.brandSymbol}>
            <Mark size={27} strokeWidth={1.35} />
          </span>
          <span>
            Oakfield<span>SCHOOL · BENGALURU</span>
          </span>
        </Link>
        <nav
          className={styles.desktopLinks}
          aria-label="Landing page navigation"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Link href="/events/">Events & Notices</Link>
          <Link href="/gallery/">Gallery</Link>
          <Link href="/contact/">Contact</Link>
          <DesignDropdown />
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.headerCall} href="tel:+919059056013">
            <Phone size={16} aria-hidden="true" /> Call
          </a>
          <a
            className={styles.headerWhatsapp}
            href="https://wa.me/919059056013"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
          <a className={styles.headerEnquire} href="#admissions">
            Enquire now <ArrowUpRight size={16} />
          </a>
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
          aria-label="Mobile landing navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <Link href="/events/" onClick={() => setOpen(false)}>
            Events & Notices
            <ArrowUpRight size={16} />
          </Link>
          <Link href="/gallery/" onClick={() => setOpen(false)}>
            Gallery
            <ArrowUpRight size={16} />
          </Link>
          <Link href="/contact/" onClick={() => setOpen(false)}>
            Contact
            <ArrowUpRight size={16} />
          </Link>
          <DesignDropdown
            placement="mobile"
            onNavigate={() => setOpen(false)}
          />
          <a href="#admissions" onClick={() => setOpen(false)}>
            Admission enquiry
            <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
