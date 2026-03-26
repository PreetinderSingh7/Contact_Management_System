function getInitials(name) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}
const COLORS = [["#7c6af5","#9d8ff7"],["#6ee7b7","#34d399"],["#f472b6","#ec4899"],["#fbbf24","#f59e0b"],["#60a5fa","#3b82f6"]];
function getColor(name) { return COLORS[name.charCodeAt(0) % COLORS.length]; }

export default function ContactModal({ contact, onClose, onEdit, onDelete, onToggleFavorite }) {
  const [c1, c2] = getColor(contact.name);

  const fields = [
    { icon: "✉", label: "Email", value: contact.email },
    { icon: "📞", label: "Phone", value: contact.phone },
    { icon: "🏢", label: "Company", value: contact.company },
    { icon: "📍", label: "Address", value: contact.address },
    { icon: "📝", label: "Notes", value: contact.notes },
  ].filter((f) => f.value);

  const added = new Date(contact.createdAt).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()} className="animate-scaleIn">
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
        <div style={styles.hero}>
          <div style={{ ...styles.avatar, background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
            {getInitials(contact.name)}
          </div>
          <h2 style={styles.name}>{contact.name}</h2>
          {contact.company && <p style={styles.company}>{contact.company}</p>}
          <p style={styles.date}>Added {added}</p>
        </div>
        <div style={styles.fields}>
          {fields.map(({ icon, label, value }) => (
            <div key={label} style={styles.field}>
              <span style={styles.fieldIcon}>{icon}</span>
              <div>
                <p style={styles.fieldLabel}>{label}</p>
                <p style={styles.fieldValue}>{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.actions}>
          <button style={styles.favBtn} onClick={onToggleFavorite}>
            {contact.favorite ? "⭐ Unfavorite" : "☆ Favorite"}
          </button>
          <button style={styles.editBtn} onClick={onEdit}>✏ Edit</button>
          <button style={styles.deleteBtn} onClick={onDelete}>🗑 Delete</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(8px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 200, padding: "20px",
    animation: "fadeIn 0.2s ease",
  },
  modal: {
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    width: "100%", maxWidth: "420px",
    maxHeight: "90vh", overflowY: "auto",
    boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
    position: "relative",
  },
  closeBtn: {
    position: "absolute", top: "14px", right: "14px",
    background: "var(--bg-secondary)", border: "1px solid var(--border)",
    color: "var(--text-secondary)", width: "30px", height: "30px",
    borderRadius: "8px", fontSize: "12px", zIndex: 1,
  },
  hero: {
    display: "flex", flexDirection: "column", alignItems: "center",
    padding: "32px 24px 20px", gap: "6px",
    borderBottom: "1px solid var(--border)",
  },
  avatar: {
    width: "72px", height: "72px", borderRadius: "20px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "24px", fontWeight: 800, fontFamily: "var(--font-display)",
    color: "#fff", marginBottom: "8px",
  },
  name: { fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, textAlign: "center" },
  company: { fontSize: "14px", color: "var(--accent-light)", fontWeight: 500 },
  date: { fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" },
  fields: { padding: "16px 24px", display: "flex", flexDirection: "column", gap: "12px" },
  field: { display: "flex", gap: "12px", alignItems: "flex-start" },
  fieldIcon: { fontSize: "16px", marginTop: "2px", flexShrink: 0 },
  fieldLabel: { fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" },
  fieldValue: { fontSize: "14px", color: "var(--text-primary)" },
  actions: {
    display: "flex", gap: "8px",
    padding: "16px 24px 24px", borderTop: "1px solid var(--border)",
  },
  favBtn: {
    flex: 1, padding: "9px 12px", borderRadius: "9px",
    background: "rgba(251,191,36,0.1)", color: "#fbbf24",
    border: "1px solid rgba(251,191,36,0.2)",
    fontSize: "13px", fontWeight: 500,
  },
  editBtn: {
    flex: 1, padding: "9px 12px", borderRadius: "9px",
    background: "var(--accent-glow)", color: "var(--accent-light)",
    border: "1px solid rgba(124,106,245,0.2)",
    fontSize: "13px", fontWeight: 500,
  },
  deleteBtn: {
    flex: 1, padding: "9px 12px", borderRadius: "9px",
    background: "rgba(252,165,165,0.08)", color: "var(--accent-red)",
    border: "1px solid rgba(252,165,165,0.2)",
    fontSize: "13px", fontWeight: 500,
  },
};