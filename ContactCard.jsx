export default function ContactCard({ contact, onEdit, onDelete, onToggleFavorite }) {
  const initials = contact.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <article className="contact-card">
      <div className="card-top">
        <div className="avatar">{initials || "?"}</div>
        <div className="card-title-wrap">
          <h3>
            {contact.name} {contact.favorite ? "★" : ""}
          </h3>
          <span className="tag">{contact.tag || "General"}</span>
        </div>
      </div>

      <div className="card-info">
        <div>📞 {contact.phone}</div>
        <div>✉️ {contact.email || "No email provided"}</div>
      </div>

      <div className="card-notes">
        {contact.notes || "No meeting notes added yet."}
      </div>

      <div className="card-actions">
        <button
          className="btn btn-sm btn-fav"
          onClick={() => onToggleFavorite(contact.id)}
        >
          {contact.favorite ? "★ Saved" : "☆ Favorite"}
        </button>
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => onEdit(contact)}
        >
          Edit
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(contact.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}