import type { Component } from "vue";
import type { PostMeta, PostSummary } from "@/types/post";

// 每个 .md 模块：frontmatter 的各个字段 + default 导出的正文组件
type PostModule = PostMeta & { default: Component };

const modules = import.meta.glob<PostModule>("/src/posts/*.md", {
  eager: true,
});

function slugFromPath(path: string): string {
  return path.replace(/^.*\/(.+)\.md$/, "$1");
}

export const posts: PostSummary[] = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: slugFromPath(path),
    title: mod.title,
    date: mod.date,
    description: mod.description ?? "",
    tags: mod.tags ?? [],
  }))
  .filter((post) => {
    if (!post.title || !post.date) {
      console.warn(`[posts] ${post.slug}.md 缺少 title 或 date，已跳过`);
      return false;
    }
    return true;
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): PostSummary | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostContent(slug: string): Component | undefined {
  return modules[`/src/posts/${slug}.md`]?.default;
}
