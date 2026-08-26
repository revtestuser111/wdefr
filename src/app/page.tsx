const menuItems = [
  {
    number: "01",
    name: "The Signature",
    description: "Buttermilk-brined thigh, pepper glaze, cultured slaw, toasted brioche.",
    price: "$14.50",
    className: "menu-card menu-card--signature",
  },
  {
    number: "02",
    name: "Heatwave Tenders",
    description: "Three hand-cut tenders, hot honey, pickles, and our cooling ranch.",
    price: "$12.00",
    className: "menu-card menu-card--tenders",
  },
  {
    number: "03",
    name: "Golden Hour",
    description: "A thigh, a wing, fries dusted in our house spice, and a cold fizz.",
    price: "$16.75",
    className: "menu-card menu-card--golden",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-icon">
      <path d="M3 13 13 3M5 3h8v8" />
    </svg>
  );
}

function ChickenMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span>H</span>
      <span className="brand-mark__dot" />
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Hearth home">
            <ChickenMark />
            <span>HEARTH</span>
          </a>
          <div className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#story">Our story</a>
            <a href="#find-us">Find us</a>
          </div>
          <a className="nav-order" href="#order">
            Order now <ArrowUpRight />
          </a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Fried right. Served bright.</p>
            <h1>Chicken<br /><em>with</em> character.</h1>
            <p className="hero-intro">Golden, crackly, unapologetically juicy. We make fried chicken worth dressing up for.</p>
            <div className="hero-actions">
              <a className="button button--dark" href="#order">Build your box <ArrowUpRight /></a>
              <a className="text-link" href="#menu">Explore menu <span>↓</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="A golden piece of fried chicken with lemon and herbs" role="img">
            <div className="sun-disc" />
            <div className="art-caption"><span>01</span> House recipe / 2014</div>
            <div className="chicken-piece chicken-piece--one">🍗</div>
            <div className="chicken-piece chicken-piece--two">🍗</div>
            <div className="lemon lemon--one" />
            <div className="lemon lemon--two" />
            <div className="herb herb--one">✦</div>
            <div className="herb herb--two">✦</div>
          </div>
        </div>
        <div className="hero-footer">
          <span>Small batch. Big crunch.</span>
          <span className="scroll-note">Scroll to get hungry <span>↓</span></span>
        </div>
      </section>

      <section className="marquee" aria-label="Hearth values">
        <div>BRINED OVERNIGHT <span>✳</span> HAND-BREADED DAILY <span>✳</span> SAUCED TO ORDER <span>✳</span> BRINED OVERNIGHT <span>✳</span></div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> A little something</p><h2>Meet your<br /><em>match.</em></h2></div>
          <p className="section-note">Our menu is short by design. Every piece earns its place — from the first crackle to the last swipe of sauce.</p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <article className={item.className} key={item.number}>
              <div className="menu-visual"><span className="menu-number">{item.number}</span><div className="menu-food" aria-hidden="true">🍗</div><span className="menu-stamp">HEARTH<br />ORIGINAL</span></div>
              <div className="menu-card__body"><div><h3>{item.name}</h3><p>{item.description}</p></div><strong>{item.price}</strong></div>
            </article>
          ))}
        </div>
        <a className="outline-link" href="#order">See the full menu <ArrowUpRight /></a>
      </section>

      <section className="story-section" id="story">
        <div className="story-photo" role="img" aria-label="Crispy fried chicken being served at the counter"><span className="photo-badge">No shortcuts<br />since 2014</span></div>
        <div className="story-copy"><p className="eyebrow"><span className="eyebrow-line" /> The long way around</p><h2>Good things<br />take <em>time.</em></h2><p>We started with a tiny kitchen, a stubborn brine, and an unreasonable belief that fast food could feel personal. Ten years later, we&apos;re still doing it the slow way — because you can taste the difference.</p><a className="text-link text-link--light" href="#find-us">Read our story <ArrowUpRight /></a></div>
      </section>

      <section className="order-section" id="order">
        <div className="order-copy"><p className="eyebrow"><span className="eyebrow-line" /> Your table is waiting</p><h2>Come hungry.<br /><em>Leave golden.</em></h2><p>Pick your nearest Hearth or bring the good stuff to your door. Either way, we&apos;ll have the napkins ready.</p><div className="order-buttons"><a className="button button--dark" href="#find-us">Find a Hearth <ArrowUpRight /></a><a className="button button--cream" href="#top">Delivery &amp; pickup <ArrowUpRight /></a></div></div>
        <div className="order-aside"><span className="order-aside__number">02</span><span>Made for<br /><em>the moment.</em></span><div className="order-scribble">✳</div></div>
      </section>

      <footer className="site-footer" id="find-us">
        <div className="footer-top"><a className="brand brand--footer" href="#top"><ChickenMark /><span>HEARTH</span></a><p>Fried chicken<br /><em>with character.</em></p><a className="button button--cream" href="#order">Start an order <ArrowUpRight /></a></div>
        <div className="footer-bottom"><span>© 2024 Hearth Chicken Co.</span><span>Instagram&nbsp;&nbsp;&nbsp; TikTok&nbsp;&nbsp;&nbsp; Contact</span><span>Made with both hands.</span></div>
      </footer>
    </main>
  );
}
