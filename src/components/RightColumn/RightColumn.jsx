import React from "react";

export default function RightColumn() {
  return (
    <aside className="w-64 bg-gray-200 p-4 overflow-auto">
      <section className="mb-6">
        <h2 className="font-bold text-lg mb-2">Ads</h2>
        <div className="bg-white p-2 rounded shadow mb-2">Ad 1</div>
        <div className="bg-white p-2 rounded shadow mb-2">Ad 2</div>
        <div className="bg-white p-2 rounded shadow">Ad 3</div>
      </section>

      <section>
        <h2 className="font-bold text-lg mb-2">Recent News</h2>
        <div className="bg-white p-2 rounded shadow mb-2">News 1</div>
        <div className="bg-white p-2 rounded shadow mb-2">News 2</div>
        <div className="bg-white p-2 rounded shadow">News 3</div>
      </section>
    </aside>
  );
}
