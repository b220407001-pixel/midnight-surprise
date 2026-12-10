import { useEffect, useRef } from 'react';

// Real-world luxury tags with ribbon strings and photorealistic styling
const REAL_TAGS = [
  { text: 'Happy Birthday', sub: '🎂 Special Day', bg: '#FFFDF6', border: '#D4AF37', textCol: '#1E1B10', ribbon: '#C41E3A' },
  { text: 'Happy Anniversary', sub: '💍 Love & Togetherness', bg: '#FFF5F6', border: '#B76E79', textCol: '#3A1E24', ribbon: '#B76E79' },
  { text: 'Sorry', sub: '💐 Make it Right', bg: '#FAF5FF', border: '#8B5CF6', textCol: '#2E1065', ribbon: '#8B5CF6' },
  { text: 'Lunch & Dinner', sub: '🍽️ Feast & Moments', bg: '#FFF8F0', border: '#D97706', textCol: '#451A03', ribbon: '#D97706' },
  { text: 'Emergency Medicine', sub: '💊 Care & Support', bg: '#F0FDF4', border: '#10B981', textCol: '#022C22', ribbon: '#10B981' }
];

const BALLOON_COLORS = [
  { base: '#C41E3A', highlight: '#FF8A9B', dark: '#7A0C1E' }, // Ruby Red
  { base: '#D4AF37', highlight: '#FFF3B0', dark: '#8A6D1C' }, // Metallic Gold
  { base: '#1D4ED8', highlight: '#60A5FA', dark: '#0F2D75' }, // Deep Blue
  { base: '#B76E79', highlight: '#FADADD', dark: '#6E3C45' }, // Rose Gold
];

export default function FestivePopper() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    let rafId = null;

    // Load real high-res images for photorealistic items
    const assets = {
      cake: new Image(),
      rose: new Image(),
      candle: new Image(),
      petal: new Image()
    };

    assets.cake.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="%23FFF"/><stop offset="100%" stop-color="%23F3D8C2"/></linearGradient></defs><ellipse cx="24" cy="38" rx="18" ry="7" fill="%23D4AF37" opacity="0.6"/><rect x="9" y="24" width="30" height="13" rx="2" fill="url(%23g1)"/><ellipse cx="24" cy="24" rx="15" ry="5" fill="%23C41E3A"/><ellipse cx="24" cy="24" rx="13" ry="4" fill="%23FFF"/><path d="M9 28c3 1 6-1 9 0s6 2 9 0 6-2 9 0" stroke="%23C41E3A" stroke-width="2" fill="none"/><rect x="23" y="12" width="2" height="9" fill="%23D4AF37"/><ellipse cx="24" cy="11" rx="1.5" ry="3" fill="%23FF8A00"/></svg>';
    assets.rose.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 10c-5-6-14-1-12 8 2 8 12 18 12 18s10-10 12-18c2-9-7-14-12-8z" fill="%23C41E3A"/><path d="M24 13c-3-4-8-1-7 5 1 5 7 11 7 11s6-6 7-11c1-6-4-9-7-5z" fill="%239B111E"/><path d="M21 34c0 0-4 4-2 7m3-11c0 0 5 3 4 7" stroke="%231E3A1E" stroke-width="2" fill="none"/></svg>';
    assets.candle.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="22" y="16" width="4" height="24" rx="1" fill="%23FEF08A"/><path d="M22 20h4v2h-4zm0 6h4v2h-4z" fill="%23FDE047"/><rect x="23.5" y="11" width="1" height="5" fill="%23451A03"/><path d="M24 4c-2 3-2 6 0 8s2-5 0-8z" fill="%23EA580C"/><path d="M24 6c-1 2-1 4 0 5s1-3 0-5z" fill="%23FDE047"/></svg>';
    assets.petal.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 12 C18 10, 11 16, 15 28 C18 34, 24 38, 24 38 C24 38, 30 34, 33 28 C37 16, 30 10, 24 12 Z" fill="%23C41E3A"/><path d="M24 14 C20 12, 14 17, 17 26 C20 31, 24 35, 24 35 Z" fill="%23B91C1C" opacity="0.6"/></svg>';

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

    const spawnNaturalPopper = () => {
      if (document.visibilityState !== 'visible') return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 640;

      // 1. Natural Falling Rose Petals (ঝরে পড়া পাপড়ি)
      const petalCount = isMobile ? 8 : 15;
      for (let i = 0; i < petalCount; i++) {
        particles.push({
          type: 'petal',
          x: Math.random() * w,
          y: -20 - Math.random() * 80,
          vy: 0.65 + Math.random() * 0.45,
          vx: (Math.random() - 0.5) * 0.4,
          w: 14 + Math.random() * 6,
          h: 18 + Math.random() * 7,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.02,
          swayAmp: 0.6 + Math.random() * 0.6,
          alpha: 1,
          life: 0,
          maxLife: 450 + Math.random() * 150,
        });
      }

      // 2. Real Physical Luxury Tags & Gift Items (কেক, মোমবাতি, গিফট ট্যাগ)
      const itemsToSpawn = isMobile ? REAL_TAGS.slice(0, 3) : REAL_TAGS;
      const lanes = itemsToSpawn.length;
      const laneShuffled = Array.from({ length: lanes }, (_, idx) => idx).sort(() => Math.random() - 0.5);

      itemsToSpawn.forEach((tag, idx) => {
        const lane = laneShuffled[idx];
        const laneW = (w - 100) / lanes;
        const targetX = 50 + lane * laneW + laneW * 0.5 + (Math.random() - 0.5) * 20;

        // Choose item type
        const itemTypes = ['tag', 'cake', 'rose', 'candle'];
        const chosenType = idx === 0 ? 'cake' : idx === 1 ? 'rose' : idx === 2 ? 'candle' : 'tag';

        particles.push({
          type: chosenType,
          tagData: tag,
          x: Math.max(60, Math.min(w - 60, targetX)),
          y: -40 - idx * (isMobile ? 65 : 45) - Math.random() * 30,
          vy: 0.8 + Math.random() * 0.35,
          vx: (Math.random() - 0.5) * 0.25,
          rot: (Math.random() - 0.5) * 0.08,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.015 + Math.random() * 0.01,
          swayAmp: 0.4 + Math.random() * 0.3,
          alpha: 1,
          life: 0,
          maxLife: 500 + Math.random() * 150,
        });
      });

      // 3. Real Balloons Rising and Popping (বাস্তব বেলুন ফুটবে)
      const balloonCount = isMobile ? 2 : 4;
      for (let i = 0; i < balloonCount; i++) {
        const segment = w / (balloonCount + 1);
        const palette = BALLOON_COLORS[i % BALLOON_COLORS.length];
        particles.push({
          type: 'balloon',
          x: segment * (i + 1) + (Math.random() - 0.5) * 30,
          y: h + 30 + i * 50,
          vy: -(1.4 + Math.random() * 0.6),
          r: isMobile ? 16 : 21,
          color: palette,
          popY: h * (0.2 + Math.random() * 0.3),
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.9,
          life: 0,
          maxLife: 400,
        });
      }

      // 4. Subtle Natural Confetti (অল্প কিছু গোল্ড/রোজ গোল্ড মেটালিক স্পার্কল)
      const sparkCount = isMobile ? 15 : 25;
      for (let i = 0; i < sparkCount; i++) {
        particles.push({
          type: 'sparkle',
          x: Math.random() * w,
          y: -10 - Math.random() * 50,
          vy: 1.1 + Math.random() * 0.6,
          vx: (Math.random() - 0.5) * 0.5,
          w: 3 + Math.random() * 2.5,
          h: 5 + Math.random() * 4,
          color: i % 2 === 0 ? '#D4AF37' : '#B76E79',
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          alpha: 0.85,
          life: 0,
          maxLife: 300 + Math.random() * 100,
        });
      }

      if (!rafId) animate();
    };

    const spawnBalloonBurstSparkles = (x, y, colorObj) => {
      // Small real burst effect
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
        const speed = 2.0 + Math.random() * 2.8;
        particles.push({
          type: 'burst',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          r: 1.8 + Math.random() * 1.8,
          color: i % 2 === 0 ? colorObj.highlight : colorObj.base,
          alpha: 0.9,
          life: 0,
          maxLife: 40 + Math.random() * 20,
        });
      }
    };

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Physics
        if (p.type === 'balloon') {
          p.swayPhase += 0.035;
          p.x += Math.sin(p.swayPhase) * 0.45;
          p.y += p.vy;

          if (p.y <= p.popY) {
            spawnBalloonBurstSparkles(p.x, p.y, p.color);
            particles.splice(i, 1);
            continue;
          }
        } else if (p.type === 'burst') {
          p.vx *= 0.95;
          p.vy *= 0.95;
          p.vy += 0.08; // subtle gravity
          p.x += p.vx;
          p.y += p.vy;
          p.alpha = Math.max(0, 0.9 - p.life / p.maxLife);
        } else {
          p.swayPhase += p.swaySpeed || 0.02;
          p.x += (p.vx || 0) + Math.sin(p.swayPhase) * (p.swayAmp || 0.5);
          p.y += p.vy;
          p.rot += p.rotSpeed || 0.01;

          if (p.life > p.maxLife * 0.75 || p.y > h - 40) {
            p.alpha = Math.max(0, 1 - (p.life - p.maxLife * 0.75) / (p.maxLife * 0.25));
          }
        }

        if (p.alpha <= 0.01 || p.y > h + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;

        if (p.type === 'petal' && assets.petal.complete) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(assets.petal, -p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.type === 'cake' && assets.cake.complete) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(assets.cake, -12, -12, 24, 24);
        } else if (p.type === 'rose' && assets.rose.complete) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(assets.rose, -11, -11, 22, 22);
        } else if (p.type === 'candle' && assets.candle.complete) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(assets.candle, -8, -14, 16, 28);
        } else if (p.type === 'tag') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);

          // Luxury tag drawing
          const tw = ctx.measureText(p.tagData.text).width + 20;
          const th = 26;
          const rx = -tw / 2;
          const ry = -th / 2;

          // Tiny ribbon loop at the top
          ctx.beginPath();
          ctx.moveTo(0, ry);
          ctx.quadraticCurveTo(-4, ry - 7, -2, ry - 11);
          ctx.lineTo(2, ry - 11);
          ctx.quadraticCurveTo(4, ry - 7, 0, ry);
          ctx.fillStyle = p.tagData.ribbon;
          ctx.fill();

          // Card shadow
          ctx.shadowColor = 'rgba(0,0,0,0.06)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 1.5;

          // Card background
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(rx, ry, tw, th, 4) : ctx.rect(rx, ry, tw, th);
          ctx.fillStyle = p.tagData.bg;
          ctx.fill();

          ctx.shadowColor = 'transparent';

          // Card gold/color border
          ctx.strokeStyle = p.tagData.border;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Text & subtitle
          ctx.font = '600 9.5px system-ui, sans-serif';
          ctx.fillStyle = p.tagData.textCol;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.tagData.text, 0, -3);

          ctx.font = '500 6.5px system-ui, sans-serif';
          ctx.fillStyle = '#6B7280';
          ctx.fillText(p.tagData.sub, 0, 7);

        } else if (p.type === 'balloon') {
          ctx.translate(p.x, p.y);

          // String
          ctx.beginPath();
          ctx.moveTo(0, p.r * 1.1);
          ctx.quadraticCurveTo(3, p.r * 1.7, -1, p.r * 2.3);
          ctx.strokeStyle = 'rgba(150, 130, 110, 0.45)';
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Realistic balloon gradient
          const grad = ctx.createRadialGradient(-p.r * 0.25, -p.r * 0.35, 1, 0, 0, p.r * 1.2);
          grad.addColorStop(0, p.color.highlight);
          grad.addColorStop(0.35, p.color.base);
          grad.addColorStop(1, p.color.dark);

          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 0.84, p.r * 1.1, 0, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Knot
          ctx.beginPath();
          ctx.moveTo(-2.5, p.r * 1.05);
          ctx.lineTo(2.5, p.r * 1.05);
          ctx.lineTo(0, p.r * 1.22);
          ctx.closePath();
          ctx.fillStyle = p.color.base;
          ctx.fill();

        } else if (p.type === 'burst') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

        } else if (p.type === 'sparkle') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, w, h);
      }
    };

    // Trigger subtle natural popper 3 seconds after page load
    const initialTimer = setTimeout(spawnNaturalPopper, 3000);
    const intervalId = setInterval(spawnNaturalPopper, 5 * 60 * 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}