import { useState, useEffect } from "react";

const AddFarmerModal = ({ onClose, onAdd, group }) => {
  const [groupName, setGroupName] = useState("");
  const [village, setVillage] = useState("");
  const [status, setStatus] = useState("Active");
  const [farmers, setFarmers] = useState([]);

  // Prefill data if editing
  useEffect(() => {
    if (group) {
      setGroupName(group.groupName);
      setVillage(group.village);
      setStatus(group.status);
      setFarmers(
        group.farmers.length
          ? group.farmers
          : [
              { name: "", land: "", city: "", saatBaara: "" },
              { name: "", land: "", city: "", saatBaara: "" },
              { name: "", land: "", city: "", saatBaara: "" },
            ]
      );
    } else {
      setFarmers([
        { name: "", land: "", city: "", saatBaara: "" },
        { name: "", land: "", city: "", saatBaara: "" },
        { name: "", land: "", city: "", saatBaara: "" },
      ]);
    }
  }, [group]);

  const handleFarmerChange = (index, field, value) => {
    const updated = [...farmers];
    updated[index][field] = value;
    setFarmers(updated);
  };

  const handleSubmit = () => {
    if (!groupName || !village) {
      alert("Group name and village are required");
      return;
    }

    const validFarmers = farmers.filter((f) => f.name && f.land);
    if (validFarmers.length < 3) {
      alert("Minimum 3 farmers required");
      return;
    }

    const newGroup = {
      id: group ? group.id : Date.now(),
      groupName,
      village,
      farmers: validFarmers,
      status,
    };

    onAdd(newGroup);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-bold mb-4">
          {group ? "Edit Farmer Group" : "Add Farmer Group"}
        </h2>

        <input
          type="text"
          placeholder="Group Name"
          className="w-full border p-2 mb-3 rounded"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Village"
          className="w-full border p-2 mb-4 rounded"
          value={village}
          onChange={(e) => setVillage(e.target.value)}
        />

        <h3 className="font-semibold mb-2">Farmers (Min 3)</h3>
        {farmers.map((farmer, index) => (
          <div key={index} className="border p-3 mb-3 rounded">
            <p className="font-medium mb-2">Farmer {index + 1}</p>

            <input
              type="text"
              placeholder="Farmer Name"
              className="w-full border p-2 mb-2 rounded"
              value={farmer.name}
              onChange={(e) =>
                handleFarmerChange(index, "name", e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Land (Acres)"
              className="w-full border p-2 mb-2 rounded"
              value={farmer.land}
              onChange={(e) =>
                handleFarmerChange(index, "land", e.target.value)
              }
            />

            <input
              type="text"
              placeholder="City / Village"
              className="w-full border p-2 mb-2 rounded"
              value={farmer.city}
              onChange={(e) =>
                handleFarmerChange(index, "city", e.target.value)
              }
            />

            <input
  type="file"
  accept=".pdf,image/*"
  className="w-full border p-2 rounded mb-2"
  onChange={(e) => {
    const file = e.target.files[0];
    handleFarmerChange(index, "saatBaara", file);
  }}
/>
          </div>
        ))}

        <select
          className="w-full border p-2 mb-4 rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Active</option>
          <option>Blocked</option>
        </select>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-700 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddFarmerModal;
