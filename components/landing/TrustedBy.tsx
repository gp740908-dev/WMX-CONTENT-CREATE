export function TrustedBy() {
  return (
    <section className="py-12 bg-black border-b border-white/10">
      <div className="container mx-auto px-6 text-center">
        <p className="mb-8 text-sm font-medium text-white/50 uppercase tracking-widest">Trusted by leading creators and brands</p>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
          {['Acme', 'Quantum', 'Echo', 'Nebula', 'Apex'].map((brand) => (
            <span key={brand} className="text-2xl font-bold text-white">{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
