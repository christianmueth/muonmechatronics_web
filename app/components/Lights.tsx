"use client";

import { useEffect, useRef } from "react";

/**
 * The page's moving light: a field of faint particles whose links brighten near the pointer, and a
 * spotlight inside every [data-glow] card. On touch screens a card lights up as it reaches the
 * middle of the screen instead. The field is drawn once and left still for reduced motion.
 */
export default function Lights() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let dots: Array<{ x: number; y: number; vx: number; vy: number; gold: boolean }> = [];

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = width !== window.innerWidth;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (widthChanged) {
        const count = Math.min(70, Math.round((width * height) / 19000));
        dots = Array.from({ length: count }, (_, index) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          gold: index % 6 === 0,
        }));
      }
      if (still) draw();
    }

    function draw() {
      const ctx = context!;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const near = Math.max(0, 1 - Math.hypot(dot.x - pointer.x, dot.y - pointer.y) / 240);
        for (let j = i + 1; j < dots.length; j++) {
          const distance = Math.hypot(dot.x - dots[j].x, dot.y - dots[j].y);
          if (distance > 130) continue;
          ctx.strokeStyle = `rgba(58,160,255,${(1 - distance / 130) * (0.1 + near * 0.5)})`;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
        ctx.fillStyle = dot.gold ? `rgba(255,192,65,${0.45 + near * 0.55})` : `rgba(110,180,255,${0.28 + near * 0.6})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1.3 + near * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick() {
      for (const dot of dots) {
        dot.x = (dot.x + dot.vx + width) % width;
        dot.y = (dot.y + dot.vy + height) % height;
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-glow]") : null;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    }

    function onVisibility() {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(tick);
    }

    let observer: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-lit", entry.isIntersecting)),
        { rootMargin: "-38% 0px -38% 0px" },
      );
      document.querySelectorAll("[data-glow]").forEach((card) => observer!.observe(card));
    }

    resize();
    onVisibility();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="field" aria-hidden="true" />;
}
