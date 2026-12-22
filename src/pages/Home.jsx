import React, { useEffect, useRef, useState } from 'react';
import { IMG, TREATMENTS, DENTISTS, FAQS } from '../data.js';
import { useBooking, BookSection } from '../booking.jsx';
import { Nav, Check, StatsBand, PriceCards, DocCard, ResultsTeaser, StoriesSection, ContactSection, FaqList } from '../components/ui.jsx';

const MARQUEE = ['Smile assessment', 'Care planning', 'Gentle treatment', 'Dental maintenance', 'Whitening & aligners', 'Implants', "Children's dentistry", 'Emergency care'];
const SVC_PHOTOS = [IMG.treatment, IMG['smile-after'], IMG['smile-close'], IMG.kids, IMG['hero-patient'], IMG.reception];

function ServicesAccordion() {
  const { startBooking } = useBooking();
  const [open, setOpen] = useState(0);
  const [last, setLast] = useState(0);
  const refs = useRef([]);
  const [, setMeasured] = useState(0);
  useEffect(() => { setMeasured(1); }, []);
  return (
    <div className="services reveal">
      <div className="services-grid">
        <div>
          <span className="eyebrow">Our treatments</span>
          <h2>Caring for your smile with every service</h2>
          <a className="btn btn-white" href="#/book" style={{ marginBottom: 30 }}>Book an appointment</a>
          <div>
            {TREATMENTS.map((t, i) => (
              <div className={'acc-item' + (open === i ? ' open' : '')} key={t.id}>
                <button className="acc-btn" aria-expanded={open === i}
                  onClick={() => { setLast(i); setOpen(open === i ? -1 : i); }}>
                  <span className="num">(0{i + 1})</span><span className="t">{t.name}</span>
                  <span className="price">from £{t.price}</span><span className="plus">+</span>
                </button>
                <div className="acc-body" ref={(el) => { refs.current[i] = el; }}
                  style={{ maxHeight: open === i && refs.current[i] ? refs.current[i].scrollHeight + 'px' : '0' }}>
                  <div className="acc-body-in">
                    <p>{t.desc}</p>
                    <div className="meta">{t.meta.map((m) => <span key={m}>{m}</span>)}</div>
                    <span style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button className="btn btn-white" style={{ minHeight: 46, padding: '10px 22px' }}
                        onClick={() => startBooking(t.id, null)}>Book this treatment</button>
                      <a className="btn" href={'#/treatment/' + t.id}
                        style={{ minHeight: 46, padding: '10px 22px', border: '2px solid rgba(255,255,255,.65)', color: '#fff' }}>Full details</a>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="svc-photo" aria-hidden="true">
          {SVC_PHOTOS.map((src, i) => (
            <img key={i} src={src} alt="" className={last === i ? 'on' : undefined} />
          ))}
          <span className="chip cap">{TREATMENTS[last].name} — from £{TREATMENTS[last].price}</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const half = MARQUEE.map((s) => <span key={s}>{s} <i></i></span>);
  return (
    <div className="page">
      <div className="hero-shell">
        <header className="hero">
          <Nav route="home" />
          <div className="hero-grid">
            <div>
              <h1>A brighter<br />smile,<br /><em>gently done.</em></h1>
              <p className="hero-sub">Using <b>gentle, modern technology</b>, we deliver complete family dental care for a healthy, confident smile — without the fear, and without surprise bills.</p>
              <div className="hero-actions">
                <a className="btn btn-ink" href="#/book">Book an appointment
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                <a className="btn btn-ghost" href="tel:+2349027657685">Call +234 902 765 7685</a>
              </div>
              <div className="proof">
                <div className="avatars">
                  <img src={IMG['dr-amara-osei']} alt="Brightmere patient" />
                  <img src={IMG['dr-sofia-lindqvist']} alt="Brightmere patient" />
                  <img src={IMG['dr-marcus-hale']} alt="Brightmere patient" />
                  <span className="more">+2k</span>
                </div>
                <p><b>2,400+ smiles</b> cared for by our small, friendly team</p>
              </div>
            </div>
            <div className="hero-photo">
              <div className="frame"><img src={IMG['hero-patient']} alt="Smiling patient relaxing in a Brightmere treatment chair" /></div>
              <div className="loyal"><b>98%</b><span>of patients stay<br />with us year after year</span></div>
              <div className="glass-card">
                <img src={IMG.treatment} alt="Dentist treating a patient at Brightmere" />
                <div className="row">
                  <span><b>4.9 rating</b><br /><span style={{ color: 'var(--mut)' }}>1,180 verified reviews</span></span>
                  <span className="stars">★★★★★</span>
                </div>
              </div>
              <div className="hero-chips">
                {['Dental check-up', 'Teeth cleaning', 'Whitening', 'Clear aligners'].map((c) => (
                  <span className="chip" key={c}><Check stroke="#2e8fc4" />{c}</span>
                ))}
              </div>
            </div>
          </div>
          <a className="rot-badge" href="#/book" aria-label="Book your consultation">
            <span className="disc"></span>
            <svg className="ring" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text><textPath href="#circ">BOOK YOUR CONSULTATION • BOOK YOUR CONSULTATION •</textPath></text>
            </svg>
            <span className="arr"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M6 18L18 6M9 6h9v9" /></svg></span>
          </a>
        </header>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">{half}{half}</div>
      </div>

      <main>
        <section>
          <div className="wrap">
            <div className="about-grid">
              <div className="photo reveal">
                <img src={IMG.reception} alt="Brightmere Dental Studio reception and waiting area" />
                <span className="chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#bd5230" strokeWidth="2.2" strokeLinecap="round"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
                  14 Brightmere Lane, open Mon–Sat
                </span>
              </div>
              <div className="about-copy reveal">
                <span className="eyebrow">About us</span>
                <h2>Transform your smile with care that feels personal</h2>
                <p>We deliver personalised dental treatments with modern technology and gentle care, ensuring healthy, confident smiles for every patient — from a child's first check-up to a full smile restoration.</p>
                <p>Every treatment plan is explained in plain language, priced before we begin, and paced around you. Nervous patients are our speciality: tell us, and we slow everything down.</p>
                <div className="team-row">
                  <div className="avatars">
                    <img src={IMG['dr-amara-osei']} alt="Dr Amara Osei" />
                    <img src={IMG['dr-marcus-hale']} alt="Dr Marcus Hale" />
                    <img src={IMG['dr-sofia-lindqvist']} alt="Dr Sofia Lindqvist" />
                    <img src={IMG['dr-james-whitfield']} alt="Dr James Whitfield" />
                  </div>
                  <p><b>Meet the team</b><br /><span style={{ color: 'var(--mut)' }}>Four dentists, one hygienist team, zero judgement.</span></p>
                </div>
                <div className="call-row">
                  <span className="rule"></span>
                  <span><small>Book an appointment</small><a className="tel" href="tel:+2349027657685">+234 902 765 7685</a></span>
                  <a className="btn btn-ink" href="#/book">Book online</a>
                </div>
              </div>
            </div>
            <StatsBand className="about-stats" />
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap"><ServicesAccordion /></div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a className="btn btn-ink" href="#/treatments">Explore all treatments &amp; prices</a>
            <a className="btn btn-ghost" href="#/results">See smile results</a>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head reveal">
              <div><span className="eyebrow">Pricing &amp; membership</span><h2>Honest prices,<br />agreed before we start</h2></div>
              <p>No surprise bills, ever. Join the Brightmere membership and spread the cost of routine care monthly — 900+ members already spread their care this way.</p>
            </div>
            <PriceCards />
          </div>
        </section>

        <ResultsTeaser />

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head reveal">
              <div><span className="eyebrow">Meet your dentists</span><h2>Advanced dental care, familiar faces</h2></div>
              <p>Choose the dentist you'd like to see — or let us match you. Every Brightmere dentist works to the same gentle, explain-first standard.</p>
            </div>
            <div className="doc-grid">
              {DENTISTS.map((d) => <DocCard key={d.id} d={d} home />)}
            </div>
          </div>
        </section>

        <BookSection />
        <StoriesSection />

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head reveal">
              <div><span className="eyebrow">The Brightmere journal</span><h2>Small habits, healthier smiles</h2></div>
              <p>Practical guidance from our dentists — the same advice we give in the chair, written down.</p>
            </div>
            <div className="blog-grid">
              <article className="post reveal">
                <img src={IMG.whitening} alt="Close-up of a bright, healthy smile" />
                <div className="in"><span className="meta">Whitening · 4 min read</span>
                  <h3>Professional whitening vs. strips: what actually works?</h3>
                  <p>Strips brighten the surface; professional whitening reaches deeper staining — safely. Here's the honest comparison.</p>
                  <a className="read-link" href="#/article/whitening-vs-strips">Read article →</a></div>
              </article>
              <article className="post reveal">
                <img src={IMG.kids} alt="Child smiling during a gentle dental check-up with her mother" />
                <div className="in"><span className="meta">Family care · 3 min read</span>
                  <h3>Your child's first dental visit, without the tears</h3>
                  <p>When to start, what happens in the chair, and the phrases that help little patients feel brave.</p>
                  <a className="read-link" href="#/article/first-dental-visit">Read article →</a></div>
              </article>
              <article className="post reveal">
                <img src={IMG.treatment} alt="Dentist carrying out a careful examination" />
                <div className="in"><span className="meta">Prevention · 5 min read</span>
                  <h3>The 40-minute check-up: what we really look for</h3>
                  <p>Gums, bite, old fillings, early decay — a look inside the most important appointment of your year.</p>
                  <a className="read-link" href="#/article/inside-the-checkup">Read article →</a></div>
              </article>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap faq-grid">
            <div className="reveal">
              <span className="eyebrow">Questions</span>
              <h2 style={{ fontSize: 'clamp(2rem,4.2vw,3.3rem)', margin: '14px 0 18px' }}>Everything patients ask us</h2>
              <p style={{ color: 'var(--mut)', maxWidth: '42ch', marginBottom: 24 }}>Can't find your answer? Call us on <a href="tel:+2349027657685" style={{ fontWeight: 800, color: 'var(--terradeep)' }}>+234 902 765 7685</a> — a human picks up.</p>
              <a className="btn btn-ink" href="#/book">Book a visit</a>
            </div>
            <div className="reveal"><FaqList items={FAQS} /></div>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
