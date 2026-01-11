import express, { Request, Response } from 'express';
import cors from 'cors';
import { createHealthResponse, HealthResponse } from '@monorepo/shared';

const app = express();
const PORT = process.env.PORT || 3003;
const SERVICE_NAME = 'order-service';
const startTime = Date.now();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.json(createHealthResponse(SERVICE_NAME, startTime));
});

// Mock orders endpoint
app.get('/api/orders', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: [
      { id: 1, userId: 1, productIds: [1, 2], total: 1149.98, status: 'completed' },
      { id: 2, userId: 2, productIds: [3], total: 14.99, status: 'pending' },
    ]
  });
});

app.get('/api/orders/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  res.json({
    success: true,
    data: { id: Number(id), userId: 1, productIds: [1, 2], total: 1149.98, status: 'completed' }
  });
});

app.post('/api/orders', (req: Request, res: Response) => {
  const { userId, productIds } = req.body;
  res.status(201).json({
    success: true,
    data: { id: 3, userId, productIds, total: 0, status: 'pending' }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 ${SERVICE_NAME} running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
});
