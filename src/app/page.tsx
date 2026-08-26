const features = [
  {
    number: "01",
    title: "One clear view",
    description:
      "Bring projects, conversations, and priorities into one calm workspace your whole team can trust.",
  },
  {
    number: "02",
    title: "Momentum, measured",
    description:
      "See what is moving, what is stuck, and where to focus next without another status meeting.",
  },
  {
    number: "03",
    title: "Made for the work",
    description:
      "Flexible enough for your process, opinionated enough to keep the important things simple.",
  },
];

const testimonials = [
  {
    quote:
      "Lattice gave our team the clarity to move faster without adding more process. It became the place work actually happens.",
    name: "Maya Chen",
    role: "VP Product, Northstar",
  },
  {
    quote:
      "We replaced three disconnected tools and got our focus back. The whole team knows what matters this week.",
    name: "Elliot Brooks",
    role: "Co-founder, Fieldwork",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-icon">
      <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Lattice home">
          <span className="wordmark-mark" aria-hidden="true">✳</span>
          lattice
        </a>
        <div className="nav-links">
          <a href="#why-lattice">Why Lattice</a>
          <a href="#stories">Customer stories</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="nav-actions">
          <a className="login-link" href="#login">Log in</a>
          <a className="button button-small button-dark" href="#get-started">Get started <ArrowUpRight /></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />The calmer way to work</p>
          <h1>Make space for<br /><em>better work.</em></h1>
          <p className="hero-description">Lattice brings your team&apos;s work into focus, so you can spend less time managing the work and more time making progress.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#get-started">Start for free <ArrowUpRight /></a>
            <a className="text-link" href="#why-lattice">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <p className="fine-print">No credit card required <span aria-hidden="true">·</span> Set up in 2 minutes</p>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a focused project workspace" role="img">
          <div className="art-sun" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card art-card-main">
            <div className="art-card-top"><span>Today</span><span className="art-menu">•••</span></div>
            <div className="art-progress"><span /></div>
            <div className="art-lines"><i /><i /><i /></div>
          </div>
          <div className="art-card art-card-float"><span className="check">✓</span><span>Ship the good work</span></div>
          <span className="art-star star-one">✦</span><span className="art-star star-two">✳</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Trusted by teams at">
        <p>Trusted by teams building what&apos;s next</p>
        <div className="logo-row"><span>northstar</span><span>FIELDWORK</span><span className="logo-serif">Morrow</span><span>Arc<span className="logo-dot">●</span></span><span className="logo-serif">sunday</span></div>
      </section>

      <section className="why-section section-shell" id="why-lattice">
        <div className="section-intro"><p className="eyebrow"><span className="eyebrow-dot" />Work, in focus</p><h2>Everything you need.<br /><em>Nothing you don&apos;t.</em></h2></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature" key={feature.number}><span className="feature-number">{feature.number}</span><h3>{feature.title}</h3><p>{feature.description}</p><a href="#get-started" aria-label={`Learn more about ${feature.title}`}><ArrowUpRight /></a></article>)}</div>
      </section>

      <section className="quote-section" id="stories">
        <div className="quote-decoration" aria-hidden="true">✳</div>
        <div className="quote-content"><p className="eyebrow eyebrow-light"><span className="eyebrow-dot" />From the field</p><blockquote>“The best tool is the one that gets out of your way.”</blockquote><p className="quote-caption">— A principle we built Lattice around.</p></div>
      </section>

      <section className="stories-section section-shell">
        <div className="section-intro stories-heading"><p className="eyebrow"><span className="eyebrow-dot" />Good company</p><h2>Less busywork.<br /><em>More becoming.</em></h2></div>
        <div className="testimonial-grid">{testimonials.map((testimonial) => <figure className="testimonial" key={testimonial.name}><blockquote>“{testimonial.quote}”</blockquote><figcaption><span className="avatar">{testimonial.name.split(" ").map((name) => name[0]).join("")}</span><span><strong>{testimonial.name}</strong><small>{testimonial.role}</small></span></figcaption></figure>)}</div>
      </section>

      <section className="cta-section section-shell" id="get-started">
        <div><p className="eyebrow"><span className="eyebrow-dot" />Your next chapter</p><h2>Do work you&apos;re<br /><em>proud of.</em></h2></div>
        <div className="cta-side"><p>Bring your people, ideas, and ambition. We&apos;ll help with the rest.</p><a className="button button-dark" href="mailto:hello@lattice.work">Get started <ArrowUpRight /></a></div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true">✳</span>lattice</a><p>© 2025 Lattice Work, Inc.</p><div><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="mailto:hello@lattice.work">Contact</a></div></footer>
    </main>
  );
}
