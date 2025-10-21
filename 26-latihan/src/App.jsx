import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Konsumen from "./pages/Konsumen";
import Pesanan from "./pages/Pesanan";

function App() {
  return (
    <Router>
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Halaman Utama */}
        {/* <div className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/konsumen" element={<Konsumen />} />
            <Route path="/pesanan" element={<Pesanan />} />
          </Routes>
        </div> */}
      </div>
    </Router>
  );
}

export default App;
