import { useEffect, useRef } from "react";

/* "AI core": a slowly turning 3D network sphere with two orbit rings and
   signals running along its links. Drawn on a plain <canvas> (no library).
   - follows the mouse a little (reads --tx / --ty set on the hero)
   - pauses when off screen or the tab is hidden
   - one still frame when the visitor prefers reduced motion */

const TAU = Math.PI * 2;

function fibonacciSphere(n) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

function ring(n, radius, tiltX, tiltZ) {
  const pts = [];
  const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
  const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    let x = Math.cos(a) * radius, y = 0, z = Math.sin(a) * radius;
    // tilt around X, then Z
    [y, z] = [y * cx - z * sx, y * sx + z * cx];
    [x, y] = [x * cz - y * sz, x * sz + y * cz];
    pts.push([x, y, z]);
  }
  return pts;
}

export default function HeroCore3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, small = false;
    // the core sits in the empty "stage" box of the hero visual
    let cx = 0, cy = 0, R = 0;
    let sphere = [], links = [], rings = [], signals = [];

    const build = () => {
      small = w < 900;
      sphere = fibonacciSphere(small ? 150 : 340);
      // link each point to its close neighbours (computed once)
      const max = small ? 0.42 : 0.3;
      links = [];
      for (let i = 0; i < sphere.length; i++) {
        for (let j = i + 1; j < sphere.length; j++) {
          const a = sphere[i], b = sphere[j];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
          if (d < max) links.push([i, j]);
        }
      }
      rings = [ring(small ? 60 : 110, 1.42, 1.15, 0.35), ring(small ? 50 : 90, 1.7, -0.95, -0.5)];
      signals = Array.from({ length: small ? 6 : 14 }, () => ({
        link: (Math.random() * links.length) | 0,
        t: Math.random(),
        speed: 0.006 + Math.random() * 0.01,
      }));
    };

    const resize = () => {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nw = Math.round(r.width), nh = Math.round(r.height);
      const rebuild = (nw < 900) !== small || !sphere.length;
      w = nw; h = nh;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      if (rebuild) build();
      const stage = hero.querySelector(".ag-hero__stage");
      if (stage && stage.offsetWidth) {
        // layout position (ignores the fade-in transform still running)
        let x = 0, y = 0, el = stage;
        while (el && el !== hero) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
        cx = x + stage.offsetWidth / 2;
        cy = y + stage.offsetHeight / 2;
        R = Math.min(stage.offsetWidth * 0.34, stage.offsetHeight * 0.48);
      } else {
        cx = w * 0.73; cy = h * 0.47; R = Math.min(w * 0.2, h * 0.36);
      }
    };

    let ay = 0;                 // spin
    let mx = 0, my = 0;         // eased mouse
    let raf = 0, running = false, visible = true;

    const draw = () => {
      const light = document.documentElement.dataset.theme === "light";
      // --tx / --ty are set inline on the hero by Hero.jsx
      const tx = parseFloat(hero.style.getPropertyValue("--tx")) || 0;
      const ty = parseFloat(hero.style.getPropertyValue("--ty")) || 0;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      const fov = 3.2;
      const alpha = 1;

      const rotY = ay + mx * 0.9;
      const rotX = 0.38 + my * 0.6;
      const cyR = Math.cos(rotY), syR = Math.sin(rotY);
      const cxR = Math.cos(rotX), sxR = Math.sin(rotX);
      const project = ([x, y, z]) => {
        // rotate Y then X
        const x1 = x * cyR + z * syR;
        const z1 = -x * syR + z * cyR;
        const y1 = y * cxR - z1 * sxR;
        const z2 = y * sxR + z1 * cxR;
        const s = fov / (fov + z2);
        return [cx + x1 * R * s, cy + y1 * R * s, z2, s];
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // soft glow in the middle of the core
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
      g.addColorStop(0, light ? "rgba(99,102,241,0.16)" : "rgba(56,189,248,0.22)");
      g.addColorStop(0.5, light ? "rgba(14,165,233,0.06)" : "rgba(129,140,248,0.08)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = alpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, TAU);
      ctx.fill();

      const P = sphere.map(project);
      const front = light ? [14, 116, 220] : [34, 211, 238];
      const back = light ? [99, 102, 241] : [167, 139, 250];
      const mix = (d) => {
        const k = (1 - d) / 2; // 1 = front
        return [0, 1, 2].map((i) => Math.round(back[i] + (front[i] - back[i]) * k));
      };

      // links
      ctx.lineWidth = 0.7;
      for (const [i, j] of links) {
        const a = P[i], b = P[j];
        const depth = (a[2] + b[2]) / 2;           // -1 front … 1 back
        const o = (light ? 0.28 : 0.32) * (1 - (depth + 1) / 2.4);
        if (o <= 0.02) continue;
        const c = mix(depth);
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${o * alpha})`;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }

      // points
      for (const p of P) {
        const k = (1 - p[2]) / 2;
        const c = mix(p[2]);
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(0.25 + k * 0.75) * alpha})`;
        ctx.beginPath();
        ctx.arc(p[0], p[1], (0.6 + k * 1.5) * p[3], 0, TAU);
        ctx.fill();
      }

      // orbit rings (turn the other way)
      const ringSpin = [-ay * 1.6, ay * 1.1];
      rings.forEach((pts, ri) => {
        const cs = Math.cos(ringSpin[ri]), sn = Math.sin(ringSpin[ri]);
        for (const [x, y, z] of pts) {
          const q = project([x * cs - z * sn, y, x * sn + z * cs]);
          const k = (1 - q[2] / 1.7) / 2;
          ctx.fillStyle = ri === 0
            ? `rgba(${light ? "14,165,233" : "56,189,248"},${(0.15 + k * 0.6) * alpha})`
            : `rgba(${light ? "219,39,119" : "244,114,182"},${(0.12 + k * 0.5) * alpha})`;
          ctx.beginPath();
          ctx.arc(q[0], q[1], (0.5 + k * 1.1) * q[3], 0, TAU);
          ctx.fill();
        }
      });

      // signals travelling along links
      for (const s of signals) {
        const [i, j] = links[s.link];
        const a = P[i], b = P[j];
        const x = a[0] + (b[0] - a[0]) * s.t;
        const y = a[1] + (b[1] - a[1]) * s.t;
        const front2 = (a[2] + b[2]) / 2 < 0.2;
        if (front2) {
          const sg = ctx.createRadialGradient(x, y, 0, x, y, 7);
          sg.addColorStop(0, light ? "rgba(79,70,229,0.9)" : "rgba(255,255,255,0.95)");
          sg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, TAU);
          ctx.fill();
        }
        s.t += s.speed;
        if (s.t >= 1) {
          // hop to a link that starts where this one ended
          s.t = 0;
          const next = links.filter((l) => l[0] === j || l[1] === j);
          s.link = next.length ? links.indexOf(next[(Math.random() * next.length) | 0]) : (Math.random() * links.length) | 0;
          if (links[s.link][1] === j) links[s.link] = [j, links[s.link][0]];
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      ay += 0.0022;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw();
    start();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(hero);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => { resize(); if (!running) draw(); });
    ro.observe(hero);
    const stageEl = hero.querySelector(".ag-hero__stage");
    if (stageEl) ro.observe(stageEl);
    // redraw the still frame when the theme changes (reduced motion)
    const mo = new MutationObserver(() => { if (!running) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="ag-hero__core" aria-hidden="true" />;
}
