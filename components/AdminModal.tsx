import type { Product, ProductFormHandler } from "../lib/types";
import { useState } from "react";
import { Modal } from "./Modal";

type AdminModalProps = {
  adminEmail: string;
  adminPassword: string;
  adminUnlocked: boolean;
  brandName: string;
  editingProduct: Product | null;
  logoText: string;
  products: Product[];
  onAdminEmailChange: (value: string) => void;
  onAdminPasswordChange: (value: string) => void;
  onBrandNameChange: (value: string) => void;
  onClose: () => void;
  onDeleteProduct: (id: number) => void;
  onEditProduct: (product: Product) => void;
  onLogoTextChange: (value: string) => void;
  onRecoverPassword: () => void;
  onSaveProduct: ProductFormHandler;
  onUnlock: () => void;
};

export function AdminModal({
  adminEmail,
  adminPassword,
  adminUnlocked,
  brandName,
  editingProduct,
  logoText,
  products,
  onAdminEmailChange,
  onAdminPasswordChange,
  onBrandNameChange,
  onClose,
  onDeleteProduct,
  onEditProduct,
  onLogoTextChange,
  onRecoverPassword,
  onSaveProduct,
  onUnlock,
}: AdminModalProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Modal title="Oudex Admin" onClose={onClose}>
      {!adminUnlocked ? (
        <div className="space-y-3">
          <input className="field" type="email" placeholder="msjkarwaani@gmail.com" onChange={(event) => onAdminEmailChange(event.target.value)} />
          <div className="relative">
            <input className="field pr-10" type={showPassword ? "text" : "password"} value={adminPassword} onChange={(event) => onAdminPasswordChange(event.target.value)} placeholder="Admin password" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-100/70" onClick={() => setShowPassword(!showPassword)} type="button">
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button className="w-full rounded-full bg-oudex-gold px-5 py-3 font-bold text-oudex-navy" onClick={onUnlock} type="button">Unlock</button>
          <button className="text-sm text-blue-100/70" onClick={onRecoverPassword} type="button">Forgot password?</button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
            <h3 className="mb-3 font-display text-2xl font-bold">Brand settings</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="field" value={brandName} onChange={(event) => onBrandNameChange(event.target.value)} placeholder="Brand name" />
              <input className="field" maxLength={4} value={logoText} onChange={(event) => onLogoTextChange(event.target.value.toUpperCase())} placeholder="Logo text" />
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
            <form className="space-y-3" onSubmit={onSaveProduct}>
              <input className="field" name="name" defaultValue={editingProduct?.name} placeholder="Product name" required />
              <select className="field" name="tier" defaultValue={editingProduct?.tier || "Mid Tier"}>
                <option>Low Tier</option>
                <option>Mid Tier</option>
                <option>High Tier</option>
                <option>Premium</option>
              </select>
              <input className="field" name="type" defaultValue={editingProduct?.type} placeholder="Type" />
              <input className="field" name="price" defaultValue={editingProduct?.price} placeholder="Price" type="number" />
              <input className="field" name="image" defaultValue={editingProduct?.image} placeholder="Image URL" />
              <input className="field" name="notes" defaultValue={editingProduct?.notes} placeholder="Notes" />
              <textarea className="field min-h-20" name="description" defaultValue={editingProduct?.description} placeholder="Description" />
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
        </div>
      )}
    </Modal>
  );
}
