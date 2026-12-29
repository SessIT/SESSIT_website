import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WhatsAppFab from "./framework/WhatsAppFab";
import ChatBot from "./framework/ChatBot";
import Tilt3D from "./framework/Tilt3D";
import Fx2050 from "./framework/Fx2050";

const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<div className="ag-loading ag-loading--page" aria-hidden="true" />}>
              <Contact />
            </Suspense>
          }
        />
      </Routes>
      <WhatsAppFab />
      <ChatBot />
      <Tilt3D />
      <Fx2050 />
    </>
  );
}

export default App;
