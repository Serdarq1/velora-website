"use client";

import { useRef, useState } from "react";

import type { SiteCopy } from "./view";

type Props = { photos: string[]; rows?: number[]; name: string; t: SiteCopy };

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={path} /></svg>
);

/** Without `rows` the photos run in one strip that scrolls sideways. */
export default function Gallery({ photos, rows, name, t }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [open, setOpen] = useState(0);
  const show = (index: number) => setOpen((index + photos.length) % photos.length);

  const photo = (index: number) => (
    <button key={photos[index]} type="button" className="photo" aria-label={`${t.openPhoto} ${index + 1}/${photos.length}`}
      onClick={() => { show(index); dialog.current?.showModal(); }}>
      <img src={photos[index]} alt={`${name}, ${index + 1}`} loading="lazy" decoding="async" />
    </button>
  );
  const starts = rows?.map((_, index) => rows.slice(0, index).reduce((sum, size) => sum + size, 0));

  return (
    <>
      <div className={rows ? "photo-rows" : "photo-strip"} data-odd={photos.length % 2 || undefined}
        tabIndex={rows ? undefined : 0} role={rows ? undefined : "group"} aria-label={rows ? undefined : t.photos}>
        {rows
          ? rows.map((size, row) => (
              <div key={row} className="photo-row" data-size={size} data-flip={row % 2 || undefined}>
                {Array.from({ length: size }, (_, i) => photo((starts?.[row] ?? 0) + i))}
              </div>
            ))
          : photos.map((_, index) => photo(index))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={t.photos}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onTouchStart={(event) => { touch.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          const moved = event.changedTouches[0].clientX - touch.current;
          if (photos.length > 1 && Math.abs(moved) > 50) show(open + (moved < 0 ? 1 : -1));
        }}
        onKeyDown={(event) => { if (event.key === "ArrowRight") show(open + 1); if (event.key === "ArrowLeft") show(open - 1); }}>
        <img src={photos[open]} alt={`${name}, ${open + 1}`} loading="lazy" />
        <button type="button" className="lightbox-close" aria-label={t.close} onClick={() => dialog.current?.close()}>{icon("M5 5l14 14M19 5L5 19")}</button>
        {photos.length > 1 ? (
          <>
            <button type="button" className="lightbox-previous" aria-label={t.previous} onClick={() => show(open - 1)}>{icon("M15 4l-8 8 8 8")}</button>
            <button type="button" className="lightbox-next" aria-label={t.next} onClick={() => show(open + 1)}>{icon("M9 4l8 8-8 8")}</button>
            <p aria-live="polite">{open + 1} / {photos.length}</p>
          </>
        ) : null}
      </dialog>
    </>
  );
}
