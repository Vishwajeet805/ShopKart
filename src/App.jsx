import React, { useState, useCallback } from "react";
import { CartProvider } from "./context/CartContext";
import { Navbar } from "./components/Navbar";
import { ProductList } from "./components/ProductList";
import { ProductDetail } from "./components/ProductDetail";
import { CartDrawer } from "./components/CartDrawer";

/* =====================================================================
   ShopKart — Mid-level React e-commerce
   STATE MANAGEMENT: useContext + useReducer  (NO Redux)
   See src/context/CartContext.jsx for the cart logic.
   ===================================================================== */

export default function App() {
  // Simple view-switching (use React Router in the real project)
  const [view, setView] = useState({ page: "list", product: null });
  const [cartOpen, setCartOpen] = useState(false);

  const openProduct = useCallback((p) => {
    setView({ page: "detail", product: p });
    window.scrollTo(0, 0);
  }, []);
  const goHome = useCallback(() => setView({ page: "list", product: null }), []);

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        <Navbar onCartClick={() => setCartOpen(true)} onLogo={goHome} />

        {view.page === "list" ? (
          <ProductList onOpen={openProduct} />
        ) : (
          <ProductDetail p={view.product} onBack={goHome} />
        )}

        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

        <footer className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
          ShopKart · Built with React + useContext + useReducer (no Redux) · Demo
        </footer>
      </div>
    </CartProvider>
  );
}
