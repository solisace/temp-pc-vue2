<template>
  <div class="sidebar" :class="{ collapsed: isCollapse }">
    <el-menu
      :default-active="activeIndex"
      class="sidebar-menu"
      router
      :unique-opened="true"
      text-color="var(--text-color)"
      active-text-color="var(--primary-color)"
      :collapse="isCollapse"
    >
      <!-- 动态渲染菜单 -->
      <el-submenu
        v-for="menu in menuData"
        :key="menu.index"
        :index="menu.index"
      >
        <template slot="title">
          <i :class="menu.icon"></i>
          <span>{{ menu.title }}</span>
        </template>
        <el-menu-item
          v-for="submenu in menu.submenus"
          :key="submenu.path"
          :index="submenu.path"
        >
          {{ submenu.title }}
        </el-menu-item>
      </el-submenu>
    </el-menu>

    <!-- 折叠按钮 -->
    <div class="collapse-btn" @click="toggleCollapse">
      <i v-if="isCollapse" class="el-icon-s-unfold"></i>
      <i v-else class="el-icon-s-fold"></i>
    </div>
  </div>
</template>

<script>
import { menuData } from "./nav.js";
export default {
  name: "Sidebar",

  data() {
    return {
      // 是否折叠侧边栏
      isCollapse: false,

      // 菜单数据
      menuData,
    };
  },

  computed: {
    // 当前激活的菜单
    activeIndex() {
      return this.$route.path;
    },
  },

  watch: {
    // 监听路由变化，更新激活的菜单
    "$route.path"() {
      // 路由变化时自动更新激活的菜单项
    },
  },

  methods: {
    // 切换侧边栏折叠状态将状态保存到vuex
    toggleCollapse() {
      this.isCollapse = !this.isCollapse;
    },
  },
};
</script>

<style scoped lang="scss">
.sidebar {
  width: 240px;
  height: 100%;
  background-color: #ffffff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
  transition: width 0.3s;
  border-right: 1px solid var(--border-color);
}
.collapsed {
  width: 64px;
}

.sidebar-menu {
  border-right: none;
  height: 100%;
}

.collapse-btn {
  position: absolute;
  right: -12px;
  top: 20px;
  width: 24px;
  height: 24px;
  background-color: var(--primary-color);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.collapse-btn .el-icon {
  font-size: 14px;
}

:deep(.el-menu-item) {
  height: 48px;
  line-height: 48px;
  font-size: 14px;
  background-color: transparent !important;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

:deep(.el-submenu__title) {
  height: 48px;
  line-height: 48px;
  font-size: 14px;
  background-color: transparent !important;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

/* 主题相关菜单样式调整 */
:deep(.el-menu) {
  border-right: none;
}

/* 普通菜单项交互态（hover/active）与子菜单保持一致 */
:deep(.el-menu-item:hover) {
  color: var(--primary-color) !important;
  background-color: var(--el-color-primary-light-9) !important;
}

:deep(.el-menu-item.is-active) {
  color: var(--primary-color) !important;
  background-color: var(--el-color-primary-light-9) !important;
}

/* 子菜单标题交互态（hover/active） */
/* :deep(.el-submenu__title:hover) {
  color: var(--primary-color) !important;
  background-color: var(--el-color-primary-light-9) !important;
} */

/* 打开或处于激活态时的子菜单标题样式 */
:deep(.el-submenu.is-opened > .el-submenu__title),
:deep(.el-submenu.is-active > .el-submenu__title) {
  i {
    color: var(--primary-color) !important;
    // background-color: var(--el-color-primary-light-9) !important;
  }
}
</style>
