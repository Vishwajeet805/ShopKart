import React from "react";
import { Star } from "lucide-react";

export function Stars({ value }) {
  return (
    <span className="inline-flex items-center gap-1 text-amber-500 text-xs font-semibold">
      <Star size={13} className="fill-amber-400 stroke-amber-400" />
      {value}
    </span>
  );
}
