import React, { useEffect, useRef, useState } from 'react';
import { IMG, NAV, TDETAIL, TESTI, FAQS } from '../data.js';
import { useBooking, validEmail } from '../booking.jsx';

export const Check = ({ stroke }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round"><path d="M5 13l4 4L19 7" /></svg>
);

export function Logo({ light }) {
  return (
    <a className="logo" href="#/" aria-label="Brightmere Dental Studio home" style={light ? { color: '#fff' } : undefined}>
      <span className="mark" style={light ? { background: 'rgba(255,255,255,.12)' } : undefined}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2c-1.4-1.3-4-1.7-5.6-.2C4.9 4.4 5.3 7 5.8 9.6c.4 2 .8 4.6 1.2 7.1.2 1.5 2.1 1.7 2.5.2.3-1.3.6-3.4 2.5-3.4s2.2 2.1 2.5 3.4c.4 1.5 2.3 1.3 2.5-.2.4-2.5.8-5.1 1.2-7.1.5-2.6.9-5.2-.6-6.6C16 1.5 13.4 1.9 12 3.2z" /></svg>
      </span>
      <span>Brightmere<small>Dental Studio</small></span>
    </a>
  );
}

const MOBILE_LINKS = [
  ['#/', 'Home'], ['#/treatments', 'Treatments'], ['#/dentists', 'Dentists'],
  ['#/pricing', 'Pricing & membership'], ['#/results', 'Smile results & stories'],
  ['#/about', 'About Brightmere'], ['#/blog', 'The Brightmere journal'], ['#/faq', 'FAQ'],
  ['#/contact', 'Contact & directions'], ['#/book', 'Book an appointment'],
];

export function Nav({ route }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="nav" aria-label="Main">
        <Logo />
        <div className="nav-pill">
          {NAV.map(([key, label, href]) => (
            <a key={key} href={href} className={key === route ? 'on' : undefined}
              aria-current={key === route ? 'page' : undefined}>{label}</a>
          ))}
        </div>
        <div className="nav-cta">
          <a className="btn btn-white" href="#/book">Book appointment <span className="dot"></span></a>
          <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </nav>
      <div className={'mobile-menu' + (open ? ' open' : '')}>
        {MOBILE_LINKS.map(([href, label]) => (
          <a key={href + label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </>
  );
}

export function SubHero({ route, theme, crumb, eyebrow, title, lede, img, alt, facts }) {
  return (
    <div className="sub-shell">
      <header className={'sub-hero' + (theme ? ' ' + theme : '')}>
        <Nav route={route} />
        <div className="sub-hero-grid">
          <div>
            {crumb ? <div className="crumb">{crumb}</div> : null}
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p className="lede">{lede}</p>
            <div className="hero-actions">
              <a className="btn btn-ink" href="#/book">Book an appointment</a>
              <a className="btn btn-ghost" href="tel:+2349027657685">Call +234 902 765 7685</a>
            </div>
            {facts ? (
              <div className="hero-facts" style={{ marginTop: 24 }}>
                {facts.map((f) => <span className="chip" key={f}>{f}</span>)}
              </div>
            ) : null}
          </div>
          <div className="sub-photo"><img src={img} alt={alt} /></div>
        </div>
      </header>
    </div>
  );
}

export function SecHead({ eyebrow, title, lede }) {
  return (
    <div className="sec-head reveal">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      {lede ? <p>{lede}</p> : null}
    </div>
  );
}

export function CtaBand({ title, text }) {
  return (
    <section className="page-sec"><div className="wrap">
      <div className="cta-band reveal">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="acts">
          <a className="btn btn-ink" href="#/book">Book an appointment</a>
          <a className="btn btn-white" href="#/contact">Talk to the team</a>
        </div>
      </div>
    </div></section>
  );
}

export function TickList({ items }) {
  return (
    <ul className="tick-list">
      {items.map((i) => <li key={i}><Check />{i}</li>)}
    </ul>
  );
}

export function TreatCard({ t, hidden }) {
  const { startBooking } = useBooking();
  const d = TDETAIL[t.id];
  return (
    <article className="treat-card reveal" data-cat={d.cat} style={hidden ? { display: 'none' } : undefined}>
      <img src={d.img} alt={t.name + ' at Brightmere Dental Studio'} />
      <div className="in">
        <span className="cat">{d.cat}</span>
        <h3>{t.name}</h3>
        <p>{t.desc}</p>
        <div className="meta-row"><span>{t.mins} minutes</span>{t.meta.slice(1).map((m) => <span key={m}>{m}</span>)}</div>
        <div className="foot">
          <span className="price"><small>from</small>£{t.price}</span>
          <span style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <a className="link-arrow" href={'#/treatment/' + t.id}>Details →</a>
            <button className="btn btn-ink" style={{ minHeight: 46, padding: '10px 20px' }}
              onClick={() => startBooking(t.id, null)}>Book</button>
          </span>
        </div>
      </div>
    </article>
  );
}

export function DocCard({ d, home }) {
  const { startBooking } = useBooking();
  return (
    <article className="doc reveal">
      <div className="ph"><img src={d.img} alt={'Portrait of ' + d.name} /></div>
      <div className="in">
        <h3>{d.name}</h3>
        <div className="role">{d.role}</div>
        <p>{d.bio}</p>
        <a className="prof" href={'#/dentist/' + d.id}>View full profile →</a>
        <div className="foot">
          <span className="rate"><span>★</span> {d.rate} <span style={{ color: 'var(--mut)', fontWeight: 600 }}>({home ? d.reviews : d.reviews + ' reviews'})</span></span>
          <button onClick={() => startBooking(null, d.id)}>Book with {d.name.split(' ')[1]} →</button>
        </div>
      </div>
    </article>
  );
}

export function PostCard({ a, hidden }) {
  return (
    <article className="post reveal" data-cat={a.cat} style={hidden ? { display: 'none' } : undefined}>
      <img src={a.img} alt={a.title} />
      <div className="in">
        <span className="meta">{a.cat} · {a.mins} min read</span>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <a className="read-link" href={'#/article/' + a.slug}>Read article →</a>
      </div>
    </article>
  );
}

export function StatsBand({ className }) {
  return (
    <div className={'stats reveal' + (className ? ' ' + className : '')}>
      <div className="stat"><b><span data-count="98">98</span>%</b><span>Patient satisfaction</span></div>
      <div className="stat"><b><span data-count="2400">2,400</span>+</b><span>Smiles transformed</span></div>
      <div className="stat"><b><span data-count="4.9" data-dec="1">4.9</span>★</b><span>Average patient rating</span></div>
      <div className="stat"><b>9<span style={{ fontSize: '.55em' }}>/10</span></b><span>Patients recommend us</span></div>
    </div>
  );
}

export function PriceCards() {
  const { startBooking } = useBooking();
  const li = (items) => <ul>{items.map((i) => <li key={i}><Check />{i}</li>)}</ul>;
  return (
    <div className="price-grid">
      <article className="price-card reveal">
        <span className="tag">Essential</span>
        <h3>Check-up &amp; Clean</h3>
        <p style={{ color: 'var(--mut)' }}>The twice-yearly visit that keeps small problems small.</p>
        <div className="amt">£65 <small>per visit</small></div>
        {li(['Full examination & gum health check', 'Scale, polish & fluoride finish', 'Digital X-rays when needed', 'Personal home-care plan'])}
        <button className="btn btn-ghost" onClick={() => startBooking('checkup', null)}>Book check-up</button>
      </article>
      <article className="price-card hot reveal">
        <span className="tag">Most popular</span>
        <h3>Brightmere Membership</h3>
        <p style={{ color: '#b9d4e2' }}>Routine care covered all year, plus member savings.</p>
        <div className="amt">£19 <small>/ month</small></div>
        {li(['2 check-ups & 2 cleans a year', '15% off whitening & fillings', 'Priority emergency appointments', 'Worldwide dental emergency cover'])}
        <button className="btn btn-lime" onClick={() => startBooking('checkup', null)}>Join &amp; book first visit</button>
      </article>
      <article className="price-card reveal">
        <span className="tag">Smile studio</span>
        <h3>Whitening &amp; Aligners</h3>
        <p style={{ color: 'var(--mut)' }}>A brighter, straighter smile with a plan you can see first.</p>
        <div className="amt">£299 <small>whitening, from</small></div>
        {li(['Professional whitening, enamel-safe', 'Clear aligners from £1,895', 'Free 3D smile preview scan', '0% finance over 12 months'])}
        <button className="btn btn-ghost" onClick={() => startBooking('whitening', null)}>Book smile consult</button>
      </article>
    </div>
  );
}

export function FaqList({ items }) {
  const [open, setOpen] = useState(-1);
  const refs = useRef([]);
  const [, setMeasured] = useState(0);
  useEffect(() => { setMeasured(1); }, [open]);
  return (
    <div>
      {items.map((f, i) => (
        <div className={'faq-item' + (open === i ? ' open' : '')} key={f[0]}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {f[0]}<span className="plus">+</span>
          </button>
          <div className="faq-body" ref={(el) => { refs.current[i] = el; }}
            style={{ maxHeight: open === i && refs.current[i] ? refs.current[i].scrollHeight + 'px' : '0' }}>
            <p>{f[1]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BeforeAfter() {
  const [pct, setPct] = useState(55);
  const ref = useRef(null);
  const down = useRef(false);
  const move = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    setPct(Math.max(4, Math.min(96, (clientX - r.left) / r.width * 100)));
  };
  return (
    <div className="ba reveal" ref={ref} role="slider" aria-label="Before and after whitening comparison"
      aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(pct)} tabIndex="0"
      onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (down.current) move(e.clientX); }}
      onPointerUp={() => { down.current = false; }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') { setPct(Math.max(4, pct - 4)); e.preventDefault(); }
        if (e.key === 'ArrowRight') { setPct(Math.min(96, pct + 4)); e.preventDefault(); }
      }}>
      <img src={IMG['smile-before']} alt="Stained, yellowed teeth before whitening" />
      <div className="after-wrap" style={{ clipPath: 'inset(0 0 0 ' + pct + '%)' }}>
        <img src={IMG['smile-after']} alt="Bright white teeth after whitening" />
      </div>
      <span className="lab l">Before</span><span className="lab r">After</span>
      <div className="handle" style={{ left: pct + '%' }}>
        <span className="knob"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg></span>
      </div>
    </div>
  );
}

export function ResultsTeaser({ moved }) {
  const { startBooking } = useBooking();
  return (
    <section id="resultsTeaser" className={moved ? 'moved-sec' : undefined} style={moved ? undefined : { paddingTop: 0 }}>
      <div className="wrap ba-grid">
        <div className="reveal">
          <span className="eyebrow">Smile results</span>
          <h2 style={{ fontSize: 'clamp(2rem,4.2vw,3.3rem)', margin: '14px 0 18px' }}>Drag to see the Brightmere difference</h2>
          <p style={{ color: 'var(--mut)', maxWidth: '46ch', marginBottom: 22 }}>Professional whitening lifts years of tea, coffee and red-wine staining in a single visit — safely, with sensitivity control at every step. Most patients brighten by 4–6 shades.</p>
          <div className="stats" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 26 }}>
            <div className="stat"><b>4–6</b><span>Shades brighter, typical result</span></div>
            <div className="stat"><b>60<span style={{ fontSize: '.55em' }}> min</span></b><span>One comfortable visit</span></div>
          </div>
          <button className="btn btn-ink" onClick={() => startBooking('whitening', null)}>Book whitening</button>
        </div>
        <BeforeAfter />
      </div>
    </section>
  );
}

export function StoriesSection({ moved }) {
  const [ti, setTi] = useState(0);
  const timer = useRef(null);
  const restart = () => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setTi((v) => (v + 1) % TESTI.length), 6000);
  };
  useEffect(() => { restart(); return () => clearInterval(timer.current); }, []);
  const show = (i) => { setTi(((i % TESTI.length) + TESTI.length) % TESTI.length); restart(); };
  const t = TESTI[ti];
  return (
    <section id="stories" className={moved ? 'moved-sec' : undefined} style={moved ? undefined : { paddingTop: 0 }}>
      <div className="wrap">
        <div className="testi reveal">
          <span className="eyebrow" style={{ color: 'var(--ink)' }}>Patient stories</span>
          <div style={{ height: 18 }}></div>
          <blockquote>{t.q}</blockquote>
          <div className="who">
            <img src={t.img} alt="Patient portrait" />
            <div><b style={{ fontFamily: 'Sora' }}>{t.n}</b><br />
              <span style={{ color: '#17455c' }}>{t.m}</span><br />
              <span className="stars">★★★★★</span></div>
          </div>
          <div className="dots">
            {TESTI.map((_, i) => (
              <button key={i} aria-label={'Show story ' + (i + 1)} className={i === ti ? 'on' : undefined} onClick={() => show(i)}></button>
            ))}
          </div>
          <div className="navbtns">
            <button aria-label="Previous story" onClick={() => show(ti - 1)}>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button aria-label="Next story" onClick={() => show(ti + 1)}>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ moved }) {
  const { toast } = useBooking();
  const [form, setForm] = useState({ name: '', email: '', topic: 'Booking a visit', msg: '' });
  const [bad, setBad] = useState({});
  const [ok, setOk] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim(), email = form.email.trim(), msg = form.msg.trim();
    const checks = { cName: name.length >= 2, cEmail: validEmail(email), cMsg: msg.length >= 10 };
    setBad({ cName: !checks.cName, cEmail: !checks.cEmail, cMsg: !checks.cMsg });
    if (!checks.cName || !checks.cEmail || !checks.cMsg) { toast('Please check the highlighted fields.'); return; }
    setOk('Thanks, ' + name.split(' ')[0] + ' — your message about “' + form.topic.toLowerCase() + '” is with our team. We\'ll reply to ' + email + ' within one working day.');
    setForm({ name: '', email: '', topic: 'Booking a visit', msg: '' });
    toast('Message sent to Brightmere.');
  };
  const line = (icon, small, content) => (
    <div className="line">{icon}<div><small>{small}</small>{content}</div></div>
  );
  return (
    <section id="contact" className={moved ? 'moved-sec' : undefined} style={moved ? undefined : { paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div><span className="eyebrow">Visit us</span><h2>Find your way to a brighter smile</h2></div>
          <p>Two minutes from Brightmere station, with step-free access and evening appointments on Thursdays.</p>
        </div>
        <div className="contact-grid">
          <div className="info-card reveal">
            <h3>Brightmere Dental Studio</h3>
            {line(<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>, 'Address', '14 Brightmere Lane, London SW4 0BM')}
            {line(<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>, 'Phone', <a href="tel:+2349027657685">+234 902 765 7685</a>)}
            {line(<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>, 'Email', <a href="mailto:praizbusinesshub1@gmail.com">praizbusinesshub1@gmail.com</a>)}
            {line(<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>, 'Opening hours', 'Mon–Wed & Fri 8:30–17:30 · Thu 8:30–20:00 · Sat 9:00–14:00')}
            {line(<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>, 'Emergencies', 'Same-day slots held daily — call from 8:30am')}
          </div>
          <form className="form-card reveal" noValidate onSubmit={submit}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Send us a message</h3>
            <p style={{ color: 'var(--mut)', marginBottom: 22 }}>We reply within one working day.</p>
            <div className="two">
              <div className={'field' + (bad.cName ? ' bad' : '')}>
                <label htmlFor="cName">Your name</label>
                <input id="cName" autoComplete="name" placeholder="Alex Morgan" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <span className="err">Please tell us your name.</span>
              </div>
              <div className={'field' + (bad.cEmail ? ' bad' : '')}>
                <label htmlFor="cEmail">Email</label>
                <input id="cEmail" type="email" autoComplete="email" placeholder="alex@example.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <span className="err">Please enter a valid email address.</span>
              </div>
            </div>
            <div className="field">
              <label htmlFor="cTopic">What's it about?</label>
              <select id="cTopic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                <option>Booking a visit</option><option>Treatment question</option><option>Membership</option>
                <option>Nervous patient support</option><option>Something else</option>
              </select>
            </div>
            <div className={'field' + (bad.cMsg ? ' bad' : '')}>
              <label htmlFor="cMsg">Message</label>
              <textarea id="cMsg" rows="4" placeholder="How can we help?" value={form.msg}
                onChange={(e) => setForm({ ...form, msg: e.target.value })}></textarea>
              <span className="err">Please write a short message (10+ characters).</span>
            </div>
            <button className="btn btn-ink" type="submit" style={{ width: '100%' }}>Send message</button>
            <div className={'success' + (ok ? '' : ' hidden')} role="status">{ok}</div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    if (!validEmail(email)) { setMsg({ text: 'Please enter a valid email address.', color: '#ffb59d' }); return; }
    setMsg({ text: "You're in — the next Brightmere letter arrives at " + email + ' at the start of the month.', color: '#c8f169' });
    setEmail('');
  };
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo light />
            <p style={{ marginTop: 18, maxWidth: '34ch' }}>Gentle, modern dentistry for the whole family — honest prices, familiar faces, brighter smiles.</p>
          </div>
          <div>
            <h4>Treatments</h4>
            <a href="#/treatment/checkup">Check-up &amp; clean</a>
            <a href="#/treatment/whitening">Teeth whitening</a>
            <a href="#/treatment/aligners">Clear aligners</a>
            <a href="#/treatment/implants">Dental implants</a>
            <a href="#/treatment/kids">Children's dentistry</a>
            <a href="#/treatments">All treatments</a>
          </div>
          <div>
            <h4>Studio</h4>
            <a href="#/about">About Brightmere</a>
            <a href="#/dentists">Our dentists</a>
            <a href="#/pricing">Pricing &amp; membership</a>
            <a href="#/results">Smile results &amp; stories</a>
            <a href="#/blog">The Brightmere journal</a>
            <a href="#/faq">FAQ</a>
            <a href="#/contact">Contact &amp; directions</a>
            <a href="#/book">Book online</a>
          </div>
          <div>
            <h4>The Brightmere letter</h4>
            <p>One short email a month: oral-health tips, member offers and new appointment releases.</p>
            <form className="news" noValidate onSubmit={submit}>
              <input type="email" placeholder="Your email address" aria-label="Email for newsletter"
                value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn btn-lime" type="submit" style={{ minHeight: 46, padding: '10px 20px' }}>Subscribe</button>
            </form>
            <p style={{ marginTop: 12, fontSize: '.9rem', color: msg ? msg.color : undefined }} role="status">{msg ? msg.text : ''}</p>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 Brightmere Dental Studio. A concept portfolio project — sample clinic, dentists and appointments.</span>
          <span>14 Brightmere Lane · +234 902 765 7685 · praizbusinesshub1@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}

export { FAQS };
