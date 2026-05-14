import type { OrderFormHandler } from "../lib/types";
import { Modal } from "./Modal";

type OrderModalProps = {
  cartTotal: number;
  onClose: () => void;
  onSubmit: OrderFormHandler;
};

export function OrderModal({ cartTotal, onClose, onSubmit }: OrderModalProps) {
  return (
    <Modal title="Cash On Delivery Order" onClose={onClose}>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input className="field" name="name" placeholder="Full name" required />
        <input className="field" name="phone" placeholder="Cellphone number" required />
        <input className="field" name="email" placeholder="Email address (optional)" type="email" />
        <textarea className="field min-h-24" name="address" placeholder="Delivery address" required />
        <div className="rounded-2xl bg-white/[0.08] p-3 text-sm text-blue-50/[0.72]">COD total: Rs {cartTotal.toLocaleString()}</div>
        <button className="w-full rounded-full bg-oudex-red px-5 py-3 font-bold transition hover:bg-red-500" type="submit">Place COD order</button>
      </form>
    </Modal>
  );
}
