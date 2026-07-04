import CategoryVolumeChart from "../components/CategoryVolumeChart";

export default function OverviewSection({ items, categories, active }) {
  const total = items.length;
  const activeCount = items.filter(i => i.available).length;
  const inactive = items.filter(i => !i.available).length;
  const availabilityPct = total > 0 ? Math.round((activeCount / total) * 100) : 0;
  const recent = [...items].slice(-5).reverse();

  const statCards = [
    {
      icon: "check_circle",
      label: "Active Items",
      value: activeCount,
      sub: `${availabilityPct}% availability`,
      iconBg: "bg-primary-fixed/30 text-primary-container",
    },
    {
      icon: "auto_awesome_motion",
      label: "Categories",
      value: categories.length,
      sub: `${items.length > 0 ? Math.round(total / Math.max(categories.length, 1)) : 0} items avg`,
      iconBg: "bg-secondary-fixed/30 text-on-secondary-fixed-variant",
    },
    {
      icon: "pause_circle",
      label: "Inactive",
      value: inactive,
      sub: inactive > 0 ? `${Math.round((inactive / total) * 100)}% of collection` : "All active",
      iconBg: "bg-surface-container-highest text-on-surface-variant",
    },
  ];

  return (
    <section className={`section-view${active ? " active" : ""} space-y-12`}>

      {/* ── TOP ROW: hero card + stat cards ── */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        <div className="col-span-12 lg:col-span-5 glass p-10 rounded-organic relative overflow-hidden flex flex-col justify-between border border-gold-accent/10">
          <div className="absolute top-0 right-0 w-48 h-48 opacity-10 leaf-motif bg-gold-accent -mr-16 -mt-10 rotate-12" />
          <div>
            <p className="text-[12px] uppercase tracking-[0.2em] text-sage-muted font-bold mb-2">
              Inventory Intelligence
            </p>
            <h3 className="text-4xl font-heading text-forest-deep mb-8">Collection Overview</h3>
          </div>
          <div className="flex items-end gap-4">
            <span className="text-7xl font-heading text-forest-deep leading-none">{total}</span>
            <div className="pb-2">
              <p className="text-lg font-heading text-on-secondary-fixed-variant leading-none mb-1">Total Items</p>
              <p className="text-[11px] text-sage-muted">Across all curations</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map(({ icon, label, value, sub, iconBg }) => (
            <div
              key={label}
              className="glass p-8 rounded-2xl flex flex-col justify-between border border-outline-variant/10 group hover:border-gold-accent/30 transition-all"
            >
              <div className={`w-12 h-12 rounded-organic ${iconBg} flex items-center justify-center mb-6`}>
                <span className="material-symbols-outlined">{icon}</span>
              </div>
              <div>
                <p className="text-3xl font-heading text-forest-deep">{value}</p>
                <p className="text-sm text-sage-muted">{label}</p>
                <p className="text-[11px] text-sage-muted/70 mt-1">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORY VOLUME CHART ── */}
      <CategoryVolumeChart items={items} categories={categories} />

      {/* ── RECENT ACQUISITIONS ── */}
      <div className="space-y-6">
        <div className="flex items-end justify-between px-2">
          <div>
            <h2 className="text-3xl font-heading text-forest-deep">Recent Acquisitions</h2>
            <p className="text-sage-muted text-sm mt-1">Latest pieces added to your archive</p>
          </div>
        </div>
        <div className="glass rounded-organic overflow-hidden border border-outline-variant/20">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-outline-variant/20">
                {["Ref ID", "Item Label", "Category", "Status"].map(h => (
                  <th key={h} className="px-8 py-5 text-[11px] uppercase tracking-widest text-sage-muted font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {!recent.length ? (
                <tr><td colSpan={4} className="px-8 py-5 text-sage-muted text-sm">No items yet</td></tr>
              ) : recent.map(i => (
                <tr key={i._id} className="hover:bg-white/50 transition-colors">
                  <td className="px-8 py-5 text-sm font-medium text-sage-muted">#{i._id?.slice(-6) || "—"}</td>
                  <td className="px-8 py-5 font-heading text-lg text-forest-deep">{i.name}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface-container-highest text-on-surface-variant">
                      {i.category?.name || "—"}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${i.available ? "bg-primary-fixed text-on-primary-fixed-variant" : "bg-surface-container-highest text-on-surface-variant"}`}>
                      {i.available ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
