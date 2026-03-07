import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface WorldNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  cluster: number;
  isUser?: boolean;
}

const clusterColors = [
  { h: 36, s: 72, l: 55 },  // primary amber
  { h: 200, s: 60, l: 50 }, // blue
  { h: 160, s: 50, l: 45 }, // teal
  { h: 280, s: 40, l: 55 }, // purple
  { h: 10, s: 60, l: 50 },  // warm red
];

const clusterNames = [
  "Your Agent",
  "Career Transition",
  "Mentor Network",
  "Founders Hub",
  "Creative Community",
];

const World = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

    const nodes: WorldNode[] = [];
    const clusterCenters = [
      { x: 0.5, y: 0.5 },
      { x: 0.25, y: 0.3 },
      { x: 0.75, y: 0.25 },
      { x: 0.3, y: 0.7 },
      { x: 0.7, y: 0.7 },
    ];

    // User node
    nodes.push({
      x: w() * 0.5,
      y: h() * 0.5,
      vx: 0,
      vy: 0,
      radius: 6,
      opacity: 1,
      cluster: 0,
      isUser: true,
    });

    // Cluster nodes
    for (let c = 1; c < 5; c++) {
      const count = 12 + Math.floor(Math.random() * 8);
      for (let i = 0; i < count; i++) {
        const cx = clusterCenters[c].x * w() + (Math.random() - 0.5) * 120;
        const cy = clusterCenters[c].y * h() + (Math.random() - 0.5) * 120;
        nodes.push({
          x: cx,
          y: cy,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          radius: Math.random() * 2 + 1.5,
          opacity: Math.random() * 0.5 + 0.3,
          cluster: c,
        });
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, w(), h());

      nodes.forEach((node) => {
        if (!node.isUser) {
          node.x += node.vx;
          node.y += node.vy;
          // Gentle pull toward cluster center
          const center = clusterCenters[node.cluster];
          node.vx += (center.x * w() - node.x) * 0.0001;
          node.vy += (center.y * h() - node.y) * 0.0001;
          node.vx *= 0.999;
          node.vy *= 0.999;
        }
      });

      // Connections
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (i >= j) return;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const maxDist = a.cluster === b.cluster ? 80 : (a.isUser || b.isUser ? 200 : 0);
          if (dist < maxDist && maxDist > 0) {
            const alpha = (1 - dist / maxDist) * (a.isUser || b.isUser ? 0.12 : 0.08);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const col = clusterColors[a.isUser ? b.cluster : a.cluster];
            ctx.strokeStyle = `hsla(${col.h}, ${col.s}%, ${col.l}%, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      // Nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.isUser ? node.radius : node.radius, 0, Math.PI * 2);
        const col = clusterColors[node.cluster];
        if (node.isUser) {
          ctx.fillStyle = `hsla(${col.h}, ${col.s}%, ${col.l}%, 0.95)`;
          ctx.shadowColor = `hsla(${col.h}, ${col.s}%, ${col.l}%, 0.5)`;
          ctx.shadowBlur = 25;
        } else {
          ctx.fillStyle = `hsla(${col.h}, ${col.s}%, ${col.l}%, ${node.opacity})`;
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
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-gradient">The World</h1>
          <p className="text-muted-foreground text-sm mt-2">Your agent exploring the living network</p>
        </motion.div>

        <motion.div
          className="relative rounded-3xl overflow-hidden glass"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <canvas ref={canvasRef} className="w-full h-[calc(100vh-220px)] min-h-[400px]" />

          {/* Cluster labels */}
          {clusterNames.slice(1).map((name, i) => (
            <div
              key={name}
              className="absolute glass rounded-lg px-3 py-1.5"
              style={{
                left: `${[25, 75, 30, 70][i]}%`,
                top: `${[30, 25, 70, 70][i]}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: `hsl(${clusterColors[i + 1].h}, ${clusterColors[i + 1].s}%, ${clusterColors[i + 1].l}%)` }}
                />
                <span className="text-xs text-foreground font-medium">{name}</span>
              </div>
            </div>
          ))}

          {/* Status bar */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
            <div className="glass rounded-xl px-4 py-2.5">
              <p className="text-xs text-muted-foreground">Agent Status</p>
              <p className="text-sm font-medium text-primary">Actively exploring</p>
            </div>
            <div className="glass rounded-xl px-4 py-2.5">
              <p className="text-xs text-muted-foreground">Connections</p>
              <p className="text-sm font-medium text-foreground">47 agents nearby</p>
            </div>
            <div className="glass rounded-xl px-4 py-2.5">
              <p className="text-xs text-muted-foreground">Pending Intros</p>
              <p className="text-sm font-medium text-foreground">3 forming</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default World;
