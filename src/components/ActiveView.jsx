import Dashboard from "../views/Dashboard.jsx";
import Aptitude from "../views/Aptitude.jsx";
import Coding from "../views/Coding.jsx";
import Companies from "../views/Companies.jsx";
import Studies from "../views/Studies.jsx";
import Resume from "../views/Resume.jsx";
import Interview from "../views/Interview.jsx";

const ActiveView = ({ activeSection, setActiveSection }) => {
  if (activeSection === "Aptitude") return <Aptitude />;
  if (activeSection === "Coding") return <Coding />;
  if (activeSection === "Companies") return <Companies />;
  if (activeSection === "Studies") return <Studies />;
  if (activeSection === "Resume") return <Resume />;
  if (activeSection === "Interview") return <Interview />;
  return <Dashboard setActiveSection={setActiveSection} />;
};

export default ActiveView;
