<script setup lang="ts">
defineProps<{
  isRunning: boolean
}>()

const emit = defineEmits<{
  start: []
  pause: []
  reset: []
  skip: []
}>()
</script>

<template>
  <div class="flex items-center gap-3">
    <!-- Reset button -->
    <button
      @click="emit('reset')"
      class="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
      title="Reset"
    >
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    </button>

    <!-- Play/Pause button -->
    <button
      v-if="!isRunning"
      @click="emit('start')"
      class="flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-all hover:bg-primary-600 hover:shadow-xl active:scale-95"
      title="Start"
    >
      <svg class="ml-1 h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
    <button
      v-else
      @click="emit('pause')"
      class="flex h-16 w-16 items-center justify-center rounded-full bg-gray-800 text-white shadow-lg transition-all hover:bg-gray-900 hover:shadow-xl active:scale-95"
      title="Pause"
    >
      <svg class="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
      </svg>
    </button>

    <!-- Skip button -->
    <button
      @click="emit('skip')"
      class="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
      title="Skip"
    >
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>
