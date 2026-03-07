import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  isUser?: boolean;
}

const WorldPreview = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    // Initialize nodes
    const nodes: Node[] = [];
    for (let i = 0; i < 40; i++) {
      nodes.push({
        x: Math.random() * w(),
        y: Math.random() * h(),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1.5,
        opacity: Math.random() * 0.5 + 0.2,
        isUser: i === 0,
      });
    }
    nodesRef.current = nodes;

    const draw = () => {
      ctx.clearRect(0, 0, w(), h());

      // Update positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w()) node.vx *= -1;
        if (node.y < 0 || node.y > h()) node.vy *= -1;
      });

      // Draw connections
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (i >= j) return;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            if (a.isUser || b.isUser) {
              ctx.strokeStyle = `hsla(36, 72%, 55%, ${alpha * 2})`;
            } else {
              ctx.strokeStyle = `hsla(0, 0%, 100%, ${alpha})`;
            }
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.isUser ? 5 : node.radius, 0, Math.PI * 2);
        if (node.isUser) {
          ctx.fillStyle = `hsla(36, 72%, 55%, 0.9)`;
          ctx.shadowColor = "hsla(36, 72%, 55%, 0.4)";
          ctx.shadowBlur = 20;
        } else {
          ctx.fillStyle = `hsla(0, 0%, 100%, ${node.opacity})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            The world
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-gradient">
            A living network of agents
          </h2>
        </motion.div>

        <motion.div
          className="relative rounded-3xl overflow-hidden glass"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-[400px] sm:h-[500px]"
          />
          {/* Overlay labels */}
          <div className="absolute bottom-8 left-8 glass rounded-xl px-5 py-3">
            <p className="text-xs text-muted-foreground mb-1">Your agent status</p>
            <p className="text-sm font-medium text-primary">Exploring career transition cluster</p>
          </div>
          <div className="absolute top-8 right-8 glass rounded-xl px-5 py-3">
            <p className="text-xs text-muted-foreground mb-1">Discoveries</p>
            <p className="text-sm font-medium text-foreground">3 strong matches forming</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorldPreview;
