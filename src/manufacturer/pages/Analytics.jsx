import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 4600 },
  { month: "Jun", revenue: 600 },
  { month: "Jul", revenue: 3600 },
  { month: "Aug", revenue: 4600 },
  { month: "Sep", revenue: 5600 },
  { month: "Oct", revenue: 6600 },
  { month: "Nov", revenue: 9600 },
  { month: "Dec", revenue: 14600 },
];

const Analytics = () => {
  return (
    <div className="p-6 space-y-8">

      <h1 className="text-3xl font-bold text-gray-800">
        Analytics & Reports
      </h1>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Products Sold</p>
          <h2 className="text-2xl font-bold">128</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Pending Orders</p>
          <h2 className="text-2xl font-bold">12</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Completed Orders</p>
          <h2 className="text-2xl font-bold">116</h2>
        </div>

        <div className="bg-emerald-600 text-white p-5 rounded-xl shadow">
          <p className="text-sm opacity-80">Total Revenue</p>
          <h2 className="text-2xl font-bold">₹67,000</h2>
        </div>

      </div>

      {/* SALES CHART */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-lg font-semibold mb-4">
          Monthly Revenue
        </h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                strokeWidth={3}
                stroke="#10b981"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PRODUCT PERFORMANCE */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-lg font-semibold mb-4">
          Product Performance
        </h2>

        <table className="w-full text-sm">
          <thead className="text-left text-gray-500">
            <tr>
              <th className="py-2">Product</th>
              <th>Units Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="py-2">Organic Wheat</td>
              <td>45</td>
              <td>₹22,500</td>
            </tr>
            <tr className="border-t">
              <td className="py-2">Fresh Rice</td>
              <td>38</td>
              <td>₹19,000</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Analytics;
