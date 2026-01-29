// src/App.jsx
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import SearchResults from "./pages/SearchResults";
import Login from "./pages/Login";
import AdminRoutes from "./admin/AdminRoutes";
import ManufacturerRoutes from "./manufacturer/ManufacturerRoutes";

import Header from "./components/Header";
import SideMenu from "./components/SideMenu";
import Footer from "./components/Footer";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* HEADER (GLOBAL) */}
      <Header onMenuClick={() => setMenuOpen(true)} />

      {/* SIDE MENU (GLOBAL) */}
      {menuOpen && <SideMenu onClose={() => setMenuOpen(false)} />}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/manufacturer/*" element={<ManufacturerRoutes />} />
      </Routes>

      {/* FOOTER (GLOBAL) */}
      <Footer />
    </>
  );
}
