import React, { useState } from "react";
import { ShoppingCart, Plus, Minus, Trash2, X, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { GRADIENT, inr } from "../data/products";

export function CartDrawer({ open, onClose }) {
  const { items, increase, decrease, remove, clear, total, count } = useCart();
  const [placed, setPlaced] = useState(false);

  const checkout = () => {
    setPlaced(true);
    setTimeout(() => {
      clear();
      setPlaced(false);
      onClose();
    }, 1600);
  };

  return (
    <>
      {/* overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      {/* drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200">
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
            <ShoppingCart size={20} /> Your Cart {count > 0 && <span className="text-emerald-600">({count})</span>}
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <X size={20} />
          </button>
        </div>

        {placed ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-6">
            <CheckCircle2 size={56} className="text-emerald-600" />
            <p className="font-extrabold text-xl text-slate-900">Order placed! 🎉</p>
            <p className="text-slate-500 text-sm">Your order has been confirmed successfully.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-400">
            <ShoppingCart size={48} />
            <p className="font-semibold">Your cart is empty</p>
            <p className="text-sm">Add some products!</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 items-center border border-slate-100 rounded-2xl p-2.5">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${GRADIENT[i.category]} grid place-items-center text-3xl shrink-0`}>
                    {i.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{i.title}</p>
                    <p className="text-slate-900 font-bold">{inr(i.price)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button onClick={() => decrease(i.id)} className="w-7 h-7 grid place-items-center rounded-lg border border-slate-200 hover:bg-slate-100">
                        <Minus size={14} />
                      </button>
                      <span className="font-bold w-6 text-center">{i.qty}</span>
                      <button onClick={() => increase(i.id)} className="w-7 h-7 grid place-items-center rounded-lg border border-slate-200 hover:bg-slate-100">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => remove(i.id)} className="p-2 text-slate-400 hover:text-rose-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 px-5 py-4 space-y-3">
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{inr(total)}</span>
              </div>
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Shipping</span>
                <span className="font-semibold text-emerald-600">FREE</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-slate-900">
                <span>Total</span>
                <span>{inr(total)}</span>
              </div>
              <button
                onClick={checkout}
                className="w-full bg-slate-900 hover:bg-black active:scale-95 text-white font-bold py-3 rounded-xl transition"
              >
                Checkout · {inr(total)}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
