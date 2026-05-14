"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AboutSection } from "../components/AboutSection";
import { AdminModal } from "../components/AdminModal";
import { CartModal } from "../components/CartModal";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection";
import { KnowledgeSection } from "../components/KnowledgeSection";
import { OrderModal } from "../components/OrderModal";
import { ProductSection } from "../components/ProductSection";
import { RitualSection } from "../components/RitualSection";
import { SectionWave } from "../components/SectionWave";
import { TierSection } from "../components/TierSection";
import { TrackerSection } from "../components/TrackerSection";
import { defaultBrand, starterProducts } from "../lib/data";
import type { Brand, CartItem, Order, Product, Tier, TierFilter } from "../lib/types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>(starterProducts);
  const [activeTier, setActiveTier] = useState<TierFilter>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminLoginMessage, setAdminLoginMessage] = useState("");
  const [orderSubmitMessage, setOrderSubmitMessage] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [trackerPhone, setTrackerPhone] = useState("");
  const [adminClicks, setAdminClicks] = useState(0);
  const [brandName, setBrandName] = useState(defaultBrand.brandName);
  const [logoText, setLogoText] = useState(defaultBrand.logoText);
  const [backendLoaded, setBackendLoaded] = useState(false);

  useEffect(() => {
    const loadBackendData = async () => {
      try {
        const [productsResponse, ordersResponse, brandResponse] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/orders"),
          fetch("/api/brand"),
        ]);
        const productsData = (await productsResponse.json()) as { products: Product[] };
        const ordersData = (await ordersResponse.json()) as { orders: Order[] };
        const brandData = (await brandResponse.json()) as { brand: Brand };

        setProducts(productsData.products);
        setOrders(ordersData.orders);
        setBrandName(brandData.brand.brandName);
        setLogoText(brandData.brand.logoText);
        setBackendLoaded(true);
      } catch {
        const savedProducts = window.localStorage.getItem("oudex-products");
        const savedOrders = window.localStorage.getItem("oudex-orders");
        const savedBrand = window.localStorage.getItem("oudex-brand");
        if (savedProducts) setProducts(JSON.parse(savedProducts));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
        if (savedBrand) {
          const brand = JSON.parse(savedBrand) as Partial<Brand>;
          if (brand.brandName) setBrandName(brand.brandName);
          if (brand.logoText) setLogoText(brand.logoText);
        }
        setBackendLoaded(true);
      }
    };

    loadBackendData();
  }, []);

  useEffect(() => {
    window.localStorage.setItem("oudex-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    window.localStorage.setItem("oudex-orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!backendLoaded) return;
    const brand = { brandName, logoText };
    window.localStorage.setItem("oudex-brand", JSON.stringify(brand));
    fetch("/api/brand", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(brand),
    }).catch(() => undefined);
  }, [brandName, logoText]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredProducts = useMemo(() => {
    return activeTier === "All" ? products : products.filter((product) => product.tier === activeTier);
  }, [activeTier, products]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const matchedOrder = orders.find((order) => order.phone.replace(/\D/g, "") === trackerPhone.replace(/\D/g, ""));

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const buyNow = (product: Product) => {
    setCart([{ ...product, quantity: 1 }]);
    setIsOrderOpen(true);
  };

  const submitOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const order: Order = {
      id: `ADX-${Date.now().toString().slice(-6)}`,
      phone: String(data.get("phone") || ""),
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      address: String(data.get("address") || ""),
      total: cartTotal,
      status: "Received - COD confirmation pending",
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      const data = (await response.json()) as { order: Order; orders: Order[] };
      setOrders(data.orders);
      setTrackerPhone(data.order.phone);
      setOrderSubmitMessage(`Order placed successfully! Order ID: ${data.order.id}`);
    } catch {
      setOrders((current) => [order, ...current]);
      setTrackerPhone(order.phone);
      setOrderSubmitMessage(`Order placed! Order ID: ${order.id}`);
    }

    setCart([]);
    setIsOrderOpen(false);
    setTimeout(() => setOrderSubmitMessage(""), 5000);
  };

  const saveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const product: Product = {
      id: editingProduct?.id || Date.now(),
      name: String(data.get("name") || "New Oudex Product"),
      tier: String(data.get("tier") || "Mid Tier") as Tier,
      type: String(data.get("type") || "Perfume"),
      image: String(data.get("image") || starterProducts[0].image),
      notes: String(data.get("notes") || ""),
      description: String(data.get("description") || ""),
      price: Number(data.get("price") || 0),
    };

    try {
      const response = await fetch(editingProduct ? `/api/products/${editingProduct.id}` : "/api/products", {
        method: editingProduct ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const data = (await response.json()) as { products: Product[] };
      setProducts(data.products);
    } catch {
      setProducts((current) => {
        if (editingProduct) return current.map((item) => (item.id === editingProduct.id ? product : item));
        return [product, ...current];
      });
    }

    setEditingProduct(null);
    event.currentTarget.reset();
  };

  const deleteProduct = async (id: number) => {
    try {
      const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const data = (await response.json()) as { products: Product[] };
      setProducts(data.products);
    } catch {
      setProducts((current) => current.filter((item) => item.id !== id));
    }
  };

  const revealAdmin = () => {
    const next = adminClicks + 1;
    setAdminClicks(next);
    if (next >= 5) {
      setIsAdminOpen(true);
      setAdminClicks(0);
    }
  };

  const unlockAdmin = async () => {
    if (!adminPassword.trim()) {
      setAdminLoginMessage("Please enter a password");
      return;
    }
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: adminPassword }),
      });
      if (response.ok) {
        setAdminUnlocked(true);
        setAdminLoginMessage("Login successful!");
        setTimeout(() => setAdminLoginMessage(""), 3000);
      } else {
        setAdminLoginMessage("Wrong password. Try again.");
      }
    } catch {
      setAdminLoginMessage("Connection error. Try again.");
    }
  };

  const logoutAdmin = () => {
    setAdminUnlocked(false);
    setAdminPassword("");
    setAdminEmail("");
    setAdminLoginMessage("");
    setEditingProduct(null);
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const order = orders.find((o) => o.id === orderId);
      if (!order) return;
      const response = await fetch(`/api/orders`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...order, status: newStatus }),
      });
      const data = (await response.json()) as { orders: Order[] };
      setOrders(data.orders);
    } catch {
      setOrders((current) =>
        current.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    }
  };

  const recoverPassword = async () => {
    try {
      const response = await fetch("/api/admin/recover", { method: "POST" });
      const data = (await response.json()) as { message: string };
      alert(data.message);
    } catch {
      alert("Recovery code for this prototype: OUDEX-RESET. Use it after database auth is added.");
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-oudex-navy text-white">
      <Header brandName={brandName} logoText={logoText} cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} onAdminReveal={revealAdmin} />
      <HeroSection brandName={brandName} products={products} onOrderOpen={() => setIsOrderOpen(true)} />
      <SectionWave />
      <TierSection products={products} onTierChange={setActiveTier} />
      <ProductSection activeTier={activeTier} products={filteredProducts} onTierChange={setActiveTier} onAddToCart={addToCart} onBuyNow={buyNow} />
      <KnowledgeSection />
      <RitualSection />
      <TrackerSection trackerPhone={trackerPhone} matchedOrder={matchedOrder} onTrackerPhoneChange={setTrackerPhone} />
      <AboutSection onOrderOpen={() => setIsOrderOpen(true)} />
      <Footer brandName={brandName} />

      {isCartOpen && (
        <CartModal
          cart={cart}
          cartTotal={cartTotal}
          onClose={() => setIsCartOpen(false)}
          onOrderOpen={() => setIsOrderOpen(true)}
          onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))}
        />
      )}

      {isOrderOpen && <OrderModal cartTotal={cartTotal} onClose={() => setIsOrderOpen(false)} onSubmit={submitOrder} />}

      {isAdminOpen && (
        <AdminModal
          adminEmail={adminEmail}
          adminPassword={adminPassword}
          adminUnlocked={adminUnlocked}
          adminLoginMessage={adminLoginMessage}
          brandName={brandName}
          editingProduct={editingProduct}
          logoText={logoText}
          products={products}
          orders={orders}
          onAdminEmailChange={setAdminEmail}
          onAdminPasswordChange={setAdminPassword}
          onBrandNameChange={setBrandName}
          onClose={() => setIsAdminOpen(false)}
          onDeleteProduct={deleteProduct}
          onEditProduct={setEditingProduct}
          onLogoTextChange={setLogoText}
          onLogout={logoutAdmin}
          onOrderStatusChange={updateOrderStatus}
          onRecoverPassword={recoverPassword}
          onSaveProduct={saveProduct}
          onUnlock={unlockAdmin}
        />
      )}

      {orderSubmitMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 px-6 py-4 max-w-md text-center">
          {orderSubmitMessage}
        </div>
      )}
    </main>
  );
}
