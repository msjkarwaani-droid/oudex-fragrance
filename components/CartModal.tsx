import type { CartItem } from "../lib/types";
import { Modal } from "./Modal";

type CartModalProps = {
  cart: CartItem[];
  cartTotal: number;
  onClose: () => void;
  onOrderOpen: () => void;
  onRemove: (id: number) => void;
};

export function CartModal({ cart, cartTotal, onClose, onOrderOpen, onRemove }: CartModalProps) {
  return (
    <Modal title="Your Cart" onClose={onClose}>
      {cart.length === 0 ? (
        <p className="text-blue-50/[0.72]">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => (
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.08] p-3" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p className="text-sm text-blue-50/[0.65]">Qty {item.quantity} . Rs {item.price.toLocaleString()}</p>
                </div>
                <button className="text-sm text-red-200" onClick={() => onRemove(item.id)} type="button">Remove</button>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <strong>Total: Rs {cartTotal.toLocaleString()}</strong>
            <button className="rounded-full bg-oudex-gold px-5 py-2 font-bold text-oudex-navy" onClick={onOrderOpen} type="button">Order COD</button>
          </div>
        </>
      )}
    </Modal>
  );
}
