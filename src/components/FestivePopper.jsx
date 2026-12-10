import { useEffect, useMemo, useRef, useState } from 'react';
import productsData from '../data/products.json';

const CONFETTI_COLORS = [
  { main: '#D4AF37', shine: '#FFF3B0' },
  { main: '#C41E3A', shine: '#FF8A9B' },
  { main: '#B76E79', shine: '#FADADD' },
  { main: '#F7E7CE', shine: '#FFFFFF' },
];

const PETAL_COLORS = [
  { light: '#E11D48', mid: '#9F1239', dark: '#6B0F2A' },
  { light: '#F43F5E', mid: '#BE123C', dark: '#881337' },
];

function drawRosePetal(ctx, w, h, palette) {
  const grad = ctx.createRadialGradient(-w * 0.2, -h * 0.2, 1, 0, 0, h * 0.75);
  grad.addColorStop(0, palette.light);
  grad.addColorStop(0.55, palette.mid);
  grad.addColorStop(1, palette.dark);

  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.bezierCurveTo(-w * 0.75, h * 0.15, -w * 0.55, -h * 0.55, 0, -h * 0.42);
  ctx.bezierCurveTo(w * 0.55, -h * 0.55, w * 0.75, h * 0.15, 0, h * 0.5);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}

export default function FestivePopper() {
  const canvasRef = useRef(null);
  const [sideActive, setSideActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Separate non-overlapping tracks:
  // Tags ride on the outer edge (10px), Photos ride slightly inward (148px) with staggered delays
  const sideItems = useMemo(() => {
    const list = Array.isArray(productsData) ? productsData : (productsData?.products || []);
    const getImg = (p) => p?.image || p?.images?.[0] || '';
    const pick = (regex) => list.find((p) => getImg(p) && regex.test(`${p.name || ''} ${p.category || ''}`));

    const picked = [
      pick(/cake/i),
      pick(/rose|flower|bouquet|lily|sunflower/i),
      pick(/balloon/i),
      pick(/chocolate|hamper|gift/i),
    ].filter(Boolean);

    const photos = [];
    const seen = new Set();
    for (const item of [...picked, ...list]) {
      const img = getImg(item);
      if (img && !seen.has(img)) {
        seen.add(img);
        photos.push({ src: img, alt: item.name || 'Gift' });
      }
      if (photos.length >= 4) break;
    }

    const tags = [
      { id: 't1', side: 'left', edgePx: '10px', delay: '0s', title: 'Happy Birthday', bg: '#7A0C24', border: '#FDE68A' },
      { id: 't2', side: 'right', edgePx: '10px', delay: '0.7s', title: 'Happy Anniversary', bg: '#3B186E', border: '#DDD6FE' },
      { id: 't3', side: 'left', edgePx: '10px', delay: '3.2s', title: 'Sorry', bg: '#17152B', border: '#F4A5B5' },
      { id: 't4', side: 'right', edgePx: '10px', delay: '3.9s', title: 'Lunch & Dinner', bg: '#78350F', border: '#FDE68A' },
      { id: 't5', side: 'left', edgePx: '10px', delay: '6.4s', title: 'Emergency Medicine', bg: '#064E3B', border: '#6EE7B7' },
    ];

    const photoCards = photos.map((photo, idx) => ({
      id: `p${idx}`,
      kind: 'photo',
      side: idx % 2 === 0 ? 'left' : 'right',
      edgePx: '16px',
      delay: `${1.5 + idx * 1.9}s`,
      rotate: idx % 2 === 0 ? '-5deg' : '5deg',
      src: photo.src,
      alt: photo.alt,
    }));

    return [
      ...tags.map((t) => ({ ...t, kind: 'tag' })),
      ...photoCards,
    ];
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let confetti = [];
    let petals = [];
    let rafId = null;
    let hideTimer = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = () => {
      if (document.visibilityState !== 'visible') return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 640;

      setBurstKey((k) => k + 1);
      setSideActive(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setSideActive(false), 18000);

      // 1. Confetti from bottom corners
      const countPerSide = isMobile ? 28 : 48;
      const origins = [
        { x: w * 0.03, y: h * 0.94, baseAngle: -Math.PI / 3.1 },
        { x: w * 0.97, y: h * 0.94, baseAngle: -Math.PI + Math.PI / 3.1 },
      ];

      for (const origin of origins) {
        for (let i = 0; i < countPerSide; i++) {
          const spread = (Math.random() - 0.5) * 0.72;
          const angle = origin.baseAngle + spread;
          const speed = (isMobile ? 11 : 15) + Math.random() * 12;
          const palette = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
          const isRibbon = Math.random() < 0.7;

          confetti.push({
            x: origin.x + (Math.random() - 0.5) * 16,
            y: origin.y + (Math.random() - 0.5) * 16,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - Math.random() * 3,
            w: isRibbon ? 5 + Math.random() * 5 : 4 + Math.random() * 3,
            h: isRibbon ? 10 + Math.random() * 9 : 4 + Math.random() * 3,
            isRibbon,
            color: palette.main,
            shine: palette.shine,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.14,
            tilt: Math.random() * Math.PI * 2,
            tiltSpeed: 0.08 + Math.random() * 0.1,
            swayPhase: Math.random() * Math.PI * 2,
            swayAmp: 0.3 + Math.random() * 0.35,
            gravity: 0.14 + Math.random() * 0.06,
            drag: 0.976 + Math.random() * 0.01,
            alpha: 0.92,
            life: 0,
            maxLife: 220 + Math.random() * 110,
          });
        }
      }

      // 2. Falling Rose Petals across screen
      const petalCount = isMobile ? 16 : 28;
      for (let i = 0; i < petalCount; i++) {
        petals.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 220,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 1.0 + Math.random() * 0.75,
          w: 11 + Math.random() * 7,
          h: 14 + Math.random() * 8,
          palette: PETAL_COLORS[i % PETAL_COLORS.length],
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.04 + Math.random() * 0.04,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.025 + Math.random() * 0.02,
          swayAmp: 0.8 + Math.random() * 0.7,
          alpha: 0.88,
          life: 0,
          maxLife: 400 + Math.random() * 140,
        });
      }

      if (!rafId) animate();
    };

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = confetti.length - 1; i >= 0; i--) {
        const p = confetti[i];
        p.life++;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.swayPhase += 0.06;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.tilt += p.tiltSpeed;

        if (p.life > p.maxLife * 0.72) {
          p.alpha = Math.max(0, 1 - (p.life - p.maxLife * 0.72) / (p.maxLife * 0.28));
        }

        if (p.alpha <= 0.01 || p.y > h + 40) {
          confetti.splice(i, 1);
          continue;
        }

        const scaleY = Math.cos(p.tilt);
        const isShimmer = Math.abs(scaleY) < 0.35;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.max(0.14, Math.abs(scaleY)));
        ctx.fillStyle = isShimmer ? p.shine : p.color;

        if (p.isRibbon) {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const pt = petals[i];
        pt.life++;
        pt.swayPhase += pt.swaySpeed;
        pt.x += pt.vx + Math.sin(pt.swayPhase) * pt.swayAmp;
        pt.y += pt.vy;
        pt.rot += pt.rotSpeed;
        pt.tilt += pt.tiltSpeed;

        if (pt.life > pt.maxLife * 0.75 || pt.y > h * 0.88) {
          pt.alpha = Math.max(0, pt.alpha - 0.02);
        }

        if (pt.alpha <= 0.01 || pt.y > h + 30) {
          petals.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.scale(1, Math.max(0.35, Math.abs(Math.cos(pt.tilt))));
        drawRosePetal(ctx, pt.w, pt.h, pt.palette);
        ctx.restore();
      }

      if (confetti.length || petals.length) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const initialTimer = setTimeout(spawnBurst, 1500);
    const intervalId = setInterval(spawnBurst, 5 * 60 * 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      clearTimeout(hideTimer);
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes msSideSlowFall {
          0% {
            transform: translate3d(0, -90px, 0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          82% {
            opacity: 1;
            transform: translate3d(0, 62vh, 0);
          }
          100% {
            transform: translate3d(0, 80vh, 0);
            opacity: 0;
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />

      {sideActive && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden sm:block"
        >
          {sideItems.map((item) => {
            const posStyle = item.kind === 'tag'
              ? { [item.side]: item.edgePx, zIndex: 52 }
              : { [item.side]: item.edgePx, zIndex: 50 };

            return (
              <div
                key={item.id}
                style={{
                  ...posStyle,
                  opacity: 0,
                  animation: `msSideSlowFall 8.5s linear ${item.delay} forwards`,
                }}
                className="absolute top-0"
              >
                {item.kind === 'tag' ? (
                  <div
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.border,
                      color: '#FFFFFF',
                      opacity: 1,
                    }}
                    className="whitespace-nowrap rounded-xl border-2 px-4 py-2 text-xs font-extrabold tracking-wide shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                  >
                    {item.title}
                  </div>
                ) : (
                  <div
                    style={{ transform: `rotate(${item.rotate})`, opacity: 1 }}
                    className="w-16 rounded-lg border-2 border-white bg-white p-1 shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-14 w-full rounded object-cover"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}