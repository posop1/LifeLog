import express, { Request, Response } from 'express';
import { config } from './config';
import { AppDataSource } from './config/dataSource';
import { errorHandler, corsMiddleware } from './middleware';
import { createHealthResponse, HealthResponse } from '@monorepo/shared';

const app = express();
const PORT = config.port;
const SERVICE_NAME = 'user-service';
const startTime = Date.now();

app.use(corsMiddleware);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: `API - ${SERVICE_NAME} is running`,
  });
});

// Health check endpoint
app.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.json(createHealthResponse(SERVICE_NAME, startTime));
});

app.use(errorHandler);

// Mock products endpoint
// app.get('/api/products', (_req: Request, res: Response) => {
//   res.json({
//     success: true,
//     data: [
//       { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
//       { id: 2, name: 'Headphones', price: 149.99, category: 'Electronics' },
//       { id: 3, name: 'Coffee Mug', price: 14.99, category: 'Home' },
//     ]
//   });
// });

app.listen(PORT, () => {
  console.log(`🚀 ${SERVICE_NAME} running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
});

const startServer = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    console.log('Database connected successfully');

    app.listen(config.port, () => {
      console.log(`Server listening on port ${config.port} in ${config.nodeEnv} mode`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

startServer();
