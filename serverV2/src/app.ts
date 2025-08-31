import express, { Express } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import Routes from '@routes';
import { logRequest } from '@middleware/logReuest.middleware';

dotenv.config();

const { PORT = 8000, MONGO_HOST } = process.env;

if (!MONGO_HOST) {
  // eslint-disable-next-line no-console
  console.error('MONGO_HOST не найдены');
  process.exit(1);
}

mongoose.set('strictQuery', false);
mongoose
  .connect(MONGO_HOST)
  .then(() => {
    const app = express();

    app.use(
      cors({
        origin: true,
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization'],
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      }),
    );

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    // app.use('/', logRequest);

    Routes(app);
    app.listen(PORT);
    // eslint-disable-next-line no-console
    console.info(
      ` Connect to MongoDB successfully. \n
      Server is running on: http://localhost:${PORT}`,
    );
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error('Error connecting to MongoDB: \n', 'red', error);
    process.exit(1);
  });
