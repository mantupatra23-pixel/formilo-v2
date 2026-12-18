export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100 px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-5">
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="text-sm text-slate-400">
          Last updated: December 2026 • formilo.in
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Formilo is built with a privacy-first approach. Invoice, quotation, and
          receipt details you enter in the browser tools are used to generate
          your document preview, UPI QR URI, and print/PDF output.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          We do not require mandatory account registration for anonymous
          document generation. Third-party advertising partners (such as Google
          AdSense) may use cookies or similar technologies in accordance with
          their own privacy policies.
        </p>
      </div>
    </main>
  );
}
