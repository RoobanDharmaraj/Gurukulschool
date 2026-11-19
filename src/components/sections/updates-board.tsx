"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, Megaphone, Users, X } from "lucide-react";
import updates from "@/data/school-updates.json";
import styles from "./updates-board.module.css";

type Update = (typeof updates)[number];
type Filter = "All updates" | "Events" | "Notices";
const filters: Filter[] = ["All updates", "Events", "Notices"];
const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { ...options, timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

export function UpdatesBoard({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<Filter>("All updates");
  const [selected, setSelected] = useState<Update | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const id = useId();
  const events = updates
    .filter((item) => item.type === "event")
    .slice(0, preview ? 2 : undefined);
  const notices = updates.filter((item) => item.type === "notice");
  const showEvents = filter !== "Notices";
  const showNotices = filter !== "Events";

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
    if (!selected && dialog.current?.open) dialog.current.close();
  }, [selected]);

  function open(update: Update, button: HTMLButtonElement) {
    trigger.current = button;
    setSelected(update);
  }
  function close() {
    setSelected(null);
    trigger.current?.focus();
  }

  return (
    <section
      id="school-updates"
      className={`${styles.section} ${preview ? styles.preview : ""}`}
      aria-label="Events and notice board"
    >
      <div className="container">
        {preview && (
          <div className={styles.heading} data-animate>
            <div>
              <span className="eyebrow">
                <span className="small-star">✳</span>NEWS FROM OUR COMMUNITY
              </span>
              <h2>
                Good things
                <br />
                <em>happening here.</em>
              </h2>
            </div>
            <div className={styles.headingAside}>
              <p>
                Shared discoveries, moments to look forward to and the updates
                that keep us connected.
              </p>
              <Link href="/events/">
                All events & notices <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        )}
        <div className={styles.toolbar}>
          {!preview && (
            <div
              className={styles.filters}
              role="group"
              aria-label="Filter school updates"
            >
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
          <span className={styles.sample}>
            Sample updates · Dates and details are illustrative
          </span>
          {!preview && (
            <span className="sr-only" role="status">
              {(showEvents ? events.length : 0) +
                (showNotices ? notices.length : 0)}{" "}
              updates shown
            </span>
          )}
        </div>
        <div
          className={`${styles.layout} ${!showNotices || !showEvents ? styles.single : ""}`}
        >
          {showEvents && (
            <div
              className={`${styles.events} ${!showNotices ? styles.eventsOnly : ""}`}
              aria-label="School events"
            >
              {events.map((event) => (
                <article className={styles.event} key={event.id}>
                  <div className={styles.eventImage}>
                    {event.image && (
                      <Image
                        src={event.image}
                        alt={event.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                      />
                    )}
                    {event.date && (
                      <time className={styles.date} dateTime={event.date}>
                        <strong>
                          {formatDate(event.date, { day: "2-digit" })}
                        </strong>
                        <span>
                          {formatDate(event.date, { month: "short" })}
                        </span>
                        <small>
                          {formatDate(event.date, { year: "numeric" })}
                        </small>
                      </time>
                    )}
                  </div>
                  <div className={styles.eventCopy}>
                    <span className={styles.category}>
                      {event.category} <span>·</span> Sample event
                    </span>
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <button
                      type="button"
                      className={styles.readMore}
                      aria-label={`Read details: ${event.title}`}
                      onClick={(e) => open(event, e.currentTarget)}
                    >
                      Explore event <ArrowUpRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
          {showNotices && (
            <aside
              className={styles.noticeBoard}
              aria-label="School notice board"
            >
              <div className={styles.noticeHeader}>
                <span className={styles.noticeIcon}>
                  <Megaphone size={23} strokeWidth={1.4} />
                </span>
                <div>
                  <span className={styles.category}>KEEP IN THE KNOW</span>
                  <h3>The notice board</h3>
                </div>
              </div>
              <div>
                {notices.map((notice, index) => (
                  <article className={styles.notice} key={notice.id}>
                    <span className={styles.noticeNumber}>0{index + 1}</span>
                    <div>
                      <span className={styles.category}>{notice.category}</span>
                      <h4>
                        <button
                          type="button"
                          onClick={(e) => open(notice, e.currentTarget)}
                          aria-label={`Read notice: ${notice.title}`}
                        >
                          {notice.title}
                          <ArrowUpRight size={16} />
                        </button>
                      </h4>
                      <p>{notice.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className={styles.noticeFootnote}>
                A little clarity for the days ahead.
              </p>
            </aside>
          )}
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={`${id}-title`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {selected && (
          <div className={styles.detail}>
            <button
              className={styles.close}
              type="button"
              aria-label="Close update"
              onClick={close}
            >
              <X size={22} />
            </button>
            <span className={styles.category}>
              {selected.category} · Sample {selected.type}
            </span>
            <h2 id={`${id}-title`}>{selected.title}</h2>
            <div className={styles.detailMeta}>
              {selected.date && (
                <span>
                  <CalendarDays size={16} />
                  <time dateTime={selected.date}>
                    {formatDate(selected.date, {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </span>
              )}
              <span>
                <Users size={16} />
                {selected.audience}
              </span>
            </div>
            {selected.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link
              className="button button-green"
              href="/contact/#enquiry"
              onClick={close}
            >
              Ask the school team <ArrowUpRight size={17} />
            </Link>
          </div>
        )}
      </dialog>
    </section>
  );
}
