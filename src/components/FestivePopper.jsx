import { useEffect, useRef, useState } from 'react';

const CONFETTI_COLORS = [
  { main: '#D4AF37', shine: '#FFF3B0' }, // Metallic Gold
  { main: '#C41E3A', shine: '#FF8A9B' }, // Crimson
  { main: '#B76E79', shine: '#FADADD' }, // Rose Gold
  { main: '#F7E7CE', shine: '#FFFFFF' }, // Champagne
];

const PETAL_COLORS = [
  { light: '#E11D48', mid: '#9F1239', dark: '#6B0F2A' },
  { light: '#F43F5E', mid: '#BE123C', dark: '#881337' },
  { light: '#FDA4AF', mid: '#E11D48', dark: '#9F1239' },
];

const BALLOON_PALETTES = [
  { base: '#C41E3A', highlight: '#FF9EAA', dark: '#6E0819' },
  { base: '#D4AF37', highlight: '#FFF6C4', dark: '#7A5F0B' },
  { base: '#B76E79', highlight: '#FFE0E5', dark: '#6B333D' },
];

// Soft, translucent tags strictly on the LEFT and RIGHT edges (never over center products)
const SIDE_TAGS = [
  { title: 'Happy Birthday', side: 'left', topOffset: '0s', accent: 'text-[#9F1239]' },
  { title: 'Happy Anniversary', side: 'right', topOffset: '0.45s', accent: 'text-[#831843]' },
  { title: 'Sorry', side: 'left', topOffset: '1.1s', accent: 'text-[#5B21B6]' },
  { title: 'Lunch & Dinner', side: 'right', topOffset: '1.55s', accent: 'text-[#92400E]' },
  { title: 'Emergency Medicine', side: 'left', topOffset: '2.2s', accent: 'text-[#0F766E]' },
];

// Draw realistic curved rose petal with 3D shading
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

// Draw soft shaded real-style objects strictly for side margins
function drawSideObject(ctx, kind) {
  if (kind === 'rose') {
    // Stem & leaves
    ctx.strokeStyle = '#166534';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.quadraticCurveTo(3, 16, -1, 24);
    ctx.stroke();

    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.ellipse(-4, 15, 5, 2.2, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Layered rose bloom
    const grad = ctx.createRadialGradient(-2, -3, 1, 0, 0, 12);
    grad.addColorStop(0, '#FB7185');
    grad.addColorStop(0.45, '#BE123C');
    grad.addColorStop(1, '#6B0F2A');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,228,230,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0.4, Math.PI * 1.7);
    ctx.stroke();
  } else if (kind === 'candle') {
    // Warm glow halo
    const glow = ctx.createRadialGradient(0, -14, 1, 0, -14, 15);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.75)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -14, 15, 0, Math.PI * 2);
    ctx.fill();

    // Wax body
    const wax = ctx.createLinearGradient(-4, 0, 4, 0);
    wax.addColorStop(0, '#FEF9C3');
    wax.addColorStop(0.5, '#FDE68A');
    wax.addColorStop(1, '#D97706');
    ctx.fillStyle = wax;
    ctx.fillRect(-4, -6, 8, 22);

    // Flame
    ctx.beginPath();
    ctx.moveTo(0, -21);
    ctx.quadraticCurveTo(4, -13, 0, -8);
    ctx.quadraticCurveTo(-4, -13, 0, -21);
    ctx.fillStyle = '#F97316';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.quadraticCurveTo(2, -12, 0, -9);
    ctx.quadraticCurveTo(-2, -12, 0, -17);
    ctx.fillStyle = '#FEF08A';
    ctx.fill();
  } else if (kind === 'cake') {
    // Plate
    ctx.fillStyle = 'rgba(212, 175, 55, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0, 11, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cake body
    const body = ctx.createLinearGradient(-12, 0, 12, 0);
    body.addColorStop(0, '#FFF1F2');
    body.addColorStop(0.5, '#FFE4E6');
    body.addColorStop(1, '#FECDD3');
    ctx.fillStyle = body;
    ctx.fillRect(-12, -3, 24, 13);

    // Top frosting
    ctx.fillStyle = '#BE123C';
    ctx.beginPath();
    ctx.ellipse(0, -3, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mini candle on cake
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(-1, -12, 2, 9);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(0, -14, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function FestivePopper() {
  const canvasRef = useRef(null);
  const [tagsActive, setTagsActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let confetti = [];
    let petals = [];
    let sideObjects = [];
    let balloons = [];
    let popRings = [];
    let rafId = null;
    let tagHideTimer = null;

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

    const spawnBalloonPop = (x, y, palette) => {
      popRings.push({ x, y, r: 8, maxR: 42, color: palette.highlight, alpha: 0.75 });
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 3.8;
        const c = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        confetti.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          w: 4 + Math.random() * 3,
          h: 7 + Math.random() * 5,
          isRibbon: i % 2 === 0,
          color: i % 3 === 0 ? palette.base : c.main,
          shine: c.shine,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.18,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.1 + Math.random() * 0.1,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 0.25,
          gravity: 0.11,
          drag: 0.965,
          alpha: 0.9,
          life: 0,
          maxLife: 85 + Math.random() * 45,
        });
      }
    };

    const spawnBurst = () => {
      if (document.visibilityState !== 'visible') return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 640;

      // Trigger subtle side-only tags
      setBurstKey((k) => k + 1);
      setTagsActive(true);
      clearTimeout(tagHideTimer);
      tagHideTimer = setTimeout(() => setTagsActive(false), 6800);

      // 1. Center & Full-screen: Confetti (আতশবাজি) from bottom corners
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

      // 2. Center & Full-screen: Realistic Falling Rose Petals (গোলাপের পাপড়ি)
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

      // 3. Strictly LEFT & RIGHT Side Margins: Rose, Candle, Cake
      const objKinds = ['rose', 'cake', 'candle', 'rose', 'candle', 'cake'];
      objKinds.forEach((kind, idx) => {
        const isLeft = idx % 2 === 0;
        const marginX = isLeft
          ? Math.max(26, w * (0.025 + Math.random() * 0.045))
          : Math.min(w - 26, w * (0.93 + Math.random() * 0.045));

        sideObjects.push({
          kind,
          x: marginX,
          y: -30 - idx * 75,
          vy: 1.05 + Math.random() * 0.4,
          rot: (Math.random() - 0.5) * 0.2,
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.88,
          life: 0,
          maxLife: 300,
        });
      });

      // 4. Strictly LEFT & RIGHT Side Margins: Rising 3D Balloons that Pop
      const balloonSides = isMobile ? [0.07, 0.93] : [0.04, 0.09, 0.91, 0.96];
      balloonSides.forEach((ratio, i) => {
        balloons.push({
          x: w * ratio,
          y: h + 50 + i * 55,
          vy: -(2.4 + Math.random() * 0.9),
          r: isMobile ? 20 : 26,
          palette: BALLOON_PALETTES[i % BALLOON_PALETTES.length],
          popY: h * (0.22 + Math.random() * 0.3),
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.9,
        });
      });

      if (!rafId) animate();
    };

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Confetti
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

      // Rose Petals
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

      // Side Objects (Rose, Candle, Cake) — fade out gently by mid-lower screen
      for (let i = sideObjects.length - 1; i >= 0; i--) {
        const o = sideObjects[i];
        o.life++;
        o.swayPhase += 0.03;
        o.x += Math.sin(o.swayPhase) * 0.35;
        o.y += o.vy;

        if (o.y > h * 0.58 || o.life > o.maxLife * 0.72) {
          o.alpha = Math.max(0, o.alpha - 0.025);
        }

        if (o.alpha <= 0.01 || o.y > h * 0.78) {
          sideObjects.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = o.alpha;
        ctx.translate(o.x, o.y);
        ctx.rotate(o.rot + Math.sin(o.swayPhase) * 0.06);
        drawSideObject(ctx, o.kind);
        ctx.restore();
      }

      // Side Balloons
      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.swayPhase += 0.04;
        b.x += Math.sin(b.swayPhase) * 0.5;
        b.y += b.vy;

        if (b.y <= b.popY) {
          spawnBalloonPop(b.x, b.y, b.palette);
          balloons.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.translate(b.x, b.y);

        ctx.beginPath();
        ctx.moveTo(0, b.r * 1.12);
        ctx.quadraticCurveTo(5, b.r * 1.8, -2, b.r * 2.5);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const grad = ctx.createRadialGradient(-b.r * 0.28, -b.r * 0.35, 1, 0, 0, b.r * 1.2);
        grad.addColorStop(0, b.palette.highlight);
        grad.addColorStop(0.35, b.palette.base);
        grad.addColorStop(1, b.palette.dark);

        ctx.beginPath();
        ctx.ellipse(0, 0, b.r * 0.84, b.r * 1.1, 0, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(-b.r * 0.3, -b.r * 0.38, b.r * 0.14, b.r * 0.26, -0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.fill();

        ctx.restore();
      }

      // Pop Rings
      for (let i = popRings.length - 1; i >= 0; i--) {
        const ring = popRings[i];
        ring.r += 2.6;
        ring.alpha -= 0.055;
        if (ring.alpha <= 0.01 || ring.r >= ring.maxR) {
          popRings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ring.alpha;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      if (confetti.length || petals.length || sideObjects.length || balloons.length || popRings.length) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const initialTimer = setTimeout(spawnBurst, 1800);
    const intervalId = setInterval(spawnBurst, 5 * 60 * 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      clearTimeout(tagHideTimer);
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes msSideDrift {
          0% {
            transform: translate3d(0, -40px, 0);
            opacity: 0;
          }
          18% {
            opacity: 0.85;
          }
          70% {
            opacity: 0.72;
            transform: translate3d(0, 42vh, 0);
          }
          100% {
            transform: translate3d(0, 56vh, 0);
            opacity: 0;
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />

      {tagsActive && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden sm:block"
        >
          {SIDE_TAGS.map((item) => (
            <div
              key={item.title}
              style={{
                [item.side]: '14px',
                animation: `msSideDrift 5.4s ease-out ${item.topOffset} forwards`,
              }}
              className="absolute top-0 rounded-full border border-rose-200/80 bg-white/75 px-3 py-1 text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur-md"
            >
              <span className={item.accent}>{item.title}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}