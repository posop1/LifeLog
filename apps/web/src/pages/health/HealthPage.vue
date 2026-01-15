<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { HealthResponse } from '@monorepo/shared';

interface ServiceHealth extends HealthResponse {
  url: string;
}

const services = ref<ServiceHealth[]>([]);
const loading = ref(true);

const checkPassword = () => {
  const prompt = window.prompt('Enter the password to access the health page:');
  if (prompt !== import.meta.env.VITE_HEALTH_PAGE_PASSWORD) {
    window.location.href = '/';
  }
};

const checkHealth = async () => {
  loading.value = true;
  const serviceEndpoints = [{ name: 'user-service', url: 'http://localhost:3001/health' }];

  const results: ServiceHealth[] = [];

  for (const endpoint of serviceEndpoints) {
    try {
      const response = await fetch(endpoint.url);
      const data: HealthResponse = await response.json();
      results.push({ ...data, url: endpoint.url });
    } catch {
      results.push({
        status: 'error',
        service: endpoint.name,
        timestamp: new Date().toISOString(),
        uptime: 0,
        url: endpoint.url,
      });
    }
  }

  services.value = results;
  loading.value = false;
};

onMounted(() => {
  checkPassword();

  checkHealth();
});
</script>

<template>
  <div class="home">
    <h2>Services Health Dashboard</h2>

    <button @click="checkHealth" :disabled="loading" class="refresh-btn">
      {{ loading ? 'Checking...' : '🔄 Refresh' }}
    </button>

    <div class="services-grid">
      <div
        v-for="service in services"
        :key="service.service"
        class="service-card"
        :class="{ healthy: service.status === 'ok', unhealthy: service.status === 'error' }">
        <div class="service-header">
          <span class="status-indicator"></span>
          <h3>{{ service.service }}</h3>
        </div>
        <div class="service-details">
          <p><strong>Status:</strong> {{ service.status }}</p>
          <p><strong>Uptime:</strong> {{ service.uptime }}s</p>
          <p><strong>URL:</strong> {{ service.url }}</p>
          <p><strong>Last Check:</strong> {{ new Date(service.timestamp).toLocaleTimeString() }}</p>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">Loading services...</div>
  </div>
</template>

<style scoped>
.home {
  padding: 20px;
}

h2 {
  margin-bottom: 20px;
  color: #333;
}

.refresh-btn {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  margin-bottom: 20px;
}

.refresh-btn:hover {
  background: #3aa876;
}

.refresh-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.service-card {
  border-radius: 8px;
  padding: 20px;
  border: 2px solid #e0e0e0;
  transition: transform 0.2s;
}

.service-card:hover {
  transform: translateY(-2px);
}

.service-card.healthy {
  border-color: #42b883;
  background: #f0fff4;
}

.service-card.unhealthy {
  border-color: #e74c3c;
  background: #fff5f5;
}

.service-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.status-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.healthy .status-indicator {
  background: #42b883;
}

.unhealthy .status-indicator {
  background: #e74c3c;
}

.service-header h3 {
  margin: 0;
  font-size: 1.2rem;
}

.service-details p {
  margin: 8px 0;
  font-size: 0.9rem;
  color: #666;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}
</style>
