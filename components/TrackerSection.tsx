import type { Order } from "../lib/types";

type TrackerSectionProps = {
  trackerPhone: string;
  matchedOrder: Order | undefined;
  onTrackerPhoneChange: (value: string) => void;
};

export function TrackerSection({ trackerPhone, matchedOrder, onTrackerPhoneChange }: TrackerSectionProps) {
  return (
    <section id="tracker" className="bg-[linear-gradient(180deg,#071f49,#041126)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase text-oudex-gold">Order tracker</p>
          <h2 className="font-display text-4xl font-bold">Track by phone number.</h2>
          <p className="mt-4 text-blue-50/[0.72]">Customers can check COD order status without making an account.</p>
        </div>
        <div className="rounded-3xl border border-white/[0.12] bg-white/[0.08] p-5 backdrop-blur-xl">
          <label className="text-sm text-blue-50/70" htmlFor="trackerPhone">Phone number</label>
          <div className="mt-2 flex gap-2">
            <input id="trackerPhone" className="field" value={trackerPhone} onChange={(event) => onTrackerPhoneChange(event.target.value)} placeholder="03xx xxxxxxx" />
            <button className="rounded-xl bg-oudex-gold px-5 font-bold text-oudex-navy" type="button">Track</button>
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-oudex-navy/60 p-4">
            {trackerPhone ? (
              matchedOrder ? (
                <p><strong>{matchedOrder.id}</strong><br />{matchedOrder.status}<br />Total: Rs {matchedOrder.total.toLocaleString()}</p>
              ) : (
                <p className="text-blue-50/70">No matching order found yet.</p>
              )
            ) : (
              <p className="text-blue-50/70">Enter the same phone number used on the order form.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
