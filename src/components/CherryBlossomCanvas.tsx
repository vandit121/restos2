import { useEffect, useRef } from 'react';

export default function CherryBlossomCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const resizeCanvas = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(container);

    class Petal {
      x!: number;
      y!: number;
      w!: number;
      h!: number;
      opacity!: number;
      flip!: number;
      xSpeed!: number;
      ySpeed!: number;
      flipSpeed!: number;

      constructor() {
        this.init();
      }

      init() {
        // Start from top-right where tree usually extends
        this.x = width * (0.5 + Math.random() * 0.5);
        this.y = -20 - Math.random() * height * 0.3;
        this.w = 8 + Math.random() * 12;
        this.h = 6 + Math.random() * 8;
        this.opacity = 0.4 + Math.random() * 0.5;
        this.flip = Math.random() * Math.PI;
        this.xSpeed = -0.4 - Math.random() * 1.2; // Drift leftwards
        this.ySpeed = 0.6 + Math.random() * 0.8;  // Fall downwards
        this.flipSpeed = Math.random() * 0.02 + 0.01;
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.y > height + 20 || this.x < -20) {
          this.init();
        }
        this.x += this.xSpeed;
        this.y += this.ySpeed;
        this.flip += this.flipSpeed;

        c.save();
        c.translate(this.x, this.y);
        c.rotate(this.flip);
        c.scale(Math.sin(this.flip), 1);

        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(-this.w / 2, -this.h / 2, -this.w / 2, this.h / 2, 0, this.h);
        c.bezierCurveTo(this.w / 2, this.h / 2, this.w / 2, -this.h / 2, 0, 0);

        // Warm organic blue-gold tea leaf accents
        c.fillStyle = this.w % 2 === 0 
          ? `rgba(11, 92, 203, ${this.opacity * 0.08})` 
          : `rgba(255, 200, 87, ${this.opacity * 0.12})`;
        c.fill();
        c.restore();
      }
    }

    const petals: Petal[] = [];
    const MAX_PETALS = 32;
    for (let i = 0; i < MAX_PETALS; i++) {
      const p = new Petal();
      // Scatter petals across screen initially
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      petals.push(p);
    }

    let animationId: number;
    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw organic Sun Glow morning gradient
      const gradient = ctx.createRadialGradient(
        width * 0.9, height * 0.1, 10,
        width * 0.8, height * 0.2, Math.max(width, height) * 0.8
      );
      gradient.addColorStop(0, '#f0f5ff'); // subtle light blue
      gradient.addColorStop(0.4, '#FAF8F3'); // warm cream white
      gradient.addColorStop(1, '#f3f1eb'); // warm clay
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw morning organic grain textures directly (high fidelity)
      ctx.fillStyle = 'rgba(44, 42, 40, 0.015)'; // super thin shadow
      for (let i = 0; i < 4; i++) {
        // Simple procedural lines or texture simulation if desired, 
        // but let CSS paper-grain layer handle it perfectly on top.
      }

      // 3. Draw falling Sakura petals
      petals.forEach(p => p.draw(ctx));

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      id="cherry-blossom-container"
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />
    </div>
  );
}
