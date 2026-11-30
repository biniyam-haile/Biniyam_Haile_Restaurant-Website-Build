import { useMemo, useState, type FormEvent } from "react";
import { trpc } from "@/providers/trpc";
import { Reveal } from "@/components/Reveal";
import {
  slotsForDate,
  todayStr,
  formatSlotTime,
  formatDateLong,
  RESTAURANT,
} from "@contracts/restaurant";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormState = {
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  newsletter: boolean;
};

type Booking = {
  reservationId?: number;
  tableNumber: number;
  timeSlot: string;
  guests: number;
  name: string;
};

export default function Reservations() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    guests: 2,
    date: "",
    time: "",
    newsletter: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [booking, setBooking] = useState<Booking | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const minDate = todayStr();
  const slots = useMemo(
    () => (form.date ? slotsForDate(form.date) : []),
    [form.date],
  );

  // FR-7 support: live availability per slot for the chosen date
  const availability = trpc.reservation.availability.useQuery(
    { date: form.date },
    { enabled: Boolean(form.date) && form.date >= minDate },
  );
  const remainingFor = (time: string) =>
    availability.data?.slots.find((s) => s.time === time)?.remaining;

  const create = trpc.reservation.create.useMutation();

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setServerError(null);
  };

  const validate = (): boolean => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.date) next.date = "Please choose a date.";
    else if (form.date < minDate) next.date = "That date has already passed.";
    if (!form.time) next.time = "Please choose a time.";
    else if (slots.length > 0 && !slots.includes(form.time))
      next.time = "That slot is outside our seating hours.";
    if (form.guests < 1 || form.guests > 20)
      next.guests = "Between 1 and 20 guests, please.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    create.mutate(
      {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        guests: form.guests,
        date: form.date,
        time: form.time,
        newsletter: form.newsletter,
      },
      {
        onSuccess: (result) => {
          setBooking(result);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onError: (err) => setServerError(err.message),
      },
    );
  };

  const startOver = () => {
    setBooking(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      guests: 2,
      date: "",
      time: "",
      newsletter: false,
    });
  };

  return (
    <>
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44">
          <p className="eyebrow">Café Fausse</p>
          <h1 className="display-xl mt-4">Reservations</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Thirty tables, seated hourly from 5:00 PM. Choose your evening and
            we'll do the rest.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-8 md:py-24">
          {/* Form / confirmation */}
          <div>
            {booking ? (
              <Reveal className="border border-sand bg-gold/40 p-8 md:p-12">
                <p className="eyebrow">Reservation confirmed</p>
                <h2 className="mt-4 font-display text-4xl font-light">
                  See you soon, {booking.name.split(" ")[0]}.
                </h2>
                <dl className="mt-8 space-y-4 text-sm">
                  <div className="flex justify-between border-b border-sand pb-3">
                    <dt className="text-muted-foreground">Date</dt>
                    <dd className="font-semibold">
                      {formatDateLong(booking.timeSlot.slice(0, 10))}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-sand pb-3">
                    <dt className="text-muted-foreground">Time</dt>
                    <dd className="font-semibold">
                      {formatSlotTime(booking.timeSlot.slice(11, 16))}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-sand pb-3">
                    <dt className="text-muted-foreground">Guests</dt>
                    <dd className="font-semibold">{booking.guests}</dd>
                  </div>
                  <div className="flex justify-between border-b border-sand pb-3">
                    <dt className="text-muted-foreground">Your table</dt>
                    <dd className="font-display text-xl">
                      Table № {booking.tableNumber}
                    </dd>
                  </div>
                  {booking.reservationId !== undefined && (
                    <div className="flex justify-between pb-1">
                      <dt className="text-muted-foreground">Confirmation</dt>
                      <dd className="font-mono text-xs">
                        CF-{String(booking.reservationId).padStart(5, "0")}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="mt-6 text-sm text-muted-foreground">
                  A confirmation will be sent to your email. To change or cancel,
                  call us at {RESTAURANT.phone}.
                </p>
                <button type="button" onClick={startOver} className="btn-secondary mt-8">
                  Make another reservation
                </button>
              </Reveal>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-date" className="eyebrow mb-2 block">
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      className="field"
                      min={minDate}
                      value={form.date}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, date: e.target.value, time: "" }))
                      }
                      aria-invalid={errors.date ? true : undefined}
                    />
                    {errors.date && (
                      <p className="mt-2 text-sm text-destructive" role="alert">{errors.date}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-time" className="eyebrow mb-2 block">
                      Time Slot
                    </label>
                    <select
                      id="res-time"
                      className="field bg-cream"
                      value={form.time}
                      onChange={(e) => set("time", e.target.value)}
                      disabled={!form.date}
                      aria-invalid={errors.time ? true : undefined}
                    >
                      <option value="">
                        {form.date ? "Select a time" : "Choose a date first"}
                      </option>
                      {slots.map((time) => {
                        const remaining = remainingFor(time);
                        const full = remaining === 0;
                        return (
                          <option key={time} value={time} disabled={full}>
                            {formatSlotTime(time)}
                            {remaining !== undefined &&
                              (full ? " — fully booked" : ` — ${remaining} tables left`)}
                          </option>
                        );
                      })}
                    </select>
                    {errors.time && (
                      <p className="mt-2 text-sm text-destructive" role="alert">{errors.time}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-guests" className="eyebrow mb-2 block">
                      Number of Guests
                    </label>
                    <select
                      id="res-guests"
                      className="field bg-cream"
                      value={form.guests}
                      onChange={(e) => set("guests", Number(e.target.value))}
                    >
                      {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="mt-2 text-sm text-destructive" role="alert">{errors.guests}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-name" className="eyebrow mb-2 block">
                      Your Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      className="field"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                    />
                    {errors.name && (
                      <p className="mt-2 text-sm text-destructive" role="alert">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-email" className="eyebrow mb-2 block">
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      className="field"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={errors.email ? true : undefined}
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-destructive" role="alert">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="res-phone" className="eyebrow mb-2 block">
                      Phone <span className="normal-case text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      className="field"
                      placeholder="(202) 555-0000"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </div>
                </div>

                <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={form.newsletter}
                    onChange={(e) => set("newsletter", e.target.checked)}
                    className="h-5 w-5 accent-[#8a5a1e]"
                  />
                  Keep me posted on seasonal menus and events
                </label>

                {serverError && (
                  <p className="mt-6 border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary mt-8 w-full sm:w-auto"
                  disabled={create.isPending}
                >
                  {create.isPending ? "Checking availability…" : "Confirm Reservation"}
                </button>
              </form>
            )}
          </div>

          {/* Side info */}
          <Reveal className="h-fit border border-sand p-8">
            <p className="eyebrow">Good to know</p>
            <ul className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Seating hours.</span>{" "}
                Monday–Saturday 5:00 PM – 11:00 PM; Sunday 5:00 PM – 9:00 PM.
                Last seating one hour before close.
              </li>
              <li>
                <span className="font-semibold text-foreground">Tables.</span>{" "}
                We have {RESTAURANT.totalTables} tables; your table number is
                assigned automatically when your booking is confirmed.
              </li>
              <li>
                <span className="font-semibold text-foreground">Large parties.</span>{" "}
                For more than 20 guests, please call {RESTAURANT.phone}.
              </li>
              <li>
                <span className="font-semibold text-foreground">Fully booked?</span>{" "}
                The form shows live availability — greyed-out slots are full.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
