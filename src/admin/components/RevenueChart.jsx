import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const revenueData = [
  {
    month: "Last Month",
    revenue: 420000,
  },
  {
    month: "This Month",
    revenue: 510000,
  },
];

const RevenueChart = () => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow ring-1 ring-gray-200 mt-10">
      <h2 className="text-xl font-semibold text-gray-800 mb-1">
        Revenue Comparison
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Last Month vs This Month
      </p>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value) => `₹ ${value.toLocaleString()}`}
            />

            <Bar
              dataKey="revenue"
              radius={[10, 10, 0, 0]}
              fill="#10b981"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="mt-4 flex justify-between text-sm text-gray-600">
        <span>Last Month: ₹4,20,000</span>
        <span className="font-semibold text-emerald-600">
          +₹90,000 ↑
        </span>
      </div>
    </div>
  );
};

export default RevenueChart;
