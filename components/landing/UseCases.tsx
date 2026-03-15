export function UseCases() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-16 text-center">Built for Everyone</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {['Creators', 'Agencies', 'Social Managers', 'Brands'].map((useCase) => (
            <div key={useCase} className="p-8 rounded-3xl border border-white/10 bg-white/5">
              <h3 className="text-xl font-semibold text-white">{useCase}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
