import React from "react";

import mapImg from "../assets/image.png";   // your map screenshot
import logoImg from "../assets/sess-logo.png"; // your logo
import pdf from '../assets/IT_Brouchure_compressed.pdf';

const MAP_URL = "https://maps.app.goo.gl/odS8uhexwdionRs16";

const menuLinks = [
  { label: "Payment & Refund Policy", href: "/yulanto-payment-conditions" },
  { label: "Privacy Policy",          href: "/yulanto-privacy-policy"      },
  { label: "Terms & Conditions",      href: "/yulanto-terms-conditions"    },
  { label: "License & Copyright",     href: "/yulanto-license-copyright"   },
];

/* ── thin outline icon wrapper (no circle border) ── */
function Icon({ children, color = "white" }) {
  return (
    <span style={{ color, flexShrink: 0, marginTop: 3, display: "flex" }}>
      {children}
    </span>
  );
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{
        background: "linear-gradient(135deg,#0a5c50 0%,#0d6b5e 40%,#0b7060 100%)",
        minHeight: 580,
        fontFamily: "'Inter','Segoe UI',sans-serif",
      }}
    >
      {/* ── dark diagonal polygon — left side ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          clipPath: "polygon(0 0, 28% 0, 46% 100%, 0% 100%)",
          background: "#0a4d42",
          opacity: 0.45,
        }}
      />

      {/* ── ESTABLISHED vertical text ── */}
      <div
        className="absolute hidden pointer-events-none select-none xl:block left-5 top-1/2"
        style={{
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
          color: "rgba(255,255,255,0.20)",
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.42em",
          textTransform: "uppercase",
          zIndex: 2,
        }}
      >
        ESTABLISHED IN 2015
      </div>

      {/* ══════════════════════════════════
           3-COLUMN GRID
         ══════════════════════════════════ */}
      <div
        className="relative z-10"
        style={{
          display: "grid",
          gridTemplateColumns: "360px 300px 1fr",
          alignItems: "start",
          maxWidth: 1400,
          margin: "0 auto",
          padding: "36px 0 32px 60px",
        }}
      >

        {/* ══ LEFT COLUMN ══ */}
        <div style={{ paddingRight: 24 }}>

          {/* Corporate Office */}
          <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
            <Icon>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="1.6">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2C9 5.5 7.5 9 7.5 12s1.5 6.5 4.5 10M12 2c3 3.5 4.5 7 4.5 10s-1.5 6.5-4.5 10"/>
                <path d="M2 12h20"/>
                <path d="M2 8h20M2 16h20" strokeWidth="1.1" strokeDasharray="1.5 1"/>
              </svg>
            </Icon>
            <div>
              <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Corporate Office</p>
              <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(255,255,255,0.82)" }}>                
                NO 2/298, ANE Garden, Perumal Koil St, <br />
                Srinivasapuram, Iyyappanthangal, <br />
                Chennai - 600056.
              </p>
            </div>
          </div>

          {/* Call Us */}
          <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
            <Icon color="rgba(165,243,252,0.9)">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.89 9.11a19.79 19.79 0 01-3.07-8.67A2 2 0 012.81 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l.97-.97a2 2 0 012.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </Icon>
            <div>
              <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Call Us</p>
              <p style={{ fontSize: 16, fontWeight: 600, color: "white" }}>Enquiry</p>
              {/* <a href="tel:+919962157250" style={{ display:"block", fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                +91 99621 57250
              </a>
              <a href="tel:+914431000651" style={{ display:"block", fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                +91 44 3100 0651
              </a>
              <p style={{ fontSize:16, fontWeight:600, color:"white", marginTop:10 }}>Support</p> */}
              <a href="tel:+917548873688" style={{ fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                +91 75488 73688
              </a>
            </div>
          </div>

          
        </div>

        {/* ══ CENTER COLUMN ══ */}
        <div style={{ paddingRight: 16 }}>

          {/* Mail Us */}
          <div style={{ display:"flex", gap:16, marginBottom:28 }}>
            <Icon color="rgba(165,243,252,0.9)">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M2 7l10 7 10-7" strokeLinecap="round"/>
              </svg>
            </Icon>
            <div>
              <p style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Mail Us</p>
              <a href="mailto:easwari.kjsb@gmail.com"
                style={{ display:"block", fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                easwari.kjsb@gmail.com
              </a>
              <a href="mailto:sessitteam@gmail.com"
                style={{ display:"block", fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                sessitteam@gmail.com
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
            <span style={{
              display:"flex", alignItems:"center", justifyContent:"center",
              width:44, height:44, background:"#25D366", borderRadius:12,
              flexShrink:0, marginTop:2,
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </span>
            <div>
              <p style={{ fontSize:22, fontWeight:700 }}>Whatsapp</p>
              <a href="https://api.whatsapp.com/send?phone=917548873688" target="_blank" rel="noreferrer"
                style={{ fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                onMouseOver={e=>e.target.style.color="#67e8f9"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.78)"}>
                +91 75488 73688
              </a>
            </div>
          </div>

          {/* Company Profile button */}
          <a href={pdf} target="_blank" rel="noreferrer"
            style={{ display:"inline-block", marginTop:8 }}>
            <button style={{
              display:"flex", alignItems:"center", gap:12,
              background:"#72be72", border:"none", cursor:"pointer",
              padding:"14px 28px", borderRadius:12,
              transition:"background 0.2s",
            }}
              onMouseOver={e=>e.currentTarget.style.background="#63b163"}
              onMouseOut={e=>e.currentTarget.style.background="#72be72"}
            >
              <span style={{
                display:"flex", alignItems:"center", justifyContent:"center",
              }}>
                {/* <svg width="22" height="22" viewBox="0 0 24 24" fill="#e53e3e">
                  <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/>
                </svg> */}
                <img src={logoImg} alt="" className="w-7 h-7" />
              </span>
              <span style={{ color:"white", fontWeight:600, fontSize:17 }}>Company Profile</span>
            </button>
          </a>

          {/* Menu */}
          {/* <div style={{ display:"flex", gap:16 }}>
            <Icon color="rgba(165,243,252,0.9)">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" strokeLinecap="round"/>
                <rect x="9" y="3" width="6" height="4" rx="1"/>
                <path d="M9 12h6M9 16h4" strokeLinecap="round"/>
              </svg>
            </Icon>
            <div>
              <p style={{ fontSize:22, fontWeight:700, marginBottom:10 }}>Menu</p>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {menuLinks.map(({ label, href }) => (
                  <a key={label} href={href}
                    style={{ display:"flex", alignItems:"center", gap:8,
                      fontSize:15, color:"rgba(255,255,255,0.78)", textDecoration:"none" }}
                    onMouseOver={e=>e.currentTarget.style.color="#67e8f9"}
                    onMouseOut={e=>e.currentTarget.style.color="rgba(255,255,255,0.78)"}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div> */}
        </div>

        {/* ══ RIGHT — UPDATED VIGNETTE MAP EFFECT ══ */}
        <div
          className="hidden lg:flex"
          style={{ position:"relative", alignItems:"center", overflow:"visible" }}
        >
          {/* ── Circular map container ── */}
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position:"relative",
              display:"block",
              width: 500,
              height: 500,
              borderRadius:"50%",
              overflow:"hidden",
              flexShrink: 0,
              marginRight: -30,   /* bleed slightly past right edge */
              zIndex: 2,
            }}
          >
            {/* Map screenshot dynamic background mask image */}
            {mapImg ? (
              <img
                src={mapImg}
                alt="Company Location Map"
                className="object-cover w-full h-full"
                style={{
                  filter: "brightness(1.05) contrast(0.92) saturate(0.85)",
                  maskImage: 'radial-gradient(circle at center, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 75%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 75%)'
                }}
              />
            ) : (
              <div style={{
                width:"100%", height:"100%",
                background:"linear-gradient(135deg,#b2dfdb,#e0f2f1)",
                display:"flex", alignItems:"center", justifyContent:"center",
              }}>
                <span style={{ color:"#0a5c50", fontSize:13, fontWeight:600, textAlign:"center", padding:16 }}>
                  Replace mapImg<br/>with your map screenshot
                </span>
              </div>
            )}

            {/* Premium Vignette Layers overlapping perfectly with footer theme */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(255,255,255,0.4)_50%,rgb(12,109,95)_70%,#0d6b5e_100%)]" />
            <div className="absolute inset-[-56px] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_60%,rgba(11,107,94,0.6)_80%,#0b7060_100%)]" />

            {/* ── Central Pin Logo ── */}
            <div style={{
              position:"absolute", top:"50%", left:"50%",
              transform:"translate(-50%,-50%)",
              zIndex:10,
              display:"flex", alignItems:"center", justifyContent:"center",
            }}>
              {/* Pulse ring animation */}
              <div style={{
                position:"absolute",
                width:88, height:88, borderRadius:"50%",
                background:"rgba(56,189,248,0.28)",
                animation:"mapPing 1.8s ease-in-out infinite",
              }}/>
              {/* Inner glow ring */}
              <div style={{
                position:"absolute",
                width:76, height:76, borderRadius:"50%",
                border:"2px solid rgba(255,255,255,0.4)",
              }}/>
              {/* Logo Circle Holder */}
              <div style={{
                position: "relative",
                width: 68, height: 68,
                borderRadius: "50%",
                background: "#ffffff",
                border: "3px solid white",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}>
                {logoImg ? (
                  <img
                    src={logoImg}
                    alt="Logo"
                    style={{
                      width: 68, height: 68,
                      objectFit: "contain",
                      // Inga infinite automatic 360deg rotation linear animation-ah apply panni iruken
                      animation: "logoRotate 8s linear infinite" 
                    }}
                  />
                ) : (
                  /* Premium Styled default icon */
                  <svg viewBox="0 0 24 24" className="w-10 h-10 text-zinc-400" fill="currentColor" style={{ animation: "logoRotate 8s linear infinite" }}>
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                )}
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* ══ BOTTOM BAR ══ */}
      <div style={{
        position:"relative", zIndex:10,
        display:"flex", flexWrap:"wrap",
        alignItems:"center", justifyContent:"space-between",
        gap:12,
        borderTop:"1px solid rgba(255,255,255,0.12)",
        padding:"14px 56px",
      }}>
        <p style={{ color:"rgba(255,255,255,0.48)", fontSize:12, fontWeight:500, letterSpacing:"0.12em", textTransform:"uppercase" }}>
          © 2026 . ALL RIGHTS RESERVED BY <a href="https://www.sess.co.in/" target="_blank" rel="noopener noreferrer">SESS</a>
        </p>

        {/* Social + avatar */}
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          {[
            { href:"https://www.linkedin.com/in/sesschennai/", icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg> },
            { href:"https://www.facebook.com/profile.php?id=100067759313976", icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg> },
            { href:"https://www.instagram.com/sesschennai/", icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
            { href:"https://x.com/sesschennai", icon:<svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.907-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
          ].map(({ href, icon }, i) => (
            <a key={i} href={href} style={{
              display:"flex", alignItems:"center", justifyContent:"center",
              width:40, height:40, borderRadius:"50%",
              border:"2px solid rgba(255,255,255,0.32)",
              transition:"all 0.2s",
            }}
              onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.7)";e.currentTarget.style.background="rgba(255,255,255,0.1)"}}
              onMouseOut={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.32)";e.currentTarget.style.background="transparent"}}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      {/* Keyframes for map ping */}
      <style>{`
        @keyframes mapPing {
          0%, 100% { transform: scale(1);   opacity: 0.7; }
          50%       { transform: scale(1.3); opacity: 0.2; }
        }

        @keyframes mapPing {
          0%, 100% { transform: scale(1);   opacity: 0.7; }
          50%       { transform: scale(1.3); opacity: 0.2; }
        }
        @keyframes logoRotate {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </footer>
  );
}