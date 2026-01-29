import React from 'react'
import { useNavigate } from 'react-router-dom';

const ManufacturerCard = ({ data, onToggleStatus , approvedProducts}) => {
   const navigate=useNavigate();
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold">{data.companyName}</h2>

      <p className="mt-2">
        Status:{" "}
        <span
          className={
            data.status === "Active"
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {data.status}
        </span>
      </p>

      <div className="flex justify-between mt-4">
        <button
          onClick={() =>
            navigate("/admin/manufacturer-details", { state: { manufacturer: data ,approvedProducts: approvedProducts ,} })
          }
          className="px-3 py-1 bg-blue-100 text-black rounded"
        >
          Info
        </button>

        <button
          onClick={() => onToggleStatus(data.id)}
          className={`px-3 py-1 rounded ${
            data.status === "Active"
              ? "bg-red-600 text-white"
              : "bg-green-600 text-white"
          }`}
        >
          {data.status === "Active" ? "Block" : "Activate"}
        </button>
      </div>
    </div>
  );
};


export default ManufacturerCard
