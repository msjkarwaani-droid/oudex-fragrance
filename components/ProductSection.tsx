import { tierStyles } from "../lib/data";
import type { Product, TierFilter } from "../lib/types";

type ProductSectionProps = {
  activeTier: TierFilter;
  products: Product[];
  onTierChange: (tier: TierFilter) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
};

export function ProductSection({ activeTier, products, onTierChange, onAddToCart, onBuyNow }: ProductSectionProps) {
  return (
    <section id="products" className="relative bg-oudex-ink px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-fixed bg-center opacity-10" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-oudex-gold">Compact product wall</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Scrollable fragrance cards</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "Low Tier", "Mid Tier", "High Tier", "Premium"] as const).map((tier) => (
              <button key={tier} className={`rounded-full border px-4 py-2 text-sm transition hover:-translate-y-0.5 ${activeTier === tier ? "border-oudex-gold bg-oudex-gold text-oudex-navy" : "border-white/[0.15] bg-white/5 text-white"}`} onClick={() => onTierChange(tier)} type="button">
                {tier}
              </button>
            ))}
          </div>
        </div>
        <div className="product-scroll">
          {products.map((product) => (
            <article className="product-card group" key={product.id}>
              <div className="product-image">
                <img alt={product.name} src={product.image} />
                <span className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs ${tierStyles[product.tier]}`}>{product.tier}</span>
              </div>
              <div className="space-y-3 p-4">
                <div>
                  <p className="text-xs uppercase text-oudex-gold">{product.type}</p>
                  <h3 className="font-display text-2xl font-bold">{product.name}</h3>
                  <p className="text-sm text-blue-50/[0.68]">{product.notes}</p>
                </div>
                <p className="min-h-12 text-sm text-white/[0.72]">{product.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-xl text-oudex-gold">Rs {product.price.toLocaleString()}</strong>
                  <div className="flex gap-2">
                    <button className="rounded-full border border-white/[0.15] px-3 py-2 text-xs transition hover:border-oudex-gold hover:text-oudex-gold" onClick={() => onAddToCart(product)} type="button">
                      Add
                    </button>
                    <button className="rounded-full bg-oudex-red px-3 py-2 text-xs font-bold transition hover:bg-red-500" onClick={() => onBuyNow(product)} type="button">
                      Buy now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
