import express, { Request, Response } from 'express';
import cors from 'cors';
import { createHealthResponse, HealthResponse } from '@monorepo/shared';

const app = express();
const PORT = process.env.PORT || 3001;
const SERVICE_NAME = 'user-service';
const startTime = Date.now();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.json(createHealthResponse(SERVICE_NAME, startTime));
});

// Mock users endpoint
app.get('/api/users', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    ]
  });
});

app.get('/api/users/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  res.json({
    success: true,
    data: { id: Number(id), name: 'John Doe', email: 'john@example.com' }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 ${SERVICE_NAME} running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
});
