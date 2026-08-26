"use client";

import { useMemo, useState } from "react";

type ActivityId = "match" | "choose" | "build";
type Activity = {
  id: ActivityId;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
};

const activities: Activity[] = [
  { id: "match", title: "Match it!", subtitle: "Pair words with pictures", icon: "🧩", color: "coral" },
  { id: "choose", title: "Pick the word", subtitle: "Choose the right translation", icon: "🌈", color: "mint" },
  { id: "build", title: "Build a phrase", subtitle: "Put the words in order", icon: "💬", color: "lilac" },
];

const questions = [
  { prompt: "Find the Spanish word for cat", illustration: "🐱", answer: "gato", choices: ["gato", "perro", "sol"] },
  { prompt: "Which word means sun?", illustration: "☀️", answer: "sol", choices: ["luna", "sol", "flor"] },
  { prompt: "Say hello in Spanish", illustration: "👋", answer: "hola", choices: ["gracias", "hola", "adiós"] },
];

export default function Home() {
  const [activeActivity, setActiveActivity] = useState<ActivityId>("match");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [stars, setStars] = useState(12);
  const [streak, setStreak] = useState(3);

  const question = questions[questionIndex];
  const active = useMemo(() => activities.find((item) => item.id === activeActivity) ?? activities[0], [activeActivity]);
  const answeredCorrectly = selected === question.answer;

  function chooseAnswer(choice: string) {
    if (selected) return;
    setSelected(choice);
    if (choice === question.answer) {
      setStars((current) => current + 1);
      setStreak((current) => current + 1);
    }
  }

  function nextQuestion() {
    setQuestionIndex((current) => (current + 1) % questions.length);
    setSelected(null);
  }

  function switchActivity(id: ActivityId) {
    setActiveActivity(id);
    setSelected(null);
  }

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Brightlingo home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>bright<span className="brand-accent">lingo</span></span>
        </a>
        <div className="topbar-actions">
          <div className="streak-chip" aria-label={`${streak} day streak`}><span aria-hidden="true">🔥</span> {streak} day streak</div>
          <button className="avatar-button" type="button" aria-label="Open Sunny's profile">S</button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">TUESDAY, APRIL 16 <span aria-hidden="true">✦</span></p>
          <h1>Ready to make<br /><span>some magic?</span></h1>
          <p className="hero-description">A little practice today makes a big difference tomorrow.</p>
          <div className="hero-progress" aria-label="Today's learning progress">
            <div className="progress-label"><span>Today&apos;s adventure</span><strong>2 of 5 stars</strong></div>
            <div className="progress-track"><span style={{ width: "40%" }} /></div>
          </div>
        </div>
        <div className="hero-art" aria-label="A friendly star character waving" role="img">
          <div className="sunburst" aria-hidden="true" />
          <div className="star-character"><span className="star-face">✦</span><i className="eye eye-left" /><i className="eye eye-right" /><span className="smile">⌣</span></div>
          <span className="spark spark-one" aria-hidden="true">✦</span><span className="spark spark-two" aria-hidden="true">✧</span>
        </div>
      </section>

      <section className="content-grid" aria-label="Learning activities">
        <div className="lesson-column">
          <div className="section-heading"><div><p className="eyebrow">PICK YOUR PATH</p><h2>What feels fun?</h2></div><span className="tiny-note">5 min · no pressure</span></div>
          <div className="activity-list">
            {activities.map((activity) => (
              <button className={`activity-card ${activity.color} ${activeActivity === activity.id ? "is-active" : ""}`} key={activity.id} type="button" onClick={() => switchActivity(activity.id)} aria-pressed={activeActivity === activity.id}>
                <span className="activity-icon" aria-hidden="true">{activity.icon}</span><span className="activity-text"><strong>{activity.title}</strong><small>{activity.subtitle}</small></span><span className="arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>

          <div className="practice-panel" aria-live="polite">
            <div className="practice-header"><div><p className="eyebrow">NOW PLAYING · {active.title.toUpperCase()}</p><h2>{question.prompt}</h2></div><span className="question-count">{questionIndex + 1}/3</span></div>
            <div className="question-stage"><div className="question-illustration" aria-hidden="true">{question.illustration}</div><div className="choice-grid">{question.choices.map((choice) => <button key={choice} type="button" className={`choice ${selected === choice ? (choice === question.answer ? "correct" : "wrong") : ""}`} onClick={() => chooseAnswer(choice)} disabled={Boolean(selected)}>{choice}</button>)}</div></div>
            <div className="feedback-row"><span className={`feedback ${selected ? (answeredCorrectly ? "success" : "try-again") : "hint"}`}>{selected ? (answeredCorrectly ? "Brilliant! You found it." : `Almost! The answer is ${question.answer}.`) : "Tap an answer to begin"}</span>{selected && <button className="next-button" type="button" onClick={nextQuestion}>{answeredCorrectly ? "Next star" : "Try next"} <span aria-hidden="true">→</span></button>}</div>
          </div>
        </div>

        <aside className="side-column" aria-label="Your progress">
          <section className="side-card star-card"><div className="side-card-heading"><span className="mini-icon yellow" aria-hidden="true">✦</span><div><p className="eyebrow">YOUR COLLECTION</p><h3>Star jar</h3></div></div><div className="jar" aria-label={`${stars} stars collected`}><span className="jar-lid" /><div className="jar-stars">{Array.from({ length: 12 }, (_, index) => <span key={index} className={index < Math.min(stars, 12) ? "filled-star" : "empty-star"}>✦</span>)}</div></div><p className="side-caption"><strong>{stars} stars</strong> collected <span aria-hidden="true">·</span> <button type="button" className="text-button">See all</button></p></section>
          <section className="side-card goal-card"><div className="side-card-heading"><span className="mini-icon purple" aria-hidden="true">☼</span><div><p className="eyebrow">WEEKLY GOAL</p><h3>Keep exploring</h3></div></div><div className="goal-ring"><span>3<span>/5</span></span></div><p className="side-caption"><strong>Two more adventures</strong> to reach your goal!</p></section>
          <section className="quote-card"><span className="quote-mark" aria-hidden="true">“</span><p>Every word you learn is a new way to see the world.</p><span className="quote-decoration" aria-hidden="true">✺</span></section>
        </aside>
      </section>
      <footer className="footer"><span>Made for curious minds</span><span aria-hidden="true">✦</span><span>Learn a little. Shine a lot.</span></footer>
    </main>
  );
}
