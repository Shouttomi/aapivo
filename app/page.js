'use client';

import { useEffect } from 'react';
import Background from './Background';

const services = [
  { no: '01', title: 'Web Development', desc: 'Fast, responsive websites and web apps, from marketing sites to complex, data-driven platforms.' },
  { no: '02', title: 'ERP & Internal Tools', desc: 'Custom systems that run your operations: inventory, orders, dashboards and reporting in one place.' },
  { no: '03', title: 'Mobile App Development', desc: 'Mobile-first apps with real-time data, smooth UX and payments, built to ship and scale.' },
  { no: '04', title: 'UI / UX Design', desc: 'Clean, intuitive interfaces designed around your users, from first wireframe to polished product.' },
];

const steps = [
  { no: 'STEP 01', title: 'Discover', desc: 'We learn your business, users and goals, then map the scope and what success looks like.' },
  { no: 'STEP 02', title: 'Design', desc: 'We turn ideas into wireframes and a clear, on-brand interface you can react to early.' },
  { no: 'STEP 03', title: 'Build', desc: 'We develop in fast iterations with regular check-ins, so there are no surprises.' },
  { no: 'STEP 04', title: 'Launch', desc: 'We ship, test and hand over, and stay on for support as you grow.' },
];

const Monogram = ({ size = 30, footer = false }) => (
  <svg className="mono" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
    <rect className="tile" width="120" height="120" rx="30" style={footer ? { fill: '#1f1f21' } : undefined} />
    <circle className="mark" cx="51" cy="72" r="24" />
    <circle className="eye" cx="51" cy="72" r="10" />
    <rect className="mark" x="67" y="40" width="14" height="56" rx="7" />
  </svg>
);

export default function Home() {
  useEffect(() => {
    const nav = document.getElementById('nav');
    const onNav = () => nav && nav.classList.toggle('scrolled', window.scrollY > 28);
    window.addEventListener('scroll', onNav, { passive: true });
    onNav();
    return () => window.removeEventListener('scroll', onNav);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('aapivo-theme', next); } catch (e) {}
    window.dispatchEvent(new CustomEvent('aapivo-theme', { detail: next }));
  };

  return (
    <>
      <Background />
      <div className="wrap">
        <nav id="nav">
          <a href="#top" className="logo" aria-label="aapivo home">
            <Monogram size={30} />
            <span>aapivo<span className="accent">.</span></span>
          </a>
          <div className="navlinks">
            <a href="#services" className="navlink">Services</a>
            <a href="#work" className="navlink">Work</a>
            <a href="tel:+919376403484" className="avail"><span className="dot" />Available</a>
            <button type="button" className="theme-toggle" aria-label="Toggle dark mode" title="Toggle theme" onClick={toggleTheme}>
              <svg className="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
              <svg className="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" /></svg>
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section id="top" className="hero">
          <div className="eyebrow">Web &amp; ERP Studio</div>
          <h1>We build websites and ERP systems for growing businesses.</h1>
          <p className="lede">aapivo is a web and software studio. We take ideas from first sketch to shipped product, thoughtfully, and fast.</p>
          <div className="btns">
            <a href="#work" className="btn btn-dark">See our work <span style={{ fontSize: 17 }}>↓</span></a>
            <a href="https://wa.me/919376403484?text=Hey%2C%20I%20want%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" className="btn btn-line">Start a project</a>
          </div>
          <div className="scroll-ind"><span className="mouse"><span /></span>Scroll</div>
        </section>

        {/* SERVICES */}
        <section id="services" className="sec-pad">
          <div className="sec-head">
            <h2>What we do</h2>
            <span className="sec-note">From a single landing page to a full internal operations platform.</span>
          </div>
          <div className="services">
            {services.map((s) => (
              <div className="svc" key={s.no}>
                <div className="svc-no">{s.no}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="sec-pad">
          <div className="sec-head">
            <h2>Selected work</h2>
            <span style={{ fontSize: 14, color: 'var(--mute)', fontWeight: 500 }}>01 / 02</span>
          </div>

          <article className="proj">
            <div className="proj-media">
              <div className="browser">
                <div className="browser-bar"><i /><i /><i /><span className="browser-url">digital-menu-eta-five.vercel.app</span></div>
                <a href="https://digital-menu-eta-five.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open Menu ERP live site" className="frame">
                  <iframe src="https://digital-menu-eta-five.vercel.app/" title="Menu ERP live preview" loading="lazy" scrolling="no" tabIndex={-1} />
                  <span className="overlay"><span className="pill-cta">Open live site <span className="accent">↗</span></span></span>
                </a>
              </div>
            </div>
            <div className="proj-info">
              <div className="proj-no">01</div>
              <h3>Menu ERP</h3>
              <p>A digital menu and restaurant ERP with real-time ordering, kitchen display, and analytics unified in one fast, intuitive system.</p>
              <div className="tags"><span className="tag">Next.js</span><span className="tag">ERP</span><span className="tag">Realtime</span><span className="tag">Dashboard</span></div>
              <a href="https://digital-menu-eta-five.vercel.app/" target="_blank" rel="noopener noreferrer" className="visit">Visit live site <span className="accent">↗</span></a>
            </div>
          </article>

          <article className="proj rev">
            <div className="proj-info">
              <div className="proj-no">02</div>
              <h3>Turf Booking App</h3>
              <p>A mobile-first booking app for sports turfs. Browse open slots, pick a time, and reserve in seconds with live availability.</p>
              <div className="tags"><span className="tag">Mobile App</span><span className="tag">Booking</span><span className="tag">Realtime</span><span className="tag">Payments</span></div>
              <a href="https://turf-app-xi.vercel.app/" target="_blank" rel="noopener noreferrer" className="visit">Visit live site <span className="accent">↗</span></a>
            </div>
            <div className="phone-wrap">
              <div className="phone-live">
                <a href="https://turf-app-xi.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open Turf Booking App live site" className="phone-screen">
                  <iframe src="https://turf-app-xi.vercel.app/" title="Turf Booking App live preview" loading="lazy" scrolling="no" tabIndex={-1} />
                  <span className="overlay"><span className="pill-cta">Open live site <span className="accent">↗</span></span></span>
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* PROCESS */}
        <section id="process" className="sec-pad" style={{ paddingBottom: 'clamp(40px,8vh,90px)' }}>
          <div className="sec-head">
            <h2>How we work</h2>
            <span style={{ fontSize: 14, color: 'var(--mute)', fontWeight: 500 }}>A simple, transparent process</span>
          </div>
          <div className="steps">
            {steps.map((st) => (
              <div className="step" key={st.no}>
                <div className="step-no">{st.no}</div>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer>
          <div className="foot-inner">
            <div className="eyebrow">Let&apos;s talk</div>
            <a href="tel:+919376403484" className="foot-h1">Let&apos;s build<br />something.</a>
            <div className="foot-btns">
              <a href="tel:+919376403484" className="btn foot-call">Call +91 93764 03484</a>
              <a href="https://wa.me/919376403484" target="_blank" rel="noopener noreferrer" className="btn foot-wa">WhatsApp us <span className="accent">↗</span></a>
            </div>
            <div className="foot-bottom">
              <a href="#top" className="logo" style={{ color: 'var(--footer-text)' }} aria-label="aapivo home">
                <Monogram size={28} footer />
                <span>aapivo<span className="accent">.</span></span>
              </a>
              <div className="foot-copy">© 2026 aapivo · Web &amp; ERP Studio</div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
