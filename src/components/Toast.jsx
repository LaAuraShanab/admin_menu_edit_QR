import { useEffect, useRef } from "react";

export default function Toast({ message, visible }) {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-10 left-1/2 z-[200] glass px-8 py-4 rounded-full flex items-center gap-3 border border-gold-accent/20 pointer-events-none transition-all duration-300 ${visible ? "show" : ""}`}
      style={{ transform: visible ? "translate(-50%,0)" : "translate(-50%,80px)", opacity: visible ? 1 : 0 }}
    >
      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
        <span className="material-symbols-outlined text-[14px] text-white">check</span>
      </div>
      <span className="text-sm font-medium text-forest-deep">{message}</span>
    </div>
  );
}
