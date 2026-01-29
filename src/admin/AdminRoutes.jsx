import { Routes, Route } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import Manufacturer from "./pages/Manufacturer";
import Farmer from "./pages/Farmer";
import Report from "./pages/Report";
import Setting from "./pages/Setting";
import ManufacturerDetail from "./pages/ManufacturerDetail";
import ProductReview from "./pages/ProductReview";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="manufacturers" element={<Manufacturer />} />
        <Route path="manufacturer-details" element={<ManufacturerDetail />} />
        <Route path="farmer" element={<Farmer />} />
        <Route path="product-review" element={<ProductReview />} />
        <Route path="report" element={<Report />} />
        <Route path="setting" element={<Setting />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
