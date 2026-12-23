import type { CartLine, Settings } from "@/types";
import { formatMoney } from "@/lib/pricing";

export default function Confirmation({
  orderNumber,
  timestamp,
  cart,
  customer,
  settings,
  onStartNewOrder,
}: {
  orderNumber: number;
  timestamp: string;
  cart: CartLine[];
  customer: { name: string; phone: string };
  settings?: Settings;
  onStartNewOrder: () => void;
}) {
  const subtotal = cart.reduce((sum, line) => sum + line.lineTotal, 0);
  const instagramHandle = settings?.instagramHandle ?? "the_coffee_moose";
  const googleReviewLink = settings?.googleReviewLink;

  return (
    <div className="mx-auto max-w-md px-4 py-10 text-center">
      {/* Custom Checkmark */}
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>

      <h1 className="font-heading text-2xl font-bold text-stone-900">Order #{orderNumber} confirmed!</h1>
      <p className="mt-2 text-stone-600">Thank you, {customer.name} — we&apos;ll have it ready soon.</p>

      {/* Receipt Card */}
      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4 text-left shadow-sm">
        <div className="mb-2 flex justify-between text-sm text-stone-500">
          <span>{new Date(timestamp).toLocaleString()}</span>
          <span>{customer.phone}</span>
        </div>
        <div className="divide-y divide-stone-200">
          {cart.map((line) => (
            <div key={line.id} className="flex items-center justify-between py-2">
              <span className="text-stone-900">
                {line.qty}x {line.name}
                {line.variant ? ` (${line.variant})` : ""}
                {line.addOns.length > 0 ? ` +${line.addOns.join(", +")}` : ""}
              </span>
              <span className="font-medium text-stone-700">{formatMoney(line.lineTotal)}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between border-t border-stone-200 pt-2 font-bold text-stone-900">
          <span>Total</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
      </div>

      <p className="mt-4 text-sm text-stone-500">
        Screenshot this screen to keep as your receipt.
      </p>

      {/* Follow & Review Card (Option 3) */}
      <div className="mt-6 rounded-2xl border border-stone-200/80 bg-[#f6efe8] p-4 text-center">
        <p className="font-heading text-sm font-bold text-stone-900">
          Enjoyed your coffee?
        </p>
        <p className="mt-1 text-xs text-stone-600">
          Follow for weekend updates or leave a quick review after pickup.
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`https://instagram.com/${instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-800 shadow-sm transition hover:border-stone-300 hover:bg-stone-50"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
              <defs>
                <radialGradient id="ig-confirm" cx="30%" cy="107%" r="150%">
                  <stop offset="0%" stopColor="#fdf497" />
                  <stop offset="5%" stopColor="#fdf497" />
                  <stop offset="45%" stopColor="#fd5949" />
                  <stop offset="60%" stopColor="#d6249f" />
                  <stop offset="90%" stopColor="#285AEB" />
                </radialGradient>
              </defs>
              <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-confirm)" />
              <rect x="6.5" y="6.5" width="11" height="11" rx="3.5" fill="none" stroke="#fff" strokeWidth="1.4" />
              <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.4" />
              <circle cx="15.6" cy="8.4" r="0.9" fill="#fff" />
            </svg>
            @{instagramHandle}
          </a>

          {googleReviewLink && (
            <a
              href={googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#7a5634] px-3.5 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-[#66462a]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
                <path fill="#fff" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.82Z" />
                <path fill="#fff" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24Z" />
                <path fill="#fff" d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11Z" />
                <path fill="#fff" d="M12 4.76c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0 7.31 0 3.26 2.69 1.26 6.61l4.01 3.11C6.22 6.87 8.87 4.76 12 4.76Z" />
              </svg>
              Leave a review
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onStartNewOrder}
        className="mt-6 rounded-full border border-stone-300 px-6 py-3 font-medium text-stone-700 transition hover:bg-stone-50"
      >
        Start New Order
      </button>
    </div>
  );
}