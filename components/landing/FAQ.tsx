export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-black">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-bold text-white mb-16 text-center">Frequently Asked Questions</h2>
        <div className="space-y-8">
          {[
            { q: 'How does it work?', a: 'Just enter a prompt and WMX generates everything.' },
            { q: 'Is it expensive?', a: 'We have plans for everyone.' },
          ].map((item) => (
            <div key={item.q} className="border-b border-white/10 pb-8">
              <h3 className="text-xl font-semibold text-white mb-4">{item.q}</h3>
              <p className="text-white/60">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
