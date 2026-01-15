<script setup lang="ts">
import { usePomodoroStore } from '@/entities/pomodoro';
import TimerDisplay from './TimerDisplay.vue';
import { TimerControls } from '@/features/pomodoro/timer-controls';
import { ModeSelector } from '@/features/pomodoro/mode-selector';
import { SessionStats } from '@/features/pomodoro/session-stats';

const store = usePomodoroStore();
</script>

<template>
  <div class="flex flex-col items-center gap-8">
    <!-- Mode selector -->
    <ModeSelector
      :current-mode="store.mode"
      :is-running="store.isRunning"
      @select="store.switchMode" />

    <!-- Timer display -->
    <TimerDisplay
      :time="store.formattedTime"
      :progress="store.progress"
      :mode="store.mode"
      :is-running="store.isRunning" />

    <!-- Controls -->
    <TimerControls
      :is-running="store.isRunning"
      @start="store.start"
      @pause="store.pause"
      @reset="store.reset"
      @skip="store.skip" />

    <!-- Session stats -->
    <SessionStats
      :completed-sessions="store.completedSessions"
      :total-focus-time="store.totalFocusTimeToday" />
  </div>
</template>
