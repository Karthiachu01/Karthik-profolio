import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  JOURNEY_EDUCATION,
  JOURNEY_EXPERIENCE,
  PERSON_SCHEMA,
  PROFILE,
  QUICK_FACTS,
} from '../data/portfolioData';
import { ArrowRightIcon } from '../components/Icons';
import SeoHead from '../components/SeoHead';
import '../styles/about.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    const observeOnce = (target, onEnter, marginBottom = 80) => {
      if (!target) return;
      let triggered = false;
      const isVisible = () => target.getBoundingClientRect().top <= window.innerHeight + marginBottom;
      const run = () => {
        if (triggered) return;
        triggered = true;
        onEnter();
        cleanup();
      };
      let io = null;
      const onScroll = () => {
        if (isVisible()) run();
      };
      const cleanup = () => {
        if (io) {
          io.disconnect();
          io = null;
        }
        window.removeEventListener('scroll', onScroll);
      };

      if (isVisible()) {
        run();
        return;
      }

      if (typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting) || isVisible()) run();
          },
          { threshold: 0.01, rootMargin: `0px 0px ${marginBottom}px 0px` }
        );
        io.observe(target);
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(cleanup);
    };

    const ctx = gsap.context(() => {
      const title = root.querySelector('#pageHeroTitle');
      const lines = root.querySelectorAll('#pageHeroTitle .line-inner');
      const lead = root.querySelector('#pageHeroLead');
      const avatar = root.querySelector('.page-hero-avatar');

      if (!prefersReduced && title) {
        gsap.set(title, { opacity: 1 });
        gsap.set(lines, { yPercent: 110, opacity: 0 });
        gsap.set(lead, { opacity: 0, y: 26 });
        gsap.set(avatar, { opacity: 0, scale: 0.94 });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.to(avatar, { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out', clearProps: 'transform' })
          .to(lines, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.12, clearProps: 'transform' }, '-=.85')
          .to(lead, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.7');
      }

      if (!prefersReduced) {
        root.querySelectorAll('.section-title, .cta-title').forEach((el) => {
          gsap.set(el, { y: 40, opacity: 0 });
          observeOnce(el, () => {
            gsap.to(el, { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out', clearProps: 'transform' });
          });
        });

        root.querySelectorAll('[data-reveal]').forEach((el) => {
          gsap.set(el, { y: 44, opacity: 0 });
          observeOnce(el, () => {
            gsap.to(el, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
          });
        });

        root.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
          const children = group.children;
          gsap.set(children, { y: 40, opacity: 0, scale: 0.97 });
          observeOnce(group, () => {
            gsap.to(children, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              ease: 'power3.out',
              stagger: 0.08,
              clearProps: 'transform',
            });
          });
        });

        root.querySelectorAll('.journey-col').forEach((col) => {
          const items = col.querySelectorAll('.j-item');
          gsap.set(items, { y: 36, opacity: 0 });
          observeOnce(col, () => {
            gsap.to(items, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.12,
              clearProps: 'transform',
            });
          });
        });
      }
    }, root);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 500);
    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh, { once: true });
    cleanups.push(() => window.removeEventListener('load', onLoadRefresh));

    const failsafeTimer = setTimeout(() => {
      root
        .querySelectorAll('#pageHeroLead, .page-hero-avatar, .section-title, .cta-title, [data-reveal], [data-reveal-stagger] > *, .j-item')
        .forEach((el) => {
          const cs = window.getComputedStyle(el);
          const inView = el.getBoundingClientRect().top < window.innerHeight;
          if (parseFloat(cs.opacity) < 0.05 || (inView && cs.transform !== 'none')) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
      root.querySelectorAll('#pageHeroTitle .line-inner').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }, 3500);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(failsafeTimer);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <main ref={pageRef} className="page-about">
      <SeoHead
        title="About Karthik S — Full Stack & Python Developer in Coimbatore"
        description="Learn about Karthik S, a B.E. Computer Science graduate from Anna University and Full Stack Developer in Coimbatore experienced in React, Python, PHP, Node.js, and MySQL."
        keywords="Karthik S, Web Developer in Coimbatore, Full Stack Developer Coimbatore, Python Developer Tamil Nadu, React Developer India"
        path="/about"
        schema={PERSON_SCHEMA}
      />
      <section className="page-hero" id="top">
        <div className="container">
          <div className="page-hero-inner">
            <div className="page-hero-copy">
              <span className="eyebrow">About</span>
              <h1 className="page-hero-title" id="pageHeroTitle">
                <span className="line">
                  <span className="line-inner">The person</span>
                </span>
                <span className="line">
                  <span className="line-inner">
                    behind the <em>code.</em>
                  </span>
                </span>
              </h1>
              <p className="page-hero-lead" id="pageHeroLead">
                I'm <strong>{PROFILE.name}</strong> — a Full Stack Developer based in Coimbatore who believes great
                software is equal parts engineering and empathy. I build things that solve real problems, hold up in
                production, and feel good to use.
              </p>
            </div>

            <div className="page-hero-visual">
              <div className="page-hero-avatar-wrap">
                <div className="page-hero-avatar">
                  <img
                    className="page-hero-fullbody"
                    src={PROFILE.aboutHeroAvatar}
                    alt="Karthik S — Full Stack Developer in Coimbatore casual portrait"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ STORY + FACTS ══════════════ */}
      <section id="story">
        <div className="container">
          <div className="about-editorial">
            <aside className="about-facts" data-reveal-stagger aria-label="Quick facts">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label} className="fact">
                  <span className="fact-label">{fact.label}</span>
                  <span className="fact-value">
                    {fact.type === 'link' ? <a href={fact.href}>{fact.value}</a> : fact.value}
                  </span>
                </div>
              ))}
            </aside>

            <div className="about-story" data-reveal>
              <h2 className="about-story-title">
                Hi, I'm <span>{PROFILE.name}</span>
              </h2>
              <div className="about-role-line">
                <strong>{PROFILE.role}</strong>
                <span className="sep">|</span>
                <span>Building Web Solutions</span>
              </div>

              <p>
                I am a Full Stack Developer based in Coimbatore, Tamil Nadu, India, with a{' '}
                <strong>Bachelor of Engineering in Computer Science</strong> and hands-on industry experience at{' '}
                <strong>Techvolt Software Pvt. Ltd.</strong>
              </p>
              <p>
                My work focuses on designing and building practical, database-driven web applications — including
                inventory &amp; employee tracking systems, academic management platforms, multi-vendor marketplaces,
                and responsive corporate websites.
              </p>
              <p>
                I enjoy writing clean, maintainable backend logic in <strong>Python</strong> paired with responsive,
                user-friendly interfaces using{' '}
                <strong>HTML5, CSS3, JavaScript, Bootstrap, MySQL, and Firebase</strong>.
              </p>

              <div className="about-sign">
                <Link to="/#contact" className="btn btn-primary">
                  Let's talk
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ VALUES / WHAT I DO ══════════════ */}
      <section id="values" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What I do</span>
            <h2 className="section-title">
              Turning ideas into <em>shipped</em> products.
            </h2>
          </div>

          <div className="lifecycle-showcase" data-reveal>
            <img
              className="lifecycle-img"
              src="/images/what-i-do-lifecycle.webp"
              alt="Development lifecycle: 01 Website Development, 02 Web Application Development, 03 Backend & Database, 04 Deployment in Server"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ══════════════ JOURNEY ══════════════ */}
      <section id="journey">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Journey</span>
            <h2 className="section-title">
              A quick <em>walkthrough</em>.
            </h2>
          </div>

          <div className="journey" data-reveal-stagger>
            <div className="journey-col">
              <h3>Experience</h3>
              {JOURNEY_EXPERIENCE.map((item) => (
                <div key={item.title} className="j-item">
                  <div className="j-date">{item.date}</div>
                  <div className="j-title">{item.title}</div>
                  <div className="j-sub">{item.sub}</div>
                  <p className="j-desc">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="journey-col">
              <h3>Education</h3>
              {JOURNEY_EDUCATION.map((item) => (
                <div key={item.title} className="j-item">
                  <div className="j-date">{item.date}</div>
                  <div className="j-title">{item.title}</div>
                  <div className="j-sub">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA STRIP ══════════════ */}
      <section className="cta-strip" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <h2 className="cta-title">
            Let's build something <em>great.</em>
          </h2>
          <p className="cta-sub">
            Have a project in mind, or want to explore how we can work together? Reach out — I'd love to hear about it.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">
              Request a Quote
              <ArrowRightIcon />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              Explore Projects &amp; Case Studies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
