import { useState } from "react";
import { codingTopics } from "../data/index.js";

const Coding = () => {
  const [openTopic, setOpenTopic] = useState(codingTopics[0].title);

  return (
    <section className="content-panel">
      <div className="section-heading">
        <p className="eyebrow">DSA tracker</p>
        <h2>Coding Preparation</h2>
      </div>
      <div className="topic-table">
        {codingTopics.map((topic) => {
          const progress = Math.round((topic.solved / topic.total) * 100);
          return (
            <button
              className={`topic-row card-button ${openTopic === topic.title ? "expanded" : ""}`}
              key={topic.title}
              onClick={() => setOpenTopic(openTopic === topic.title ? "" : topic.title)}
              type="button"
            >
              <div>
                <h3>{topic.title}</h3>
                <p>
                  {topic.solved} of {topic.total} problems solved - {topic.difficulty}
                </p>
              </div>
              <div className="topic-progress">
                <div className="meter">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <strong>{topic.status}</strong>
              </div>
              {openTopic === topic.title && (
                <div className="expanded-detail">
                  <div className="coding-detail-grid">
                    <div>
                      <strong>Key concepts</strong>
                      <ul>
                        {topic.concepts.map((concept) => (
                          <li key={concept}>{concept}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong>Practice problems</strong>
                      <ul>
                        {topic.practice.map((problem) => (
                          <li key={problem}>{problem}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="interview-focus">
                    <strong>Interview focus</strong>
                    <p>{topic.interviewFocus}</p>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Coding;
