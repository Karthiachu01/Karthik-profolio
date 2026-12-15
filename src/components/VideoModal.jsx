import { useEffect, useRef, useState } from 'react';
import { useLenis } from '../context/LenisContext';

export default function VideoModal({ project, onClose }) {
  const isOpen = Boolean(project);
  const videoSrc = project?.video || '';
  const videoRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const [showFallback, setShowFallback] = useState(false);
  const [mobileTab, setMobileTab] = useState('video');
  const { lockScroll } = useLenis();

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement;
      setShowFallback(false);
      setMobileTab('video');
      document.body.classList.add('modal-open');
      lockScroll(true);

      const video = videoRef.current;
      if (video) {
        video.load();
        const p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }

      const focusTimer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 80);

      return () => {
        clearTimeout(focusTimer);
        document.body.classList.remove('modal-open');
        lockScroll(false);
      };
    }

    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
      } catch {
        // ignore
      }
    }
    document.body.classList.remove('modal-open');
    lockScroll(false);
    setShowFallback(false);

    if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen, videoSrc, lockScroll]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className={`video-modal${isOpen ? ' open' : ''}`} id="videoModal" aria-hidden={!isOpen}>
      <div className="video-modal-backdrop" onClick={onClose} />

      <div className="video-modal-panel" role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
        <div className="video-modal-head">
          <div className="video-modal-headings">
            <span className="video-modal-eyebrow">
              {project ? `${project.num} · ${project.cat}` : 'Project showcase'}
            </span>
            <h3 className="video-modal-title" id="videoModalTitle">
              {project?.title || 'Project walkthrough'}
            </h3>
            {project?.sub && <p className="video-modal-sub">{project.sub}</p>}
          </div>

          <button
            ref={closeBtnRef}
            className="video-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close project details"
          >
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="video-modal-tabs" role="tablist" aria-label="Modal view switch">
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'video'}
            className={`vm-tab${mobileTab === 'video' ? ' is-active' : ''}`}
            onClick={() => setMobileTab('video')}
          >
            Demo Video
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'details'}
            className={`vm-tab${mobileTab === 'details' ? ' is-active' : ''}`}
            onClick={() => setMobileTab('details')}
          >
            Project Details
          </button>
        </div>

        <div className={`video-modal-body tab-${mobileTab}`}>
          <div className="video-modal-frame">
            <video
              ref={videoRef}
              id="demoVideo"
              controls
              playsInline
              preload="metadata"
              poster={project?.image || undefined}
              controlsList="nodownload"
              style={{ visibility: showFallback ? 'hidden' : 'visible' }}
              src={videoSrc || undefined}
              onError={() => {
                if (isOpen && videoSrc) setShowFallback(true);
              }}
            >
              Your browser does not support the video tag.
            </video>

            <div className={`video-fallback${showFallback ? ' show' : ''}`} id="videoFallback">
              <div className="vf-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M23 7l-7 5 7 5V7z" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                  <line x1="3" y1="3" x2="21" y2="21" />
                </svg>
              </div>
              <div className="vf-title">Demo video not found</div>
              <div className="vf-text">
                Drop your file into the <code>video/</code> folder using this name:
                <br />
                <code id="videoFallbackPath">{videoSrc || 'video/demo.mp4'}</code>
              </div>
            </div>
          </div>

          {project && (
            <div className="video-modal-details">
              <div className="vmd-block">
                <span className="vmd-label">Overview</span>
                <p className="vmd-desc">{project.desc}</p>
              </div>

              <div className="vmd-block">
                <span className="vmd-label">{project.modulesLabel || 'Modules'}</span>
                <ul className="vmd-modules">
                  {project.modules.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ul>
              </div>

              <div className="vmd-block">
                <span className="vmd-label">Tech Stack</span>
                <div className="vmd-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
