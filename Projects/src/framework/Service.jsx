import { useState, useEffect, useRef } from "react";

import {Link} from "react-router-dom";

/* ── FLOATING LOGO BADGE ── */
function Badge({ label, bg, style, anim }) {
  const anims = {
    a: { animation: "floatA 3s ease-in-out infinite" },
    b: { animation: "floatB 3.5s ease-in-out infinite" },
    c: { animation: "floatC 2.8s ease-in-out infinite" },
  };
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 14,
        border: "2px solid rgba(255,255,255,0.15)",
        boxShadow: `0 8px 28px ${bg}88`,
        background: bg,
        color: "white",
        fontWeight: 900,
        fontSize: 14,
        fontFamily: "Inter, sans-serif",
        zIndex: 30,
        ...anims[anim],
        ...style,
      }}
    >
      {label}
    </div>
  );
}

/* ── WEB DESIGN ILLUSTRATION ── */
function WebIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div
        className="absolute"
        style={{
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(74,222,128,0.35) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10" style={{ marginTop: 10 }}>
        <svg width="300" height="210" viewBox="0 0 300 210" fill="none">
          <rect x="20" y="5" width="240" height="165" rx="12" fill="#111827" stroke="rgba(74,222,128,0.4)" strokeWidth="1.5" />
          <rect x="28" y="14" width="224" height="148" rx="8" fill="#0a0f1a" />
          <circle cx="42" cy="26" r="4" fill="#ff5f57" />
          <circle cx="56" cy="26" r="4" fill="#febc2e" />
          <circle cx="70" cy="26" r="4" fill="#28c840" />
          <rect x="36" y="38" width="72" height="6" rx="3" fill="#4ade80" opacity="0.9" />
          <rect x="44" y="50" width="55" height="5" rx="2.5" fill="#22d3ee" opacity="0.8" />
          <rect x="44" y="61" width="80" height="5" rx="2.5" fill="#fbbf24" opacity="0.7" />
          <rect x="36" y="72" width="50" height="5" rx="2.5" fill="#4ade80" opacity="0.6" />
          <rect x="44" y="83" width="65" height="5" rx="2.5" fill="#a78bfa" opacity="0.8" />
          <rect x="44" y="94" width="48" height="5" rx="2.5" fill="#22d3ee" opacity="0.7" />
          <rect x="36" y="105" width="38" height="5" rx="2.5" fill="#4ade80" opacity="0.5" />
          <rect x="130" y="38" width="88" height="58" rx="10" fill="rgba(74,222,128,0.12)" stroke="rgba(74,222,128,0.35)" strokeWidth="1.2" />
          <text x="174" y="75" textAnchor="middle" fill="#4ade80" fontSize="22" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
          <rect x="130" y="108" width="110" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
          <rect x="130" y="108" width="68" height="8" rx="4" fill="#4ade80" opacity="0.75" />
          <text x="248" y="115" fill="#4ade80" fontSize="8" fontWeight="700">75%</text>
          <circle cx="148" cy="135" r="10" fill="none" stroke="#4ade80" strokeWidth="2" opacity="0.6" />
          <circle cx="148" cy="135" r="4" fill="none" stroke="#4ade80" strokeWidth="2" opacity="0.6" />
          <circle cx="192" cy="132" r="8" fill="none" stroke="#22d3ee" strokeWidth="1.5" opacity="0.5" />
          <circle cx="192" cy="132" r="3" fill="none" stroke="#22d3ee" strokeWidth="1.5" opacity="0.5" />
          <rect x="218" y="108" width="32" height="11" rx="3" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
          <text x="234" y="116" textAnchor="middle" fill="white" fontSize="5.5" opacity="0.7">Login</text>
          <rect x="218" y="123" width="32" height="11" rx="3" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
          <text x="234" y="131" textAnchor="middle" fill="white" fontSize="5" opacity="0.7">Password</text>
          <rect x="218" y="138" width="32" height="12" rx="4" fill="rgba(74,222,128,0.25)" stroke="#4ade80" strokeWidth="0.8" />
          <text x="234" y="147" textAnchor="middle" fill="#4ade80" fontSize="5.5" fontWeight="700">Upload</text>
          <rect x="130" y="170" width="40" height="6" rx="3" fill="#111827" stroke="rgba(74,222,128,0.2)" strokeWidth="1" />
          <rect x="110" y="175" width="80" height="5" rx="2.5" fill="#111827" stroke="rgba(74,222,128,0.2)" strokeWidth="1" />
          <rect x="246" y="128" width="36" height="56" rx="7" fill="#111827" stroke="rgba(74,222,128,0.3)" strokeWidth="1.2" />
          <rect x="251" y="136" width="26" height="38" rx="4" fill="#0a0f1a" />
          <rect x="253" y="142" width="22" height="4" rx="2" fill="#4ade80" opacity="0.6" />
          <rect x="253" y="149" width="16" height="4" rx="2" fill="#22d3ee" opacity="0.5" />
          <rect x="253" y="156" width="20" height="4" rx="2" fill="#a78bfa" opacity="0.5" />
          <circle cx="264" cy="178" r="3" fill="rgba(255,255,255,0.15)" />
        </svg>
      </div>
      <Badge label="H5" bg="#E34F26" anim="a" style={{ width: 50, height: 50, top: "4%", left: "26%" }} />
      <Badge label="php" bg="#777BB4" anim="b" style={{ width: 58, height: 32, top: "3%", right: "6%", borderRadius: 10, fontSize: 13 }} />
      <Badge label="CSS" bg="#264DE4" anim="c" style={{ width: 50, height: 50, top: "44%", left: "8%" }} />
      <Badge label="Lv" bg="#FF2D20" anim="a" style={{ width: 50, height: 50, bottom: "20%", left: "12%" }} />
      <Badge label="MySQL" bg="#F29111" anim="b" style={{ width: 58, height: 48, bottom: "15%", right: "4%", fontSize: 11 }} />
    </div>
  );
}

/* ── ECOMMERCE ILLUSTRATION ── */
function EcomIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div
        className="absolute"
        style={{
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56,189,248,0.28) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <svg width="300" height="220" viewBox="0 0 300 220" fill="none">
          <rect x="25" y="30" width="230" height="150" rx="10" fill="#0d2a4a" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
          <rect x="34" y="40" width="212" height="130" rx="6" fill="#050e1a" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={40 + i * 32} y="46" width="16" height="38" rx="2" fill={i % 2 === 0 ? "#38bdf8" : "#0ea5e9"} opacity="0.75" />
          ))}
          <rect x="70" y="84" width="155" height="74" rx="4" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.28)" strokeWidth="1" />
          {[98, 112, 126, 140, 152].map((y) => (
            <line key={y} x1="70" y1={y} x2="225" y2={y} stroke="rgba(56,189,248,0.18)" strokeWidth="0.7" />
          ))}
          {[90, 110, 130, 150, 170, 190, 210].map((x) => (
            <line key={x} x1={x} y1="84" x2={x} y2="158" stroke="rgba(56,189,248,0.18)" strokeWidth="0.7" />
          ))}
          <circle cx="148" cy="64" r="8" fill="#38bdf8" opacity="0.85" />
          <path d="M148 56 Q155 60 155 65 Q155 72 148 78 Q141 72 141 65 Q141 60 148 56Z" fill="#38bdf8" />
          <circle cx="148" cy="65" r="3" fill="white" />
          <circle cx="198" cy="56" r="12" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="198" y="61" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="900">%</text>
          <rect x="78" y="118" width="22" height="28" rx="3" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1" />
          <path d="M82 118 Q89 110 96 118" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
          <rect x="200" y="115" width="18" height="26" rx="3" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1" />
          <rect x="96" y="136" width="84" height="46" rx="6" fill="url(#cardGrad)" />
          <defs>
            <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect x="102" y="144" width="18" height="12" rx="2" fill="#fbbf24" opacity="0.85" />
          <text x="138" y="174" fill="rgba(255,255,255,0.65)" fontSize="7" fontFamily="monospace" letterSpacing="2">**** **** 4242</text>
          <rect x="136" y="180" width="28" height="6" rx="3" fill="#0d2a4a" stroke="rgba(56,189,248,0.28)" strokeWidth="1" />
          <rect x="114" y="185" width="72" height="5" rx="2.5" fill="#0d2a4a" stroke="rgba(56,189,248,0.28)" strokeWidth="1" />
        </svg>
      </div>
      <Badge label="S" bg="#95BF47" anim="a" style={{ width: 54, height: 54, top: "4%", right: "10%", fontSize: 22 }} />
      <Badge label="W" bg="white" anim="b" style={{ width: 52, height: 52, bottom: "22%", left: "8%", color: "#21759B", fontSize: 22 }} />
      <Badge label="$" bg="#fbbf24" anim="c" style={{ width: 38, height: 38, top: "36%", left: "6%", borderRadius: "50%", fontSize: 16 }} />
    </div>
  );
}

/* ── GRAPHIC DESIGN ILLUSTRATION ── */
function GraphicIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div
        className="absolute"
        style={{
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168,85,247,0.32) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <svg width="310" height="220" viewBox="0 0 310 220" fill="none">
          <rect x="40" y="10" width="230" height="165" rx="12" fill="#160838" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5" />
          <rect x="50" y="20" width="210" height="145" rx="8" fill="#0d0522" />
          <circle cx="66" cy="32" r="4" fill="#ff5f57" />
          <circle cx="80" cy="32" r="4" fill="#febc2e" />
          <circle cx="94" cy="32" r="4" fill="#28c840" />
          {["#f472b6", "#fb923c", "#fbbf24", "#4ade80", "#38bdf8", "#818cf8"].map((c, i) => (
            <rect key={i} x={58 + i * 28} y="42" width="22" height="14" rx="3" fill={c} opacity="0.85" />
          ))}
          <rect x="58" y="62" width="125" height="85" rx="6" fill="rgba(168,85,247,0.13)" stroke="rgba(168,85,247,0.38)" strokeWidth="1" />
          <path d="M68 140 L90 106 L112 122 L138 92 L175 140Z" fill="rgba(56,189,248,0.45)" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="163" cy="82" r="10" fill="#fbbf24" opacity="0.9" />
          <rect x="192" y="62" width="60" height="85" rx="6" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="198" y={70 + i * 17} width="48" height="10" rx="3" fill={["#f472b6", "#818cf8", "#38bdf8", "#4ade80"][i]} opacity="0.72" />
          ))}
          <line x1="260" y1="125" x2="292" y2="158" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
          <circle cx="258" cy="123" r="5" fill="#a855f7" />
          <rect x="145" y="175" width="30" height="6" rx="3" fill="#160838" stroke="rgba(168,85,247,0.25)" strokeWidth="1" />
          <rect x="122" y="180" width="76" height="5" rx="2.5" fill="#160838" stroke="rgba(168,85,247,0.25)" strokeWidth="1" />
          <rect x="255" y="138" width="46" height="36" rx="7" fill="#2a0f70" stroke="rgba(168,85,247,0.38)" strokeWidth="1.2" />
          <rect x="260" y="143" width="36" height="24" rx="4" fill="#160838" />
          <path d="M262 166 L270 154 L278 161 L285 148 L296 166Z" fill="rgba(168,85,247,0.45)" />
        </svg>
      </div>
      <Badge label="Ai" bg="#E8602C" anim="a" style={{ width: 54, height: 54, top: "6%", left: "16%", fontStyle: "italic" }} />
      <Badge label="Canva" bg="#00C4CC" anim="b" style={{ width: 68, height: 34, top: "4%", right: "7%", borderRadius: 10, fontSize: 13 }} />
      <Badge label="Ae" bg="#9999FF" anim="c" style={{ width: 54, height: 54, bottom: "16%", left: "10%", fontStyle: "italic" }} />
      <Badge label="Ps" bg="#31A8FF" anim="b" style={{ width: 54, height: 54, bottom: "13%", right: "5%", fontStyle: "italic" }} />
    </div>
  );
}

/* ── DIGITAL MARKETING ILLUSTRATION ── */
function MarketingIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div
        className="absolute"
        style={{
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.14) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <svg width="260" height="220" viewBox="0 0 260 220" fill="none">
          <rect x="75" y="10" width="110" height="195" rx="20" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="82" y="20" width="96" height="175" rx="14" fill="white" />
          <rect x="108" y="14" width="44" height="8" rx="4" fill="#94a3b8" />
          <rect x="88" y="28" width="84" height="38" rx="8" fill="#f0f9ff" />
          <text x="130" y="54" textAnchor="middle" fontSize="17" fill="#fbbf24">★★★★★</text>
          <rect x="88" y="72" width="56" height="16" rx="8" fill="#e0e7ff" />
          <rect x="88" y="92" width="68" height="16" rx="8" fill="#e0e7ff" />
          <rect x="88" y="112" width="44" height="16" rx="8" fill="#e0e7ff" />
          <rect x="152" y="88" width="22" height="22" rx="6" fill="#dbeafe" />
          <text x="163" y="105" textAnchor="middle" fontSize="13">👍</text>
          <rect x="88" y="134" width="84" height="30" rx="8" fill="#f0fdf4" />
          <circle cx="106" cy="149" r="8" fill="#22c55e" opacity="0.85" />
          <circle cx="130" cy="149" r="8" fill="#3b82f6" opacity="0.85" />
          <circle cx="154" cy="149" r="8" fill="#ef4444" opacity="0.85" />
          <rect x="88" y="170" width="84" height="14" rx="4" fill="#f8fafc" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={92 + i * 18} y={176 - [6, 10, 4, 8][i]} width="12" height={[6, 10, 4, 8][i] + 4} rx="2" fill={["#f472b6", "#818cf8", "#38bdf8", "#4ade80"][i]} opacity="0.8" />
          ))}
          <rect x="108" y="202" width="44" height="4" rx="2" fill="#94a3b8" />
        </svg>
      </div>
      <Badge
        label={<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" fill="none" /><circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" fill="none" /><circle cx="17" cy="7" r="1.5" fill="white" /></svg>}
        bg="linear-gradient(135deg,#f09433,#e6683c,#dc2743,#bc1888)"
        anim="a"
        style={{ width: 54, height: 54, top: "5%", left: "18%" }}
      />
      <Badge
        label={<svg width="22" height="20" viewBox="0 0 22 20" fill="white"><path d="M21 2a10 10 0 01-2.6.7 4.6 4.6 0 002-2.5 9.2 9.2 0 01-2.9 1.1A4.6 4.6 0 0010.5 5a13 13 0 01-9.4-4.8A4.6 4.6 0 002.5 6a4.6 4.6 0 01-2-.6v.1a4.6 4.6 0 003.7 4.5 4.6 4.6 0 01-2.1.1 4.6 4.6 0 004.3 3.2A9.2 9.2 0 010 15a13 13 0 007 2c8.4 0 13-7 13-13v-.6A9.3 9.3 0 0021 2z" /></svg>}
        bg="#1DA1F2"
        anim="b"
        style={{ width: 54, height: 54, top: "4%", right: "8%" }}
      />
      <Badge
        label={<svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M4 20V8h4v12H4zm6 0V4h4v16h-4zm6 0v-8h4v8h-4z" /></svg>}
        bg="#F9AB00"
        anim="c"
        style={{ width: 54, height: 54, bottom: "20%", left: "10%" }}
      />
      <Badge
        label={<svg width="16" height="26" viewBox="0 0 10 20" fill="white"><path d="M6.5 20H3V10H0V6.5h3V4.5C3 1.8 4.5 0 7.5 0H10v3.5H8c-.8 0-1.5.3-1.5 1.5V6.5H10L9.5 10H6.5V20z" /></svg>}
        bg="#1877F2"
        anim="a"
        style={{ width: 54, height: 54, bottom: "16%", right: "7%" }}
      />
      <div style={{ position: "absolute", top: "36%", left: "7%", fontSize: 28, zIndex: 30, animation: "floatB 3.2s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>😍</div>
      <div style={{ position: "absolute", top: "26%", right: "15%", fontSize: 24, zIndex: 30, animation: "floatA 2.9s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>🔥</div>
    </div>
  );
}

// function SocialIllustration() {
//   return (
//     <div className="relative flex items-center justify-center w-full h-full">
//       <div
//         className="absolute"
//         style={{
//           width: 280,
//           height: 280,
//           borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(236,72,153,0.2) 0%, rgba(59,130,246,0.1) 50%, transparent 70%)",
//         }}
//       />
//       <div className="relative z-10" style={{ marginTop: 10 }}>
//         <svg width="300" height="210" viewBox="0 0 300 210" fill="none">
//           {/* Card Background */}
//           <rect x="20" y="5" width="260" height="180" rx="16" fill="#111827" stroke="rgba(236,72,153,0.4)" strokeWidth="1.5" />
//           <rect x="28" y="14" width="244" height="163" rx="12" fill="#0a0f1a" />
          
//           {/* Top Navigation */}
//           <circle cx="42" cy="26" r="4" fill="#ff5f57" />
//           <circle cx="56" cy="26" r="4" fill="#febc2e" />
//           <circle cx="70" cy="26" r="4" fill="#28c840" />
          
//           {/* Profile Section */}
//           <circle cx="68" cy="58" r="18" fill="url(#profileGrad)" />
//           <circle cx="68" cy="58" r="15" fill="#0a0f1a" stroke="#ec4899" strokeWidth="1.5" />
//           <text x="68" y="63" textAnchor="middle" fill="#ec4899" fontSize="14" fontWeight="700">PD</text>
          
//           <text x="95" y="54" fill="#ffffff" fontSize="11" fontWeight="600" opacity="0.9">Parithi Developer</text>
//           <text x="95" y="66" fill="#ec4899" fontSize="8" opacity="0.7">✨ 12.5k followers</text>
          
//           {/* Post Content */}
//           <rect x="38" y="88" width="224" height="3" rx="1.5" fill="rgba(255,255,255,0.06)" />
          
//           <rect x="38" y="100" width="200" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
//           <rect x="38" y="112" width="160" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
//           <rect x="38" y="124" width="140" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
          
//           {/* Image Grid */}
//           <rect x="38" y="142" width="68" height="68" rx="8" fill="url(#imgGrad1)" />
//           <rect x="112" y="142" width="68" height="68" rx="8" fill="url(#imgGrad2)" />
//           <rect x="186" y="142" width="68" height="68" rx="8" fill="url(#imgGrad3)" />
          
//           {/* Heart, Comment, Share Icons */}
//           <text x="46" y="224" fontSize="14">❤️</text>
//           <text x="90" y="224" fontSize="13">💬</text>
//           <text x="134" y="224" fontSize="13">↗️</text>
//           <text x="178" y="224" fontSize="13">🔖</text>
          
//           {/* Gradients */}
//           <defs>
//             <linearGradient id="profileGrad" x1="0" y1="0" x2="1" y2="1">
//               <stop offset="0%" stopColor="#ec4899" />
//               <stop offset="100%" stopColor="#f43f5e" />
//             </linearGradient>
//             <linearGradient id="imgGrad1" x1="0" y1="0" x2="1" y2="1">
//               <stop offset="0%" stopColor="#f97316" />
//               <stop offset="100%" stopColor="#fbbf24" />
//             </linearGradient>
//             <linearGradient id="imgGrad2" x1="0" y1="0" x2="1" y2="1">
//               <stop offset="0%" stopColor="#06b6d4" />
//               <stop offset="100%" stopColor="#3b82f6" />
//             </linearGradient>
//             <linearGradient id="imgGrad3" x1="0" y1="0" x2="1" y2="1">
//               <stop offset="0%" stopColor="#22c55e" />
//               <stop offset="100%" stopColor="#84cc16" />
//             </linearGradient>
//           </defs>
//         </svg>
//       </div>
      
//       {/* Floating Social Badges */}
//       <Badge 
//         label="📱" 
//         bg="#1877F2" 
//         anim="a" 
//         style={{ width: 48, height: 48, top: "6%", left: "22%", borderRadius: "50%", fontSize: 24 }}
//       />
//       <Badge 
//         label="📷" 
//         bg="#E1306C" 
//         anim="b" 
//         style={{ width: 48, height: 48, top: "4%", right: "18%", borderRadius: "50%", fontSize: 24 }}
//       />
//       <Badge 
//         label="🐦" 
//         bg="#1DA1F2" 
//         anim="c" 
//         style={{ width: 48, height: 48, bottom: "18%", left: "15%", borderRadius: "50%", fontSize: 24 }}
//       />
//       <Badge 
//         label="💼" 
//         bg="#0A66C2" 
//         anim="a" 
//         style={{ width: 48, height: 48, bottom: "12%", right: "16%", borderRadius: "50%", fontSize: 24 }}
//       />
//       <div style={{ position: "absolute", top: "32%", right: "8%", fontSize: 22, zIndex: 30, animation: "floatA 2.5s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>💖</div>
//       <div style={{ position: "absolute", bottom: "26%", left: "22%", fontSize: 20, zIndex: 30, animation: "floatB 3s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>✨</div>
//     </div>
//   );
// }

// function CommunicationIllustration() {
//   return (
//     <div className="relative flex items-center justify-center w-full h-full">
//       <div
//         className="absolute"
//         style={{
//           width: 280,
//           height: 280,
//           borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(20,184,166,0.2) 0%, rgba(59,130,246,0.15) 50%, transparent 70%)",
//         }}
//       />
//       <div className="relative z-10" style={{ marginTop: 10 }}>
//         <svg width="300" height="210" viewBox="0 0 300 210" fill="none">
//           {/* Main Dashboard Card */}
//           <rect x="20" y="5" width="260" height="180" rx="16" fill="#0f172a" stroke="rgba(20,184,166,0.4)" strokeWidth="1.5" />
//           <rect x="28" y="14" width="244" height="163" rx="12" fill="#020617" />
          
//           {/* Header */}
//           <circle cx="42" cy="26" r="4" fill="#ff5f57" />
//           <circle cx="56" cy="26" r="4" fill="#febc2e" />
//           <circle cx="70" cy="26" r="4" fill="#28c840" />
//           <text x="155" y="28" textAnchor="middle" fill="#14b8a6" fontSize="9" fontWeight="700" letterSpacing="1">AUTOMATION HUB</text>
          
//           {/* Email Campaign Section */}
//           <rect x="38" y="42" width="110" height="65" rx="8" fill="rgba(20,184,166,0.08)" stroke="rgba(20,184,166,0.25)" strokeWidth="1" />
//           <text x="50" y="58" fill="#14b8a6" fontSize="9" fontWeight="600">📧 Email Campaign</text>
          
//           {/* Email Stats */}
//           <rect x="50" y="66" width="86" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
//           <rect x="50" y="66" width="68" height="4" rx="2" fill="#14b8a6" opacity="0.8" />
//           <text x="50" y="80" fill="rgba(255,255,255,0.5)" fontSize="6">Delivered: 8,452</text>
//           <text x="50" y="90" fill="rgba(255,255,255,0.5)" fontSize="6">Opened: 6,231 (73.7%)</text>
//           <text x="50" y="100" fill="rgba(255,255,255,0.5)" fontSize="6">Clicked: 2,104 (33.8%)</text>
          
//           {/* SMS Campaign Section */}
//           <rect x="158" y="42" width="106" height="65" rx="8" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.25)" strokeWidth="1" />
//           <text x="170" y="58" fill="#3b82f6" fontSize="9" fontWeight="600">📱 SMS Campaign</text>
          
//           {/* SMS Stats */}
//           <rect x="170" y="66" width="82" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
//           <rect x="170" y="66" width="74" height="4" rx="2" fill="#3b82f6" opacity="0.8" />
//           <text x="170" y="80" fill="rgba(255,255,255,0.5)" fontSize="6">Sent: 5,247</text>
//           <text x="170" y="90" fill="rgba(255,255,255,0.5)" fontSize="6">Delivery: 5,198 (99.1%)</text>
//           <text x="170" y="100" fill="rgba(255,255,255,0.5)" fontSize="6">CTR: 42.3%</text>
          
//           {/* Connection Lines Animation */}
//           <line x1="148" y1="74" x2="158" y2="74" stroke="rgba(20,184,166,0.4)" strokeWidth="1.5" strokeDasharray="3,3" />
          
//           {/* Bottom Analytics */}
//           <rect x="38" y="116" width="226" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          
//           {/* Engagement Graph */}
//           <text x="50" y="132" fill="rgba(255,255,255,0.6)" fontSize="7" fontWeight="600">📊 Weekly Engagement</text>
          
//           {/* Bar Chart */}
//           {[0, 1, 2, 3, 4, 5, 6].map((i) => (
//             <rect
//               key={i}
//               x={52 + i * 28}
//               y={148 - [8, 12, 18, 22, 16, 20, 14][i]}
//               width="10"
//               height={[8, 12, 18, 22, 16, 20, 14][i]}
//               rx="2"
//               fill={i === 3 ? "#14b8a6" : "#3b82f6"}
//               opacity={i === 3 ? 0.9 : 0.5}
//             />
//           ))}
          
//           {/* Labels */}
//           <text x="57" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">M</text>
//           <text x="85" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">T</text>
//           <text x="113" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">W</text>
//           <text x="141" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">T</text>
//           <text x="169" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">F</text>
//           <text x="197" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">S</text>
//           <text x="225" y="162" fill="rgba(255,255,255,0.35)" fontSize="5">S</text>
          
//           {/* Success Rate Badge */}
//           <rect x="200" y="180" width="64" height="12" rx="6" fill="rgba(34,197,94,0.15)" stroke="rgba(34,197,94,0.4)" strokeWidth="1" />
//           <text x="232" y="189" textAnchor="middle" fill="#22c55e" fontSize="7" fontWeight="700">96.8% Success</text>
//         </svg>
//       </div>
      
//       {/* Floating Communication Badges */}
//       <Badge 
//         label="📧" 
//         bg="#14b8a6" 
//         anim="a" 
//         style={{ width: 52, height: 52, top: "5%", left: "20%", borderRadius: "50%", fontSize: 26 }}
//       />
//       <Badge 
//         label="📱" 
//         bg="#3b82f6" 
//         anim="b" 
//         style={{ width: 52, height: 52, top: "4%", right: "16%", borderRadius: "50%", fontSize: 26 }}
//       />
//       <Badge 
//         label="⚙️" 
//         bg="#8b5cf6" 
//         anim="c" 
//         style={{ width: 46, height: 46, bottom: "18%", left: "14%", borderRadius: "50%", fontSize: 24 }}
//       />
//       <Badge 
//         label="📊" 
//         bg="#f59e0b" 
//         anim="a" 
//         style={{ width: 46, height: 46, bottom: "14%", right: "14%", borderRadius: "50%", fontSize: 24 }}
//       />
      
//       {/* Animated Elements */}
//       <div style={{ position: "absolute", top: "38%", left: "12%", fontSize: 18, zIndex: 30, animation: "floatA 2.8s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>✉️</div>
//       <div style={{ position: "absolute", bottom: "28%", right: "18%", fontSize: 18, zIndex: 30, animation: "floatB 3.2s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>💬</div>
//       <div style={{ position: "absolute", top: "48%", right: "8%", fontSize: 16, zIndex: 30, animation: "floatC 2.6s ease-in-out infinite", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>🔔</div>
//     </div>
//   );
// }

function SocialIllustration() {
  /* SVG icon helpers — no emoji anywhere */
  const IconFacebook = ({ size = 22, stroke = "white" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
  const IconInstagram = ({ size = 22, stroke = "white" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
  const IconX = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
  const IconLinkedIn = ({ size = 22, stroke = "white" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  );
  const IconTikTok = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.81 1.54V6.79a4.85 4.85 0 01-1.04-.1z"/>
    </svg>
  );

  const platformBadges = [
    { icon: <IconFacebook />, bg: "linear-gradient(135deg,#1877f2,#1565c0)", border: "rgba(24,119,242,0.5)", anim: "a", style: { top: "2%", left: "2%" } },
    { icon: <IconInstagram />, bg: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#bc1888)", border: "rgba(220,39,67,0.4)", anim: "b", style: { top: "2%", right: "4%" } },
    { icon: <IconX size={18} />, bg: "linear-gradient(135deg,#0f1923,#1e2d40)", border: "rgba(255,255,255,0.12)", anim: "c", style: { bottom: "22%", left: "0%" } },
    { icon: <IconLinkedIn />, bg: "linear-gradient(135deg,#0a66c2,#004182)", border: "rgba(10,102,194,0.5)", anim: "d", style: { bottom: "18%", right: "2%" } },
    { icon: <IconTikTok />, bg: "linear-gradient(135deg,#010101,#1a1a2e)", border: "rgba(255,255,255,0.12)", anim: "b", style: { top: "38%", left: "1%" } },
  ];

  const barColors = [
    { width: "75%", gradient: "linear-gradient(90deg,#8b5cf6,#a78bfa)", label: "75%", labelColor: "#a78bfa" },
    { width: "61%", gradient: "linear-gradient(90deg,#0ea5e9,#38bdf8)", label: "61%", labelColor: "#38bdf8" },
    { width: "46%", gradient: "linear-gradient(90deg,#ef4444,#f87171)", label: "46%", labelColor: "#f87171" },
  ];

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Ambient glow */}
      <div className="absolute" style={{
        width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(236,72,153,0.1) 50%, transparent 70%)",
        filter: "blur(24px)",
      }} />

      {/* Platform badges */}
      {platformBadges.map((b, i) => (
        <div
          key={i}
          className={`anim-float-${b.anim} absolute flex items-center justify-center z-10`}
          style={{
            width: 50, height: 50, borderRadius: 14,
            background: b.bg,
            border: `1px solid ${b.border}`,
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            ...b.style,
          }}
        >
          {b.icon}
        </div>
      ))}

      {/* Phone frame */}
      <div
        className="relative z-10 font-dm"
        style={{
          width: 240, height: 360,
          borderRadius: 32,
          background: "linear-gradient(160deg,#0d0d20,#08081a)",
          border: "1.5px solid rgba(139,92,246,0.35)",
          boxShadow: "0 0 60px rgba(139,92,246,0.12) inset, 0 30px 80px rgba(0,0,0,0.6)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Notch */}
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 70, height: 10, background: "#0d0d20", borderRadius: "0 0 10px 10px", zIndex: 10 }} />

        {/* Status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px 6px", fontSize: 9, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans'" }}>
          <span style={{ fontWeight: 500 }}>9:41</span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {/* signal */}
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              {[0,1,2,3].map(i => <rect key={i} x={i*3.5} y={9-(i+1)*2.2} width="2.5" height={(i+1)*2.2} rx="0.8" fill={i<3?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.2)"} />)}
            </svg>
            {/* battery */}
            <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
              <rect x="0" y="0" width="13" height="9" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8"/>
              <rect x="13.5" y="2.5" width="2" height="4" rx="0.6" fill="rgba(255,255,255,0.4)"/>
              <rect x="1" y="1" width="9" height="7" rx="1" fill="rgba(255,255,255,0.5)"/>
            </svg>
          </div>
        </div>

        {/* Profile row */}
        <div style={{ padding: "8px 16px 10px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: "white",
              border: "2px solid rgba(139,92,246,0.5)",
            }}>PD</div>
            {/* verified */}
            <div style={{
              position: "absolute", bottom: -2, right: -2,
              width: 14, height: 14, borderRadius: "50%",
              background: "#8b5cf6", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="2,5 4.5,7.5 8,3"/>
              </svg>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 11, color: "rgba(255,255,255,0.92)" }}>Sess IT</div>
            <div style={{ fontSize: 9, color: "rgba(167,139,250,0.75)", marginTop: 2 }}>@sesschennai · 2m ago</div>
          </div>
          <div style={{
            padding: "4px 10px", borderRadius: 100, fontSize: 8, fontWeight: 600,
            background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.4)",
            color: "#a78bfa", fontFamily: "'DM Sans'",
          }}>Follow</div>
        </div>

        {/* Post lines */}
        <div style={{ padding: "0 16px 10px" }}>
          {[1, 0.75, 0.55].map((op, i) => (
            <div key={i} style={{ height: 6, borderRadius: 3, background: `rgba(255,255,255,${0.1 * op})`, marginBottom: 6, width: `${100 - i * 15}%` }} />
          ))}
        </div>

        {/* Media grid */}
        <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
          {/* First cell large with play */}
          <div style={{ gridRow: "span 2", borderRadius: 8, background: "linear-gradient(135deg,#1e1b4b,#312e81)", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1", position: "relative" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 10 12" fill="white"><path d="M0 0L10 6L0 12Z"/></svg>
            </div>
          </div>
          <div style={{ borderRadius: 8, background: "linear-gradient(135deg,#0c4a6e,#0369a1)", aspectRatio: "1" }} />
          <div style={{ borderRadius: 8, background: "linear-gradient(135deg,#14532d,#166534)", aspectRatio: "1" }} />
          <div style={{ borderRadius: 8, background: "linear-gradient(135deg,#831843,#9d174d)", aspectRatio: "1" }} />
          <div style={{ borderRadius: 8, background: "linear-gradient(135deg,#3730a3,#4338ca)", aspectRatio: "1" }} />
        </div>

        {/* Engagement row */}
        <div style={{ padding: "10px 16px 0", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: 10, display: "flex", gap: 16, alignItems: "center" }}>
          {[
            { icon: <svg width="14" height="13" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>, label: "2.4k", color: "#ef4444" },
            { icon: <svg width="14" height="13" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>, label: "847", color: "#a78bfa" },
            { icon: <svg width="14" height="13" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>, label: "312", color: "#38bdf8" },
          ].map((e, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {e.icon}
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans'" }}>{e.label}</span>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div style={{ padding: "10px 16px 12px" }}>
          <div style={{ fontSize: 8, fontWeight: 600, letterSpacing: 1.5, color: "rgba(167,139,250,0.6)", marginBottom: 8, fontFamily: "'Syne',sans-serif" }}>INSIGHTS</div>
          {barColors.map((b, i) => (
            <div key={i} style={{ marginBottom: 7 }}>
              <div style={{ height: 5, borderRadius: 3, background: "rgba(255,255,255,0.06)", position: "relative", overflow: "hidden" }}>
                <div style={{ height: "100%", width: b.width, borderRadius: 3, background: b.gradient }} />
              </div>
              <div style={{ fontSize: 7, color: b.labelColor, textAlign: "right", marginTop: 2, fontFamily: "'DM Sans'" }}>{b.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div style={{ marginTop: "auto", padding: "8px 0 12px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          {[
            <svg width="16" height="15" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
            <svg width="16" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
            <svg width="18" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
            <svg width="16" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
            <svg width="16" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
          ].map((icon, i) => (
            <div key={i} style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
          ))}
        </div>
      </div>

      {/* Live indicator */}
      <div
        className="absolute z-20"
        style={{
          top: 8, right: "14%",
          display: "flex", alignItems: "center", gap: 5,
          background: "rgba(239,68,68,0.13)",
          border: "1px solid rgba(239,68,68,0.35)",
          borderRadius: 100, padding: "4px 10px",
        }}
      >
        <div className="anim-blink" style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444" }} />
        <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(239,68,68,0.9)", letterSpacing: 1.5, fontFamily: "'Syne',sans-serif" }}>LIVE</span>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   COMMUNICATION ILLUSTRATION — Premium Redesign
════════════════════════════════════════════ */
function CommunicationIllustration() {
  const campaigns = [
    {
      icon: (
        <svg width="14" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(52,211,153,0.95)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      iconBg: "rgba(52,211,153,0.15)",
      iconBorder: "rgba(52,211,153,0.3)",
      title: "Summer Product Launch",
      meta: "12,400 recipients · Email",
      progress: 81,
      gradient: "linear-gradient(90deg,#10b981,#34d399)",
      pctColor: "#34d399",
      cardBorder: "rgba(16,185,129,0.18)",
    },
    {
      icon: (
        <svg width="14" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(96,165,250,0.95)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      iconBg: "rgba(96,165,250,0.15)",
      iconBorder: "rgba(96,165,250,0.3)",
      title: "Flash Sale Reminder",
      meta: "5,247 recipients · SMS",
      progress: 94,
      gradient: "linear-gradient(90deg,#2563eb,#60a5fa)",
      pctColor: "#60a5fa",
      cardBorder: "rgba(59,130,246,0.18)",
    },
    {
      icon: (
        <svg width="14" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(251,191,36,0.95)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
      ),
      iconBg: "rgba(251,191,36,0.12)",
      iconBorder: "rgba(251,191,36,0.3)",
      title: "Re-engagement Flow",
      meta: "3,810 recipients · Automated",
      progress: 62,
      gradient: "linear-gradient(90deg,#d97706,#fbbf24)",
      pctColor: "#fbbf24",
      cardBorder: "rgba(251,191,36,0.18)",
    },
  ];

  const stats = [
    {
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(52,211,153,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
      label: "Email", value: "8.4k", sub: "Delivered today", color: "#34d399", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)",
    },
    {
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(96,165,250,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
      label: "SMS", value: "5.2k", sub: "Sent today", color: "#60a5fa", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)",
    },
  ];

  const metrics = [
    {
      icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a3e635" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
      value: "74%", label: "Open rate", color: "#a3e635",
    },
    {
      icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l16 8-8 2-2 8-6-18z"/></svg>,
      value: "38%", label: "Click rate", color: "#fbbf24",
    },
    {
      icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
      value: "97%", label: "Deliverability", color: "#34d399",
    },
  ];

  const weekBars = [32, 46, 60, 50, 72, 58, 80];
  const weekDays = ["M","T","W","T","F","S","S"];

  const cornerBadges = [
    {
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
      bg: "linear-gradient(135deg,#0d7377,#14a085)", border: "rgba(20,160,133,0.4)", anim: "a", style: { top: "2%", left: "2%" },
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
      bg: "linear-gradient(135deg,#1e3a5f,#2563eb)", border: "rgba(37,99,235,0.4)", anim: "b", style: { top: "2%", right: "4%" },
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
      bg: "linear-gradient(135deg,#3730a3,#4f46e5)", border: "rgba(79,70,229,0.4)", anim: "c", style: { bottom: "22%", left: "1%" },
    },
    {
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
      bg: "linear-gradient(135deg,#064e3b,#059669)", border: "rgba(5,150,105,0.4)", anim: "d", style: { bottom: "18%", right: "2%" },
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
      bg: "linear-gradient(135deg,#7c2d12,#c2410c)", border: "rgba(194,65,12,0.4)", anim: "a", style: { top: "38%", left: "0%" },
    },
  ];

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Ambient glow */}
      <div className="absolute" style={{
        width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle,rgba(16,185,129,0.18) 0%,rgba(59,130,246,0.1) 50%,transparent 70%)",
        filter: "blur(24px)",
      }} />

      {/* Corner badges */}
      {cornerBadges.map((b, i) => (
        <div
          key={i}
          className={`anim-float-${b.anim} absolute flex items-center justify-center z-10`}
          style={{
            width: 50, height: 50, borderRadius: 14,
            background: b.bg, border: `1px solid ${b.border}`,
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            ...b.style,
          }}
        >
          {b.icon}
        </div>
      ))}

      {/* Dashboard card */}
      <div
        className="relative z-10 font-dm"
        style={{
          width: 248, height: 362,
          borderRadius: 20,
          background: "linear-gradient(160deg,#060e0b,#04090f)",
          border: "1.5px solid rgba(16,185,129,0.25)",
          boxShadow: "0 0 60px rgba(16,185,129,0.07) inset, 0 30px 80px rgba(0,0,0,0.65)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "0",
        }}
      >
        {/* Header */}
        <div style={{
          background: "rgba(16,185,129,0.07)",
          padding: "14px 16px 10px",
          borderBottom: "1px solid rgba(16,185,129,0.12)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(52,211,153,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: 2, color: "rgba(52,211,153,0.9)" }}>CAMPAIGN HUB</span>
          </div>
          <div style={{ position: "relative" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <div style={{ position: "absolute", top: -2, right: -2, width: 7, height: 7, borderRadius: "50%", background: "#ef4444" }} />
          </div>
        </div>

        {/* Big stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "10px 12px 0" }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              borderRadius: 10,
              background: s.bg,
              border: `1px solid ${s.border}`,
              padding: "9px 10px 8px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>
                {s.icon}
                <span style={{ fontSize: 8, color: s.color, fontFamily: "'DM Sans'", opacity: 0.8 }}>{s.label}</span>
              </div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 7, color: "rgba(255,255,255,0.35)", marginTop: 3, fontFamily: "'DM Sans'" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Metrics mini row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, padding: "8px 12px 0" }}>
          {metrics.map((m, i) => (
            <div key={i} style={{
              borderRadius: 8,
              background: "rgba(255,255,255,0.03)",
              border: "0.5px solid rgba(255,255,255,0.07)",
              padding: "7px 6px 6px",
              textAlign: "center",
            }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>{m.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: m.color, lineHeight: 1 }}>{m.value}</div>
              <div style={{ fontSize: 6.5, color: "rgba(255,255,255,0.35)", marginTop: 3, fontFamily: "'DM Sans'" }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Campaign list */}
        <div style={{ padding: "8px 12px 0" }}>
          <div style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.8, color: "rgba(52,211,153,0.55)", marginBottom: 6, fontFamily: "'Syne',sans-serif" }}>ACTIVE CAMPAIGNS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {campaigns.map((c, i) => (
              <div key={i} style={{
                borderRadius: 8,
                background: "rgba(255,255,255,0.03)",
                border: `0.5px solid ${c.cardBorder}`,
                padding: "7px 8px",
                display: "flex", alignItems: "center", gap: 7,
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                  background: c.iconBg, border: `1px solid ${c.iconBorder}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {c.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 8.5, fontWeight: 500, color: "rgba(255,255,255,0.82)", fontFamily: "'DM Sans'", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.title}</div>
                  <div style={{ fontSize: 7, color: "rgba(255,255,255,0.35)", marginTop: 1, fontFamily: "'DM Sans'" }}>{c.meta}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: c.pctColor, fontFamily: "'Syne',sans-serif" }}>{c.progress}%</div>
                  <div style={{ width: 36, height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", marginTop: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${c.progress}%`, borderRadius: 2, background: c.gradient }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly chart */}
        <div style={{ padding: "8px 12px 10px", marginTop: "auto" }}>
          {/* <div style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.8, color: "rgba(52,211,153,0.55)", marginBottom: 8, fontFamily: "'Syne',sans-serif" }}>WEEKLY PERFORMANCE</div> */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 36 }}>
            {weekBars.map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{
                  width: "100%", borderRadius: "3px 3px 0 0",
                  height: `${h}%`,
                  background: i === 6
                    ? "linear-gradient(180deg,#34d399,#10b981)"
                    : `rgba(52,211,153,${0.25 + i * 0.04})`,
                  transition: "height 0.5s ease",
                }} />
                <span style={{ fontSize: 6, color: i === 6 ? "rgba(52,211,153,0.9)" : "rgba(255,255,255,0.25)", fontFamily: "'DM Sans'" }}>{weekDays[i]}</span>
              </div>
            ))}
          </div>
          {/* Success badge */}
          <div style={{
            marginTop: 10, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 5,
            background: "rgba(52,211,153,0.1)",
            border: "1px solid rgba(52,211,153,0.3)",
            borderRadius: 100, padding: "4px 10px",
            width: "fit-content", marginLeft: "auto",
          }}>
            <svg width="10" height="9" viewBox="0 0 12 10" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1,5 4.5,8.5 11,2"/>
            </svg>
            <span style={{ fontSize: 8, fontWeight: 700, color: "#34d399", letterSpacing: 0.5, fontFamily: "'Syne',sans-serif" }}>96.8% success rate</span>
          </div>
        </div>
      </div>

      {/* Running indicator */}
      <div
        className="absolute z-20"
        style={{
          top: 8, left: "18%",
          display: "flex", alignItems: "center", gap: 5,
          background: "rgba(16,185,129,0.1)",
          border: "1px solid rgba(16,185,129,0.3)",
          borderRadius: 100, padding: "4px 10px",
        }}
      >
        <div className="anim-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
        <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(52,211,153,0.9)", letterSpacing: 1.5, fontFamily: "'Syne',sans-serif" }}>RUNNING</span>
      </div>
    </div>
  );
}

/* ── SERVICE DATA ── */
const SERVICES = [
  {
    id: 0,
    sidebarLabel: "WebSite\nDevelopment",
    title: "WebSite Development\nin Chennai",
    tags: ["Responsive Design", "SEO-Friendly", "User Experience", "Performance"],
    desc1: "We're experts at providing custom web design and web development services in Chennai that are made according to the needs and objectives of each client, ensuring exceptional performance and user engagement.",
    desc2: "Together, our skilled team of strategists, web developers in Chennai, and web designers in Chennai conceptualizes, designs, and launches beautiful, responsive websites that deliver outstanding functionality, convert visitors into customers, and rank well on search engines.",
    bg: "linear-gradient(135deg, #1a5e28 0%, #267a35 45%, #164d20 100%)",
    Illustration: WebIllustration,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
        <path d="M7 10l-2 2 2 2M13 10l2 2-2 2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 1,
    sidebarLabel: "Web App\nDevelopment",
    title: "Web App Development\nin Chennai",
    tags: ["Scalable", "Real-time", "Cross-platform", "Cloud Ready"],
    desc1: "We specialize in creating robust and scalable web applications in Chennai that meet your business needs and provide an exceptional user experience across all devices.",
    desc2: "Our expert developers in Chennai build high-performance web applications using cutting-edge frameworks like React, Vue, and Node.js to accelerate your digital transformation.",
    bg: "linear-gradient(135deg, #053d6b 0%, #0a5a9e 48%, #042e52 100%)",
    Illustration: EcomIllustration,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
        <circle cx="12" cy="10" r="3" strokeLinecap="round" />
        <path d="M7 10l-1 2 1 2M17 10l1 2-1 2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 2,
    sidebarLabel: "Cutsom Software\nDevelopment",
    title: "Custom Software\nDevelopment in Chennai",
    tags: ["Enterprise", "IoT", "AI/ML", "Legacy Modernization"],
    desc1: "Custom software development in Chennai is tailored to your unique business requirements, combining strategic thinking with cutting-edge technology to deliver solutions that give you a competitive advantage.",
    desc2: "Our skilled development team in Chennai specializes in building custom software applications, from enterprise solutions to IoT platforms and AI-powered systems that drive business growth and innovation.",
    bg: "linear-gradient(135deg, #2a086a 0%, #46189a 48%, #1c0550 100%)",
    Illustration: GraphicIllustration,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <rect x="3" y="3" width="14" height="18" rx="2" />
        <path d="M7 8h6M7 12h4M7 16h3" strokeLinecap="round" />
        <circle cx="19" cy="7" r="2" />
        <path d="M19 11v6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    sidebarLabel: "Digital\nMarketing",
    title: "Digital Marketing in Chennai",
    tags: ["Brand Strategy", "Performance Marketing", "Analytics", "Conversion Optimization"],
    desc1: "Digital marketing in Chennai encompasses a comprehensive approach to promoting your brand online, combining strategic planning with data-driven insights to reach and engage your target audience effectively.",
    desc2: "Our team of marketing experts in Chennai specializes in crafting results-driven digital marketing campaigns, including content strategy, brand building, and customer acquisition to accelerate your business growth.",
    bg: "linear-gradient(135deg, #0366a0 0%, #0d9fd8 48%, #024f7a 100%)",
    Illustration: MarketingIllustration,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M12 2v20M2 12h20M7 7l10 10M17 7l-10 10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 4,
    sidebarLabel: "SocialMedia &\nSEO Marketing",
    title: "SocialMedia & SEO Marketing in Chennai",
    tags: ["Organic Traffic", "Social Engagement", "Ranking", "Content Marketing"],
    desc1: "Social media and SEO marketing in Chennai work synergistically to enhance your online visibility, build brand authority, and establish meaningful connections with your target audience across multiple digital channels.",
    desc2: "Our specialized team in Chennai combines proven SEO strategies with dynamic social media campaigns to drive organic traffic, increase engagement, and generate qualified leads that convert into loyal customers.",

    bg: "linear-gradient(135deg, #A92F02 0%, #C76508 50%, #803301 100%)",

        // background: linear-gradient(135deg, rgb(169 47 2) 0%, rgb(199 101 8) 50%, rgb(128 51 1) 100%);

    Illustration: SocialIllustration,

    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <circle cx="6" cy="12" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M8 12h8M16.5 7.5l-9 3M16.5 16.5l-9-3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 5,
    sidebarLabel: "Bulk Email &\nSMS Marketing",
    title: "Bulk Email & SMS Marketing in Chennai",
    tags: ["Automation", "Personalization", "High Delivery", "Campaign Analytics"],
    desc1: "Bulk email and SMS marketing in Chennai enables direct, personalized communication with your customers at scale, delivering targeted messages that drive engagement, conversions, and customer loyalty.",
    desc2: "Our marketing automation specialists in Chennai design and manage powerful bulk email and SMS campaigns with advanced segmentation, personalization, and detailed analytics to maximize your ROI and customer satisfaction.",

    bg: "linear-gradient(135deg, #019477 0%, #09BD8B 50%, #008577 100%)",

    Illustration: CommunicationIllustration,

    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M21 15a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        <path d="M8 9h8M8 13h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

/* ── MAIN COMPONENT ── */
export default function ExpertiseServices() {
  const [active, setActive] = useState(0);
  const [animIn, setAnimIn] = useState(true);
  const [progKey, setProgKey] = useState(0);
  const timerRef = useRef(null);

  const switchTo = (idx) => {
    if (idx === active) return;
    clearInterval(timerRef.current);
    setAnimIn(false);
    setTimeout(() => {
      setActive(idx);
      setAnimIn(true);
      setProgKey((k) => k + 1);
      startTimer(idx);
    }, 420);
  };

  const startTimer = (cur) => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setAnimIn(false);
      setTimeout(() => {
        setActive((a) => {
          const n = (a + 1) % SERVICES.length;
          setProgKey((k) => k + 1);
          return n;
        });
        setAnimIn(true);
      }, 420);
    }, 30000);
  };

  useEffect(() => {
    startTimer(0);
    return () => clearInterval(timerRef.current);
  }, []);

  const s = SERVICES[active];
  const { Illustration } = s;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        .exp-wrap * { font-family: 'Inter', sans-serif; box-sizing: border-box; }

        @keyframes floatA { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-10px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-14px)} }
        @keyframes floatC { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-8px)} }
        @keyframes fadeSlideUp   { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeSlideDown { from{opacity:1;transform:translateY(0)} to{opacity:0;transform:translateY(-18px)} }
        @keyframes progFill      { from{width:0%} to{width:100%} }

        .anim-in  { animation: fadeSlideUp   0.42s cubic-bezier(0.22,1,0.36,1) both; }
        .anim-out { animation: fadeSlideDown 0.42s cubic-bezier(0.22,1,0.36,1) both; }
        .prog-fill { animation: progFill 3s linear forwards; }

        .sb-btn { transition: background 0.2s; cursor: pointer; border: none; background: transparent; }
        .sb-btn:hover { background: rgba(255,255,255,0.08) !important; }
        .expertise-btn:hover { transform: scale(1.04); }
      `}</style>

      <section
        className="exp-wrap"
        style={{
          width: "100%",
          overflow: "hidden",
          background: s.bg,
          transition: "background 0.65s ease",
          position: "relative",
          minHeight: 560,
        }}
      >
        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
          backgroundSize: "50px 50px",
        }} />

        {/* Vertical ESTABLISHED text */}
        <div style={{
          position: "absolute", left: 0, top: "50%", zIndex: 5, pointerEvents: "none",
          writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)",
        }}>
          <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 9, fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase" }}>
            ESTABLISHED IN 2015
          </span>
        </div>

        {/* ── 3-COLUMN LAYOUT ── */}
        <div style={{ position: "relative", zIndex: 10, display: "flex", minHeight: 490 }}>

          {/* SIDEBAR */}
          <div style={{
            width: 270, flexShrink: 0, paddingTop: 32, paddingLeft: 42, paddingRight: 14,
            display: "flex", flexDirection: "column",
          }}>
            <p style={{ color: "white", fontWeight: 800, fontSize: 15, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 22 }}>
              EXPERTISE SERVICES
            </p>

            {/* Nav buttons */}
            <div style={{ flex: 1 }}>
              {SERVICES.map((sv, i) => {
                const on = i === active;
                return (
                  <button
                    key={sv.id}
                    className="sb-btn"
                    onClick={() => switchTo(i)}
                    style={{
                      display: "flex", alignItems: "center", gap: 12,
                      width: "100%", textAlign: "left",
                      padding: "11px 12px", borderRadius: 14, marginBottom: 8,
                      background: on ? "rgba(0,0,0,0.25)" : "transparent",
                      outline: on ? "1.5px solid rgba(255,255,255,0.22)" : "1.5px solid transparent",
                    }}
                  >
                    <span style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                      background: on ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.09)",
                      color: on ? "white" : "rgba(255,255,255,0.45)",
                    }}>
                      {sv.icon}
                    </span>
                    <span style={{
                      fontSize: 14, fontWeight: on ? 700 : 400,
                      color: on ? "white" : "rgba(255,255,255,0.48)",
                      whiteSpace: "pre-line", lineHeight: 1.35,
                    }}>
                      {sv.sidebarLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ILLUSTRATION */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div
              key={`illus-${active}`}
              className={animIn ? "anim-in" : "anim-out"}
              style={{ width: "100%", height: 310, position: "relative" }}
            >
              <Illustration />
            </div>
            <div style={{
              marginTop: 16,
              paddingTop: 14,
              paddingBottom: 20,
              paddingRight: 4,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              width: '400px',
            }}>
              <p style={{
                color: "rgba(255,255,255,0.48)",
                fontSize: 16,
                fontWeight: 700,
                lineHeight: 1.65,
                margin: 0,
              }}>
                Our dedicated team of web Designers in Chennai excels in web design, web development,
                e-commerce websites, logo design, custom development, SEO, and SMM, ensuring top-notch services.
              </p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div
            key={`content-${active}`}
            className={animIn ? "anim-in" : "anim-out"}
            style={{
              width: 400, flexShrink: 0, display: "flex", flexDirection: "column",
              justifyContent: "center", padding: "40px 36px 40px 12px",
            }}
          >
            <h1 style={{
              color: "white", fontWeight: 800, fontSize: 28, lineHeight: 1.25,
              marginBottom: 16, whiteSpace: "pre-line", letterSpacing: "-0.01em",
            }}>
              {s.title}
            </h1>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
              {s.tags.map((tag, i) => (
                <span key={tag} style={{
                  border: `1.5px solid ${i === 0 ? "#22d3ee" : "rgba(255,255,255,0.55)"}`,
                  color: i === 0 ? "#22d3ee" : "white",
                  background: "transparent",
                  fontSize: 12, fontWeight: 600,
                  padding: "4px 14px", borderRadius: 999,
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, fontWeight: 700, lineHeight: 1.72, marginBottom: 12 }}>
              {s.desc1}
            </p>
            <p style={{ color: "rgba(255,255,255,0.66)", fontSize: 14, lineHeight: 1.72, marginBottom: 28 }}>
              {s.desc2}
            </p>

            {/* Button */}
            <Link to="/contact" className="relative z-10">
                <button
                  className="expertise-btn"
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    alignSelf: "flex-start", padding: "13px 28px", borderRadius: 999,
                    background: "linear-gradient(90deg, #16a34a, #22c55e)",
                    color: "white", fontWeight: 700, fontSize: 15, border: "none",
                    cursor: "pointer", boxShadow: "0 8px 24px rgba(34,197,94,0.38)",
                    transition: "transform 0.15s",
                  }}
                >
                  Uncover Our Expertise
                  <span style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.22)",
                  }}>
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h12M11 5l5 5-5 5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
            </Link>
            
          </div>
        </div>       
      </section>
    </>
  );
}