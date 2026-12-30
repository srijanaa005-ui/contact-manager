import React from "react";

export default class ContactAuditPanel extends React.Component {
  render() {
    const { totalCount, favoriteCount, editingId } = this.props;
    return (
      <div className="audit-panel">
        <strong style={{ color: "#e2e8f0" }}>
          Live Audit Panel (Class Component)
        </strong>
        <div className="audit-stats">
          <div className="stat-box">
            <strong>{totalCount}</strong>
            <span>Total Contacts</span>
          </div>
          <div className="stat-box">
            <strong>{favoriteCount}</strong>
            <span>Favorites</span>
          </div>
          <div className="stat-box">
            <strong>{editingId ? "Edit" : "Add"}</strong>
            <span>Current Mode</span>
          </div>
        </div>
      </div>
    );
  }
}