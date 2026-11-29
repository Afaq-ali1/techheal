import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { site } from "@/data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/repair", label: "Repair Services" },
  { to: "/shop", label: "Shop Devices" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            UK repair specialists and refurbished device sellers. Every device
            fully tested, battery checked and backed by a 12-month warranty.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-foreground">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold text-foreground">Visit us</h2>
          <address className="mt-4 space-y-1 text-sm not-italic text-muted-foreground">
            <p>{site.address.line1}</p>
            <p>
              {site.address.line2}, {site.address.postcode}
            </p>
            <p>
              <a
                href={site.phoneHref}
                className="transition-colors hover:text-primary"
              >
                {site.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-primary"
              >
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TechHeal. Repair · Service · Solutions.
      </div>
    </footer>
  );
}
