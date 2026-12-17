/* "Part of SESS Group": the company's other (non-IT) departments,
   shown as a slim strip near the end of the home page. */
const DEPARTMENTS = [
  {
    title: "Manufacturing & Products",
    short: "Products",
    icon: (
      <path d="M3 21V10l6 4V10l6 4V6l6 4v11H3Zm4-4h2m4 0h2" />
    ),
    body: "Industrial products and manufacturing support, from production planning to quality-checked delivery, for businesses across industries.",
  },
  {
    title: "PLC Programming",
    short: "PLC",
    icon: (
      <path d="M4 5h16v14H4zM8 9h3v3H8zm5 0h3m-3 3h3M8 15h8" />
    ),
    body: "PLC programming and industrial automation, including HMI screens, SCADA integration and reliable control systems for your machines.",
  },
  {
    title: "Product Design",
    short: "Design",
    icon: (
      <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 5v8l9 5 9-5V8M12 13v8" />
    ),
    body: "Product design from first concept to working prototype, including 3D modeling, engineering drawings and design for manufacturing.",
  },
];

export default function SessGroup() {
  return (
    <section className="ag-grp">
      <div className="ag-grp__inner">
        <div className="ag-grp__head">
          <p className="ag-eyebrow"><span className="ag-dot" /> Part of SESS Group</p>
          <h2>More from Sri Eswari Scientific Solution</h2>
          <p>Beyond IT, our group also serves industry with these departments.</p>
          <a href="https://sess.co.in" target="_blank" rel="noopener noreferrer" className="ag-grp__link">
            Visit sess.co.in <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="ag-grp__cards">
          {DEPARTMENTS.map((d, i) => (
            <a
              key={d.title}
              href="https://sess.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="ag-grp__card"
              style={{ "--i": i }}
            >
              <span className="ag-grp__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {d.icon}
                </svg>
              </span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <span className="ag-grp__go" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
