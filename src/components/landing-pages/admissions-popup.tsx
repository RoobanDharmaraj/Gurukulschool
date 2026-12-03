"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { ArrowUpRight, CalendarDays, MessageCircle, Phone, X } from "lucide-react";
import { school } from "@/config/school";
import styles from "./admissions-popup.module.css";

const sessionKey = `admissions-popup-${school.admissionsYear.replace("–", "-")}`;

export function AdmissionsPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The popup still works when browser storage is unavailable.
    }

    function onScroll() {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (
        scrollableHeight <= 0 ||
        window.scrollY / scrollableHeight < 0.35 ||
        document.querySelector('dialog[open], [role="dialog"]') ||
        !dialog.current
      )
        return;

      dialog.current.showModal();
      window.removeEventListener("scroll", onScroll);
      try {
        sessionStorage.setItem(sessionKey, "shown");
      } catch {
        // Removing the listener prevents repeat prompts on this page.
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function close() {
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          aria-label="Close admissions popup"
          onClick={close}
          autoFocus
        >
          <X size={20} />
        </button>
        <span className={styles.status}>
          ADMISSIONS OPEN · {school.admissionsYear}
        </span>
        <h2 id={`${id}-title`} className={styles.title}>
          A bright beginning
          <br />
          <em>starts with a visit.</em>
        </h2>
        <p id={`${id}-description`} className={styles.description}>
          Discover the school, explore our campus and talk to our team about your
          child’s next chapter. Admissions are open for LKG to Class 12.
        </p>
        <Link
          href="/contact/#enquiry"
          className={styles.bookVisit}
          onClick={close}
        >
          <CalendarDays size={18} aria-hidden="true" />
          Book a visit
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <p className={styles.visitNote}>Visits are by prior confirmation.</p>
        <div className={styles.contact}>
          <p className={styles.questions}>Still have questions? Let’s talk.</p>
          <div className={styles.contactButtons}>
            <a href={school.phoneHref} className={styles.call} onClick={close}>
              <Phone size={16} aria-hidden="true" /> Call us
            </a>
            <a
              href={school.whatsappUrl}
              className={styles.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        <button type="button" className={styles.later} onClick={close}>
          Maybe later
        </button>
      </div>
    </dialog>
  );
}
