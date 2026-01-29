import { Routes, Route } from "react-router-dom";
import ManufacturerLayout from "./layout/ManufacturerLayout";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Product";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

const ManufacturerRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ManufacturerLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default ManufacturerRoutes;
