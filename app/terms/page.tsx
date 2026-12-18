export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100 px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-5">
        <h1 className="text-3xl font-bold text-white">Terms of Use</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Documents, tax breakdowns, and calculators on formilo.in are provided
          for general business productivity and formatting assistance. Always
          verify GST rates, HSN/SAC codes, and statutory filing rules with a
          qualified accountant before submission.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Generating a UPI QR code embeds payment parameters for convenience and
          does not constitute payment verification or settlement confirmation.
        </p>
      </div>
    </main>
  );
}
