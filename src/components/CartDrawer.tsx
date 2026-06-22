import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/menu-data";

export function CartDrawer() {
  const { isOpen, close, lines, setQty, remove, subtotal } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;
  const total = subtotal();

  return (
    <>
      <div
        onClick={close}
        className="fixed inset-0 z-50 bg-ash/60 backdrop-blur-sm"
        aria-hidden
      />
      <aside className="fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-bone shadow-2xl flex flex-col animate-slide-in-right">
        <header className="flex items-center justify-between px-7 py-6 border-b border-foreground/10">
          <h2 className="font-serif text-3xl">Your Order</h2>
          <button onClick={close} aria-label="Close cart" className="p-2 hover:text-fire cursor-pointer">
            <X className="size-5" strokeWidth={1.75} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">
          {lines.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              Your order is empty. The tandoor awaits.
            </p>
          ) : (
            lines.map((line) => (
              <div key={line.item.id} className="flex gap-4">
                <img
                  src={line.item.image}
                  alt={line.item.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  className="size-20 object-cover rounded-sm shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-3">
                    <h4 className="font-medium text-sm leading-snug">{line.item.name}</h4>
                    <span className="font-medium text-sm whitespace-nowrap">
                      {formatINR(line.item.price * line.qty)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-foreground/15 rounded-full">
                      <button
                        onClick={() => setQty(line.item.id, line.qty - 1)}
                        className="p-1.5 hover:text-fire cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="text-xs px-2 min-w-[24px] text-center">{line.qty}</span>
                      <button
                        onClick={() => setQty(line.item.id, line.qty + 1)}
                        className="p-1.5 hover:text-fire cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(line.item.id)}
                      className="text-[10px] uppercase tracking-widest font-semibold text-fire hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="px-7 py-6 border-t border-foreground/10 bg-bone">
          <div className="flex justify-between items-baseline mb-1 text-xs uppercase tracking-[0.2em] text-foreground/60">
            <span>Subtotal</span>
            <span className="font-mono">{formatINR(total)}</span>
          </div>
          <div className="flex justify-between items-baseline mb-5 text-lg font-medium">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
          <button
            disabled={lines.length === 0}
            onClick={() => {
              close();
              navigate({ to: "/checkout" });
            }}
            className="w-full py-4 bg-ash text-bone text-xs font-bold uppercase tracking-[0.25em] hover:bg-fire transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Proceed to Checkout
          </button>
          <p className="text-center text-[10px] mt-4 text-foreground/50 uppercase tracking-widest">
            Delivery 30–45 min · Free over ₹800
          </p>
        </footer>
      </aside>
    </>
  );
}
