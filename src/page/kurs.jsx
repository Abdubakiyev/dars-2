import { useState } from "react";

export default function Categories() {
  const [search, setSearch] = useState("");

  const categories = [
    { id: 1, name: "Backend" },
    { id: 2, name: "Frontend" },
    { id: 3, name: "Foundation" },
    { id: 4, name: "Mobil" },
    { id: 5, name: "IT Matematika" },
    { id: 6, name: "Buxgalteriya" },
  ];

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          iTLive
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-3 py-2 rounded hover:bg-gray-800">
            Asosiy
          </a>
          <div>
            <p className="px-3 py-2 text-gray-400 uppercase text-xs">
              Kurslar
            </p>
            <a
              href="#"
              className="block px-3 py-2 rounded hover:bg-gray-800"
            >
              Barcha Kurslar
            </a>
            <a
              href="#"
              className="block px-3 py-2 rounded bg-blue-600"
            >
              Kategoriyalar
            </a>
          </div>
          <a href="#" className="block px-3 py-2 rounded hover:bg-gray-800">
            Izohlar
          </a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-gray-800">
            Chiqish
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">Kategoriyalar</h1>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Izlash"
              className="border px-3 py-2 rounded"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Qidirish
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border-b">TR</th>
                <th className="p-3 border-b">Kategoriya</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{cat.id}</td>
                  <td className="p-3 border-b">{cat.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <p>(6) Yuklab olish</p>
          <div>
            Rows per page: <b>10</b> | 1-6 of 6
          </div>
        </div>
      </main>
    </div>
  );
}
