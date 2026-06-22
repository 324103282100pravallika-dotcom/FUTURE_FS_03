import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Flame } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MenuCard } from "@/components/MenuCard";
import { MENU } from "@/lib/menu-data";
import heroImg from "@/assets/hero-tandoor.jpg";
import chefImg from "@/assets/story-chef.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agni & Aroma — Sacred Fire Indian Kitchen, Mumbai" },
      {
        name: "description",
        content:
          "Tandoor-fired plates, slow-cooked dals and hand-slapped breads. Order online from Mumbai's modern Indian hearth.",
      },
      { property: "og:title", content: "Agni & Aroma — Sacred Fire Indian Kitchen" },
      {
        property: "og:description",
        content:
          "Modern Indian cooking forged in the tandoor. Order online for delivery in Mumbai.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Index,
});

const CATEGORIES = [
  { key: "starters", label: "Beginnings", caption: "Crisp, tangy, meant to share." },
  { key: "tandoor", label: "From the Tandoor", caption: "Charred, smoked, blistered at 900°." },
  { key: "slow", label: "Slowly & Gently", caption: "Patience as a spice. Hours over heat." },
  { key: "rice", label: "Rice & Biryani", caption: "Whole-spice fragrance, sealed and steamed." },
  { key: "breads", label: "Breads & Beyond", caption: "Hand-slapped against living clay." },
  { key: "desserts", label: "Sweet Endings", caption: "Honeyed, syrupy, slow-poached." },
  { key: "beverages", label: "Drinks", caption: "Chilled lassis and simmered chai." },
] as const;

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-fire/20">
      <Navbar />

      {/* HERO */}
      <header className="relative h-[88vh] min-h-[560px] flex items-center justify-center overflow-hidden bg-ash">
        <img
          src={heroImg}
          alt="Glowing charcoal embers in a clay tandoor oven"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-55 animate-flicker"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ash/40 via-ash/20 to-ash/90" />
        <div className="relative z-10 text-center text-bone max-w-3xl px-6 animate-fade-up">
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-glow mb-6">
            Est. 2014 · Bandra West, Mumbai
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl italic leading-[0.95] mb-7 text-balance">
            The Sacred Flame.
          </h1>
          <p className="text-base md:text-lg font-light max-w-lg mx-auto opacity-85 mb-10 text-pretty">
            Ancient alchemy of smoke, spice and spirit — Indian culinary traditions
            forged in the heart of the hearth.
          </p>
          <a
            href="#menu"
            className="inline-flex items-center gap-3 bg-fire text-bone px-10 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:bg-glow hover:text-ash transition-colors"
          >
            View the Menu <ArrowRight className="size-4" strokeWidth={2} />
          </a>
        </div>
      </header>

      {/* MENU */}
      <section id="menu" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-fire font-bold uppercase tracking-[0.3em] text-[10px]">
                Flavours of the Fire
              </span>
              <h2 className="font-serif text-5xl md:text-6xl mt-3">Tonight's Menu</h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              A small, considered list. Sourced from local farms, fired at dawn,
              served the same evening. Tap <span className="font-semibold text-fire">+ Add</span> to start your order.
            </p>
          </div>

          {CATEGORIES.map((cat) => {
            const items = MENU.filter((m) => m.category === cat.key);
            if (items.length === 0) return null;
            return (
              <div key={cat.key} className="mb-20 last:mb-0">
                <div className="flex items-baseline gap-4 mb-10 pb-4 border-b border-foreground/15">
                  <h3 className="font-serif text-3xl italic">{cat.label}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest hidden md:block">
                    {cat.caption}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="bg-ash text-bone py-28 md:py-36 px-6 md:px-12 overflow-hidden relative">
        <div className="absolute inset-0 ember-glow opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center relative">
          <div className="relative">
            <img
              src={chefImg}
              alt="Chef tossing whole spices into an open flame"
              width={1000}
              height={1280}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-8 -right-8 size-48 bg-fire/30 rounded-full mix-blend-screen blur-3xl pointer-events-none" />
          </div>
          <div className="space-y-7">
            <span className="text-glow font-bold uppercase tracking-[0.3em] text-[10px]">
              Our Heritage
            </span>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight">
              Agni is the beginning of all things.
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-bone/75 font-light">
              In Vedic tradition, <em>Agni</em> is the messenger of the gods — the sacred fire
              that transforms raw elements into divine offerings. At Agni & Aroma we bring that
              transformative energy to the table. Our clay ovens are lit before dawn, fuelled
              by sustainably-sourced hardwood, building a smoke profile that simply cannot be
              replicated by gas or electricity.
            </p>
            <p className="text-base leading-relaxed text-bone/60 font-light">
              The result is food that tastes the way it was always meant to taste — patient,
              honest, and unmistakably alive.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Flame className="size-5 text-fire" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-[0.25em] text-bone/60">
                Wood-fired every service
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-bone py-20 px-6 md:px-12 text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-4">Order tonight, eat in 45 minutes.</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Free delivery within 5 km on orders over ₹800. Or book a table to dine with us.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#menu"
            className="bg-ash text-bone px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:bg-fire transition-colors"
          >
            Order Online
          </a>
          <a
            href="tel:+912267890124"
            className="border border-ash px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:bg-ash hover:text-bone transition-colors"
          >
            Book a Table
          </a>
        </div>
      </section>

      <Footer />
      <CartDrawer />
    </div>
  );
}
