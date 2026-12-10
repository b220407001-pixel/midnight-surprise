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

const REAL_GIFT_TAGS = [
  { id: 't1', side: 'left', top: '15%', title: 'Happy Birthday', stamp: 'MIDNIGHT CAKE', paper: '#FFFDF7', ink: '#4A0E1C', ribbon: '#C41E3A', border: '#D4AF37' },
  { id: 't2', side: 'right', top: '18%', title: 'Happy Anniversary', stamp: 'FLOWERS & LOVE', paper: '#FFF8FA', ink: '#4C142B', ribbon: '#BE185D', border: '#E8A0B0' },
  { id: 't3', side: 'left', top: '34%', title: "Happy Father's Day", stamp: 'FOR DAD', paper: '#F8FAFC', ink: '#1E293B', ribbon: '#1E3A8A', border: '#94A3B8' },
  { id: 't4', side: 'right', top: '37%', title: "Happy Mother's Day", stamp: 'WITH GRATITUDE', paper: '#FDF7F4', ink: '#4A1D24', ribbon: '#B45309', border: '#E2B49A' },
  { id: 't5', side: 'left', top: '53%', title: "Happy Valentine's Day", stamp: 'ROMANCE EDIT', paper: '#FFF5F7', ink: '#6B0F2A', ribbon: '#DC2626', border: '#FDA4AF' },
  { id: 't6', side: 'right', top: '56%', title: 'Surprise Delivery', stamp: '12:00 AM DHAKA', paper: '#FAF7F0', ink: '#2B1B0E', ribbon: '#B8860B', border: '#D4AF37' },
  { id: 't7', side: 'left', top: '71%', title: 'Sorry', stamp: 'MAKE IT RIGHT', paper: '#F9F7FD', ink: '#2E1065', ribbon: '#6D28D9', border: '#C4B5FD' },
  { id: 't8', side: 'right', top: '74%', title: 'Lunch & Dinner', stamp: 'FRESH MEALS', paper: '#FFFBEB', ink: '#451A03', ribbon: '#D97706', border: '#FCD34D' },
  { id: 't9', side: 'left', top: '86%', title: 'Emergency Medicine', stamp: 'URGENT CARE', paper: '#F2FDF9', ink: '#064E3B', ribbon: '#0F766E', border: '#6EE7B7' },
  { id: 't10', side: 'right', top: '88%', title: 'Congratulations', stamp: 'CELEBRATE', paper: '#FFFDF7', ink: '#1F2937', ribbon: '#991B1B', border: '#D4AF37' },
  { id: 't11', side: 'left', top: '24%', title: 'Get Well Soon', stamp: 'WARM WISHES', paper: '#F7FAFC', ink: '#1E3A5F', ribbon: '#0284C7', border: '#93C5FD' },
  { id: 't12', side: 'right', top: '27%', title: 'Custom Gift Box', stamp: 'TAILORED FOR YOU', paper: '#FDF8F3', ink: '#3B1E08', ribbon: '#9A3412', border: '#E0B482' },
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
  const [visible, setVisible] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const sidePhotos = useMemo(() => {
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

    const positions = [
      { side: 'left', top: '43%', rotate: '-4deg' },
      { side: 'right', top: '46%', rotate: '4deg' },
      { side: 'left', top: '62%', rotate: '3deg' },
      { side: 'right', top: '65%', rotate: '-3deg' },
    ];

    return photos.map((photo, idx) => ({
      ...photo,
      ...positions[idx],
      id: `photo-${idx}`,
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
      setVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setVisible(false), 14000);

      // Confetti burst from bottom corners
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

      // Falling rose petals across screen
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
        @keyframes msTagSettleIn {
          0% {
            opacity: 0;
            transform: translateY(-10px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />

      {visible && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden xl:block"
        >
          {/* Real Printed Gift-Box Tags positioned along outer left & right margins */}
          {REAL_GIFT_TAGS.map((tag, idx) => (
            <div
              key={tag.id}
              style={{
                [tag.side]: '8px',
                top: tag.top,
                animation: `msTagSettleIn 0.55s ease-out ${idx * 0.07}s both`,
              }}
              className="fixed"
            >
              <div
                style={{
                  backgroundColor: tag.paper,
                  borderColor: tag.border,
                  color: tag.ink,
                }}
                className="relative w-36 rounded-md border px-2.5 py-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.16)]"
              >
                {/* Top ribbon strip like a real gift tag */}
                <div
                  style={{ backgroundColor: tag.ribbon }}
                  className="mx-auto -mt-2.5 mb-1 h-1.5 w-10 rounded-full"
                />
                <div className="truncate text-[8px] font-bold uppercase tracking-[0.14em] opacity-70">
                  {tag.stamp}
                </div>
                <div className="truncate font-serif text-[11px] font-bold leading-tight">
                  {tag.title}
                </div>
              </div>
            </div>
          ))}

          {/* Real Product Photo Keepsake Cards on outer margins */}
          {sidePhotos.map((photo, idx) => (
            <div
              key={photo.id}
              style={{
                [photo.side]: '154px',
                top: photo.top,
                transform: `rotate(${photo.rotate})`,
                animation: `msTagSettleIn 0.65s ease-out ${0.25 + idx * 0.1}s both`,
              }}
              className="fixed"
            >
              <div className="w-14 rounded bg-white p-1 shadow-[0_8px_22px_rgba(0,0,0,0.2)] ring-1 ring-black/10">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-12 w-full rounded-[2px] object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}