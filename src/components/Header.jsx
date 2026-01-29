import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import products from "../data/products";
import agroLogo from "../assets/agrostar.jpg";

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [grouped, setGrouped] = useState({});

  const boxRef = useRef(null);

  // 🔍 Live search
  useEffect(() => {
    if (!query.trim()) {
      setGrouped({});
      return;
    }
    const q = query.toLowerCase();
    const matched = products.filter((p) =>
      p.name.toLowerCase().includes(q)
    );
    const groupedData = matched.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || [];
      acc[item.category].push(item);
      return acc;
    }, {});
    setGrouped(groupedData);
  }, [query]);

  // 🔁 Clear search only on home page
  useEffect(() => {
    if (location.pathname === "/") {
      setQuery("");
      setGrouped({});
    }
  }, [location.pathname]);

  // ❌ Close dropdown
  useEffect(() => {
    function close(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setGrouped({});
      }
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-green-500 shadow">
  <div className="px-3 py-2">

    {/* ===== Desktop / Dashboard: single row ===== */}
    <div className="hidden md:flex items-center gap-2">
      {/* Logo */}
      <Link to="/" className="flex-shrink-0">
        <img src={agroLogo} alt="AgroStar" className="h-9" />
      </Link>

      {/* Searchbar */}
      <div className="flex-1 min-w-0">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(`/search?q=${query}`);
              setGrouped({});
            }
          }}
          placeholder="Search seeds, fertilizer, pesticide..."
          className="w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-200 bg-green-100 bg-opacity-50"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={onMenuClick}
          className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
        >
          Category
        </button>
        <Link
          to="/cart"
          className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
        >
          🛒 Cart
        </Link>
        <Link
          to="/login"
          className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
        >
          Login
        </Link>
      </div>
    </div>

    {/* ===== Mobile: Logo + Buttons top row, Searchbar below ===== */}
    <div className="flex flex-col md:hidden gap-2">
      {/* Top row: Logo + Buttons */}
      <div className="flex items-center justify-between">
        <Link to="/" className="flex-shrink-0">
          <img src={agroLogo} alt="AgroStar" className="h-9" />
        </Link>
        <div className="flex gap-2">
          <button
            onClick={onMenuClick}
            className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
          >
            ☰
          </button>
          <Link
            to="/cart"
            className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
          >
            🛒
          </Link>
          <Link
            to="/login"
            className="bg-green-400 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium"
          >
            👤
          </Link>
        </div>
      </div>

      {/* Second row: Searchbar full width */}
      <div className="w-full">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(`/search?q=${query}`);
              setGrouped({});
            }
          }}
          placeholder="Search seeds, fertilizer, pesticide..."
          className="w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-200 bg-green-50 bg-opacity-50"
        />
      </div>
    </div>

    {/* ===== Search suggestions dropdown (both Desktop + Mobile) ===== */}
    {query && Object.keys(grouped).length > 0 && (
      <div
        ref={boxRef}
        className="absolute w-full md:w-auto bg-white border shadow-lg rounded-md mt-1 z-50 p-3"
      >
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="mb-3">
            <p className="font-semibold text-gray-600 capitalize">{cat.replace("-", " ")}</p>
            {items.slice(0, 5).map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/product/${p.id}`)}
                className="flex justify-between py-1 cursor-pointer hover:bg-gray-100 rounded px-1"
              >
                <span className="text-sm">{p.name}</span>
                <span className="text-green-700 font-semibold">₹{p.price}</span>
              </div>
            ))}
          </div>
        ))}
        <button
          onClick={() => navigate(`/search?q=${query}`)}
          className="w-full mt-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md text-sm"
        >
          View all results for “{query}”
        </button>
      </div>
    )}

  </div>
</header>

  );
}
