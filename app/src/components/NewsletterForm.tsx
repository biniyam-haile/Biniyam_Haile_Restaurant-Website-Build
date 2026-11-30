import { useState, type FormEvent } from "react";
import { trpc } from "@/providers/trpc";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * FR-15/FR-16 — newsletter signup with client-side email validation,
 * stored in the customers table via the newsletter.subscribe mutation.
 */
export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const subscribe = trpc.newsletter.subscribe.useMutation();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    subscribe.mutate(
      { email: value },
      {
        onSuccess: () => {
          setDone(true);
          setEmail("");
        },
        onError: (err) => setError(err.message),
      },
    );
  };

  if (done) {
    return (
      <p className={`py-3 text-sm font-medium ${dark ? "text-gold" : "text-brand"}`} role="status">
        Thank you — you're on the list. Watch your inbox for seasonal menus and events.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={dark ? "newsletter-email-footer" : "newsletter-email"}>
          Email address
        </label>
        <input
          id={dark ? "newsletter-email-footer" : "newsletter-email"}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`field flex-1 ${dark ? "!border-cream/40 !text-cream placeholder:!text-cream/50" : ""}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
        />
        <button type="submit" className={dark ? "btn-secondary !border-cream !text-cream hover:!bg-cream hover:!text-ink" : "btn-primary"} disabled={subscribe.isPending}>
          {subscribe.isPending ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className={`mt-2 text-sm ${dark ? "text-gold" : "text-destructive"}`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
