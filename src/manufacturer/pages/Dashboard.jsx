import KpiCard from "../components/KpiCard";
import SalesChart from "../components/SalesChart";

const Dashboard = () => {
  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        <KpiCard
          title="Total Products"
          value="48"
          color="border-emerald-500"
        />

        <KpiCard
          title="Approved Products"
          value="32"
          color="border-green-500"
        />

        <KpiCard
          title="Pending Approval"
          value="10"
          color="border-yellow-500"
        />

        <KpiCard
          title="Total Orders"
          value="126"
          color="border-blue-500"
        />

        <KpiCard
          title="Revenue (This Month)"
          value="₹1,24,000"
          color="border-purple-500"
        />

      </div>

     
      <div className="bg-white rounded-2xl p-6 shadow">
        <h2 className="text-2xl font-bold p-4">Product Sale:</h2>
        <SalesChart />
        </div>
      

    </div>
  );
};

export default Dashboard;
