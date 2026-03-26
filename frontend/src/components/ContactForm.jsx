import { useState, useEffect } from "react";

const EMPTY = { name: "", email: "", phone: "", address: "", company: "", notes: "" };

export default function ContactForm({ contact, onSubmit, onClose, submitting }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name || "",
        email: contact.email || "",
        phone: contact.phone || "",
        address: contact.address || "",
        company: contact.company || "",
        notes: contact.notes || "",
      });
    } else {
      setForm(EMPTY);
    }
  }, [contact]);

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()} className="animate-scaleIn">
        <div style={styles.header}>
          <h2 style={styles.title}>{contact ? "Edit Contact" : "New Contact"}</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <Field label="Full Name *" name="name" value={form.name} onChange={handle} required />
            <Field label="Email *" name="email" type="email" value={form.email} onChange={handle} required />
          </div>
          <div style={styles.row}>
            <Field label="Phone" name="phone" value={form.phone} onChange={handle} />
            <Field label="Company" name="company" value={form.company} onChange={handle} />
          </div>
          <Field label="Address" name="address" value={form.address} onChange={handle} />
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handle}
              placeholder="Any additional notes..."
              rows={3}
              style={{ resize: "vertical" }}
            />
          </div>
          <div style={styles.footer}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={styles.submitBtn} disabled={submitting}>
              {submitting ? "Saving..." : contact ? "Save Changes" : "Add Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text", required }) {
  return (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={label.replace(" *", "")}
      />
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
    width: "100%", maxWidth: "560px",
    maxHeight: "90vh", overflowY: "auto",
    boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
  },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "20px 24px 0",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "20px", fontWeight: 700,
  },
  closeBtn: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    color: "var(--text-secondary)",
    width: "32px", height: "32px",
    borderRadius: "8px", fontSize: "14px",
  },
  form: { padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "14px" },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" },
  footer: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "6px" },
  cancelBtn: {
    padding: "10px 20px", borderRadius: "10px",
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    color: "var(--text-secondary)",
    fontSize: "14px",
  },
  submitBtn: {
    padding: "10px 24px", borderRadius: "10px",
    background: "var(--accent)",
    color: "#fff", fontSize: "14px", fontWeight: 600,
    boxShadow: "0 4px 15px rgba(124,106,245,0.3)",
  },
};