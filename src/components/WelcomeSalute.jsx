import React, { useEffect, useRef } from 'react';

const PALETTES = [
  ['#f59e0b', '#ea580c', '#e11d48', '#eab308', '#ec4899'],
  ['#10b981', '#0284c7', '#7c3aed', '#f59e0b', '#e11d48'],
  ['#ec4899', '#8b5cf6', '#06b6d4', '#f59e0b', '#22c55e'],
  ['#ef4444', '#f97316', '#eab308', '#f43f5e', '#fb923c'],
  ['#0ea5e9', '#6366f1', '#14b8a6', '#a855f7', '#f59e0b'],
];

const ROCKET_SCHEDULE = [
  { delay: 100, startXRatio: 0.14, targetXRatio: 0.22, targetYRatio: 0.24, headColor: '#ea580c', paletteIndex: 0 },
  { delay: 650, startXRatio: 0.86, targetXRatio: 0.78, targetYRatio: 0.22, headColor: '#0284c7', paletteIndex: 1 },
  { delay: 1200, startXRatio: 0.34, targetXRatio: 0.39, targetYRatio: 0.19, headColor: '#ec4899', paletteIndex: 2 },
  { delay: 1750, startXRatio: 0.66, targetXRatio: 0.61, targetYRatio: 0.26, headColor: '#7c3aed', paletteIndex: 3 },
  { delay: 2300, startXRatio: 0.10, targetXRatio: 0.14, targetYRatio: 0.30, headColor: '#10b981', paletteIndex: 4 },
  { delay: 2850, startXRatio: 0.50, targetXRatio: 0.50, targetYRatio: 0.20, headColor: '#f59e0b', paletteIndex: 0 },
  { delay: 3400, startXRatio: 0.90, targetXRatio: 0.85, targetYRatio: 0.28, headColor: '#0ea5e9', paletteIndex: 1 },
  { delay: 3950, startXRatio: 0.27, targetXRatio: 0.31, targetYRatio: 0.25, headColor: '#e11d48', paletteIndex: 2 },
  { delay: 4500, startXRatio: 0.73, targetXRatio: 0.69, targetYRatio: 0.22, headColor: '#8b5cf6', paletteIndex: 3 },
  { delay: 5150, startXRatio: 0.50, targetXRatio: 0.50, targetYRatio: 0.24, headColor: '#f59e0b', paletteIndex: 4, isFinale: true },
];

function createBurstParticles(x, y, palette, isFinale = false) {
  const particles = [];
  const mainCount = isFinale ? 84 : 54;
  const speedBoost = isFinale ? 1.18 : 1;

  for (let i = 0; i < mainCount; i++) {
    const angle = (Math.PI * 2 * i) / mainCount + (Math.random() - 0.5) * 0.14;
    const ringFactor = i % 3 === 0 ? 0.56 : 1;
    const speed = (2.6 + Math.random() * 4.1) * ringFactor * speedBoost;
    const color = palette[Math.floor(Math.random() * palette.length)];

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 2 + Math.random() * (isFinale ? 2.4 : 2),
      color,
      alpha: 1,
      decay: 0.011 + Math.random() * 0.008,
      gravity: 0.062,
      drag: 0.972,
      trail: [],
    });
  }

  // Ichki yorqin uchqunlar
  const innerCount = isFinale ? 28 : 16;
  for (let i = 0; i < innerCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (1 + Math.random() * 2.1) * speedBoost;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.5 + Math.random() * 1.3,
      color: i % 2 === 0 ? '#f59e0b' : '#ea580c',
      alpha: 1,
      decay: 0.016 + Math.random() * 0.008,
      gravity: 0.044,
      drag: 0.96,
      trail: [],
    });
  }

  return particles;
}

function createSnowflakes(width, height) {
  const count = width < 640 ? 48 : 88;
  const flakes = [];

  for (let i = 0; i < count; i++) {
    const isCrystal = i % 5 === 0;
    const radius = isCrystal ? 3.8 + Math.random() * 2.4 : 1.8 + Math.random() * 2.4;

    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      speedY: 0.65 + Math.random() * 1.25,
      driftAmp: 0.25 + Math.random() * 0.6,
      driftFreq: 0.012 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.45 + Math.random() * 0.45,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.02,
      isCrystal,
    });
  }

  return flakes;
}

function drawCrystal(ctx, x, y, r, angle, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';

  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
  }

  ctx.restore();
}

function checkDarkMode() {
  return (
    document.documentElement.getAttribute('data-theme') === 'dark' ||
    document.body.getAttribute('data-theme') === 'dark'
  );
}

export default function WelcomeSalute() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const snowflakes = createSnowflakes(width, height);
    const rockets = ROCKET_SCHEDULE.map((item) => ({
      ...item,
      flightMs: item.isFinale ? 650 : 580,
      palette: PALETTES[item.paletteIndex % PALETTES.length],
      trail: [],
      exploded: false,
    }));

    const particles = [];
    const flashes = [];
    let simElapsed = 0;
    let lastTime = performance.now();
    let rafId = null;

    const animate = (now) => {
      const dt = Math.min(2, Math.max(0.4, (now - lastTime) / 16.67));
      lastTime = now;
      simElapsed += dt * 16.67;

      const isDark = checkDarkMode();
      const snowColor = isDark ? '#ffffff' : '#60a5fa';
      const crystalColor = isDark ? '#e0f2fe' : '#3b82f6';

      ctx.clearRect(0, 0, width, height);

      // 1. Orqa fonda doimiy qor yog'ishi
      for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        f.phase += f.driftFreq * dt;
        f.y += f.speedY * dt;
        f.x += Math.sin(f.phase) * f.driftAmp * dt;
        f.angle += f.spin * dt;

        if (f.y > height + 14) {
          f.y = -14;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x = width + 14;
        if (f.x > width + 14) f.x = -14;

        if (f.isCrystal) {
          drawCrystal(ctx, f.x, f.y, f.radius, f.angle, crystalColor, f.opacity * (isDark ? 0.9 : 0.65));
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = snowColor;
          ctx.globalAlpha = f.opacity * (isDark ? 0.9 : 0.55);
          ctx.fill();
        }
      }

      // 2. Galma-galdan otilayotgan 10 ta salut raketasi
      for (const rocket of rockets) {
        if (rocket.exploded || simElapsed < rocket.delay) continue;

        const rawT = Math.min(1, (simElapsed - rocket.delay) / rocket.flightMs);
        const easeY = 1 - Math.pow(1 - rawT, 3);
        const sx = width * rocket.startXRatio;
        const tx = width * rocket.targetXRatio;
        const ty = Math.max(90, height * rocket.targetYRatio);

        const rx = sx + (tx - sx) * rawT;
        const ry = height + (ty - height) * easeY;

        rocket.trail.push({ x: rx, y: ry });
        if (rocket.trail.length > 10) rocket.trail.shift();

        if (rocket.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(rocket.trail[0].x, rocket.trail[0].y);
          for (let i = 1; i < rocket.trail.length; i++) {
            ctx.lineTo(rocket.trail[i].x, rocket.trail[i].y);
          }
          ctx.strokeStyle = rocket.headColor;
          ctx.globalAlpha = 0.72;
          ctx.lineWidth = rocket.isFinale ? 3.5 : 2.8;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(rx, ry, rocket.isFinale ? 5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.globalAlpha = 1;
        ctx.fill();

        if (rawT >= 1) {
          rocket.exploded = true;
          flashes.push({
            x: rx,
            y: ry,
            radius: 10,
            maxRadius: rocket.isFinale ? 92 : 66,
            alpha: 0.72,
            color: rocket.headColor,
          });
          particles.push(
            ...createBurstParticles(rx, ry, rocket.palette, rocket.isFinale)
          );
        }
      }

      // 3. Portlash halqalari
      for (let i = flashes.length - 1; i >= 0; i--) {
        const fl = flashes[i];
        fl.radius += 3.6 * dt;
        fl.alpha -= 0.045 * dt;

        if (fl.alpha <= 0 || fl.radius >= fl.maxRadius) {
          flashes.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
        ctx.strokeStyle = fl.color;
        ctx.globalAlpha = fl.alpha;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // 4. Portlagan uchqunlar
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 4) p.trail.shift();

        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.58;
          ctx.lineWidth = Math.max(1.2, p.radius * 0.75);
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    />
  );
}