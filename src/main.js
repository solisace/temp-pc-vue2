import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import request from "./utils/request";
import globalComponent from "@/components/register.js";
import { initTheme } from "./utils/theme";
import DebounceDirectivesPlugin from "./directives";
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";

// 配置Element UI
Vue.use(ElementUI);

// 全局配置
Vue.prototype.$api = request;

// 自动注册全局组件
Vue.use(globalComponent);

// 初始化主题
initTheme();

// 注册防抖指令插件
Vue.use(DebounceDirectivesPlugin);

// 注册util中的所有函数为Vue实例方法
import * as utils from "@/utils/util.js";
Object.keys(utils).forEach((key) => {
  Vue.prototype[`$${key}`] = utils[key];
});

// 阻止 Webpack 的运行时全屏错误遮罩层
if (process.env.NODE_ENV === "development") {
  window.addEventListener("unhandledrejection", (event) => {
    // 如果错误来自 axios，阻止默认的弹窗行为
    if (
      event.reason &&
      (event.reason.isAxiosError || event.reason instanceof Error)
    ) {
      event.preventDefault();
    }
    // 依然在控制台打印，方便调试
    console.warn("Promise Rejection 被拦截:", event.reason);
  });
}

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
