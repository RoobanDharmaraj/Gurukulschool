"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Camera, Check } from "lucide-react";
import { school } from "@/config/school";
import { schoolPhotos } from "@/config/gallery";
import styles from "./landing-gallery.module.css";

const previewPhotos = [
  ...schoolPhotos.filter((photo) => photo.category === "Community").reverse(),
  ...schoolPhotos.filter((photo) => photo.category !== "Community"),
].slice(0, 4);

export function LandingGallery() {
  const [selected, setSelected] = useState(0);
  const featured = previewPhotos[selected];

  return (
    <section
      className={styles.section}
      id="gallery-preview"
      aria-labelledby="gallery-preview-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading} data-animate>
          <span className={styles.eyebrow}>
            <Camera size={20} strokeWidth={1.4} aria-hidden="true" />
            OUR GALLERY
          </span>
          <h2 id="gallery-preview-title">
            Life at <em>{school.name}.</em>
          </h2>
          <p>
            Learning, creativity and community, captured in the moments that
            make school life special.
          </p>
        </div>

        <Link
          className={styles.featured}
          href="/gallery/"
          aria-label={`Open gallery: ${featured.title}`}
        >
          <Image
            key={featured.src}
            src={featured.src}
            alt={featured.alt}
            fill
            sizes="(max-width: 800px) 100vw, 1200px"
          />
          <span className={styles.featureFooter}>
            <span className={styles.caption}>
              <span className={styles.category}>{featured.label}</span>
              <strong>{featured.title}</strong>
            </span>
            <span className={styles.photoAction} aria-hidden="true">
              <Camera size={18} strokeWidth={1.6} />
              View gallery
            </span>
          </span>
        </Link>

        <div
          className={styles.thumbnails}
          role="group"
          aria-label="Choose a gallery preview"
        >
          {previewPhotos.map((photo, index) => (
            <button
              className={styles.thumbnail}
              type="button"
              key={photo.src}
              aria-label={`Preview photo: ${photo.title}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(max-width: 600px) 50vw, 300px"
              />
              <span className={styles.thumbnailShade} />
              {selected === index && (
                <span className={styles.selectedMark} aria-hidden="true">
                  <Check size={17} strokeWidth={2} />
                </span>
              )}
            </button>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/gallery/" className={styles.browse}>
            Explore the full gallery
          </Link>
          <p>Illustrative school-life photographs.</p>
        </div>
      </div>
    </section>
  );
}
