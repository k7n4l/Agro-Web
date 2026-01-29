import { FaIndustry, FaUsers, FaShoppingCart, FaRupeeSign } from "react-icons/fa";
import DashboardCard from "../components/DashboardCard";

function AdminDashboard() {
  return (
   <div>
      <h1 className="text-2xl font-bold mb-6">Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard title="Manufacturers" value="24"  icon={<FaIndustry />} />
        <DashboardCard title="Farmers" value="310"icon={<FaUsers />}/>
        <DashboardCard title="Orders" value="1,240" icon={<FaShoppingCart />}/>
        <DashboardCard title="Revenue" value="₹12,50,000"icon={<FaRupeeSign />}/>
      </div>
    </div>
  );
}

export default AdminDashboard;
