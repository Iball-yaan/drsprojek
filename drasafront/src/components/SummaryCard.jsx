import { formatIDR } from "./cart-item";

export default function SummaryCard({ totalItems, totalPrice, onPay }) {
  return (
    <section className="rounded-xl border bg-card">
      <div className="p-4 sm:p-5">
        <h3 className="mb-3 text-lg font-extrabold sm:text-xl">Ringkasan Pembayaran</h3>

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-md border px-3 py-2">
            <span className="text-muted-foreground">Total Item</span>
            <span className="text-right font-medium">{totalItems}</span>
          </div>
          <div className="flex items-center justify-between rounded-md border px-3 py-2">
            <span className="font-semibold">Total Bayar</span>
            <span className="text-right font-extrabold text-primary">{formatIDR(totalPrice)}</span>
          </div>
        </div>

        <button onClick={onPay} className="mt-3 w-full rounded-md bg-[#3e6d49] px-4 py-2.5 font-semibold text-primary-foreground text-white">
          Bayar Sekarang
        </button>
      </div>
    </section>
  );
}
