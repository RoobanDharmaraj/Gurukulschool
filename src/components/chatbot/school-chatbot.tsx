"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Send,
  Sprout,
  X,
} from "lucide-react";
import knowledge from "@/data/school-chatbot.json";
import { matchSchoolQuestion } from "@/lib/school-chatbot";
import styles from "./school-chatbot.module.css";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
  link?: { label: string; href: string };
};

const greeting: Message = { id: 0, role: "assistant", text: knowledge.welcome };

export function SchoolChatbot() {
  const [open, setOpen] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const id = useId();

  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (!open) {
      setKeyboardOpen(false);
      return;
    }

    const root = document.documentElement;
    const viewport = window.visualViewport;
    const syncViewport = () => {
      const visibleHeight = viewport?.height ?? window.innerHeight;
      const viewportTop = viewport?.offsetTop ?? 0;
      const keyboardOffset = Math.max(
        0,
        window.innerHeight - visibleHeight - viewportTop,
      );

      root.style.setProperty("--chat-viewport-height", `${visibleHeight}px`);
      root.style.setProperty("--chat-keyboard-offset", `${keyboardOffset}px`);
      setKeyboardOpen(keyboardOffset > 100);
    };

    syncViewport();
    viewport?.addEventListener("resize", syncViewport);
    viewport?.addEventListener("scroll", syncViewport);
    window.addEventListener("resize", syncViewport);

    return () => {
      viewport?.removeEventListener("resize", syncViewport);
      viewport?.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", syncViewport);
      root.style.removeProperty("--chat-viewport-height");
      root.style.removeProperty("--chat-keyboard-offset");
    };
  }, [open]);

  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  function ask(question: string) {
    const text = question.trim().slice(0, 300);
    if (!text) return;
    const match = matchSchoolQuestion(text);
    const request: Message = { id: nextId.current++, role: "user", text };
    const reply: Message = {
      id: nextId.current++,
      role: "assistant",
      text: match?.answer ?? knowledge.fallback,
      link: match?.link ?? {
        label: "Contact the school team",
        href: "/contact/#enquiry",
      },
    };
    setMessages((previous) => [...previous, request, reply].slice(-40));
    setDraft("");
    input.current?.focus({ preventScroll: true });
  }

  return (
    <div
      className={`${styles.widget} ${open ? styles.open : ""} ${
        keyboardOpen ? styles.keyboardOpen : ""
      }`}
    >
      {open && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close school chatbot"
          onClick={close}
        />
      )}
      {open && (
        <section
          id={`${id}-panel`}
          className={styles.panel}
          role="dialog"
          aria-modal="false"
          aria-labelledby={`${id}-title`}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              close();
            }
          }}
        >
          <header className={styles.header}>
            <span className={styles.brand} aria-hidden="true">
              <Sprout size={25} strokeWidth={1.4} />
            </span>
            <div className={styles.heading}>
              <h2 id={`${id}-title`}>Ask Gurukul</h2>
              <p>School & academic help</p>
            </div>
            <button
              className={styles.headerButton}
              type="button"
              aria-label="Start a new chat"
              onClick={() => {
                setMessages([greeting]);
                setDraft("");
                input.current?.focus();
              }}
            >
              <RotateCcw size={17} />
            </button>
            <button
              className={styles.headerButton}
              type="button"
              aria-label="Close school chatbot"
              onClick={close}
            >
              <X size={20} />
            </button>
          </header>
          <div className={styles.intro}>
            <span />A little guidance for your next step.
          </div>
          <div
            className={styles.log}
            ref={log}
            role="log"
            aria-label="School chat conversation"
            aria-live="polite"
            aria-relevant="additions"
            tabIndex={0}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.message} ${styles[message.role]}`}
              >
                <span className={styles.speaker}>
                  {message.role === "user" ? "You" : "Gurukul guide"}
                </span>
                <p>{message.text}</p>
                {message.link && (
                  <Link
                    className={styles.answerLink}
                    href={message.link.href}
                    onClick={close}
                  >
                    {message.link.label}
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div
            className={styles.suggestions}
            aria-label="Suggested school questions"
          >
            {knowledge.suggestions.map((suggestion) => (
              <button
                type="button"
                key={suggestion.label}
                onClick={() => ask(suggestion.question)}
              >
                {suggestion.label}
              </button>
            ))}
          </div>
          <form
            className={styles.composer}
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
          >
            <label className="sr-only" htmlFor={`${id}-question`}>
              Your school question
            </label>
            <input
              ref={input}
              id={`${id}-question`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={300}
              placeholder="Ask about school or academics…"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send school question"
            >
              <Send size={18} />
            </button>
          </form>
          <p className={styles.note}>
            Answers from our school FAQs. Please confirm current details with
            the school.
          </p>
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className={styles.launcher}
        aria-label={open ? "Close school chatbot" : "Open school chatbot"}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <MessageCircle size={23} strokeWidth={1.6} />
            <span>Ask Gurukul</span>
          </>
        )}
      </button>
    </div>
  );
}
