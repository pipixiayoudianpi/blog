<script setup lang="ts">
defineProps<{ date: string; tags: string[] }>();
</script>

<template>
    <div class="flex flex-wrap items-center gap-3 text-sm text-gray-400 dark:text-gray-500">
        <time :datetime="date">{{ date }}</time>
        <span v-for="tag in tags" :key="tag"
            class="px-2 py-0.5 rounded bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
            {{ tag }}
        </span>
    </div>
</template>