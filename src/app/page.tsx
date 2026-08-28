const menuItems = [
  {
    name: "The Daymark Toast",
    description: "Whipped ricotta, market berries, pistachio, and wildflower honey.",
    price: "$12",
    tag: "Vegetarian",
    accent: "menu-card--peach",
  },
  {
    name: "Greenhouse Focaccia",
    description: "Rosemary focaccia, roasted tomato, stracciatella, and basil oil.",
    price: "$14",
    tag: "Vegetarian",
    accent: "menu-card--green",
  },
  {
    name: "Citrus Chicken Milanese",
    description: "Crisp chicken, shaved fennel, lemon, and a bright herb salad.",
    price: "$18",
    tag: "Kitchen favorite",
    accent: "menu-card--yellow",
  },
  {
    name: "Morrow Lemon Cloud",
    description: "Soft lemon cake, crème fraîche, and a little sea salt.",
    price: "$9",
    tag: "Gluten-aware",
    accent: "menu-card--lavender",
  },
];

const hours = [
  ["Mon — Fri", "7:30 am — 3:00 pm"],
  ["Saturday", "8:00 am — 4:00 pm"],
  ["Sunday", "8:00 am — 2:00 pm"],
];

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Morrow home">
          <span className="wordmark-mark">M</span>
          <span>Morrow</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#visit">Visit</a>
        </nav>
        <a className="header-cta" href="#visit">
          Find a table <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="top">
        <section className="hero section-frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              All day café + bakery
            </p>
            <h1 id="hero-title">
              Good mornings
              <br />
              <em>start here.</em>
            </h1>
            <p className="hero-intro">
              Bright plates, slow pours, and something warm from the oven. Come by for a little lift in your day.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#menu">See what&apos;s cooking <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#visit">Plan your visit <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon" aria-hidden="true">✦</span>
              <p><strong>Today at Morrow</strong><br />Lemon ricotta toast + a sunny seat.</p>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of a fresh café breakfast" role="img">
            <div className="art-sun" />
            <div className="art-caption">Made for<br /><strong>slow starts.</strong></div>
            <div className="plate plate--outer">
              <div className="plate plate--inner">
                <div className="toast toast--one" />
                <div className="toast toast--two" />
                <div className="berry berry--one" />
                <div className="berry berry--two" />
                <div className="herb herb--one" />
                <div className="herb herb--two" />
              </div>
            </div>
            <span className="art-scribble" aria-hidden="true">fresh &amp; easy</span>
          </div>
        </section>

        <section className="ribbon section-frame" aria-label="Morrow highlights">
          <div><span className="ribbon-icon">☼</span> Seasonal ingredients</div>
          <div><span className="ribbon-icon">✦</span> Small batch baking</div>
          <div><span className="ribbon-icon">☕</span> Good coffee, always</div>
        </section>

        <section className="menu-section section-frame" id="menu" aria-labelledby="menu-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From the kitchen</p>
              <h2 id="menu-title">
                A little taste
                <br />
                <em>of Morrow.</em>
              </h2>
            </div>
            <p className="section-description">
              Our menu moves with the market. These are a few of the things we&apos;re loving right now.
            </p>
          </div>
          <div className="menu-grid">
            {menuItems.map((item) => (
              <article className={`menu-card ${item.accent}`} key={item.name}>
                <div className="menu-card-top">
                  <span className="menu-tag">{item.tag}</span>
                  <span className="menu-price">{item.price}</span>
                </div>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="menu-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          <p className="menu-footnote">Ask us about the full menu, daily specials, and ingredients. We&apos;re happy to make it work for you.</p>
        </section>

        <section className="story section-frame" id="story" aria-labelledby="story-title">
          <div className="story-stamp">
            Est.
            <br />
            <strong>2018</strong>
          </div>
          <div className="story-copy">
            <p className="eyebrow">The Morrow way</p>
            <h2 id="story-title">
              Keep it bright.
              <br />
              <em>Keep it kind.</em>
            </h2>
            <p>
              We believe a good café should feel like your favorite part of the neighborhood — familiar, generous, and always worth the walk. So we cook with what&apos;s good, make room for one more, and leave the light on.
            </p>
            <a className="text-link" href="#visit">
              Come say hello <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="story-visual">
            <div className="story-circle story-circle--one" />
            <div className="story-circle story-circle--two" />
            <span>
              good
              <br />
              things
              <br />
              <em>inside</em>
            </span>
          </div>
        </section>

        <section className="visit section-frame" id="visit" aria-labelledby="visit-title">
          <div className="visit-main">
            <p className="eyebrow">Come on over</p>
            <h2 id="visit-title">
              See you
              <br />
              <em>soon?</em>
            </h2>
            <p>Find us on the sunny corner of 8th and Pine. Walk-ins are always welcome.</p>
            <a
              className="button button--dark"
              href="https://maps.google.com/?q=8th+and+Pine"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hours-card">
            <div className="hours-card-heading">
              <span>Hours</span>
              <span className="open-pill"><i /> Open today</span>
            </div>
            {hours.map(([day, time]) => (
              <div className="hours-row" key={day}>
                <span>{day}</span>
                <strong>{time}</strong>
              </div>
            ))}
            <div className="address">
              <span>⌖</span>
              <p>
                814 Pine Street
                <br />
                Portland, OR 97205
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-frame">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">M</span>
          <span>Morrow</span>
        </a>
        <p>
          Bright plates. Good company.
          <span>© 2024 Morrow Café.</span>
        </p>
        <div className="footer-links">
          <a href="tel:+15035550184">Call us</a>
          <a href="mailto:hello@morrow.cafe">Say hello</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </footer>
    </div>
  );
}
