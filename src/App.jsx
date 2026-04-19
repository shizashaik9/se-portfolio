import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Unit1 from "./pages/Unit1";
import Unit2 from "./pages/Unit2";
import Unit3 from "./pages/Unit3";
import Unit4 from "./pages/Unit4";
import Unit5 from "./pages/Unit5";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">

        <Sidebar />

        <div className="p-8 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/unit1" element={<Unit1 />} />
            <Route path="/unit2" element={<Unit2 />} />
            <Route path="/unit3" element={<Unit3 />} />
            <Route path="/unit4" element={<Unit4 />} />
            <Route path="/unit5" element={<Unit5 />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}