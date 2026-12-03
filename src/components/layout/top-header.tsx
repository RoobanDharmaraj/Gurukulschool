import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { school } from "@/config/school";
import styles from "./top-header.module.css";

export function TopHeader({ className }: { className: string }) {
  return (
    <div className={`${className} ${styles.bar}`}>
      <div className={styles.contacts}>
        {[school.phone, school.secondaryPhone].map((phone) => (
          <a href={`tel:${phone.replace(/\s/g, "")}`} key={phone}>{phone}</a>
        ))}
        {[school.email, school.secondaryEmail].map((email) => (
          <a href={`mailto:${email}`} key={email}>{email}</a>
        ))}
        <a href={school.mapsUrl} target="_blank" rel="noopener noreferrer">
          {school.location}
        </a>
      </div>
      <div className={styles.admissions}>
        <span>Admissions Open {school.admissionsYear}</span>
        <Link href="/admissions/">
          APPLY NOW <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}
