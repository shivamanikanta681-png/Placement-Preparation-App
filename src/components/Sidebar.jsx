import { useState } from "react";

const Sidebar = ({ activeSection, navItems, setActiveSection }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <aside className="sidebar">
      <div className="brand">
        <span>PP</span>
        <div>
          <strong>PrepPath</strong>
          <small>Placement tracker</small>
        </div>
      </div>

      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            className={activeSection === item ? "active" : ""}
            key={item}
            onClick={() => setActiveSection(item)}
            type="button"
          >
            <span>{item.slice(0, 2).toUpperCase()}</span>
            {item}
          </button>
        ))}
      </nav>

      <form className="login-panel">
        <h2>Student Login</h2>
        <label>
          Email
          <input defaultValue="student@college.edu" type="email" />
        </label>
        <label>
          Password
          <input defaultValue="placement" type="password" />
        </label>
        <button type="button" onClick={() => setIsLoggedIn(true)}>
          Continue
        </button>
        {isLoggedIn && <p className="login-success">Welcome back. Your dashboard is ready.</p>}
      </form>
    </aside>
  );
};

export default Sidebar;
