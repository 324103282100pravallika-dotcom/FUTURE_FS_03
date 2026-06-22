import { Plus, Flame } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { formatINR, type MenuItem } from "@/lib/menu-data";

export function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);

  return (
    <article className="group">
      <div className="aspect-square overflow-hidden mb-6 bg-foreground/5">
        <img
          src={item.image}
          alt={item.name}
          width={800}
          height={800}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex items-start justify-between gap-4 mb-2">
        <h3 className="font-serif text-2xl leading-tight">{item.name}</h3>
        <span className="font-mono text-sm whitespace-nowrap pt-1.5">{formatINR(item.price)}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{item.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1" aria-label={`Spice level ${item.spice} of 3`}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Flame
              key={i}
              className={`size-3.5 ${i < item.spice ? "text-fire fill-fire" : "text-foreground/15"}`}
              strokeWidth={1.5}
            />
          ))}
          <span className="ml-3 text-[10px] uppercase tracking-widest text-foreground/40">
            {item.veg ? "Veg" : "Non-veg"}
          </span>
        </div>
        <button
          onClick={() => add(item)}
          className="inline-flex items-center gap-1.5 py-2 pl-3 pr-4 bg-ash text-bone text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-fire transition-colors cursor-pointer"
        >
          <Plus className="size-3" strokeWidth={3} />
          Add
        </button>
      </div>
    </article>
  );
}
