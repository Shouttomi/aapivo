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

export default function Home() {
  useEffect(() => {
    const nav = document.getElementById('nav');
    const onNav = () => nav && nav.classList.toggle('scrolled', window.scrollY > 28);
    window.addEventListener('scroll', onNav, { passive: true });
    onNav();
    return () => window.removeEventListener('scroll', onNav);
  }, []);

  return (
    <>
      <Background />
      <div className="wrap">
        <nav id="nav">
          <a href="#top" className="logo">aapivo<span className="accent">.</span></a>
          <div className="navlinks">
            <a href="#services" className="navlink">Services</a>
            <a href="#work" className="navlink">Work</a>
            <a href="tel:+919376403484" className="avail"><span className="dot" />Available</a>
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
            <span style={{ fontSize: 14, color: '#999', fontWeight: 500 }}>01 / 02</span>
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
              <span className="status"><i />In development</span>
            </div>
            <div className="phone-wrap">
              <div className="phone">
                <div className="phone-top">
                  <div><div className="name">Greenfield Turf</div><div className="sub">Today · 5v5 Football</div></div>
                  <div className="phone-logo">G</div>
                </div>
                <div className="slots-label">Available slots</div>
                <div className="slots">
                  <div className="slot">6:00 PM</div>
                  <div className="slot taken">7:00 PM</div>
                  <div className="slot sel">8:00 PM</div>
                  <div className="slot">9:00 PM</div>
                  <div className="slot taken">10 PM</div>
                  <div className="slot">11 PM</div>
                </div>
                <div className="book">
                  <div><div className="time">8:00 PM to 9:00 PM</div><div className="price">₹1,200</div></div>
                  <span className="go">Book now</span>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* PROCESS */}
        <section id="process" className="sec-pad" style={{ paddingBottom: 'clamp(40px,8vh,90px)' }}>
          <div className="sec-head">
            <h2>How we work</h2>
            <span style={{ fontSize: 14, color: '#999', fontWeight: 500 }}>A simple, transparent process</span>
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
              <a href="#top" className="logo" style={{ color: '#fff' }}>aapivo<span className="accent">.</span></a>
              <div className="foot-copy">© 2026 aapivo · Web &amp; ERP Studio</div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
