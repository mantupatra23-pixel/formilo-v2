"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

type DocType = "INVOICE" | "QUOTATION" | "RECEIPT";
type TaxMode = "CGST_SGST" | "IGST" | "NONE";

interface LineItem {
  id: number;
  desc: string;
  hsn: string;
  qty: number;
  rate: number;
}

export default function FormiloBuilderPage() {
  const [docType, setDocType] = useState<DocType>("INVOICE");
  const [taxMode, setTaxMode] = useState<TaxMode>("CGST_SGST");
  const [gstRate, setGstRate] = useState<number>(18);

  const [businessName, setBusinessName] = useState("Formilo Studio");
  const [businessGstin, setBusinessGstin] = useState("27AABCF1234F1Z5");
  const [businessAddr, setBusinessAddr] = useState("FC Road, Pune, MH 411004");
  const [clientName, setClientName] = useState("Apex Traders");
  const [clientAddr, setClientAddr] = useState("MG Road, Bengaluru");
  const [docNumber, setDocNumber] = useState("INV-2026-001");
  const [docDate, setDocDate] = useState("2026-12-18");
  const [upiId, setUpiId] = useState("formilo@upi");
  const [notes, setNotes] = useState("Payment due within 7 days. Scan QR for instant UPI.");
  const [qrUrl, setQrUrl] = useState("");

  const [items, setItems] = useState<LineItem[]>([
    { id: 1, desc: "Brand Identity & UI System", hsn: "998314", qty: 1, rate: 4500 },
    { id: 2, desc: "Landing Page Deployment", hsn: "998315", qty: 1, rate: 2500 },
  ]);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.qty * i.rate, 0),
    [items]
  );

  const effectiveRate = docType === "RECEIPT" || taxMode === "NONE" ? 0 : gstRate;
  const taxTotal = (subtotal * effectiveRate) / 100;
  const halfTax = taxTotal / 2;
  const grandTotal = subtotal + taxTotal;

  useEffect(() => {
    const cleanUpi = upiId.trim();
    if (!cleanUpi.includes("@") || grandTotal <= 0) {
      setQrUrl("");
      return;
    }
    const uri = `upi://pay?pa=${encodeURIComponent(cleanUpi)}&pn=${encodeURIComponent(
      businessName
    )}&am=${grandTotal.toFixed(2)}&cu=INR`;
    QRCode.toDataURL(uri, { width: 180, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
  }, [upiId, businessName, grandTotal]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), desc: "Additional Item", hsn: "998319", qty: 1, rate: 1000 },
    ]);
  };

  const removeItem = (id: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((i) => i.id !== id) : prev));
  };

  const updateItem = (id: number, field: keyof LineItem, val: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === "desc" || field === "hsn") return { ...item, [field]: val };
        const n = Number(val);
        return { ...item, [field]: Number.isFinite(n) ? n : 0 };
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <nav className="border-b border-slate-800/80 bg-[#0b111c]/90 backdrop-blur sticky top-0 z-20 print:hidden">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            <span className="font-bold tracking-tight text-white">formilo.in</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              v2 Studio
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-300">
            <a href="/privacy" className="hover:text-emerald-300">Privacy</a>
            <a href="/terms" className="hover:text-emerald-300">Terms</a>
            <a href="/contact" className="hover:text-emerald-300">Contact</a>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 transition"
            >
              Download PDF
            </button>
          </div>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              GST Invoice, Quotation &amp; Receipt Maker
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Zero login • Auto UPI QR • Print-ready A4 layout
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
            {(["INVOICE", "QUOTATION", "RECEIPT"] as DocType[]).map((t) => (
              <button
                key={t}
                onClick={() => setDocType(t)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  docType === t
                    ? "bg-emerald-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Editor */}
          <section className="lg:col-span-6 rounded-2xl bg-[#0d1422] border border-slate-800 p-5 space-y-4 print:hidden">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Business Name</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-emerald-400 outline-none"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>GSTIN (Optional)</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-emerald-400 outline-none"
                  value={businessGstin}
                  onChange={(e) => setBusinessGstin(e.target.value)}
                />
              </label>
            </div>

            <label className="block text-xs text-slate-400 space-y-1">
              <span>Business Address</span>
              <input
                className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-emerald-400 outline-none"
                value={businessAddr}
                onChange={(e) => setBusinessAddr(e.target.value)}
              />
            </label>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Client Name</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-emerald-400 outline-none"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Client Address</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white focus:border-emerald-400 outline-none"
                  value={clientAddr}
                  onChange={(e) => setClientAddr(e.target.value)}
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Doc No.</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Date</span>
                <input
                  type="date"
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>UPI ID</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </label>
            </div>

            {docType !== "RECEIPT" && (
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs text-slate-400 space-y-1">
                  <span>Tax Split</span>
                  <select
                    className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white"
                    value={taxMode}
                    onChange={(e) => setTaxMode(e.target.value as TaxMode)}
                  >
                    <option value="CGST_SGST">CGST + SGST (Intra-state)</option>
                    <option value="IGST">IGST (Inter-state)</option>
                    <option value="NONE">No Tax</option>
                  </select>
                </label>
                <label className="text-xs text-slate-400 space-y-1">
                  <span>GST Rate</span>
                  <select
                    className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-sm text-white"
                    value={gstRate}
                    onChange={(e) => setGstRate(Number(e.target.value))}
                  >
                    <option value={5}>5%</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </label>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">Line Items</span>
                <button
                  onClick={addItem}
                  className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25"
                >
                  + Add Item
                </button>
              </div>
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2">
                  <input
                    placeholder="Description"
                    className="col-span-5 rounded-lg bg-[#070b12] border border-slate-700/80 px-2.5 py-1.5 text-xs text-white"
                    value={item.desc}
                    onChange={(e) => updateItem(item.id, "desc", e.target.value)}
                  />
                  <input
                    placeholder="HSN"
                    className="col-span-2 rounded-lg bg-[#070b12] border border-slate-700/80 px-2 py-1.5 text-xs text-white"
                    value={item.hsn}
                    onChange={(e) => updateItem(item.id, "hsn", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-2 rounded-lg bg-[#070b12] border border-slate-700/80 px-2 py-1.5 text-xs text-white"
                    value={item.qty}
                    onChange={(e) => updateItem(item.id, "qty", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-2 rounded-lg bg-[#070b12] border border-slate-700/80 px-2 py-1.5 text-xs text-white"
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, "rate", e.target.value)}
                  />
                  <button
                    onClick={() => removeItem(item.id)}
                    className="col-span-1 rounded-lg bg-slate-800/80 text-slate-400 hover:text-rose-400 text-xs"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <label className="block text-xs text-slate-400 space-y-1">
              <span>Notes / Terms</span>
              <textarea
                rows={2}
                className="w-full rounded-lg bg-[#070b12] border border-slate-700/80 px-3 py-2 text-xs text-white"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </section>

          {/* Right Paper Preview */}
          <section className="lg:col-span-6 rounded-2xl bg-white text-slate-900 p-7 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                  {docType}
                </span>
                <h2 className="text-xl font-bold mt-2 text-slate-950">{businessName}</h2>
                <p className="text-xs text-slate-600">{businessAddr}</p>
                {businessGstin && (
                  <p className="text-xs text-slate-500 mt-0.5">GSTIN: {businessGstin}</p>
                )}
              </div>
              <div className="text-right text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-900 text-sm">#{docNumber}</p>
                <p>Date: {docDate}</p>
              </div>
            </div>

            <div className="text-xs">
              <p className="uppercase tracking-wider text-slate-400 font-semibold">Billed To</p>
              <p className="font-semibold text-slate-900 text-sm mt-0.5">{clientName}</p>
              <p className="text-slate-600">{clientAddr}</p>
            </div>

            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-300 text-slate-500">
                  <th className="py-2 text-left">Item</th>
                  <th className="py-2 text-left">HSN</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="py-2 font-medium text-slate-800">{item.desc}</td>
                    <td className="py-2 text-slate-500">{item.hsn}</td>
                    <td className="py-2 text-right">{item.qty}</td>
                    <td className="py-2 text-right">₹{item.rate.toFixed(0)}</td>
                    <td className="py-2 text-right font-medium">
                      ₹{(item.qty * item.rate).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-slate-200">
              <div className="space-y-1.5">
                {qrUrl && (
                  <div className="flex items-center gap-3">
                    <img src={qrUrl} alt="UPI Payment QR" className="w-24 h-24 border rounded p-1" />
                    <div className="text-xs text-slate-600">
                      <p className="font-semibold text-slate-900">Pay via UPI</p>
                      <p className="font-mono text-[11px]">{upiId}</p>
                      <p className="text-[11px] text-slate-500">₹{grandTotal.toFixed(2)}</p>
                    </div>
                  </div>
                )}
                <p className="text-[11px] text-slate-500 max-w-xs">{notes}</p>
              </div>

              <div className="w-full sm:w-52 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {effectiveRate > 0 && taxMode === "CGST_SGST" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-500">CGST ({effectiveRate / 2}%)</span>
                      <span>₹{halfTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">SGST ({effectiveRate / 2}%)</span>
                      <span>₹{halfTax.toFixed(2)}</span>
                    </div>
                  </>
                )}
                {effectiveRate > 0 && taxMode === "IGST" && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">IGST ({effectiveRate}%)</span>
                    <span>₹{taxTotal.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-slate-300 text-sm font-bold text-slate-950">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 py-5 text-center text-xs text-slate-500 print:hidden">
        formilo.in — Fast billing &amp; documentation tools
      </footer>
    </div>
  );
}
