"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { Illustration, UiCopy } from "@/types/content";

type LightboxProps = {
  items: Illustration[];
  labels: UiCopy["lightbox"];
  /** Server-rendered thumbnails. Any element with data-lightbox-index="n" opens item n. */
  children: ReactNode;
};

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * Keyboard-operable image viewer on the native <dialog>: Esc closes, arrow keys move,
 * Tab stays inside, and focus returns to the thumbnail that opened it.
 */
export function Lightbox({ items, labels, children }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const total = items.length;
  const item = index === null ? null : items[index];

  const show = useCallback(
    (step: number) => setIndex((i) => (i === null ? i : (i + step + total) % total)),
    [total],
  );

  // Open the dialog once an item is chosen.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [index]);

  const close = () => dialogRef.current?.close();

  function onTriggerClick(e: MouseEvent<HTMLDivElement>) {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-lightbox-index]");
    if (!trigger) return;
    e.preventDefault();
    triggerRef.current = trigger;
    setIndex(Number(trigger.dataset.lightboxIndex));
  }

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      show(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(-1);
    } else if (e.key === "Tab") {
      // keep Tab cycling inside the dialog
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function onDialogClose() {
    setIndex(null);
    triggerRef.current?.focus();
  }

  // A click on the dimmed backdrop (the dialog element itself) closes it.
  function onDialogClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) close();
  }

  const counter =
    index === null
      ? ""
      : labels.counter.replace("{current}", String(index + 1)).replace("{total}", String(total));

  return (
    <>
      <div onClick={onTriggerClick}>{children}</div>

      <dialog
        ref={dialogRef}
        aria-label={labels.dialogLabel}
        onKeyDown={onKeyDown}
        onClose={onDialogClose}
        onClick={onDialogClick}
        className="lightbox m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-jasmine backdrop:bg-night/90"
      >
        {item && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-3 py-4 sm:px-16 sm:py-8">
            <div className="flex w-full max-w-5xl items-center justify-between">
              <p aria-live="polite" className="text-sm tracking-[0.2em] text-lavender">
                {counter}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm ring-1 ring-jasmine/40 transition hover:bg-jasmine/10 hover:ring-gold"
              >
                {labels.close}
                <span aria-hidden="true" className="text-lg leading-none">
                  ×
                </span>
              </button>
            </div>

            <figure className="flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center">
              <div className="relative isolate flex min-h-0 w-full flex-1 items-center justify-center">
                <div className="relative isolate overflow-hidden rounded-card bg-jasmine washi shadow-lift ring-1 ring-gold/60">
                  <Image
                    key={item.id}
                    src={item.src}
                    alt={item.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 64rem, 94vw"
                    className="block h-auto max-h-[calc(100dvh-13rem)] w-auto max-w-full mix-blend-multiply"
                  />
                </div>
              </div>
              {item.caption && (
                <figcaption className="mt-3 text-center font-display text-xl text-jasmine italic">
                  {item.caption}
                </figcaption>
              )}
            </figure>

            <div className="flex gap-3 sm:contents">
              <NavButton
                label={labels.previous}
                onClick={() => show(-1)}
                className="sm:fixed sm:top-1/2 sm:left-4 sm:-translate-y-1/2"
              >
                ‹
              </NavButton>
              <NavButton
                label={labels.next}
                onClick={() => show(1)}
                className="sm:fixed sm:top-1/2 sm:right-4 sm:-translate-y-1/2"
              >
                ›
              </NavButton>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function NavButton({
  label,
  onClick,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-12 place-items-center rounded-full bg-twilight/70 text-3xl leading-none ring-1 ring-gold/50 transition hover:bg-violet hover:ring-gold ${className ?? ""}`}
    >
      <span aria-hidden="true" className="-mt-1">
        {children}
      </span>
    </button>
  );
}
