"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icon";
import { PhotoLightbox } from "@/components/ui/photo-lightbox";
import {
  galleryCategories,
  schoolPhotos,
  type GalleryCategory,
} from "@/config/gallery";
import styles from "./gallery-explorer.module.css";

export function GalleryExplorer() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const photos = schoolPhotos.filter(
    (photo) => category === "All" || photo.category === category,
  );
  function close() {
    setSelected(null);
    trigger.current?.focus();
  }

  return (
    <section className={styles.section} aria-label="School photo gallery">
      <div className="container">
        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter gallery"
          >
            {galleryCategories.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={category === item}
                onClick={() => {
                  setSelected(null);
                  setCategory(item);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <span className={styles.count} role="status">
            {photos.length} photographs
          </span>
        </div>
        <div className={styles.grid}>
          {photos.map((photo, index) => (
            <button
              className={styles.photo}
              type="button"
              key={photo.src}
              aria-label={`View image: ${photo.title}`}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(index);
              }}
            >
              <span className={styles.image}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className={styles.openIcon} aria-hidden="true">
                  <ArrowUpRight size={21} />
                </span>
              </span>
              <span className={styles.caption}>
                <span>{photo.label}</span>
                <strong>{photo.title}</strong>
              </span>
            </button>
          ))}
        </div>
        <p className={styles.note}>
          An illustrative glimpse of school life. Photographs are sample images.
        </p>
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
