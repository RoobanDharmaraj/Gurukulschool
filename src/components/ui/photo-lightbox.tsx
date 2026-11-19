"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "@/components/ui/icon";
import type { SchoolPhoto } from "@/config/gallery";

export function PhotoLightbox({
  photos,
  selected,
  onChange,
  onClose,
}: {
  photos: SchoolPhoto[];
  selected: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
    if (selected === null && dialog.current?.open) dialog.current.close();
  }, [selected]);

  const photo = selected === null ? null : photos[selected];
  function move(direction: number) {
    if (selected !== null)
      onChange((selected + direction + photos.length) % photos.length);
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="School life photo viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {photo && (
        <>
          <button
            className="lightbox-close"
            type="button"
            onClick={onClose}
            aria-label="Close image"
          >
            <X />
          </button>
          <figure>
            <Image src={photo.src} alt={photo.alt} width={1400} height={1000} />
            <figcaption aria-live="polite">
              {photo.title}
              <span>
                Illustrative photography · {selected! + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
          <div className="lightbox-controls">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
