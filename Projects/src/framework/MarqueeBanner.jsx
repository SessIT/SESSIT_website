import { useEffect, useRef } from "react";

const items = [
  "Web Development",
  "App Development",
  "UI/UX Design",
  "SEO Optimization",
  "Personal Branding",
  "Social Media Management",
  "Graphic Design",
  "Digital Marketing",
];

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 25 25"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path d="M11.8047 1.52148L12.9823 23.9906" stroke="white" strokeWidth="3" />
    <path d="M23.6281 12.1675L1.15895 13.345" stroke="white" strokeWidth="3" />
    <path d="M20.754 20.2837L4.03327 5.22825" stroke="white" strokeWidth="3" />
    <path d="M4.86591 21.1162L19.9213 4.39545" stroke="white" strokeWidth="3" />
  </svg>
);

export default function MarqueeBanner() {
  return (
    <div
      style={{
        fontFamily: "'Inter', 'Syne', sans-serif",
        width: "100%",
        overflow: "hidden",
        padding: "40px 0",
        background: "white",
        marginBottom: "50px",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 18s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Rotated wrapper */}
      <div
        style={{
          transform: "rotate(-3deg)",
          transformOrigin: "center center",
          width: "110%",
          marginLeft: "-5%",
        }}
      >
        {/* Gradient strip */}
        <div
          style={{
            background: "linear-gradient(90deg, #3b9eff 0%, #6a4ff7 50%, #a259f7 100%)",
            padding: "18px 0",
            overflow: "hidden",
          }}
        >
          {/* Marquee track — two copies for seamless loop */}
          <div className="marquee-track">
            {[...Array(2)].map((_, copyIdx) => (
              <div
                key={copyIdx}
                style={{ display: "flex", alignItems: "center", gap: "0" }}
              >
                {items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "24px",
                      padding: "0 28px",
                    }}
                  >
                    <StarIcon />
                    <span
                      style={{
                        color: "white",
                        fontWeight: "700",
                        fontSize: "clamp(1rem, 2vw, 1.35rem)",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}