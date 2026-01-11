import express, { Request, Response } from 'express';
import cors from 'cors';
import { createHealthResponse, HealthResponse } from '@monorepo/shared';

const app = express();
const PORT = process.env.PORT || 3002;
const SERVICE_NAME = 'product-service';
const startTime = Date.now();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.json(createHealthResponse(SERVICE_NAME, startTime));
});

// Mock products endpoint
app.get('/api/products', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
      { id: 2, name: 'Headphones', price: 149.99, category: 'Electronics' },
      { id: 3, name: 'Coffee Mug', price: 14.99, category: 'Home' },
    ]
  });
});

app.get('/api/products/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  res.json({
    success: true,
    data: { id: Number(id), name: 'Laptop', price: 999.99, category: 'Electronics' }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 ${SERVICE_NAME} running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
});
