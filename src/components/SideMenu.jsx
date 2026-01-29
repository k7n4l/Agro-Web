import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SideMenu({ onClose }) {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  const [activeItem, setActiveItem] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Outside click to close menu
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
        setOpenDropdown(null);
        setActiveItem(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  // Navigation handler
  const handleNavigate = (subcategory) => {
    navigate(`/products/${subcategory}`);
    onClose();
    setOpenDropdown(null);
    setActiveItem(null);
  };

  return (
    <div className="absolute top-[70px] right-4 z-50">
      <div
        ref={menuRef}
        className="w-72 max-h-[80vh] bg-green-50 shadow-xl rounded-lg p-4 overflow-y-auto"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-green-900">Category</h2>
          <button
            onClick={onClose}
            className="text-xl text-green-900 hover:text-green-700"
          >
            ✕
          </button>
        </div>

        {/* MENU ITEMS */}
        <MenuItem
          title="Seeds"
          open={openDropdown === "seeds"}
          onClick={() =>
            setOpenDropdown(openDropdown === "seeds" ? null : "seeds")
          }
          active={activeItem === "Seeds"}
          setActive={() => setActiveItem("Seeds")}
        >
          <SubItem onClick={() => handleNavigate("tomato-seeds")}>
            Tomato Seeds
          </SubItem>
          <SubItem onClick={() => handleNavigate("bhindi-seeds")}>
            Bhindi Seeds
          </SubItem>
          <SubItem onClick={() => handleNavigate("chilli-seeds")}>
            Chilli Seeds
          </SubItem>
          <SubItem onClick={() => handleNavigate("flower-seeds")}>
            Flower Seeds
          </SubItem>
        </MenuItem>

        <MenuItem
          title="Crop Nutrition"
          open={openDropdown === "nutrition"}
          onClick={() =>
            setOpenDropdown(openDropdown === "nutrition" ? null : "nutrition")
          }
          active={activeItem === "Crop Nutrition"}
          setActive={() => setActiveItem("Crop Nutrition")}
        >
          <SubItem onClick={() => handleNavigate("fertilizers")}>
            Fertilizers
          </SubItem>
          <SubItem onClick={() => handleNavigate("bio-fertilizers")}>
            Bio Fertilizers
          </SubItem>
          <SubItem onClick={() => handleNavigate("biostimulants")}>
            Biostimulants
          </SubItem>
        </MenuItem>

        <MenuItem
          title="Tools & Equipment"
          open={openDropdown === "tools"}
          onClick={() =>
            setOpenDropdown(openDropdown === "tools" ? null : "tools")
          }
          active={activeItem === "Tools & Equipment"}
          setActive={() => setActiveItem("Tools & Equipment")}
        >
          <SubItem onClick={() => handleNavigate("sprayers")}>
            Sprayers & Pumps
          </SubItem>
          <SubItem onClick={() => handleNavigate("garden-tools")}>
            Garden Tools
          </SubItem>
          <SubItem onClick={() => handleNavigate("harvesters")}>
            Harvesters
          </SubItem>
        </MenuItem>

        {/* SIMPLE ITEMS */}
        <SimpleItem
          onClick={() => handleNavigate("plants")}
          active={activeItem === "Plants"}
          setActive={() => setActiveItem("Plants")}
        >
          Plants
        </SimpleItem>

        <SimpleItem
          onClick={() => handleNavigate("animal-feed")}
          active={activeItem === "Animal Feed & Care"}
          setActive={() => setActiveItem("Animal Feed & Care")}
        >
          Animal Feed & Care
        </SimpleItem>
      </div>
    </div>
  );
}

/* ---------- SUB COMPONENTS ---------- */

function MenuItem({ title, open, onClick, children, active, setActive }) {
  return (
    <div className="mb-2">
      <div
        onClick={() => {
          onClick();
          setActive();
        }}
        className={`flex justify-between items-center cursor-pointer py-2 px-2 rounded transition-colors duration-200
          ${active ? "bg-green-100 text-green-900 font-semibold" : "text-green-800 hover:bg-green-100 hover:text-green-700"}
        `}
      >
        {title}
        <span>{open ? "⌄" : "›"}</span>
      </div>

      {open && <div className="ml-4 border-l border-green-200 pl-3">{children}</div>}
    </div>
  );
}

function SubItem({ children, onClick }) {
  return (
    <div
      onClick={onClick}
      className="py-2 cursor-pointer text-green-700 hover:text-green-900 transition-colors duration-200"
    >
      {children}
    </div>
  );
}

function SimpleItem({ children, onClick, active, setActive }) {
  return (
    <div
      onClick={() => {
        onClick();
        setActive();
      }}
      className={`py-2 px-2 rounded cursor-pointer transition-colors duration-200
        ${active ? "bg-green-100 text-green-900 font-semibold" : "text-green-800 hover:bg-green-100 hover:text-green-700"}
      `}
    >
      {children}
    </div>
  );
}
