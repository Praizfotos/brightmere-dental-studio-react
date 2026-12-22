import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { BookingProvider, useBooking, treatment, dentist } from './booking.jsx';
import { ARTICLES } from './data.js';
import { Footer } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import {
  TreatmentsPage, TreatmentPage, DentistsPage, DentistPage, PricingPage,
  ResultsPage, AboutPage, BlogPage, ArticlePage, ContactPage, BookPage,
  FaqPage, NotFoundPage,
} from './pages/Pages.jsx';

const TITLES = {
  '/': 'Brightmere Dental Studio — A brighter smile, gently done',
  '/treatments': 'Treatments & Prices — Brightmere Dental Studio',
  '/dentists': 'Our Dentists — Brightmere Dental Studio',
  '/pricing': 'Pricing & Membership — Brightmere Dental Studio',
  '/results': 'Smile Results & Patient Stories — Brightmere Dental Studio',
  '/about': 'About Brightmere Dental Studio',
  '/blog': 'The Brightmere Journal — Dental Advice',
  '/contact': 'Contact & Directions — Brightmere Dental Studio',
  '/book': 'Book an Appointment — Brightmere Dental Studio',
  '/faq': 'FAQ — Brightmere Dental Studio',
};

function titleFor(pathname) {
  if (TITLES[pathname]) return TITLES[pathname];
  const seg = pathname.split('/').filter(Boolean);
  if (seg[0] === 'treatment' && treatment(seg[1])) return treatment(seg[1]).name + ' — Brightmere Dental Studio';
  if (seg[0] === 'dentist' && dentist(seg[1])) return dentist(seg[1]).name + ' — Brightmere Dental Studio';
  if (seg[0] === 'article') {
    const a = ARTICLES.find((x) => x.slug === seg[1]);
    if (a) return a.title + ' — Brightmere Journal';
  }
  return 'Page not found — Brightmere Dental Studio';
}

function usePageEffects() {
  const location = useLocation();
  useEffect(() => {
    document.title = titleFor(location.pathname);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px 18% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    const revealFallback = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }, 900);

    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        const target = parseFloat(en.target.dataset.count);
        const dec = +(en.target.dataset.dec || 0);
        let t0 = null;
        const tick = (ts) => {
          if (!t0) t0 = ts;
          const p = Math.min(1, (ts - t0) / 1400);
          const v = target * (1 - Math.pow(1 - p, 3));
          en.target.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-GB');
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: .5 });
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));
    const countFallback = setTimeout(() => {
      document.querySelectorAll('[data-count]').forEach((el) => {
        const target = parseFloat(el.dataset.count);
        const dec = +(el.dataset.dec || 0);
        if (parseFloat(el.textContent.replace(/,/g, '')) !== target) {
          el.textContent = dec ? target.toFixed(dec) : target.toLocaleString('en-GB');
        }
      });
    }, 3200);

    return () => {
      io.disconnect();
      cio.disconnect();
      clearTimeout(revealFallback);
      clearTimeout(countFallback);
    };
  }, [location.pathname]);
}

function Shell() {
  usePageEffects();
  const { toastMsg, toastShow } = useBooking();
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/treatments" element={<TreatmentsPage />} />
        <Route path="/treatment/:id" element={<TreatmentPage />} />
        <Route path="/dentists" element={<DentistsPage />} />
        <Route path="/dentist/:id" element={<DentistPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/article/:slug" element={<ArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/faq" element={<FaqPage />} />
        {/* legacy in-page anchors from the original single-page version */}
        <Route path="/services" element={<Navigate to="/treatments" replace />} />
        <Route path="/stories" element={<Navigate to="/results" replace />} />
        <Route path="/top" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <div className={'toast' + (toastShow ? ' show' : '')} role="status" aria-live="polite">{toastMsg}</div>
    </>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <Shell />
    </BookingProvider>
  );
}
