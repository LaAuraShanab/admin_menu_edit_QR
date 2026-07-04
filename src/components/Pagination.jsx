export default function Pagination({ page, totalPages, onPrev, onNext }) {
  return (
    <div className="p-6 border-t border-outline-variant/10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="text-sm text-sage-muted">
        {totalPages === 0 ? "Page 0 of 0" : `Page ${page} of ${totalPages}`}
      </div>
      <div className="flex gap-2">
        <button
          className="px-4 min-h-[44px] rounded-full bg-surface-container-highest text-sage-muted hover:bg-surface-container transition-all disabled:opacity-40"
          onClick={onPrev} disabled={page <= 1}>Previous</button>
        <button
          className="px-4 min-h-[44px] rounded-full bg-surface-container-highest text-sage-muted hover:bg-surface-container transition-all disabled:opacity-40"
          onClick={onNext} disabled={page >= totalPages}>Next</button>
      </div>
    </div>
  );
}
