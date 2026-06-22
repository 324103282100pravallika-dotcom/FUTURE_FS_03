import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/menu-data";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout · Agni & Aroma" },
      { name: "description", content: "Complete your order from Agni & Aroma." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const total = subtotal();
  const delivery = total > 0 && total < 800 ? 60 : 0;
  const grand = total + delivery;

  const valid = form.name.trim() && form.phone.trim().length >= 10 && form.address.trim() && lines.length > 0;

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    // Simulated payment for now — Stripe will plug in here once enabled.
    await new Promise((r) => setTimeout(r, 1200));
    const orderId = `AA-${Date.now().toString().slice(-6)}`;
    clear();
    navigate({ to: "/order-confirmed", search: { id: orderId } });
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 px-6 md:px-12 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-fire mb-8"
          >
            <ArrowLeft className="size-3.5" /> Back to menu
          </Link>

          <h1 className="font-serif text-5xl md:text-6xl mb-2">Checkout</h1>
          <p className="text-muted-foreground mb-12">
            One last step before the tandoor breathes for you.
          </p>

          {lines.length === 0 ? (
            <div className="border border-dashed border-foreground/20 p-12 text-center">
              <p className="text-muted-foreground italic mb-6">Your order is empty.</p>
              <Link
                to="/"
                className="inline-block bg-ash text-bone px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-fire transition-colors"
              >
                Browse the menu
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 md:gap-16">
              <form onSubmit={handlePay} className="space-y-6">
                <h2 className="font-serif text-2xl mb-2">Delivery details</h2>

                <Field
                  label="Full name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Priya Sharma"
                />
                <Field
                  label="Phone"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                  placeholder="+91 98xxx xxxxx"
                  type="tel"
                />
                <Field
                  label="Delivery address"
                  value={form.address}
                  onChange={(v) => setForm({ ...form, address: v })}
                  placeholder="Flat 4B, Linking Road, Bandra West"
                  multiline
                />
                <Field
                  label="Notes for the kitchen (optional)"
                  value={form.notes}
                  onChange={(v) => setForm({ ...form, notes: v })}
                  placeholder="Less spicy, no onions…"
                  multiline
                />

                <button
                  type="submit"
                  disabled={!valid || submitting}
                  className="w-full mt-4 bg-fire text-bone py-5 text-xs font-bold uppercase tracking-[0.25em] hover:bg-ash transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-3"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Processing…
                    </>
                  ) : (
                    <>Pay {formatINR(grand)}</>
                  )}
                </button>
                <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
                  Secure payment · 100% delicious or your tandoor's on us
                </p>
              </form>

              <aside className="bg-bone border border-foreground/10 p-7 md:p-9 h-fit sticky top-24">
                <h2 className="font-serif text-2xl mb-6">Your order</h2>
                <ul className="space-y-5 mb-8">
                  {lines.map((l) => (
                    <li key={l.item.id} className="flex justify-between gap-4 text-sm">
                      <span>
                        <span className="block font-medium">{l.item.name}</span>
                        <span className="text-xs text-muted-foreground">Qty {l.qty}</span>
                      </span>
                      <span className="font-mono">{formatINR(l.item.price * l.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-foreground/10 pt-5 space-y-2 text-sm">
                  <Row label="Subtotal" value={formatINR(total)} />
                  <Row
                    label="Delivery"
                    value={delivery === 0 ? "Free" : formatINR(delivery)}
                  />
                  <div className="flex justify-between items-baseline pt-3 mt-3 border-t border-foreground/10 text-lg font-medium">
                    <span>Total</span>
                    <span>{formatINR(grand)}</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
}) {
  const base =
    "w-full bg-transparent border-b border-foreground/20 py-3 text-base focus:outline-none focus:border-fire transition-colors placeholder:text-foreground/30";
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] font-semibold text-muted-foreground mb-1">
        {label}
      </span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className={base + " resize-none"}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
    </label>
  );
}
