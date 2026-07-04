const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

export default function ActionButtons({ onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-2 justify-end">
      <button
        className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface-container-highest hover:scale-105 transition-all"
        onClick={onEdit}
        aria-label="Edit"
      >
        <EditIcon />
      </button>
      <button
        className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface-container-highest hover:scale-105 transition-all"
        onClick={onDelete}
        aria-label="Delete"
      >
        <DeleteIcon />
      </button>
    </div>
  );
}
