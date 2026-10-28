"use client";
import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
export function Dialog({
  title,
  open,
  onClose,
  children,
  drawer = false,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    titleId = useId(),
    previous = useRef<HTMLElement | null>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      previous.current = document.activeElement as HTMLElement;
      el.showModal();
    } else if (!open && el.open) {
      el.close();
      previous.current?.focus();
    }
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`app-dialog ${drawer ? "app-drawer" : ""}`}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onClose={() => previous.current?.focus()}
    >
      <motion.div
        className="dialog-body"
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          x: !reduced && drawer && open ? [8, 0] : 0,
          y: !reduced && !drawer && open ? [8, 0] : 0,
        }}
        transition={{ duration: reduced ? 0 : 0.24 }}
      >
        <div className="dialog-heading">
          <h2 id={titleId}>{title}</h2>
          <button
            className="icon-button"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}
