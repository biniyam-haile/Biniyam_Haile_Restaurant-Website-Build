import {
  mysqlTable,
  serial,
  varchar,
  int,
  bigint,
  boolean,
  datetime,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/mysql-core";

/**
 * Café Fausse — database schema
 *
 * customers:    one row per customer (matched by email). The `newsletter`
 *               flag records whether they opted into the email newsletter.
 * reservations: one row per booking. `timeSlot` is stored as a plain
 *               "YYYY-MM-DD HH:MM:SS" local datetime string (mode "string")
 *               so a 7:00 PM booking is always 19:00:00 regardless of
 *               server timezone. Tables are numbered 1–30.
 */
export const customers = mysqlTable("customers", {
  id: serial("id").primaryKey(),
  // Empty string for newsletter-only signups (no name collected there)
  name: varchar("name", { length: 120 }).notNull().default(""),
  email: varchar("email", { length: 255 }).notNull().unique(),
  phone: varchar("phone", { length: 40 }),
  newsletter: boolean("newsletter").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const reservations = mysqlTable("reservations", {
  id: serial("id").primaryKey(),
  customerId: bigint("customer_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => customers.id),
  timeSlot: datetime("time_slot", { mode: "string" }).notNull(),
  tableNumber: int("table_number").notNull(),
  guests: int("guests").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  // NFR-5: a table can never be booked twice for the same slot,
  // enforced at the database level (guards against race conditions).
  },
  (t) => [uniqueIndex("uq_slot_table").on(t.timeSlot, t.tableNumber)],
);

export type Customer = typeof customers.$inferSelect;
export type Reservation = typeof reservations.$inferSelect;
