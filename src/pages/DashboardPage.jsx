import { useState, useEffect, useCallback } from "react";
import { apiCall } from "../utils/api";
import Toast from "../components/Toast";
import CategoryModal from "../components/CategoryModal";
import SubcategoryModal from "../components/SubcategoryModal";
import ItemModal from "../components/ItemModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import OverviewSection from "../sections/OverviewSection";
import CategoriesSection from "../sections/CategoriesSection";
import SubcategoriesSection from "../sections/SubcategoriesSection";
import ItemsSection from "../sections/ItemsSection";

const NAV = [
  { id: "overview", label: "Dashboard", icon: "grid_view", group: "Overview" },
  { id: "categories", label: "Categories", icon: "category", group: "Collections" },
  { id: "subcategories", label: "Subcategories", icon: "account_tree", group: "Collections" },
  { id: "items", label: "Items", icon: "inventory_2", group: "Collections" },
];

const SECTION_TITLES = { overview: "Dashboard", categories: "Categories", subcategories: "Subcategories", items: "Items" };

export default function DashboardPage({ onLogout }) {
  const [section, setSection] = useState("overview");
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Toast
  const [toast, setToast] = useState({ visible: false, message: "" });
  function showToast(msg) {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500);
  }

  // Modals
  const [catModal, setCatModal] = useState({ open: false, edit: null });
  const [subcatModal, setSubcatModal] = useState({ open: false, edit: null });
  const [itemModal, setItemModal] = useState({ open: false, edit: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, type: "", id: "", name: "" });

  // Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [railExpanded, setRailExpanded] = useState(() => localStorage.getItem("railExpanded") === "1");

  function toggleRail() {
    setRailExpanded(v => {
      localStorage.setItem("railExpanded", v ? "0" : "1");
      return !v;
    });
  }

  const loadAll = useCallback(async () => {
    try {
      const [cats, subs, its] = await Promise.all([
        apiCall("/categories"),
        apiCall("/subcategories").then(res =>
          Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : Array.isArray(res?.subcategories) ? res.subcategories : []
        ),
        apiCall("/menu"),
      ]);
      setCategories(cats);
      setSubcategories(subs);
      setItems(its);
    } catch (err) {
      alert("Failed to load dashboard: " + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  async function handleDelete() {
    const { type, id } = deleteModal;
    try {
      if (type === "cat") { await apiCall(`/categories/${id}`, { method: "DELETE" }); }
      else if (type === "sub") { await apiCall(`/subcategories/${id}`, { method: "DELETE" }); }
      else { await apiCall(`/menu/${id}`, { method: "DELETE" }); }
      await loadAll();
      showToast("Deleted successfully");
    } catch (err) {
      alert(err.message);
    }
    setDeleteModal(d => ({ ...d, open: false }));
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-surface">
        <div className="text-center">
          <div className="spinner mx-auto mb-4" style={{ width: 32, height: 32, borderWidth: 3 }} />
          <p className="text-sage-muted font-heading text-xl">Loading La Aura…</p>
        </div>
      </div>
    );
  }

  // Group nav items
  const navGroups = ["Overview", "Collections"];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay scrim */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-forest-deep/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR */}
      <aside
        id="sidebar"
        className={`${railExpanded ? "lg:w-72" : "lg:w-20"} w-72 bg-forest-deep text-cream-surface flex flex-col fixed inset-y-0 left-0 z-20 border-r border-outline-variant/10 transition-all duration-300 lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 leaf-motif bg-gold-accent -mr-16 -mt-10 rotate-45 pointer-events-none" />

        <div className={`p-8 pb-12 sidebar-brand flex items-center gap-3 ${!railExpanded ? "lg:justify-center lg:px-0" : ""}`}>
          <div className="w-8 h-8 shrink-0 bg-gold-accent rounded-organic flex items-center justify-center text-forest-deep">
            <span className="material-symbols-outlined text-[18px]">eco</span>
          </div>
          <span className={`text-2xl tracking-wide font-heading whitespace-nowrap ${!railExpanded ? "lg:hidden" : ""}`}>La Aura</span>
        </div>

        {/* Rail expand/collapse toggle — desktop only */}
        <button
          className="hidden lg:flex absolute top-6 -right-3.5 w-7 h-7 rounded-full bg-forest-deep border border-sage-muted/30 items-center justify-center text-sage-muted hover:text-gold-accent transition-colors z-10"
          onClick={toggleRail}
          aria-label={railExpanded ? "Collapse navigation" : "Expand navigation"}
          aria-expanded={railExpanded}
        >
          <span className="material-symbols-outlined text-[14px]">{railExpanded ? "chevron_left" : "chevron_right"}</span>
        </button>

        <nav className="flex-1 px-4 space-y-8 overflow-y-auto overflow-x-hidden">
          {navGroups.map(group => (
            <div key={group}>
              <div className={`px-4 mb-4 text-[10px] uppercase tracking-[0.2em] text-sage-muted font-bold whitespace-nowrap ${!railExpanded ? "lg:hidden" : ""}`}>{group}</div>
              <div className="space-y-1">
                {NAV.filter(n => n.group === group).map(n => (
                  <a
                    key={n.id}
                    href="#"
                    title={n.label}
                    className={`nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm group${section === n.id ? " active" : " hover:bg-primary-container/30"} ${!railExpanded ? "lg:justify-center lg:px-0" : ""}`}
                    onClick={e => { e.preventDefault(); setSection(n.id); setSidebarOpen(false); }}
                  >
                    <span className={`material-symbols-outlined text-[20px] shrink-0 ${section === n.id ? "text-gold-accent" : "text-sage-muted group-hover:text-gold-accent"} transition-colors`}>{n.icon}</span>
                    <span className={`font-medium whitespace-nowrap ${!railExpanded ? "lg:hidden" : ""}`}>{n.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className={`mt-auto border-t border-white/5 flex items-center ${!railExpanded ? "lg:flex-col lg:gap-2 lg:py-5" : "gap-4 p-6"} p-6`}>
          <div className="w-10 h-10 shrink-0 rounded-full bg-primary-container border border-sage-muted/30 flex items-center justify-center text-sm font-semibold text-cream-surface">YS</div>
          <div className={`overflow-hidden flex-1 ${!railExpanded ? "lg:hidden" : ""}`}>
            <p className="text-sm font-medium truncate">Yousef Shanab</p>
            <p className="text-[11px] text-sage-muted uppercase tracking-wider">Administrator</p>
          </div>
          <button
            className="text-sage-muted hover:text-gold-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center -m-2"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col min-h-screen relative">
        {/* Top bar */}
        <header className="h-20 glass border-b border-outline-variant/20 flex items-center justify-between px-10 relative z-10">
          <div className="flex items-center gap-6">
            <button
              className="lg:hidden text-forest-deep p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setSidebarOpen(v => !v)}
              aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={sidebarOpen}
              aria-controls="sidebar"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-3xl font-heading text-forest-deep">{SECTION_TITLES[section]}</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted group-focus-within:text-gold-accent transition-colors text-[18px]">search</span>
              <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-6 text-sm focus:ring-1 focus:ring-gold-accent/30 w-64 transition-all outline-none"
                placeholder="Search archives..." type="text" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-surface relative">
          <div className="fixed bottom-0 right-0 w-[500px] h-[500px] opacity-[0.03] leaf-motif bg-forest-deep rotate-180 -mb-32 -mr-32 pointer-events-none" />
          <div className="max-w-[1440px] mx-auto p-12 space-y-12">
            <OverviewSection active={section === "overview"} items={items} categories={categories} />
            <CategoriesSection
              active={section === "categories"}
              categories={categories} items={items}
              onNew={() => setCatModal({ open: true, edit: null })}
              onEdit={c => setCatModal({ open: true, edit: c })}
              onDelete={c => setDeleteModal({ open: true, type: "cat", id: c._id, name: c.name })}
            />
            <SubcategoriesSection
              active={section === "subcategories"}
              subcategories={subcategories}
              onNew={() => setSubcatModal({ open: true, edit: null })}
              onEdit={s => setSubcatModal({ open: true, edit: s })}
              onDelete={s => setDeleteModal({ open: true, type: "sub", id: s._id, name: s.name })}
            />
            <ItemsSection
              active={section === "items"}
              items={items} categories={categories} subcategories={subcategories}
              onNew={() => setItemModal({ open: true, edit: null })}
              onEdit={i => setItemModal({ open: true, edit: i })}
              onDelete={i => setDeleteModal({ open: true, type: "item", id: i._id, name: i.name })}
              onReordered={async msg => { await loadAll(); showToast(msg); }}
            />
          </div>
        </div>
      </main>

      {/* MODALS */}
      <CategoryModal
        isOpen={catModal.open} editData={catModal.edit}
        onClose={() => setCatModal(m => ({ ...m, open: false }))}
        onSaved={async msg => { await loadAll(); showToast(msg); }}
      />
      <SubcategoryModal
        isOpen={subcatModal.open} editData={subcatModal.edit}
        categories={categories}
        onClose={() => setSubcatModal(m => ({ ...m, open: false }))}
        onSaved={async msg => { await loadAll(); showToast(msg); }}
      />
      <ItemModal
        isOpen={itemModal.open} editData={itemModal.edit}
        categories={categories} subcategories={subcategories}
        onClose={() => setItemModal(m => ({ ...m, open: false }))}
        onSaved={async msg => { await loadAll(); showToast(msg); }}
      />
      <ConfirmDeleteModal
        isOpen={deleteModal.open} name={deleteModal.name}
        onConfirm={handleDelete}
        onClose={() => setDeleteModal(d => ({ ...d, open: false }))}
      />

      <Toast visible={toast.visible} message={toast.message} />
    </div>
  );
}
