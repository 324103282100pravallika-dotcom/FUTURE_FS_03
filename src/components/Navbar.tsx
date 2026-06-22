import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";

export function Navbar() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between px-6 md:px-12 py-5 bg-background/85 backdrop-blur-md border-b border-foreground/5">
      <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-tight uppercase">
        Agni <span className="text-fire">&</span> Aroma
      </Link>
      <div className="hidden md:flex gap-10 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">
        <a href="/#menu" className="hover:text-fire transition-colors">Menu</a>
        <a href="/#story" className="hover:text-fire transition-colors">Story</a>
        <a href="/#visit" className="hover:text-fire transition-colors">Visit</a>
      </div>
      <button
        onClick={open}
        aria-label="Open cart"
        className="relative flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase hover:text-fire transition-colors cursor-pointer"
      >
        <ShoppingBag className="size-4" strokeWidth={1.75} />
        <span className="hidden sm:inline">Cart</span>
        {count > 0 && (
          <span className="absolute -top-2 -right-3 size-5 bg-fire text-bone text-[10px] font-bold grid place-items-center rounded-full">
            {count}
          </span>
        )}
      </button>
    </nav>
  );
}
