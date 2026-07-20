import React from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ProductImage } from "./ProductImage";
import { Stars } from "./Stars";
import { inr } from "../data/products";

export function ProductDetail({ p, onBack }) {
  const { addToCart } = useCart();
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-semibold mb-5">
        <ArrowLeft size={18} /> Back to products
      </button>
      <div className="grid md:grid-cols-2 gap-6 bg-white border border-slate-200 rounded-3xl overflow-hidden">
        <div className="rounded-2xl overflow-hidden">
          <ProductImage p={p} size="h-72 md:h-full" />
        </div>
        <div className="p-6 flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">{p.category}</span>
          <h2 className="text-2xl font-extrabold text-slate-900">{p.title}</h2>
          <Stars value={p.rating} />
          <div className="text-3xl font-black text-slate-900 mt-1">{inr(p.price)}</div>
          <p className="text-slate-500 leading-relaxed text-sm">
            Premium quality {p.title.toLowerCase()} — durable, stylish and perfect for everyday use.
            7-day easy returns and cash on delivery available.
          </p>
          <button
            onClick={() => addToCart(p)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold py-3 rounded-xl transition"
          >
            <Plus size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
