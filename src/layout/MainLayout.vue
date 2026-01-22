<!--
 * @Description: 
 * @Author: fal
 * @Date: 2026-01-22 09:03:24
 * @FilePath: \dams-pc\src\layout\MainLayout.vue
 * @LastEditTime: 2026-01-22 13:05:04
-->
<template>
  <div class="main-layout">
    <!-- 头部 -->
    <Header />

    <!-- 主体内容 -->
    <div class="main-content">
      <!-- 侧边栏 -->
      <Sidebar ref="sidebarRef" />

      <!-- 内容区域 -->
      <div
        class="content-wrapper"
        :class="{ 'sidebar-collapsed': sidebarCollapsed }"
      >
        <tags-view style="margin-bottom: 10px" />
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<script>
import Header from "./Header.vue";
import Sidebar from "./Sidebar.vue";
import tagsView from "./tagsView/index.vue";

export default {
  name: "MainLayout",
  components: {
    Header,
    Sidebar,
    tagsView,
  },
  data() {
    return {
      // 侧边栏折叠状态
      sidebarCollapsed: false,
    };
  },
  watch: {
    // 监听侧边栏折叠状态变化
    "$refs.sidebarRef.isCollapse": {
      handler(newVal) {
        this.sidebarCollapsed = newVal;
      },
      immediate: true,
    },
  },
};
</script>

<style scoped>
.main-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--mbg-color);
  color: var(--text-color);
}

.main-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.content-wrapper {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: var(--mbg-color);
  transition: all 0.3s;
}

/* 当侧边栏折叠时，调整内容区域的margin-left和padding */
.content-wrapper.sidebar-collapsed {
  margin-left: 44px;
}

/* 页面切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
