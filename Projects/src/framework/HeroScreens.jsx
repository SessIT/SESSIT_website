import { useEffect, useState } from "react";

/* Four small "live" product screens for the hero. Each one shows, in motion,
   a result of a SESS service. They are illustrations, not real data. */

function Frame({ icon, title, tag, tone, children, className = "" }) {
  return (
    <figure className={`ag-scr ${className}`} style={{ "--tone": tone }}>
      <figcaption className="ag-scr__bar">
        <span className="ag-scr__ic" aria-hidden="true">{icon}</span>
        <span className="ag-scr__title">{title}</span>
        <span className="ag-scr__tag">{tag}</span>
      </figcaption>
      <div className="ag-scr__body">{children}</div>
    </figure>
  );
}

const svg = (d) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/* ERP: weekly sales bars that keep growing */
function ErpScreen() {
  const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <Frame className="ag-scr--erp" tone="#0ea5e9" icon={svg("M3 3v18h18M7 15l4-4 3 3 5-6")} title="ERP · Sales" tag="Live">
      <div className="ag-erp__top">
        <span>This week</span>
        <b className="ag-erp__up">▲ Growing</b>
      </div>
      <div className="ag-erp__bars">
        {DAYS.map((d, i) => (
          <div key={i} className="ag-erp__col">
            <i style={{ "--h": `${38 + i * 9}%`, "--d": `${i * 0.12}s` }} />
            <span>{d}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* WhatsApp AI agent: a customer asks, the AI answers */
function ChatScreen() {
  return (
    <Frame className="ag-scr--chat" tone="#22c55e" icon={svg("M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.2A8 8 0 1 1 21 12Z")} title="WhatsApp · AI agent" tag="24/7">
      <p className="ag-chat__in">Is the shop open today?</p>
      <p className="ag-chat__dots" aria-hidden="true"><i /><i /><i /></p>
      <p className="ag-chat__out">Yes! Open till 8 PM. Shall I book a slot for you?</p>
    </Frame>
  );
}

/* SEO: your site climbs to the top of the search results */
function SeoScreen() {
  return (
    <Frame className="ag-scr--seo" tone="#a855f7" icon={svg("M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3")} title="Google search" tag="SEO">
      <p className="ag-seo__q">erp software near me</p>
      <ol className="ag-seo__list">
        <li className="ag-seo__you"><b>yourbusiness.com</b><span /></li>
        <li className="ag-seo__other"><span /><span /></li>
        <li className="ag-seo__other"><span /><span /></li>
      </ol>
    </Frame>
  );
}

/* Bulk SMS: a campaign being delivered */
function SmsScreen() {
  const TOTAL = 2400;
  const [sent, setSent] = useState(0);
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n = n >= TOTAL ? 0 : Math.min(TOTAL, n + 60);
      setSent(n);
    }, 80);
    return () => clearInterval(id);
  }, []);
  const done = sent >= TOTAL;
  return (
    <Frame className="ag-scr--sms" tone="#f59e0b" icon={svg("M4 4h16v12H5.2L4 17.2V4Zm4 5h8M8 12h5")} title="SMS campaign" tag={done ? "Done" : "Sending"}>
      <p className="ag-sms__name">Festival offer</p>
      <p className="ag-sms__num"><b>{sent.toLocaleString("en-IN")}</b> / {TOTAL.toLocaleString("en-IN")} sent</p>
      <div className="ag-sms__track"><i style={{ width: `${(sent / TOTAL) * 100}%` }} /></div>
      <p className={`ag-sms__ok ${done ? "is-on" : ""}`}>✓ Delivered</p>
    </Frame>
  );
}

export default function HeroScreens() {
  return (
    <>
      <ErpScreen />
      <ChatScreen />
      <SeoScreen />
      <SmsScreen />
    </>
  );
}
