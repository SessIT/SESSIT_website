import Services from "./Service";
import Languages from "./Languages";
import Workflow from "./Workflow";
import Faq from "./Faq";
import SessGroup from "./SessGroup";
import useReveal from "./useReveal";

/* Everything below "What do you need today?". It is loaded as a separate
   file, so the first screen opens faster on phones. */
export default function BelowFold() {
  useReveal();
  return (
    <>
      <div id="services"><Services /></div>
      <div><Languages /></div>
      <div id="process"><Workflow /></div>
      <div><Faq /></div>
      <div><SessGroup /></div>
    </>
  );
}
