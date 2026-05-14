type HeaderProps = {
  brandName: string;
  logoText: string;
  cartCount: number;
  onCartOpen: () => void;
  onAdminReveal: () => void;
};

export function Header({ brandName, logoText, cartCount, onCartOpen, onAdminReveal }: HeaderProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-[linear-gradient(120deg,rgba(4,17,38,.92)_0%,rgba(7,31,73,.78)_50%,rgba(247,189,54,.18)_72%,rgba(200,33,44,.42)_100%)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button className="group flex items-center gap-3 text-left" onClick={onAdminReveal} type="button">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-yellow-300/50 bg-yellow-300 text-oudex-navy shadow-glow transition group-hover:rotate-12">
            {logoText}
          </span>
          <span>
            <span className="block font-display text-xl font-bold tracking-wide">{brandName}</span>
            <span className="block text-xs text-blue-100/70">Perfumes . Attars . Fragrances</span>
          </span>
        </button>
        <div className="hidden items-center gap-6 text-sm text-blue-50/80 md:flex">
          <a href="#home" className="hover:text-oudex-gold">Home</a>
          <a href="#products" className="hover:text-oudex-gold">Products</a>
          <a href="#knowledge" className="hover:text-oudex-gold">Knowledge</a>
          <a href="#about" className="hover:text-oudex-gold">About</a>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-full bg-oudex-red px-4 py-2 text-sm font-bold shadow-lg shadow-red-950/30 transition hover:-translate-y-0.5 hover:bg-red-500" onClick={onCartOpen} type="button">
            Cart {cartCount}
          </button>
        </div>
      </nav>
    </header>
  );
}
