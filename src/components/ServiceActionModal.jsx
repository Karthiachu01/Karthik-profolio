import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';
import { useLenis } from '../context/LenisContext';

export default function ServiceActionModal({ service, onClose }) {
  const isOpen = Boolean(service);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const { lockScroll } = useLenis();

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement;
      document.body.classList.add('modal-open');
      lockScroll(true);

      const focusTimer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 80);

      return () => {
        clearTimeout(focusTimer);
        document.body.classList.remove('modal-open');
        lockScroll(false);
      };
    }

    document.body.classList.remove('modal-open');
    lockScroll(false);
    if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen, lockScroll]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className={`svc-modal${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
      <div className="svc-modal-backdrop" onClick={onClose} />

      <div className="svc-modal-panel" role="dialog" aria-modal="true" aria-labelledby="svcModalTitle">
        <div className="svc-modal-head">
          <div>
            {service?.title && <span className="svc-modal-eyebrow">{service.title}</span>}
            <h3 className="svc-modal-title" id="svcModalTitle">
              Please select an option
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            className="svc-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="svc-modal-options">
          <a href={PROFILE.phoneHref} className="svc-option svc-call" onClick={onClose}>
            <span className="svc-opt-logo svc-logo-call" aria-hidden="true">
              <img src="/images/logos/action-call.webp" alt="" />
            </span>
            <span className="svc-opt-text">
              <span className="svc-opt-label">Call</span>
              <span className="svc-opt-sub">{PROFILE.phoneDisplay}</span>
            </span>
            <span className="svc-opt-arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </a>

          <a
            href={PROFILE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="svc-option svc-whatsapp"
            onClick={onClose}
          >
            <span className="svc-opt-logo svc-logo-wa" aria-hidden="true">
              <img src="/images/logos/action-whatsapp.webp" alt="" />
            </span>
            <span className="svc-opt-text">
              <span className="svc-opt-label">WhatsApp Chat</span>
              <span className="svc-opt-sub">{PROFILE.phoneDisplay}</span>
            </span>
            <span className="svc-opt-arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </a>

          <Link to="/contact" className="svc-option svc-contact" onClick={onClose}>
            <span className="svc-opt-logo svc-logo-form" aria-hidden="true">
              <img src="/images/logos/action-contact-form.webp" alt="" />
            </span>
            <span className="svc-opt-text">
              <span className="svc-opt-label">Contact Form</span>
              <span className="svc-opt-sub">Go to contact page</span>
            </span>
            <span className="svc-opt-arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
