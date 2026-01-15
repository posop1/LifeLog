<script setup lang="ts">
import type { TimerMode } from '@/entities/pomodoro'

defineProps<{
  currentMode: TimerMode
  isRunning: boolean
}>()

const emit = defineEmits<{
  select: [mode: TimerMode]
}>()

const modes: { value: TimerMode; label: string }[] = [
  { value: 'work', label: 'Focus' },
  { value: 'shortBreak', label: 'Short Break' },
  { value: 'longBreak', label: 'Long Break' }
]

function getModeClasses(mode: TimerMode, current: TimerMode) {
  const isActive = mode === current
  const base = 'px-4 py-2 text-sm font-medium rounded-lg transition-all'

  if (isActive) {
    switch (mode) {
      case 'work':
        return `${base} bg-primary-100 text-primary-700`
      case 'shortBreak':
        return `${base} bg-blue-100 text-blue-700`
      case 'longBreak':
        return `${base} bg-violet-100 text-violet-700`
    }
  }

  return `${base} text-gray-600 hover:bg-gray-100 hover:text-gray-900`
}
</script>

<template>
  <div class="flex items-center gap-1 rounded-xl bg-gray-100 p-1">
    <button
      v-for="mode in modes"
      :key="mode.value"
      :class="getModeClasses(mode.value, currentMode)"
      :disabled="isRunning"
      @click="emit('select', mode.value)"
    >
      {{ mode.label }}
    </button>
  </div>
</template>
