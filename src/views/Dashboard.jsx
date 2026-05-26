import { useMemo } from "react";
import ProgressRing from "../components/ProgressRing.jsx";
import { activity, modules, quickActions, skillScores, weeklyPlan } from "../data/index.js";

const actionRoutes = {
  "Start Mock Test": "Aptitude",
  "Solve DSA Set": "Coding",
  "Practice Interview": "Interview",
  "Open Studies": "Studies",
  "Build Resume": "Resume",
};

const moduleRoutes = {
  aptitude: "Aptitude",
  coding: "Coding",
  interview: "Interview",
  company: "Companies",
};

const Dashboard = ({ setActiveSection }) => {
  const average = useMemo(
    () => Math.round(modules.reduce((sum, item) => sum + item.progress, 0) / modules.length),
    []
  );

  return (
    <section className="view-grid">
      <div className="hero-panel command-panel">
        <div>
          <p className="eyebrow">Today's readiness</p>
          <h2>Focus your preparation from one clear dashboard.</h2>
          <p>
            Track aptitude, coding, interview practice, company modules, and weak topics in a
            single responsive React interface.
          </p>
          <div className="hero-actions">
            {quickActions.map((action) => (
              <button
                type="button"
                key={action.title}
                onClick={() => setActiveSection(actionRoutes[action.title])}
              >
                <span>{action.code}</span>
                <strong>{action.title}</strong>
                <small>{action.detail}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="readiness-card">
          <ProgressRing value={average} color="#2563eb" />
          <h3>Placement Readiness</h3>
          <p>Recommended next: DBMS joins, graph traversal, and one timed aptitude test.</p>
        </div>
      </div>

      <div className="module-grid">
        {modules.map((module) => (
          <button
            className="module-card card-button"
            key={module.id}
            onClick={() => setActiveSection(moduleRoutes[module.id])}
            type="button"
          >
            <div className="module-card-header">
              <h3>{module.title}</h3>
              <ProgressRing value={module.progress} color={module.accent} />
            </div>
            <p>{module.summary}</p>
            <div className="meter" aria-label={`${module.title} progress`}>
              <span style={{ width: `${module.progress}%`, background: module.accent }} />
            </div>
            <strong>{module.stats}</strong>
            <small className="open-hint">Open module</small>
          </button>
        ))}
      </div>

      <div className="activity-grid">
        {activity.map((item) => (
          <article className="stat-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>{item.note}</small>
          </article>
        ))}
      </div>

      <div className="insight-layout">
        <article className="analytics-panel">
          <div className="section-heading">
            <p className="eyebrow">Skill analytics</p>
            <h2>Performance by topic</h2>
          </div>
          <div className="skill-list">
            {skillScores.map((item) => (
              <div className="skill-row" key={item.skill}>
                <div>
                  <strong>{item.skill}</strong>
                  <span>{item.score}%</span>
                </div>
                <div className="meter">
                  <span style={{ width: `${item.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="plan-panel">
          <div className="section-heading">
            <p className="eyebrow">Weekly plan</p>
            <h2>Study schedule</h2>
          </div>
          <div className="timeline">
            {weeklyPlan.map((item) => (
              <div className={`timeline-item ${item.status.toLowerCase()}`} key={item.day}>
                <span>{item.day}</span>
                <div>
                  <strong>{item.task}</strong>
                  <small>{item.status}</small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default Dashboard;
