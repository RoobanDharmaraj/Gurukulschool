"use client";

import { useState } from "react";
import { Send, Upload } from "lucide-react";
import { school } from "@/config/school";
import styles from "@/app/(school)/careers/careers.module.css";

const roles = ["PT Teacher", "English Teacher"] as const;

export function CareerApplicationForm() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const resume = data.get("resume");

    if (!(resume instanceof File) || !resume.name) {
      setError("Please select your résumé.");
      return;
    }
    if (resume.size > 5 * 1024 * 1024) {
      setError("Your résumé must be 5 MB or smaller.");
      return;
    }

    setError("");
    setNotice(
      `Your email app is opening. Please attach “${resume.name}” before sending.`,
    );
    const role = String(data.get("role"));
    const body = [
      `Name: ${data.get("fullName")}`,
      `Role: ${role}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Highest qualification: ${data.get("qualification")}`,
      `Teaching experience: ${data.get("experience")}`,
      `Current location: ${data.get("location")}`,
      `Résumé selected: ${resume.name}`,
      "",
      "About the applicant:",
      String(data.get("message")),
      "",
      `Please attach ${resume.name} to this email before sending.`,
    ].join("\n");

    window.location.href = `mailto:${school.email}?subject=${encodeURIComponent(
      `Application for ${role}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={submit} id="career-application">
      <div className={styles.formHeading}>
        <span>APPLICATION FORM</span>
        <h2>Apply to join Gurukul.</h2>
        <p>Complete the details below. Required fields are marked with *.</p>
      </div>
      <div className={styles.formGrid}>
        <label className={styles.field}>
          <span>Full name *</span>
          <input name="fullName" autoComplete="name" required />
        </label>
        <label className={styles.field}>
          <span>Position applied for *</span>
          <select name="role" defaultValue="" required>
            <option value="" disabled>Select a vacancy</option>
            {roles.map((role) => <option key={role}>{role}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          <span>Email address *</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className={styles.field}>
          <span>Phone number *</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className={styles.field}>
          <span>Highest qualification *</span>
          <input name="qualification" placeholder="e.g. B.Ed, M.A." required />
        </label>
        <label className={styles.field}>
          <span>Teaching experience *</span>
          <select name="experience" defaultValue="" required>
            <option value="" disabled>Select experience</option>
            <option>Fresher</option>
            <option>1–2 years</option>
            <option>3–5 years</option>
            <option>More than 5 years</option>
          </select>
        </label>
        <label className={`${styles.field} ${styles.fullWidth}`}>
          <span>Current location *</span>
          <input name="location" autoComplete="address-level2" required />
        </label>
        <label className={`${styles.field} ${styles.fullWidth}`}>
          <span>Tell us about your experience *</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Share relevant experience, strengths and why you would like to join Gurukul."
            required
          />
        </label>
        <label className={`${styles.uploadField} ${styles.fullWidth}`}>
          <Upload size={24} strokeWidth={1.6} aria-hidden="true" />
          <span>
            <strong>Upload résumé *</strong>
            <small>PDF, DOC or DOCX · Maximum 5 MB</small>
          </span>
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            required
          />
        </label>
      </div>
      <label className={styles.consent}>
        <input type="checkbox" required />
        <span>
          I confirm that the information is correct and agree to be contacted
          about this application.
        </span>
      </label>
      {error && <p className={styles.formError}>{error}</p>}
      {notice && <p className={styles.formNotice}>{notice}</p>}
      <button className={styles.submit} type="submit">
        Continue in email <Send size={18} aria-hidden="true" />
      </button>
      <p className={styles.formNote}>
        Demo application: your email app will open with these details. Attach
        the selected résumé before sending.
      </p>
    </form>
  );
}
