"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/config/school";
import { Brand } from "@/components/ui/brand";
import { DesignDropdown } from "@/components/ui/design-dropdown";
import { TopHeader } from "@/components/layout/top-header";
import { ArrowUpRight, Menu, X } from "@/components/ui/icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 12);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="site-header" data-scrolled={scrolled}>
      <TopHeader className="announcement" />
      <div className="header-main container">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <DesignDropdown />
        </nav>
        <Link
          className="button button-green header-cta"
          href="/contact/#enquiry"
        >
          Let’s connect <ArrowUpRight size={16} />
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          <DesignDropdown
            placement="mobile"
            onNavigate={() => setOpen(false)}
          />
          <Link href="/contact/#enquiry" onClick={() => setOpen(false)}>
            Let’s connect
            <ArrowUpRight size={18} />
          </Link>
        </nav>
      )}
    </header>
  );
}
