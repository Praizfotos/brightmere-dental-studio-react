import React, { createContext, useContext, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TREATMENTS, DENTISTS, SLOTS, SEED_APPOINTMENTS } from './data.js';

export const treatment = (id) => TREATMENTS.find((t) => t.id === id);
export const dentist = (id) => DENTISTS.find((d) => d.id === id);
export const dstr = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
export const fmtDate = (ds) => new Date(ds + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function seededTaken(date, time, dentistId) {
  const s = date + time + dentistId;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 5 === 0;
}

const Ctx = createContext(null);
export const useBooking = () => useContext(Ctx);

const freshBk = (t, d) => ({
  step: t ? (d ? 3 : 2) : 1,
  treatment: t || null,
  dentist: d || 'any',
  date: dstr(addDays(1)),
  time: null,
  confirmed: null,
});

export function BookingProvider({ children }) {
  const [appointments, setAppointments] = useState(() =>
    SEED_APPOINTMENTS.map((a) => ({ ...a, date: dstr(addDays(a.date)) }))
  );
  const [bk, setBk] = useState(() => freshBk(null, null));
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);
  const seq = useRef(100);
  const pendingRef = useRef(false);
  const navigate = useNavigate();

  const toast = (msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 3600);
  };

  const slotTaken = (date, time, dentistId, ignoreId) => {
    if (dentistId !== 'any' && seededTaken(date, time, dentistId)) return true;
    const busy = appointments.filter((a) =>
      a.date === date && a.time === time && a.status !== 'cancelled' && a.id !== ignoreId &&
      (dentistId === 'any' || a.dentist === dentistId));
    if (dentistId === 'any') {
      const free = DENTISTS.filter((d) => !seededTaken(date, time, d.id) && !busy.some((a) => a.dentist === d.id));
      return free.length === 0;
    }
    return busy.length > 0;
  };

  const assignDentist = (date, time, ignoreId) => {
    const free = DENTISTS.filter((d) => !slotTaken(date, time, d.id, ignoreId));
    return free.length ? free[0].id : null;
  };

  const startBooking = (treatmentId, dentistId) => {
    setBk(freshBk(treatmentId, dentistId));
    pendingRef.current = true;
    const q = [treatmentId ? 'treatment=' + treatmentId : '', dentistId ? 'dentist=' + dentistId : ''].filter(Boolean).join('&');
    navigate('/book' + (q ? '?' + q : ''));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const initFromQuery = (treatmentId, dentistId) => {
    if (pendingRef.current) { pendingRef.current = false; return; }
    if (treatmentId || dentistId) setBk(freshBk(treatmentId, dentistId));
  };

  const confirmBooking = (name, email, phone) => {
    if (slotTaken(bk.date, bk.time, bk.dentist, null)) {
      toast('Sorry — that time was just taken. Please pick another.');
      setBk((b) => ({ ...b, time: null, step: 3 }));
      return false;
    }
    const docId = bk.dentist === 'any' ? assignDentist(bk.date, bk.time, null) : bk.dentist;
    if (!docId) {
      toast('Sorry — that time was just taken. Please pick another.');
      setBk((b) => ({ ...b, time: null, step: 3 }));
      return false;
    }
    const ref = 'BM-' + Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
    const appt = { id: ++seq.current, ref, patient: name, treatment: bk.treatment, dentist: docId, date: bk.date, time: bk.time, status: 'confirmed', mine: true };
    setAppointments((list) => [...list, appt]);
    setBk((b) => ({ ...b, confirmed: appt }));
    toast('Booked — reference ' + ref);
    return true;
  };

  const value = useMemo(() => ({
    appointments, bk, setBk, toast, toastMsg, toastShow,
    slotTaken, startBooking, initFromQuery, confirmBooking,
    resetBooking: () => setBk(freshBk(null, null)),
  }), [appointments, bk, toastMsg, toastShow]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function nextDays() {
  const out = [];
  const d = new Date();
  let added = 0;
  while (added < 7) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) { out.push(new Date(d)); added++; }
  }
  return out;
}

export function BookingPanel() {
  const { bk, setBk, slotTaken, toast, confirmBooking, resetBooking } = useBooking();
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [bad, setBad] = useState({});

  const summary = () => {
    const t = treatment(bk.treatment);
    const d = bk.dentist === 'any' ? 'First available dentist' : dentist(bk.dentist).name;
    return (
      <div className="summary"><b>{t.name}</b> · £{t.price} · {t.mins} min<br />
        {d} · {fmtDate(bk.date)}{bk.time ? ' at ' + bk.time : ''}</div>
    );
  };

  if (bk.confirmed) {
    const a = bk.confirmed;
    return (
      <div className="panel">
        <div className="confirm">
          <div className="tick"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round"><path d="M4.5 12.5l5 5L19.5 7" /></svg></div>
          <h3>You're booked in, {a.patient.split(' ')[0]}.</h3>
          <p className="hint" style={{ margin: '8px 0 0' }}>{treatment(a.treatment).name} with {dentist(a.dentist).name}<br />{fmtDate(a.date)} at {a.time} · 14 Brightmere Lane</p>
          <div className="ref">{a.ref}</div>
          <p className="hint">A confirmation is on its way to your email and phone. Please arrive 5 minutes early.</p>
          <div className="panel-foot" style={{ justifyContent: 'center' }}>
            <button className="btn btn-ink" onClick={resetBooking}>Book another visit</button>
            <a className="btn btn-ghost" href="#/treatments">Explore treatments</a>
          </div>
        </div>
      </div>
    );
  }

  if (bk.step === 1) {
    return (
      <div className="panel">
        <h3>What do you need?</h3>
        <p className="hint">Choose a treatment — prices are fixed and agreed before we begin.</p>
        <div className="opt-grid">
          {TREATMENTS.map((t) => (
            <button key={t.id} className={'opt' + (bk.treatment === t.id ? ' sel' : '')}
              onClick={() => setBk((b) => ({ ...b, treatment: t.id }))}>
              <span className="p">£{t.price}</span><b>{t.name}</b><span>{t.mins} minutes</span>
            </button>
          ))}
        </div>
        <div className="panel-foot"><span></span>
          <button className="btn btn-ink" disabled={!bk.treatment} style={bk.treatment ? undefined : { opacity: .4 }}
            onClick={() => bk.treatment && setBk((b) => ({ ...b, step: 2 }))}>Choose dentist →</button>
        </div>
      </div>
    );
  }

  if (bk.step === 2) {
    return (
      <div className="panel">
        <h3>Who would you like to see?</h3>
        <p className="hint">Pick a familiar face, or take the first available appointment.</p>
        <div className="opt-grid">
          <button className={'opt' + (bk.dentist === 'any' ? ' sel' : '')}
            onClick={() => setBk((b) => ({ ...b, dentist: 'any', time: null }))}>
            <b>First available</b><span>Fastest appointment</span>
          </button>
          {DENTISTS.map((d) => (
            <button key={d.id} className={'opt' + (bk.dentist === d.id ? ' sel' : '')}
              onClick={() => setBk((b) => ({ ...b, dentist: d.id, time: null }))}>
              <span className="p">★ {d.rate}</span><b>{d.name}</b><span>{d.role}</span>
            </button>
          ))}
        </div>
        <div className="panel-foot">
          <button className="btn btn-ghost" onClick={() => setBk((b) => ({ ...b, step: 1 }))}>← Back</button>
          <button className="btn btn-ink" onClick={() => setBk((b) => ({ ...b, step: 3 }))}>Choose date &amp; time →</button>
        </div>
      </div>
    );
  }

  if (bk.step === 3) {
    const days = nextDays();
    const date = days.some((d) => dstr(d) === bk.date) ? bk.date : dstr(days[0]);
    return (
      <div className="panel">
        <h3>Pick a day &amp; time</h3>
        <p className="hint">Greyed-out times are already taken — what you see is our live diary.</p>
        {summary()}
        <div className="day-row">
          {days.map((d) => {
            const ds = dstr(d);
            return (
              <button key={ds} className={'day' + (date === ds ? ' sel' : '')}
                onClick={() => setBk((b) => ({ ...b, date: ds, time: null }))}>
                <small>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>{d.getDate()}</b>
                <small>{d.toLocaleDateString('en-GB', { month: 'short' })}</small>
              </button>
            );
          })}
        </div>
        <div className="slot-grid">
          {SLOTS.map((s) => {
            const taken = slotTaken(date, s, bk.dentist, null);
            return (
              <button key={s} className={'slot' + (bk.time === s ? ' sel' : '')} disabled={taken}
                onClick={() => setBk((b) => ({ ...b, date, time: s }))}>{s}</button>
            );
          })}
        </div>
        <div className="panel-foot">
          <button className="btn btn-ghost" onClick={() => setBk((b) => ({ ...b, step: 2 }))}>← Back</button>
          <button className="btn btn-ink" disabled={!bk.time} style={bk.time ? undefined : { opacity: .4 }}
            onClick={() => bk.time && setBk((b) => ({ ...b, date, step: 4 }))}>Your details →</button>
        </div>
      </div>
    );
  }

  const submit = () => {
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.replace(/[\s-]/g, '');
    const checks = { fName: name.length >= 3, fEmail: validEmail(email), fPhone: /^(\+44|0)7\d{9}$/.test(phone) };
    setBad({ fName: !checks.fName, fEmail: !checks.fEmail, fPhone: !checks.fPhone });
    if (!checks.fName || !checks.fEmail || !checks.fPhone) { toast('Please check the highlighted details.'); return; }
    confirmBooking(name, email, phone);
  };

  return (
    <div className="panel">
      <h3>Almost done</h3>
      <p className="hint">We only use these details for your appointment and reminders.</p>
      {summary()}
      <div className={'field' + (bad.fName ? ' bad' : '')} id="fName">
        <label htmlFor="bkName">Full name</label>
        <input id="bkName" autoComplete="name" placeholder="Alex Morgan" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <span className="err">Please enter your full name.</span>
      </div>
      <div className="two">
        <div className={'field' + (bad.fEmail ? ' bad' : '')} id="fEmail">
          <label htmlFor="bkEmail">Email</label>
          <input id="bkEmail" type="email" autoComplete="email" placeholder="alex@example.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <span className="err">Please enter a valid email.</span>
        </div>
        <div className={'field' + (bad.fPhone ? ' bad' : '')} id="fPhone">
          <label htmlFor="bkPhone">Mobile</label>
          <input id="bkPhone" type="tel" autoComplete="tel" placeholder="07700 900123" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <span className="err">Please enter a valid mobile number.</span>
        </div>
      </div>
      <div className="field">
        <label htmlFor="bkNotes">Anything we should know? <span style={{ color: 'var(--mut)', fontWeight: 500 }}>(optional — nerves, access needs…)</span></label>
        <input id="bkNotes" placeholder="e.g. I get anxious at the dentist" value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      </div>
      <div className="panel-foot">
        <button className="btn btn-ghost" onClick={() => setBk((b) => ({ ...b, step: 3 }))}>← Back</button>
        <button className="btn btn-lime" onClick={submit}>Confirm booking</button>
      </div>
    </div>
  );
}

export function BookSection({ moved }) {
  const { bk } = useBooking();
  const stepClass = (n) => (bk.confirmed ? 'done' : n === bk.step ? 'on' : n < bk.step ? 'done' : '');
  return (
    <section id="book" className={moved ? 'moved-sec' : undefined} style={moved ? undefined : { paddingTop: 0 }}>
      <div className="wrap">
        <div className="book-shell reveal">
          <div className="book-grid">
            <div>
              <span className="eyebrow">Book online</span>
              <h2 id="bookTitle">Your appointment, in under a minute</h2>
              <p className="lead">Pick a treatment, a dentist and a time that suits you. Live availability — a slot you book is a slot that's yours.</p>
              <ul className="perks">
                {['Instant confirmation with booking reference', 'Free rescheduling up to 24h before', 'Reminders by text and email', 'Nervous? Tell us in the notes — we adapt'].map((p) => (
                  <li key={p}><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round"><path d="M5 13l4 4L19 7" /></svg>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="steps">
                <span className={stepClass(1)}>1 · Treatment</span>
                <span className={stepClass(2)}>2 · Dentist</span>
                <span className={stepClass(3)}>3 · Date &amp; time</span>
                <span className={stepClass(4)}>4 · Your details</span>
              </div>
              <BookingPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
