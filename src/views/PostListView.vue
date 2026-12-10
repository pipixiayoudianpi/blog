<script setup lang="ts">
import { posts } from "@/utils/posts";
import PostItem from "@/components/PostItem.vue";
</script>

<template>
    <section>
        <h1 class="text-2xl font-bold mb-8">文章</h1>

        <p v-if="posts.length === 0" class="text-gray-400 dark:text-gray-500">还没有文章</p>

        <ul class="space-y-8">
            <li v-for="post in posts" :key="post.slug">
               <PostItem :post="post"></PostItem>
            </li>
        </ul>
    </section>
</template>