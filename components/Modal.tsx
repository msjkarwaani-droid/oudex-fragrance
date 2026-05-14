import type { ReactNode } from "react";

type ModalProps = {
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-oudex-navy/[0.82] px-4 py-6 backdrop-blur-md">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl border border-white/[0.14] bg-[#07162f] p-5 shadow-blueglass">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold">{title}</h2>
          <button className="rounded-full border border-white/[0.15] px-4 py-2 text-sm" onClick={onClose} type="button">Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
