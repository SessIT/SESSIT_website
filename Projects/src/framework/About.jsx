import { useState, useEffect } from "react";

const testimonials = [
  {
    title: "Amazing Support",
    body: "Been working with DesignTork for almost 2 years now and I consider them my design team. They are amazing, care a lot, adapt quickly to my needs, and I love the fact that I have unlimited revision until I'm 100% satisfied.",
    name: "Joy N.",
    role: "Founder – Vivarays",
  },
  {
    title: "Great service",
    body: "The DesignTork team is adaptable and professional in their communication. They are knowledgeable in web site design which is what we used them for.",
    name: "Richard O.",
    role: "Owner – Spiritual Quest",
  },
  {
    title: "An Invaluable Partner",
    body: "Design Tork has been an invaluable partner to our business, making a huge positive impact over the years. Their creativity and professionalism set them apart, and we look forward to continuing this fruitful collaboration indefinitely. Grateful for their outstanding work and excited for the future together!",
    name: "Rubion M.",
    role: "Business Owner",
  },
];

const typingWords = ["WEB Development", "App Development", "UI/UX", "Personal Branding", "Graphic Design", "Digital Marketing"];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Typing animation
  useEffect(() => {
    const word = typingWords[wordIndex];
    let timeout;
    if (!isDeleting && typedText.length < word.length) {
      timeout = setTimeout(() => setTypedText(word.slice(0, typedText.length + 1)), 100);
    } else if (!isDeleting && typedText.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => setTypedText(word.slice(0, typedText.length - 1)), 60);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, wordIndex]);

  return (
    <div
      style={{ fontFamily: "'Archivo', sans-serif",
        background: "linear-gradient(180deg, #d5c5ff 10%, #d5c5ff 25%, #f0e6ff 55%, #ffffff 100%)",
       }}
      className="flex items-center justify-center w-full px-4 py-8 "
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&display=swap"
        rel="stylesheet"
      />

      <div className="flex flex-col w-full max-w-6xl gap-4 md:flex-row">
        {/* LEFT CARD */}
        <div
          className="flex-1 rounded-2xl p-10 flex flex-col justify-center relative overflow-hidden min-h-[320px]"
          style={{
            background: "linear-gradient(135deg, #3b9eff 0%, #5b6eee 50%, #a259f7 100%)",
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative z-10">
            <h2
              className="mb-3 font-black leading-tight text-white uppercase"
              style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", letterSpacing: "-0.01em" }}
            >
              What Do You Need Today?
            </h2>

            {/* Typing text with outline effect */}
            <div
              className="mb-4 font-black tracking-widest uppercase"
              style={{
                fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)",
                color: "transparent",
                WebkitTextStroke: "2px rgba(255,255,255,0.85)",
                minHeight: "2.5rem",
                letterSpacing: "0.08em",
              }}
            >
              {typedText}
              <span
                className="inline-block w-0.5 h-8 bg-white/80 ml-1 align-middle"
                style={{ animation: "blink 1s step-end infinite" }}
              />
            </div>

            <p className="mb-8 text-base font-normal text-white/90">
              No contract. Fixed monthly price. No hassle
            </p>

            <div className="flex items-center gap-6">
              <a
                href="/#/contact"
                className="px-8 py-3 text-sm font-bold tracking-widest text-gray-900 uppercase transition-colors bg-white rounded-md hover:bg-gray-100"
                style={{ letterSpacing: "0.12em" }}
              >
                Get Started
              </a>

              {/* Chat bubble icon */}
              <div className="relative">
                <div
                  className="flex items-center justify-center w-16 h-16 rounded-full"
                  style={{ background: "rgba(100,180,255,0.7)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                  </svg>
                </div>
                {/* Tail */}
                <div
                  className="absolute w-6 h-6 rounded-full -bottom-3 left-4"
                  style={{ background: "rgba(80,160,240,0.6)" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CARD – Testimonials */}
        <div
          className="relative flex flex-col justify-between w-full p-8 overflow-hidden md:w-80 lg:w-96 rounded-2xl"
          style={{ background: "#1a2332", minHeight: "320px" }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between h-full">
            {/* Testimonial content */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-white" style={{ lineHeight: "24px" }}>
                {testimonials[current].title}
              </h3>
              <div className="min-h-[140px]">
                <p className="text-sm leading-relaxed text-gray-300" style={{ color: "#D2D7DD" }}>
                  {testimonials[current].body}
                </p>
              </div>
            </div>

            {/* Author */}
            <div className="mt-6">
              <p className="text-sm font-bold text-white">{testimonials[current].name}</p>
              <p className="text-sm mt-0.5" style={{ color: "#8E9AA7" }}>
                {testimonials[current].role}
              </p>

              {/* Dots */}
              <div className="flex gap-2 mt-5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === current ? "28px" : "20px",
                      height: "4px",
                      background: i === current ? "#ffffff" : "#4a5568",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}