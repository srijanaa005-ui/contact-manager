import ContactManager from "./ContactManager";

export default function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <h1>Contact Management System</h1>
          <p>Context-aware personal directory built with React</p>
        </div>
        <span className="header-badge">24MCA104 • Flipped Classroom Demo</span>
      </header>
      <ContactManager />
    </main>
  );
}
