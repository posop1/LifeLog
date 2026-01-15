<script setup lang="ts">
import { ref, watch } from 'vue'
import type { PomodoroSettings } from '@/entities/pomodoro'

const props = defineProps<{
  settings: PomodoroSettings
}>()

const emit = defineEmits<{
  update: [settings: Partial<PomodoroSettings>]
}>()

const localSettings = ref({ ...props.settings })

watch(
  () => props.settings,
  (newSettings) => {
    localSettings.value = { ...newSettings }
  }
)

function handleChange(key: keyof PomodoroSettings, value: number | boolean) {
  emit('update', { [key]: value })
}
</script>

<template>
  <div class="w-full max-w-md space-y-6">
    <h3 class="text-lg font-semibold text-gray-900">Timer Settings</h3>

    <!-- Duration settings -->
    <div class="space-y-4">
      <div>
        <label class="mb-1.5 block text-sm font-medium text-gray-700">
          Focus Duration (minutes)
        </label>
        <input
          type="number"
          :value="localSettings.workDuration"
          @input="handleChange('workDuration', Number(($event.target as HTMLInputElement).value))"
          min="1"
          max="120"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>

      <div>
        <label class="mb-1.5 block text-sm font-medium text-gray-700">
          Short Break (minutes)
        </label>
        <input
          type="number"
          :value="localSettings.shortBreakDuration"
          @input="handleChange('shortBreakDuration', Number(($event.target as HTMLInputElement).value))"
          min="1"
          max="30"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>

      <div>
        <label class="mb-1.5 block text-sm font-medium text-gray-700">
          Long Break (minutes)
        </label>
        <input
          type="number"
          :value="localSettings.longBreakDuration"
          @input="handleChange('longBreakDuration', Number(($event.target as HTMLInputElement).value))"
          min="1"
          max="60"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>

      <div>
        <label class="mb-1.5 block text-sm font-medium text-gray-700">
          Sessions before Long Break
        </label>
        <input
          type="number"
          :value="localSettings.sessionsBeforeLongBreak"
          @input="handleChange('sessionsBeforeLongBreak', Number(($event.target as HTMLInputElement).value))"
          min="1"
          max="10"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>
    </div>

    <!-- Toggle settings -->
    <div class="space-y-3 border-t border-gray-200 pt-4">
      <label class="flex cursor-pointer items-center justify-between">
        <span class="text-sm font-medium text-gray-700">Auto-start Breaks</span>
        <input
          type="checkbox"
          :checked="localSettings.autoStartBreaks"
          @change="handleChange('autoStartBreaks', ($event.target as HTMLInputElement).checked)"
          class="h-5 w-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
      </label>

      <label class="flex cursor-pointer items-center justify-between">
        <span class="text-sm font-medium text-gray-700">Auto-start Focus</span>
        <input
          type="checkbox"
          :checked="localSettings.autoStartWork"
          @change="handleChange('autoStartWork', ($event.target as HTMLInputElement).checked)"
          class="h-5 w-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
      </label>
    </div>
  </div>
</template>
