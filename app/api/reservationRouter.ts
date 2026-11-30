import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import {
  RESTAURANT,
  slotsForDate,
  todayStr,
  weekdayOf,
} from "@contracts/restaurant";
import {
  upsertCustomer,
  getBookedTables,
  insertReservation,
} from "./queries/restaurant";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD");
const timeSchema = z
  .string()
  .regex(/^\d{2}:\d{2}$/, "Time must be HH:MM");

/** Validate that a slot is real, within opening hours, and in the future. */
function assertValidSlot(date: string, time: string) {
  if (date < todayStr()) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Reservations cannot be made for a past date.",
    });
  }
  if (!slotsForDate(date).includes(time)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message:
        weekdayOf(date) === 0
          ? "On Sundays we seat between 5:00 PM and 8:00 PM."
          : "We seat between 5:00 PM and 10:00 PM.",
    });
  }
  const slotDate = new Date(`${date}T${time}:00`);
  if (slotDate.getTime() <= Date.now()) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "That time slot has already passed — please pick a later one.",
    });
  }
}

export const reservationRouter = createRouter({
  /**
   * Remaining tables per slot for a date — lets the form disable full
   * slots and show "n tables left" hints before the user submits.
   */
  availability: publicQuery
    .input(z.object({ date: dateSchema }))
    .query(async ({ input }) => {
      const slots = slotsForDate(input.date);
      const result = await Promise.all(
        slots.map(async (time) => {
          const booked = await getBookedTables(`${input.date} ${time}:00`);
          return {
            time,
            remaining: Math.max(0, RESTAURANT.totalTables - booked.length),
          };
        }),
      );
      return { date: input.date, slots: result };
    }),

  /**
   * Book a table: validate the slot, upsert the customer, assign a random
   * free table (of 30) and store the reservation. The unique index on
   * (timeSlot, tableNumber) plus the retry loop prevents double bookings
   * even under concurrent submissions (NFR-5).
   */
  create: publicQuery
    .input(
      z.object({
        name: z.string().trim().min(1, "Name is required").max(120),
        email: z.string().trim().email("Please enter a valid email address"),
        phone: z.string().trim().max(40).optional(),
        guests: z.number().int().min(1).max(20),
        date: dateSchema,
        time: timeSchema,
        newsletter: z.boolean().default(false),
      }),
    )
    .mutation(async ({ input }) => {
      assertValidSlot(input.date, input.time);
      const slotKey = `${input.date} ${input.time}:00`;

      const customer = await upsertCustomer({
        name: input.name,
        email: input.email,
        phone: input.phone || null,
        newsletter: input.newsletter,
      });

      // Try up to 4 times: re-check availability, pick a random free table.
      for (let attempt = 0; attempt < 4; attempt++) {
        const booked = new Set(await getBookedTables(slotKey));
        const free: number[] = [];
        for (let t = 1; t <= RESTAURANT.totalTables; t++) {
          if (!booked.has(t)) free.push(t);
        }
        if (free.length === 0) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message:
              "Sorry, that time slot is fully booked. Please choose another time.",
          });
        }
        const tableNumber = free[Math.floor(Math.random() * free.length)];
        try {
          const id = await insertReservation({
            customerId: customer.id,
            slotKey,
            tableNumber,
            guests: input.guests,
          });
          return {
            reservationId: id,
            tableNumber,
            timeSlot: slotKey,
            guests: input.guests,
            name: input.name,
          };
        } catch (err: unknown) {
          // MySQL duplicate key (1062): another request grabbed the same
          // table for this slot between our check and insert — retry.
          const errno = (err as { cause?: { errno?: number } })?.cause?.errno;
          if (errno === 1062) continue;
          throw err;
        }
      }
      throw new TRPCError({
        code: "CONFLICT",
        message: "That time slot just filled up — please try another time.",
      });
    }),
});
