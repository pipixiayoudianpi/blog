import {
  ref,
  watch,
  nextTick,
  onMounted,
  useTemplateRef,
  type WatchSource,
} from "vue";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * 从容器里收集二级、三级标题，生成文章目录
 * @param containerKey 模板里 ref="xxx" 的名字
 * @param source 什么变化时需要重新收集（比如切换了文章）
 */
export function useToc(containerKey: string, source: WatchSource) {
  const container = useTemplateRef<HTMLElement>(containerKey);
  const items = ref<TocItem[]>([]);

  function collect() {
    const el = container.value;
    if (!el) {
      items.value = [];
      return;
    }
    items.value = Array.from(
      el.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id]"),
    ).map((heading) => ({
      id: heading.id,
      text: heading.textContent?.trim() ?? "",
      level: heading.tagName === "H2" ? 2 : 3,
    }));
  }

  onMounted(collect);

  watch(source, async () => {
    await nextTick();
    collect();
  });

  return { items };
}
