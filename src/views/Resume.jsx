import { useState } from "react";
import { resumeChecklist, resumeSections, resumeTemplates, resumeMistakes } from "../data/index.js";

const Resume = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(resumeTemplates[0].name);
  const activeTemplate =
    resumeTemplates.find((template) => template.name === selectedTemplate) || resumeTemplates[0];

  return (
    <section className="content-panel">
      <div className="section-heading">
        <p className="eyebrow">Resume preparation</p>
        <h2>Build a Placement-Ready Resume</h2>
        <p>
          Prepare a clean fresher resume with the right sections, strong project points, and
          recruiter-friendly formatting.
        </p>
      </div>

      <div className="resume-layout">
        <article className="resume-builder">
          <h3>Resume Checklist</h3>
          <div className="resume-checklist">
            {resumeChecklist.map((item) => (
              <label key={item}>
                <input type="checkbox" />
                {item}
              </label>
            ))}
          </div>
        </article>

        <article className="template-panel">
          <h3>Resume Templates</h3>
          <div className="template-list">
            {resumeTemplates.map((template) => (
              <button
                className={selectedTemplate === template.name ? "active" : ""}
                key={template.name}
                onClick={() => setSelectedTemplate(template.name)}
                type="button"
              >
                <strong>{template.name}</strong>
                <span>{template.bestFor}</span>
              </button>
            ))}
          </div>
          <div className="template-preview">
            <p className="eyebrow">Selected template</p>
            <h3>{activeTemplate.name}</h3>
            <p>{activeTemplate.layout}</p>
            <div>
              {activeTemplate.sections.map((section) => (
                <span key={section}>{section}</span>
              ))}
            </div>
          </div>
        </article>
      </div>

      <article className="resume-sample">
        <div className="resume-paper">
          <header>
            <h3>{activeTemplate.sample.title}</h3>
            <strong>{activeTemplate.sample.role}</strong>
            <p>{activeTemplate.sample.contact}</p>
          </header>

          <section>
            <h4>Objective</h4>
            <p>{activeTemplate.sample.objective}</p>
          </section>

          <section>
            <h4>Education</h4>
            <p>{activeTemplate.sample.education}</p>
          </section>

          <section>
            <h4>Technical Skills</h4>
            <p>{activeTemplate.sample.skills}</p>
          </section>

          <section>
            <h4>Projects</h4>
            <ul>
              {activeTemplate.sample.projects.map((project) => (
                <li key={project}>{project}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4>Achievements</h4>
            <ul>
              {activeTemplate.sample.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <div className="resume-info-grid">
        {resumeSections.map((section) => (
          <article className="resume-info-card" key={section.title}>
            <h3>{section.title}</h3>
            <p>{section.answer}</p>
            <strong>Example</strong>
            <p>{section.example}</p>
          </article>
        ))}
      </div>

      <article className="mistake-panel">
        <h3>Common Resume Mistakes</h3>
        <div className="mistake-list">
          {resumeMistakes.map((mistake) => (
            <span key={mistake}>{mistake}</span>
          ))}
        </div>
      </article>
    </section>
  );
};

export default Resume;
