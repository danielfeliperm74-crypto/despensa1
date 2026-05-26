import { useState, useMemo } from "react";

const initialProducts = [
  { id: 1, name: "Arroz", quantity: 2, unit: "kg", category: "Granos", expiryDate: "2026-07-15", emoji: "🌾" },
  { id: 2, name: "Leche", quantity: 3, unit: "L", category: "Lácteos", expiryDate: "2026-06-02", emoji: "🥛" },
  { id: 3, name: "Pasta", quantity: 4, unit: "paq", category: "Granos", expiryDate: "2027-01-10", emoji: "🍝" },
  { id: 4, name: "Yogur", quantity: 1, unit: "pote", category: "Lácteos", expiryDate: "2026-05-29", emoji: "🫙" },
  { id: 5, name: "Aceite", quantity: 1, unit: "L", category: "Condimentos", expiryDate: "2026-12-01", emoji: "🫒" },
];

const CATEGORIES = ["Granos", "Lácteos", "Carnes", "Verduras", "Frutas", "Condimentos", "Bebidas", "Snacks", "Otros"];
const UNITS = ["kg", "g", "L", "ml", "paq", "lata", "pote", "unidad", "docena"];
const EMOJIS = ["🌾", "🥛", "🍖", "🥦", "🍎", "🫒", "🧃", "🍪", "🫙", "🥚", "🧀", "🍅", "🥕", "🧅", "🧄", "🫘", "🌽", "🍞"];

function daysUntilExpiry(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(dateStr);
  return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
}

function ExpiryBadge({ days }) {
  if (days < 0) return <span style={styles.badge.expired}>Vencido</span>;
  if (days === 0) return <span style={styles.badge.today}>Hoy vence</span>;
  if (days <= 3) return <span style={styles.badge.critical}>{days}d</span>;
  if (days <= 7) return <span style={styles.badge.warning}>{days}d</span>;
  return <span style={styles.badge.ok}>{days}d</span>;
}

export default function DespensaApp() {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("Todos");
  const [sortBy, setSortBy] = useState("expiry");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", quantity: 1, unit: "paq", category: "Otros", expiryDate: "", emoji: "🫙" });

  const categories = ["Todos", ...CATEGORIES];

  const sorted = useMemo(() => {
    const q = search.toLowerCase().trim();
    let list = products
      .filter(p => filter === "Todos" || p.category === filter)
      .filter(p => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    if (sortBy === "expiry") list = [...list].sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "category") list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [products, filter, sortBy, search]);

  const alerts = useMemo(() => products.filter(p => daysUntilExpiry(p.expiryDate) <= 7), [products]);

  const handleSubmit = () => {
    if (!form.name || !form.expiryDate) return;
    if (editingId !== null) {
      setProducts(ps => ps.map(p => p.id === editingId ? { ...form, id: editingId } : p));
      setEditingId(null);
    } else {
      setProducts(ps => [...ps, { ...form, id: Date.now() }]);
    }
    setForm({ name: "", quantity: 1, unit: "paq", category: "Otros", expiryDate: "", emoji: "🫙" });
    setShowForm(false);
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, quantity: p.quantity, unit: p.unit, category: p.category, expiryDate: p.expiryDate, emoji: p.emoji });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleDelete = (id) => setProducts(ps => ps.filter(p => p.id !== id));

  return (
    <div style={styles.root}>
      <div style={styles.bg} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <h1 style={styles.title}>Mi Despensa</h1>
            <p style={styles.subtitle}>{products.length} productos · {alerts.length} alertas</p>
          </div>
          <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ name: "", quantity: 1, unit: "paq", category: "Otros", expiryDate: "", emoji: "🫙" }); }}>
            {showForm ? "✕ Cerrar" : "+ Añadir"}
          </button>
        </div>
      </header>

      <div style={styles.main}>

        {/* Alerts banner */}
        {alerts.length > 0 && (
          <div style={styles.alertBanner}>
            <span style={styles.alertIcon}>⚠️</span>
            <div>
              <strong style={styles.alertTitle}>Próximos a vencer</strong>
              <div style={styles.alertList}>
                {alerts.map(p => (
                  <span key={p.id} style={styles.alertChip}>
                    {p.emoji} {p.name} — <ExpiryBadge days={daysUntilExpiry(p.expiryDate)} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>{editingId ? "Editar producto" : "Nuevo producto"}</h2>
            <div style={styles.formGrid}>
              <div style={styles.formField}>
                <label style={styles.label}>Emoji</label>
                <select style={styles.input} value={form.emoji} onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))}>
                  {EMOJIS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div style={{ ...styles.formField, gridColumn: "span 2" }}>
                <label style={styles.label}>Nombre *</label>
                <input style={styles.input} placeholder="Ej: Arroz" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div style={styles.formField}>
                <label style={styles.label}>Cantidad</label>
                <input style={styles.input} type="number" min="0" step="0.1" value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: parseFloat(e.target.value) || 0 }))} />
              </div>
              <div style={styles.formField}>
                <label style={styles.label}>Unidad</label>
                <select style={styles.input} value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))}>
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div style={styles.formField}>
                <label style={styles.label}>Categoría</label>
                <select style={styles.input} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div style={styles.formField}>
                <label style={styles.label}>Vence *</label>
                <input style={styles.input} type="date" value={form.expiryDate} onChange={e => setForm(f => ({ ...f, expiryDate: e.target.value }))} />
              </div>
            </div>
            <button style={styles.saveBtn} onClick={handleSubmit}>
              {editingId ? "Guardar cambios" : "Añadir producto"}
            </button>
          </div>
        )}

        {/* Search bar */}
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            style={styles.searchInput}
            placeholder="Buscar producto o categoría..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button style={styles.searchClear} onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Filters */}
        <div style={styles.controls}>
          <div style={styles.filterRow}>
            {categories.map(c => (
              <button key={c} style={{ ...styles.filterBtn, ...(filter === c ? styles.filterBtnActive : {}) }} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
          <select style={styles.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="expiry">Ordenar: Vencimiento</option>
            <option value="name">Ordenar: Nombre</option>
            <option value="category">Ordenar: Categoría</option>
          </select>
        </div>

        {/* Product grid */}
        <div style={styles.grid}>
          {sorted.length === 0 && (
            <div style={styles.empty}>
              {search ? `No se encontró "${search}"` : "No hay productos en esta categoría"}
            </div>
          )}
          {sorted.map(p => {
            const days = daysUntilExpiry(p.expiryDate);
            const isUrgent = days <= 3;
            return (
              <div key={p.id} style={{ ...styles.card, ...(isUrgent ? styles.cardUrgent : {}) }}>
                <div style={styles.cardTop}>
                  <span style={styles.productEmoji}>{p.emoji}</span>
                  <div style={styles.cardActions}>
                    <button style={styles.iconBtn} onClick={() => handleEdit(p)} title="Editar">✏️</button>
                    <button style={styles.iconBtn} onClick={() => handleDelete(p.id)} title="Eliminar">🗑️</button>
                  </div>
                </div>
                <h3 style={styles.productName}>{p.name}</h3>
                <p style={styles.productCategory}>{p.category}</p>
                <div style={styles.cardBottom}>
                  <span style={styles.qty}>{p.quantity} {p.unit}</span>
                  <ExpiryBadge days={days} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    background: "#fdf6ec",
    position: "relative",
    overflowX: "hidden",
  },
  bg: {
    position: "fixed", inset: 0, zIndex: 0,
    background: "radial-gradient(ellipse at 20% 10%, #f5e6c8 0%, transparent 60%), radial-gradient(ellipse at 80% 90%, #e8d5b0 0%, transparent 55%)",
    pointerEvents: "none",
  },
  header: {
    position: "sticky", top: 0, zIndex: 10,
    background: "rgba(253,246,236,0.92)",
    backdropFilter: "blur(12px)",
    borderBottom: "2px solid #d4a96a",
    padding: "0 24px",
  },
  headerInner: {
    maxWidth: 860, margin: "0 auto",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 0",
  },
  title: {
    margin: 0, fontSize: 28, fontWeight: 700,
    color: "#3d2b1f", letterSpacing: "-0.5px",
    fontFamily: "'Georgia', serif",
  },
  subtitle: {
    margin: "2px 0 0", fontSize: 13, color: "#8c6a3f",
  },
  addBtn: {
    background: "#3d2b1f", color: "#fdf6ec",
    border: "none", borderRadius: 8,
    padding: "10px 20px", fontSize: 14,
    fontFamily: "inherit", cursor: "pointer",
    fontWeight: 600, letterSpacing: "0.3px",
    transition: "opacity 0.15s",
  },
  main: {
    maxWidth: 860, margin: "0 auto",
    padding: "24px 16px 48px",
    position: "relative", zIndex: 1,
  },
  alertBanner: {
    background: "#fff8e8",
    border: "1.5px solid #e6b84a",
    borderRadius: 12, padding: "14px 18px",
    display: "flex", gap: 12, alignItems: "flex-start",
    marginBottom: 20,
  },
  alertIcon: { fontSize: 20, flexShrink: 0, marginTop: 1 },
  alertTitle: { display: "block", fontSize: 14, color: "#7a5c1e", marginBottom: 6 },
  alertList: { display: "flex", flexWrap: "wrap", gap: 8 },
  alertChip: {
    background: "#fff", border: "1px solid #e6b84a",
    borderRadius: 20, padding: "3px 10px",
    fontSize: 13, color: "#3d2b1f",
    display: "flex", alignItems: "center", gap: 4,
  },
  formCard: {
    background: "#fff",
    border: "1.5px solid #d4a96a",
    borderRadius: 14, padding: "20px 22px",
    marginBottom: 20,
    boxShadow: "0 4px 20px rgba(61,43,31,0.07)",
  },
  formTitle: { margin: "0 0 16px", fontSize: 17, color: "#3d2b1f", fontFamily: "inherit" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "80px 1fr 1fr",
    gap: 12, marginBottom: 16,
  },
  formField: { display: "flex", flexDirection: "column", gap: 4 },
  label: { fontSize: 12, color: "#8c6a3f", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" },
  input: {
    border: "1.5px solid #d4a96a",
    borderRadius: 7, padding: "8px 10px",
    fontSize: 14, color: "#3d2b1f",
    background: "#fdf6ec",
    fontFamily: "inherit",
    outline: "none",
  },
  saveBtn: {
    background: "#c67c2a", color: "#fff",
    border: "none", borderRadius: 8,
    padding: "11px 24px", fontSize: 14,
    fontFamily: "inherit", cursor: "pointer",
    fontWeight: 600,
  },
  controls: {
    display: "flex", gap: 12,
    alignItems: "center", flexWrap: "wrap",
    marginBottom: 18,
  },
  filterRow: { display: "flex", gap: 6, flexWrap: "wrap", flex: 1 },
  filterBtn: {
    background: "transparent",
    border: "1.5px solid #d4a96a",
    borderRadius: 20, padding: "5px 13px",
    fontSize: 13, color: "#8c6a3f",
    fontFamily: "inherit", cursor: "pointer",
    transition: "all 0.15s",
  },
  filterBtnActive: {
    background: "#3d2b1f", color: "#fdf6ec",
    borderColor: "#3d2b1f",
  },
  sortSelect: {
    border: "1.5px solid #d4a96a",
    borderRadius: 8, padding: "6px 10px",
    fontSize: 13, color: "#3d2b1f",
    background: "#fdf6ec", fontFamily: "inherit",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: 14,
  },
  empty: {
    gridColumn: "1/-1", textAlign: "center",
    color: "#a07a4e", padding: "40px 0", fontSize: 15,
  },
  card: {
    background: "#fff",
    border: "1.5px solid #e0c89a",
    borderRadius: 14, padding: "16px",
    display: "flex", flexDirection: "column", gap: 4,
    boxShadow: "0 2px 12px rgba(61,43,31,0.05)",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  cardUrgent: {
    borderColor: "#e6834a",
    background: "#fff9f5",
    boxShadow: "0 2px 12px rgba(230,131,74,0.12)",
  },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 },
  productEmoji: { fontSize: 28, lineHeight: 1 },
  cardActions: { display: "flex", gap: 4 },
  iconBtn: {
    background: "transparent", border: "none",
    cursor: "pointer", fontSize: 14, padding: "2px 4px",
    borderRadius: 4, opacity: 0.6,
    transition: "opacity 0.15s",
  },
  productName: { margin: 0, fontSize: 15, fontWeight: 700, color: "#3d2b1f", fontFamily: "inherit" },
  productCategory: { margin: 0, fontSize: 12, color: "#a07a4e", textTransform: "uppercase", letterSpacing: "0.4px" },
  cardBottom: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  qty: { fontSize: 14, fontWeight: 600, color: "#5a3e28" },
  searchWrap: {
    display: "flex", alignItems: "center", gap: 8,
    background: "#fff", border: "1.5px solid #d4a96a",
    borderRadius: 10, padding: "8px 14px",
    marginBottom: 14,
    boxShadow: "0 2px 8px rgba(61,43,31,0.05)",
  },
  searchIcon: { fontSize: 15, opacity: 0.6, flexShrink: 0 },
  searchInput: {
    flex: 1, border: "none", outline: "none",
    fontSize: 14, color: "#3d2b1f",
    background: "transparent", fontFamily: "inherit",
  },
  searchClear: {
    background: "transparent", border: "none",
    cursor: "pointer", color: "#a07a4e",
    fontSize: 13, padding: "0 2px", flexShrink: 0,
  },
  badge: {
    expired: { background: "#3d2b1f", color: "#fff", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
    today: { background: "#c62828", color: "#fff", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
    critical: { background: "#e6834a", color: "#fff", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
    warning: { background: "#e6b84a", color: "#3d2b1f", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
    ok: { background: "#e8f5e9", color: "#2e7d32", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 },
  },
};
