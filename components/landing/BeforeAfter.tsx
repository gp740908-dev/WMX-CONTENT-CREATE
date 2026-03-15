export function BeforeAfter() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-16 text-center">Workflow Comparison</h2>
        <div className="grid md:grid-cols-2 gap-16">
          <div className="p-12 rounded-3xl border border-white/10 bg-white/5">
            <h3 className="text-2xl font-bold text-white mb-6">Before WMX</h3>
            <p className="text-white/60">Hours of manual work, multiple tools, inconsistent quality, and slow turnaround times.</p>
          </div>
          <div className="p-12 rounded-3xl border border-indigo-500 bg-indigo-500/10">
            <h3 className="text-2xl font-bold text-white mb-6">With WMX</h3>
            <p className="text-white/60">Minutes of AI-guided work, one unified platform, premium brand consistency, and instant results.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
