import { useState } from "react";
import { apiCall } from "../utils/api";
import ActionButtons from "../components/ActionButtons";
import Pagination from "../components/Pagination";

const PER_PAGE = 10;

function toId(ref) {
  return ref && typeof ref === "object" ? ref._id : (ref || "");
}

function buildPayload(item, overrides = {}) {
  return {
    name: item.name || "",
    nameEN: item.nameEN || "",
    description: item.description || "",
    category: toId(item.category),
    subCategory: toId(item.subCategory),
    sortOrder: item.sortOrder ?? 0,
    price: Number(item.price || 0),
    secondPrice: Number(item.secondPrice || 0),
    available: !!item.available,
    ...overrides,
  };
}

export default function ItemsSection({ active, items, categories, subcategories, onNew, onEdit, onDelete, onReordered }) {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [filterSubcat, setFilterSubcat] = useState("");
  const [page, setPage] = useState(1);

  const [reorderMode, setReorderMode] = useState(false);
  const [orderedItems, setOrderedItems] = useState([]);
  const [dragIndex, setDragIndex] = useState(null);
  const [savingOrder, setSavingOrder] = useState(false);

  const filteredSubcatsForFilter = filterCat
    ? subcategories.filter(s => {
        const cId = s.category && typeof s.category === "object" ? s.category._id : s.category;
        return cId === filterCat;
      })
    : subcategories;

  const filtered = items.filter(i => {
    const matchQ = i.name.toLowerCase().includes(search.toLowerCase());
    const itemCat = i.category && typeof i.category === "object" ? i.category._id : i.category;
    const itemSub = i.subCategory && typeof i.subCategory === "object" ? i.subCategory._id : (i.subCategory || "");
    const matchCat = !filterCat || itemCat === filterCat;
    const matchSub = !filterSubcat || itemSub === filterSubcat;
    return matchQ && matchCat && matchSub;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function handleCatFilter(val) {
    setFilterCat(val);
    setFilterSubcat("");
    setPage(1);
  }

  function enterReorderMode() {
    const sorted = [...filtered].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
    setOrderedItems(sorted);
    setReorderMode(true);
  }

  function cancelReorder() {
    setReorderMode(false);
    setOrderedItems([]);
    setDragIndex(null);
  }

  function moveItem(index, dir) {
    setOrderedItems(prev => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function handleDragStart(index) {
    setDragIndex(index);
  }

  function handleDragOver(e, index) {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;
    setOrderedItems(prev => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(index, 0, moved);
      return next;
    });
    setDragIndex(index);
  }

  async function saveOrder() {
    setSavingOrder(true);
    try {
      const updates = orderedItems
        .map((item, idx) => ({ item, idx }))
        .filter(({ item, idx }) => (item.sortOrder ?? 0) !== idx);
      await Promise.all(updates.map(({ item, idx }) =>
        apiCall(`/menu/${item._id}`, { method: "PUT", body: JSON.stringify(buildPayload(item, { sortOrder: idx })) })
      ));
      await onReordered("Order updated");
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingOrder(false);
      setReorderMode(false);
      setOrderedItems([]);
    }
  }

  const selCls = "w-full bg-white/50 border-none rounded-full py-2 px-4 text-sm outline-none focus:ring-1 focus:ring-gold-accent/20 disabled:opacity-50";

  return (
    <section className={`section-view${active ? " active" : ""} space-y-8`}>
      <div className="flex items-end justify-between px-2">
        <div>
          <h2 className="text-4xl font-heading text-forest-deep">Items</h2>
          <p className="text-sage-muted mt-2">Full collection management</p>
        </div>
        <div className="flex items-center gap-3">
          {!reorderMode && (
            <button
              className="flex items-center gap-2 bg-surface-container-highest text-forest-deep px-6 py-4 rounded-full hover:bg-surface-container-high transition-all text-sm font-medium"
              onClick={enterReorderMode}
            >
              <span className="material-symbols-outlined text-[18px]">swap_vert</span> Reorder
            </button>
          )}
          <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full hover:bg-forest-deep transition-all shadow-xl text-sm font-medium" onClick={onNew}>
            <span className="material-symbols-outlined">add_circle</span> New Item
          </button>
        </div>
      </div>
      <div className="glass rounded-organic overflow-hidden border border-outline-variant/20">
        <div className="p-6 border-b border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px_240px] gap-4 items-end">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted">search</span>
              <input className="w-full bg-white/50 border-none rounded-full py-2 pl-10 pr-4 text-sm outline-none disabled:opacity-50"
                placeholder="Search items..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} disabled={reorderMode} />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Category</label>
              <select className={selCls} value={filterCat} onChange={e => handleCatFilter(e.target.value)} disabled={reorderMode}>
                <option value="">All categories</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Subcategory</label>
              <select className={selCls} value={filterSubcat} onChange={e => { setFilterSubcat(e.target.value); setPage(1); }} disabled={reorderMode}>
                <option value="">All subcategories</option>
                {filteredSubcatsForFilter.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {reorderMode ? (
          <>
            <div className="px-8 py-3 bg-primary-fixed/30 text-sm text-on-primary-fixed-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
              Drag rows, or use the arrows, to set the new order. This reorders the {orderedItems.length} item(s) currently matching your filters.
            </div>
            <div className="divide-y divide-outline-variant/10 max-h-[560px] overflow-y-auto">
              {orderedItems.map((i, index) => (
                <div
                  key={i._id}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={e => handleDragOver(e, index)}
                  onDragEnd={() => setDragIndex(null)}
                  className={`flex items-center gap-4 px-8 py-3 transition-colors ${dragIndex === index ? "bg-primary-fixed/20" : "hover:bg-white/50"}`}
                >
                  <span className="material-symbols-outlined text-sage-muted cursor-grab active:cursor-grabbing shrink-0">drag_indicator</span>
                  <div className="flex flex-col shrink-0">
                    <button
                      className="text-sage-muted hover:text-gold-accent disabled:opacity-30 disabled:hover:text-sage-muted"
                      onClick={() => moveItem(index, -1)}
                      disabled={index === 0}
                      aria-label="Move up"
                    >
                      <span className="material-symbols-outlined text-[16px]">keyboard_arrow_up</span>
                    </button>
                    <button
                      className="text-sage-muted hover:text-gold-accent disabled:opacity-30 disabled:hover:text-sage-muted"
                      onClick={() => moveItem(index, 1)}
                      disabled={index === orderedItems.length - 1}
                      aria-label="Move down"
                    >
                      <span className="material-symbols-outlined text-[16px]">keyboard_arrow_down</span>
                    </button>
                  </div>
                  <span className="w-8 text-sm text-sage-muted shrink-0">{index + 1}</span>
                  <p className="font-heading text-lg text-forest-deep flex-1 truncate">{i.name}</p>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant shrink-0">
                    {i.category?.name || "—"}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-4">
              <button className="px-6 py-3 rounded-full text-sage-muted font-medium hover:bg-surface-container transition-colors" onClick={cancelReorder} disabled={savingOrder}>
                Cancel
              </button>
              <button className="px-8 py-3 rounded-full bg-primary text-white font-medium shadow-lg disabled:opacity-50" onClick={saveOrder} disabled={savingOrder}>
                {savingOrder ? "Saving..." : "Save Order"}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Column labels */}
            <div className="hidden lg:flex items-center gap-4 px-8 py-3 text-[11px] uppercase tracking-widest text-sage-muted font-bold">
              <div className="w-10 shrink-0" />
              <div className="flex-1">Name</div>
              <div className="w-32 shrink-0">Category</div>
              <div className="w-32 shrink-0">Subcategory</div>
              <div className="w-28 text-right shrink-0">Price</div>
              <div className="w-24 shrink-0">Status</div>
              <div className="w-[100px] shrink-0" />
            </div>

            <div className="divide-y divide-outline-variant/10">
              {!paged.length ? (
                <p className="px-8 py-10 text-center text-sage-muted text-sm">No items found</p>
              ) : paged.map(i => {
                const subName = i.subCategory && typeof i.subCategory === "object"
                  ? i.subCategory.name
                  : (i.subCategory ? (subcategories.find(s => s._id === i.subCategory)?.name || "—") : "—");
                const priceDisplay = Number(i.secondPrice || 0) !== 0
                  ? `₪ ${Number(i.price || 0).toFixed(2)} / ₪ ${Number(i.secondPrice).toFixed(2)}`
                  : `₪ ${Number(i.price || 0).toFixed(2)}`;
                return (
                  <div key={i._id} className="flex flex-wrap lg:flex-nowrap items-center gap-4 px-8 py-4 hover:bg-white/50 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px] text-on-primary-fixed-variant">inventory_2</span>
                    </div>
                    <div className="flex-1 min-w-[160px]">
                      <p className="font-heading text-lg text-forest-deep truncate">{i.name}</p>
                      <p className="text-xs text-sage-muted truncate">
                        #{i._id?.slice(-6)}{typeof i.sortOrder !== "undefined" ? ` · Order ${i.sortOrder}` : ""}
                      </p>
                    </div>
                    <div className="w-32 shrink-0">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant">
                        {i.category?.name || "—"}
                      </span>
                    </div>
                    <div className="w-32 shrink-0">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant">
                        {subName}
                      </span>
                    </div>
                    <div className="w-28 text-right text-sm font-medium text-forest-deep shrink-0">{priceDisplay}</div>
                    <div className="w-24 flex items-center gap-2 shrink-0">
                      <span className={`w-2 h-2 rounded-full ${i.available ? "bg-primary" : "bg-outline-variant"}`} />
                      <span className="text-xs font-medium text-sage-muted">{i.available ? "Active" : "Inactive"}</span>
                    </div>
                    <div className="w-[100px] shrink-0"><ActionButtons onEdit={() => onEdit(i)} onDelete={() => onDelete(i)} /></div>
                  </div>
                );
              })}
            </div>

            <Pagination page={safePage} totalPages={filtered.length ? totalPages : 0}
              onPrev={() => setPage(p => Math.max(1, p - 1))}
              onNext={() => setPage(p => Math.min(totalPages, p + 1))} />
          </>
        )}
      </div>
    </section>
  );
}
