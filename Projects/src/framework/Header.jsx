
// ✅ Replace this with your actual logo image path
import logo from "../assets/sess_logo_white.png"; // <- change this path easily
import { useEffect, useState } from "react";

export default function Header() {
   const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <header 
className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#120c24]/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}      >
        <div className="flex items-center justify-between px-6 py-4 pointer-events-auto">

          {/* ───── LEFT SIDE ───── */}
          <div className="flex items-center gap-6">

            {/* Logo — swap src easily */}
            <img
              src={logo}
              alt="Logo"
              className="object-contain w-auto h-10"
            />

            {/* Divider */}
            <div className="hidden w-px h-6 sm:block bg-white/30" />

            {/* Phone */}
            <a
              href="tel:+917548873688"
              className="flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
              style={{ fontFamily: "'Inter', 'Syne', sans-serif" }}
            >
              {/* Phone icon */}
              <span className="flex items-center justify-center border-2 border-white rounded-full w-7 h-7">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="white"
                >
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
              </span>
              +91 75488 73688
            </a>

            {/* Pipe divider */}
            <span className="text-lg font-light select-none text-white/40">|</span>

            {/* Email */}
            <a
              href="mailto:info@sess.co.in"
              className="flex items-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            >
              {/* Email icon */}
              <span className="flex items-center justify-center border-2 border-white rounded-full w-7 h-7">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="white"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </span>
              info@sess.co.in
            </a>
          </div>

          {/* ───── RIGHT SIDE - SOCIAL ICONS ───── */}
          <div className="flex items-center gap-3 md:gap-4">
            {[
              { href: "https://www.linkedin.com/in/sesschennai/", icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              )},
              { href: "https://www.facebook.com/profile.php?id=100067759313976", icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              )},
              { href: "https://www.instagram.com/sesschennai/", icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              )},
              { href: "https://x.com/sesschennai", icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.907-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              )},
            ].map(({ href, icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-8 h-8 transition-all border rounded-full md:w-9 md:h-9 border-white/40 hover:border-white/80 hover:bg-white/10"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </header>

      <style jsx>{`
        @keyframes expand {
          from {
            max-height: 0;
            opacity: 0;
          }
          to {
            max-height: 500px;
            opacity: 1;
          }
        }
        
        .animate-expand {
          animation: expand 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}