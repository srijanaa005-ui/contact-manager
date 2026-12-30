import React, { useState } from "react";
import ContactCard from "./ContactCard";
import NotesTextarea from "./NotesTextarea";
import ContactAuditPanel from "./ContactAuditPanel";

const INITIAL_CONTACTS = [
  {
    id: 1,
    name: "Ananya Rao",
    phone: "9845011223",
    email: "ananya@example.com",
    tag: "Mentor",
    notes: "Met at college tech seminar. Discussed React hooks.",
    favorite: true,
  },
  {
    id: 2,
    name: "Rohan Shetty",
    phone: "9900112244",
    email: "rohan@example.com",
    tag: "Client",
    notes: "Interested in freelance web design project.",
    favorite: false,
  },
];

const TAGS = ["All", "Favorites", "Client", "Mentor", "Friend"];

export default function ContactManager() {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    tag: "Friend",
    notes: "",
  });

  const visibleContacts = contacts.filter((c) => {
    const matchesSearch = [c.name, c.phone, c.email, c.notes, c.tag].some((f) =>
      (f || "").toLowerCase().includes(query.toLowerCase())
    );
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Favorites" && c.favorite) ||
      c.tag === activeFilter;

    return matchesSearch && matchesFilter;
  });

  function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    if (editingId !== null) {
      setContacts((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, ...form } : c))
      );
      setEditingId(null);
    } else {
      setContacts((prev) => [
        { id: Date.now(), favorite: false, ...form },
        ...prev,
      ]);
    }
    setForm({ name: "", phone: "", email: "", tag: "Friend", notes: "" });
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm({ name: "", phone: "", email: "", tag: "Friend", notes: "" });
  }

  function handleDelete(id) {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) handleCancelEdit();
  }

  function handleToggleFavorite(id) {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c))
    );
  }

  function startEdit(contact) {
    setEditingId(contact.id);
    setForm({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      tag: contact.tag || "Friend",
      notes: contact.notes || "",
    });
  }

  const favoriteCount = contacts.filter((c) => c.favorite).length;

  return (
    <div>
      <div className="dashboard-grid">
        {/* Left Panel: Form */}
        <section className="panel">
          <h2 className="panel-title">
            {editingId ? "Edit Contact" : "Add New Contact"}
          </h2>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Sinchana K"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="e.g. 9876543210"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="e.g. sinchana@example.com"
              />
            </div>

            <div className="form-group">
              <label>Category Tag</label>
              <select
                value={form.tag}
                onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
              >
                <option value="Friend">Friend</option>
                <option value="Mentor">Mentor</option>
                <option value="Client">Client</option>
              </select>
            </div>

            <NotesTextarea
              value={form.notes}
              onChange={(val) => setForm((f) => ({ ...f, notes: val }))}
            />

            <div className="btn-row">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Contact" : "Add Contact"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Right Panel: Directory */}
        <section className="panel">
          <div className="toolbar">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, email, tag, or notes..."
            />
          </div>

          <div className="filter-pills">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`pill ${activeFilter === tag ? "active" : ""}`}
                onClick={() => setActiveFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          {visibleContacts.length > 0 ? (
            <div className="contacts-grid">
              {visibleContacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={startEdit}
                  onDelete={handleDelete}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No contacts match your current search or filter.
            </div>
          )}

          <ContactAuditPanel
            totalCount={contacts.length}
            favoriteCount={favoriteCount}
            editingId={editingId}
          />
        </section>
      </div>
    </div>
  );
}