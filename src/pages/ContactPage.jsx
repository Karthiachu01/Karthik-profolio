import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EMAILJS_CONFIG, PERSON_SCHEMA, PROFILE, SERVICE_SCHEMA, SITE_URL } from '../data/portfolioData';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  SendIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '../components/Icons';
import SeoHead from '../components/SeoHead';
import '../styles/contact.css';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Karthik S — Web Developer in Coimbatore',
  url: `${SITE_URL}/contact`,
  description:
    'Contact Karthik S for website development in Coimbatore, custom web applications in Tamil Nadu, freelance work, or Full Stack Developer hiring.',
  mainEntity: [PERSON_SCHEMA, SERVICE_SCHEMA],
};

const INITIAL_FORM = {
  from_name: '',
  reply_to: '',
  phone: '',
  subject: '',
  message: '',
};

const SUBJECT_TABS = [
  'Project Enquiry',
  'Freelance Work',
  'Full-Time Role',
  'Collaboration',
  'General Question',
  'Other',
];

function validateFieldValue(name, rawValue) {
  const value = (rawValue || '').trim();
  if (name === 'from_name') return value.length >= 2;
  if (name === 'reply_to') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  if (name === 'phone') return value === '' || /^[+\d][\d\s\-()]{6,}$/.test(value);
  if (name === 'subject') return value !== '';
  if (name === 'message') return value.length >= 10;
  return true;
}

export default function ContactPage() {
  const pageRef = useRef(null);
  const alertRef = useRef(null);
  const modalTimerRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [phoneModal, setPhoneModal] = useState({ stage: 'idle', senderName: '' });

  useEffect(() => {
    if (EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }
    return () => {
      if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    };
  }, []);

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
      const meta = root.querySelector('#pageHeroMeta');
      const visual = root.querySelector('#heroVisual');
      const hvTitle = root.querySelector('.hv-hero-title');

      if (!prefersReduced && title) {
        gsap.set(lines, { yPercent: 110, opacity: 0 });
        gsap.set(lead, { opacity: 0, y: 24 });
        gsap.set(meta, { opacity: 0, y: 20 });
        if (visual) gsap.set(visual, { opacity: 0, y: 32, scale: 0.94 });
        if (hvTitle) gsap.set(hvTitle, { opacity: 0, y: 18 });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 });
        tl.to(lines, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.12, clearProps: 'transform' })
          .to(lead, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.7')
          .to(meta, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.5');

        if (visual) tl.to(visual, { opacity: 1, y: 0, scale: 1, duration: 1.0, clearProps: 'transform' }, '-=.9');
        if (hvTitle) tl.to(hvTitle, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, '-=.7');
      }

      if (!prefersReduced) {
        root.querySelectorAll('[data-reveal]').forEach((el) => {
          gsap.set(el, { y: 44, opacity: 0 });
          observeOnce(el, () => {
            gsap.to(el, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
          });
        });

        root.querySelectorAll('.cta-title').forEach((el) => {
          gsap.set(el, { y: 36, opacity: 0 });
          observeOnce(el, () => {
            gsap.to(el, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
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
        .querySelectorAll('.word > span, .line-inner, .cta-title, #pageHeroLead, #pageHeroMeta, #heroVisual, .hv-hero-title, [data-reveal]')
        .forEach((el) => {
          const cs = window.getComputedStyle(el);
          const inView = el.getBoundingClientRect().top < window.innerHeight;
          if (parseFloat(cs.opacity) < 0.05 || (inView && cs.transform !== 'none')) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
    }, 3500);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(failsafeTimer);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const showAlert = (type, title, message) => {
    setAlert({ type, title, message });
    requestAnimationFrame(() => {
      alertRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: !validateFieldValue(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: !validateFieldValue(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    const fieldOrder = ['from_name', 'reply_to', 'phone', 'subject', 'message'];
    const newErrors = {};
    let firstInvalid = null;

    for (const name of fieldOrder) {
      const ok = validateFieldValue(name, formData[name]);
      newErrors[name] = !ok;
      if (!ok && !firstInvalid) firstInvalid = name;
    }

    setErrors(newErrors);

    if (firstInvalid) {
      showAlert('error', 'Please check the form', 'Some fields need your attention before you can send.');
      const el = pageRef.current?.querySelector(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    if (
      !EMAILJS_CONFIG.publicKey ||
      EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY' ||
      EMAILJS_CONFIG.serviceId === 'YOUR_SERVICE_ID' ||
      EMAILJS_CONFIG.templateId === 'YOUR_TEMPLATE_ID'
    ) {
      showAlert(
        'error',
        'Email service not configured',
        'Add your EmailJS Public Key, Service ID and Template ID in the script to enable sending.'
      );
      return;
    }

    if (modalTimerRef.current) clearTimeout(modalTimerRef.current);
    const firstName = formData.from_name.trim().split(' ')[0] || 'there';
    setIsLoading(true);
    setPhoneModal({ stage: 'sending', senderName: firstName });

    const trimmedName = formData.from_name.trim();
    const trimmedEmail = formData.reply_to.trim();
    const trimmedPhone = formData.phone.trim() || '—';
    const trimmedMessage = formData.message.trim();
    const sentAt = new Date().toLocaleString();

    const templateParams = {
      from_name: trimmedName,
      name: trimmedName,
      Name: trimmedName,
      user_name: trimmedName,
      full_name: trimmedName,
      fullname: trimmedName,
      sender_name: trimmedName,
      client_name: trimmedName,
      username: trimmedName,
      first_name: firstName,
      reply_to: trimmedEmail,
      email: trimmedEmail,
      from_email: trimmedEmail,
      user_email: trimmedEmail,
      sender_email: trimmedEmail,
      email_address: trimmedEmail,
      phone: trimmedPhone,
      user_phone: trimmedPhone,
      phone_number: trimmedPhone,
      subject: formData.subject,
      title: formData.subject,
      user_subject: formData.subject,
      message: trimmedMessage,
      user_message: trimmedMessage,
      your_message: trimmedMessage,
      page_url: window.location.href,
      sent_at: sentAt,
      time: sentAt,
    };

    try {
      await Promise.all([
        emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams, {
          publicKey: EMAILJS_CONFIG.publicKey,
        }),
        new Promise((resolve) => setTimeout(resolve, 750)),
      ]);
      setFormData(INITIAL_FORM);
      setErrors({});
      setAlert(null);
      setPhoneModal({ stage: 'success', senderName: firstName });
      modalTimerRef.current = setTimeout(() => {
        setPhoneModal({ stage: 'idle', senderName: '' });
      }, 3000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setPhoneModal({ stage: 'idle', senderName: '' });
      const msg = err && err.text ? err.text : 'Something went wrong. Please try again or email me directly.';
      showAlert('error', "Couldn't send your message", ` ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main ref={pageRef} className="page-contact">
      <SeoHead
        title="Contact & Request a Quote — Freelance Web Developer Coimbatore | Karthik S"
        description="Hire or request a website development quote from Karthik S in Coimbatore, Tamil Nadu. Reach out via email, phone, WhatsApp, or the direct enquiry form."
        keywords="Freelance Web Developer Coimbatore, Website Development in Coimbatore, Hire Full Stack Developer, Web Application Development Coimbatore, Contact Karthik S"
        path="/contact"
        schema={CONTACT_SCHEMA}
      />
      <section className="page-hero" id="top">
        <div className="container">
          <div className="page-hero-inner">
            <div className="page-hero-copy">
              <span className="eyebrow">Contact</span>
              <h1 className="page-hero-title" id="pageHeroTitle">
                <span className="line">
                  <span className="line-inner">Let's start a</span>
                </span>
                <span className="line">
                  <span className="line-inner">
                    <em>conversation.</em>
                  </span>
                </span>
              </h1>
              <p className="page-hero-lead" id="pageHeroLead">
                Have a project in mind, a role to fill, or just want to say hello? Fill in the form below and I'll get
                back to you within <strong>24 hours</strong>. No forms disappear into a void here — every message lands
                straight in my inbox.
              </p>
              <div className="page-hero-meta" id="pageHeroMeta">
                <span className="tag">Response within 24h</span>
                <span className="tag">Open to freelance</span>
                <span className="tag">Available for full-time</span>
                <span className="tag">Coimbatore, India</span>
              </div>
            </div>

            <div className="hero-visual" id="heroVisual" aria-hidden="true">
              <div className="hv-hero-title">Contact</div>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="contact-wrap">
            {/* ── LEFT DETAILS COLUMN ── */}
            <aside className="info-stack" data-reveal>
              <div className="info-block">
                <div className="avail">
                  <span className="pulse" /> Available for work
                </div>
              </div>

              <div className="info-block">
                <div className="h">Reach Me Directly</div>
                <div className="info-list">
                  <a href={`mailto:${PROFILE.email}`} className="info-item">
                    <div className="info-item-icon">
                      <MailIcon />
                    </div>
                    <div>
                      <div className="l">Email</div>
                      <div className="v">{PROFILE.email}</div>
                    </div>
                  </a>

                  <a href={PROFILE.phoneHref} className="info-item">
                    <div className="info-item-icon">
                      <PhoneIcon />
                    </div>
                    <div>
                      <div className="l">Phone</div>
                      <div className="v">{PROFILE.phoneDisplay}</div>
                    </div>
                  </a>

                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-item"
                  >
                    <div className="info-item-icon">
                      <WhatsAppIcon />
                    </div>
                    <div>
                      <div className="l">WhatsApp</div>
                      <div className="v">Chat instantly</div>
                    </div>
                  </a>

                  <div className="info-item" style={{ cursor: 'default' }}>
                    <div className="info-item-icon">
                      <LocationIcon />
                    </div>
                    <div>
                      <div className="l">Location</div>
                      <div className="v">{PROFILE.fullLocation}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-block">
                <div className="h">Find Me Online</div>
                <div className="social-list">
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
                </div>
              </div>
            </aside>

            {/* ── RIGHT ENQUIRY PHONE PANEL (ORIGINAL iPHONE 17 PRO MAX) ── */}
            <div className="form-tab-panel" data-reveal>
              <div className="phone-frame phone-iphone17">
                <img
                  className="phone-frame-img"
                  src="/images/contact-phone-iphone17.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                />

                <div className="phone-screen">
                  <div className="phone-status-bar" aria-hidden="true">
                    <span className="psb-time">9:41</span>
                    <div className="psb-right">
                      <span className="psb-net">
                        <span className="psb-5g">5G</span>
                        <svg viewBox="0 0 16 14" fill="currentColor">
                          <rect x="1" y="9.5" width="2.2" height="3.5" rx="0.6" />
                          <rect x="4.8" y="7" width="2.2" height="6" rx="0.6" />
                          <rect x="8.6" y="4.2" width="2.2" height="8.8" rx="0.6" />
                          <rect x="12.4" y="1.5" width="2.2" height="11.5" rx="0.6" />
                        </svg>
                      </span>
                      <span className="psb-batt">
                        <span className="psb-pct">88%</span>
                        <svg viewBox="0 0 22 12" fill="none">
                          <rect x="1" y="1.5" width="17.5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
                          <rect x="2.8" y="3.2" width="12.5" height="5.6" rx="1.2" fill="#16a34a" />
                          <rect x="19.3" y="4" width="1.7" height="4" rx="0.8" fill="currentColor" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div className="form-head">
                    <span className="eyebrow">Enquiry Form</span>
                    <h2>
                      Tell me about your <em>project.</em>
                    </h2>
                  </div>

                  <div
                    ref={alertRef}
                    className={`form-alert${alert ? ` show ${alert.type}` : ''}`}
                    id="formAlert"
                    role="alert"
                    aria-live="polite"
                  >
                    {alert?.type === 'success' ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4M12 16h.01" />
                      </svg>
                    )}
                    <div id="alertText">
                      <strong>{alert?.title}</strong>
                      {alert?.message}
                    </div>
                  </div>

                  <form id="enquiryForm" onSubmit={handleSubmit} noValidate>
                    <div className="form-grid">
                      <div className={`field${errors.from_name ? ' has-error' : ''}`}>
                        <label htmlFor="fName">
                          Full Name <span className="req">*</span>
                        </label>
                        <input
                          type="text"
                          id="fName"
                          name="from_name"
                          placeholder="e.g. Priya Sharma"
                          autoComplete="name"
                          value={formData.from_name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        />
                        <span className="field-error">Please enter your full name.</span>
                      </div>

                      <div className={`field${errors.reply_to ? ' has-error' : ''}`}>
                        <label htmlFor="fEmail">
                          Email Address <span className="req">*</span>
                        </label>
                        <input
                          type="email"
                          id="fEmail"
                          name="reply_to"
                          placeholder="you@example.com"
                          autoComplete="email"
                          value={formData.reply_to}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        />
                        <span className="field-error">Please enter a valid email address.</span>
                      </div>

                      <div className={`field${errors.phone ? ' has-error' : ''}`}>
                        <label htmlFor="fPhone">Phone Number</label>
                        <input
                          type="tel"
                          id="fPhone"
                          name="phone"
                          placeholder="+91 98765 43210"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        <span className="field-error">Please enter a valid phone number.</span>
                      </div>

                      <div className={`field${errors.subject ? ' has-error' : ''}`}>
                        <label htmlFor="fSubject">
                          Subject <span className="req">*</span>
                        </label>
                        <select
                          id="fSubject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        >
                          <option value="" disabled>
                            Choose a topic…
                          </option>
                          {SUBJECT_TABS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                        <span className="field-error">Please choose a subject.</span>
                      </div>

                      <div className={`field full${errors.message ? ' has-error' : ''}`}>
                        <label htmlFor="fMessage">
                          Your Message <span className="req">*</span>
                        </label>
                        <textarea
                          id="fMessage"
                          name="message"
                          rows={3}
                          placeholder="Tell me about your project, timeline, or anything else…"
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        />
                        <span className="field-error">Please write a short message (at least 10 characters).</span>
                      </div>
                    </div>

                    <div className="form-footer">
                      <div className="form-note">
                        <ShieldCheckIcon />
                        Your details stay private and are only used to reply to your enquiry.
                      </div>

                      <button
                        type="submit"
                        className={`btn btn-primary btn-submit${isLoading ? ' is-loading' : ''}`}
                        id="submitBtn"
                        disabled={isLoading}
                      >
                        <span className="btn-label">
                          Send Enquiry
                          <SendIcon />
                        </span>
                        <span className="spinner" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                  <div className="phone-home-indicator" aria-hidden="true" />
                </div>

                {phoneModal.stage !== 'idle' && (
                  <div
                    className={`phone-submit-modal is-${phoneModal.stage}`}
                    role="dialog"
                    aria-modal="true"
                    aria-live="polite"
                    aria-label={phoneModal.stage === 'sending' ? 'Sending enquiry' : 'Enquiry sent successfully'}
                  >
                    <div className="psm-card">
                      {phoneModal.stage === 'sending' ? (
                        <>
                          <div className="psm-spinner-wrap" aria-hidden="true">
                            <span className="psm-ring" />
                            <MailIcon />
                          </div>
                          <h3>Sending Enquiry…</h3>
                          <p>Delivering your message directly to Karthik&apos;s inbox.</p>
                        </>
                      ) : (
                        <>
                          <div className="psm-check-wrap" aria-hidden="true">
                            <svg className="psm-check-svg" viewBox="0 0 56 56">
                              <circle className="psm-check-circle" cx="28" cy="28" r="24" />
                              <path className="psm-check-tick" d="M17.5 28.5 L24.5 35.5 L39 20.5" />
                            </svg>
                          </div>
                          <h3>Sent Successfully!</h3>
                          <p>Thank you, {phoneModal.senderName}. Returning to form…</p>
                          <div className="psm-timer-bar" aria-hidden="true">
                            <span className="psm-timer-fill" />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA STRIP ══════════════ */}
      <section className="cta-strip" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <h2 className="cta-title">
            Prefer to talk <em>directly?</em>
          </h2>
          <p className="cta-sub">
            Skip the form — call, WhatsApp, or email me and I'll respond as soon as I can.
          </p>
          <div className="cta-actions">
            <a href={PROFILE.phoneHref} className="btn btn-primary">
              Call Now
              <ArrowRightIcon />
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
