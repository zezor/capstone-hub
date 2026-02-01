import React from "react";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow flex justify-between items-center">
      <h1 className="text-2xl font-bold">Capstone Projects Hub</h1>
      <div>
        {/* Placeholder for user profile or controls */}
        <span className="bg-blue-500 px-3 py-1 rounded">User</span>
      </div>
    </header>
  );
}
