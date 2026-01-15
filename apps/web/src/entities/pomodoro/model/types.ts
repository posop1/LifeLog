export type TimerMode = 'work' | 'shortBreak' | 'longBreak'

export interface PomodoroSettings {
  workDuration: number // in minutes
  shortBreakDuration: number
  longBreakDuration: number
  sessionsBeforeLongBreak: number
  autoStartBreaks: boolean
  autoStartWork: boolean
}

export interface PomodoroSession {
  id: string
  mode: TimerMode
  startedAt: Date
  completedAt: Date | null
  duration: number // in seconds
  completed: boolean
}

export interface TimerState {
  mode: TimerMode
  timeRemaining: number // in seconds
  isRunning: boolean
  completedSessions: number
  currentSessionStart: Date | null
}
