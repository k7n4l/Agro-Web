const FarmerTable = ({ groups, onToggleStatus, onEdit, onView }) => {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Group Name</th>
            <th className="p-3 border">Village</th>
            <th className="p-3 border">Farmers</th>
            <th className="p-3 border">Total Land</th>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {groups.map((g) => {
            const totalLand = g.farmers.reduce(
              (sum, f) => sum + Number(f.land),
              0
            );

            return (
              <tr key={g.id} className="hover:bg-gray-50">
                <td className="p-3 border">{g.groupName}</td>
                <td className="p-3 border">{g.village}</td>
                <td className="p-3 border">{g.farmers.length}</td>
                <td className="p-3 border">{totalLand} Acres</td>

                <td className="p-3 border">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      g.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {g.status}
                  </span>
                </td>

                <td className="p-3 border flex gap-2">
                  <button
                    onClick={() => onToggleStatus(g.id)}
                    className={`px-3 py-1 border rounded text-sm ${
                      g.status === "Active"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {g.status === "Active" ? "Block" : "Activate"}
                  </button>

                  <button
                    onClick={() => onEdit(g)}
                    className="px-3 py-1 border rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onView(g)}
                    className="px-3 py-1 border rounded text-sm bg-blue-100 text-blue-700"
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FarmerTable;
