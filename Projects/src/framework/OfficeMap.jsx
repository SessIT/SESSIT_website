import logoImg from "../assets/sess-logo.png";

const MAP_URL = "https://maps.app.goo.gl/odS8uhexwdionRs16";
const ADDRESS = "NO 2/298, ANE Garden, Perumal Koil St, Srinivasapuram, Iyyappanthangal, Chennai – 600056";
// live Google map of the office (no API key needed for this embed)
const MAP_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Sri Eswari Scientific Solution, Perumal Koil St, Srinivasapuram, Iyyappanthangal, Chennai 600056") +
  "&z=15&output=embed";

/* Dark live map with the office address and a "Get directions" button on top. */
export default function OfficeMap() {
  return (
    <div className="ag-map">
      <iframe
        title="SESS office location"
        src={MAP_EMBED}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="ag-map__card">
        <span className="ag-map__pin" aria-hidden="true"><img src={logoImg} alt="" width="271" height="260" /></span>
        <div>
          <small>Visit our office</small>
          <p>{ADDRESS}</p>
        </div>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="ag-map__dir">
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
