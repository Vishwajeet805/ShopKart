import React from "react";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Navbar({ onCartClick, onLogo }) {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
        <button onClick={onLogo} className="flex items-center gap-2 font-extrabold text-xl text-slate-900">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-emerald-600 text-white">
            <ShoppingBag size={18} />
          </span>
          Shop<span className="text-emerald-600">Kart</span>
        </button>
        <div className="flex-1" />
        <button
          onClick={onCartClick}
          className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 hover:border-emerald-500 hover:text-emerald-700 font-semibold text-slate-700 transition"
        >
          <ShoppingCart size={18} />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 grid place-items-center rounded-full">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
