"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

type DocType = "INVOICE" | "QUOTATION" | "RECEIPT";

interface LineItem {
  id: number;
  desc: string;
  qty: number;
  rate: number;
}

export default function FormiloBuilderPage() {
  const [docType, setDocType] = useState<DocType>("INVOICE");
  const [businessName, setBusinessName] = useState("Formilo Studio");
  const [clientName, setClientName] = useState("Client / Shop Name");
  const [docNumber, setDocNumber] = useState("INV-001");
  const [upiId, setUpiId] = useState("merchant@upi");
  const [gstRate, setGstRate] = useState<number>(18);
  const [qrUrl, setQrUrl] = useState<string>("");
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, desc: "Web / Design Service", qty: 1, rate: 2500 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const taxAmount = docType === "RECEIPT" ? 0 : (subtotal * gstRate) / 100;
  const total = subtotal + taxAmount;

  useEffect(() => {
    const cleanUpi = upiId.trim();
    if (!cleanUpi.includes("@")) {
      setQrUrl("");
      return;
    }
    const payload = `upi://pay?pa=${encodeURIComponent(cleanUpi)}&pn=${encodeURIComponent(
      businessName || "Formilo"
    )}&am=${total.toFixed(2)}&cu=INR`;

    QRCode.toDataURL(payload, { width: 160, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
  }, [upiId, businessName, total]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), desc: "Item / Service", qty: 1, rate: 500 },
    ]);
  };

  const updateItem = (id: number, field: keyof LineItem, value: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === "desc") return { ...item, desc: value };
        const num = Number(value);
        return { ...item, [field]: Number.isFinite(num) ? num : 0 };
      })
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-emerald-400">
              formilo.in — Instant {docType} Builder
            </h1>
            <p className="text-sm text-slate-400">
              Client-side Invoice, Quotation &amp; Receipt with UPI QR
            </p>
          </div>

          <div className="flex gap-2">
            {(["INVOICE", "QUOTATION", "RECEIPT"] as DocType[]).map((t) => (
              <button
                key={t}
                onClick={() => setDocType(t)}
                className={`px-3 py-1.5 rounded text-sm font-medium ${
                  docType === t
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => window.print()}
              className="px-4 py-1.5 rounded text-sm font-semibold bg-white text-slate-950"
            >
              Export PDF
            </button>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Controls */}
          <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 print:hidden">
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-400">
                Business Name
                <input
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400">
                Document #
                <input
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-400">
                Client Name
                <input
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400">
                UPI ID (for QR)
                <input
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </label>
            </div>

            {docType !== "RECEIPT" && (
              <label className="block text-xs text-slate-400">
                GST %
                <select
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
                  value={gstRate}
                  onChange={(e) => setGstRate(Number(e.target.value))}
                >
                  <option value={0}>0% (No GST)</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18%</option>
                </select>
              </label>
            )}

            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2">
                  <input
                    className="col-span-6 rounded bg-slate-950 border border-slate-700 px-2 py-1.5 text-sm"
                    value={item.desc}
                    onChange={(e) => updateItem(item.id, "desc", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-2 rounded bg-slate-950 border border-slate-700 px-2 py-1.5 text-sm"
                    value={item.qty}
                    onChange={(e) => updateItem(item.id, "qty", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-4 rounded bg-slate-950 border border-slate-700 px-2 py-1.5 text-sm"
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, "rate", e.target.value)}
                  />
                </div>
              ))}
              <button
                onClick={addItem}
                className="text-xs px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700"
              >
                + Add Line Item
              </button>
            </div>
          </section>

          {/* Live Print Preview */}
          <section className="bg-white text-slate-900 rounded-xl p-6 space-y-4">
            <div className="flex justify-between border-b pb-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  {docType}
                </p>
                <h2 className="text-xl font-bold">{businessName}</h2>
                <p className="text-sm text-slate-600">To: {clientName}</p>
              </div>
              <div className="text-right text-sm">
                <p className="font-semibold">#{docNumber}</p>
                <p className="text-slate-500">INR (₹)</p>
              </div>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-slate-500">
                  <th className="py-1">Item</th>
                  <th className="py-1 text-right">Qty</th>
                  <th className="py-1 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="py-1.5">{item.desc}</td>
                    <td className="py-1.5 text-right">{item.qty}</td>
                    <td className="py-1.5 text-right">
                      ₹{(item.qty * item.rate).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex items-end justify-between pt-2">
              <div>
                {qrUrl && (
                  <div className="space-y-1">
                    <img src={qrUrl} alt="UPI QR" className="w-28 h-28" />
                    <p className="text-[11px] text-slate-500">Scan to pay via UPI</p>
                  </div>
                )}
              </div>
              <div className="text-right text-sm space-y-1">
                <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
                {docType !== "RECEIPT" && (
                  <p>
                    GST ({gstRate}%): ₹{taxAmount.toFixed(2)}
                  </p>
                )}
                <p className="text-base font-bold">Total: ₹{total.toFixed(2)}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
