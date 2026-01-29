import { useState } from "react";
import ToggleSwitch from "../components/ToggleSwitch";

const Settings = () => {
  const [emailNotif, setEmailNotif] = useState(true);
  const [darkMode, setDarkMode] = useState(false);


  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@example.com");

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-8">

      <h1 className="text-3xl font-bold text-gray-900">
        Settings
      </h1>

  
      <div className="bg-white rounded-2xl p-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Admin Profile</h2>

        {isEditing ? (
          <div className="space-y-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg"
              placeholder="Name"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg"
              placeholder="Email"
            />

            <button
              onClick={() => setIsEditing(false)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-gray-700">
            <p><b>Name:</b> {name}</p>
            <p><b>Email:</b> {email}</p>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-2 text-indigo-600 font-medium"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow space-y-4">
        <h2 className="text-lg font-semibold">Platform Settings</h2>

        <div className="flex justify-between items-center">
          <span>Email Notifications</span>
          <ToggleSwitch
            enabled={emailNotif}
            onChange={() => setEmailNotif(!emailNotif)}
          />
        </div>

        <div className="flex justify-between items-center">
          <span>Dark Mode</span>
          <ToggleSwitch
            enabled={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl  p-6 shadow space-y-3">
        <h2 className="text-lg font-semibold">Security</h2>
        <div className="flex gap-2 justify-between">
        <button className="text-indigo-600 font-medium">
          Change Password
        </button>
        <button className="text-red-600 font-medium">
          Logout
        </button>
        </div>
      </div>

    </div>
  );
};

export default Settings;
