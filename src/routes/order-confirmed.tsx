import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

type Search = { id?: string };

export const Route = createFileRoute("/order-confirmed")({
  head: () => ({
    meta: [
      { title: "Order confirmed · Agni & Aroma" },
      { name: "robots", content: "noindex" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): Search => ({
    id: typeof search.id === "string" ? search.id : undefined,
  }),
  component: OrderConfirmed,
});

function OrderConfirmed() {
  const { id } = Route.useSearch();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-lg text-center">
          <div className="inline-flex size-16 bg-fire/10 text-fire items-center justify-center rounded-full mb-8">
            <Flame className="size-8" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-5xl md:text-6xl mb-4">The fire is lit.</h1>
          <p className="text-muted-foreground mb-2">
            Your order has been received and the tandoor is breathing for you.
          </p>
          {id && (
            <p className="font-mono text-sm text-fire mb-10">Order #{id}</p>
          )}
          <p className="text-sm text-muted-foreground mb-10">
            We'll send a message when your meal is on its way — usually within 30–45 minutes.
          </p>
          <Link
            to="/"
            className="inline-block bg-ash text-bone px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:bg-fire transition-colors"
          >
            Back to the Hearth
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
