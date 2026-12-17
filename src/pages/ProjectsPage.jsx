import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CASE_STUDIES, PERSON_SCHEMA, SITE_URL } from '../data/portfolioData';
import { ArrowRightIcon } from '../components/Icons';
import SeoHead from '../components/SeoHead';
import VideoModal from '../components/VideoModal';
import '../styles/projects.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Web Development Projects & Case Studies — Karthik S',
  url: `${SITE_URL}/projects`,
  description:
    'Portfolio projects and video demos by Karthik S: Full Stack inventory systems, cloud academic portals, e-commerce platforms, and responsive institutional websites.',
  author: PERSON_SCHEMA,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: CASE_STUDIES.map((proj, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: proj.title,
      description: proj.desc,
    })),
  },
};

export default function ProjectsPage() {
  const pageRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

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
      const visual = root.querySelector('#heroVisual');
      const hvTitle = root.querySelector('.hv-hero-title');

      if (!prefersReduced && title) {
        gsap.set(title, { opacity: 1 });
        gsap.set(lines, { yPercent: 110 });
        gsap.set(lead, { opacity: 0, y: 26 });
        if (visual) gsap.set(visual, { opacity: 0, y: 32, scale: 0.94 });
        if (hvTitle) gsap.set(hvTitle, { opacity: 0, y: 18 });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.to(lines, { yPercent: 0, duration: 1.1, stagger: 0.12, clearProps: 'transform' })
          .to(lead, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.7');

        if (visual) tl.to(visual, { opacity: 1, y: 0, scale: 1, duration: 1.0, clearProps: 'transform' }, '-=.9');
        if (hvTitle) tl.to(hvTitle, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.7');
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
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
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
        .querySelectorAll('#pageHeroLead, #heroVisual, .hv-hero-title, .section-title, .cta-title, [data-reveal], [data-reveal-stagger] > *')
        .forEach((el) => {
          const cs = window.getComputedStyle(el);
          const inView = el.getBoundingClientRect().top < window.innerHeight;
          if (parseFloat(cs.opacity) < 0.05 || (inView && cs.transform !== 'none')) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
      root.querySelectorAll('#pageHeroTitle .line-inner').forEach((el) => {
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
    <main ref={pageRef} className="page-projects">
      <SeoHead
        title="Projects & Case Studies — Web Developer in Coimbatore | Karthik S"
        description="Explore completed web application development and website development case studies built with Python, React, JavaScript, PHP, MySQL, and Firebase."
        keywords="Web Application Development Coimbatore, Website Development Tamil Nadu, Full Stack Developer Projects, React Developer Portfolio, Python Web Applications"
        path="/projects"
        schema={PROJECTS_SCHEMA}
      />
      {/* ══════════════ PAGE HERO ══════════════ */}
      <section className="page-hero" id="top">
        <div className="container">
          <div className="page-hero-inner">
            <div className="page-hero-copy">
              <span className="eyebrow">Projects</span>
              <h1 className="page-hero-title" id="pageHeroTitle">
                <span className="line">
                  <span className="line-inner">Things I've designed,</span>
                </span>
                <span className="line">
                  <span className="line-inner">
                    built &amp; <em>shipped.</em>
                  </span>
                </span>
              </h1>
              <p className="page-hero-lead" id="pageHeroLead">
                Click <strong>“Watch Project Demo”</strong> and watch the demo.
              </p>
            </div>

            <div className="hero-visual" id="heroVisual" aria-hidden="true">
              <div className="hv-hero-title">Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CASE STUDIES GALLERY ══════════════ */}
      <section id="projects">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Completed works</span>
            <h2 className="section-title">
              Projects &amp; <em>case studies.</em>
            </h2>
            <p className="section-sub">
              Preview frames from each build — click the arrow on any project to inspect its full details and watch the
              recorded demo.
            </p>
          </div>

          <div className="case-showcase" data-reveal-stagger>
            {CASE_STUDIES.map((proj, idx) => (
              <article key={proj.num} className={`case-shot${idx === 0 ? ' is-featured' : ''}`}>
                <img
                  className="case-shot-img"
                  src={proj.image}
                  alt={`${proj.title} — ${proj.cat} web application preview`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="case-shot-bar">
                  <h3 className="case-shot-title">{proj.title}</h3>
                  <button
                    type="button"
                    className="case-shot-arrow"
                    aria-label={`Open ${proj.title} details and demo video`}
                    onClick={() => setActiveProject(proj)}
                  >
                    <ArrowRightIcon />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CTA STRIP ══════════════ */}
      <section className="cta-strip" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <h2 className="cta-title">
            Want the full <em>walkthrough?</em>
          </h2>
          <p className="cta-sub">
            Happy to demo any of these projects live and talk through the architecture, the modules, and the decisions
            behind them.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">
              Get in touch
              <ArrowRightIcon />
            </Link>
            <Link to="/about" className="btn btn-ghost">
              More about me
            </Link>
          </div>
        </div>
      </section>

      <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
    </main>
  );
}
