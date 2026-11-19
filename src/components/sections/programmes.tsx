"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { programmes } from "@/config/school";
import { ArrowUpRight, Check } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";

export function Programmes() {
  const [active, setActive] = useState(0);
  const programme = programmes[active];
  return (
    <section className="section programmes-section" id="learning">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            label="A JOURNEY THAT GROWS WITH THEM"
            title={
              <>
                Every stage.
                <br />
                <em>A new possibility.</em>
              </>
            }
          />
          <p>
            From their very first “why?” to their next big “what if?”
            <br />
            Learning that meets children where they are.
          </p>
        </div>
        <div
          className="programme-tabs"
          role="tablist"
          aria-label="School stages"
        >
          {programmes.map((item, index) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="programme-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (
                  ["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
                ) {
                  event.preventDefault();
                  const next =
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? programmes.length - 1
                        : (active +
                            (event.key === "ArrowRight" ? 1 : -1) +
                            programmes.length) %
                          programmes.length;
                  setActive(next);
                  document
                    .getElementById(`tab-${programmes[next].id}`)
                    ?.focus();
                }
              }}
            >
              <span>{item.label}</span>
              <small>{item.grades}</small>
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <div
          className="programme-panel"
          id="programme-panel"
          role="tabpanel"
          aria-labelledby={`tab-${programme.id}`}
          tabIndex={0}
        >
          <div className="programme-image">
            <Image
              key={programme.image}
              src={programme.image}
              alt={programme.alt}
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <div className="image-caption">
              <span className="status-dot" />
              {programme.ages}
            </div>
          </div>
          <div className="programme-copy" key={programme.id}>
            <span className="eyebrow">{programme.grades}</span>
            <h3>
              {programme.title.split("\n").map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h3>
            <p>{programme.description}</p>
            <ul>
              {programme.skills.map((skill) => (
                <li key={skill}>
                  <Check size={15} />
                  {skill}
                </li>
              ))}
            </ul>
            <Link href={`/academics/#${programme.id}`} className="text-link">
              Explore {programme.label.toLowerCase()} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
