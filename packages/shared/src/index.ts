export interface HealthResponse {
  status: 'ok' | 'error';
  service: string;
  timestamp: string;
  uptime: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const createHealthResponse = (serviceName: string, startTime: number): HealthResponse => ({
  status: 'ok',
  service: serviceName,
  timestamp: new Date().toISOString(),
  uptime: Math.floor((Date.now() - startTime) / 1000)
});
