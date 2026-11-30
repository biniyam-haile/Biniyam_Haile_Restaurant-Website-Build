import { eq } from "drizzle-orm";
import { getDb } from "./connection";
import { customers, reservations } from "@db/schema";

/**
 * Insert a new customer, or update the existing row (matched by email).
 * A customer who reserves twice keeps a single record; their latest
 * name/phone and the newsletter flag are refreshed.
 */
export async function upsertCustomer(data: {
  name?: string;
  email: string;
  phone?: string | null;
  newsletter: boolean;
}) {
  const db = getDb();
  await db
    .insert(customers)
    .values({
      name: data.name ?? "",
      email: data.email,
      phone: data.phone ?? null,
      newsletter: data.newsletter,
    })
    .onDuplicateKeyUpdate({
      set: {
        ...(data.name ? { name: data.name } : {}),
        ...(data.phone ? { phone: data.phone } : {}),
        // Once subscribed, never silently unsubscribe via another form.
        ...(data.newsletter ? { newsletter: true } : {}),
      },
    });
  const [row] = await db
    .select()
    .from(customers)
    .where(eq(customers.email, data.email))
    .limit(1);
  return row;
}

/** Table numbers already taken for a time slot ("YYYY-MM-DD HH:MM:SS"). */
export async function getBookedTables(slotKey: string): Promise<number[]> {
  const rows = await getDb()
    .select({ tableNumber: reservations.tableNumber })
    .from(reservations)
    .where(eq(reservations.timeSlot, slotKey));
  return rows.map((r) => r.tableNumber);
}

export async function insertReservation(data: {
  customerId: number;
  slotKey: string;
  tableNumber: number;
  guests: number;
}) {
  const result = await getDb()
    .insert(reservations)
    .values({
      customerId: data.customerId,
      timeSlot: data.slotKey,
      tableNumber: data.tableNumber,
      guests: data.guests,
    })
    .$returningId();
  return result[0]?.id;
}
