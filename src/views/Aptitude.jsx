import { useState } from "react";
import { aptitudeQuestions } from "../data/index.js";

const Aptitude = () => {
  const [openQuestion, setOpenQuestion] = useState(aptitudeQuestions[0].question);

  return (
    <section className="content-panel">
      <div className="section-heading">
        <p className="eyebrow">Timed quizzes</p>
        <h2>Aptitude Practice</h2>
      </div>
      <div className="question-list">
        {aptitudeQuestions.map((item) => (
          <button
            className={`question-card card-button ${openQuestion === item.question ? "expanded" : ""}`}
            key={item.question}
            onClick={() => setOpenQuestion(openQuestion === item.question ? "" : item.question)}
            type="button"
          >
            <div>
              <span className="tag">{item.topic}</span>
              <span className="level">{item.level}</span>
            </div>
            <h3>{item.question}</h3>
            {openQuestion === item.question ? (
              <p>
                <strong>Answer:</strong> {item.answer}
              </p>
            ) : (
              <p>Click to reveal the answer.</p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Aptitude;
