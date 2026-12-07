"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { homeCopy } from "@/i18n/home";
import { useI18n } from "@/i18n/I18nProvider";

const INTRO_STORAGE_KEY = "tdd_intro_seen_v1";

interface LandingIntroOverlayProps {
  replayNonce: number;
}

export function LandingIntroOverlay({ replayNonce }: LandingIntroOverlayProps) {
  const { lang } = useI18n();
  const copy = homeCopy[lang].intro;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerOutsideRef = useRef(false);

  const markSeen = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access failures in private browsing contexts
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const alreadySeen = (() => {
      try {
        return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    })();

    const shouldOpen = replayNonce > 0 || !alreadySeen;
    if (!shouldOpen || dialog.open) return;

    try {
      dialog.showModal();
    } catch {
      // Fallback if dialog cannot enter top layer
    }
  }, [replayNonce]);

  const handleClose = () => {
    markSeen();
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close("entered");
    }
  };

  const isOutsideDialogBox = (
    clientX: number,
    clientY: number,
    dialog: HTMLDialogElement,
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="intro-terminal-title"
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={markSeen}
      onCancel={markSeen}
      onPointerDown={(event) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pointerOutsideRef.current = isOutsideDialogBox(
          event.clientX,
          event.clientY,
          dialog,
        );
      }}
      onPointerUp={(event) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (
          pointerOutsideRef.current &&
          isOutsideDialogBox(event.clientX, event.clientY, dialog)
        ) {
          handleClose();
        }
        pointerOutsideRef.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.defaultPrevented) {
          event.preventDefault();
          handleClose();
        }
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border-2 border-[#289DF8]/60 bg-[#061642] p-0 text-[#F0F6FC] shadow-[0_28px_80px_rgba(2,10,36,0.75)] backdrop:bg-[#041030]/88 backdrop:backdrop-blur-md open:flex open:flex-col"
    >
      {/* Terminal Window Chrome */}
      <div className="flex items-center justify-between border-b border-[#289DF8]/25 bg-[#091D54] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#FB7185]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#FFE800]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#34D399]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs font-medium text-[#93B4E8]">
            {copy.shellUser}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#289DF8]/40 bg-[#061642] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFE800]">
          <Terminal className="h-3 w-3" aria-hidden="true" />
          <span>LIVE PLATFORM</span>
        </span>
      </div>

      {/* Terminal Body */}
      <div className="space-y-6 p-6 sm:p-8">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#289DF8]">
            {copy.terminalTitle}
          </p>
          <h1
            id="intro-terminal-title"
            className="font-display text-5xl font-black uppercase leading-none tracking-tight text-[#FFE800] sm:text-6xl"
          >
            {copy.heading}
          </h1>
          <p className="text-sm text-[#B8CEF0]">{copy.subtitle}</p>
        </div>

        {/* Staggered Terminal Boot Lines */}
        <div className="space-y-2 rounded-2xl border border-[#289DF8]/25 bg-[#041030] p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm">
          {copy.lines.map((line, index) => {
            const isSuccess = index === 1 || index === 2;
            const isReadyPrompt = index === 3;
            return (
              <p
                key={line}
                style={{ animationDelay: `${index * 165}ms` }}
                className={`intro-terminal-line ${
                  isReadyPrompt
                    ? "pt-1 font-semibold text-[#FFE800]"
                    : isSuccess
                      ? "text-[#34D399]"
                      : "text-[#E2EEFF]"
                }`}
              >
                {line}
              </p>
            );
          })}
        </div>

        {/* Action Row */}
        <form
          method="dialog"
          onSubmit={(event) => {
            event.preventDefault();
            handleClose();
          }}
          className="flex flex-wrap items-center justify-between gap-4 pt-1"
        >
          <button
            type="submit"
            autoFocus
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-[#FFE800] bg-[#FFE800] px-7 py-3 text-sm font-black uppercase tracking-wider text-[#061642] shadow-[4px_4px_0_#289DF8] transition-transform hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{copy.enterButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="min-h-11 rounded-full px-3 font-mono text-xs text-[#93B4E8] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.skipHint}
          </button>
        </form>
      </div>
    </dialog>
  );
}
