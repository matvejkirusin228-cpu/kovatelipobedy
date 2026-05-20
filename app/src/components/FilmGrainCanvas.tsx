import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FilmGrainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      canvas.style.display = 'none';
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;

    function resize() {
      w = Math.ceil(window.innerWidth / 2);
      h = Math.ceil(window.innerHeight / 2);
      canvas!.width = w;
      canvas!.height = h;
    }

    resize();
    window.addEventListener('resize', resize);

    const imageData = ctx.createImageData(w, h);
    const data = imageData.data;
    const density = 0.3;

    function draw() {
      for (let i = 0; i < data.length; i += 4) {
        if (Math.random() < density) {
          const val = Math.random() * 255;
          data[i] = val;
          data[i + 1] = val;
          data[i + 2] = val;
          data[i + 3] = 255;
        }
      }
      ctx!.putImageData(imageData, 0, 0);
      animId = requestAnimationFrame(draw);
    }

    draw();

    gsap.fromTo(canvas, { opacity: 0 }, { opacity: 0.08, duration: 0.8, ease: 'power2.out', delay: 0.3 });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: 0,
      }}
    />
  );
}
