import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import "virtual:uno.css";
import "./style/markdown.css";

createApp(App).use(router).mount("#app");
