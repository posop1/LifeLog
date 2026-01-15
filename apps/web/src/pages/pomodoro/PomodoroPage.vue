<script setup lang="ts">
import { ref } from 'vue';
import { usePomodoroStore } from '@/entities/pomodoro';
import { PomodoroTimer } from '@/widgets/pomodoro-timer';
import { PomodoroSettings } from '@/features/pomodoro/pomodoro-settings';

const store = usePomodoroStore();
const showSettings = ref(false);
</script>

<template>
  <div class="py-8">
    <div class="mb-8 flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Pomodoro Timer</h1>
      <button
        @click="showSettings = !showSettings"
        class="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Settings
      </button>
    </div>

    <div class="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:justify-center">
      <!-- Timer -->
      <div class="flex-shrink-0">
        <PomodoroTimer />
      </div>

      <!-- Settings panel -->
      <div
        v-if="showSettings"
        class="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:max-w-sm">
        <PomodoroSettings :settings="store.settings" @update="store.updateSettings" />
      </div>
    </div>
  </div>
</template>
