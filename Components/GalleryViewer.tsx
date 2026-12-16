"use client";

import Image from "next/image";
import { faArrowLeft, faArrowRight, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { PortfolioPiece } from "../app/lib";
import ShatteredGlass from "./shattered-glass";

type GalleryViewerProps = {
  pieces: PortfolioPiece[];
  artistName: string;
  thumbnailClassName?: string;
  thumbnailFit?: "cover" | "contain";
  thumbnailWrapperClassName?: string;
  galleryGridClassName?: string;
  editable?: boolean;
  onPieceChange?: (index: number, piece: PortfolioPiece) => void;
};

type PortfolioImageProps = {
  piece: PortfolioPiece;
  enlarged?: boolean;
  fit?: "cover" | "contain";
};

const PortfolioImage = ({ piece, enlarged = false, fit = "cover" }: PortfolioImageProps) => {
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
          ? "(max-width: 1334px) 96vw, 1280px"
          : "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 64px) / 2), (max-width: 1535px) calc((100vw - 384px) / 3), 373px"}
        loading={enlarged ? "eager" : "lazy"}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`${enlarged || fit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-300 motion-reduce:transition-none ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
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
      className="fixed inset-0 m-auto max-h-[95dvh] w-[min(96vw,80rem)] max-w-none overflow-y-auto bg-neutral-900 text-neutral-100 shadow-2xl backdrop:bg-black/85"
    >
      <figure className="relative">
        <div className="flex items-center justify-between gap-4 px-3 py-2">
          <p aria-live="polite" className="text-sm text-neutral-300">
            {artistName} &middot; {index + 1} of {pieces.length}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="min-h-11 cursor-pointer border border-neutral-700 px-3 py-2 text-sm transition-colors hover:border-purple-400 hover:text-purple-200 active:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            <FontAwesomeIcon icon={faXmark} aria-hidden="true" className=" size-3" />
          </button>
        </div>
        <div className="relative h-[min(78dvh,calc(95dvh-8rem),60rem)] w-full overflow-hidden">
          <PortfolioImage key={piece.src} piece={piece} enlarged />
        </div>
        {pieces.length > 1 && (
          <>
            <button type="button" onClick={() => onMove(-1)} aria-label="Previous image" className="absolute bottom-2 left-2 min-h-11 min-w-11 cursor-pointer rounded-full border border-neutral-700 px-3 py-2 transition-colors hover:border-purple-400 hover:text-purple-200 active:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
              <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="size-3" />
            </button>
            <button type="button" onClick={() => onMove(1)} aria-label="Next image" className="absolute bottom-2 right-2 min-h-11 min-w-11 cursor-pointer rounded-full border border-neutral-700 px-3 py-2 transition-colors hover:border-purple-400 hover:text-purple-200 active:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="size-3" />
            </button>
          </>
        )}

      </figure>
      {editable && onPieceChange && (
        <div className="grid gap-3 border-t border-neutral-700 p-4 sm:grid-cols-2">
          <label className="text-sm text-neutral-300">
            Alt text
            <input
              value={piece.alt ?? ""}
              placeholder={fallbackAlt}
              onChange={(event) => onPieceChange(index, { ...piece, alt: event.target.value })}
              className="mt-2 w-full border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 outline-none focus:border-purple-500 focus-visible:outline-2 focus-visible:outline-purple-400"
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
              className="mt-2 w-full border border-neutral-700 bg-neutral-900 px-3 py-2 text-neutral-100 outline-none focus:border-purple-500 focus-visible:outline-2 focus-visible:outline-purple-400"
            />
          </label>
        </div>
      )}
    </dialog>
  );
};

const GalleryViewer = ({
  pieces,
  artistName,
  thumbnailClassName = "aspect-rectangle w-full",
  thumbnailFit = "cover",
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

  if (pieces.length === 0) {
    return <p className="text-stone-400">Portfolio images will be shared here soon.</p>;
  }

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
              aria-label={`Roll a d20 to view image ${index + 1} of ${pieces.length}: ${
                piece.title?.trim() ||
                piece.alt?.trim() ||
                `${artistName} gallery image ${index + 1}`
              } in gallery`}
              className={`group relative block overflow-hidden bg-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-400 ${thumbnailClassName}`}
            >
              <span className="absolute inset-0 transition-[filter] duration-300 group-hover:grayscale motion-reduce:transition-none">
                <PortfolioImage piece={piece} fit={thumbnailFit} />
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
                    imgClassName={thumbnailFit === "contain" ? "object-contain" : "object-cover"}
                  />
                )}
              </span>
              {(tooltip === piece.src || tooltip === `critical:${piece.src}`) && (
                <span
                  role="status"
                  className="absolute right-3 top-3 z-20 max-w-44 border border-purple-300/50 bg-[#100e0f]/95 px-3 py-2 text-left text-xs font-semibold text-stone-100 shadow-xl"
                >
                  {tooltip === `critical:${piece.src}`
                    ? "Critical Failure — you broke it..."
                    : "Nice, you broke it..."}
                </span>
              )}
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
