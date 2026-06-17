'use client';

import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particles = useRef<any[]>([]);
  const streams = useRef<any[]>([]);
  const horizonY = useRef(0);
  const targetHorizon = useRef(0);
  const scrollOffset = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let w = 0, h = 0;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
      horizonY.current = h * 0.72;
      targetHorizon.current = horizonY.current;
    };
    resize();
    window.addEventListener('resize', resize);

    // init particles and streams
    for (let i = 0; i < 80; i++) {
      particles.current.push({
        x: Math.random() * w, y: Math.random() * h,
        size: 1 + Math.random() * 2.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3 - 0.1,
        opacity: 0.2 + Math.random() * 0.5,
      });
    }
    for (let i = 0; i < 25; i++) {
      streams.current.push({
        x: Math.random() * w, y: Math.random() * h,
        length: 20 + Math.random() * 60,
        speed: 0.2 + Math.random() * 0.6,
        opacity: 0.1 + Math.random() * 0.3,
        width: 1 + Math.random() * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // glow
      const grad = ctx.createRadialGradient(w/2, horizonY.current, 0, w/2, horizonY.current, h*0.5);
      grad.addColorStop(0, 'rgba(132,125,255,0.25)');
      grad.addColorStop(0.4, 'rgba(0,179,221,0.10)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // horizon line
      ctx.beginPath();
      ctx.moveTo(0, horizonY.current);
      ctx.lineTo(w, horizonY.current);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(132,125,255,0.6)';
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // streams
      streams.current.forEach(stream => {
        const yPos = (stream.y + scrollOffset.current * stream.speed * 0.3) % (h + stream.length) - stream.length;
        ctx.beginPath();
        ctx.moveTo(stream.x, yPos);
        ctx.lineTo(stream.x, yPos + stream.length);
        ctx.strokeStyle = `rgba(132,125,255,${stream.opacity * 0.5})`;
        ctx.lineWidth = stream.width;
        ctx.shadowColor = 'rgba(0,179,221,0.2)';
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // particles
      particles.current.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity * 0.6})`;
        ctx.shadowColor = 'rgba(132,125,255,0.3)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // logo
      const logoX = w/2;
      const logoY = horizonY.current - 60;
      ctx.save();
      ctx.globalAlpha = 0.2 + 0.4 * Math.min(1, (scrollOffset.current / 300));
      ctx.font = 'bold 42px "Playfair Display", serif';
      ctx.fillStyle = '#fff';
      ctx.shadowColor = 'rgba(132,125,255,0.8)';
      ctx.shadowBlur = 40;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SC', logoX, logoY);
      ctx.restore();

      animationRef.current = requestAnimationFrame(draw);
    };

    const updateHorizon = () => {
      const heroEl = document.querySelector('.hero');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const scrollPercent = Math.min(1, Math.max(0, (window.innerHeight - rect.bottom) / (window.innerHeight * 0.8)));
      targetHorizon.current = h * 0.72 - scrollPercent * h * 0.3;
      horizonY.current += (targetHorizon.current - horizonY.current) * 0.05;
      scrollOffset.current += 0.3;
    };

    window.addEventListener('scroll', updateHorizon);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateHorizon);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-1" />;
}