import { useState } from "react";
import ActionButtons from "../components/ActionButtons";
import Pagination from "../components/Pagination";

const PER_PAGE = 10;

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function SubcategoriesSection({ active, subcategories, onNew, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = subcategories.filter(s =>
    (s.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (s.nameEN || "").toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <section className={`section-view${active ? " active" : ""} space-y-8`}>
      <div className="flex items-end justify-between px-2">
        <div>
          <h2 className="text-4xl font-heading text-forest-deep">Subcategories</h2>
          <p className="text-sage-muted mt-2">Granular organization</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full hover:bg-forest-deep transition-all shadow-xl text-sm font-medium" onClick={onNew}>
          <span className="material-symbols-outlined">add_circle</span> New Subcategory
        </button>
      </div>
      <div className="glass rounded-organic overflow-hidden border border-outline-variant/20">
        <div className="p-6 border-b border-outline-variant/10">
          <div className="relative w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted">search</span>
            <input className="w-full bg-white/50 border-none rounded-full py-2 pl-10 pr-4 text-sm outline-none"
              placeholder="Filter subcategories..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
        </div>

        {/* Column labels */}
        <div className="hidden sm:flex items-center gap-4 px-8 py-3 text-[11px] uppercase tracking-widest text-sage-muted font-bold">
          <div className="w-10 shrink-0" />
          <div className="flex-1">Name</div>
          <div className="w-40 text-right shrink-0">Category</div>
          <div className="w-28 text-right shrink-0 hidden md:block">Created</div>
          <div className="w-[100px] shrink-0" />
        </div>

        <div className="divide-y divide-outline-variant/10">
          {!paged.length ? (
            <p className="px-8 py-10 text-center text-sage-muted text-sm">No subcategories found</p>
          ) : paged.map(s => (
            <div key={s._id} className="flex items-center gap-4 px-8 py-4 hover:bg-white/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px] text-on-primary-fixed-variant">account_tree</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading text-lg text-forest-deep truncate">{s.name}</p>
                <p className="text-xs text-sage-muted truncate">
                  #{s._id?.slice(-6)}{s.nameEN ? ` · ${s.nameEN}` : ""}
                </p>
              </div>
              <div className="w-40 text-right shrink-0">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant">
                  {s.category?.name || "—"}
                </span>
              </div>
              <div className="hidden md:block w-28 text-right text-xs text-sage-muted shrink-0">{formatDate(s.createdAt || new Date())}</div>
              <div className="w-[100px] shrink-0"><ActionButtons onEdit={() => onEdit(s)} onDelete={() => onDelete(s)} /></div>
            </div>
          ))}
        </div>

        <Pagination page={safePage} totalPages={filtered.length ? totalPages : 0}
          onPrev={() => setPage(p => Math.max(1, p - 1))}
          onNext={() => setPage(p => Math.min(totalPages, p + 1))} />
      </div>
    </section>
  );
}
