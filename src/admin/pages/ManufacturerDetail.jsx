import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ManufacturerDetail = ({}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { manufacturer,  approvedProducts = [] } = location.state || {};

  const manufacturerProducts = approvedProducts.filter(
  (p) => p.manufacturer === manufacturer.companyName
);


  if (!manufacturer)
    return <p className="p-6 text-slate-500">No Manufacturer selected.</p>;

  const [status, setStatus] = useState(manufacturer.status);

  const toggleStatus = () => {
    setStatus((prev) => (prev === "Active" ? "Blocked" : "Active"));
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900 transition"
      >
        ← Back to Manufacturers
      </button>

      {/* Card */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {manufacturer.companyName}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manufacturer Profile
            </p>
          </div>

          {/* Status + Action */}
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 text-sm rounded-full font-medium ${
                status === "Active"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {status}
            </span>

            <button
              onClick={toggleStatus}
              className={`px-4 py-1.5 text-sm rounded-lg border transition ${
                status === "Active"
                  ? "border-red-300 text-red-600 hover:bg-red-50"
                  : "border-emerald-300 text-emerald-600 hover:bg-emerald-50"
              }`}
            >
              {status === "Active" ? "Block" : "Activate"}
            </button>
          </div>
        </div>

        {/* Divider */}
        <hr className="mb-6" />

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Info label="Owner Mobile" value={manufacturer.ownerPhone} />
          <Info label="Manager Mobile" value={manufacturer.managerPhone} />
          <Info label="Email" value={manufacturer.email} />
        </div>

        {/* Products */}
        <div>
          <p className="text-sm font-medium text-slate-600 mb-3">
            Products Listed
          </p>

          <div className="flex flex-wrap gap-2">
            {manufacturer.products.map((product, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
              >
                {product}
              </span>
            ))}
          </div>
        </div>
      </div>
      {manufacturerProducts.length > 0 ? (
  <div className="mt-8">
    <h2 className="text-lg font-semibold mb-3 text-gray-800">
      Approved Products
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {manufacturerProducts.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg p-4 bg-gray-50"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-32 object-cover rounded mb-2"
          />

          <p className="font-medium">{product.name}</p>
          <span className="inline-block mt-1 text-xs px-2 py-1 rounded bg-green-100 text-green-700">
            Approved
          </span>
        </div>
      ))}
    </div>
  </div>
) : (
  <p className="mt-6 text-sm text-gray-500">
    No approved products for this manufacturer.
  </p>
)}

    </div>
  );
};

/* Reusable info row */
const Info = ({ label, value }) => (
  <div>
    <p className="text-xs text-slate-500 mb-1">{label}</p>
    <p className="font-medium text-slate-800">{value}</p>
  </div>
);

export default ManufacturerDetail;
