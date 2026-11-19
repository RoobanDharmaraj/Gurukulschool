"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { landingMenuDesigns } from "@/config/designs";
import styles from "./design-dropdown.module.css";

export function DesignDropdown({
  placement = "header",
  onNavigate,
}: {
  placement?: "header" | "mobile" | "footer";
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  function pick() {
    setOpen(false);
    onNavigate?.();
  }
  function navigateKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    if (
      !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) ||
      (!open && !["ArrowDown", "ArrowUp"].includes(event.key))
    )
      return;
    event.preventDefault();
    const links = Array.from(
      panel.current?.querySelectorAll<HTMLAnchorElement>("a") || [],
    );
    if (!open) {
      setOpen(true);
      requestAnimationFrame(() =>
        (event.key === "ArrowUp" ? links.at(-1) : links[0])?.focus(),
      );
      return;
    }
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? links.length - 1
          : (current + (event.key === "ArrowUp" ? -1 : 1) + links.length) %
            links.length;
    links[next]?.focus();
  }
  return (
    <div
      className={`${styles.root} ${styles[placement]}`}
      ref={root}
      onKeyDownCapture={navigateKeys}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        Designs
        <ChevronDown size={13} className={open ? styles.expanded : ""} />
      </button>
      <div id={id} ref={panel} className={styles.panel} hidden={!open}>
        <span className={styles.label}>CHOOSE A LANDING PAGE</span>
        {landingMenuDesigns.map((design) => {
          const active =
            (design.slug === "heritage" && pathname === "/") ||
            pathname === `/designs/${design.slug}/` ||
            pathname === `/designs/${design.slug}`;
          return (
            <Link
              key={design.slug}
              href={design.slug === "heritage" ? "/" : `/designs/${design.slug}/`}
              className={styles.item}
              aria-current={active ? "page" : undefined}
              onClick={pick}
            >
              <span
                className={styles.swatch}
                style={{ background: design.palette[0] }}
              />
              <span className={styles.name}>
                {design.name}
                <small>
                  {design.slug === "heritage" ? "DEFAULT HOMEPAGE" : design.mood}
                </small>
              </span>
              {active ? <Check size={14} /> : <ArrowUpRight size={14} />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
