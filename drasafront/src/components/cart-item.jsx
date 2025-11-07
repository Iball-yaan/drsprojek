import React, { useState } from "react";

export function formatIDR(n) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function CartItem({ name, price, thumbnail = "/food-bowl.jpg", initialQty = 5, onQtyChange, onRemove }) {
  const [qty, setQty] = useState(initialQty);
  const subtotal = qty * price;

  function update(q) {
    const next = Math.max(0, q);
    setQty(next);
    onQtyChange?.(next);
  }

  return (
    <div className="rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="h-16 w-16 rounded-lg overflow-hidden border shrink-0">
          <img src={thumbnail || "/placeholder.svg"} alt={`${name} thumbnail`} width={64} height={64} className="h-full w-full object-cover" />
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div className="font-semibold">{name}</div>
            <button className="text-xs font-semibold rounded-full px-2 py-0.5 bg-red-100 text-red-600 border border-red-200" onClick={onRemove} aria-label="Remove item">
              X
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => update(qty - 1)} className="h-8 w-8 rounded-full border inline-flex items-center justify-center" aria-label="Kurangi">
                {"−"}
              </button>
              <div className="text-sm font-medium">{qty}</div>
              <button onClick={() => update(qty + 1)} className="h-8 w-8 rounded-full border inline-flex items-center justify-center" aria-label="Tambah">
                {"+"}
              </button>
            </div>

            <div className="text-right">
              <div className="text-sm text-muted-foreground">{formatIDR(price)}</div>
              <div className="text-sm font-semibold">
                {"Sub Total "}
                <span className="text-primary">{formatIDR(subtotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
