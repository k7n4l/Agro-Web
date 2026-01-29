import { Outlet, NavLink } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-200 p-5 shadow-lg">
        <h2 className="text-2xl font-bold mb-8 text-white tracking-wide">
          Admin Panel
        </h2>

        <ul className="space-y-2">
          <li>
            <NavLink to="/admin" end className={navClass}>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/manufacturers" className={navClass}>
              Manufacturers
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/farmer" className={navClass}>
              Farmers
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/product-review" className={navClass}>
              Product Review
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/report" className={navClass}>
              Reports
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/setting" className={navClass}>
              Settings
            </NavLink>
          </li>
        </ul>
      </aside>

      {/* Page Content */}
      <main className="flex-1 p-8 bg-gray-50">
        <Outlet />
      </main>

    </div>
  );
};

const navClass = ({ isActive }) =>
  isActive
    ? "block px-4 py-2 rounded-lg bg-green-600 text-white font-semibold shadow"
    : "block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition";

export default AdminLayout;
