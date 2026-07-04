import { useEffect } from "react";

export default function ConfirmDeleteModal({ isOpen, name, onConfirm, onClose }) {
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
      className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-forest-deep/70 backdrop-blur-md"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="confirm-delete-title" className="relative bg-cream-surface w-full max-w-sm rounded-organic shadow-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-error-container text-error flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-[32px]">delete_forever</span>
        </div>
        <h2 id="confirm-delete-title" className="text-2xl font-heading text-forest-deep mb-2">Confirm Removal</h2>
        <p className="text-sage-muted text-sm mb-8">
          Are you sure you want to delete <span className="font-bold">"{name}"</span>?
        </p>
        <div className="flex flex-col gap-3">
          <button className="w-full py-4 rounded-full bg-error text-white font-medium shadow-lg" onClick={onConfirm}>
            Confirm Deletion
          </button>
          <button className="w-full py-4 rounded-full text-sage-muted font-medium hover:bg-surface-container transition-colors" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
