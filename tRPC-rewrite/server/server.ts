import express from 'express';
import cors from 'cors';
import { createExpressMiddleware } from '@trpc/server/adapters/express';

import { appRouter } from './router';
import { connectDb } from './config/db';

await connectDb();

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use(
  '/',
  createExpressMiddleware({
    router: appRouter,
  })
);

app.listen(3520, () => {
  console.log('Server listening on port 3520');
});