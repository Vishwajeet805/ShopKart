import React from "react";
import { GRADIENT } from "../data/products";

export function ProductImage({ p, size = "h-44" }) {
  return (
    <div className={`${size} w-full bg-gradient-to-br ${GRADIENT[p.category]} flex items-center justify-center text-6xl select-none`}>
      <span className="drop-shadow-sm">{p.emoji}</span>
    </div>
  );
}
