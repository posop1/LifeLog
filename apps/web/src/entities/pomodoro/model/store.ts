import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TimerMode, PomodoroSettings, PomodoroSession } from './types'

const DEFAULT_SETTINGS: PomodoroSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  sessionsBeforeLongBreak: 4,
  autoStartBreaks: false,
  autoStartWork: false
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export const usePomodoroStore = defineStore('pomodoro', () => {
  // Settings
  const settings = ref<PomodoroSettings>({ ...DEFAULT_SETTINGS })

  // Timer state
  const mode = ref<TimerMode>('work')
  const timeRemaining = ref(settings.value.workDuration * 60)
  const isRunning = ref(false)
  const completedSessions = ref(0)
  const currentSessionStart = ref<Date | null>(null)

  // Session history
  const sessions = ref<PomodoroSession[]>([])

  // Timer interval
  let timerInterval: ReturnType<typeof setInterval> | null = null

  // Computed
  const progress = computed(() => {
    const totalTime = getDurationForMode(mode.value) * 60
    return ((totalTime - timeRemaining.value) / totalTime) * 100
  })

  const formattedTime = computed(() => {
    const minutes = Math.floor(timeRemaining.value / 60)
    const seconds = timeRemaining.value % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  })

  const todaySessions = computed(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return sessions.value.filter(
      (s) => s.mode === 'work' && s.completed && new Date(s.startedAt) >= today
    )
  })

  const totalFocusTimeToday = computed(() => {
    return todaySessions.value.reduce((acc, s) => acc + s.duration, 0)
  })

  // Helpers
  function getDurationForMode(m: TimerMode): number {
    switch (m) {
      case 'work':
        return settings.value.workDuration
      case 'shortBreak':
        return settings.value.shortBreakDuration
      case 'longBreak':
        return settings.value.longBreakDuration
    }
  }

  function getNextMode(): TimerMode {
    if (mode.value === 'work') {
      const nextSessionCount = completedSessions.value + 1
      if (nextSessionCount % settings.value.sessionsBeforeLongBreak === 0) {
        return 'longBreak'
      }
      return 'shortBreak'
    }
    return 'work'
  }

  // Actions
  function start() {
    if (isRunning.value) return

    isRunning.value = true
    currentSessionStart.value = new Date()

    timerInterval = setInterval(() => {
      if (timeRemaining.value > 0) {
        timeRemaining.value--
      } else {
        completeSession()
      }
    }, 1000)
  }

  function pause() {
    if (!isRunning.value) return

    isRunning.value = false
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  function reset() {
    pause()
    timeRemaining.value = getDurationForMode(mode.value) * 60
    currentSessionStart.value = null
  }

  function skip() {
    completeSession(false)
  }

  function completeSession(completed = true) {
    pause()

    if (currentSessionStart.value) {
      const session: PomodoroSession = {
        id: generateId(),
        mode: mode.value,
        startedAt: currentSessionStart.value,
        completedAt: new Date(),
        duration: getDurationForMode(mode.value) * 60 - timeRemaining.value,
        completed
      }
      sessions.value.unshift(session)

      if (mode.value === 'work' && completed) {
        completedSessions.value++
      }
    }

    const nextMode = getNextMode()
    switchMode(nextMode)

    // Auto-start logic
    if (nextMode === 'work' && settings.value.autoStartWork) {
      start()
    } else if (nextMode !== 'work' && settings.value.autoStartBreaks) {
      start()
    }
  }

  function switchMode(newMode: TimerMode) {
    pause()
    mode.value = newMode
    timeRemaining.value = getDurationForMode(newMode) * 60
    currentSessionStart.value = null
  }

  function updateSettings(newSettings: Partial<PomodoroSettings>) {
    settings.value = { ...settings.value, ...newSettings }
    // Reset timer if not running
    if (!isRunning.value) {
      timeRemaining.value = getDurationForMode(mode.value) * 60
    }
  }

  function clearHistory() {
    sessions.value = []
  }

  return {
    // State
    settings,
    mode,
    timeRemaining,
    isRunning,
    completedSessions,
    sessions,

    // Computed
    progress,
    formattedTime,
    todaySessions,
    totalFocusTimeToday,

    // Actions
    start,
    pause,
    reset,
    skip,
    switchMode,
    updateSettings,
    clearHistory
  }
})
