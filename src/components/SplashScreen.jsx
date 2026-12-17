import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

let splashCompletedInAppSession = false;

const HERO_BOY_SPRITE = '/images/karthik-about-hoodie.webp';

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finalizePath(points, width, color) {
  let total = 0;
  const cum = [0];
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    cum.push(total);
  }
  return { points, cum, total, width, color };
}

function buildCrackWeb() {
  const rand = createRng(902107);
  const primaries = [];
  const secondaries = [];
  const rings = [];

  const mainAngles = [-172, -148, -121, -96, -68, -41, -15, 16, 44, 72, 112, 146];
  mainAngles.forEach((deg, idx) => {
    const baseRad = ((deg + (rand() - 0.5) * 14) * Math.PI) / 180;
    let cx = Math.cos(baseRad) * 6;
    let cy = Math.sin(baseRad) * 3;
    let curAng = baseRad;
    const pts = [{ x: cx, y: cy }];
    const segCount = 13 + (idx % 4);
    const stepLen = 28 + rand() * 14;

    for (let s = 0; s < segCount; s++) {
      curAng += (rand() - 0.5) * 0.58;
      const dist = stepLen * (0.65 + rand() * 0.7);
      cx += Math.cos(curAng) * dist;
      cy += Math.sin(curAng) * dist;
      pts.push({ x: cx, y: cy });

      if (s >= 1 && s <= 8 && rand() > 0.45) {
        const branchSide = rand() > 0.5 ? 1 : -1;
        let bAng = curAng + branchSide * (0.35 + rand() * 0.52);
        let bx = cx;
        let by = cy;
        const bPts = [{ x: bx, y: by }];
        const bSteps = 3 + Math.floor(rand() * 3);
        for (let b = 0; b < bSteps; b++) {
          bAng += (rand() - 0.5) * 0.52;
          const bDist = 20 + rand() * 26;
          bx += Math.cos(bAng) * bDist;
          by += Math.sin(bAng) * bDist;
          bPts.push({ x: bx, y: by });
        }
        secondaries.push(finalizePath(bPts, 0.85 + rand() * 0.65, 'rgba(23, 25, 35, 0.56)'));
      }
    }

    primaries.push(
      finalizePath(pts, idx % 3 === 0 ? 2.2 : idx % 2 === 0 ? 1.7 : 1.25, '#171923')
    );
  });

  const ringRadii = [22, 46, 78];
  ringRadii.forEach((r, rIdx) => {
    const arcCount = 6 + rIdx * 2;
    for (let a = 0; a < arcCount; a++) {
      const a0 = (a / arcCount) * Math.PI * 2 + (rand() - 0.5) * 0.3;
      const a1 = a0 + (0.24 + rand() * 0.28);
      const r0 = r + (rand() - 0.5) * 7;
      const r1 = r + (rand() - 0.5) * 9;
      rings.push(
        finalizePath(
          [
            { x: Math.cos(a0) * r0, y: Math.sin(a0) * r0 * 0.42 },
            {
              x: Math.cos((a0 + a1) * 0.5) * ((r0 + r1) * 0.52),
              y: Math.sin((a0 + a1) * 0.5) * ((r0 + r1) * 0.52) * 0.42,
            },
            { x: Math.cos(a1) * r1, y: Math.sin(a1) * r1 * 0.42 },
          ],
          0.9 + (2 - rIdx) * 0.25,
          'rgba(23, 25, 35, 0.72)'
        )
      );
    }
  });

  const shards = Array.from({ length: 14 }, (_, i) => {
    const dir = (i / 14) * Math.PI * 2 + (rand() - 0.5) * 0.3;
    return {
      dx: Math.round(Math.cos(dir) * (58 + rand() * 95)),
      dy: Math.round(Math.sin(dir) * (18 + rand() * 34) - 10 - rand() * 24),
      rot: Math.round((rand() - 0.5) * 260),
      size: Math.round(3 + rand() * 4),
      isRed: i % 5 === 0,
    };
  });

  return { primaries, secondaries, rings, shards };
}

function drawPartialPath(ctx, pathObj, frac, ox, oy, scale) {
  if (frac <= 0.001 || pathObj.total <= 0) return;
  const target = pathObj.total * Math.min(1, frac);
  const { points, cum } = pathObj;

  ctx.beginPath();
  ctx.moveTo(ox + points[0].x * scale, oy + points[0].y * scale);
  for (let i = 1; i < points.length; i++) {
    if (cum[i] <= target) {
      ctx.lineTo(ox + points[i].x * scale, oy + points[i].y * scale);
    } else {
      const prev = cum[i - 1];
      const seg = cum[i] - prev;
      const ratio = seg > 0 ? (target - prev) / seg : 0;
      const px = points[i - 1].x + (points[i].x - points[i - 1].x) * ratio;
      const py = points[i - 1].y + (points[i].y - points[i - 1].y) * ratio;
      ctx.lineTo(ox + px * scale, oy + py * scale);
      break;
    }
  }
  ctx.lineWidth = pathObj.width;
  ctx.strokeStyle = pathObj.color;
  ctx.stroke();
}

export function shouldShowInitialSplash() {
  if (splashCompletedInAppSession) return false;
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

function waitForImgElement(imgEl) {
  return new Promise((resolve) => {
    if (!imgEl) {
      resolve();
      return;
    }
    const finishWait = () => {
      if (typeof imgEl.decode === 'function') {
        imgEl.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      finishWait();
    } else {
      const img = new Image();
      img.src = HERO_BOY_SPRITE;
      img.onload = finishWait;
      img.onerror = resolve;
    }
  });
}

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => shouldShowInitialSplash());
  const [fadingOut, setFadingOut] = useState(false);
  const rootRef = useRef(null);
  const spriteRef = useRef(null);
  const figureWrapRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  const pctRef = useRef(null);

  const crackWeb = useMemo(() => buildCrackWeb(), []);

  useEffect(() => {
    try {
      sessionStorage.setItem('ks_visited', '1');
    } catch {
      // ignore
    }

    if (!visible) {
      splashCompletedInAppSession = true;
      document.body.classList.remove('is-locked');
      onComplete?.();
      return;
    }

    window.scrollTo(0, 0);
    document.body.classList.add('is-locked');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let finished = false;
    let hideTimer = null;
    let ctx = null;

    const finish = () => {
      if (finished || cancelled) return;
      finished = true;
      splashCompletedInAppSession = true;
      if (barRef.current) barRef.current.style.width = '100%';
      if (pctRef.current) pctRef.current.textContent = '100%';
      setFadingOut(true);
      document.body.classList.remove('is-locked');
      onComplete?.();
      hideTimer = setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, 650);
    };

    const maxWaitTimer = setTimeout(finish, prefersReduced ? 1150 : 6200);

    const startChoreography = () => {
      if (cancelled || finished || !rootRef.current) return;

      const rect = figureWrapRef.current?.getBoundingClientRect();
      const dropStartY = rect && rect.bottom > 0
        ? -Math.round(rect.bottom + 40)
        : -Math.round(window.innerHeight * 0.65 + 60);

      // Prepare crisp high-DPI viewport crack canvas anchored strictly to landing point
      const canvas = canvasRef.current;
      let canvasCtx = null;
      let vw = window.innerWidth;
      let vh = window.innerHeight;
      let ox = rect ? rect.left + rect.width * 0.5 : vw * 0.5;
      let oy = rect ? rect.bottom - 2 : vh * 0.5;
      let webScale = (Math.max(vw, vh) * 2.1) / 1200;

      if (canvas && !prefersReduced) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        canvasCtx = canvas.getContext('2d');
        if (canvasCtx) {
          canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          canvasCtx.lineCap = 'round';
          canvasCtx.lineJoin = 'round';
        }
      }

      const crackState = {
        pDraw: 0,
        rDraw: 0,
        sDraw: 0,
        alpha: 1,
        dirty: false,
      };

      const renderCracks = () => {
        if (!canvasCtx || !crackState.dirty) return;
        crackState.dirty = false;
        canvasCtx.clearRect(0, 0, vw, vh);
        if (crackState.alpha <= 0.005 || (crackState.pDraw <= 0 && crackState.rDraw <= 0 && crackState.sDraw <= 0)) {
          return;
        }
        canvasCtx.save();
        canvasCtx.globalAlpha = crackState.alpha;

        if (crackState.rDraw > 0) {
          for (let i = 0; i < crackWeb.rings.length; i++) {
            drawPartialPath(canvasCtx, crackWeb.rings[i], crackState.rDraw, ox, oy, webScale);
          }
        }
        if (crackState.sDraw > 0) {
          for (let i = 0; i < crackWeb.secondaries.length; i++) {
            drawPartialPath(canvasCtx, crackWeb.secondaries[i], crackState.sDraw, ox, oy, webScale);
          }
        }
        if (crackState.pDraw > 0) {
          for (let i = 0; i < crackWeb.primaries.length; i++) {
            drawPartialPath(canvasCtx, crackWeb.primaries[i], crackState.pDraw, ox, oy, webScale);
          }
        }
        canvasCtx.restore();
      };

      ctx = gsap.context(() => {
        const stage = '.preloader-stage';
        const actor = '.preloader-actor';
        const shadow = '.preloader-floor-shadow';
        const ring = '.preloader-landing-ring';
        const speedLines = '.preloader-speed-streak';
        const shards = '.preloader-shard';
        const aura = '.preloader-laptop-glow';
        const identity = '.preloader-identity';
        const chars = '.preloader-char';
        const role = '.preloader-role';
        const meter = '.preloader-meter';

        if (prefersReduced) {
          gsap.set(actor, { y: 0, scaleX: 1, scaleY: 1, opacity: 1 });
          gsap.set([shadow, aura, identity, chars, role, meter], {
            opacity: 1,
            y: 0,
            scaleX: 1,
          });
          gsap.set([ring, shards, speedLines], { opacity: 0 });
          if (barRef.current) barRef.current.style.width = '100%';
          if (pctRef.current) pctRef.current.textContent = '100%';
          gsap.delayedCall(0.7, finish);
          return;
        }

        // Keep GPU layers strictly transform-only (no expensive CSS filter blur toggling!)
        gsap.set(stage, { x: 0, y: 0, rotation: 0, force3D: true });
        gsap.set(actor, {
          y: dropStartY,
          x: 0,
          scaleX: 0.92,
          scaleY: 1.09,
          opacity: 1,
          force3D: true,
          transformOrigin: 'center bottom',
        });
        gsap.set(shadow, { xPercent: -50, scaleX: 0.16, scaleY: 0.4, opacity: 0.05, force3D: true });
        gsap.set(ring, { xPercent: -50, scaleX: 0.15, scaleY: 0.35, opacity: 0, force3D: true });
        gsap.set(speedLines, { opacity: 0, scaleY: 0.4, force3D: true });
        gsap.set(shards, { x: 0, y: 0, scale: 0, opacity: 0, force3D: true });
        gsap.set(aura, { opacity: 0, scale: 0.72, force3D: true });
        gsap.set(identity, { opacity: 0 });
        gsap.set(chars, { y: 20, opacity: 0, force3D: true });
        gsap.set(role, { y: 12, opacity: 0, force3D: true });
        gsap.set(meter, { opacity: 0 });

        const progObj = { val: 0 };
        let lastPct = -1;

        const tl = gsap.timeline({
          onUpdate: () => {
            const p = Math.min(100, progObj.val);
            if (barRef.current) barRef.current.style.width = `${p.toFixed(1)}%`;
            const rounded = Math.round(p);
            if (rounded !== lastPct && pctRef.current) {
              lastPct = rounded;
              pctRef.current.textContent = `${rounded}%`;
            }
            renderCracks();
          },
          onComplete: () => {
            finish();
          },
        });

        tl.to(progObj, { val: 100, duration: 4.35, ease: 'power1.inOut' }, 0);

        // Act 1: Smooth locked-60fps gravitational drop from outside top border (0.04s -> 0.50s)
        tl.to(meter, { opacity: 1, duration: 0.2 }, 0.04)
          .to(speedLines, { opacity: 0.65, scaleY: 1.12, duration: 0.2, ease: 'power2.in' }, 0.06)
          .to(
            actor,
            {
              y: 0,
              duration: 0.44,
              ease: 'power2.in',
            },
            0.06
          )
          .to(
            shadow,
            {
              scaleX: 1.12,
              scaleY: 1,
              opacity: 0.44,
              duration: 0.44,
              ease: 'power2.in',
            },
            0.06
          );

        // Act 2: Impact Squash, Stage Jolt, Sub-millisecond Canvas Screen Cracks & Shards (0.50s+)
        tl.to(speedLines, { opacity: 0, duration: 0.14 }, 0.5)
          .to(
            actor,
            {
              keyframes: [
                { y: 12, scaleY: 0.84, scaleX: 1.11, duration: 0.08, ease: 'power2.out' },
                { y: -7, scaleY: 1.03, scaleX: 0.98, duration: 0.14, ease: 'power2.out' },
                { y: 0, scaleY: 1, scaleX: 1, duration: 0.18, ease: 'power2.inOut' },
              ],
            },
            0.5
          )
          .to(
            stage,
            {
              keyframes: [
                { y: 14, x: -6, duration: 0.045 },
                { y: -9, x: 5, duration: 0.05 },
                { y: 6, x: -3, duration: 0.055 },
                { y: -3, x: 2, duration: 0.055 },
                { y: 0, x: 0, duration: 0.075, ease: 'power2.out' },
              ],
            },
            0.5
          )
          .to(
            shadow,
            {
              keyframes: [
                { scaleX: 1.32, opacity: 0.5, duration: 0.08 },
                { scaleX: 0.92, opacity: 0.3, duration: 0.14 },
                { scaleX: 1, opacity: 0.36, duration: 0.18 },
              ],
            },
            0.5
          )
          .fromTo(
            ring,
            { opacity: 0.85, scaleX: 0.2, scaleY: 0.4 },
            {
              opacity: 0,
              scaleX: 2.35,
              scaleY: 1.35,
              duration: 0.56,
              ease: 'power2.out',
              immediateRender: false,
            },
            0.5
          )
          .to(
            crackState,
            {
              pDraw: 1,
              rDraw: 1,
              duration: 0.26,
              ease: 'power3.out',
              onUpdate: () => {
                crackState.dirty = true;
              },
            },
            0.5
          )
          .to(
            crackState,
            {
              sDraw: 1,
              duration: 0.3,
              ease: 'power2.out',
              onUpdate: () => {
                crackState.dirty = true;
              },
            },
            0.56
          )
          .to(
            shards,
            {
              x: (i) => crackWeb.shards[i].dx,
              y: (i) => crackWeb.shards[i].dy,
              rotation: (i) => crackWeb.shards[i].rot,
              scale: 1,
              opacity: 0.85,
              duration: 0.34,
              ease: 'power3.out',
            },
            0.5
          )
          .to(
            shards,
            {
              y: (i) => crackWeb.shards[i].dy + 22,
              opacity: 0,
              scale: 0.2,
              duration: 0.32,
              ease: 'power2.in',
            },
            0.84
          );

        // Act 3: Bold Name & Role reveal over cracked white screen (0.88s+)
        tl.to(aura, { opacity: 1, scale: 1.05, duration: 0.52, ease: 'power3.out' }, 0.74)
          .to(identity, { opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.88)
          .to(
            chars,
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.03,
              ease: 'power3.out',
            },
            0.9
          )
          .to(role, { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' }, 1.2);

        // Act 4: Screen cracks automatically clear cleanly (3.22s -> 3.92s) before opening Home (~5s total)
        tl.to(
          crackState,
          {
            rDraw: 0,
            sDraw: 0,
            duration: 0.44,
            ease: 'power2.inOut',
            onUpdate: () => {
              crackState.dirty = true;
            },
          },
          3.22
        ).to(
          crackState,
          {
            pDraw: 0,
            alpha: 0,
            duration: 0.54,
            ease: 'power2.inOut',
            onUpdate: () => {
              crackState.dirty = true;
            },
          },
          3.32
        );
      }, rootRef);
    };

    // Wait for mounted <img> decode + 2 animation frames so React/Home initial hydration settles before drop frame 1
    Promise.race([
      waitForImgElement(spriteRef.current),
      new Promise((r) => setTimeout(r, 450)),
    ]).then(() => {
      if (!cancelled) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!cancelled) startChoreography();
          });
        });
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(maxWaitTimer);
      clearTimeout(hideTimer);
      if (ctx) ctx.revert();
      document.body.classList.remove('is-locked');
    };
  }, [visible, onComplete, crackWeb]);

  if (!visible) return null;

  const chars = PROFILE.splashName.split('');
  const splashEl = (
    <div
      id="splash"
      ref={rootRef}
      className={fadingOut ? 'is-out' : ''}
      role="status"
      aria-label="Loading portfolio"
    >
      <canvas ref={canvasRef} className="preloader-crack-canvas" aria-hidden="true" />

      <div className="preloader-stage" aria-hidden="true">
        <div className="preloader-figure-wrap" ref={figureWrapRef}>
          <div className="preloader-speed-streaks">
            <span className="preloader-speed-streak streak-1" />
            <span className="preloader-speed-streak streak-2" />
            <span className="preloader-speed-streak streak-3" />
          </div>

          <div className="preloader-laptop-glow" />
          <div className="preloader-landing-ring" />
          <div className="preloader-floor-shadow" />

          <div className="preloader-shards">
            {crackWeb.shards.map((sh, i) => (
              <span
                key={`sh-${i}`}
                className={`preloader-shard ${sh.isRed ? 'is-red' : ''}`}
                style={{ width: `${sh.size}px`, height: `${sh.size}px` }}
              />
            ))}
          </div>

          <div className="preloader-actor">
            <img
              ref={spriteRef}
              src={HERO_BOY_SPRITE}
              alt={PROFILE.name}
              className="preloader-sprite preloader-sprite--hero"
              width={460}
              height={1260}
              decoding="async"
            />
          </div>
        </div>

        <div className="preloader-identity">
          <div className="preloader-title" id="splashTitle">
            {chars.map((ch, i) => (
              <span key={i} className="preloader-char">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </div>
          <div className="preloader-role">{PROFILE.role}</div>
        </div>
      </div>

      <div className="preloader-meter" aria-hidden="true">
        <div className="splash-bar">
          <span id="splashBar" ref={barRef} style={{ width: '0%' }} />
        </div>
        <div className="splash-pct" id="splashPct" ref={pctRef}>
          0%
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(splashEl, document.body) : splashEl;
}
