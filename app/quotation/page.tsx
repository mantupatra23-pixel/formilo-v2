import { DocumentBuilder } from "@/components/DocumentBuilder";

export default function QuotationPage() {
  return (
    <DocumentBuilder
      kind="QUOTATION"
      heading="Quotation & Estimate Maker"
      subtitle="Build itemized client quotations with GST split, discounts, and print-ready A4 layout."
      defaultPrefix="QT"
      defaultGstRate={18}
    />
  );
}
