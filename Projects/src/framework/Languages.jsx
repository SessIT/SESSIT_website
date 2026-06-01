import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";  

const row1 = [
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Go", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
  { name: "Rust", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg" },
];

const row2 = [
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  { name: "Nginx", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
];

const row3 = [
  { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
  { name: "GitHub Actions", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Terraform", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  { name: "Ansible", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg" },
];

function MarqueeRow({ items, direction = "left", speed = 40 }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;
    let animId;
    const dir = direction === "left" ? -1 : 1;
    const halfWidth = track.scrollWidth / 2;

    function animate() {
      startX += (dir * speed) / 60;
      if (dir === -1 && Math.abs(startX) >= halfWidth) startX = 0;
      if (dir === 1 && startX >= 0) startX = -halfWidth;
      track.style.transform = `translateX(${startX}px)`;
      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [direction, speed]);

  const doubled = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden">
      <div ref={trackRef} className="flex gap-3 will-change-transform" style={{ width: "max-content" }}>
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-5 py-3 border rounded-full select-none border-white/20 bg-white/10 backdrop-blur-sm whitespace-nowrap"
            style={{ minWidth: 160 }}
          >
            <div className="flex items-center justify-center rounded-full w-9 h-9 bg-white/15 shrink-0">
              <img
                src={item.icon}
                alt={item.name}
                className="object-contain w-5 h-5"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `<span style="font-size:13px;font-weight:700;color:white">${item.name[0]}</span>`;
                }}
              />
            </div>
            <span className="text-sm font-semibold tracking-wide text-black">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Language() {
  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-screen py-16 overflow-hidden"
      style={{
        background: "linear-gradient(1deg, #a855f7 10%, #6366f1 30%, #3b82f6 60%, #22d3ee 100%)",
      }}
    >
      {/* Subtle overlay noise */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 40%)`,
        }}
      />

      {/* Heading */}
      <div className="relative z-10 px-4 mb-6 text-center">
        <h1
          className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", textShadow: "0 2px 20px rgba(0,0,0,0.15)" }}
        >
          Build Whatever You Want,
        </h1>
        <h2
          className="mt-1 text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl"
          style={{
            fontFamily: "'Segoe UI', system-ui, sans-serif",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          With the Tools You Love
        </h2>
      </div>

      {/* CTA Button */}
      <div className="relative z-10 mb-14">
        <Link to="/contact" className="relative z-10">
            <button
              className="px-10 py-4 text-sm font-bold tracking-widest text-gray-900 uppercase transition-all duration-150 bg-white shadow-lg rounded-xl hover:bg-gray-100 active:scale-95"
              style={{ letterSpacing: "0.12em" }}
            >
              Get Started
            </button>
        </Link>        
      </div>

      {/* Marquee rows */}
      <div className="relative z-10 flex flex-col w-full gap-4">
        {/* Row 1 — Languages, left */}
        <div className="opacity-100">
          <MarqueeRow items={row1} direction="left" speed={35} />
        </div>

        {/* Row 2 — Dev Tools, right */}
        <div style={{ opacity: 0.85 }}>
          <MarqueeRow items={row2} direction="right" speed={30} />
        </div>

        {/* Row 3 — CI/CD & Deploy, left */}
        <div style={{ opacity: 0.7 }}>
          <MarqueeRow items={row3} direction="left" speed={25} />
        </div>
      </div>

      {/* Edge fades */}
      <div
        className="absolute inset-y-0 left-0 z-20 w-24 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(120,80,200,0.5), transparent)" }}
      />
      <div
        className="absolute inset-y-0 right-0 z-20 w-24 pointer-events-none"
        style={{ background: "linear-gradient(to left, rgba(34,211,238,0.4), transparent)" }}
      />
    </section>
  );
}