export function RitualSection() {
  return (
    <section className="relative bg-oudex-navy px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-15" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-3">
        {["Discovery", "Signature", "Luxury"].map((label, index) => (
          <div className="ritual-panel" key={label}>
            <span>0{index + 1}</span>
            <h3>{label}</h3>
            <p>{index === 0 ? "Affordable trials and daily scents." : index === 1 ? "Mid and high tier blends for identity." : "Premium oils and statement perfumes."}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
