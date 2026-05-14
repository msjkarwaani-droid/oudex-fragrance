type FooterProps = {
  brandName: string;
};

export function Footer({ brandName }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[linear-gradient(90deg,#041126,#071f49,#42131a)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-blue-50/[0.68] md:flex-row">
        <p>{brandName} fragrance storefront concept.</p>
        <p>COD catalog, product education, cart, and order tracking.</p>
      </div>
    </footer>
  );
}
