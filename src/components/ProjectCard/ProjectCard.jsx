import React from "react";

export default function ProjectCard({ name, description, onClick }) {
  return (
    <div
      className="border p-4 rounded shadow hover:shadow-lg cursor-pointer transition-all"
      onClick={onClick}
    >
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
      <button className="mt-4 px-3 py-1 bg-blue-500 text-white rounded" onClick={onClick}>
        Open Project
      </button>
    </div>
  );
}
