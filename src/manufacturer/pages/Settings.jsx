import { useState } from "react";

const Settings = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "GreenFarm Pvt Ltd",
    email: "greenfarm@example.com",
    phone: "9876543210",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // later → API call
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Settings</h1>

      {/* PROFILE SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <h2 className="text-lg font-semibold">Manufacturer Profile</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500">Company Name</label>
            <input
              name="name"
              value={profile.name}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Email</label>
            <input
              name="email"
              value={profile.email}
              disabled
              className="w-full mt-1 p-2 border rounded-lg bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Phone</label>
            <input
              name="phone"
              value={profile.phone}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg disabled:bg-gray-100"
            />
          </div>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSave}
              className="px-4 py-2 mt-4 bg-emerald-600 text-white rounded-lg"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 mt-4 py-2 bg-gray-200 rounded-lg"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* SECURITY */}
      <div className="bg-white p-6 rounded-2xl shadow border space-y-4">
        <h2 className="text-lg font-semibold">Security</h2>
        <div className="flex justify-between">
          <button className="text-emerald-600 font-medium">
            Change Password
          </button>

          <button className="text-red-600 font-medium">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
