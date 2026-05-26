import { useState } from "react";
import { studyTracks, topicAnswers } from "../data/index.js";

const Studies = () => {
  const [openTrack, setOpenTrack] = useState(studyTracks[0].title);
  const activeTrack = studyTracks.find((track) => track.title === openTrack) || studyTracks[0];

  return (
    <section className="content-panel">
      <div className="section-heading">
        <p className="eyebrow">Study materials</p>
        <h2>Programming Languages and Core Topics</h2>
      </div>

      <div className="study-tabs">
        {studyTracks.map((track) => (
          <button
            className={openTrack === track.title ? "active" : ""}
            key={track.title}
            onClick={() => setOpenTrack(track.title)}
            type="button"
          >
            <strong>{track.title}</strong>
            <span>{track.summary}</span>
          </button>
        ))}
      </div>

      <div className="study-grid">
        {activeTrack.items.map((item) => (
          <article className="study-card" key={item.name}>
            <div className="study-card-top">
              <h3>{item.name}</h3>
              <span>{item.level}</span>
            </div>
            <div className="study-columns">
              <div>
                <strong>Topics to study</strong>
                <ul>
                  {item.topics.map((topic) => (
                    <li key={topic}>
                      <strong>{topic}</strong>
                      <span>{topicAnswers[topic] || "This topic is important for placement preparation."}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Practice tasks</strong>
                <ul>
                  {item.practice.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Studies;
