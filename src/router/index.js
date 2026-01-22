import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

// 路由配置
const routes = [
  {
    path: "/",
    redirect: "/borrow/myBorrow",
  },
  // 登录路由
  {
    path: "/login",
    component: () => import("@/views/login/login.vue"),
    name: "Login",
    meta: { title: "登录", requiresAuth: false },
  },
  // 主布局路由 - 包含头部和侧边栏
  {
    path: "/",
    component: () => import("@/layout/MainLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      // 档案借阅模块
      {
        path: "borrow/myBorrow",
        component: () => import("@/views/borrow/myBorrow.vue"),
        name: "myBorrow",
        meta: { title: "我的借阅" },
      },
      {
        path: "borrow/borrowForm",
        component: () => import("@/views/borrow/borrowForm.vue"),
        name: "borrowForm",
        meta: { title: "填写借阅单" },
      },
      {
        path: "borrow/borrowRegister",
        component: () => import("@/views/borrow/borrowRegister.vue"),
        name: "borrowRegister",
        meta: { title: "借出登记" },
      },
      {
        path: "borrow/borrowHistory",
        component: () => import("@/views/borrow/borrowHistory.vue"),
        name: "borrowHistory",
        meta: { title: "借阅记录" },
      },
      {
        path: "borrow/overdueReminder",
        component: () => import("@/views/borrow/overdueReminder.vue"),
        name: "overdueReminder",
        meta: { title: "催还记录" },
      },
      {
        path: "borrow/archiveCheck",
        component: () => import("@/views/borrow/archiveCheck.vue"),
        name: "archiveCheck",
        meta: { title: "档案协查" },
      },
      // 档案利用模块
      {
        path: "use/list",
        component: () => import("@/views/borrow/index.vue"),
        name: "Useindex",
        meta: { title: "利用记录" },
      },
      {
        path: "use/statistics",
        component: () => import("@/views/borrow/index.vue"),
        name: "UseStatistics",
        meta: { title: "利用统计" },
      },
      // 档案编研模块
      {
        path: "research/project",
        component: () => import("@/views/borrow/index.vue"),
        name: "ResearchProject",
        meta: { title: "编研项目" },
      },
      {
        path: "research/result",
        component: () => import("@/views/borrow/index.vue"),
        name: "ResearchResult",
        meta: { title: "编研成果" },
      },
      {
        path: "research/approval",
        component: () => import("@/views/borrow/index.vue"),

        name: "ResearchApproval",
        meta: { title: "编研审批" },
      },
    ],
  },
  // 404路由
  {
    path: "*",
    component: () => import("@/views/error/404.vue"),
    name: "NotFound",
    meta: { title: "404页面", requiresAuth: false },
  },
];

// 创建路由实例
const router = new VueRouter({
  mode: "hash",
  routes,
});

// 路由前置守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title + " - 数字档案管理系统";
  } else {
    document.title = "数字档案管理系统";
  }

  // 保存页面参数，刷新或返回页面时使用
  const hasRealParams = to.params && Object.keys(to.params).length;
  if (hasRealParams) {
    window.sessionStorage.setItem(to.name, JSON.stringify(to.params));
  }
  next();
});

// 屏蔽router push相同url时console报错
const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};

export default router;
