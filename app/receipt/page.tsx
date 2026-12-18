import { DocumentBuilder } from "@/components/DocumentBuilder";

export default function ReceiptPage() {
  return (
    <DocumentBuilder
      kind="RECEIPT"
      heading="Payment Receipt Generator"
      subtitle="Issue instant cash or UPI payment receipts with scannable QR and clean A4 export."
      defaultPrefix="RCP"
      defaultGstRate={0}
    />
  );
}
