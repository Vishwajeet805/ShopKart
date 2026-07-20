import React from "react";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ProductImage } from "./ProductImage";
import { Stars } from "./Stars";
import { inr } from "../data/products";

export const ProductCard = React.memo(function ProductCard({ p, onOpen }) {
  const { addToCart } = useCart();
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition">
      <button onClick={() => onOpen(p)} className="block text-left">
        <ProductImage p={p} />
      </button>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">{p.category}</span>
        <button onClick={() => onOpen(p)} className="text-left font-semibold text-slate-800 leading-snug line-clamp-2 hover:text-emerald-700">
          {p.title}
        </button>
        <div className="flex items-center justify-between mt-1">
          <span className="text-lg font-extrabold text-slate-900">{inr(p.price)}</span>
          <Stars value={p.rating} />
        </div>
        <button
          onClick={() => addToCart(p)}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-sm font-semibold py-2.5 rounded-xl transition"
        >
          <Plus size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
});
