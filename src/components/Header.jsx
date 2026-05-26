const Header = ({ activeSection, navItems, setActiveSection }) => (
  <header className="topbar">
    <div>
      <p className="eyebrow">React JS Project</p>
      <h1>Placement Preparation App</h1>
    </div>
    <div className="mobile-tabs" aria-label="Section navigation">
      {navItems.map((item) => (
        <button
          className={activeSection === item ? "active" : ""}
          key={item}
          onClick={() => setActiveSection(item)}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  </header>
);

export default Header;
