"use client";

import { useMemo, useState, type ReactNode } from "react";

type Patient = { name: string; time: string; type: string; status: "Ready" | "In review" | "Waiting"; initials: string; tone: string };

const patients: Patient[] = [
  { name: "Maya Thompson", time: "9:00 AM", type: "New patient", status: "Ready", initials: "MT", tone: "lavender" },
  { name: "Ethan Williams", time: "9:30 AM", type: "Routine cleaning", status: "In review", initials: "EW", tone: "sky" },
  { name: "Sophia Patel", time: "10:15 AM", type: "New patient", status: "Waiting", initials: "SP", tone: "peach" },
  { name: "Noah Garcia", time: "11:00 AM", type: "Follow-up", status: "Waiting", initials: "NG", tone: "mint" },
];

const steps = ["Welcome", "About you", "Health history", "Your visit", "Review"];

function Icon({ children }: { children: ReactNode }) {
  return <span aria-hidden="true" className="icon">{children}</span>;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [intakeOpen, setIntakeOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState("");
  const filteredPatients = useMemo(() => patients.filter((patient) => patient.name.toLowerCase().includes(search.toLowerCase())), [search]);

  const resetIntake = () => { setIntakeOpen(false); setStep(0); setSubmitted(false); };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">✦</span><span>lumina<span className="brand-dot">.</span></span></div>
        <div className="clinic-switcher"><span className="clinic-avatar">LC</span><span><strong>Lakeview Dental</strong><small>Downtown clinic</small></span><span className="chevron">⌄</span></div>
        <nav aria-label="Main navigation" className="main-nav">
          {[["Overview", "⌂"], ["Patients", "♧"], ["Appointments", "▣"], ["Forms", "▤"]].map(([label, icon]) => <button key={label} className={activeTab === label ? "nav-item active" : "nav-item"} onClick={() => setActiveTab(label)}><Icon>{icon}</Icon>{label}{label === "Patients" && <span className="nav-count">24</span>}</button>)}
        </nav>
        <div className="sidebar-bottom"><button className="nav-item"><Icon>⚙</Icon>Settings</button><div className="user-card"><span className="user-avatar">JM</span><span><strong>Jordan Miller</strong><small>Front desk</small></span><span className="more">•••</span></div></div>
      </aside>

      <section className="workspace">
        <header className="topbar"><div className="mobile-brand"><span className="brand-mark">✦</span>lumina<span className="brand-dot">.</span></div><div className="breadcrumb"><span>Lakeview Dental</span><b>/</b><strong>{activeTab}</strong></div><div className="top-actions"><button className="icon-button" aria-label="Help">?</button><button className="icon-button notification" aria-label="Notifications">♢<i /></button><button className="mobile-menu" aria-label="Open menu">☰</button></div></header>
        <div className="content">
          <div className="page-intro"><div><p className="eyebrow">Tuesday, October 24, 2024</p><h1>Good morning, Jordan <span className="wave">✦</span></h1><p className="muted">Here’s what’s happening at the clinic today.</p></div><button className="primary-button" onClick={() => setIntakeOpen(true)}><span>＋</span> Start new intake</button></div>
          <div className="stat-grid"><article className="stat-card accent"><div className="stat-icon">♧</div><div><span>Today’s appointments</span><strong>18</strong><small><em>↑ 12%</em> vs. last Tuesday</small></div></article><article className="stat-card"><div className="stat-icon soft-green">✓</div><div><span>Intakes completed</span><strong>12</strong><small><em>67%</em> of today’s patients</small></div></article><article className="stat-card"><div className="stat-icon soft-yellow">◷</div><div><span>Awaiting intake</span><strong>4</strong><small>Next one at <b>10:15 AM</b></small></div></article><article className="stat-card"><div className="stat-icon soft-pink">♡</div><div><span>New patients</span><strong>6</strong><small><em>↑ 2</em> from last week</small></div></article></div>
          <div className="section-heading"><div><h2>Today’s intake queue</h2><p>Keep an eye on patient readiness before their appointment.</p></div><button className="text-button">View all patients <span>→</span></button></div>
          <div className="queue-card"><div className="queue-toolbar"><div className="search-wrap"><Icon>⌕</Icon><label className="sr-only" htmlFor="patient-search">Search patients</label><input id="patient-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search patients" /></div><button className="filter-button">Today <span>⌄</span></button></div><div className="patient-list">{filteredPatients.map((patient) => <article className="patient-row" key={patient.name}><div className={`patient-initials ${patient.tone}`}>{patient.initials}</div><div className="patient-name"><strong>{patient.name}</strong><span>{patient.type}</span></div><div className="appointment-time"><strong>{patient.time}</strong><span>Today</span></div><div className={`status ${patient.status.toLowerCase().replace(" ", "-")}`}><i />{patient.status}</div><button className="row-action" aria-label={`Open ${patient.name}`}>→</button></article>)}{filteredPatients.length === 0 && <div className="empty-state"><span>⌕</span><strong>No patients found</strong><p>Try a different search.</p></div>}</div></div>
          <div className="bottom-grid"><article className="insight-card"><div className="card-heading"><div><p className="eyebrow">Patient experience</p><h2>Intake completion</h2></div><button className="more-button" aria-label="More options">•••</button></div><div className="completion"><div className="donut"><span>67<small>%</small></span></div><div className="legend"><span><i className="dot teal" />Completed <b>12</b></span><span><i className="dot yellow" />In progress <b>2</b></span><span><i className="dot pale" />Not started <b>4</b></span></div></div><p className="card-note"><span>✦</span> You’re ahead of last Tuesday by <b>2 intakes</b>.</p></article><article className="insight-card upcoming"><div className="card-heading"><div><p className="eyebrow">Coming up next</p><h2>Appointments</h2></div><button className="more-button" aria-label="More options">•••</button></div><div className="next-patient"><div className="patient-initials sky">SP</div><div><strong>Sophia Patel</strong><span>New patient · Comprehensive exam</span></div><time>10:15 AM</time></div><div className="next-patient"><div className="patient-initials mint">NG</div><div><strong>Noah Garcia</strong><span>Follow-up · Whitening consult</span></div><time>11:00 AM</time></div><button className="outline-button" onClick={() => setIntakeOpen(true)}>Open appointment calendar <span>→</span></button></article></div>
        </div>
      </section>

      {intakeOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) resetIntake(); }}><section className="intake-modal" role="dialog" aria-modal="true" aria-labelledby="intake-title"><button className="close-button" onClick={resetIntake} aria-label="Close intake">×</button>{!submitted ? <><div className="modal-header"><p className="eyebrow">New patient intake</p><h2 id="intake-title">Let’s get to know you</h2><p>Complete the form together with your patient. It takes about 3 minutes.</p></div><div className="stepper" aria-label="Intake progress">{steps.map((label, index) => <div className={`step ${index <= step ? "current" : ""}`} key={label}><span>{index < step ? "✓" : index + 1}</span><small>{label}</small></div>)}</div><form onSubmit={(event) => { event.preventDefault(); if (step < steps.length - 1) setStep(step + 1); else setSubmitted(true); }}><div className="form-panel">{step === 0 && <div className="welcome-panel"><div className="welcome-icon">✦</div><h3>Welcome to Lakeview Dental</h3><p>We’re glad you’re here. A few quick details will help your care team make your visit comfortable and personal.</p><label className="check-row"><input type="checkbox" required /> I understand and consent to provide my information for today’s visit.</label></div>}{step === 1 && <><h3>Tell us about yourself</h3><div className="form-grid"><label>First name<input required placeholder="e.g. Maya" /></label><label>Last name<input required placeholder="e.g. Thompson" /></label><label>Email address<input required type="email" placeholder="maya@email.com" /></label><label>Phone number<input required type="tel" placeholder="(555) 000-0000" /></label><label className="full">Date of birth<input required type="date" /></label></div></>}{step === 2 && <><h3>Your health history</h3><p className="form-hint">Select any that apply. This helps us provide safer care.</p><div className="choice-grid">{["Heart condition", "Diabetes", "High blood pressure", "Allergies", "Pregnant", "None of these"].map((item) => <label className="choice" key={item}><input type="checkbox" />{item}</label>)}</div><label className="full-label">Current medications<textarea placeholder="List any medications or supplements..." /></label></>}{step === 3 && <><h3>What brings you in?</h3><p className="form-hint">Choose the reason that best describes your visit.</p><div className="choice-grid single">{["Routine checkup and cleaning", "I have a toothache or concern", "Cosmetic consultation", "I’m having an emergency"].map((item) => <label className="choice" key={item}><input name="visit" type="radio" required />{item}</label>)}</div></>}{step === 4 && <><h3>Ready to review</h3><div className="review-box"><span className="review-icon">✓</span><div><strong>Your intake is almost complete.</strong><p>Please review your answers with the patient, then submit to add them to the queue.</p></div></div><label className="check-row"><input type="checkbox" required /> I confirm this information is accurate to the best of my knowledge.</label></>}</div><div className="modal-footer"><button type="button" className="back-button" onClick={() => step === 0 ? resetIntake() : setStep(step - 1)}>{step === 0 ? "Cancel" : "← Back"}</button><button className="primary-button" type="submit">{step === steps.length - 1 ? "Submit intake" : "Continue"}<span>→</span></button></div></form></> : <div className="success-panel"><div className="success-icon">✓</div><p className="eyebrow">Intake submitted</p><h2>All set, Maya!</h2><p>The patient is now marked as ready for their appointment. Their care team has been notified.</p><button className="primary-button" onClick={resetIntake}>Back to dashboard <span>→</span></button></div>}</section></div>}
    </main>
  );
}
