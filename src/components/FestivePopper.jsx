import { useEffect, useRef, useState } from 'react';

const COLORS = [
  { main: '#D4AF37', shine: '#FFF3B0' }, // Metallic Gold
  { main: '#C41E3A', shine: '#FF8A9B' }, // Brand Crimson
  { main: '#B76E79', shine: '#FADADD' }, // Rose Gold
  { main: '#FFFFFF', shine: '#FFFDF5' }, // Pure White Foil
  { main: '#F59E0B', shine: '#FEF3C7' }, // Warm Amber
];

const BALLOON_PALETTES = [
  { base: '#C41E3A', highlight: '#FF9EAA', dark: '#6E0819' },
  { base: '#D4AF37', highlight: '#FFF6C4', dark: '#7A5F0B' },
  { base: '#1E1B2E', highlight: '#6D658F', dark: '#09080F' },
  { base: '#B76E79', highlight: '#FFE0E5', dark: '#6B333D' },
  { base: '#0F766E', highlight: '#5EEAD4', dark: '#063D39' },
];

const OCCASION_CARDS = [
  { title: 'Happy Birthday', tag: 'MIDNIGHT CAKE & SURPRISE', bg: 'from-[#2A0A14] to-[#5C1124]', border: 'border-[#D4AF37]/70', text: 'text-[#FFFDF6]', accent: 'text-[#FDE68A]', left: '8%', delay: '0s' },
  { title: 'Happy Anniversary', tag: 'FLOWERS & ROMANCE', bg: 'from-[#1F1228] to-[#4A1D3D]', border: 'border-[#F4A5B5]/70', text: 'text-white', accent: 'text-[#FBCFE8]', left: '26%', delay: '0.35s' },
  { title: 'Sorry', tag: 'MAKE IT RIGHT TODAY', bg: 'from-[#1E1B2E] to-[#3B2654]', border: 'border-[#C4B5FD]/70', text: 'text-white', accent: 'text-[#DDD6FE]', left: '46%', delay: '0.7s' },
  { title: 'Lunch & Dinner', tag: 'FRESH MEALS DELIVERED', bg: 'from-[#2C1808] to-[#5C310C]', border: 'border-[#F59E0B]/70', text: 'text-[#FFFBEB]', accent: 'text-[#FDE68A]', left: '64%', delay: '0.2s' },
  { title: 'Emergency Medicine', tag: 'URGENT CARE IN DHAKA', bg: 'from-[#062C29] to-[#0F524C]', border: 'border-[#5EEAD4]/70', text: 'text-white', accent: 'text-[#99F6E4]', left: '80%', delay: '0.55s' },
];

export default function FestivePopper() {
  const canvasRef = useRef(null);
  const [cardsActive, setCardsActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let confetti = [];
    let balloons = [];
    let popRings = [];
    let rafId = null;
    let cardHideTimer = null;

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
      popRings.push({ x, y, r: 12, maxR: 62, color: palette.highlight, alpha: 0.9 });
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.25;
        const speed = 3.5 + Math.random() * 5.5;
        const c = COLORS[Math.floor(Math.random() * COLORS.length)];
        confetti.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          w: 6 + Math.random() * 5,
          h: 10 + Math.random() * 8,
          isRibbon: i % 2 === 0,
          color: i % 3 === 0 ? palette.base : c.main,
          shine: c.shine,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.12 + Math.random() * 0.12,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 0.35 + Math.random() * 0.4,
          gravity: 0.12,
          drag: 0.965,
          alpha: 1,
          life: 0,
          maxLife: 110 + Math.random() * 60,
        });
      }
    };

    const spawnGrandBurst = () => {
      if (document.visibilityState !== 'visible') return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 640;

      // Trigger crisp HTML/CSS luxury cards
      setBurstKey((k) => k + 1);
      setCardsActive(true);
      clearTimeout(cardHideTimer);
      cardHideTimer = setTimeout(() => setCardsActive(false), 7200);

      // 1. Bold full-screen confetti burst from both bottom corners
      const countPerSide = isMobile ? 48 : 80;
      const origins = [
        { x: w * 0.03, y: h * 0.95, baseAngle: -Math.PI / 3.1 },
        { x: w * 0.97, y: h * 0.95, baseAngle: -Math.PI + Math.PI / 3.1 },
      ];

      for (const origin of origins) {
        for (let i = 0; i < countPerSide; i++) {
          const spread = (Math.random() - 0.5) * 0.8;
          const angle = origin.baseAngle + spread;
          const speed = (isMobile ? 13 : 18) + Math.random() * 14;
          const palette = COLORS[Math.floor(Math.random() * COLORS.length)];
          const isRibbon = Math.random() < 0.72;

          confetti.push({
            x: origin.x + (Math.random() - 0.5) * 20,
            y: origin.y + (Math.random() - 0.5) * 20,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - Math.random() * 4,
            w: isRibbon ? 7 + Math.random() * 7 : 5 + Math.random() * 4,
            h: isRibbon ? 13 + Math.random() * 12 : 5 + Math.random() * 4,
            isRibbon,
            color: palette.main,
            shine: palette.shine,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.16,
            tilt: Math.random() * Math.PI * 2,
            tiltSpeed: 0.08 + Math.random() * 0.12,
            swayPhase: Math.random() * Math.PI * 2,
            swayAmp: 0.35 + Math.random() * 0.5,
            gravity: 0.15 + Math.random() * 0.07,
            drag: 0.976 + Math.random() * 0.01,
            alpha: 1,
            life: 0,
            maxLife: 250 + Math.random() * 130,
          });
        }
      }

      // 2. Large, bold 3D glossy balloons rising & popping mid-air
      const balloonCount = isMobile ? 4 : 7;
      for (let i = 0; i < balloonCount; i++) {
        const segment = w / (balloonCount + 1);
        const palette = BALLOON_PALETTES[i % BALLOON_PALETTES.length];
        balloons.push({
          x: segment * (i + 1) + (Math.random() - 0.5) * 40,
          y: h + 60 + i * 55,
          vy: -(3.2 + Math.random() * 1.4),
          r: isMobile ? 28 : 38,
          palette,
          popY: h * (0.18 + Math.random() * 0.38),
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.96,
        });
      }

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

        if (p.alpha <= 0.01 || p.y > h + 50) {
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

      // Large 3D Balloons
      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.swayPhase += 0.045;
        b.x += Math.sin(b.swayPhase) * 0.85;
        b.y += b.vy;

        if (b.y <= b.popY) {
          spawnBalloonPop(b.x, b.y, b.palette);
          balloons.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.translate(b.x, b.y);

        // Ribbon string
        ctx.beginPath();
        ctx.moveTo(0, b.r * 1.15);
        ctx.quadraticCurveTo(8, b.r * 1.85, -4, b.r * 2.7);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // 3D shaded balloon body
        const grad = ctx.createRadialGradient(-b.r * 0.3, -b.r * 0.38, 2, 0, 0, b.r * 1.25);
        grad.addColorStop(0, b.palette.highlight);
        grad.addColorStop(0.32, b.palette.base);
        grad.addColorStop(1, b.palette.dark);

        ctx.shadowColor = 'rgba(0,0,0,0.22)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 6;

        ctx.beginPath();
        ctx.ellipse(0, 0, b.r * 0.85, b.r * 1.12, 0, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.shadowColor = 'transparent';

        // Crisp specular reflection
        ctx.beginPath();
        ctx.ellipse(-b.r * 0.32, -b.r * 0.4, b.r * 0.14, b.r * 0.28, -0.45, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.fill();

        // Knot
        ctx.beginPath();
        ctx.moveTo(-4, b.r * 1.08);
        ctx.lineTo(4, b.r * 1.08);
        ctx.lineTo(0, b.r * 1.28);
        ctx.closePath();
        ctx.fillStyle = b.palette.dark;
        ctx.fill();

        ctx.restore();
      }

      // Pop Shockwave Rings
      for (let i = popRings.length - 1; i >= 0; i--) {
        const ring = popRings[i];
        ring.r += 3.5;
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
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      if (confetti.length > 0 || balloons.length > 0 || popRings.length > 0) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, w, h);
      }
    };

    // Trigger 1.8s after load, then every 5 minutes
    const initialTimer = setTimeout(spawnGrandBurst, 1800);
    const intervalId = setInterval(spawnGrandBurst, 5 * 60 * 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      clearTimeout(cardHideTimer);
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes msCardSwoop {
          0% {
            transform: translate3d(-50%, -120px, 0) rotate(-4deg) scale(0.92);
            opacity: 0;
          }
          12% {
            opacity: 1;
            transform: translate3d(-50%, 14vh, 0) rotate(2deg) scale(1);
          }
          75% {
            opacity: 0.98;
            transform: translate3d(-50%, 66vh, 0) rotate(-2deg) scale(1);
          }
          100% {
            transform: translate3d(-50%, 96vh, 0) rotate(3deg) scale(0.95);
            opacity: 0;
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />

      {cardsActive && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {OCCASION_CARDS.map((card) => (
            <div
              key={card.title}
              style={{
                left: card.left,
                animation: `msCardSwoop 6.4s cubic-bezier(0.22, 1, 0.36, 1) ${card.delay} forwards`,
              }}
              className={`absolute top-0 whitespace-nowrap rounded-xl border ${card.border} bg-gradient-to-br ${card.bg} px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md`}
            >
              <div className={`text-[9px] font-bold uppercase tracking-[0.18em] ${card.accent}`}>
                {card.tag}
              </div>
              <div className={`mt-0.5 text-sm font-extrabold tracking-wide sm:text-base ${card.text}`}>
                {card.title}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}