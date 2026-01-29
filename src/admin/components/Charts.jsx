import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const monthlyData = [
  { month: "Jan", farmers: 40, manufacturers: 8 },
  { month: "Feb", farmers: 45, manufacturers: 9 },
  { month: "Mar", farmers: 48, manufacturers: 10 },
  { month: "Apr", farmers: 52, manufacturers: 11 },
  { month: "May", farmers: 56, manufacturers: 12 },
];

const yearlyData = [
  { month: "2021", farmers: 20, manufacturers: 5 },
  { month: "2022", farmers: 35, manufacturers: 7 },
  { month: "2023", farmers: 45, manufacturers: 9 },
  { month: "2024", farmers: 56, manufacturers: 12 },
];

const Charts = () => {
  const [view, setView] = useState("monthly");

  const data = view === "monthly" ? monthlyData : yearlyData;

  return (
    <>
      {/* Toggle */}
      <div className="flex justify-end gap-2 mt-4 mb-6">
        <button
          onClick={() => setView("monthly")}
          className={`px-4 py-1 rounded-lg text-sm font-medium transition ${
            view === "monthly"
              ? "bg-emerald-600 text-white"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          Monthly
        </button>

        <button
          onClick={() => setView("yearly")}
          className={`px-4 py-1 rounded-lg text-sm font-medium transition ${
            view === "yearly"
              ? "bg-emerald-600 text-white"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          Yearly
        </button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Farmers Chart */}
        <div className="bg-white p-6 rounded-2xl shadow ring-1 ring-gray-200">
          <h2 className="text-lg font-semibold mb-4">
            {view === "monthly" ? "Monthly" : "Yearly"} Farmer Growth
          </h2>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="farmerFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="farmers"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#farmerFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Manufacturers Chart */}
        <div className="bg-white p-6 rounded-2xl shadow ring-1 ring-gray-200">
          <h2 className="text-lg font-semibold mb-4">
            {view === "monthly" ? "Monthly" : "Yearly"} Manufacturer Growth
          </h2>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="manuFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="manufacturers"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="url(#manuFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Charts;
