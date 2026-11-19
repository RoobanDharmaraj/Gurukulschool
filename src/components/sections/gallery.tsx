"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhotoLightbox } from "@/components/ui/photo-lightbox";
import { schoolPhotos } from "@/config/gallery";

const photos = schoolPhotos.slice(0, 4);

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function close() {
    setSelected(null);
    trigger.current?.focus();
  }
  return (
    <section className="section gallery-section" id="life">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            label="MORE THAN A CLASSROOM"
            title={
              <>
                Space to learn.
                <br />
                <em>Freedom to be.</em>
              </>
            }
          />
          <div className="gallery-intro">
            <p>
              The best school days have a little bit of everything.
              <br />
              Discovery, friendship, fresh air and a sense of belonging.
            </p>
            <span className="photo-note">
              An illustrative glimpse of school life
            </span>
            <Link href="/gallery/" className="text-link">
              Explore the full gallery <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="gallery-grid">
          {photos.map((photo, i) => (
            <button
              className={`gallery-item gallery-item-${i}`}
              key={photo.src}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(i);
              }}
              aria-label={`View image: ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 30vw"
              />
              <span className="gallery-shade" />
              <span className="gallery-label">{photo.label}</span>
              <span className="gallery-bottom">
                <strong>{photo.title}</strong>
                <span className="gallery-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <PhotoLightbox
        photos={photos}
        selected={selected}
        onChange={setSelected}
        onClose={close}
      />
    </section>
  );
}
