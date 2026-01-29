import React from 'react'

const DashboardCard = ({title, value, icon}) => {
   

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm flex items-center gap-4 overflow-hidden">
      
      <div className="text-gray-500 text-3xl shrink-0">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm text-gray-500 truncate">{title}</p>
        <h2 className="text-xl font-semibold text-gray-800 wrap-break-words">
          {value}
        </h2>
      </div>

    </div>
  );
};




export default DashboardCard;
