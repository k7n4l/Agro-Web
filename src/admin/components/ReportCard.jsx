const ReportCard = ({ title, value, color, trend }) => {
  const isPositive = trend >= 0;

  const colors = {
    blue: "bg-blue-50 text-blue-700 ring-blue-200",
    green: "bg-green-50 text-green-700 ring-green-200",
    red: "bg-red-50 text-red-700 ring-red-200",
    slate: "bg-slate-50 text-slate-700 ring-slate-200",
    purple: "bg-purple-50 text-purple-700 ring-purple-200",
  };

  return (
    <div
      className={`relative rounded-2xl p-5 ring-1 shadow-sm hover:shadow-md transition ${colors[color]}`}
    >
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="text-4xl font-bold mt-1">{value}</h2>

      {/* Trend */}
      <div className="mt-3 flex items-center gap-1 text-sm">
        <span
          className={`font-semibold ${
            isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isPositive ? "▲" : "▼"} {Math.abs(trend)}%
        </span>
        <span className="text-gray-500">vs last month</span>
      </div>

      {/* Accent bar */}
      <div
        className={`absolute bottom-0 left-0 h-1 w-full rounded-b-2xl ${
          colors[color].split(" ")[0]
        }`}
      />
    </div>
  );
};

export default ReportCard;
