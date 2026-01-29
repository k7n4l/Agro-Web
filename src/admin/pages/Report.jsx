import ReportCard from "../components/ReportCard";
import Charts from "../components/Charts";
import RevenueChart from "../components/RevenueChart";

const Report = () => {
  const reportData = {
    totalManufacturers: 12,
    activeManufacturers: 8,
    blockedManufacturers: 4,
    totalFarmers: 56,
    pendingProducts: 9,
  };

  const exportCSV = () => {
    const rows = [
      ["Metric", "Value"],
      ["Total Manufacturers", 12],
      ["Active Manufacturers", 8],
      ["Blocked Manufacturers", 4],
      ["Total Farmers", 56],
      ["Pending Products", 9],
    ];

    const csvContent = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "report.csv";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8 space-y-10">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Reports & Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Overview of platform performance
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-indigo-600 text-white
                     px-5 py-2.5 rounded-xl shadow-md
                     hover:bg-indigo-700 hover:shadow-lg
                     transition-all duration-200"
        >
          Export CSV
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <ReportCard title="Total Manufacturers" value={reportData.totalManufacturers} color="blue" trend={12} />
        <ReportCard title="Active Manufacturers" value={reportData.activeManufacturers} color="green" trend={8} />
        <ReportCard title="Blocked Manufacturers" value={reportData.blockedManufacturers} color="red" trend={-4} />
        <ReportCard title="Total Farmers" value={reportData.totalFarmers} color="slate" trend={10} />
        <ReportCard title="Pending Products" value={reportData.pendingProducts} color="purple" trend={-10} />
      </div>

      {/* Charts Section */}
      <div className="bg-white rounded-2xl shadow-md p-6 ring-1 ring-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Growth Analysis
        </h2>
        <Charts />
      </div>

      {/* Revenue Section */}
      <div className="bg-white rounded-2xl shadow-md p-6 ring-1 ring-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Revenue Comparison
        </h2>
        <RevenueChart />
      </div>

    </div>
  );
};

export default Report;
