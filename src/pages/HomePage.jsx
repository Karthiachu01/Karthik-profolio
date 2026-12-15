import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PROFILE,
  HERO_CHIPS,
  EDUCATION_LIST,
  SKILL_CATEGORIES,
  CERTIFICATIONS,
  SERVICES,
  STRENGTHS,
} from '../data/portfolioData';
import {
  ArrowRightIcon,
  CertificationLogo,
  DownloadIcon,
  EducationIcon,
  ExternalLinkIcon,
  FeatureIcon,
  FocusTechIcon,
  GitHubIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../components/Icons';
import AvatarImage from '../components/AvatarImage';
import { DatabaseDevice, LaptopDevice, MonitorDevice } from '../components/SkillDevices';
import ServiceActionModal from '../components/ServiceActionModal';
import SplashScreen, { shouldShowInitialSplash } from '../components/SplashScreen';
import PrintResume from '../components/PrintResume';
import '../styles/home.css';

gsap.registerPlugin(ScrollTrigger);

function SplitWords({ parts }) {
  return parts.map((part, idx) => (
    <span key={idx}>
      {idx > 0 ? ' ' : ''}
      <span className="word">
        <span>{part}</span>
      </span>
    </span>
  ));
}

const ABOUT_FOCUS_AREAS = [
  'Python',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Bootstrap',
  'MySQL',
  'React',
  'hPanel',
];

export default function HomePage() {
  const pageRef = useRef(null);
  const heroCardRef = useRef(null);
  const heroAvatarRef = useRef(null);
  const aboutPhotoRef = useRef(null);
  const aboutPhotoImgRef = useRef(null);
  const flyAvatarRef = useRef(null);
  const flyHeadRef = useRef(null);
  const flyBodyRef = useRef(null);
  const heroEntrancePlayedRef = useRef(false);
  const [splashDone, setSplashDone] = useState(() => !shouldShowInitialSplash());
  const [selectedService, setSelectedService] = useState(null);
  const handleSplashComplete = useCallback(() => setSplashDone(true), []);
  const handleCloseServiceModal = useCallback(() => setSelectedService(null), []);

  const playHeroEntrance = useCallback(() => {
    if (heroEntrancePlayedRef.current) return;
    heroEntrancePlayedRef.current = true;

    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lines = root.querySelectorAll('.hero-title .line-inner');
    const eyebrow = root.querySelector('.hero-eyebrow');
    const sub = root.querySelector('.hero-sub');
    const cta = root.querySelector('.hero-cta');
    const card = heroCardRef.current;
    const chips = root.querySelectorAll('.chip');

    const forceHeroVisible = () => {
      [eyebrow, sub, cta, card].forEach((el) => {
        if (el) {
          el.style.opacity = '1';
          el.style.transform = 'none';
        }
      });
      lines.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      chips.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
    };

    if (!prefersReduced) {
      gsap.set(eyebrow, { opacity: 0, y: 24 });
      gsap.set(lines, { yPercent: 110 });
      gsap.set(sub, { opacity: 0, y: 28 });
      gsap.set(cta, { opacity: 0, y: 24 });
      gsap.set(card, { opacity: 0, y: 60, rotateY: -22, rotateX: 8, scale: 0.92 });
      gsap.set(chips, { opacity: 0, scale: 0.6 });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.8 })
        .to(lines, { yPercent: 0, duration: 1.1, stagger: 0.12 }, '-=.5')
        .to(sub, { opacity: 1, y: 0, duration: 0.8 }, '-=.7')
        .to(cta, { opacity: 1, y: 0, duration: 0.8 }, '-=.5')
        .to(card, { opacity: 1, y: 0, rotateY: 0, rotateX: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, '-=1')
        .to(chips, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.08 }, '-=.7');

      gsap.to(card, { y: -12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 });
      chips.forEach((c, i) => {
        gsap.to(c, {
          y: i % 2 ? 14 : -14,
          duration: 4 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.5 + i * 0.2,
        });
      });

      setTimeout(() => {
        if (!pageRef.current) return;
        [eyebrow, sub, cta, card].forEach((el) => {
          if (el && parseFloat(window.getComputedStyle(el).opacity) < 0.05) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
      }, 2400);
    } else {
      forceHeroVisible();
    }
  }, []);

  useEffect(() => {
    document.title = 'Karthik S — Full Stack Developer';
    if (!splashDone) return;
    const raf = requestAnimationFrame(() => {
      playHeroEntrance();
      ScrollTrigger.refresh();
    });
    return () => {
      cancelAnimationFrame(raf);
      heroEntrancePlayedRef.current = false;
    };
  }, [splashDone, playHeroEntrance]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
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
      if (prefersReduced) return;

      root.querySelectorAll('.section-title').forEach((el) => {
        const inners = el.querySelectorAll('.word > span');
        if (!inners.length) return;
        gsap.set(inners, { yPercent: 120, opacity: 0 });
        observeOnce(el, () => {
          gsap.to(inners, {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power4.out',
            stagger: 0.06,
            clearProps: 'transform',
            overwrite: 'auto',
          });
        });
      });

      root.querySelectorAll('.finale-title').forEach((el) => {
        const inners = el.querySelectorAll('.line-inner');
        if (!inners.length) return;
        gsap.set(inners, { yPercent: 120, opacity: 0 });
        observeOnce(el, () => {
          gsap.to(inners, {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power4.out',
            stagger: 0.12,
            clearProps: 'transform',
            overwrite: 'auto',
          });
        });
      });

      root.querySelectorAll('.finale-sub').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });

      root.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.set(el, { y: 44, opacity: 0 });
        observeOnce(el, () => {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
            overwrite: 'auto',
          });
        });
      });

      root.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
        const children = group.children;
        gsap.set(children, { y: 44, opacity: 0, scale: 0.97 });
        observeOnce(group, () => {
          gsap.to(children, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            overwrite: 'auto',
          });
        });
      });

      root.querySelectorAll('.eyebrow').forEach((el) => {
        if (el.closest('.finale')) return;
        gsap.fromTo(
          el,
          { y: 12 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      // Scroll-driven skills emerging from Laptop / Monitor / Database
      const getLayoutCenterIn = (el, ancestor) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let cur = el;
        while (cur && cur !== ancestor) {
          x += cur.offsetLeft;
          y += cur.offsetTop;
          cur = cur.offsetParent;
          if (cur && !ancestor.contains(cur)) break;
        }
        return { x, y };
      };

      const mm = gsap.matchMedia();

      mm.add('(min-width: 761px)', () => {
        root.querySelectorAll('.skill-stage').forEach((stage) => {
          const devCol = stage.querySelector('.stage-device-col');
          const devInner = stage.querySelector('.stage-device-inner');
          const pills = stage.querySelectorAll('.stage-pills .pill-slot');
          const stageHead = stage.querySelector('.stage-head');
          if (!devCol || !devInner || !pills.length) return;

          const isReversed = stage.classList.contains('is-reversed');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: 'top 90%',
              end: 'top 42%',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            devInner,
            { x: isReversed ? 60 : -60, scale: 0.84, opacity: 0 },
            { x: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
            0
          );

          if (stageHead) {
            tl.fromTo(
              stageHead,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
              0.12
            );
          }

          tl.fromTo(
            pills,
            {
              x: (_, target) => {
                const dc = getLayoutCenterIn(devCol, stage);
                const pc = getLayoutCenterIn(target, stage);
                return dc.x - pc.x;
              },
              y: (_, target) => {
                const dc = getLayoutCenterIn(devCol, stage);
                const pc = getLayoutCenterIn(target, stage);
                return dc.y - devCol.offsetHeight * 0.08 - pc.y;
              },
              scale: 0.14,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.65,
              stagger: 0.07,
              ease: 'back.out(1.25)',
            },
            0.18
          );
        });
      });

      mm.add('(max-width: 760px)', () => {
        root.querySelectorAll('.skill-stage').forEach((stage) => {
          const devInner = stage.querySelector('.stage-device-inner');
          const pills = stage.querySelectorAll('.stage-pills .pill-slot');
          const stageHead = stage.querySelector('.stage-head');
          if (!devInner || !pills.length) return;

          gsap.set(devInner, { y: 24, scale: 0.92, opacity: 0 });
          if (stageHead) gsap.set(stageHead, { y: 18, opacity: 0 });
          gsap.set(pills, { y: 18, scale: 0.88, opacity: 0 });

          observeOnce(stage, () => {
            const tl = gsap.timeline();
            tl.to(devInner, { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }, 0);
            if (stageHead) {
              tl.to(stageHead, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }, 0.08);
            }
            tl.to(
              pills,
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.45,
                stagger: 0.04,
                ease: 'back.out(1.2)',
                clearProps: 'transform',
              },
              0.14
            );
          });
        });
      });
    }, root);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 500);
    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh, { once: true });
    cleanups.push(() => window.removeEventListener('load', onLoadRefresh));

    // Smooth scroll-driven fly animation: Hero avatar -> About portrait slot (desktop side-by-side layout)
    let flyTrigger = null;
    let flyTickerFn = null;
    const heroAvEl = heroAvatarRef.current;
    const aboutSlotEl = aboutPhotoRef.current;
    const aboutImgEl = aboutPhotoImgRef.current;
    const flyEl = flyAvatarRef.current;

    if (!prefersReduced && heroAvEl && aboutSlotEl && aboutImgEl && flyEl) {
      let targetP = 0;
      let currentP = 0;
      let lastState = 'hero';

      const isDesktopFly = () => window.innerWidth > 900;

      const syncFlyPose = (p) => {
        if (!isDesktopFly()) {
          if (lastState !== 'mobile') {
            lastState = 'mobile';
            flyEl.style.opacity = '0';
            heroAvEl.style.opacity = '1';
            aboutImgEl.style.opacity = '1';
          }
          return;
        }

        if (p <= 0.002) {
          if (lastState !== 'hero') {
            lastState = 'hero';
            flyEl.style.opacity = '0';
            heroAvEl.style.opacity = '1';
            aboutImgEl.style.opacity = '0';
          }
          return;
        }
        if (p >= 0.998) {
          if (lastState !== 'about') {
            lastState = 'about';
            flyEl.style.opacity = '0';
            heroAvEl.style.opacity = '0';
            aboutImgEl.style.opacity = '1';
          }
          return;
        }

        lastState = 'flying';
        heroAvEl.style.opacity = '0';
        aboutImgEl.style.opacity = '0';
        flyEl.style.opacity = '1';

        const from = heroAvEl.getBoundingClientRect();
        const to = aboutSlotEl.getBoundingClientRect();
        const fromW = heroAvEl.offsetWidth || from.width;
        const fromH = heroAvEl.offsetHeight || from.height;
        const toW = aboutSlotEl.offsetWidth || to.width;
        const toH = aboutSlotEl.offsetHeight || to.height;

        const fromCx = from.left + from.width / 2;
        const fromCy = from.top + from.height / 2;
        const toCx = to.left + to.width / 2;
        const toCy = to.top + to.height / 2;

        const e = p * p * (3 - 2 * p);
        const arc = Math.sin(p * Math.PI);
        const arcX = window.innerWidth > 1024 ? arc * -36 : 0;
        const arcY = arc * -20;
        const flyScale = 1 + arc * 0.06;

        const w = fromW + (toW - fromW) * e;
        const h = fromH + (toH - fromH) * e;
        const cx = fromCx + (toCx - fromCx) * e + arcX;
        const cy = fromCy + (toCy - fromCy) * e + arcY;
        const startR = fromW / 2;
        const radius = Math.max(0, startR * (1 - e * 1.35));
        const borderAlpha = Math.max(0, 1 - e * 1.65);

        flyEl.style.width = `${w}px`;
        flyEl.style.height = `${h}px`;
        flyEl.style.borderRadius = `${radius}px`;
        flyEl.style.borderColor = `rgba(255, 255, 255, ${borderAlpha.toFixed(3)})`;
        flyEl.style.boxShadow =
          borderAlpha > 0.02
            ? `0 24px 60px rgba(10, 10, 20, ${(0.16 * borderAlpha).toFixed(3)}), 0 12px 32px rgba(224, 16, 32, ${(0.22 * borderAlpha).toFixed(3)})`
            : 'none';
        flyEl.style.transform = `translate3d(${cx - w / 2}px, ${cy - h / 2}px, 0) scale(${flyScale})`;

        if (flyHeadRef.current) {
          flyHeadRef.current.style.opacity = String(Math.max(0, 1 - e * 2.1));
        }
        if (flyBodyRef.current) {
          flyBodyRef.current.style.opacity = String(Math.min(1, e * 1.85));
        }
      };

      flyTrigger = ScrollTrigger.create({
        trigger: root.querySelector('.hero'),
        start: 'top+=12 top',
        endTrigger: aboutSlotEl,
        end: 'center 52%',
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetP = self.progress;
        },
      });

      const onFlyResize = () => {
        syncFlyPose(currentP);
      };
      window.addEventListener('resize', onFlyResize, { passive: true });
      cleanups.push(() => window.removeEventListener('resize', onFlyResize));

      targetP = flyTrigger.progress;
      currentP = targetP;
      syncFlyPose(currentP);

      flyTickerFn = () => {
        if (!isDesktopFly()) {
          if (lastState !== 'mobile') syncFlyPose(currentP);
          return;
        }
        const diff = targetP - currentP;
        if (Math.abs(diff) > 0.0006) {
          currentP += diff * 0.16;
          if (Math.abs(targetP - currentP) <= 0.0012) {
            currentP = targetP;
          }
          syncFlyPose(currentP);
        } else if (currentP > 0.002 && currentP < 0.998) {
          syncFlyPose(currentP);
        }
      };
      gsap.ticker.add(flyTickerFn);
    } else if (heroAvEl && aboutImgEl) {
      heroAvEl.style.opacity = '1';
      aboutImgEl.style.opacity = '1';
    }

    // Card hover glow
    if (!isTouch && !prefersReduced) {
      root.querySelectorAll('.cert, .service').forEach((card) => {
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          card.style.setProperty('--mx', `${px}px`);
          card.style.setProperty('--my', `${py}px`);
        };
        card.addEventListener('mousemove', onMove);
        cleanups.push(() => {
          card.removeEventListener('mousemove', onMove);
        });
      });
    }

    // Hero parallax on mouse
    let parallaxRaf = null;
    let onWinMove = null;
    if (!isTouch && !prefersReduced && heroCardRef.current) {
      const card = heroCardRef.current;
      const chips = root.querySelectorAll('.chip');
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;

      onWinMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        tx = nx * 8;
        ty = ny * 6;
      };
      window.addEventListener('mousemove', onWinMove, { passive: true });

      const loop = () => {
        parallaxRaf = requestAnimationFrame(loop);
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        card.style.setProperty('transform-origin', '50% 50%');
        card.style.transform = `perspective(1400px) rotateY(${cx}deg) rotateX(${-cy}deg)`;
        chips.forEach((c, i) => {
          const depth = (i + 1) * 0.6;
          c.style.transform = `translate3d(${cx * depth * 2}px,${cy * depth * 2}px,0)`;
        });
      };
      parallaxRaf = requestAnimationFrame(loop);
    }

    const failsafeTimer = setTimeout(() => {
      root
        .querySelectorAll('.word > span, .line-inner, .finale-sub, [data-reveal], [data-reveal-stagger] > *')
        .forEach((el) => {
          const cs = window.getComputedStyle(el);
          const inView = el.getBoundingClientRect().top < window.innerHeight;
          if (parseFloat(cs.opacity) < 0.05 || (inView && cs.transform !== 'none')) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
    }, 5000);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(failsafeTimer);
      if (flyTickerFn) gsap.ticker.remove(flyTickerFn);
      if (flyTrigger) flyTrigger.kill();
      if (parallaxRaf) cancelAnimationFrame(parallaxRaf);
      if (onWinMove) window.removeEventListener('mousemove', onWinMove);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="page-home">
      <SplashScreen onComplete={handleSplashComplete} />
      <div className="hero-fly-avatar" ref={flyAvatarRef} aria-hidden="true">
        <div className="fly-layer fly-layer-head" ref={flyHeadRef}>
          <AvatarImage src={PROFILE.heroAvatar} alt="" />
        </div>
        <div className="fly-layer fly-layer-body" ref={flyBodyRef}>
          <img src={PROFILE.fullBodyAvatar} alt="" />
        </div>
      </div>

      {/* ══════════════ HERO ══════════════ */}
      <section className="hero" id="top">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <span className="dot" />
                Available for work — {PROFILE.location}
              </div>
              <h1 className="hero-title">
                <span className="line">
                  <span className="line-inner">Full Stack</span>
                </span>
                <span className="line">
                  <span className="line-inner">
                    Developer<span className="accent">.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-sub">
                Hi, I'm <strong>{PROFILE.name}</strong> — I build scalable, secure and high-performance web
                applications with Python, JavaScript, and modern cloud tooling. Focused on shipping products that
                solve real problems.
              </p>
              <div className="hero-cta">
                <Link to="/projects" className="btn btn-primary">
                  View My Work
                  <ArrowRightIcon />
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Get In Touch
                </Link>
              </div>
            </div>

            <div className="hero-visual">
              {HERO_CHIPS.map((c) => (
                <div key={c.id} className={`chip ${c.id}`}>
                  <span className="d" />
                  {c.text}
                </div>
              ))}

              <div className="hero-card" id="heroCard" ref={heroCardRef}>
                <div className="hero-avatar" ref={heroAvatarRef}>
                  <AvatarImage src={PROFILE.heroAvatar} alt={PROFILE.name} />
                </div>
                <h3>{PROFILE.name}</h3>
                <div className="role">{PROFILE.role}</div>
                <div className="hero-socials">
                  <a href={PROFILE.phoneHref} className="social-btn" aria-label="Call" title="Call">
                    <PhoneIcon />
                  </a>
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                  >
                    <WhatsAppIcon />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="social-btn" aria-label="Email" title="Email">
                    <MailIcon />
                  </a>
                  <a
                    href={PROFILE.linkedinShortHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={PROFILE.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <GitHubIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ ABOUT ══════════════ */}
      <section id="about">
        <div className="container">
          <div className="about-showcase-top">
            <div className="about-showcase-copy">
              <span className="eyebrow">About Me</span>
              <h2 className="about-hero-title" data-reveal>
                Hi, I'm <span>{PROFILE.name}</span>
              </h2>
              <div className="about-role-line" data-reveal>
                <strong>{PROFILE.resumeRole}</strong>
                <span className="sep">|</span>
                <span>Building Web Solutions</span>
              </div>

              <div className="about-bio" data-reveal>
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
              </div>

              <div className="about-actions" data-reveal>
                <Link to="/contact" className="btn btn-primary">
                  Let's Connect
                  <ArrowRightIcon />
                </Link>
                <Link to="/projects" className="about-text-link">
                  View My Projects
                  <ExternalLinkIcon />
                </Link>
                <button type="button" className="about-text-link" onClick={() => window.print()}>
                  <DownloadIcon />
                  Resume
                </button>
              </div>
            </div>

            <div className="about-showcase-media">
              <div className="about-geo-1" aria-hidden="true" />
              <div className="about-geo-2" aria-hidden="true" />

              <div className="about-photo-slot" ref={aboutPhotoRef}>
                <div className="about-photo-inner" ref={aboutPhotoImgRef}>
                  <img
                    className="about-fullbody-img"
                    src={PROFILE.fullBodyAvatar}
                    alt={`${PROFILE.name} standing full body`}
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="about-showcase-bottom" data-reveal>
            <div className="about-focus-col">
              <div className="about-sub-head">
                <span className="about-sub-icon">
                  <FeatureIcon name="code" />
                </span>
                <h3>My Focus Areas</h3>
              </div>
              <div className="about-focus-list">
                {ABOUT_FOCUS_AREAS.map((tech) => (
                  <div key={tech} className="focus-item">
                    <div className="focus-icon">
                      <FocusTechIcon name={tech} />
                    </div>
                    <span className="focus-label">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-quick-col">
              <div className="about-sub-head">
                <span className="about-sub-icon">
                  <FeatureIcon name="user" />
                </span>
                <h3>Quick Info</h3>
              </div>
              <div className="quick-info-list">
                <div className="quick-info-row">
                  <span className="qi-icon">
                    <FeatureIcon name="grad" />
                  </span>
                  <span className="qi-key">Education</span>
                  <span className="qi-colon">:</span>
                  <span className="qi-val">{PROFILE.degree}</span>
                </div>
                <div className="quick-info-row">
                  <span className="qi-icon">
                    <FeatureIcon name="briefcase" />
                  </span>
                  <span className="qi-key">Experience</span>
                  <span className="qi-colon">:</span>
                  <span className="qi-val">Techvolt Software Pvt. Ltd.</span>
                </div>
                <div className="quick-info-row">
                  <span className="qi-icon">
                    <LocationIcon />
                  </span>
                  <span className="qi-key">Location</span>
                  <span className="qi-colon">:</span>
                  <span className="qi-val">{PROFILE.resumeLocation}, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ EDUCATION ══════════════ */}
      <section id="education" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Education</span>
            <h2 className="section-title">
              <SplitWords parts={['Academic', <><em>background</em>.</>]} />
            </h2>
          </div>

          <div className="edu-track" data-reveal-stagger>
            {EDUCATION_LIST.map((edu, idx) => (
              <div key={edu.degree} className="edu-item">
                <div className="edu-step">
                  <span className="edu-num">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="edu-medallion">
                    <EducationIcon name={edu.icon} />
                  </div>
                </div>

                <div className="edu-main">
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-stream">{edu.stream}</div>
                </div>

                <div className="edu-inst">
                  <div className="edu-school-name">{edu.school}</div>
                  <div className="edu-school-sub">{edu.schoolSub}</div>
                </div>

                <div className="edu-status">
                  <span className="badge">{edu.badge}</span>
                  <span className="region">{edu.region}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SKILLS ══════════════ */}
      <section id="skills">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Skills</span>
            <h2 className="section-title">
              <SplitWords parts={['Technical', <><em>arsenal</em>.</>]} />
            </h2>
            <p className="section-sub">
              The tools, frameworks, and languages I use to design, build, and ship modern software.
            </p>
          </div>

          <div className="skills-stages">
            {SKILL_CATEGORIES.map((group, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={group.title}
                  className={`skill-stage${isReversed ? ' is-reversed' : ''}`}
                >
                  <div className="stage-device-col">
                    <div className="stage-device-inner">
                      {group.device === 'laptop-frontend' && <LaptopDevice variant="frontend" />}
                      {group.device === 'monitor-backend' && <MonitorDevice />}
                      {group.device === 'database' && <DatabaseDevice />}
                      {group.device === 'laptop-tools' && <LaptopDevice variant="tools" />}
                      {group.device === 'laptop-ml' && <LaptopDevice variant="ml" />}
                    </div>
                  </div>

                  <div className="stage-content">
                    <div className="stage-head">
                      <span className="stage-num">{group.num}</span>
                      <div>
                        <h3 className="stage-title">{group.title}</h3>
                        <p className="stage-sub">{group.subtitle}</p>
                      </div>
                    </div>

                    <div className="stage-pills">
                      {group.items.map((label) => (
                        <span key={label} className="pill-slot">
                          <span className="pill">
                            <span className="pill-logo">
                              <FocusTechIcon name={label} />
                            </span>
                            {label}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════ EXPERIENCE ══════════════ */}
      <section id="experience" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Experience</span>
            <h2 className="section-title">
              <SplitWords parts={['Where', "I've", <><em>shipped</em>.</>]} />
            </h2>
          </div>

          <div className="exp-row" data-reveal>
            <div className="exp-left-icon" aria-hidden="true">
              <img src="/images/logos/exp-briefcase.webp" alt="" loading="lazy" decoding="async" />
            </div>

            <div className="exp-card">
              <div className="exp-role">Software Developer</div>
              <div className="exp-company">Techvolt Software Pvt. Ltd. — Full Stack Developer</div>
              <ul className="exp-list">
                <li>Developed and maintained scalable full-stack web-based applications across frontend and backend.</li>
                <li>
                  Engineered backend features handling database operations and server-side logic for production-grade
                  systems.
                </li>
                <li>Collaborated with cross-functional team members to design, build, and ship project features.</li>
                <li>Debugged and optimized code, achieving measurable improvements in application performance.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CERTIFICATIONS + SERVICES ══════════════ */}
      <section id="certifications">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Certifications</span>
            <h2 className="section-title">
              <SplitWords parts={['Verified', <><em>credentials</em>.</>]} />
            </h2>
          </div>

          <div className="certs" data-reveal-stagger>
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={`${cert.title}-${idx}`} className="cert-shell">
                <div className="cert">
                  <div className="cert-icon">
                    <CertificationLogo brand={cert.brand} />
                  </div>
                  <div className="cert-info">
                    <div className="t">{cert.title}</div>
                    <div className="i">{cert.issuer}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="services-head section-head">
            <span className="eyebrow">Services</span>
            <h2 className="section-title">
              <SplitWords parts={['How', 'I', 'can', <><em>help</em>.</>]} />
            </h2>
          </div>

          <div className="services" data-reveal-stagger>
            {SERVICES.map((srv) => (
              <button
                key={srv.title}
                type="button"
                className="service"
                onClick={() => setSelectedService(srv)}
              >
                <img
                  className="service-bg"
                  src={srv.image}
                  alt={srv.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="service-content">
                  <div className="service-title-row">
                    <div className="service-title">{srv.title}</div>
                    <span className="service-arrow" aria-hidden="true">
                      <ArrowRightIcon />
                    </span>
                  </div>
                  <p className="service-desc">{srv.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section id="contact" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="finale">
            <span className="eyebrow">Contact</span>
            <h2 className="finale-title" id="finaleTitle">
              <span className="line">
                <span className="line-inner">Let's build</span>
              </span>
              <span className="line">
                <span className="line-inner">
                  <em>something great.</em>
                </span>
              </span>
            </h2>
            <p className="finale-sub">
              Have a project in mind, or want to explore how we can work together? Reach out — I'd love to hear about
              it.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card" data-reveal>
              <a href={PROFILE.phoneHref} className="contact-item">
                <div className="contact-item-icon">
                  <PhoneIcon />
                </div>
                <div>
                  <div className="l">Call / SMS</div>
                  <div className="v">{PROFILE.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <WhatsAppIcon />
                </div>
                <div>
                  <div className="l">WhatsApp</div>
                  <div className="v">{PROFILE.phoneDisplay}</div>
                </div>
              </a>

              <a href={`mailto:${PROFILE.email}`} className="contact-item">
                <div className="contact-item-icon">
                  <MailIcon />
                </div>
                <div>
                  <div className="l">Email</div>
                  <div className="v">{PROFILE.email}</div>
                </div>
              </a>
            </div>

            <div className="social-block" data-reveal>
              <div className="h">Find me online</div>

              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <LinkedInIcon />
                {PROFILE.linkedinLabel}
              </a>

              <a
                href={PROFILE.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <GitHubIcon />
                {PROFILE.githubLabel}
              </a>

              <div className="strengths-label">Strengths</div>
              <div className="strengths">
                {STRENGTHS.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PrintResume />
      <ServiceActionModal service={selectedService} onClose={handleCloseServiceModal} />
    </div>
  );
}
