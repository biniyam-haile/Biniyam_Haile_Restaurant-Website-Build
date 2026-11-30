import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router";
import { RESTAURANT, NAV_LINKS } from "@/lib/site";

function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className={`font-display text-2xl leading-none tracking-tight ${
        inverted ? "text-cream" : "text-ink"
      }`}
      aria-label="Café Fausse — home"
    >
      Café <span className="italic">Fausse</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Esc closes the overlay; lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Wordmark />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className="nav-link text-ink">
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/reservations"
            className="btn-primary !min-h-0 !px-5 !py-2.5"
          >
            Book a Table
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile full-screen menu — portaled to <body> because the header's
          backdrop-blur creates a containing block that would trap `fixed` */}
      {open &&
        createPortal(
          <div
            id="mobile-menu"
            className="fixed inset-0 z-30 flex flex-col bg-ink pt-16 text-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-2 px-8"
          >
            {NAV_LINKS.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="border-b border-cream/15 py-4 font-display text-4xl font-light transition-colors hover:text-gold"
                style={{ transitionDelay: `${i * 20}ms` }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="px-8 pb-10 text-sm text-cream/70">
            <p>{RESTAURANT.address}, {RESTAURANT.city}</p>
            <p className="mt-1">{RESTAURANT.phone}</p>
          </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
