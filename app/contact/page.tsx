export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100 px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-5">
        <h1 className="text-3xl font-bold text-white">Contact Formilo</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          For feedback, bug reports, or business inquiries regarding formilo.in,
          reach out via email at{" "}
          <a
            href="mailto:mantupatra23@gmail.com"
            className="text-emerald-400 underline"
          >
            mantupatra23@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
