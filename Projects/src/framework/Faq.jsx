import { useState } from "react";
import { Link } from "react-router-dom";

/* Answers only repeat what SESS already says on this site.
   Anything about exact prices, timelines or numbers is left to a call. */
const FAQS = [
  {
    q: "What services does SESS IT offer?",
    a: "AI agents, ERP software and implementation, custom software, websites, Android & iOS apps, digital marketing & SEO, and bulk SMS & email campaigns.",
  },
  {
    q: "How is your pricing?",
    a: "You pay a fixed monthly price for the work agreed in your plan. There is no long contract and no hidden cost. The exact price depends on what you need, so we share it after a short talk.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the size of the work. Before we start, you get a clear plan with the scope and dates, so you always know what comes next.",
  },
  {
    q: "What can an AI agent do for my business?",
    a: "An AI agent can reply to your customers on WhatsApp and your website 24/7, answer common questions, and pass interested leads to your team.",
  },
  {
    q: "Do you give support after the project goes live?",
    a: "Yes. Our team is based in Chennai and stays with you after launch for fixes, changes and help.",
  },
  {
    q: "We are a small business. Is this for us?",
    a: "Yes. We work with growing businesses of every size and suggest only what fits your work and budget.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="ag-faq" id="faq">
      <div className="ag-faq__inner">
        <div className="ag-faq__head">
          <p className="ag-eyebrow"><span className="ag-dot" /> FAQ</p>
          <h2>Questions we <span className="ag-grad-text">often get</span></h2>
          <p>Can&rsquo;t find your answer? Talk to our team directly.</p>
          <div className="ag-faq__ctas">
            <Link to="/contact" className="ag-btn ag-btn--accent">
              Ask us <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
            <a href="https://wa.me/917548873688" target="_blank" rel="noreferrer" className="ag-faq__wa">WhatsApp us</a>
          </div>
        </div>

        <ul className="ag-faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`ag-faq__item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="ag-faq__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ag-faq__q">{f.q}</span>
                  <span className="ag-faq__plus" aria-hidden="true" />
                </button>
                <div className="ag-faq__a" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* FAQ rich result for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}
