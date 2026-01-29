import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg transition ${
      isActive
        ? "bg-emerald-600 text-white"
        : "text-emerald-100 hover:bg-emerald-600"
    }`;

  return (
    <aside className="w-64 bg-emerald-700 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">
        Manufacturer
      </h2>

      <nav className="space-y-3">
        <NavLink to="/manufacturer/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/manufacturer/products" className={linkClass}>
          Products
        </NavLink>

        <NavLink to="/manufacturer/analytics" className={linkClass}>
          Analytics
        </NavLink>

        <NavLink to="/manufacturer/settings" className={linkClass}>
          Settings
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
