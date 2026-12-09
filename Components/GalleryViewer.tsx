"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { PortfolioPiece } from "../app/lib";
import ShatteredGlass from "./shattered-glass";

type GalleryViewerProps = {
  pieces: PortfolioPiece[];
  artistName: string;
  thumbnailClassName?: string;
  thumbnailWrapperClassName?: string;
  galleryGridClassName?: string;
  editable?: boolean;
  onPieceChange?: (index: number, piece: PortfolioPiece) => void;
};

type PortfolioImageProps = {
  piece: PortfolioPiece;
  enlarged?: boolean;
};

const PortfolioImage = ({ piece, enlarged = false }: PortfolioImageProps) => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const fallbackAlt = piece.alt?.trim() || `${piece.title?.trim() || "Gallery"} image`;

  return (
    <>
      {status === "loading" && (
        <div aria-hidden="true" className="absolute inset-0 bg-neutral-800 motion-safe:animate-pulse" />
      )}
      {status === "error" && (
        <div role={enlarged ? "alert" : undefined} className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-neutral-300">
          Image unavailable
        </div>
      )}
      <Image
        src={piece.src}
        alt={enlarged ? fallbackAlt : ""}
        fill
        sizes={enlarged
          ? "(max-width: 1024px) 95vw, 1024px"
          : "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 64px) / 2), (max-width: 1535px) calc((100vw - 384px) / 3), 373px"}
        loading={enlarged ? "eager" : "lazy"}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`${enlarged ? "object-contain" : "object-cover"} transition-opacity duration-300 motion-reduce:transition-none ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
      />
      {enlarged && status === "loading" && (
        <span role="status" className="sr-only">Loading image...</span>
      )}
    </>
  );
};

type GalleryDialogProps = GalleryViewerProps & {
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
};

const GalleryDialog = ({
  pieces,
  artistName,
  index,
  onClose,
  onMove,
  editable = false,
  onPieceChange,
}: GalleryDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const piece = pieces[index];
  const fallbackTitle = piece.title?.trim() || `Gallery image ${index + 1}`;
  const fallbackAlt = piece.alt?.trim() || `${fallbackTitle} for ${artistName}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (pieces.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      onMove(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${artistName}'s portfolio gallery`}
      aria-modal="true"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-auto max-h-[95dvh] w-[min(95vw,68rem)] max-w-none overflow-y-auto rounded-xl border border-purple-800/70 bg-neutral-950 p-4 text-neutral-100 shadow-2xl backdrop:bg-black/85 sm:p-6"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-neutral-300">
          {artistName} &middot; {index + 1} of {pieces.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="rounded-md border border-neutral-700 px-3 py-2 text-sm hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          Close <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <figure>
        <div className="relative h-[min(65dvh,48rem)] w-full overflow-hidden rounded-md bg-neutral-900">
          <PortfolioImage key={piece.src} piece={piece} enlarged />
        </div>
        <figcaption className="mt-3 text-center text-sm text-neutral-300">
          {piece.title?.trim() || fallbackTitle}
        </figcaption>
      </figure>
      {editable && onPieceChange && (
        <div className="mt-4 grid gap-3 rounded-lg border border-neutral-800 bg-neutral-950 p-4 sm:grid-cols-2">
          <label className="text-sm text-neutral-300">
            Alt text
            <input
              value={piece.alt ?? ""}
              placeholder={fallbackAlt}
              onChange={(event) => onPieceChange(index, { ...piece, alt: event.target.value })}
              className="mt-2 w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 outline-none focus:border-purple-500"
            />
          </label>
          <label className="text-sm text-neutral-300">
            Title
            <input
              value={piece.title ?? ""}
              placeholder={fallbackTitle}
              onChange={(event) => onPieceChange(index, {
                ...piece,
                title: event.target.value || undefined,
              })}
              className="mt-2 w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 outline-none focus:border-purple-500"
            />
          </label>
        </div>
      )}
      {pieces.length > 1 && (
        <div className="mt-4 flex justify-between gap-3">
          <button type="button" onClick={() => onMove(-1)} aria-label="Previous image" className="rounded-md border border-neutral-700 px-4 py-2 hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
            &larr; Previous
          </button>
          <button type="button" onClick={() => onMove(1)} aria-label="Next image" className="rounded-md border border-neutral-700 px-4 py-2 hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
            Next &rarr;
          </button>
        </div>
      )}
    </dialog>
  );
};

const GalleryViewer = ({
  pieces,
  artistName,
  thumbnailClassName = "aspect-square w-full",
  thumbnailWrapperClassName,
  galleryGridClassName = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
  editable = false,
  onPieceChange,
}: GalleryViewerProps) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const [tooltip, setTooltip] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const rollD20 = () => {
    const random = new Uint32Array(1);
    window.crypto.getRandomValues(random);
    return (random[0] % 20) + 1;
  };

  const move = (step: number) => {
    setSelected((current) => current === null ? null : (current + step + pieces.length) % pieces.length);
  };

  const close = () => {
    setSelected(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleImageClick = (event: MouseEvent<HTMLButtonElement>, piece: PortfolioPiece, index: number) => {
    triggerRef.current = event.currentTarget;
    const roll = rollD20();
    if (roll <= 5) {
      setBroken((current) => ({ ...current, [piece.src]: true }));
      const tooltipKey = roll === 1 ? `critical:${piece.src}` : piece.src;
      setTooltip(tooltipKey);
      window.setTimeout(() => setTooltip((current) => current === tooltipKey ? null : current), 2200);
      return;
    }
    setSelected(index);
  };

  return (
    <>
      <ul className={galleryGridClassName}>
        {pieces.map((piece, index) => (
          <li
            key={piece.src}
            className={thumbnailWrapperClassName ?? "overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950"}
          >
            <button
              type="button"
              onClick={(event) => handleImageClick(event, piece, index)}
              aria-label={`View image ${index + 1} of ${pieces.length}: ${
                piece.title?.trim() ||
                piece.alt?.trim() ||
                `${artistName} gallery image ${index + 1}`
              } in gallery`}
              className={`group relative block overflow-hidden bg-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-400 ${thumbnailClassName}`}
            >
              <PortfolioImage piece={piece} />
              {broken[piece.src] && (
                <ShatteredGlass
                  src={piece.src}
                  alt=""
                  aria-hidden="true"
                  size={26}
                  strength={14}
                  dispersion={0.38}
                  impact={[0.58, 0.42]}
                  className="absolute inset-0 z-10 size-full"
                  imgClassName="object-cover"
                />
              )}
              {(tooltip === piece.src || tooltip === `critical:${piece.src}`) && (
                <span
                  role="status"
                  className="absolute right-3 top-3 z-20 max-w-36 border border-amber-200/60 bg-[#24140f]/95 px-3 py-2 text-left text-xs font-semibold text-amber-100 shadow-xl"
                >
                  {tooltip === `critical:${piece.src}`
                    ? "Critical failure — you broke the image."
                    : "You broke the image."}
                </span>
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-purple-950/0 transition-colors group-hover:bg-purple-950/20 motion-reduce:transition-none" />
            </button>
            {!thumbnailWrapperClassName && piece.title && (
              <p className="p-4 text-sm text-neutral-400">{piece.title}</p>
            )}
          </li>
        ))}
      </ul>
      {selected !== null && (
        <GalleryDialog
          pieces={pieces}
          artistName={artistName}
          index={selected}
          onClose={close}
          onMove={move}
          editable={editable}
          onPieceChange={onPieceChange}
        />
      )}
    </>
  );
};

export default GalleryViewer;
