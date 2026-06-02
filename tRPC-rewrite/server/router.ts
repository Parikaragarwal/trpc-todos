import { todoRouter } from "./routers/todo";
import { router, publicProcedure } from "./trpc";

export const appRouter = router({
  sayHello: publicProcedure.query(() => {
    return "Hello Parikar";
  }),
  todo: todoRouter,
});

export type AppRouter = typeof appRouter;