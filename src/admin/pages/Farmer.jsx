import { useState } from "react";
import FarmerGroupTable from "../components/FarmerTable";
import AddFarmerGroupModal from "../components/AddFarmerModal";

const Farmer = () => {
  const [groups, setGroups] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [viewGroup, setViewGroup] = useState(null);
  const [search, setSearch] = useState("");

  const handleAddGroup = (groupData) => {
    setGroups((prev) => {
      const exists = prev.find((g) => g.id === groupData.id);
      if (exists) {
        return prev.map((g) => (g.id === groupData.id ? groupData : g));
      }
      return [...prev, groupData];
    });
  };

  const handleToggleStatus = (id) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              status: g.status === "Active" ? "Blocked" : "Active",
            }
          : g
      )
    );
  };

  const handleView = (group) => {
    setViewGroup(group);
  };

  const filteredGroups = groups.filter(
    (g) =>
      g.groupName.toLowerCase().includes(search.toLowerCase()) ||
      g.village.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Farmer Group..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded-lg mb-4"
      />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Farmer Groups</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-green-700 text-white px-4 py-2 rounded"
        >
          Add Farmer Group
        </button>
      </div>

      <FarmerGroupTable
        groups={filteredGroups}
        onToggleStatus={handleToggleStatus}
        onEdit={(g) => {
          setEditingGroup(g);
          setShowModal(true);
        }}
        onView={handleView}
      />

      {showModal && (
        <AddFarmerGroupModal
          onClose={() => {
            setShowModal(false);
            setEditingGroup(null);
          }}
          onAdd={handleAddGroup}
          group={editingGroup}
        />
      )}

      {viewGroup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">View Group Details</h2>
            <p>
              <strong>Group Name:</strong> {viewGroup.groupName}
            </p>
            <p>
              <strong>Village:</strong> {viewGroup.village}
            </p>
            <p>
              <strong>Status:</strong> {viewGroup.status}
            </p>
            <h3 className="font-semibold mt-4 mb-2">Farmers:</h3>
            {viewGroup.farmers.map((f, i) => (
              <div key={i} className="border p-2 mb-2 rounded">
                <p>
                  <strong>Name:</strong> {f.name}
                </p>
                <p>
                  <strong>Land:</strong> {f.land} Acres
                </p>
                <p>
                  <strong>City:</strong> {f.city}
                </p>
                <p>
                  <strong>Saat-Baara:</strong>
                  {f.saatBaara ? (
                    f.saatBaara instanceof File ? (
                      <a
                        href={URL.createObjectURL(f.saatBaara)}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        View Document
                      </a>
                    ) : (
                      f.saatBaara
                    )
                  ) : (
                    "Not uploaded"
                  )}
                </p>
              </div>
            ))}
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewGroup(null)}
                className="px-4 py-2 border rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Farmer;
