import { Link } from "react-router";
import { RESTAURANT, NAV_LINKS, HOURS } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      {/* Newsletter band */}
      <div className="border-b border-cream/15">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-14 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <p className="eyebrow !text-gold">Newsletter</p>
            <h2 className="mt-3 font-display text-3xl font-light md:text-4xl">
              Seasonal menus, first.
            </h2>
            <p className="mt-2 max-w-md text-sm text-cream/70">
              Join our list for new dishes, wine evenings, and private event
              announcements.
            </p>
          </div>
          <NewsletterForm dark />
        </div>
      </div>

      {/* Footer main */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl">
            Café <span className="italic">Fausse</span>
          </p>
          <p className="mt-4 max-w-xs text-sm text-cream/70">
            Traditional Italian flavors, modern culinary innovation — in the
            heart of Washington, DC since 2010.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-gold">Visit</p>
          <address className="mt-4 text-sm not-italic leading-7 text-cream/80">
            {RESTAURANT.address}
            <br />
            {RESTAURANT.city}
            <br />
            <a href={`tel:${RESTAURANT.phone.replace(/[^0-9]/g, "")}`} className="underline-offset-4 hover:underline">
              {RESTAURANT.phone}
            </a>
          </address>
          <div className="mt-4 text-sm text-cream/80">
            {HOURS.map((h) => (
              <p key={h.days} className="leading-7">
                <span className="text-cream/60">{h.days}:</span> {h.time}
              </p>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow !text-gold">Explore</p>
          <nav aria-label="Footer" className="mt-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="w-fit py-1 text-sm text-cream/80 underline-offset-4 hover:text-cream hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Café Fausse. All rights reserved.</p>
          <p>1234 Culinary Ave, Suite 100 · Washington, DC</p>
        </div>
      </div>
    </footer>
  );
}
