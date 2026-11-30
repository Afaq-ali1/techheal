import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  Store,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { gbp, useCart } from "@/lib/cart-context";
import { sendOrder } from "@/lib/send-order";

export function CartSheet() {
  const { lines, count, total, setQty, remove, clear } = useCart();
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<null | "deliver" | "collect">(null);
  const [placed, setPlaced] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");

  const checkout = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const result = await sendOrder({
        data: {
          name,
          phone,
          address,
          website,
          items: lines.map(({ product, qty }) => ({
            name: product.name,
            qty,
            price: product.price,
          })),
          total,
        },
      });
      if (!result.ok) {
        setError(
          result.error ?? "We couldn't place your order. Please try again.",
        );
        return;
      }
      setPlaced(true);
      clear();
    } catch {
      setError("We couldn't place your order. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value || lines.length > 0) {
          setPlaced(false);
          setMethod(null);
        }
      }}
    >
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`Cart, ${count} items`}
        >
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
              {count}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col bg-surface sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your basket</SheetTitle>
          <SheetDescription>
            Every device is fully tested and battery checked before it leaves
            the shop.
          </SheetDescription>
        </SheetHeader>
        {placed ? (
          <div className="mt-8 rounded-xl border border-primary/40 bg-primary/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-3 text-lg font-semibold">Order placed</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your order has been sent to the shop. We’ll contact you to confirm
              the details.
            </p>
            <Button
              className="mt-5"
              variant="outlineAccent"
              onClick={() => {
                setOpen(false);
                setPlaced(false);
                setMethod(null);
              }}
            >
              Continue browsing
            </Button>
          </div>
        ) : lines.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Your basket is empty.
            </p>
            <Button
              asChild
              variant="hero"
              className="mt-4"
              onClick={() => setOpen(false)}
            >
              <Link to="/shop">Shop devices</Link>
            </Button>
          </div>
        ) : method ? (
          <form
            onSubmit={checkout}
            className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto"
          >
            <div className="grid gap-2">
              <Label htmlFor="order-name">Full name</Label>
              <Input
                id="order-name"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="order-phone">Phone number</Label>
              <Input
                id="order-phone"
                required
                minLength={5}
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="order-address">
                {method === "deliver" ? "Delivery address" : "Address"}
              </Label>
              <textarea
                id="order-address"
                required
                minLength={5}
                maxLength={300}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                autoComplete="street-address"
                rows={3}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="absolute -left-[10000px]" aria-hidden="true">
              <Label htmlFor="order-website">Leave blank</Label>
              <Input
                id="order-website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Payment is cash on delivery.
            </p>
            <p className="text-sm">
              {method === "deliver" ? "Delivery" : "Reserve & collect"} · Total:{" "}
              <strong>{gbp(total)}</strong>
            </p>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="mt-auto grid gap-2 pt-2">
              <Button type="submit" variant="hero" size="lg" disabled={sending}>
                {sending ? "Sending order…" : "Place order"}
              </Button>
              <Button
                type="button"
                variant="outlineAccent"
                onClick={() => setMethod(null)}
                disabled={sending}
              >
                Back to basket
              </Button>
            </div>
          </form>
        ) : (
          <>
            <ul className="-mx-1 mt-4 flex-1 space-y-3 overflow-y-auto px-1">
              {lines.map(({ product, qty }) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-lg border border-border bg-card p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-16 w-16 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {product.name}
                    </p>
                    <p className="text-sm text-primary">{gbp(product.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-7 w-7"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => setQty(product.id, qty - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm">{qty}</span>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-7 w-7"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => setQty(product.id, qty + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="ml-auto h-7 w-7 text-muted-foreground"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => remove(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Total</span>
                <span className="text-primary">{gbp(total)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Choose how you'd like to receive your order.
              </p>
              <div className="mt-4 grid gap-2">
                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => setMethod("deliver")}
                >
                  <Truck className="h-4 w-4" /> Deliver to me
                </Button>
                <Button
                  variant="outlineAccent"
                  size="lg"
                  onClick={() => setMethod("collect")}
                >
                  <Store className="h-4 w-4" /> Reserve &amp; pick up in shop
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
