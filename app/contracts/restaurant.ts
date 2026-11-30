/**
 * Shared restaurant constants — imported by BOTH frontend and backend.
 * Single source of truth for contact info, opening hours and the
 * time-slot model used by the reservation system.
 */

export const RESTAURANT = {
  name: "Café Fausse",
  address: "1234 Culinary Ave, Suite 100",
  city: "Washington, DC 20002",
  phone: "(202) 555-4567",
  email: "reservations@cafefausse.com",
  totalTables: 30,
} as const;

/** Opening hours per weekday (0 = Sunday). Times are 24h local. */
export const OPENING_HOURS: Record<number, { open: number; close: number }> = {
  0: { open: 17, close: 21 }, // Sunday 5:00 PM – 9:00 PM
  1: { open: 17, close: 23 }, // Monday–Saturday 5:00 PM – 11:00 PM
  2: { open: 17, close: 23 },
  3: { open: 17, close: 23 },
  4: { open: 17, close: 23 },
  5: { open: 17, close: 23 },
  6: { open: 17, close: 23 },
};

/** "YYYY-MM-DD" -> weekday (0 = Sunday), timezone-independent. */
export function weekdayOf(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/**
 * Bookable seating slots for a date: hourly from opening until one hour
 * before close (a party seated at close would have no time to dine).
 * Returns "HH:MM" strings, e.g. ["17:00", "18:00", ...].
 */
export function slotsForDate(dateStr: string): string[] {
  const hours = OPENING_HOURS[weekdayOf(dateStr)];
  if (!hours) return [];
  const slots: string[] = [];
  for (let h = hours.open; h < hours.close; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
  }
  return slots;
}

/** Today's date as "YYYY-MM-DD" (server/browser local time). */
export function todayStr(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export function formatSlotTime(time: string): string {
  const [h] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12) + 1;
  return `${hour12}:00 ${suffix}`;
}

export function formatDateLong(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
