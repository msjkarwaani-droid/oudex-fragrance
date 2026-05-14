import { tierStyles } from "../lib/data";
import type { Product, Tier, TierFilter } from "../lib/types";

type TierSectionProps = {
  products: Product[];
  onTierChange: (tier: TierFilter) => void;
};

export function TierSection({ products, onTierChange }: TierSectionProps) {
  return (
    <section className="relative bg-[linear-gradient(180deg,#071f49,#041126)] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(["Low Tier", "Mid Tier", "High Tier", "Premium"] as Tier[]).map((tier) => (
          <button key={tier} className={`tier-tile ${tierStyles[tier]}`} onClick={() => onTierChange(tier)} type="button">
            <span>{tier}</span>
            <small>{products.filter((product) => product.tier === tier).length} products</small>
          </button>
        ))}
      </div>
    </section>
  );
}
