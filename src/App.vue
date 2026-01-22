<!--
 * @Description: 
 * @Author: fal
 * @Date: 2026-01-22 09:04:13
 * @FilePath: \dams-pc\src\App.vue
 * @LastEditTime: 2026-01-22 13:06:51
-->
<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
/* 导入全局样式和主题 */
@import "./styles/themes.scss";

/* 全局重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-size: 14px;
  line-height: 1.5;
}
</style>
