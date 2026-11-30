import { Link } from "react-router";
import { Reveal } from "@/components/Reveal";
import { MENU } from "@/lib/menu";

export default function Menu() {
  return (
    <>
      {/* Page header */}
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44">
          <p className="eyebrow">Café Fausse</p>
          <h1 className="display-xl mt-4">Menu</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Seasonal ingredients, classic Italian technique, and a modern
            palate. Ask your server about today's off-menu specials.
          </p>
        </div>
      </section>

      {/* Categories */}
      {MENU.map((cat, i) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`${cat.id}-heading`}
          className={i % 2 === 1 ? "border-b border-sand bg-secondary/40" : "border-b border-sand"}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-24">
            <Reveal>
              <h2 id={`${cat.id}-heading`} className="display-lg">
                {cat.title}
              </h2>
              {cat.note && (
                <p className="mt-4 text-sm text-muted-foreground">{cat.note}</p>
              )}
            </Reveal>
            <ul className="space-y-8">
              {cat.items.map((item, j) => (
                <Reveal key={item.name} as="li" delay={j * 60}>
                  <div className="flex items-baseline">
                    <h3 className="font-display text-2xl">{item.name}</h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="font-display text-2xl text-brand">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 max-w-md text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Note + CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 text-center md:px-8 md:py-24">
          <Reveal>
            <p className="mx-auto max-w-lg text-sm leading-7 text-muted-foreground">
              Please inform us of any allergies or dietary requirements — our
              kitchen is happy to accommodate. A 20% service charge is added
              to parties of six or more.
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
