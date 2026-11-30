import { createRouter, publicQuery } from "./middleware";
import { reservationRouter } from "./reservationRouter";
import { newsletterRouter } from "./newsletterRouter";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  reservation: reservationRouter,
  newsletter: newsletterRouter,
});

export type AppRouter = typeof appRouter;
