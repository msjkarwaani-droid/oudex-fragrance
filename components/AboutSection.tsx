type AboutSectionProps = {
  onOrderOpen: () => void;
};

export function AboutSection({ onOrderOpen }: AboutSectionProps) {
  return (
    <section id="about" className="relative bg-oudex-ink px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.9fr]">
        <div>
          <p className="text-sm font-bold uppercase text-oudex-gold">About Oudex</p>
          <h2 className="mt-2 font-display text-4xl font-bold">An editable brand system for a fragrance business.</h2>
          <p className="mt-5 text-blue-50/[0.72]">
            The brand name, logo letters, products, prices, descriptions, and image links are all prepared to be editable. Today they save in the browser; next we can connect a database and real admin authentication.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.12] bg-[linear-gradient(135deg,rgba(247,189,54,.2),rgba(7,31,73,.38),rgba(200,33,44,.18))] p-6 shadow-blueglass">
          <h3 className="font-display text-3xl font-bold">COD checkout only</h3>
          <p className="mt-3 text-blue-50/[0.72]">No customer login. No payment gateway. The order form collects name, cellphone, optional email, address, and cart products.</p>
          <button className="mt-6 rounded-full bg-oudex-gold px-6 py-3 font-bold text-oudex-navy transition hover:-translate-y-1" onClick={onOrderOpen} type="button">
            Open order form
          </button>
        </div>
      </div>
    </section>
  );
}
