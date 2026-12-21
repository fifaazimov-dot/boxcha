import React, { useEffect, useRef, useState } from 'react';

const LEFT_COLORS = ['#f59e0b', '#ea580c', '#e11d48', '#eab308', '#ec4899'];
const RIGHT_COLORS = ['#10b981', '#0284c7', '#7c3aed', '#f59e0b', '#e11d48'];

function createBurstParticles(x, y, palette) {
  const particles = [];
  const mainCount = 68;

  for (let i = 0; i < mainCount; i++) {
    const angle = (Math.PI * 2 * i) / mainCount + (Math.random() - 0.5) * 0.14;
    const ringFactor = i % 3 === 0 ? 0.56 : 1;
    const speed = (2.8 + Math.random() * 4.4) * ringFactor;
    const color = palette[Math.floor(Math.random() * palette.length)];

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 2.2 + Math.random() * 2.2,
      color,
      alpha: 1,
      decay: 0.011 + Math.random() * 0.008,
      gravity: 0.065,
      drag: 0.972,
      trail: [],
    });
  }

  // Ichki yorqin uchqunlar
  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.1 + Math.random() * 2.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.6 + Math.random() * 1.4,
      color: i % 2 === 0 ? '#f59e0b' : '#ea580c',
      alpha: 1,
      decay: 0.016 + Math.random() * 0.008,
      gravity: 0.045,
      drag: 0.96,
      trail: [],
    });
  }

  return particles;
}

export default function WelcomeSalute() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setActive(false);
      return undefined;
    }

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

    const rockets = [
      {
        delay: 120,
        flightMs: 650,
        startXRatio: 0.18,
        targetXRatio: 0.28,
        targetYRatio: 0.28,
        palette: LEFT_COLORS,
        headColor: '#ea580c',
        trail: [],
        exploded: false,
      },
      {
        delay: 420,
        flightMs: 650,
        startXRatio: 0.82,
        targetXRatio: 0.72,
        targetYRatio: 0.25,
        palette: RIGHT_COLORS,
        headColor: '#0284c7',
        trail: [],
        exploded: false,
      },
    ];

    const particles = [];
    const flashes = [];
    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = null;

    const animate = (now) => {
      const elapsed = now - startTime;
      const dt = Math.min(2, Math.max(0.4, (now - lastTime) / 16.67));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Uchayotgan 2 ta salut raketasi
      for (const rocket of rockets) {
        if (rocket.exploded || elapsed < rocket.delay) continue;

        const rawT = Math.min(1, (elapsed - rocket.delay) / rocket.flightMs);
        const easeY = 1 - Math.pow(1 - rawT, 3);
        const sx = width * rocket.startXRatio;
        const tx = width * rocket.targetXRatio;
        const ty = Math.max(100, height * rocket.targetYRatio);

        const rx = sx + (tx - sx) * rawT;
        const ry = height + (ty - height) * easeY;

        rocket.trail.push({ x: rx, y: ry });
        if (rocket.trail.length > 10) rocket.trail.shift();

        // Raketa izi
        if (rocket.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(rocket.trail[0].x, rocket.trail[0].y);
          for (let i = 1; i < rocket.trail.length; i++) {
            ctx.lineTo(rocket.trail[i].x, rocket.trail[i].y);
          }
          ctx.strokeStyle = rocket.headColor;
          ctx.globalAlpha = 0.7;
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Raketa uchi
        ctx.beginPath();
        ctx.arc(rx, ry, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.globalAlpha = 1;
        ctx.fill();

        if (rawT >= 1) {
          rocket.exploded = true;
          flashes.push({
            x: rx,
            y: ry,
            radius: 10,
            maxRadius: 68,
            alpha: 0.7,
            color: rocket.headColor,
          });
          particles.push(...createBurstParticles(rx, ry, rocket.palette));
        }
      }

      // 2. Portlash halqalari
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.radius += 3.6 * dt;
        f.alpha -= 0.045 * dt;

        if (f.alpha <= 0 || f.radius >= f.maxRadius) {
          flashes.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.strokeStyle = f.color;
        ctx.globalAlpha = f.alpha;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // 3. Portlagan uchqunlar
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
          ctx.globalAlpha = p.alpha * 0.6;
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

      const allExploded = rockets.every((r) => r.exploded);
      if ((allExploded && particles.length === 0 && flashes.length === 0) || elapsed > 5200) {
        ctx.clearRect(0, 0, width, height);
        setActive(false);
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (!active) return null;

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