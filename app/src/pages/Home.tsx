import { Link } from "react-router";
import { Reveal } from "@/components/Reveal";
import { RESTAURANT, HOURS, AWARDS, REVIEWS, GALLERY_IMAGES } from "@/lib/site";
import { MENU } from "@/lib/menu";

export default function Home() {
  const marqueeImages = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

  return (
    <>
      {/* Split hero: text left, image right */}
      <section className="border-b border-sand">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="flex flex-col justify-center px-5 pb-12 pt-32 md:px-8 md:pb-20 md:pt-40">
            <p className="eyebrow">Fine Italian Dining · Washington, DC</p>
            <h1 className="mt-6 font-display text-6xl font-light leading-[0.95] tracking-tight md:text-8xl">
              Café
              <br />
              <span className="italic">Fausse</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Traditional Italian flavors meet modern culinary innovation.
              Founded in 2010 by Chef Antonio Rossi and restaurateur Maria
              Lopez.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/reservations" className="btn-primary">
                Book a Table
              </Link>
              <Link to="/menu" className="btn-secondary">
                View the Menu
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] border-t border-sand md:border-l md:border-t-0">
            <img
              src="/images/home-cafe-fausse.webp"
              alt="The dining room of Café Fausse set for evening service"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Info bar: hours / address / reserve */}
      <section aria-label="Visit information" className="border-b border-sand">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          <Reveal className="border-b border-sand px-5 py-10 md:border-b-0 md:border-r md:px-8">
            <p className="eyebrow">Hours</p>
            {HOURS.map((h) => (
              <p key={h.days} className="mt-3 text-sm leading-7">
                <span className="font-semibold">{h.days}</span>
                <br />
                <span className="text-muted-foreground">{h.time}</span>
              </p>
            ))}
          </Reveal>
          <Reveal delay={80} className="border-b border-sand px-5 py-10 md:border-b-0 md:border-r md:px-8">
            <p className="eyebrow">Find Us</p>
            <address className="mt-3 text-sm not-italic leading-7 text-muted-foreground">
              {RESTAURANT.address}
              <br />
              {RESTAURANT.city}
              <br />
              <a
                href={`tel:${RESTAURANT.phone.replace(/[^0-9]/g, "")}`}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {RESTAURANT.phone}
              </a>
            </address>
          </Reveal>
          <Reveal delay={160} className="flex flex-col justify-center px-5 py-10 md:px-8">
            <p className="eyebrow">Reservations</p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Thirty tables, one unforgettable evening. We seat nightly from
              5:00 PM.
            </p>
            <Link
              to="/reservations"
              className="mt-4 w-fit text-sm font-semibold uppercase tracking-[0.14em] text-brand underline underline-offset-8 hover:text-ink"
            >
              Reserve online →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Image marquee */}
      <section aria-label="Atmosphere" className="overflow-hidden border-b border-sand py-6">
        <div className="marquee-track gap-6">
          {marqueeImages.map((img, i) => (
            <img
              key={`${img.src}-${i}`}
              src={img.src}
              alt={i < GALLERY_IMAGES.length ? img.alt : ""}
              aria-hidden={i >= GALLERY_IMAGES.length}
              className="h-48 w-72 flex-none object-cover md:h-64 md:w-96"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      {/* Menu teaser */}
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="eyebrow">The Kitchen</p>
            <h2 className="display-lg mt-4 max-w-2xl">
              A menu built on <span className="italic">craft</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {MENU.slice(0, 2).map((cat) => (
              <Reveal key={cat.id}>
                <h3 className="font-display text-2xl italic">{cat.title}</h3>
                <ul className="mt-5 space-y-5">
                  {cat.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline">
                        <span className="font-semibold">{item.name}</span>
                        <span className="leader" aria-hidden="true" />
                        <span className="font-display text-lg">{item.price}</span>
                      </div>
                      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/menu" className="btn-secondary">
              Full Menu
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Awards & reviews strip (dark) */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <p className="eyebrow !text-gold">Recognition</p>
            <h2 className="display-lg mt-4">Awards &amp; praise</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden bg-cream/15 md:grid-cols-3">
            {AWARDS.map((award, i) => (
              <Reveal key={award.title} delay={i * 80} className="bg-ink p-8">
                <p className="font-display text-4xl font-light text-gold">{award.year}</p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em]">
                  {award.title}
                </p>
                {award.source && (
                  <p className="mt-1 text-xs text-cream/60">{award.source}</p>
                )}
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.source} delay={i * 80} as="figure">
                <blockquote className="font-display text-2xl font-light italic leading-snug">
                  “{review.quote}”
                </blockquote>
                <figcaption className="eyebrow mt-4 !text-gold">
                  — {review.source}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
          <Reveal>
            <h2 className="display-lg text-balance">Join us for dinner</h2>
            <p className="mx-auto mt-6 max-w-md text-muted-foreground">
              We seat every evening from 5:00 PM — until 11:00 PM Monday
              through Saturday, and 9:00 PM on Sundays.
            </p>
            <div className="mt-10 flex justify-center">
              <Link to="/reservations" className="btn-primary">
                Book a Table
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
