import { ref, readonly, watchEffect } from "vue";

const STORAGE_KEY = "blog:theme"; // 要和 index.html 里那段脚本保持一致

function getInitialDark(): boolean {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "dark") return true;
  if (saved === "light") return false;
  // 用户没手动选过：跟随系统设置
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

// 写在函数外面：整个应用共享同一份状态
const isDark = ref(getInitialDark());

// 状态一变，就同步到 <html> 的 class 上
watchEffect(() => {
  document.documentElement.classList.toggle("dark", isDark.value);
});

export function useDarkMode() {
  function toggle() {
    isDark.value = !isDark.value;
    localStorage.setItem(STORAGE_KEY, isDark.value ? "dark" : "light");
  }

  return { isDark: readonly(isDark), toggle };
}
