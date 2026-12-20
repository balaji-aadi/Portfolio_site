import React, { useEffect, useState, useRef } from "react";

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points = [];
    const ripples = [];
    const sparks = [];

    const mouse = { x: -200, y: -200, active: false };
    const smooth = { x: -200, y: -200 };
    let lastMoveTime = 0;

    const startLoop = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - (mouse.active ? mouse.x : e.clientX);
      const dy = e.clientY - (mouse.active ? mouse.y : e.clientY);
      const dist = Math.hypot(dx, dy);

      if (!mouse.active) {
        smooth.x = e.clientX;
        smooth.y = e.clientY;
      }

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      lastMoveTime = now;

      if (dist > 14 && sparks.length < 30) {
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.9 - dx * 0.03,
          vy: (Math.random() - 0.5) * 0.9 - dy * 0.03,
          radius: 1.4 + Math.random() * 1.6,
          life: 1
        });
      }

      startLoop();
    };

    const handleMouseDown = (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 34,
        life: 1
      });
      startLoop();
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const render = () => {
      animationFrameId = null;
      const now = performance.now();
      ctx.clearRect(0, 0, width, height);

      const isMoving = mouse.active && now - lastMoveTime < 140;

      if (mouse.active) {
        smooth.x += (mouse.x - smooth.x) * 0.35;
        smooth.y += (mouse.y - smooth.y) * 0.35;

        const lastPt = points[points.length - 1];
        const movedEnough =
          !lastPt || Math.hypot(smooth.x - lastPt.x, smooth.y - lastPt.y) > 1.5;

        if (isMoving && movedEnough) {
          points.push({ x: smooth.x, y: smooth.y, life: 1 });
          if (points.length > 26) points.shift();
        }
      }

      const idleFade = mouse.active
        ? Math.max(0, 1 - (now - lastMoveTime) / 420)
        : 0;

      if (idleFade > 0.01) {
        const grad = ctx.createRadialGradient(
          smooth.x,
          smooth.y,
          0,
          smooth.x,
          smooth.y,
          68
        );
        grad.addColorStop(0, `rgba(227, 66, 52, ${0.14 * idleFade})`);
        grad.addColorStop(0.55, `rgba(227, 66, 52, ${0.04 * idleFade})`);
        grad.addColorStop(1, "rgba(227, 66, 52, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(smooth.x, smooth.y, 68, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.055;
        if (points[i].life <= 0) points.splice(i, 1);
      }

      if (points.length > 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < points.length - 1; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const p2 = points[i + 1];
          const mid1x = (p0.x + p1.x) / 2;
          const mid1y = (p0.y + p1.y) / 2;
          const mid2x = (p1.x + p2.x) / 2;
          const mid2y = (p1.y + p2.y) / 2;

          const progress = i / points.length;
          const alpha = Math.max(0, p1.life * progress * 0.55);
          const strokeWidth = Math.max(0.6, progress * 4.2 * p1.life);

          ctx.strokeStyle = `rgba(227, 66, 52, ${alpha})`;
          ctx.lineWidth = strokeWidth;
          ctx.beginPath();
          ctx.moveTo(mid1x, mid1y);
          ctx.quadraticCurveTo(p1.x, p1.y, mid2x, mid2y);
          ctx.stroke();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.045;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(227, 66, 52, ${s.life * 0.45})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * s.life, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.14;
        r.life -= 0.05;
        if (r.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(227, 66, 52, ${r.life * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Only keep RAF running while there is active trail, glow, spark, or ripple work
      if (
        idleFade > 0.01 ||
        points.length > 0 ||
        sparks.length > 0 ||
        ripples.length > 0
      ) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
};

export default CustomCursor;
