"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  buildUpiUri,
  calculateBilling,
  formatINRFromPaise,
  type LineItemInput,
  type TaxMode,
} from "@/lib/billing";

export type DocKind = "INVOICE" | "QUOTATION" | "RECEIPT";

interface DocumentBuilderProps {
  kind: DocKind;
  heading: string;
  subtitle: string;
  defaultPrefix: string;
  defaultGstRate: number;
}

export function DocumentBuilder({
  kind,
  heading,
  subtitle,
  defaultPrefix,
  defaultGstRate,
}: DocumentBuilderProps) {
  const [businessName, setBusinessName] = useState("Formilo Studio");
  const [businessGstin, setBusinessGstin] = useState("27AABCF1234F1Z5");
  const [businessAddr, setBusinessAddr] = useState("FC Road, Pune, MH 411004");
  const [clientName, setClientName] = useState("Apex Traders");
  const [docNumber, setDocNumber] = useState(`${defaultPrefix}-2026-001`);
  const [docDate, setDocDate] = useState("2026-12-18");
  const [upiId, setUpiId] = useState("formilo@upi");
  const [taxMode, setTaxMode] = useState<TaxMode>(
    kind === "RECEIPT" ? "NONE" : "INTRA_STATE"
  );
  const [docDiscountPct, setDocDiscountPct] = useState(0);
  const [extraCharges, setExtraCharges] = useState(0);
  const [autoRoundOff, setAutoRoundOff] = useState(true);
  const [qrUrl, setQrUrl] = useState("");

  const [items, setItems] = useState<LineItemInput[]>([
    {
      id: "1",
      name: "Service / Product Item",
      hsnSac: "998314",
      qty: 1,
      unit: "Nos",
      rate: 2500,
      discountPct: 0,
      gstRatePct: kind === "RECEIPT" ? 0 : defaultGstRate,
    },
  ]);

  const totals = useMemo(
    () =>
      calculateBilling(items, {
        taxMode,
        docDiscountPct,
        extraChargesRupees: extraCharges,
        autoRoundOff,
      }),
    [items, taxMode, docDiscountPct, extraCharges, autoRoundOff]
  );

  const grandTotalRupees = totals.grandTotalPaise / 100;

  useEffect(() => {
    const uri = buildUpiUri({
      upiId,
      payeeName: businessName,
      amountRupees: grandTotalRupees,
      note: `${kind} ${docNumber}`,
    });
    if (!uri) {
      setQrUrl("");
      return;
    }
    QRCode.toDataURL(uri, { width: 170, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
  }, [upiId, businessName, grandTotalRupees, kind, docNumber]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: "Additional Item",
        hsnSac: "998319",
        qty: 1,
        unit: "Nos",
        rate: 1000,
        discountPct: 0,
        gstRatePct: kind === "RECEIPT" ? 0 : defaultGstRate,
      },
    ]);
  };

  const updateItem = (
    id: string,
    field: keyof LineItemInput,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === "name" || field === "hsnSac" || field === "unit") {
          return { ...row, [field]: value };
        }
        const num = Number(value);
        return { ...row, [field]: Number.isFinite(num) ? num : 0 };
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/80 bg-[#0b111c]/90 backdrop-blur sticky top-0 z-20 print:hidden">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-white">
            formilo.in
          </Link>
          <nav className="flex items-center gap-4 text-xs sm:text-sm text-slate-300">
            <Link href="/invoice" className="hover:text-emerald-300">
              Invoice
            </Link>
            <Link href="/quotation" className="hover:text-emerald-300">
              Quotation
            </Link>
            <Link href="/receipt" className="hover:text-emerald-300">
              Receipt
            </Link>
            <Link href="/gst-calculator" className="hover:text-emerald-300">
              GST Calc
            </Link>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-400 text-slate-950 font-semibold"
            >
              Export PDF
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-7 space-y-6">
        <div className="print:hidden">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">{heading}</h1>
          <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Editor */}
          <section className="lg:col-span-6 rounded-2xl bg-[#0d1422] border border-slate-800 p-5 space-y-4 print:hidden">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Business Name</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>GSTIN</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={businessGstin}
                  onChange={(e) => setBusinessGstin(e.target.value)}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Client Name</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Doc No.</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Date</span>
                <input
                  type="date"
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>UPI ID</span>
                <input
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Tax Mode</span>
                <select
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={taxMode}
                  onChange={(e) => setTaxMode(e.target.value as TaxMode)}
                >
                  <option value="INTRA_STATE">CGST + SGST</option>
                  <option value="INTER_STATE">IGST</option>
                  <option value="NONE">No GST</option>
                </select>
              </label>
              <label className="text-xs text-slate-400 space-y-1">
                <span>Overall Disc %</span>
                <input
                  type="number"
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={docDiscountPct}
                  onChange={(e) => setDocDiscountPct(Number(e.target.value) || 0)}
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs text-slate-400 space-y-1">
                <span>Extra Charges (₹)</span>
                <input
                  type="number"
                  className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-sm text-white"
                  value={extraCharges}
                  onChange={(e) => setExtraCharges(Number(e.target.value) || 0)}
                />
              </label>
              <label className="flex items-center gap-2 pt-5 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={autoRoundOff}
                  onChange={(e) => setAutoRoundOff(e.target.checked)}
                />
                <span>Round off to nearest rupee</span>
              </label>
            </div>

            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2">
                  <input
                    className="col-span-5 rounded-lg bg-[#070b12] border border-slate-700 px-2.5 py-1.5 text-xs text-white"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-2 rounded-lg bg-[#070b12] border border-slate-700 px-2 py-1.5 text-xs text-white"
                    value={item.qty}
                    onChange={(e) => updateItem(item.id, "qty", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-3 rounded-lg bg-[#070b12] border border-slate-700 px-2 py-1.5 text-xs text-white"
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, "rate", e.target.value)}
                  />
                  <input
                    type="number"
                    className="col-span-2 rounded-lg bg-[#070b12] border border-slate-700 px-2 py-1.5 text-xs text-white"
                    value={item.gstRatePct ?? 0}
                    onChange={(e) =>
                      updateItem(item.id, "gstRatePct", e.target.value)
                    }
                  />
                </div>
              ))}
              <button
                onClick={addItem}
                className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
              >
                + Add Item
              </button>
            </div>

            <input
              className="w-full rounded-lg bg-[#070b12] border border-slate-700 px-3 py-2 text-xs text-white"
              value={businessAddr}
              onChange={(e) => setBusinessAddr(e.target.value)}
            />
          </section>

          {/* A4 Preview */}
          <section className="lg:col-span-6 rounded-2xl bg-white text-slate-900 p-7 shadow-2xl space-y-5">
            <div className="flex justify-between border-b pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                  {kind}
                </span>
                <h2 className="text-xl font-bold mt-2">{businessName}</h2>
                <p className="text-xs text-slate-600">{businessAddr}</p>
                {businessGstin && (
                  <p className="text-xs text-slate-500">GSTIN: {businessGstin}</p>
                )}
              </div>
              <div className="text-right text-xs text-slate-600">
                <p className="font-semibold text-slate-900">#{docNumber}</p>
                <p>Date: {docDate}</p>
                <p className="mt-1">To: {clientName}</p>
              </div>
            </div>

            <table className="w-full text-xs">
              <thead>
                <tr className="border-b text-slate-500">
                  <th className="py-2 text-left">Item</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">GST</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100">
                    <td className="py-2">{item.name}</td>
                    <td className="py-2 text-right">{item.qty}</td>
                    <td className="py-2 text-right">₹{item.rate.toFixed(0)}</td>
                    <td className="py-2 text-right">{item.gstRatePct ?? 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex items-end justify-between gap-4 pt-2 border-t">
              <div>
                {qrUrl && (
                  <div className="space-y-1">
                    <img src={qrUrl} alt="UPI QR" className="w-24 h-24 border p-1" />
                    <p className="text-[11px] text-slate-500">{upiId}</p>
                  </div>
                )}
              </div>
              <div className="text-xs space-y-1 w-52">
                <div className="flex justify-between">
                  <span>Taxable</span>
                  <span>{formatINRFromPaise(totals.taxablePaise)}</span>
                </div>
                {totals.cgstPaise > 0 && (
                  <>
                    <div className="flex justify-between">
                      <span>CGST</span>
                      <span>{formatINRFromPaise(totals.cgstPaise)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST</span>
                      <span>{formatINRFromPaise(totals.sgstPaise)}</span>
                    </div>
                  </>
                )}
                {totals.igstPaise > 0 && (
                  <div className="flex justify-between">
                    <span>IGST</span>
                    <span>{formatINRFromPaise(totals.igstPaise)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t font-bold text-sm">
                  <span>Grand Total</span>
                  <span>{formatINRFromPaise(totals.grandTotalPaise)}</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
