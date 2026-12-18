export type TaxMode = "INTRA_STATE" | "INTER_STATE" | "NONE";

export interface LineItemInput {
  id: string;
  name: string;
  hsnSac?: string;
  qty: number;
  unit?: string;
  rate: number;
  discountPct?: number;
  gstRatePct?: number;
}

export interface BillingTotals {
  grossPaise: number;
  itemDiscountPaise: number;
  taxablePaise: number;
  docDiscountPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  taxPaise: number;
  extraChargesPaise: number;
  roundOffPaise: number;
  grandTotalPaise: number;
}

const toPaise = (rupees: number) =>
  Math.round((Number.isFinite(rupees) ? rupees : 0) * 100);

export const formatINRFromPaise = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(paise / 100);

export function isValidUpiId(upiId: string): boolean {
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId.trim());
}

export function buildUpiUri(params: {
  upiId: string;
  payeeName: string;
  amountRupees: number;
  note?: string;
}): string | null {
  const cleanUpi = params.upiId.trim();
  if (!isValidUpiId(cleanUpi) || params.amountRupees <= 0) return null;
  const qs = new URLSearchParams({
    pa: cleanUpi,
    pn: (params.payeeName || "Formilo").slice(0, 50),
    am: params.amountRupees.toFixed(2),
    cu: "INR",
  });
  if (params.note?.trim()) qs.set("tn", params.note.trim().slice(0, 60));
  return `upi://pay?${qs.toString()}`;
}

export function calculateBilling(
  items: LineItemInput[],
  opts: {
    taxMode: TaxMode;
    docDiscountPct?: number;
    extraChargesRupees?: number;
    autoRoundOff?: boolean;
  }
): BillingTotals {
  let grossPaise = 0;
  let itemDiscountPaise = 0;
  let taxablePaise = 0;
  let taxPaise = 0;

  for (const item of items) {
    const qty = Math.max(0, Number.isFinite(item.qty) ? item.qty : 0);
    const ratePaise = Math.max(0, toPaise(item.rate));
    const lineGross = Math.round(qty * ratePaise);
    const discPct = Math.min(100, Math.max(0, item.discountPct ?? 0));
    const lineDisc = Math.round((lineGross * discPct) / 100);
    const lineTaxable = Math.max(0, lineGross - lineDisc);
    const gstPct =
      opts.taxMode === "NONE" ? 0 : Math.max(0, item.gstRatePct ?? 0);
    const lineTax = Math.round((lineTaxable * gstPct) / 100);

    grossPaise += lineGross;
    itemDiscountPaise += lineDisc;
    taxablePaise += lineTaxable;
    taxPaise += lineTax;
  }

  const docDiscPct = Math.min(100, Math.max(0, opts.docDiscountPct ?? 0));
  const docDiscountPaise = Math.round((taxablePaise * docDiscPct) / 100);
  const netTaxable = Math.max(0, taxablePaise - docDiscountPaise);

  const adjustedTaxPaise =
    taxablePaise > 0
      ? Math.round((taxPaise * netTaxable) / taxablePaise)
      : 0;

  let cgstPaise = 0;
  let sgstPaise = 0;
  let igstPaise = 0;

  if (opts.taxMode === "INTRA_STATE") {
    cgstPaise = Math.round(adjustedTaxPaise / 2);
    sgstPaise = adjustedTaxPaise - cgstPaise;
  } else if (opts.taxMode === "INTER_STATE") {
    igstPaise = adjustedTaxPaise;
  }

  const extraChargesPaise = Math.max(0, toPaise(opts.extraChargesRupees ?? 0));
  const rawTotal =
    netTaxable + cgstPaise + sgstPaise + igstPaise + extraChargesPaise;

  let roundOffPaise = 0;
  let grandTotalPaise = rawTotal;
  if (opts.autoRoundOff) {
    const nearestRupee = Math.round(rawTotal / 100) * 100;
    roundOffPaise = nearestRupee - rawTotal;
    grandTotalPaise = nearestRupee;
  }

  return {
    grossPaise,
    itemDiscountPaise,
    taxablePaise: netTaxable,
    docDiscountPaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    taxPaise: cgstPaise + sgstPaise + igstPaise,
    extraChargesPaise,
    roundOffPaise,
    grandTotalPaise,
  };
}
