"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Modal confirmation built on the native <dialog>: focus is trapped, Esc and backdrop clicks cancel.
 * Focus starts on Cancel so a stray Enter never confirms a destructive action.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      className="confirm-dialog m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-[16px] border border-line bg-surface p-0 text-ink shadow-[0_24px_64px_-16px_rgba(10,10,10,0.35)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]"
    >
      {open && (
        <div className="px-6 pb-5 pt-6">
          <h2 id="confirm-title" className="text-[18px] font-semibold tracking-[-0.01em]">
            {title}
          </h2>
          <div className="mt-2 text-[14.5px] leading-[1.6] text-ink-70">{description}</div>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              autoFocus
              onClick={onCancel}
              className="inline-flex h-10 items-center justify-center rounded-[8px] border border-line-strong px-4 text-[14px] font-medium transition-colors duration-150 ease-expo hover:bg-hover active:scale-[0.98]"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex h-10 items-center justify-center rounded-[8px] bg-danger px-4 text-[14px] font-medium text-surface transition-colors duration-150 ease-expo hover:bg-danger/90 active:scale-[0.98]"
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
