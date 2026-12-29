  import React, { Suspense, lazy, useEffect } from "react";
  import Header from "../framework/Header";
  import Hero from "../framework/Hero";
  import About from "../framework/About";
  import Footer from "../framework/Footer";
  import { setPageMeta } from "../framework/seo";
import useReveal from "../framework/useReveal";

  // lower sections load as their own file, right after the first screen
  const loadBelowFold = () => import("../framework/BelowFold");
  const BelowFold = lazy(loadBelowFold);

  // const BUBBLES = Array.from({ length: 22 }, (_, i) => ({
  //   id: i,
  //   size: Math.random() * 70 + 20,
  //   left: Math.random() * 96 + 2,
  //   delay: Math.random() * 16,
  //   duration: Math.random() * 18 + 18,
  //   drift: (Math.random() - 0.5) * 100,
  //   wobble: Math.random() * 6 + 2,
  // }));

  // const BubbleLayer = () => (
  //   <div
  //     aria-hidden="true"
  //     style={{
  //       position: "fixed",
  //       inset: 0,
  //       pointerEvents: "none",
  //       overflow: "hidden",
  //       zIndex: 0,
  //     }}
  //   >
  //     <style>{`
  //       @keyframes bubble-rise {
  //         0% {
  //           transform: translateY(0vh) translateX(0px) scale(1);
  //           opacity: 0;
  //         }
  //         8% { opacity: 1; }
  //         50% {
  //           transform: translateY(-52vh) translateX(var(--drift)) scale(1.04);
  //           opacity: 1;
  //         }
  //         90% { opacity: 0.7; }
  //         100% {
  //           transform: translateY(-108vh) translateX(0px) scale(0.88);
  //           opacity: 0;
  //         }
  //       }

  //       @keyframes wobble {
  //         0%,100% { border-radius: 50%; }
  //         33%  { border-radius: 48% 52% 55% 45% / 50% 48% 52% 50%; }
  //         66%  { border-radius: 52% 48% 45% 55% / 48% 52% 48% 52%; }
  //       }

  //       .glass-bubble {
  //         position: absolute;
  //         border-radius: 50%;
  //         animation:
  //           bubble-rise var(--dur) var(--delay) ease-in-out infinite,
  //           wobble var(--wobble) ease-in-out infinite alternate;

  //         /* NO backdrop-filter — pure CSS paint only */
  //         background:
  //           /* top-left specular highlight */
  //           radial-gradient(
  //             ellipse 38% 28% at 28% 20%,
  //             rgba(255,255,255,0.82) 0%,
  //             rgba(255,255,255,0.0) 100%
  //           ),
  //           /* small secondary shine bottom-right */
  //           radial-gradient(
  //             ellipse 22% 12% at 68% 74%,
  //             rgba(255,255,255,0.32) 0%,
  //             transparent 100%
  //           ),
  //           /* very faint blue-purple tint body */
  //           radial-gradient(
  //             ellipse 70% 70% at 50% 50%,
  //             rgba(180,200,255,0.10) 0%,
  //             rgba(160,140,255,0.06) 65%,
  //             transparent 100%
  //           ),
  //           /* bottom rim color */
  //           radial-gradient(
  //             ellipse 60% 22% at 50% 94%,
  //             rgba(190,150,255,0.18) 0%,
  //             transparent 100%
  //           );

  //         border: 1.5px solid rgba(255,255,255,0.55);

  //         box-shadow:
  //           /* outer soft glow */
  //           0 0 16px 2px rgba(160,130,255,0.07),
  //           /* inner top light */
  //           inset 0 5px 18px rgba(255,255,255,0.30),
  //           /* inner bottom depth */
  //           inset 0 -4px 12px rgba(120,90,210,0.10);
  //       }
  //     `}</style>

  //     {BUBBLES.map((b) => (
  //       <div
  //         key={b.id}
  //         className="glass-bubble"
  //         style={{
  //           width:  `${b.size}px`,
  //           height: `${b.size}px`,
  //           bottom: `-${b.size + 10}px`,
  //           left:   `${b.left}%`,
  //           "--dur":    `${b.duration}s`,
  //           "--delay":  `${b.delay}s`,
  //           "--drift":  `${b.drift}px`,
  //           "--wobble": `${b.wobble}s`,
  //         }}
  //       />
  //     ))}
  //   </div>
  // );

  const Home = () => {
    useEffect(() => {
      setPageMeta({
        title: "SESS IT | AI Agents, ERP Software & Web Development in Chennai",
        description: "SESS IT is an AI-first IT company in Chennai. We build AI agents, ERP software, custom software, websites and mobile apps, plus digital marketing, SEO and bulk SMS & email. No contract, fixed monthly price.",
      });
    }, []);

    useReveal();

    // fetch the lower sections as soon as the first screen is up
    useEffect(() => {
      const id = setTimeout(loadBelowFold, 300);
      return () => clearTimeout(id);
    }, []);

    return (
      <>
        {/* <BubbleLayer /> */}

        <Header />

        <main className="gap-1"
        style={{ position: "relative", zIndex: 1 }}
        >
          <Hero />
          <div id="about"><About /></div>
          <Suspense fallback={<div className="ag-loading" aria-hidden="true" />}>
            <BelowFold />
          </Suspense>
        </main>

        <Footer />
      </>
    );
  };

  export default Home;