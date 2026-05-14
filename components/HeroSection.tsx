import type { Product } from "../lib/types";

type HeroSectionProps = {
  brandName: string;
  products: Product[];
  onOrderOpen: () => void;
};

export function HeroSection({ brandName, products, onOrderOpen }: HeroSectionProps) {
  return (
    <section id="home" className="relative isolate min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(247,189,54,.42),transparent_28%),radial-gradient(circle_at_78%_12%,rgba(200,33,44,.36),transparent_26%),linear-gradient(135deg,rgba(4,17,38,.96),rgba(7,31,73,.78)_52%,rgba(4,17,38,.96))]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-2 text-sm text-yellow-100">
            Premium and everyday fragrance collections
          </p>
          <h1 className="font-display text-5xl font-bold leading-none sm:text-6xl lg:text-7xl">
            {brandName} fragrances with depth, shine, and serious shelf presence.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-blue-50/[0.78]">
            Market perfumes, attars, oils, and tiered collections through compact scrolling cards, product education, COD ordering, and a hidden admin workflow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-full bg-oudex-gold px-6 py-3 font-bold text-oudex-navy shadow-glow transition hover:-translate-y-1 hover:bg-yellow-300" href="#products">
              Explore products
            </a>
            <button className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:border-oudex-red hover:bg-oudex-red/20" onClick={onOrderOpen} type="button">
              COD order form
            </button>
          </div>
        </div>
        <div className="scene-3d relative min-h-[520px]">
          <div className="bottle-card bottle-card-one">
            <img alt="Oudex perfume bottle" src={products[0]?.image} />
            <span>Premium Oud</span>
          </div>
          <div className="bottle-card bottle-card-two">
            <img alt="Oudex fragrance display" src={products[1]?.image} />
            <span>Blue Sultan</span>
          </div>
          <div className="absolute bottom-8 left-4 right-4 rounded-2xl border border-white/[0.14] bg-white/10 p-5 backdrop-blur-xl">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div><strong className="block text-2xl text-oudex-gold">4</strong><span className="text-xs text-blue-100/70">tiers</span></div>
              <div><strong className="block text-2xl text-oudex-gold">COD</strong><span className="text-xs text-blue-100/70">orders</span></div>
              <div><strong className="block text-2xl text-oudex-gold">3D</strong><span className="text-xs text-blue-100/70">motion</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
