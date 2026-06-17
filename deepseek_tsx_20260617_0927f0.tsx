'use client';

import { useEffect, useRef } from 'react';

export default function WowSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const animRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let w = 0, h = 0;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (p: number) => {
      ctx.clearRect(0, 0, w, h);
      const horizonY = h * (1 - p * 0.6);
      const horizonWidth = w * (0.2 + p * 0.8);
      const alpha = Math.min(1, p * 2);

      // glow
      const grad = ctx.createRadialGradient(w/2, horizonY, 0, w/2, horizonY, horizonWidth*0.6);
      grad.addColorStop(0, `rgba(0,102,255,${0.15*alpha})`);
      grad.addColorStop(1, 'rgba(0,102,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // horizon
      ctx.beginPath();
      ctx.moveTo(w/2 - horizonWidth/2, horizonY);
      ctx.quadraticCurveTo(w/2, horizonY - 10*p, w/2 + horizonWidth/2, horizonY);
      ctx.strokeStyle = `rgba(0,102,255,${0.8*alpha})`;
      ctx.lineWidth = 2 + p*4;
      ctx.shadowColor = `rgba(0,102,255,${0.5*alpha})`;
      ctx.shadowBlur = 30;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // data streams
      if (p > 0.2) {
        const streamProgress = Math.min(1, (p - 0.2) / 0.4);
        const numStreams = 12;
        const streamAlpha = streamProgress * 0.6;
        for (let i = 0; i < numStreams; i++) {
          const x = (i / numStreams) * w + (Math.random() - 0.5) * 20;
          const yBase = horizonY + 20 + i * 8;
          const length = 40 + streamProgress * 120;
          const angle = -Math.PI/2 + (Math.random() - 0.5) * 0.8;
          const x2 = x + Math.sin(angle) * length;
          const y2 = yBase + Math.cos(angle) * length * 0.6;
          const grd = ctx.createLinearGradient(x, yBase, x2, y2);
          grd.addColorStop(0, `rgba(0,255,200,${0.1*streamAlpha})`);
          grd.addColorStop(0.5, `rgba(0,102,255,${0.4*streamAlpha})`);
          grd.addColorStop(1, `rgba(0,255,200,${0.1*streamAlpha})`);
          ctx.beginPath();
          ctx.moveTo(x, yBase);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = grd;
          ctx.lineWidth = 1.5 + streamProgress * 2;
          ctx.shadowColor = `rgba(0,102,255,${0.2*streamAlpha})`;
          ctx.shadowBlur = 12;
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      // chart line
      if (p > 0.5) {
        const chartProgress = Math.min(1, (p - 0.5) / 0.3);
        const chartAlpha = chartProgress * 0.9;
        const points = 60;
        const startX = w * 0.1;
        const endX = w * 0.9;
        const baseY = horizonY + 60;
        const amplitude = 40 + chartProgress * 80;
        const values = [];
        for (let i = 0; i < points; i++) {
          const t = i / points;
          const trend = t * 1.2 + Math.sin(t * 10) * 0.08 + Math.sin(t * 25) * 0.04;
          values.push(baseY - trend * amplitude * chartProgress);
        }
        // area
        ctx.beginPath();
        ctx.moveTo(startX, baseY + 20);
        for (let i = 0; i < points; i++) {
          const x = startX + (endX - startX) * (i / points);
          ctx.lineTo(x, values[i]);
        }
        ctx.lineTo(endX, baseY + 20);
        ctx.closePath();
        ctx.fillStyle = `rgba(0,102,255,${0.08*chartAlpha})`;
        ctx.fill();

        // line
        ctx.beginPath();
        for (let i = 0; i < points; i++) {
          const x = startX + (endX - startX) * (i / points);
          if (i === 0) ctx.moveTo(x, values[i]);
          else ctx.lineTo(x, values[i]);
        }
        ctx.strokeStyle = `rgba(0,255,200,${0.6*chartAlpha})`;
        ctx.lineWidth = 2 + chartProgress * 2;
        ctx.shadowColor = `rgba(0,255,200,${0.3*chartAlpha})`;
        ctx.shadowBlur = 25;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // dots
        for (let i = 0; i < points; i += 8) {
          const x = startX + (endX - startX) * (i / points);
          const y = values[i];
          ctx.beginPath();
          ctx.arc(x, y, 3 + chartProgress * 2, 0, Math.PI*2);
          ctx.fillStyle = `rgba(0,255,200,${0.4*chartAlpha})`;
          ctx.shadowColor = `rgba(0,255,200,${0.5*chartAlpha})`;
          ctx.shadowBlur = 20;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // SyDy logo
      if (p > 0.75) {
        const logoProgress = Math.min(1, (p - 0.75) / 0.15);
        const logoAlpha = logoProgress;
        const scale = 0.5 + logoProgress * 0.5;
        const cx = w / 2;
        const cy = h * 0.25;
        ctx.save();
        ctx.globalAlpha = logoAlpha;
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.font = 'bold 80px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,102,255,0.6)';
        ctx.shadowBlur = 60;
        ctx.fillStyle = '#0066FF';
        ctx.fillText('S', -120, 0);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('y', -68, 0);
        ctx.fillStyle = '#0066FF';
        ctx.fillText('D', -16, 0);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('y', 36, 0);
        ctx.shadowBlur = 20;
        ctx.font = '18px Inter, sans-serif';
        ctx.fillStyle = `rgba(255,255,255,${0.5*logoAlpha})`;
        ctx.fillText('ANALYTICS', 0, 70);
        ctx.shadowBlur = 0;
        ctx.restore();
      }
    };

    const update = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      progressRef.current = Math.min(1, Math.max(0, scrolled / total));
      draw(progressRef.current);
      animRef.current = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', update);
    update();

    return () => {
      window.removeEventListener('scroll', update);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="algo-wow" ref={sectionRef as any}>
      <div className="algo-wow-sticky">
        <canvas ref={canvasRef} id="algo-wow-canvas"></canvas>
        <div className={`algo-wow-message ${progressRef.current > 0.85 ? 'visible' : ''}`}>
          <h2>Prosperity Through Vision</h2>
          <p>SyDy Analytics · Algorithmic Intelligence</p>
        </div>
        <div className="algo-scroll-hint">Scroll to reveal</div>
      </div>
    </div>
  );
}