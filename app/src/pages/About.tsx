import { Link } from "react-router";
import { Reveal } from "@/components/Reveal";

const FOUNDERS = [
  {
    name: "Chef Antonio Rossi",
    role: "Co-founder · Executive Chef",
    bio: "Trained in Bologna and raised on his grandmother's Sunday ragù, Antonio spent fifteen years in Michelin-starred kitchens across Italy before bringing his craft to Washington. His cooking honors tradition while never being bound by it.",
  },
  {
    name: "Maria Lopez",
    role: "Co-founder · Restaurateur",
    bio: "Maria shaped the room around Antonio's food — the light, the pace, the way a guest is greeted. A third-generation restaurateur, she believes hospitality is the ingredient you can't plate but always taste.",
  },
] as const;

const VALUES = [
  {
    title: "Unforgettable dining",
    body: "Every detail — the pour, the pacing, the final espresso — is choreographed so the evening stays with you long after you leave.",
  },
  {
    title: "Excellent food",
    body: "Classical Italian technique applied with a modern hand. Menus change with the seasons; standards never do.",
  },
  {
    title: "Locally sourced",
    body: "We work with farms and purveyors across the Mid-Atlantic, buying whole animals, day-boat fish, and produce at its peak.",
  },
] as const;

export default function About() {
  return (
    <>
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44">
          <p className="eyebrow">Since 2010</p>
          <h1 className="display-xl mt-4">About Us</h1>
        </div>
      </section>

      {/* History */}
      <section className="border-b border-sand">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-24">
          <Reveal>
            <h2 className="display-lg">Our story</h2>
            <p className="mt-6 text-lg leading-relaxed">
              Founded in 2010 by Chef Antonio Rossi and restaurateur Maria
              Lopez, Café Fausse blends traditional Italian flavors with
              modern culinary innovation.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              What began as a thirty-seat dining room on Culinary Avenue has
              become one of Washington's most celebrated tables. Our mission
              is unchanged: to provide an unforgettable dining experience that
              reflects both quality and creativity.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The name — a wink at "faux" — reminds us not to take ourselves
              too seriously. The food, we take very seriously indeed.
            </p>
          </Reveal>
          <Reveal delay={120} className="relative min-h-[300px]">
            <img
              src="/images/gallery-cafe-interior.webp"
              alt="Inside Café Fausse — chandeliers, white tablecloths, warm light"
              className="h-full w-full border border-sand object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Founders */}
      <section className="border-b border-sand bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="eyebrow">The Founders</p>
            <h2 className="display-lg mt-4">Two people, one table</h2>
          </Reveal>
          <div className="mt-12 grid gap-px border border-sand bg-sand md:grid-cols-2">
            {FOUNDERS.map((founder, i) => (
              <Reveal key={founder.name} delay={i * 100} className="bg-cream p-8 md:p-12">
                <p className="font-display text-3xl">{founder.name}</p>
                <p className="eyebrow mt-2">{founder.role}</p>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {founder.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="eyebrow">Our Commitment</p>
            <h2 className="display-lg mt-4">What we stand by</h2>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 80} className="border-t border-ink pt-6">
                <h3 className="font-display text-2xl italic">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {value.body}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link to="/reservations" className="btn-primary">
              Experience it — Book a Table
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
