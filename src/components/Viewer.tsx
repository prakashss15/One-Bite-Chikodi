import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import type { Photo } from "../data/photos";
export interface Album {
  photos: Photo[];
  start: number;
  title: string;
}
export function Viewer({ album, close }: { album: Album; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(album.start);
  const [zoom, setZoom] = useState(false);
  const start = useRef<number | null>(null);
  const step = (delta: number) => {
    setIndex((i) => (i + delta + album.photos.length) % album.photos.length);
    setZoom(false);
  };
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = before;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  const photo = album.photos[index];
  return (
    <dialog
      className="viewer"
      ref={ref}
      aria-label={album.title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="viewerbar">
        <strong>{album.title}</strong>
        <span>
          {index + 1} / {album.photos.length}
        </span>
        <button
          onClick={() => setZoom(!zoom)}
          aria-label={zoom ? "Zoom out" : "Zoom in"}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button onClick={close} aria-label="Close viewer">
          <X />
        </button>
      </div>
      <div
        className={"viewerphoto " + (zoom ? "zoomed" : "")}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current !== null && !zoom) {
            const d = e.changedTouches[0].clientX - start.current;
            if (Math.abs(d) > 55) step(d < 0 ? 1 : -1);
          }
          start.current = null;
        }}
      >
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          onClick={() => setZoom(!zoom)}
        />
      </div>
      <div className="viewerfoot">
        <button aria-label="Previous image" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite">{photo.alt}</span>
        <button aria-label="Next image" onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  );
}
