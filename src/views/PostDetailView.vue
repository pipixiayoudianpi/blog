<script setup lang="ts">
import { computed } from "vue";
import { posts, getPost, getPostContent } from "@/utils/posts";
import NotFoundView from "@/views/NotFoundView.vue";
import { useToc } from "@/composables/useToc";
import PostInfo from "@/components/PostInfo.vue";

// 文章目录，切换文章时重新收集
const { items: toc } = useToc("article-body", () => slug);
const { slug } = defineProps<{ slug: string }>();

// 都用 computed：从一篇文章跳到另一篇时，这个组件会被复用，setup 不会重新执行
const post = getPost(slug);
const content = computed(() => getPostContent(slug));

// 上一篇（更新的）、下一篇（更早的）
const index = computed(() => posts.findIndex((p) => p.slug === slug));
const newerPost = computed(() =>
    index.value > 0 ? posts.at(index.value - 1) : undefined,
);
const olderPost = computed(() =>
    index.value >= 0 ? posts.at(index.value + 1) : undefined,
);
</script>

<template>
    <article v-if="post && content">
        <header class="mb-10 pb-6 border-b dark:border-gray-700">
            <h1 class="text-3xl font-bold leading-tight">{{ post.title }}</h1>
            <<PostInfo class="mt-3" :date="post.date" :tags="post.tags" />
        </header>

        <nav v-if="toc.length > 1" class="mb-10 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm">
            <p class="font-semibold mb-2">目录</p>
            <ul class="space-y-1">
                <li v-for="item in toc" :key="item.id" :class="item.level === 3 ? 'pl-4' : ''">
                    <RouterLink :to="{ hash: `#${item.id}` }" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                        {{ item.text }}
                    </RouterLink>
                </li>
            </ul>
        </nav>
        
        <div ref="article-body" class="prose dark:prose-invert !max-w-none">
            <component :is="content" />
        </div>

        <nav class="mt-16 pt-6 border-t dark:border-gray-700 flex justify-between gap-4 text-sm">
            <RouterLink v-if="olderPost" :to="{ name: 'post-detail', params: { slug: olderPost.slug } }"
                class="text-blue-600 dark:text-blue-400 hover:underline">
                ← {{ olderPost.title }}
            </RouterLink>
            <span v-else></span>
            <RouterLink v-if="newerPost" :to="{ name: 'post-detail', params: { slug: newerPost.slug } }"
                class="text-right text-blue-600 dark:text-blue-400 hover:underline">
                {{ newerPost.title }} →
            </RouterLink>
        </nav>
    </article>

    <NotFoundView v-else />
</template>