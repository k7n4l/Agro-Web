const KpiCard = ({ title, value, color }) => {
  return (
    <div className={`rounded-2xl p-6 shadow bg-white border-l-4 ${color}`}>
      <p className="text-sm text-gray-500 mb-1">
        {title}
      </p>
      <h3 className="text-2xl font-bold text-gray-800">
        {value}
      </h3>
    </div>
  );
};

export default KpiCard;
