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

const SIDE_TAGS = [
  { title: 'Happy Birthday', side: 'left', delay: '0s', bg: 'bg-[#881337]/92 border-[#FDE68A]/70 text-white' },
  { title: 'Happy Anniversary', side: 'right', delay: '0.4s', bg: 'bg-[#4C1D95]/92 border-[#DDD6FE]/70 text-white' },
  { title: 'Sorry', side: 'left', delay: '1.1s', bg: 'bg-[#1E1B2E]/92 border-[#F4A5B5]/70 text-white' },
  { title: 'Lunch & Dinner', side: 'right', delay: '1.5s', bg: 'bg-[#78350F]/92 border-[#FDE68A]/70 text-white' },
  { title: 'Emergency Medicine', side: 'left', delay: '2.2s', bg: 'bg-[#064E3B]/92 border-[#6EE7B7]/70 text-white' },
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

  // Pick 4 real product photos (cake, flower/rose, balloon, gift) from catalog
  const realSidePhotos = useMemo(() => {
    const list = Array.isArray(productsData) ? productsData : (productsData?.products || []);
    const getImg = (p) => p?.image || p?.images?.[0] || '';
    const pick = (regex) => list.find((p) => getImg(p) && regex.test(`${p.name || ''} ${p.category || ''}`));

    const picked = [
      pick(/cake/i),
      pick(/rose|flower|bouquet|lily|sunflower/i),
      pick(/balloon/i),
      pick(/chocolate|hamper|gift/i),
    ].filter(Boolean);

    const unique = [];
    const seen = new Set();
    for (const item of [...picked, ...list]) {
      const img = getImg(item);
      if (img && !seen.has(img)) {
        seen.add(img);
        unique.push({ src: img, alt: item.name || 'Gift' });
      }
      if (unique.length >= 4) break;
    }

    return unique.map((item, idx) => ({
      ...item,
      side: idx % 2 === 0 ? 'left' : 'right',
      delay: `${0.7 + idx * 0.75}s`,
      rotate: idx % 2 === 0 ? '-6deg' : '6deg',
    }));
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
      hideTimer = setTimeout(() => setSideActive(false), 7400);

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
          vy: 1.15 + Math.random() * 0.85,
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
          maxLife: 360 + Math.random() * 140,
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
        @keyframes msSideGlide {
          0% {
            transform: translate3d(0, -60px, 0) scale(0.94);
            opacity: 0;
          }
          15% {
            opacity: 0.96;
          }
          75% {
            opacity: 0.92;
            transform: translate3d(0, 48vh, 0) scale(1);
          }
          100% {
            transform: translate3d(0, 66vh, 0) scale(0.95);
            opacity: 0;
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />

      {sideActive && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden sm:block"
        >
          {/* Bold, Larger Side Occasion Tags */}
          {SIDE_TAGS.map((item) => (
            <div
              key={item.title}
              style={{
                [item.side]: '14px',
                animation: `msSideGlide 5.6s ease-out ${item.delay} forwards`,
              }}
              className={`absolute top-0 rounded-xl border px-3.5 py-2 text-xs font-extrabold tracking-wide shadow-lg backdrop-blur-md ${item.bg}`}
            >
              {item.title}
            </div>
          ))}

          {/* Real Product Photos (Polaroid Style) on Sides — Zero Cartoons */}
          {realSidePhotos.map((photo, idx) => (
            <div
              key={photo.src + idx}
              style={{
                [photo.side]: '16px',
                animation: `msSideGlide 6.2s ease-out ${photo.delay} forwards`,
              }}
              className="absolute top-0"
            >
              <div
                style={{ transform: `rotate(${photo.rotate})` }}
                className="w-16 rounded-lg border border-white/80 bg-white p-1 shadow-[0_10px_25px_rgba(0,0,0,0.22)]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-14 w-full rounded object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}