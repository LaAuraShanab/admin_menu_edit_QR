import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// Tonal sequence derived from the brand palette (deep green → gold → muted sage),
// last color reserved for the "Other" bucket.
const SLICE_COLORS = ["#1E3620", "#3F7A52", "#927F52", "#6E6238", "#7A8F72", "#C9CDBE"];
const TOP_N = 5;

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, pct } = payload[0].payload;
  return (
    <div style={{
      background: "rgba(253,252,248,0.97)",
      border: "1px solid #E3DFCF",
      borderRadius: 10,
      padding: "8px 14px",
      fontSize: 12,
      fontFamily: "'DM Sans', sans-serif",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#152213", fontWeight: 600, marginBottom: 2 }}>
        {name}
      </p>
      <span style={{ color: "#444D40" }}>{value} items · {pct}%</span>
    </div>
  );
}

export default function CategoryVolumeChart({ items, categories }) {
  if (!categories.length || !items.length) return null;

  const byCategory = categories
    .map(cat => {
      const count = items.filter(i => {
        const id = i.category && typeof i.category === "object" ? i.category._id : i.category;
        return id === cat._id;
      }).length;
      return { name: cat.nameEN || cat.name, count };
    })
    .filter(d => d.count > 0)
    .sort((a, b) => b.count - a.count);

  if (!byCategory.length) return null;

  const total = items.length;
  const top = byCategory.slice(0, TOP_N);
  const rest = byCategory.slice(TOP_N);
  const restTotal = rest.reduce((sum, d) => sum + d.count, 0);

  const data = [...top, ...(restTotal > 0 ? [{ name: "Other", count: restTotal }] : [])]
    .map(d => ({ name: d.name, value: d.count, pct: Math.round((d.count / total) * 100) }));

  return (
    <div className="glass rounded-organic border border-outline-variant/20 overflow-hidden">
      <div className="px-8 py-6 border-b border-outline-variant/10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-sage-muted font-bold mb-1">
          Volume by Category
        </p>
        <h3 className="text-2xl font-heading text-forest-deep">Collection Breakdown</h3>
      </div>

      <div className="px-8 py-8 flex flex-col md:flex-row items-center gap-10">
        <div className="relative shrink-0" style={{ width: 220, height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={68}
                outerRadius={100}
                paddingAngle={2}
                cornerRadius={6}
                stroke="none"
              >
                {data.map((entry, i) => (
                  <Cell key={entry.name} fill={SLICE_COLORS[i % SLICE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-4xl font-heading text-forest-deep leading-none">{total}</span>
            <span className="text-[11px] uppercase tracking-widest text-sage-muted mt-1">Items</span>
          </div>
        </div>

        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
          {data.map((d, i) => (
            <div key={d.name} className="flex items-center gap-3">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: SLICE_COLORS[i % SLICE_COLORS.length] }}
              />
              <span className="text-sm text-forest-deep flex-1 truncate">{d.name}</span>
              <span className="text-sm font-medium text-sage-muted">{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
