import React from "react";

function Header({ query, setQuery, onSearch }) {
  return (
    <header className="sticky top-0 z-10 bg-white shadow-sm">
      <div className="max-w-5xl mx-auto p-4 flex gap-4 items-center">
        <h1 className="text-xl font-semibold">Mini Catálogo</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
          className="flex-1"
        >
          <div className="flex">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por título..."
              className="w-full px-3 py-2 border rounded-l-md focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-r-md"
            >
              Buscar
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}

export default Header;
