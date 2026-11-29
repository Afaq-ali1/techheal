import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { categories, products, type Category } from "@/data/products";
import { gbp, useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Refurbished Laptops, MacBooks & Phones — TechHeal" },
      {
        name: "description",
        content:
          "Buy fully tested refurbished laptops, MacBooks, phones and desktop PCs with battery health checks, 12-month warranty, UK delivery or in-store collection.",
      },
      { property: "og:title", content: "Shop Devices — TechHeal" },
      {
        property: "og:description",
        content:
          "Fully tested refurbished devices with battery checks and a 12-month warranty.",
      },
    ],
  }),
  component: ShopPage,
});

const maxPrice = Math.max(...products.map((p) => p.price));

function ShopPage() {
  const { add } = useCart();
  const [category, setCategory] = useState<Category | "All">("All");
  const [limit, setLimit] = useState(maxPrice);
  const [added, setAdded] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "All" || p.category === category) && p.price <= limit,
      ),
    [category, limit],
  );

  const addToCart = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    add(product);
    setAdded(id);
    setTimeout(() => setAdded((cur) => (cur === id ? null : cur)), 1500);
  };

  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Shop devices</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Every device is professionally refurbished, fully tested and battery
            health checked before it goes on sale. Delivered to your door or
            reserved for collection.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Category
              </h2>
              <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                {(["All", ...categories] as const).map((c) => (
                  <Button
                    key={c}
                    size="sm"
                    variant={category === c ? "hero" : "secondary"}
                    className="lg:w-full lg:justify-start"
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Max price
              </h2>
              <p className="mt-2 text-lg font-bold text-primary">
                {gbp(limit)}
              </p>
              <Slider
                className="mt-3"
                min={100}
                max={maxPrice}
                step={10}
                value={[limit]}
                onValueChange={(v) => setLimit(v[0] ?? maxPrice)}
                aria-label="Maximum price"
              />
            </div>
          </aside>

          <section aria-label="Products">
            <p className="text-sm text-muted-foreground">
              {visible.length} device{visible.length === 1 ? "" : "s"} available
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((p) => (
                <article
                  key={p.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card"
                >
                  <Link
                    to="/product/$productId"
                    params={{ productId: p.id }}
                    className="flex flex-1 flex-col"
                  >
                    <img
                      src={p.images?.[0] ?? p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {p.category}
                      </span>
                      <h3 className="mt-1 font-semibold hover:text-primary">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {p.specs}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.badges.map((b) => (
                          <Badge
                            key={b}
                            variant="outline"
                            className="border-primary/40 text-primary"
                          >
                            {b}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Link>
                  <div className="flex items-center justify-between px-5 pb-5">
                    <span className="text-xl font-bold text-primary">
                      {gbp(p.price)}
                    </span>
                    <Button
                      size="sm"
                      variant="hero"
                      onClick={() => addToCart(p.id)}
                    >
                      {added === p.id ? (
                        <>
                          <Check className="h-4 w-4" /> Added
                        </>
                      ) : (
                        "Add to Cart"
                      )}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            {visible.length === 0 && (
              <p className="mt-10 text-center text-muted-foreground">
                No devices match those filters — try raising the price limit.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
