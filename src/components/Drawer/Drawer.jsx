import React from "react";

export default function Drawer({ isOpen, onClose, children }) {
  return (
    <div className={`fixed top-0 right-0 h-full w-full bg-black/50 z-50 transition-all ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
      <div className="bg-white h-full w-4/5 md:w-2/3 p-4 overflow-auto relative">
        <button className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white rounded" onClick={onClose}>
          Close
        </button>
        {children}
      </div>
    </div>
  );
}
