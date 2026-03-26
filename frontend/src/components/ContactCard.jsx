function getInitials(name) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

const AVATAR_COLORS = [
  ["#7c6af5","#9d8ff7"], ["#6ee7b7","#34d399"],
  ["#f472b6","#ec4899"], ["#fbbf24","#f59e0b"],
  ["#60a5fa","#3b82f6"],
];

function getColor(name) {
  const i = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[i];
}

export default function ContactCard({ contact, onView, onEdit, onDelete, onToggleFavorite }) {
  const [c1, c2] = getColor(contact.name);
  const isFav = contact.favorite;

  return (
    <div
      style={{
        ...styles.card,
        borderColor: isFav ? "rgba(251,191,36,0.35)" : "var(--border)",
        boxShadow: isFav
          ? "0 4px 24px rgba(251,191,36,0.1)"
          : "var(--shadow-card)",
      }}
      onClick={onView}
    >
      {/* Top row: avatar + favorite indicator */}
      <div style={styles.top}>
        <div style={{ ...styles.avatar, background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
          {getInitials(contact.name)}
        </div>
        {isFav && (
          <span style={styles.favBadge}>⭐ Favorite</span>
        )}
      </div>

      {/* Info */}
      <div style={styles.info}>
        <h3 style={styles.name}>{contact.name}</h3>
        {contact.company && <p style={styles.company}>{contact.company}</p>}
        <p style={styles.email}>{contact.email}</p>
        {contact.phone && <p style={styles.phone}>{contact.phone}</p>}
      </div>

      {/* Action buttons — stop click from opening modal */}
      <div style={styles.actions} onClick={(e) => e.stopPropagation()}>
        {/* ✅ PROMINENT FAVORITE BUTTON */}
        <button
          style={{
            ...styles.favBtn,
            background: isFav ? "rgba(251,191,36,0.15)" : "rgba(251,191,36,0.06)",
            color: isFav ? "#fbbf24" : "var(--text-muted)",
            border: isFav
              ? "1.5px solid rgba(251,191,36,0.4)"
              : "1.5px solid rgba(251,191,36,0.15)",
          }}
          onClick={onToggleFavorite}
          title={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          <span style={{ fontSize: "15px" }}>{isFav ? "★" : "☆"}</span>
          <span>{isFav ? "Unfavorite" : "Favorite"}</span>
        </button>

        <button
          style={styles.editBtn}
          onClick={onEdit}
        >
          ✏ Edit
        </button>

        <button
          style={styles.deleteBtn}
          onClick={onDelete}
        >
          🗑
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "20px",
    cursor: "pointer",
    transition: "all 0.25s ease",
    display: "flex", flexDirection: "column", gap: "14px",
  },
  top: {
    display: "flex", justifyContent: "space-between",
    alignItems: "flex-start",
  },
  avatar: {
    width: "48px", height: "48px", borderRadius: "12px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "16px", fontWeight: 700,
    fontFamily: "var(--font-display)",
    color: "#fff", flexShrink: 0,
  },
  favBadge: {
    fontSize: "11px", fontWeight: 600,
    background: "rgba(251,191,36,0.15)",
    color: "#fbbf24",
    border: "1px solid rgba(251,191,36,0.3)",
    padding: "3px 9px", borderRadius: "20px",
    alignSelf: "flex-start",
  },
  info: { display: "flex", flexDirection: "column", gap: "4px" },
  name: {
    fontFamily: "var(--font-display)",
    fontSize: "16px", fontWeight: 700,
    color: "var(--text-primary)", lineHeight: 1.3,
  },
  company: { fontSize: "13px", color: "var(--accent-light)", fontWeight: 500 },
  email: { fontSize: "13px", color: "var(--text-secondary)" },
  phone: { fontSize: "13px", color: "var(--text-muted)" },
  actions: {
    display: "flex", gap: "8px", marginTop: "auto",
  },
  favBtn: {
    flex: 2,
    display: "flex", alignItems: "center", justifyContent: "center",
    gap: "5px",
    padding: "8px 10px", borderRadius: "8px",
    fontSize: "12px", fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  editBtn: {
    flex: 2, padding: "8px", borderRadius: "8px",
    background: "var(--accent-glow)",
    color: "var(--accent-light)",
    border: "1px solid rgba(124,106,245,0.2)",
    fontSize: "13px", fontWeight: 500,
    cursor: "pointer",
  },
  deleteBtn: {
    flex: 1, padding: "8px", borderRadius: "8px",
    background: "rgba(252,165,165,0.08)",
    color: "var(--accent-red)",
    border: "1px solid rgba(252,165,165,0.2)",
    fontSize: "14px",
    cursor: "pointer",
  },
};