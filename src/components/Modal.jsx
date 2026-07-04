import { useEffect } from "react";

export default function Modal({ isOpen, onClose, title, children, footer, maxWidth = "max-w-lg" }) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-forest-deep/60 backdrop-blur-sm"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`relative bg-cream-surface w-full ${maxWidth} rounded-organic shadow-2xl p-10 overflow-hidden`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center rounded-full text-sage-muted hover:bg-surface-container hover:text-forest-deep transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
        <h2 id="modal-title" className="text-3xl font-heading text-forest-deep mb-8 pr-10">{title}</h2>
        {children}
        {footer && <div className="flex justify-end gap-4 mt-10">{footer}</div>}
      </div>
    </div>
  );
}
