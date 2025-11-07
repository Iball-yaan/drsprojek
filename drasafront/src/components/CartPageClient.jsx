import { useEffect, useMemo, useState } from "react";
import CartItem, { formatIDR } from "../components/cart-item";
import SummaryCard from "../components/SummaryCard";
import Navbar from "./Navbar";

const STORAGE_KEY = "cart";

export default function CartPageClient() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(JSON.parse(raw));
      } else {
        setItems([]); // Tidak ada seed, langsung kosong
      }
    } catch (e) {
      console.log("[v0] Failed to load cart", e);
      setItems([]);
    }
  }, []);

  function updateItemQty(id, qty) {
    setItems((prev) => {
      const next = prev.map((it) => (it.id === id ? { ...it, qty } : it));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  function removeItem(id) {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  const totals = useMemo(() => {
    const totalItems = items.reduce((s, it) => s + (it.qty || 0), 0);
    const totalPrice = items.reduce((s, it) => s + (it.qty || 0) * it.price, 0);
    return { totalItems, totalPrice };
  }, [items]);

  return (
    <div className="min-h-dvh bg-background">
      <Navbar />

      <main className="mx-auto max-w-md px-4 pb-10 pt-24">
        {/* Breadcrumb */}
        <div className="mt-5 text-center">
          <p className="text-muted-foreground">Beranda / Keranjang</p>
          <h1 className="mt-1 text-2xl font-extrabold">Keranjang</h1>
        </div>

        {/* Items */}
        <div className="mt-5 space-y-4">
          {items.length === 0 ? (
            <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">Keranjang kosong</div>
          ) : (
            items.map((it) => <CartItem key={it.id} name={it.name} price={it.price} thumbnail={it.thumbnail} initialQty={it.qty} onQtyChange={(q) => updateItemQty(it.id, q)} onRemove={() => removeItem(it.id)} />)
          )}
        </div>

        {/* Summary */}
        <div className="mt-5">
          <SummaryCard totalItems={totals.totalItems} totalPrice={totals.totalPrice} onPay={() => alert(`Total dibayar: ${formatIDR(totals.totalPrice)}`)} />
        </div>
      </main>
    </div>
  );
}
