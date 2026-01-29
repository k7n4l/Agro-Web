import { useState } from "react";
import ManufacturerCard from "../components/ManufacturerCard.jsx";
import AddManufacturerModal from "../components/AddManufacturerModal.jsx";

const Manufacturer = () => {
  const [showModal, setShowModal] = useState(false);
  const [approvedProducts, setApprovedProducts] = useState([]);

  const [manufacturers, setManufacturers] = useState([
    {
      id: 1,
      companyName: "GreenGrow Pvt Ltd",
      ownerPhone: "9123456780",
      managerPhone: "9988776655",
      email: "contact@greengrow.com",
      products: ["Fertilizer", "Seeds"],
      status: "Active",
    },
    {
      id: 2,
      companyName: "AgroSeed Pvt Ltd",
      ownerPhone: "9876543210",
      managerPhone: "9001122334",
      email: "info@agroseed.com",
      products: ["Seeds"],
      status: "Blocked",
    },
  ]);

  const handleManufacturer = (newManufacturer) => {
    setManufacturers((prev) => [...prev, newManufacturer]);
  };

  const handleToggleStatus = (id) => {
    setManufacturers((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "Active" ? "Blocked" : "Active" }
          : m
      )
    );
  };

  const [search, setSearch] = useState("");

  const filteredManufacturers = manufacturers.filter(
    (m) =>
      m.companyName.toLowerCase().includes(search.toLowerCase()) ||
      m.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Manufacturers</h1>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search Manufacturer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
          <button
            onClick={() => setShowModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-5 py-2 rounded-lg shadow transition-all duration-200"
          >
            + Add Manufacturer
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredManufacturers.map((m) => (
          <ManufacturerCard
            key={m.id}
            data={m}
            onToggleStatus={handleToggleStatus}
            approvedProducts={approvedProducts}
            className="hover:shadow-xl transition-transform transform hover:-translate-y-1"
          />
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <AddManufacturerModal
          onClose={() => setShowModal(false)}
          onAdd={handleManufacturer}
        />
      )}
    </div>
  );
};

export default Manufacturer;
