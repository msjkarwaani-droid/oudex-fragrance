import type { Product, ProductFormHandler, Order } from "../lib/types";
import { useState } from "react";
import { Modal } from "./Modal";

type AdminModalProps = {
  adminEmail: string;
  adminPassword: string;
  adminUnlocked: boolean;
  adminLoginMessage: string;
  brandName: string;
  editingProduct: Product | null;
  logoText: string;
  products: Product[];
  orders: Order[];
  onAdminEmailChange: (value: string) => void;
  onAdminPasswordChange: (value: string) => void;
  onBrandNameChange: (value: string) => void;
  onClose: () => void;
  onDeleteProduct: (id: number) => void;
  onEditProduct: (product: Product) => void;
  onLogoTextChange: (value: string) => void;
  onLogout: () => void;
  onOrderStatusChange: (orderId: string, status: string) => void;
  onRecoverPassword: () => void;
  onSaveProduct: ProductFormHandler;
  onUnlock: () => void;
};

export function AdminModal({
  adminEmail,
  adminPassword,
  adminUnlocked,
  adminLoginMessage,
  brandName,
  editingProduct,
  logoText,
  products,
  orders,
  onAdminEmailChange,
  onAdminPasswordChange,
  onBrandNameChange,
  onClose,
  onDeleteProduct,
  onEditProduct,
  onLogoTextChange,
  onLogout,
  onOrderStatusChange,
  onRecoverPassword,
  onSaveProduct,
  onUnlock,
}: AdminModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [adminTab, setAdminTab] = useState<"products" | "orders">("products");

  return (
    <Modal title="Oudex Admin" onClose={onClose}>
      {!adminUnlocked ? (
        <div className="space-y-3">
          <input className="field" type="email" placeholder="example@email.com" onChange={(event) => onAdminEmailChange(event.target.value)} />
          <div className="relative">
            <input className="field pr-10" type={showPassword ? "text" : "password"} value={adminPassword} onChange={(event) => onAdminPasswordChange(event.target.value)} placeholder="Admin password" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-100/70" onClick={() => setShowPassword(!showPassword)} type="button">
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {adminLoginMessage && (
            <div className={`rounded-lg px-3 py-2 text-sm ${adminLoginMessage.includes("successful") ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"}`}>
              {adminLoginMessage}
            </div>
          )}
          <button className="w-full rounded-full bg-oudex-gold px-5 py-3 font-bold text-oudex-navy" onClick={onUnlock} type="button">Unlock</button>
          <button className="text-sm text-blue-100/70" onClick={onRecoverPassword} type="button">Forgot password?</button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Admin Dashboard</h2>
            <button className="rounded-full bg-oudex-red px-4 py-2 text-sm font-bold" onClick={onLogout} type="button">Logout</button>
          </div>

          <div className="flex gap-3 border-b border-white/10">
            <button className={`px-4 py-2 font-bold transition ${adminTab === "products" ? "border-b-2 border-oudex-gold text-oudex-gold" : "text-blue-100/70 hover:text-white"}`} onClick={() => setAdminTab("products")} type="button">
              Products
            </button>
            <button className={`px-4 py-2 font-bold transition ${adminTab === "orders" ? "border-b-2 border-oudex-gold text-oudex-gold" : "text-blue-100/70 hover:text-white"}`} onClick={() => setAdminTab("orders")} type="button">
              Orders ({orders.length})
            </button>
          </div>

          {adminTab === "products" ? (
            <>
              <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                <h3 className="mb-3 font-display text-2xl font-bold">Brand settings</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input className="field" value={brandName} onChange={(event) => onBrandNameChange(event.target.value)} placeholder="Brand name" />
                  <input className="field" maxLength={4} value={logoText} onChange={(event) => onLogoTextChange(event.target.value.toUpperCase())} placeholder="Logo text" />
                </div>
              </div>
              <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
                <form className="space-y-3" onSubmit={onSaveProduct} key={editingProduct?.id}>
                  <input className="field" name="name" defaultValue={editingProduct?.name || ""} placeholder="Product name" required />
                  <select className="field" name="tier" defaultValue={editingProduct?.tier || "Mid Tier"}>
                    <option>Low Tier</option>
                    <option>Mid Tier</option>
                    <option>High Tier</option>
                    <option>Premium</option>
                  </select>
                  <input className="field" name="type" defaultValue={editingProduct?.type || ""} placeholder="Type" />
                  <input className="field" name="price" defaultValue={editingProduct?.price || ""} placeholder="Price" type="number" />
                  <input className="field" name="image" defaultValue={editingProduct?.image || ""} placeholder="Image URL" />
                  <input className="field" name="notes" defaultValue={editingProduct?.notes || ""} placeholder="Notes" />
                  <textarea className="field min-h-20" name="description" defaultValue={editingProduct?.description || ""} placeholder="Description" />
                  <button className="w-full rounded-full bg-oudex-gold px-5 py-3 font-bold text-oudex-navy" type="submit">{editingProduct ? "Update product" : "Add product"}</button>
                </form>
                <div className="max-h-[520px] space-y-2 overflow-auto pr-1">
                  {products.map((product) => (
                    <div className="rounded-2xl bg-white/[0.08] p-3" key={product.id}>
                      <strong>{product.name}</strong>
                      <p className="text-sm text-blue-50/[0.62]">{product.tier} . Rs {product.price.toLocaleString()}</p>
                      <div className="mt-2 flex gap-2">
                        <button className="rounded-full border border-white/[0.15] px-3 py-1 text-sm" onClick={() => onEditProduct(product)} type="button">Edit</button>
                        <button className="rounded-full bg-oudex-red px-3 py-1 text-sm" onClick={() => onDeleteProduct(product.id)} type="button">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="max-h-[600px] space-y-3 overflow-auto">
              {orders.length === 0 ? (
                <p className="text-center text-blue-100/70">No orders yet</p>
              ) : (
                orders.map((order) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4" key={order.id}>
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <strong className="block">{order.name}</strong>
                        <p className="text-sm text-blue-100/70">{order.phone} • {order.id}</p>
                      </div>
                      <select className="rounded-lg bg-white/10 px-3 py-1 text-sm border border-white/20" value={order.status} onChange={(e) => onOrderStatusChange(order.id, e.target.value)}>
                        <option>Received - COD confirmation pending</option>
                        <option>Pending</option>
                        <option>Packing</option>
                        <option>Released</option>
                      </select>
                    </div>
                    <p className="text-sm text-blue-100/70">Address: {order.address}</p>
                    <p className="text-sm text-blue-100/70">Total: Rs {order.total.toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
