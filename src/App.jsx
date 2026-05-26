import { useState } from "react";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ActiveView from "./components/ActiveView.jsx";

const navItems = [
  "Dashboard",
  "Aptitude",
  "Coding",
  "Companies",
  "Studies",
  "Resume",
  "Interview",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("Dashboard");

  return (
    <div className="app-shell">
      <Sidebar activeSection={activeSection} navItems={navItems} setActiveSection={setActiveSection} />
      <main>
        <Header activeSection={activeSection} navItems={navItems} setActiveSection={setActiveSection} />
        <ActiveView activeSection={activeSection} setActiveSection={setActiveSection} />
      </main>
    </div>
  );
}
