import { useState } from "react";
import { companies } from "../data/index.js";
import ProgressRing from "../components/ProgressRing.jsx";

const Companies = () => {
  const [openCompany, setOpenCompany] = useState(companies[0].name);

  return (
    <section className="content-panel">
      <div className="section-heading">
        <p className="eyebrow">Company-wise preparation</p>
        <h2>Placement Modules</h2>
      </div>
      <div className="company-grid">
        {companies.map((company) => (
          <button
            className={`company-card card-button ${openCompany === company.name ? "expanded" : ""}`}
            key={company.name}
            onClick={() => setOpenCompany(openCompany === company.name ? "" : company.name)}
            type="button"
          >
            <div className="company-card-top">
              <h3>{company.name}</h3>
              <ProgressRing value={company.readiness} color="#0f766e" />
            </div>
            <span className="company-status">{company.drive}</span>
            {openCompany === company.name ? (
              <div className="expanded-detail">
                <p>
                  <strong>Pattern:</strong> {company.pattern}
                </p>
                <p>
                  <strong>Eligibility:</strong> {company.eligibility}
                </p>
                <p>
                  <strong>Focus:</strong> {company.focus}
                </p>
                <div className="company-detail-grid">
                  <div>
                    <strong>Selection rounds</strong>
                    <ul>
                      {company.rounds.map((round) => (
                        <li key={round}>{round}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong>Important topics</strong>
                    <ul>
                      {company.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong>Sample questions</strong>
                    <ul>
                      {company.sampleQuestions.map((question) => (
                        <li key={question}>{question}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong>Documents</strong>
                    <ul>
                      {company.documents.map((document) => (
                        <li key={document}>{document}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="company-tip">
                  <strong>Preparation tip</strong>
                  <p>{company.tips}</p>
                </div>
              </div>
            ) : (
              <p>Click to open company pattern, eligibility, and focus topics.</p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Companies;
