import React from "react";

export default function Sidebar({ projects, onSelectProject, isOpen, toggleSidebar }) {
  return (
    <div
      className={`
        bg-gray-800 text-white flex flex-col
        transition-all
        ${isOpen ? "w-64" : "w-16"}
      `}
      style={{ height: "100vh" }}
    >
      {/* Toggle Button */}
      <button
        className="mb-4 bg-gray-700 px-2 py-1 rounded m-2"
        onClick={toggleSidebar}
      >
        {isOpen ? "Collapse" : "Open"}
      </button>

      {/* Projects List */}
      <div className="flex-1 overflow-y-auto">
        {projects.map((project, idx) => (
          <button
            key={idx}
            className="text-left hover:bg-gray-700 px-2 py-1 rounded transition-colors w-full"
            onClick={() => onSelectProject(project.component)}
          >
            {isOpen ? project.name : project.name[0]} {/* Show first letter when collapsed */}
          </button>
        ))}
      </div>
    </div>
  );
}
