import Link from "next/link";

const TOOLS = [
  {
    href: "/invoice",
    badge: "Most Popular",
    title: "GST & Non-GST Invoice Maker",
    desc: "Create print-ready A4 invoices with CGST/SGST or IGST split, HSN codes, and auto-generated UPI QR.",
    cta: "Open Invoice Builder →",
  },
  {
    href: "/quotation",
    badge: "Business",
    title: "Quotation & Estimate Maker",
    desc: "Send clean price quotes and project estimates to clients in seconds without logging in.",
    cta: "Create Quotation →",
  },
  {
    href: "/receipt",
    badge: "Instant",
    title: "Payment Receipt Generator",
    desc: "Issue verified-style cash or UPI payment receipts for shops, freelancers, and rentals.",
    cta: "Generate Receipt →",
  },
];

const FEATURES = [
  {
    title: "Zero Login Friction",
    desc: "Open the tool, fill your details, and export your A4 PDF immediately from your browser.",
  },
  {
    title: "Built-In UPI QR Codes",
    desc: "Add your UPI ID to embed a scannable payment QR matching the exact invoice total.",
  },
  {
    title: "Privacy-First Processing",
    desc: "Your client and billing data stays on your device during document generation.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-[#0b111c]/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            <span className="font-bold text-lg tracking-tight text-white">formilo.in</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <Link href="/invoice" className="hover:text-emerald-300 transition">Invoice</Link>
            <Link href="/quotation" className="hover:text-emerald-300 transition">Quotation</Link>
            <Link href="/receipt" className="hover:text-emerald-300 transition">Receipt</Link>
            <Link
              href="/invoice"
              className="hidden sm:inline-block px-4 py-2 rounded-lg bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 transition"
            >
              Start Billing
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-14 space-y-20">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            Free Business Billing Tools for India
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Create Invoices, Quotations &amp; Receipts in Seconds
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Fast, browser-based document builders with GST calculation, A4 PDF export, and dynamic UPI QR codes—no signup required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/invoice"
              className="px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 transition"
            >
              Create Invoice Now
            </Link>
            <Link
              href="/quotation"
              className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-medium hover:border-emerald-400/60 transition"
            >
              Make Quotation
            </Link>
          </div>
        </section>

        {/* Tool Cards */}
        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-white">Choose Your Document Tool</h2>
            <span className="text-xs text-slate-400">3 Core Utilities</span>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl bg-[#0d1422] border border-slate-800 p-6 hover:border-emerald-400/60 transition flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    {tool.badge}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{tool.desc}</p>
                </div>
                <span className="text-sm font-semibold text-emerald-400">{tool.cta}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="grid md:grid-cols-3 gap-5 pt-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl bg-[#0b111c] border border-slate-800/80 p-5 space-y-2">
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </section>

        {/* Quick FAQ (SEO + AdSense value) */}
        <section className="rounded-2xl bg-[#0d1422] border border-slate-800 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-slate-200">Are invoices generated here free to download?</h3>
              <p className="text-slate-400 mt-1">
                Yes, you can generate and print or save your invoice as a PDF directly from your browser using the Download PDF button.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">How does the UPI QR code work?</h3>
              <p className="text-slate-400 mt-1">
                Enter your valid UPI ID inside the builder. A scannable QR code is generated locally with your business name and exact total amount.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <span>© 2026 formilo.in — Instant business billing tools</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms</Link>
            <Link href="/contact" className="hover:text-slate-300">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
