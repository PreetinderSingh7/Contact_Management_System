export default function SearchBar({ value, onChange }) {
  return (
    <div style={styles.wrapper}>
      <svg style={styles.icon} width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <input
        style={styles.input}
        type="text"
        placeholder="Search contacts..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button style={styles.clear} onClick={() => onChange("")}>✕</button>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    position: "relative", display: "flex",
    alignItems: "center", flex: 1, minWidth: "200px",
  },
  icon: {
    position: "absolute", left: "12px",
    color: "var(--text-muted)", pointerEvents: "none",
  },
  input: {
    paddingLeft: "38px", paddingRight: "36px",
    height: "40px", fontSize: "14px",
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "10px",
  },
  clear: {
    position: "absolute", right: "10px",
    background: "none", border: "none",
    color: "var(--text-muted)", fontSize: "12px",
    cursor: "pointer", padding: "2px 4px",
  },
};