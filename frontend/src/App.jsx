import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ContactCard from "./components/ContactCard";
import ContactForm from "./components/ContactForm";
import ContactModal from "./components/ContactModal";
import SearchBar from "./components/SearchBar";

const API = import.meta.env.VITE_API_URL || "/api";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editContact, setEditContact] = useState(null);
  const [viewContact, setViewContact] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [submitting, setSubmitting] = useState(false);

  const fetchContacts = useCallback(async (q = "") => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API}/contacts`, {
        params: q ? { search: q } : {},
      });
      setContacts(data.data);
    } catch {
      toast.error("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => fetchContacts(search), 300);
    return () => clearTimeout(delay);
  }, [search, fetchContacts]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editContact) {
        await axios.put(`${API}/contacts/${editContact._id}`, formData);
        toast.success("Contact updated!");
      } else {
        await axios.post(`${API}/contacts`, formData);
        toast.success("Contact added!");
      }
      setShowForm(false);
      setEditContact(null);
      fetchContacts(search);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this contact?")) return;
    try {
      await axios.delete(`${API}/contacts/${id}`);
      toast.success("Contact deleted");
      setViewContact(null);
      fetchContacts(search);
    } catch {
      toast.error("Failed to delete contact");
    }
  };

  // ✅ FIXED: updates the contacts array so card re-renders instantly
  const handleToggleFavorite = async (id) => {
    try {
      const { data } = await axios.patch(`${API}/contacts/${id}/favorite`);
      const updated = data.data;

      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...updated } : c))
      );

      if (viewContact?._id === id) {
        setViewContact({ ...updated });
      }

      toast.success(updated.favorite ? "⭐ Added to favorites!" : "Removed from favorites");
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  const handleEdit = (contact) => {
    setEditContact(contact);
    setViewContact(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditContact(null);
  };

  const displayed = filter === "favorites"
    ? contacts.filter((c) => c.favorite)
    : contacts;

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#7c6af5" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="9" cy="7" r="4" stroke="#7c6af5" strokeWidth="2"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={styles.logoText}>ContactVault</span>
          </div>
          <button
            style={styles.addBtn}
            onClick={() => { setEditContact(null); setShowForm(true); }}
            onMouseEnter={e => e.currentTarget.style.background = "#8f7ff7"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--accent)"}
          >
            <span style={{ fontSize: "18px", lineHeight: 1 }}>+</span>
            <span>Add Contact</span>
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {/* Controls */}
        <div style={styles.controls}>
          <SearchBar value={search} onChange={setSearch} />
          <div style={styles.filterTabs}>
            {[
              { key: "all", label: "👥 All" },
              { key: "favorites", label: "⭐ Favorites" },
            ].map(({ key, label }) => (
              <button
                key={key}
                style={{ ...styles.filterTab, ...(filter === key ? styles.filterTabActive : {}) }}
                onClick={() => setFilter(key)}
              >
                {label}
                {key === "favorites" && (
                  <span style={styles.favCount}>
                    {contacts.filter(c => c.favorite).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={styles.stats}>
          <span style={styles.statsText}>
            {loading ? "Loading..." : `${displayed.length} contact${displayed.length !== 1 ? "s" : ""}${filter === "favorites" ? " in favorites" : ""}`}
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={styles.center}>
            <div style={styles.spinner} />
          </div>
        ) : displayed.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>
              {filter === "favorites" ? "⭐" : "👤"}
            </div>
            <p style={styles.emptyTitle}>
              {filter === "favorites"
                ? "No favorites yet"
                : search ? "No contacts found" : "No contacts yet"}
            </p>
            <p style={styles.emptySubtitle}>
              {filter === "favorites"
                ? "Click the ☆ star on any contact card to add it here"
                : !search ? "Click 'Add Contact' to get started" : ""}
            </p>
          </div>
        ) : (
          <div style={styles.grid}>
            {displayed.map((contact, i) => (
              <div key={contact._id} style={{ animationDelay: `${i * 0.05}s` }} className="animate-fadeInUp">
                <ContactCard
                  contact={contact}
                  onView={() => setViewContact(contact)}
                  onEdit={() => handleEdit(contact)}
                  onDelete={() => handleDelete(contact._id)}
                  onToggleFavorite={() => handleToggleFavorite(contact._id)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <ContactForm
          contact={editContact}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          submitting={submitting}
        />
      )}

      {viewContact && (
        <ContactModal
          contact={viewContact}
          onClose={() => setViewContact(null)}
          onEdit={() => handleEdit(viewContact)}
          onDelete={() => handleDelete(viewContact._id)}
          onToggleFavorite={() => handleToggleFavorite(viewContact._id)}
        />
      )}
    </div>
  );
}

const styles = {
  app: { minHeight: "100vh" },
  header: {
    position: "sticky", top: 0, zIndex: 100,
    background: "rgba(13,13,26,0.85)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border)",
    padding: "0 24px",
  },
  headerInner: {
    maxWidth: "1200px", margin: "0 auto",
    display: "flex", alignItems: "center",
    justifyContent: "space-between", height: "64px",
  },
  logo: { display: "flex", alignItems: "center", gap: "10px" },
  logoIcon: {
    width: "38px", height: "38px",
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  logoText: {
    fontFamily: "var(--font-display)",
    fontSize: "20px", fontWeight: 700,
    color: "var(--text-primary)", letterSpacing: "-0.5px",
  },
  addBtn: {
    display: "flex", alignItems: "center", gap: "8px",
    background: "var(--accent)", color: "#fff",
    padding: "9px 18px", borderRadius: "10px",
    fontSize: "14px", fontWeight: 500,
    transition: "var(--transition)",
    boxShadow: "0 4px 15px rgba(124,106,245,0.3)",
  },
  main: { maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" },
  controls: {
    display: "flex", gap: "12px",
    flexWrap: "wrap", alignItems: "center",
    marginBottom: "16px",
  },
  filterTabs: {
    display: "flex", gap: "6px",
    background: "var(--bg-card)", padding: "4px",
    borderRadius: "10px", border: "1px solid var(--border)",
  },
  filterTab: {
    display: "flex", alignItems: "center", gap: "6px",
    padding: "7px 16px", borderRadius: "7px",
    fontSize: "13px", fontWeight: 500,
    color: "var(--text-secondary)", background: "transparent",
  },
  filterTabActive: {
    background: "var(--accent)", color: "#fff",
    boxShadow: "0 2px 8px rgba(124,106,245,0.3)",
  },
  favCount: {
    background: "rgba(255,255,255,0.2)",
    borderRadius: "20px", padding: "1px 7px",
    fontSize: "11px", fontWeight: 700,
  },
  stats: { marginBottom: "20px" },
  statsText: { fontSize: "13px", color: "var(--text-muted)" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "16px",
  },
  center: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "300px" },
  spinner: {
    width: "36px", height: "36px",
    border: "3px solid var(--border)",
    borderTopColor: "var(--accent)", borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  empty: {
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    minHeight: "300px", gap: "12px",
  },
  emptyIcon: { fontSize: "48px" },
  emptyTitle: { fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 600 },
  emptySubtitle: { fontSize: "14px", color: "var(--text-muted)", textAlign: "center" },
};