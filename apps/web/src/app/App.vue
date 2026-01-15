<script setup lang="ts"></script>

<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <h1 class="text-xl font-bold tracking-tight text-gray-900">LifeLog</h1>
        <nav class="flex items-center gap-1">
          <router-link
            to="/"
            class="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            Home
          </router-link>
          <router-link
            to="/pomodoro"
            class="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            Pomodoro
          </router-link>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <router-view />
    </main>
  </div>
</template>
