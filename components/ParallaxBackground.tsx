import React, { useEffect, useRef } from 'react';

const ParallaxBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bulbRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (reducedMotion) drawLogoBackground();
    };

    const drawLogoBackground = () => {
      time += 0.015;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Drift a set distance over the whole page, so the graphics stay in view behind every section.
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, window.scrollY / maxScroll) - 0.5;
      const ty = reducedMotion ? 0 : -progress * canvas.height * 0.4;
      if (bulbRef.current) bulbRef.current.style.transform = `translateY(${ty * 0.4}px) scale(1.8)`;

      ctx.save();
      ctx.translate(centerX, centerY + ty);

      const scale = Math.min(canvas.width, canvas.height) * 0.006;
      ctx.scale(scale, scale);

      // 1. Draw Energy Rays
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const rayAngle = (i * 30 * Math.PI) / 180;
        const shimmer = (Math.sin(time * 2 + i) * 0.5 + 0.5) * 0.15 + 0.05;

        ctx.beginPath();
        ctx.setLineDash([2, 4]);
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(rayAngle) * 60, Math.sin(rayAngle) * 60);
        ctx.strokeStyle = `rgba(255, 255, 255, ${shimmer})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      ctx.restore();

      // 2. Draw Lightbulb Frame
      ctx.beginPath();
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.2)';

      ctx.moveTo(-40, 40);
      ctx.bezierCurveTo(-80, -20, -60, -80, 0, -80);
      ctx.bezierCurveTo(60, -80, 80, -20, 40, 40);
      ctx.lineTo(40, 60);
      ctx.lineTo(-40, 60);
      ctx.closePath();
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-30, 70 + i * 10);
        ctx.lineTo(30, 70 + i * 10);
        ctx.stroke();
      }

      // 3. Draw 3D-feeling Atom Orbits
      const drawOrbit = (rx: number, ry: number, rotateAngle: number, speed: number, color: string) => {
        ctx.save();
        ctx.rotate(rotateAngle);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 0.3;
        ctx.stroke();

        const pos = time * speed;
        const ex = rx * Math.cos(pos);
        const ey = ry * Math.sin(pos);

        ctx.beginPath();
        ctx.arc(ex, ey, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fill();

        ctx.restore();
      };

      ctx.save();
      drawOrbit(45, 18, Math.PI / 4, 1.2, '#60a5fa');
      drawOrbit(45, 18, -Math.PI / 4, 1.5, '#c084fc');
      drawOrbit(45, 18, Math.PI / 2, 0.9, '#fff');

      const corePulse = Math.sin(time * 4) * 2 + 8;
      const coreGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, corePulse * 2.5);
      coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      coreGlow.addColorStop(0.4, 'rgba(96, 165, 250, 0.3)');
      coreGlow.addColorStop(1, 'transparent');

      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(0, 0, corePulse * 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();

      if (!reducedMotion) animationFrameId = requestAnimationFrame(drawLogoBackground);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    if (!reducedMotion) drawLogoBackground();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden" aria-hidden="true">
      {/* Soft color glows */}
      <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute top-[30%] -right-[5%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-[15%] left-[15%] w-[50%] h-[50%] bg-blue-700/20 blur-[120px] rounded-full"></div>

      {/* Oversized bulb outline */}
      <svg
        ref={bulbRef}
        viewBox="0 0 24 24"
        fill="none"
        className="absolute inset-0 m-auto w-[90vh] h-[90vh] opacity-[0.07] blur-[2px]"
        style={{ transform: 'scale(1.8)' }}
      >
        <path
          d="M9 18h6m-3-15a7 7 0 0 0-7 7c0 2.5 2 4.5 2 7h10c0-2.5 2-4.5 2-7a7 7 0 0 0-7-7Z"
          stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
        />
        <path d="M10 22h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* Energy rays, bulb frame, orbiting electrons and core */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-[0.35]" />
    </div>
  );
};

export default ParallaxBackground;
