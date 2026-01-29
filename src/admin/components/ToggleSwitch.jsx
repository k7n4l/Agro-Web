const ToggleSwitch = ({ enabled, onChange }) => {
  return (
    <button
      onClick={onChange}
      className={`w-12 h-6 flex items-center rounded-full p-1 transition
        ${enabled ? "bg-indigo-600" : "bg-gray-300"}`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow transform transition
          ${enabled ? "translate-x-6" : ""}`}
      />
    </button>
  );
};

export default ToggleSwitch;
