import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { ProductCard } from "./ProductCard";

export function ProductList({ onOpen }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("default");

  // useMemo → filtered + sorted list (recomputes only when deps change)
  const list = useMemo(() => {
    let r = PRODUCTS.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        p.title.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [query, cat, sort]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Hero strip */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-7 sm:p-9 mb-7">
        <p className="text-emerald-100 text-sm font-semibold tracking-wide">FRESH DROPS · FREE SHIPPING</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Everything you need, all in one place 🛍️</h1>
        <p className="text-emerald-50/90 mt-1 text-sm sm:text-base">Electronics, fashion, accessories and much more — at the best prices.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full h-11 pl-10 pr-3 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-slate-800"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-11 px-3 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none text-slate-700 font-medium bg-white"
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition ${
              cat === c
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {list.length === 0 ? (
        <div className="text-center py-20 text-slate-400 font-medium">
          😕 No products found — try changing the search or filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  );
}
