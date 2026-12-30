export default function NotesTextarea({ value, onChange, maxLength = 150 }) {
  return (
    <div className="form-group">
      <label>Meeting Context / Notes</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Where did you meet? Any follow-up notes..."
        rows={3}
        maxLength={maxLength}
      />
      <span className="char-count">
        {value.length}/{maxLength} characters
      </span>
    </div>
  );
}