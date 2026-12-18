"use client";

import { useMemo, useState } from "react";

export default function GstCalculatorPage() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"EXCLUSIVE" | "INCLUSIVE">("EXCLUSIVE");

  const result = useMemo(() => {
    const base = Math.max(0, Number(amount) || 0);
    if (mode === "EXCLUSIVE") {
      const gst = (base * rate) / 100;
      return { net: base, gst, total: base + gst };
    }
    const net = base / (1 + rate / 100);
    const gst = base - net;
    return { net, gst, total: base };
  }, [amount, rate, mode]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(n);

  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100 px-4 py-12">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">GST Calculator</h1>
          <p className="text-sm text-slate-400 mt-1">
            Calculate GST-exclusive or GST-inclusive totals with CGST/SGST and
            IGST splits.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0d1422] border border-slate-800 p-6 space-y-4">
          <div className="flex gap-2">
            {(["EXCLUSIVE", "INCLUSIVE"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
                  mode === m
                    ? "bg-emerald-400 text-slate-950"
                    : "bg-slate-900 text-slate-300 border border-slate-700"
                }`}
              >
                {m === "EXCLUSIVE" ? "Add GST (Exclusive)" : "Remove GST (Inclusive)"}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs text-slate-400 space-y-1">
              <span>Amount (INR)</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2.5 text-sm text-white"
              />
            </label>
            <label className="text-xs text-slate-400 space-y-1">
              <span>GST Slab (%)</span>
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value={5}>5%</option>
                <option value={12}>12%</option>
                <option value={18}>18%</option>
                <option value={28}>28%</option>
              </select>
            </label>
          </div>

          <div className="rounded-xl bg-[#070b12] border border-slate-800 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Taxable Amount</span>
              <span>{fmt(result.net)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CGST ({rate / 2}%)</span>
              <span>{fmt(result.gst / 2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">SGST ({rate / 2}%)</span>
              <span>{fmt(result.gst / 2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">IGST ({rate}%)</span>
              <span>{fmt(result.gst)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-emerald-400">
              <span>Total Amount</span>
              <span>{fmt(result.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
