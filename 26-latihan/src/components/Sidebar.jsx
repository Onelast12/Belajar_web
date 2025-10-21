import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="h-screen w-64 bg-blue-900 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-8">Toko Jahit</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/" className="hover:bg-blue-700 p-2 rounded">Dashboard</Link>
        <Link to="/konsumen" className="hover:bg-blue-700 p-2 rounded">Konsumen</Link>
        <Link to="/pesanan" className="hover:bg-blue-700 p-2 rounded">Pesanan</Link>
      </nav>
    </div>
  );
}

export default Sidebar;
