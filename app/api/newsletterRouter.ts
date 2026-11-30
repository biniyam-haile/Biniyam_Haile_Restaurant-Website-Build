import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { upsertCustomer } from "./queries/restaurant";

export const newsletterRouter = createRouter({
  /**
   * FR-15/FR-16: newsletter signup with email validation, stored in the
   * customers table (newsletter flag) for future marketing emails.
   */
  subscribe: publicQuery
    .input(
      z.object({
        email: z.string().trim().email("Please enter a valid email address"),
      }),
    )
    .mutation(async ({ input }) => {
      await upsertCustomer({ email: input.email, newsletter: true });
      return { ok: true as const };
    }),
});
