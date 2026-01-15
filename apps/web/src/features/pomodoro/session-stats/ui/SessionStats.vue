<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  completedSessions: number;
  totalFocusTime: number; // in seconds
}>();

const formattedFocusTime = computed(() => {
  const hours = Math.floor(props.totalFocusTime / 3600);
  const minutes = Math.floor((props.totalFocusTime % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
});
</script>

<template>
  <div class="flex items-center gap-6 rounded-xl bg-gray-50 px-6 py-4">
    <div class="flex flex-col items-center">
      <span class="text-2xl font-bold text-gray-900">{{ completedSessions }}</span>
      <span class="text-xs font-medium text-gray-500">Sessions</span>
    </div>
    <div class="h-8 w-px bg-gray-200" />
    <div class="flex flex-col items-center">
      <span class="text-2xl font-bold text-gray-900">{{ formattedFocusTime }}</span>
      <span class="text-xs font-medium text-gray-500">Focus Time</span>
    </div>
  </div>
</template>
