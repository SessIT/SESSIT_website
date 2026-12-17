import { useState } from "react";
import { Link } from "react-router-dom";

/*
  AI Readiness Check
  Four quick questions -> three AI ideas that fit the visitor's business.
  Everything is worked out in the browser; nothing is sent anywhere.
  To change wording or ideas, edit QUESTIONS and IDEAS below.
*/

const QUESTIONS = [
  {
    id: "industry",
    title: "What kind of business do you run?",
    options: [
      { value: "retail", label: "Retail / E-commerce" },
      { value: "services", label: "Services / Agency" },
      { value: "manufacturing", label: "Manufacturing" },
      { value: "health", label: "Healthcare / Clinic" },
      { value: "education", label: "Education / Training" },
      { value: "other", label: "Something else" },
    ],
  },
  {
    id: "time",
    title: "Where does your team lose the most time?",
    options: [
      { value: "support", label: "Answering the same customer questions" },
      { value: "paperwork", label: "Data entry and paperwork" },
      { value: "sales", label: "Following up on leads and sales" },
      { value: "reports", label: "Making reports and spreadsheets" },
    ],
  },
  {
    id: "channel",
    title: "How do most customers reach you today?",
    options: [
      { value: "whatsapp", label: "WhatsApp or phone calls" },
      { value: "website", label: "Website or enquiry forms" },
      { value: "social", label: "Instagram / Facebook" },
      { value: "walkin", label: "In person / walk-in" },
    ],
  },
  {
    id: "web",
    title: "What does your online presence look like?",
    options: [
      { value: "none", label: "We don't have a website yet" },
      { value: "basic", label: "A basic website" },
      { value: "advanced", label: "A website with orders or bookings" },
    ],
  },
];

const IDEAS = {
  time: {
    support: {
      icon: "💬",
      title: "AI chatbot that answers 24/7",
      text: "Trained on your products, prices and FAQs, it answers routine questions instantly and hands the tricky ones to your team.",
    },
    paperwork: {
      icon: "📄",
      title: "Automatic document processing",
      text: "AI reads invoices, bills and forms, pulls out the details and fills your system — no more typing the same data twice.",
    },
    sales: {
      icon: "🎯",
      title: "Smart lead follow-up",
      text: "Every enquiry is captured, scored and followed up automatically, so hot leads reach your sales team first.",
    },
    reports: {
      icon: "📊",
      title: "Live dashboards with AI insights",
      text: "Your numbers update on their own, and AI points out what changed and why — in plain language.",
    },
  },
  channel: {
    whatsapp: {
      icon: "📱",
      title: "WhatsApp AI assistant",
      text: "Replies to customers on WhatsApp, shares catalogues, takes orders and books appointments while you sleep.",
    },
    website: {
      icon: "🌐",
      title: "Website assistant that converts",
      text: "Guides visitors to the right product or service and turns form-fillers into booked calls.",
    },
    social: {
      icon: "✨",
      title: "AI-powered social media",
      text: "Plan, write and schedule posts faster, and reply to comments and DMs with on-brand answers.",
    },
    walkin: {
      icon: "🧾",
      title: "Smart billing and customer records",
      text: "Capture every walk-in customer, send offers automatically and see who comes back.",
    },
  },
  web: {
    none: {
      icon: "🚀",
      title: "An AI-ready website",
      text: "A fast, mobile-friendly site built to plug into chatbots, bookings and analytics from day one.",
    },
    basic: {
      icon: "⚡",
      title: "Upgrade to a smart website",
      text: "Add online enquiries, bookings, personalised content and SEO that brings in customers on autopilot.",
    },
    advanced: {
      icon: "🧠",
      title: "Personalised recommendations",
      text: "Show each visitor the products and offers they're most likely to buy, based on what they browse.",
    },
  },
};

const INDUSTRY_LINE = {
  retail: "Retail businesses usually see the quickest wins in customer replies and repeat sales.",
  services: "Service businesses gain the most by automating enquiries, bookings and follow-ups.",
  manufacturing: "Manufacturers gain the most from automating paperwork, orders and stock reports.",
  health: "Clinics gain the most from automated appointment booking and patient reminders.",
  education: "Education businesses gain the most from automated admissions enquiries and student updates.",
  other: "Most businesses start with the one task that eats the most hours each week.",
};

export default function AiReadiness() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const done = step >= QUESTIONS.length;
  const q = QUESTIONS[step];

  const choose = (value) => {
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => { setAnswers({}); setStep(0); };

  const ideas = done
    ? [IDEAS.time[answers.time], IDEAS.channel[answers.channel], IDEAS.web[answers.web]]
    : [];

  return (
    <section className="ag-check" aria-labelledby="ag-check-title">
      <div className="ag-check__inner">
        <div className="ag-check__intro">
          <p className="ag-eyebrow"><span className="ag-dot" /> Free &middot; 30 seconds</p>
          <h2 id="ag-check-title" className="ag-check__title">
            Where can <span className="ag-grad-text">AI</span> help your business?
          </h2>
          <p className="ag-check__lead">
            Answer four quick questions and get three AI ideas that fit the way
            your business works &mdash; no sign-up needed.
          </p>
          <ul className="ag-check__perks">
            <li>Tailored to your industry</li>
            <li>Practical ideas, not jargon</li>
            <li>Free follow-up call if you like</li>
          </ul>
        </div>

        <div className="ag-check__panel">
          <div className="ag-check__progress" aria-hidden="true">
            <span style={{ width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%` }} />
          </div>

          {!done ? (
            <div key={q.id} className="ag-check__step">
              <div className="ag-check__meta">
                <span>Question {step + 1} of {QUESTIONS.length}</span>
                {step > 0 && (
                  <button type="button" className="ag-check__back" onClick={() => setStep((s) => s - 1)}>
                    ← Back
                  </button>
                )}
              </div>
              <h3 className="ag-check__q">{q.title}</h3>
              <div className={`ag-check__options ${q.options.length > 4 ? "is-grid" : ""}`}>
                {q.options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={`ag-check__option ${answers[q.id] === o.value ? "is-picked" : ""}`}
                    onClick={() => choose(o.value)}
                  >
                    {o.label}
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="ag-check__step ag-check__result" aria-live="polite">
              <div className="ag-check__meta">
                <span>Your top 3 AI opportunities</span>
                <button type="button" className="ag-check__back" onClick={restart}>↺ Start again</button>
              </div>
              <p className="ag-check__industry">{INDUSTRY_LINE[answers.industry]}</p>
              <ol className="ag-check__ideas">
                {ideas.map((idea, n) => (
                  <li key={idea.title} style={{ animationDelay: `${n * 0.12}s` }}>
                    <span className="ag-check__icon" aria-hidden="true">{idea.icon}</span>
                    <div>
                      <strong>{idea.title}</strong>
                      <p>{idea.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link to="/contact" className="ag-btn ag-btn--accent ag-check__cta">
                Talk to us about this plan <span className="ag-btn__icon" aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
