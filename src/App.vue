<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import { useDarkMode } from "@/composables/useDarkMode";

const { isDark, toggle } = useDarkMode();

const navItems = [
  { to: "/", label: "首页" },
  { to: "/posts", label: "文章" },
  { to: "/about", label: "关于" },
];
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
    <header class="border-b dark:border-gray-700">
      <nav class="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <RouterLink to="/" class="font-bold text-lg">我的博客</RouterLink>
        <div class="flex items-center gap-6 text-sm">
          <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
            class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            active-class="!text-blue-600 dark:!text-blue-400 font-medium">
            {{ item.label }}
          </RouterLink>
          <button type="button" class="text-base" :aria-label="isDark ? '切换到亮色模式' : '切换到暗色模式'" @click="toggle">
            {{ isDark ? "☀️" : "🌙" }}
          </button>
        </div>
      </nav>
    </header>

    <main class="flex-1 w-full max-w-3xl mx-auto px-6 py-10">
      <RouterView />
    </main>

    <footer class="border-t dark:border-gray-700 py-6 text-center text-sm text-gray-400 dark:text-gray-500">
      © 2026 ·
      <a href="https://github.com/pipixiayoudianpi" target="_blank" rel="noopener"
        class="hover:text-gray-600 dark:hover:text-gray-300">
        GitHub
      </a>
    </footer>
  </div>
</template>