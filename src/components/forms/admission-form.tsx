"use client";

import Link from "next/link";
import { useState } from "react";
import {
  admissionSchema,
  enquiryTypes,
  gradeOptions,
  type AdmissionInput,
} from "@/lib/admission-schema";
import { school } from "@/config/school";
import { ArrowUpRight, CircleCheck, Send } from "@/components/ui/icon";

export function AdmissionForm({
  defaultEnquiryType = "Admission enquiry",
}: {
  defaultEnquiryType?: AdmissionInput["enquiryType"];
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = Object.fromEntries(data);
    const result = admissionSchema.safeParse({
      ...raw,
      consent: data.get("consent") === "on",
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = String(issue.path[0]);
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      });
      setErrors(nextErrors);
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)
        ?.focus();
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(school.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(20000),
      });
      const body = (await response.json()) as {
        message?: string;
        errors?: Record<string, string>;
      };
      if (!response.ok) {
        setErrors(body.errors || {});
        throw new Error(
          body.message ||
            "We couldn’t send your enquiry. Please try again shortly.",
        );
      }
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.name === "TimeoutError"
          ? "The request timed out. Please try again shortly."
          : error instanceof Error
            ? error.message
            : "We couldn’t send your enquiry. Please try again shortly.",
      );
    }
  }
  function fieldError(name: keyof AdmissionInput) {
    return errors[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;
  }
  function fieldProps(name: keyof AdmissionInput) {
    return {
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }
  return (
    <div className="admission-form-shell" id="enquiry">
      <div className="form-heading">
        <span className="form-kicker">
          <span className="status-dot" /> YOUR NEXT CHAPTER STARTS HERE
        </span>
        <h3>Let’s get to know you.</h3>
        <p>Tell us a little about your family. We’ll take it from there.</p>
      </div>
      {status === "success" ? (
        <div className="form-success" role="status">
          <CircleCheck size={46} />
          <h3>Your enquiry is on its way.</h3>
          <p>
            Thank you for getting in touch. The admissions team will contact you
            using the details you shared.
          </p>
          <button
            type="button"
            className="text-link"
            onClick={() => setStatus("idle")}
          >
            Send another enquiry <ArrowUpRight size={16} />
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate aria-busy={status === "sending"}>
          <fieldset disabled={status === "sending"}>
            <legend className="sr-only">Admission enquiry details</legend>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="parentName">
                  Parent / guardian name <span>*</span>
                </label>
                <input
                  id="parentName"
                  name="parentName"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  {...fieldProps("parentName")}
                />
                {fieldError("parentName")}
              </div>
              <div className="form-field">
                <label htmlFor="phone">
                  Phone number <span>*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  required
                  maxLength={22}
                  {...fieldProps("phone")}
                />
                {fieldError("phone")}
              </div>
              <div className="form-field full-width">
                <label htmlFor="email">
                  Email address <span>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                  {...fieldProps("email")}
                />
                {fieldError("email")}
              </div>
              <div className="form-field">
                <label htmlFor="grade">
                  Class interested in <span>*</span>
                </label>
                <select
                  id="grade"
                  name="grade"
                  required
                  defaultValue=""
                  {...fieldProps("grade")}
                >
                  <option value="" disabled>
                    Select a class
                  </option>
                  {gradeOptions.map((grade) => (
                    <option key={grade}>{grade}</option>
                  ))}
                </select>
                {fieldError("grade")}
              </div>
              <div className="form-field">
                <label htmlFor="enquiryType">
                  How can we help? <span>*</span>
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  defaultValue={defaultEnquiryType}
                  {...fieldProps("enquiryType")}
                >
                  {enquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
                {fieldError("enquiryType")}
              </div>
              <div className="form-field full-width">
                <label htmlFor="message">
                  Anything you’d like us to know?{" "}
                  <span className="optional">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Questions, a good time to call, or a little about your child…"
                  rows={3}
                  maxLength={2000}
                  {...fieldProps("message")}
                />
                {fieldError("message")}
              </div>
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <label className="consent">
              <input
                name="consent"
                type="checkbox"
                required
                {...fieldProps("consent")}
              />
              <span>
                I agree to be contacted about my enquiry and have read the{" "}
                <Link href="/privacy/">privacy information</Link>.
              </span>
            </label>
            {fieldError("consent")}
            <button
              type="submit"
              className="button button-green form-submit"
              disabled={status === "sending"}
            >
              {status === "sending"
                ? "Sending your enquiry…"
                : "Send an enquiry"}
              <Send size={16} />
            </button>
            <p className="form-footnote">
              A conversation, not a commitment. Required fields are marked *.
            </p>
          </fieldset>
          {status === "error" && (
            <div className="form-alert" role="alert">
              {message}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
