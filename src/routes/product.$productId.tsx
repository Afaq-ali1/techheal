import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { gbp, useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/product/$productId")({
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  const product = products.find((item) => item.id === productId);
  const { add } = useCart();
  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/shop" className="mt-5 inline-block text-primary underline">
          Back to the shop
        </Link>
      </main>
    );
  }

  const images = product.images?.length ? product.images : [product.image];
  const showImage = (index: number) => {
    setCurrentImage((index + images.length) % images.length);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        to="/shop"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <section aria-label={`${product.name} photos`}>
          <div className="group relative aspect-square overflow-hidden rounded-xl bg-transparent">
            <img
              src={images[currentImage]}
              alt={`${product.name} photo ${currentImage + 1}`}
              className="h-full w-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => showImage(currentImage - 1)}
                  aria-label="Previous product photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow hover:bg-background"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => showImage(currentImage + 1)}
                  aria-label="Next product photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow hover:bg-background"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => showImage(index)}
                  aria-label={`View photo ${index + 1}`}
                  aria-pressed={currentImage === index}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-card ${currentImage === index ? "border-primary" : "border-border"}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-5 text-3xl font-bold text-primary">
            {gbp(product.price)}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <Badge key={badge} variant="outline" className="border-primary/40 text-primary">
                {badge}
              </Badge>
            ))}
          </div>
          <div className="mt-7 border-t border-border pt-6">
            <h2 className="text-lg font-semibold">Product details</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {product.specs}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" variant="hero" onClick={() => add(product)}>
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Fully tested and ready to use. Contact us if you need more
            information about this product.
          </p>
        </section>
      </div>
    </main>
  );
}
