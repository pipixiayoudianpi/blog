<script setup lang="ts">
import type { PostSummary } from "@/types/post";
import PostInfo from "@/components/PostInfo.vue";

defineProps<{
    post: PostSummary;
}>();
</script>
<template>
    <article>
        <RouterLink :to="{ name: 'post-detail', params: { slug: post.slug } }"
            class="text-xl font-semibold hover:text-blue-600 dark:hover:text-blue-400">
            {{ post.title }}
        </RouterLink>
        <PostInfo class="mt-1" :date="post.date" :tags="post.tags" />
        <p v-if="post.description" class="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">
            {{ post.description }}
        </p>
    </article>

</template>