import Link from "next/link";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { school } from "@/config/school";
import styles from "./mobile-action-bar.module.css";

export function MobileActionBar() {
  return (
    <nav className={styles.bar} aria-label="Mobile quick actions">
      <Link href="/contact/#enquiry" className={styles.apply}>
        <ClipboardList size={20} strokeWidth={1.7} aria-hidden="true" />
        <span>Apply</span>
      </Link>
      <a
        href={school.whatsappUrl}
        className={styles.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={20} strokeWidth={1.7} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a href={school.phoneHref} className={styles.call}>
        <Phone size={20} strokeWidth={1.7} aria-hidden="true" />
        <span>Call</span>
      </a>
    </nav>
  );
}
