export function KnowledgeSection() {
  return (
    <section id="knowledge" className="relative bg-[linear-gradient(145deg,#041126,#071f49_46%,#2a1118)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase text-oudex-gold">Product knowledge</p>
          <h2 className="mt-2 font-display text-4xl font-bold">Help customers choose with confidence.</h2>
          <p className="mt-4 text-blue-50/[0.72]">
            Teach the difference between perfume spray, attar oil, projection, longevity, and notes without making the page feel crowded.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Top notes", "First impression. Bright citrus, herbs, spice, or airy freshness."],
            ["Heart notes", "The character after opening settles: florals, woods, musk, or amber."],
            ["Base notes", "The lasting trail. Oud, vanilla, resin, leather, and deep woods."],
            ["Attar vs perfume", "Attars are oil-based and close-wearing. Perfumes project more through alcohol spray."],
          ].map(([title, text]) => (
            <article className="knowledge-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
