import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import Markdown from "unplugin-vue-markdown/vite";
import Shiki from "@shikijs/markdown-exit";
import UnoCSS from "unocss/vite";

// 把标题文字变成 id：转小写、空格换成 -、去掉标点符号，中文保留
function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "");
}

export default defineConfig({
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      markdownSetup(md) {
        // 1. 给每个标题加上 id，目录和锚点链接靠它跳转
        md.core.ruler.push("heading_ids", (state) => {
          const used = new Map<string, number>();
          state.tokens.forEach((token, i) => {
            if (token.type !== "heading_open") return;
            const text = state.tokens[i + 1]?.content ?? "";
            const base = slugify(text) || "section";
            const count = used.get(base) ?? 0;
            used.set(base, count + 1);
            token.attrSet("id", count === 0 ? base : `${base}-${count}`);
          });
        });

        // 2. 代码高亮：准备亮色、暗色两套主题，Day 18 做暗黑模式时会用上
        md.use(
          Shiki({ themes: { light: "vitesse-light", dark: "vitesse-dark" } }),
        );
      },
    }),
    UnoCSS(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
