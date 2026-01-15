<script setup lang="ts">
import { computed } from 'vue'
import type { TimerMode } from '@/entities/pomodoro'

const props = defineProps<{
  time: string
  progress: number
  mode: TimerMode
  isRunning: boolean
}>()

const modeLabel = computed(() => {
  switch (props.mode) {
    case 'work':
      return 'Focus Time'
    case 'shortBreak':
      return 'Short Break'
    case 'longBreak':
      return 'Long Break'
  }
})

const modeColor = computed(() => {
  switch (props.mode) {
    case 'work':
      return 'text-primary-600'
    case 'shortBreak':
      return 'text-blue-500'
    case 'longBreak':
      return 'text-violet-500'
  }
})

const progressColor = computed(() => {
  switch (props.mode) {
    case 'work':
      return 'stroke-primary-500'
    case 'shortBreak':
      return 'stroke-blue-500'
    case 'longBreak':
      return 'stroke-violet-500'
  }
})

const circumference = 2 * Math.PI * 120
const strokeDashoffset = computed(() => {
  return circumference - (props.progress / 100) * circumference
})
</script>

<template>
  <div class="relative flex flex-col items-center">
    <!-- Circular progress -->
    <div class="relative">
      <svg class="h-64 w-64 -rotate-90 transform" viewBox="0 0 256 256">
        <!-- Background circle -->
        <circle
          cx="128"
          cy="128"
          r="120"
          fill="none"
          stroke-width="8"
          class="stroke-gray-200"
        />
        <!-- Progress circle -->
        <circle
          cx="128"
          cy="128"
          r="120"
          fill="none"
          stroke-width="8"
          stroke-linecap="round"
          :class="progressColor"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeDashoffset"
          class="transition-all duration-1000 ease-linear"
        />
      </svg>

      <!-- Timer content -->
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span :class="['text-sm font-medium', modeColor]">
          {{ modeLabel }}
        </span>
        <span class="mt-2 font-mono text-5xl font-bold tabular-nums text-gray-900">
          {{ time }}
        </span>
        <div v-if="isRunning" class="mt-3 flex items-center gap-1.5">
          <span class="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          <span class="text-xs font-medium text-gray-500">Running</span>
        </div>
      </div>
    </div>
  </div>
</template>
