import { useState } from "react";
import { interviewQuestions, recommendations } from "../data/index.js";

const Interview = () => {
  const [selectedRecommendation, setSelectedRecommendation] = useState(recommendations[0]);
  const [selectedQuestion, setSelectedQuestion] = useState(interviewQuestions[0]);

  return (
    <section className="content-panel split-panel">
      <div>
        <div className="section-heading">
          <p className="eyebrow">Personalized next steps</p>
          <h2>Recommendations</h2>
        </div>
        <div className="recommendation-list">
          {recommendations.map((item, index) => (
            <button
              className={`recommendation card-button ${selectedRecommendation === item ? "expanded" : ""}`}
              key={item}
              onClick={() => setSelectedRecommendation(item)}
              type="button"
            >
              <span>{index + 1}</span>
              <p>{item}</p>
            </button>
          ))}
        </div>
        <div className="selected-detail">
          <strong>Opened recommendation</strong>
          <p>{selectedRecommendation}</p>
        </div>
      </div>
      <div className="mock-panel">
        <h3>Mock Interview Checklist</h3>
        <label>
          <input defaultChecked type="checkbox" />
          Explain final-year project clearly
        </label>
        <label>
          <input defaultChecked type="checkbox" />
          Revise OOPs and DBMS
        </label>
        <label>
          <input type="checkbox" />
          Practice HR self-introduction
        </label>
        <label>
          <input type="checkbox" />
          Prepare company-specific questions
        </label>
      </div>
      <div className="question-bank">
        <h3>Interview Question Bank</h3>
        {interviewQuestions.map((question) => (
          <button
            className={selectedQuestion === question ? "question-line active" : "question-line"}
            key={question}
            onClick={() => setSelectedQuestion(question)}
            type="button"
          >
            {question}
          </button>
        ))}
        <div className="selected-detail">
          <strong>Practice response</strong>
          <p>{selectedQuestion}</p>
          <small>Prepare a short answer with problem, approach, result, and learning.</small>
        </div>
      </div>
    </section>
  );
};

export default Interview;
