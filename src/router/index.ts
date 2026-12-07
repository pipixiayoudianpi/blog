import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/views/HomeView.vue"),
    },
    {
      path: "/posts",
      children: [
        {
          path: "",
          name: "post-list",
          component: () => import("@/views/PostListView.vue"),
        },
        {
          path: ":slug",
          name: "post-detail",
          component: () => import("@/views/PostDetailView.vue"),
          props: true,
        },
      ],
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/views/AboutView.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
    },
  ],
  // 跳转到新页面时回到顶部；浏览器后退时恢复原来的滚动位置
  scrollBehavior(to, _from, savedPosition) {
    // 浏览器前进、后退：回到原来的位置
    if (savedPosition) return savedPosition;
    // 地址里带 #标题id：平滑滚动到那个标题
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    // 其他情况：回到顶部
    return { top: 0 };
  },
});
