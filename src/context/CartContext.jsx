import React, { createContext, useContext, useReducer, useCallback } from "react";

/* =====================================================================
   CART STATE MANAGEMENT: useContext + useReducer  (NO Redux)
   --------------------------------------------------------------------
   - cartReducer(state, action)  -> ADD / INCREASE / DECREASE / REMOVE / CLEAR
   - CartContext + CartProvider  -> provides cart state to the whole app
   - useCart()                   -> lets any component access the cart
   ===================================================================== */

// 1) Reducer — all cart logic in one place (pure function)
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const found = state.items.find((i) => i.id === action.payload.id);
      if (found) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case "INCREASE":
      return { items: state.items.map((i) => (i.id === action.payload ? { ...i, qty: i.qty + 1 } : i)) };
    case "DECREASE":
      return {
        items: state.items
          .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
          .filter((i) => i.qty > 0),
      };
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.payload) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

// 2) Context
const CartContext = createContext(null);

// 3) Provider
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = useCallback((p) => dispatch({ type: "ADD", payload: p }), []);
  const increase = useCallback((id) => dispatch({ type: "INCREASE", payload: id }), []);
  const decrease = useCallback((id) => dispatch({ type: "DECREASE", payload: id }), []);
  const remove = useCallback((id) => dispatch({ type: "REMOVE", payload: id }), []);
  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const count = state.items.reduce((s, i) => s + i.qty, 0);
  const total = state.items.reduce((s, i) => s + i.price * i.qty, 0);

  const value = { items: state.items, addToCart, increase, decrease, remove, clear, count, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// 4) Custom hook
export function useCart() {
  return useContext(CartContext);
}
