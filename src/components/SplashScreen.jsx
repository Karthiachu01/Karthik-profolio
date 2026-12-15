import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import AvatarImage from './AvatarImage';

let splashHandledThisPageLoad = false;

export function shouldShowInitialSplash() {
  if (splashHandledThisPageLoad) return false;
  let isReload = false;
  try {
    const navEntries = window.performance?.getEntriesByType?.('navigation');
    if (navEntries?.[0]?.type) {
      isReload = navEntries[0].type === 'reload';
    } else if (window.performance?.navigation) {
      isReload = window.performance.navigation.type === 1;
    }
  } catch {
    // ignore
  }
  let hasVisited = false;
  try {
    hasVisited = sessionStorage.getItem('ks_visited') === '1';
  } catch {
    // ignore
  }
  return isReload || !hasVisited;
}

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => shouldShowInitialSplash());
  const [fadingOut, setFadingOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    try {
      sessionStorage.setItem('ks_visited', '1');
    } catch {
      // ignore
    }

    if (!visible) {
      splashHandledThisPageLoad = true;
      document.body.classList.remove('is-locked');
      onComplete?.();
      return;
    }

    splashHandledThisPageLoad = true;
    document.body.classList.add('is-locked');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DURATION = prefersReduced ? 600 : 2600;
    const start = performance.now();
    let finished = false;
    let rafId = null;
    let hideTimer = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setFadingOut(true);
      document.body.classList.remove('is-locked');
      onComplete?.();
      hideTimer = setTimeout(() => setVisible(false), 1200);
    };

    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);
      if (t < 1 && !finished) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafId = requestAnimationFrame(tick);
    const fallbackTimer = setTimeout(finish, DURATION + 400);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
      clearTimeout(hideTimer);
      document.body.classList.remove('is-locked');
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  const chars = PROFILE.splashName.split('');

  return (
    <div id="splash" className={fadingOut ? 'is-out' : ''} role="status" aria-label="Loading">
      <div className="splash-ring-bg" />
      <div className="splash-stage">
        <div className="splash-ring-1" />
        <div className="splash-ring-2" />
        <div className="splash-ring-3" />
        <div className="splash-photo">
          <AvatarImage src={PROFILE.heroAvatar} alt={PROFILE.name} />
        </div>
      </div>

      <div className="splash-title" id="splashTitle" aria-hidden="true">
        {chars.map((ch, i) => (
          <span key={i} style={{ animationDelay: `${0.35 + i * 0.055}s` }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </div>

      <div className="splash-role">{PROFILE.role}</div>
      <div className="splash-bar">
        <span id="splashBar" style={{ width: `${progress}%` }} />
      </div>
      <div className="splash-pct" id="splashPct">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
