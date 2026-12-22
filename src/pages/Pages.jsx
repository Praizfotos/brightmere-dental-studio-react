import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { IMG, TREATMENTS, DENTISTS, TDETAIL, DDETAIL, ARTICLES, TESTI, FAQS } from '../data.js';
import { useBooking, treatment, dentist, BookSection } from '../booking.jsx';
import {
  SubHero, SecHead, CtaBand, TickList, TreatCard, DocCard, PostCard, StatsBand,
  PriceCards, FaqList, ResultsTeaser, StoriesSection, ContactSection,
} from '../components/ui.jsx';

const crumb = (...parts) => parts.reduce((acc, p, i) => (i === 0 ? [p] : [...acc, ' / ', p]), []);

function FilterRow({ cats, filter, setFilter }) {
  return (
    <div className="filter-row">
      {cats.map((c) => (
        <button key={c} className={'filter-btn' + (filter === c ? ' on' : '')} onClick={() => setFilter(c)}>{c}</button>
      ))}
    </div>
  );
}

function StepGrid({ steps }) {
  return (
    <div className="step-grid">
      {steps.map((s) => (
        <article className="step-card reveal" key={s[0]}>
          <div className="n">{s[0]}</div><h3>{s[1]}</h3><p>{s[2]}</p>
        </article>
      ))}
    </div>
  );
}

function Gallery({ items }) {
  return (
    <div className="gallery-grid">
      {items.map(([img, cap]) => (
        <figure className="reveal" key={cap}>
          <img src={img} alt={cap + ' at Brightmere Dental Studio'} />
          <figcaption><span className="chip">{cap}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function TreatmentsPage() {
  const { startBooking } = useBooking();
  const cats = ['All treatments', 'Everyday care', 'Cosmetic', 'Restorative', 'Family care'];
  const [filter, setFilter] = useState(cats[0]);
  return (
    <div className="page">
      <SubHero route="treatments" theme="terra"
        crumb={crumb(<a href="#/">Home</a>, 'Treatments')}
        eyebrow="Our treatments"
        title={<>Caring for your smile, <em>every service.</em></>}
        lede="Six core treatments, fixed prices agreed before we begin, and a team that explains everything in plain language. Choose a treatment to see exactly what happens, what it costs and who you will see."
        img={IMG.treatment} alt="Dentist treating a patient at Brightmere"
        facts={['From £45', 'Fixed prices', '0% finance available']} />
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Treatment catalogue" title={<>Every treatment,<br />priced up front</>}
          lede="Filter by the kind of care you need. Every card links to a full detail page and straight into online booking with that treatment pre-selected." />
        <div>
          <FilterRow cats={cats} filter={filter} setFilter={setFilter} />
          <div className="treat-grid">
            {TREATMENTS.map((t) => (
              <TreatCard key={t.id} t={t} hidden={!(filter.startsWith('All ') || TDETAIL[t.id].cat === filter)} />
            ))}
          </div>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="At a glance" title={<>Prices &amp; appointment times</>}
          lede="The same prices you will see in booking and on your treatment plan. Membership members save 15% on whitening and fillings." />
        <div className="table-card reveal">
          <table>
            <thead><tr><th>Treatment</th><th>Time</th><th>Price</th><th>Good to know</th><th></th></tr></thead>
            <tbody>
              {TREATMENTS.map((t) => (
                <tr key={t.id}>
                  <td>{t.name}</td>
                  <td data-label="Time">{t.mins} min</td>
                  <td data-label="Price"><b>from £{t.price}</b></td>
                  <td data-label="Good to know">{t.meta.join(' · ')}</td>
                  <td data-label=""><a className="link-arrow" href={'#/treatment/' + t.id}>Details →</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="How care works" title={<>From first visit<br />to lasting smile</>}
          lede="The same gentle rhythm at every appointment, whatever treatment you choose." />
        <StepGrid steps={[
          ['01', 'Smile assessment', 'We listen first, examine thoroughly, and show you what we see on screen.'],
          ['02', 'Care planning', 'Options in plain language, fixed prices, and time to decide — never pressure on the day.'],
          ['03', 'Gentle treatment', 'Stop signals, numbing gel and unhurried appointments as standard.'],
          ['04', 'Dental maintenance', 'Check-ups, cleans and reminders that keep your result — and your teeth — healthy.'],
        ]} />
      </div></section>
      <section className="page-sec"><div className="wrap">
        <div className="career-strip reveal">
          <div>
            <h2>Spread routine care with membership</h2>
            <p>£19 a month covers two check-ups and two cleans a year, 15% off whitening and fillings, priority emergency slots and worldwide emergency cover. 900+ members already spread their care this way.</p>
          </div>
          <div className="role-list">
            <a href="#/pricing">See membership &amp; pricing <span>→</span></a>
            <button className="btn btn-white" onClick={() => startBooking('checkup', null)}>Join &amp; book first visit</button>
          </div>
        </div>
      </div></section>
      <CtaBand title="Not sure which treatment you need?"
        text="Book a check-up and we will assess, explain and price everything before any treatment begins." />
    </div>
  );
}

export function TreatmentPage() {
  const { id } = useParams();
  const { startBooking } = useBooking();
  const t = treatment(id);
  if (!t) return <NotFoundPage />;
  const d = TDETAIL[id];
  const doc = dentist(d.dentist);
  const related = TREATMENTS.filter((x) => x.id !== id).slice(0, 3);
  return (
    <div className="page">
      <SubHero route="treatments"
        crumb={crumb(<a href="#/">Home</a>, <a href="#/treatments">Treatments</a>, t.name)}
        eyebrow={d.cat}
        title={<>{t.name}, <em>from £{t.price}.</em></>}
        lede={t.desc + ' Fixed price agreed before we begin — no surprise bills, ever.'}
        img={d.img} alt={t.name + ' at Brightmere Dental Studio'}
        facts={[t.mins + ' minutes', 'From £' + t.price, ...t.meta.slice(1)]} />
      <section className="page-sec"><div className="wrap split">
        <div className="photo reveal"><img src={d.img} alt={t.name + ' at Brightmere'} /></div>
        <div className="reveal">
          <span className="eyebrow">What it is</span>
          <h2>Everything included,<br />nothing hidden</h2>
          <p>{d.long}</p>
          <TickList items={d.includes} />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-ink" onClick={() => startBooking(t.id, null)}>Book {t.name.toLowerCase()}</button>
            <a className="btn btn-ghost" href="#/pricing">See pricing &amp; membership</a>
          </div>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Step by step" title={<>What to expect<br />at your visit</>}
          lede="Four calm stages, explained before each one happens. You can pause us at any point with a raised hand." />
        <StepGrid steps={d.steps.map((s, i) => ['0' + (i + 1), s[0], s[1]])} />
      </div></section>
      <section className="page-sec"><div className="wrap">
        <div className="value-grid">
          <article className="value-card reveal"><h3>Who it is for</h3><p>{d.good}</p></article>
          <article className="value-card alt reveal"><h3>Aftercare</h3><p>{d.after}</p></article>
          <article className="value-card reveal">
            <h3>Your dentist</h3>
            <p><b>{doc.name}</b> · {doc.role}<br />★ {doc.rate} from {doc.reviews} reviews</p>
            <a className="link-arrow" href={'#/dentist/' + doc.id}>Meet {doc.name.split(' ')[1]} →</a><br />
            <button className="btn btn-ink" style={{ minHeight: 46, padding: '10px 20px' }}
              onClick={() => startBooking(t.id, doc.id)}>Book with {doc.name.split(' ')[1]}</button>
          </article>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap faq-grid">
        <div className="reveal">
          <span className="eyebrow">Questions</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', margin: '14px 0 16px' }}>{t.name}, answered</h2>
          <p style={{ color: 'var(--mut)', maxWidth: '42ch', marginBottom: 22 }}>More questions? Call <a href="tel:+2349027657685" style={{ fontWeight: 800, color: 'var(--terradeep)' }}>+234 902 765 7685</a> — a human picks up.</p>
          <a className="btn btn-ink" href="#/faq">All FAQs</a>
        </div>
        <div className="reveal"><FaqList items={[...d.faqs, FAQS[1]]} /></div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Keep exploring" title="Related treatments"
          lede="Patients often pair this treatment with one of these." />
        <div className="treat-grid">{related.map((x) => <TreatCard key={x.id} t={x} />)}</div>
      </div></section>
      <CtaBand title="Ready when you are."
        text={'Book ' + t.name.toLowerCase() + ' online in under a minute — pick your dentist, day and time, and the slot is yours.'} />
    </div>
  );
}

export function DentistsPage() {
  return (
    <div className="page">
      <SubHero route="dentists"
        crumb={crumb(<a href="#/">Home</a>, 'Our dentists')}
        eyebrow="Meet your dentists"
        title={<>Advanced care,<br /><em>familiar faces.</em></>}
        lede="Four dentists, one hygienist team, zero judgement. Choose the dentist you would like to see — or let us match you with the first available appointment."
        img={IMG.reception} alt="Brightmere Dental Studio reception"
        facts={['4 dentists', '4.9 average rating', '1,180 verified reviews']} />
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="The team" title={<>Choose who<br />you would like to see</>}
          lede="Every Brightmere dentist works to the same gentle, explain-first standard — with their own specialisms on top." />
        <div className="doc-grid">{DENTISTS.map((d) => <DocCard key={d.id} d={d} />)}</div>
      </div></section>
      <section className="page-sec"><div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">Our philosophy</span>
          <h2>Explain first.<br />Treat second.</h2>
          <p>Every treatment plan is explained in plain language, priced before we begin, and paced around you. Nervous patients are our speciality: tell us, and we slow everything down.</p>
          <TickList items={[
            'Stop signal agreed before every treatment',
            'Fixed written quotes for larger plans',
            'Same dentist at every visit, wherever possible',
            'Evening appointments every Thursday',
          ]} />
          <a className="btn btn-ink" href="#/about">More about Brightmere</a>
        </div>
        <div className="photo reveal"><img src={IMG['hero-patient']} alt="Patient relaxing in a Brightmere treatment chair" /></div>
      </div></section>
      <section className="page-sec"><div className="wrap"><StatsBand /></div></section>
      <CtaBand title="Not sure who to book with?"
        text="Choose 'first available' in online booking and we will match you with the earliest appointment." />
    </div>
  );
}

export function DentistPage() {
  const { id } = useParams();
  const { startBooking } = useBooking();
  const d = dentist(id);
  if (!d) return <NotFoundPage />;
  const x = DDETAIL[id];
  const first = d.name.split(' ')[1];
  return (
    <div className="page">
      <SubHero route="dentists"
        crumb={crumb(<a href="#/">Home</a>, <a href="#/dentists">Dentists</a>, d.name)}
        eyebrow={d.role}
        title={<>{d.name}, <em>at your pace.</em></>}
        lede={d.bio}
        img={d.img} alt={'Portrait of ' + d.name}
        facts={['★ ' + d.rate + ' · ' + d.reviews + ' reviews', x.langs]} />
      <section className="page-sec"><div className="wrap split">
        <div className="photo reveal"><img src={d.img} alt={'Portrait of ' + d.name} style={{ objectPosition: 'top center' }} /></div>
        <div className="reveal">
          <span className="eyebrow">Profile</span>
          <h2>Meet {first}</h2>
          <p>{d.bio}</p>
          <p><b>Qualifications:</b> {x.quals}<br /><b>Languages:</b> {x.langs}</p>
          <blockquote style={{ fontFamily: 'Sora', fontSize: '1.3rem', fontWeight: 600, lineHeight: 1.4, margin: '22px 0' }}>“{x.quote}”</blockquote>
          <button className="btn btn-ink" onClick={() => startBooking(null, d.id)}>Book with {first}</button>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <div className="value-grid">
          <article className="value-card reveal"><h3>Specialisms</h3><TickList items={x.spec} /></article>
          <article className="value-card alt reveal">
            <h3>Patient rating</h3>
            <p style={{ fontFamily: 'Sora', fontSize: '2.6rem', fontWeight: 800, color: '#fff' }}>★ {d.rate}</p>
            <p>from {d.reviews} verified patient reviews</p>
            <a className="link-arrow" href="#/results" style={{ color: 'var(--lime)' }}>Read patient stories →</a>
          </article>
          <article className="value-card reveal">
            <h3>Good to know</h3>
            <p>Evening appointments on Thursdays. Nervous patients welcome — mention it in your booking notes and {first} will allow extra time.</p>
            <a className="link-arrow" href="#/contact">Opening hours &amp; directions →</a>
          </article>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Treatments" title={'Book with ' + first}
          lede={'The treatments ' + d.name + ' most often provides — booking opens with your dentist already selected.'} />
        <div className="treat-grid">{x.treats.map((tid) => <TreatCard key={tid} t={treatment(tid)} />)}</div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="The wider team" title="Meet the other dentists"
          lede="One shared diary and one standard of care, whoever you see." />
        <div className="doc-grid">{DENTISTS.filter((o) => o.id !== id).map((o) => <DocCard key={o.id} d={o} />)}</div>
      </div></section>
      <CtaBand title={'Book with ' + d.name}
        text="Live availability, instant confirmation, free rescheduling up to 24 hours before your visit." />
    </div>
  );
}

export function PricingPage() {
  const { startBooking } = useBooking();
  const [amt, setAmt] = useState(1895);
  const [term, setTerm] = useState(12);
  let monthly, total;
  if (term <= 12) { monthly = amt / term; total = amt; }
  else { const r = 0.099 / 12; monthly = amt * r / (1 - Math.pow(1 + r, -term)); total = monthly * term; }
  const rows = [
    ['Check-ups included', 'Pay per visit (£65)', '2 per year'],
    ['Cleans included', 'Pay per visit', '2 per year'],
    ['Whitening & fillings', 'Full price', '15% off'],
    ['Emergency appointments', 'Same-day slots held daily', 'Priority access'],
    ['Worldwide emergency cover', '—', 'Included'],
    ['Monthly cost', '£0', '£19 / month'],
  ];
  return (
    <div className="page">
      <SubHero route="pricing" theme="ink"
        crumb={crumb(<a href="#/">Home</a>, 'Pricing & membership')}
        eyebrow="Pricing & membership"
        title={<>Honest prices,<br /><em>agreed before we start.</em></>}
        lede="No surprise bills, ever. Pay per visit, or join the Brightmere membership and spread the cost of routine care monthly — 900+ members already do."
        img={IMG['smile-after']} alt="Bright white smile after whitening at Brightmere"
        facts={['Membership £19/month', '0% finance', 'Fixed quotes']} />
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Plans" title={<>Three simple ways<br />to pay for care</>}
          lede="Start with a single visit, cover the year with membership, or invest in your smile with finance." />
        <PriceCards />
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Full price list" title={<>Every treatment,<br />every price</>}
          lede="The complete list — the same figures in booking, on treatment plans and at the desk." />
        <div className="table-card reveal">
          <table>
            <thead><tr><th>Treatment</th><th>Time</th><th>Price</th><th>Member price</th><th></th></tr></thead>
            <tbody>
              {TREATMENTS.map((t) => {
                const mp = (t.id === 'whitening' || t.id === 'filling')
                  ? '£' + Math.round(t.price * .85) + ' (15% off)'
                  : (t.id === 'checkup' ? 'Included' : '£' + t.price);
                return (
                  <tr key={t.id}>
                    <td>{t.name}</td>
                    <td data-label="Time">{t.mins} min</td>
                    <td data-label="Price"><b>from £{t.price}</b></td>
                    <td data-label="Member price">{mp}</td>
                    <td data-label=""><button className="link-arrow" onClick={() => startBooking(t.id, null)}>Book →</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p style={{ color: 'var(--mut)', marginTop: 16, fontSize: '.92rem' }}>Clear aligner treatment from £1,895 and implant treatment plans are quoted fixed in writing after assessment.</p>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Compare" title={<>Pay per visit<br />vs. membership</>}
          lede="Membership suits anyone who attends twice a year — which is most of our patients." />
        <div className="table-card reveal">
          <table>
            <thead><tr><th></th><th>Pay per visit</th><th>Membership</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td data-label="Pay per visit">{r[1]}</td>
                  <td data-label="Membership"><span className="yes">{r[2]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <div className="calc reveal"><div className="calc-grid">
          <div>
            <span className="eyebrow">Finance calculator</span>
            <h2>Spread larger treatment, interest-free</h2>
            <p style={{ color: '#b9d4e2', maxWidth: '44ch' }}>Drag to your treatment cost and pick a term. 0% finance is available over 6 and 12 months; 24-month plans are shown at 9.9% APR for illustration.</p>
            <label htmlFor="calcAmt">Treatment cost: <span>£{amt.toLocaleString('en-GB')}</span></label>
            <input type="range" id="calcAmt" min="299" max="5000" step="1" value={amt}
              onChange={(e) => setAmt(+e.target.value)} />
            <label>Term</label>
            <div className="term-row">
              {[[6, '6 months · 0%'], [12, '12 months · 0%'], [24, '24 months · 9.9% APR']].map(([n, label]) => (
                <button key={n} className={'term' + (term === n ? ' on' : '')} onClick={() => setTerm(n)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="calc-out">
            <span style={{ fontWeight: 700, color: 'var(--mut)' }}>You would pay</span>
            <div className="big">£{Math.round(monthly).toLocaleString('en-GB')}</div>
            <p>per month for {term} months · £{Math.round(total).toLocaleString('en-GB')} total · {term <= 12 ? '0% APR' : '9.9% APR'}</p>
            <a className="btn btn-ink" href="#/book" style={{ marginTop: 16 }}>Book a consultation</a>
          </div>
        </div></div>
      </div></section>
      <section className="page-sec"><div className="wrap faq-grid">
        <div className="reveal">
          <span className="eyebrow">Questions</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', margin: '14px 0 16px' }}>Pricing, answered</h2>
          <a className="btn btn-ink" href="#/faq">All FAQs</a>
        </div>
        <div className="reveal">
          <FaqList items={[FAQS[1], FAQS[3],
            ['Can I cancel membership?', "Any time after your first 12 months, with 30 days' notice. Unused included visits do not roll over, so most members simply book their two visits early in the year."],
            ['Do you accept dental insurance?', 'We provide itemised receipts and completed claim forms for all major insurers; payment is taken at the studio and reclaimed from your insurer.'],
          ]} />
        </div>
      </div></section>
      <CtaBand title="Start with a £65 check-up."
        text="Know exactly where your smile stands — and exactly what anything else would cost — before you commit to a penny more." />
    </div>
  );
}

export function ResultsPage() {
  const extra = [
    { q: '“Six shades brighter in one visit and not a twinge of sensitivity. I keep catching my smile in shop windows.”', n: 'Priya S.', m: 'Teeth whitening with Dr Osei', img: IMG.whitening },
    { q: '“My implant feels like my own tooth. The staged plan and fixed quote meant I always knew what came next.”', n: 'Tom B.', m: 'Dental implant with Dr Hale', img: IMG['smile-close'] },
  ];
  const all = [...TESTI, ...extra];
  return (
    <div className="page">
      <SubHero route="results"
        crumb={crumb(<a href="#/">Home</a>, 'Smile results & stories')}
        eyebrow="Smile results"
        title={<>Real smiles,<br /><em>real stories.</em></>}
        lede="Drag the slider to see a whitening result, then hear it from the patients themselves — 2,400+ smiles cared for, 98% of patients stay with us year after year."
        img={IMG['smile-after']} alt="Bright white teeth after whitening at Brightmere"
        facts={['4–6 shades brighter', '98% stay with us', '4.9 average rating']} />
      <section className="page-sec"><div className="wrap"><ResultsTeaser moved /></div></section>
      <section className="page-sec"><div className="wrap"><StatsBand /></div></section>
      <section className="page-sec"><div className="wrap"><StoriesSection moved /></div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Patient stories" title={<>In their<br />own words</>}
          lede="Verified reviews from check-ups, whitening, aligners, implants and children's dentistry." />
        <div className="story-grid">
          {all.map((t) => (
            <article className="story-card reveal" key={t.n}>
              <span className="stars">★★★★★</span>
              <blockquote>{t.q}</blockquote>
              <div className="who">
                <img src={t.img} alt={'Portrait of ' + t.n} />
                <div><b style={{ fontFamily: 'Sora' }}>{t.n}</b><span>{t.m}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Inside the studio" title={<>The Brightmere<br />difference</>}
          lede="A calm, modern studio two minutes from Brightmere station — designed to make dentistry feel easy." />
        <Gallery items={[
          [IMG.reception, 'Reception & waiting area'],
          [IMG.treatment, 'Gentle, unhurried treatment'],
          [IMG.kids, 'Family dentistry'],
          [IMG['hero-patient'], 'Relax in the chair'],
          [IMG['smile-after'], 'Whitening results'],
          [IMG['smile-close'], 'Care that listens'],
        ]} />
      </div></section>
      <CtaBand title="Your smile could be next."
        text="Book whitening, aligners or a check-up online — and see your own before-and-after." />
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="page">
      <SubHero route="about" theme="terra"
        crumb={crumb(<a href="#/">Home</a>, 'About Brightmere')}
        eyebrow="About us"
        title={<>Transform your smile with care that <em>feels personal.</em></>}
        lede="Brightmere began with a simple frustration: dentistry that felt rushed, opaque and frightening. We built the studio we wanted to visit — gentle, modern and honest about prices."
        img={IMG.reception} alt="Brightmere Dental Studio reception and waiting area"
        facts={['Est. 2016', '14 Brightmere Lane', 'Open Mon–Sat']} />
      <section className="page-sec"><div className="wrap split">
        <div className="photo reveal">
          <img src={IMG.reception} alt="Inside Brightmere Dental Studio" />
          <span className="chip" style={{ position: 'absolute' }}></span>
        </div>
        <div className="reveal">
          <span className="eyebrow">Our story</span>
          <h2>A local studio,<br />built around patients</h2>
          <p>We are a trusted, local dental studio committed to providing families and individuals with personalised care, genuine compassion and professional service. Our goal is to make quality dental care accessible — offering the extra attention you deserve without the extra cost.</p>
          <p>Every treatment plan is explained in plain language, priced before we begin, and paced around you. Nervous patients are our speciality, children are genuinely welcome, and the same familiar faces look after you visit after visit.</p>
          <div className="call-row">
            <span className="rule"></span>
            <span><small>Book an appointment</small><a className="tel" href="tel:+2349027657685">+234 902 765 7685</a></span>
            <a className="btn btn-ink" href="#/book">Book online</a>
          </div>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap"><StatsBand /></div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="What we stand for" title={<>Values you can<br />feel in the chair</>}
          lede="Three promises shape every appointment at Brightmere." />
        <div className="value-grid">
          <article className="value-card reveal">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M12 21s-7-4.6-9-9a5.4 5.4 0 0 1 9-4 5.4 5.4 0 0 1 9 4c-2 4.4-9 9-9 9z" /></svg></div>
            <h3>Gentle, always</h3>
            <p>Stop signals, numbing gel, unhurried appointments. Comfort is a clinical outcome, not a luxury.</p>
          </article>
          <article className="value-card alt reveal">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></div>
            <h3>Honest about time &amp; money</h3>
            <p>Fixed prices before treatment, written quotes for larger plans, and appointments that start on time.</p>
          </article>
          <article className="value-card reveal">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="7.5" r="3.5" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M15.5 4.1a3.5 3.5 0 0 1 0 6.8" /></svg></div>
            <h3>Familiar faces</h3>
            <p>Four dentists who know your name, your history and exactly how you like your appointments paced.</p>
          </article>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Milestones" title="How Brightmere grew"
          lede="From one surgery and a waiting list to a studio caring for 2,400+ smiles." />
        <div className="timeline reveal">
          {[
            ['2016', 'Doors open on Brightmere Lane', 'Dr Osei opens a single-surgery studio with one promise: explain everything, price everything, rush nothing.'],
            ['2019', 'The smile studio launches', 'Whitening and clear aligners arrive, with 3D smile previews so patients see results before committing.'],
            ['2022', 'Implants in-house', 'Dr Hale joins, bringing implant surgery and restoration under one roof.'],
            ['2024', 'Membership passes 900', 'Families spread routine care monthly; evening Thursday appointments launch for commuters.'],
            ['2026', '2,400+ smiles and counting', 'Four dentists, a 4.9 average rating, and 98% of patients staying with us year after year.'],
          ].map((r) => (
            <div className="tl-row" key={r[0]}>
              <div className="yr">{r[0]}</div>
              <div><h3>{r[1]}</h3><p>{r[2]}</p></div>
            </div>
          ))}
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Clinic tour" title="Take a look around"
          lede="Bright, calm and step-free throughout — two minutes from Brightmere station." />
        <Gallery items={[
          [IMG.reception, 'Reception & waiting area'],
          [IMG.treatment, 'Treatment suites'],
          [IMG['hero-patient'], 'The chair, minus the fear'],
          [IMG.kids, 'Family appointments'],
          [IMG['smile-after'], 'Smile studio'],
          [IMG['smile-close'], 'Consultation room'],
        ]} />
      </div></section>
      <section className="page-sec"><div className="wrap">
        <div className="career-strip reveal">
          <div>
            <h2>Join the Brightmere team</h2>
            <p>We hire for gentleness as much as skill. If you believe dentistry should feel calm, honest and personal, we would love to hear from you.</p>
          </div>
          <div className="role-list">
            <a href="#/contact">Dental nurse (full-time) <span>Apply →</span></a>
            <a href="#/contact">Hygienist (2 days/week) <span>Apply →</span></a>
            <a href="#/contact">Front-of-house host <span>Apply →</span></a>
          </div>
        </div>
      </div></section>
      <CtaBand title="Come and see for yourself."
        text="Book a check-up, meet the team, and feel the difference a calmer studio makes." />
    </div>
  );
}

export function BlogPage() {
  const cats = ['All articles', ...new Set(ARTICLES.map((a) => a.cat))];
  const [filter, setFilter] = useState(cats[0]);
  const f = ARTICLES[0];
  return (
    <div className="page">
      <SubHero route="blog"
        crumb={crumb(<a href="#/">Home</a>, 'The Brightmere journal')}
        eyebrow="The Brightmere journal"
        title={<>Small habits,<br /><em>healthier smiles.</em></>}
        lede="Practical guidance from our dentists — the same advice we give in the chair, written down. Whitening, aligners, implants, children's dentistry and care for nervous patients."
        img={IMG.whitening} alt="Close-up of a bright, healthy smile"
        facts={['Written by our dentists', 'New articles monthly']} />
      <section className="page-sec"><div className="wrap split">
        <div className="photo reveal"><img src={f.img} alt={f.title} /></div>
        <div className="reveal">
          <span className="eyebrow">Featured · {f.cat}</span>
          <h2>{f.title}</h2>
          <p>{f.excerpt}</p>
          <p style={{ fontWeight: 700, color: 'var(--ink)' }}>{dentist(f.author).name} · {f.date} · {f.mins} min read</p>
          <a className="btn btn-ink" href={'#/article/' + f.slug}>Read the article</a>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="All articles" title={<>Advice from<br />the chair</>}
          lede="Filter by topic, or browse the full journal." />
        <div>
          <FilterRow cats={cats} filter={filter} setFilter={setFilter} />
          <div className="blog-grid">
            {ARTICLES.map((a) => (
              <PostCard key={a.slug} a={a} hidden={!(filter.startsWith('All ') || a.cat === filter)} />
            ))}
          </div>
        </div>
      </div></section>
      <CtaBand title="Prefer advice in person?"
        text="Book a check-up and ask us anything — every visit ends with a plain-language plan." />
    </div>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const { startBooking } = useBooking();
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return <NotFoundPage />;
  const author = dentist(a.author);
  const related = ARTICLES.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <div className="page">
      <SubHero route="blog" theme="ink"
        crumb={crumb(<a href="#/">Home</a>, <a href="#/blog">Journal</a>, a.cat)}
        eyebrow={a.cat + ' · ' + a.mins + ' min read'}
        title={a.title}
        lede={a.excerpt}
        img={a.img} alt={a.title}
        facts={[author.name, a.date]} />
      <section className="page-sec"><div className="wrap">
        <article className="article-body reveal">
          {a.body.map((b, i) => (b[0] === 'pull'
            ? <p className="pull" key={i}>{b[1]}</p>
            : <React.Fragment key={i}><h2>{b[0]}</h2><p>{b[1]}</p></React.Fragment>))}
        </article>
        <div className="author-card reveal">
          <img src={author.img} alt={'Portrait of ' + author.name} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <b style={{ fontFamily: 'Sora' }}>Written by {author.name}</b>
            <p>{author.role} at Brightmere Dental Studio. ★ {author.rate} from {author.reviews} patient reviews.</p>
          </div>
          <span style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn btn-ghost" href={'#/dentist/' + author.id}>View profile</a>
            <button className="btn btn-ink" onClick={() => startBooking(null, author.id)}>Book with {author.name.split(' ')[1]}</button>
          </span>
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Keep reading" title={<>More from<br />the journal</>} />
        <div className="blog-grid">{related.map((x) => <PostCard key={x.slug} a={x} />)}</div>
      </div></section>
      <CtaBand title="Questions about your smile?"
        text="Book a check-up or message the team — we reply within one working day." />
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="page">
      <SubHero route="contact"
        crumb={crumb(<a href="#/">Home</a>, 'Contact & directions')}
        eyebrow="Visit us"
        title={<>Find your way to a <em>brighter smile.</em></>}
        lede="Two minutes from Brightmere station, with step-free access and evening appointments on Thursdays. Call, message, or book online — a human always picks up."
        img={IMG.reception} alt="Brightmere Dental Studio reception"
        facts={['14 Brightmere Lane', 'Mon–Sat', 'Step-free access']} />
      <section className="page-sec"><div className="wrap"><ContactSection moved /></div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Getting here" title={<>Directions &amp; parking</>}
          lede="However you travel, we are easy to reach — and easy to get into." />
        <div className="dir-grid">
          {[
            ['By train', 'Brightmere station is a two-minute walk. Turn left out of the main exit; we are on Brightmere Lane, opposite the green.'],
            ['By bus', 'Routes 37, 155 and 345 stop at Brightmere Lane, directly outside the studio.'],
            ['By car', 'A public car park sits on Brightmere Lane, 100 metres from our door, with Blue Badge bays closest to the entrance.'],
            ['By bike & on foot', 'Secure bike parking outside, step-free access throughout, and a ground-floor accessible surgery.'],
          ].map((d) => (
            <article className="step-card reveal" key={d[0]}><h3>{d[0]}</h3><p>{d[1]}</p></article>
          ))}
        </div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Opening hours" title="When we are open"
          lede="Emergency slots are held every day — call from 8:30am for same-day care." />
        <div className="table-card reveal">
          <table>
            <thead><tr><th>Day</th><th>Hours</th><th>Notes</th></tr></thead>
            <tbody>
              {[
                ['Monday – Wednesday', '8:30am – 5:30pm', ''],
                ['Thursday', '8:30am – 8:00pm', 'Late evening appointments'],
                ['Friday', '8:30am – 5:30pm', ''],
                ['Saturday', '9:00am – 2:00pm', 'Family appointments'],
                ['Sunday', 'Closed', 'Emergencies: call for advice'],
              ].map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td data-label="Hours"><b>{r[1]}</b></td>
                  <td data-label="Notes">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div></section>
      <CtaBand title="In pain right now?"
        text="Call +234 902 765 7685 from 8:30am — we hold same-day emergency slots every day we are open." />
    </div>
  );
}

export function BookPage() {
  const { initFromQuery } = useBooking();
  const [params] = useSearchParams();
  const query = params.toString();
  useEffect(() => {
    const q = new URLSearchParams(query);
    initFromQuery(q.get('treatment'), q.get('dentist'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);
  return (
    <div className="page">
      <SubHero route="book" theme="ink"
        crumb={crumb(<a href="#/">Home</a>, 'Book an appointment')}
        eyebrow="Book online"
        title={<>Your appointment,<br /><em>in under a minute.</em></>}
        lede="Pick a treatment, a dentist and a time that suits you. Live availability — a slot you book is a slot that is yours, confirmed instantly with a booking reference."
        img={IMG['hero-patient']} alt="Patient relaxing in a Brightmere treatment chair"
        facts={['Instant confirmation', 'Free rescheduling to 24h before', 'Reminders by text & email']} />
      <section className="page-sec"><div className="wrap"><BookSection moved /></div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="After you book" title="What happens next"
          lede="Three simple steps between booking and your brighter smile." />
        <StepGrid steps={[
          ['01', 'Confirmation', 'Your reference arrives by email and text the moment you book.'],
          ['02', 'Reminders', 'A friendly reminder 48 hours and 3 hours before your visit.'],
          ['03', 'Arrive & relax', 'Come 5 minutes early. Tell us if you are nervous — we adapt.'],
          ['04', 'Your plan', 'Leave with a plain-language summary and fixed prices for next steps.'],
        ]} />
      </div></section>
      <section className="page-sec"><div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">Good to know</span>
          <h2>Booking policies,<br />in plain language</h2>
          <TickList items={[
            'Free rescheduling or cancellation up to 24 hours before',
            'Your old slot is released instantly; your reference stays the same',
            'Nervous? Add a note when booking and we allow extra time',
            'Membership members get priority emergency access',
          ]} />
          <a className="btn btn-ghost" href="#/faq">Read the FAQ</a>
        </div>
        <div className="photo reveal"><img src={IMG.reception} alt="Brightmere Dental Studio reception" /></div>
      </div></section>
      <CtaBand title="Prefer to talk first?"
        text="Call +234 902 765 7685 or send us a message — we reply within one working day." />
    </div>
  );
}

export function FaqPage() {
  const extra = [
    ['Do you offer sedation?', 'Yes, for longer or surgical treatments. We discuss options at your consultation and agree what will keep you most comfortable.'],
    ['What payment methods do you accept?', 'Cards, contactless and bank transfer. Membership is collected monthly by Direct Debit, and 0% finance is available over 6 and 12 months.'],
    ['Is the studio accessible?', 'Fully. Step-free access throughout, a ground-floor accessible surgery, and hearing-loop support at reception.'],
  ];
  return (
    <div className="page">
      <SubHero route="faq"
        crumb={crumb(<a href="#/">Home</a>, 'FAQ')}
        eyebrow="Questions"
        title={<>Everything patients<br /><em>ask us.</em></>}
        lede="Nervous patients, prices, emergencies, children, parking — the questions we hear every week, answered honestly. Anything else, call +234 902 765 7685."
        img={IMG['smile-close']} alt="Patient talking with the Brightmere team"
        facts={['A human picks up', 'Replies within one working day']} />
      <section className="page-sec"><div className="wrap faq-grid">
        <div className="reveal">
          <span className="eyebrow">FAQ</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', margin: '14px 0 16px' }}>Answers, without the jargon</h2>
          <p style={{ color: 'var(--mut)', maxWidth: '42ch', marginBottom: 22 }}>Still unsure? Message the team or book a check-up and ask in person.</p>
          <span style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-ink" href="#/book">Book a visit</a>
            <a className="btn btn-ghost" href="#/contact">Contact us</a>
          </span>
        </div>
        <div className="reveal"><FaqList items={[...FAQS, ...extra]} /></div>
      </div></section>
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Explore" title="Popular pages"
          lede="The pages patients visit most after the FAQ." />
        <div className="value-grid">
          <article className="value-card reveal">
            <h3>Treatments &amp; prices</h3>
            <p>Every treatment with fixed prices, durations and step-by-step detail pages.</p>
            <a className="link-arrow" href="#/treatments">Explore treatments →</a>
          </article>
          <article className="value-card alt reveal">
            <h3>Pricing &amp; membership</h3>
            <p>£19/month membership, full price list and an interest-free finance calculator.</p>
            <a className="link-arrow" href="#/pricing" style={{ color: 'var(--lime)' }}>See pricing →</a>
          </article>
          <article className="value-card reveal">
            <h3>Smile results</h3>
            <p>Drag the before-and-after slider and read verified patient stories.</p>
            <a className="link-arrow" href="#/results">See results →</a>
          </article>
        </div>
      </div></section>
      <CtaBand title="Ready to book?"
        text="Online booking takes under a minute, with instant confirmation." />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="page">
      <SubHero route="" theme="ink"
        crumb={crumb(<a href="#/">Home</a>, 'Page not found')}
        eyebrow="Page not found"
        title={<>That page seems to have <em>drifted.</em></>}
        lede="The page you are looking for is not here — but your brighter smile still is. Head back home, explore treatments, or book an appointment."
        img={IMG['smile-after']} alt="Bright smile at Brightmere Dental Studio"
        facts={null} />
      <section className="page-sec"><div className="wrap">
        <SecHead eyebrow="Popular pages" title={<>Where would<br />you like to go?</>} />
        <div className="value-grid">
          <article className="value-card reveal">
            <h3>Treatments</h3>
            <p>Check-ups, whitening, aligners, implants and family care — priced up front.</p>
            <a className="link-arrow" href="#/treatments">Explore treatments →</a>
          </article>
          <article className="value-card alt reveal">
            <h3>Book an appointment</h3>
            <p>Live availability and instant confirmation, in under a minute.</p>
            <a className="link-arrow" href="#/book" style={{ color: 'var(--lime)' }}>Book online →</a>
          </article>
          <article className="value-card reveal">
            <h3>Contact us</h3>
            <p>Directions, opening hours and a message form answered within one working day.</p>
            <a className="link-arrow" href="#/contact">Contact &amp; directions →</a>
          </article>
        </div>
      </div></section>
    </div>
  );
}
