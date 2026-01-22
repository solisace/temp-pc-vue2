<template>
  <div class="form-base">
    <div class="tree box" :class="{ collapsed: isCollapsed }">
      <div class="header">
        <p>档案库检索</p>
        <i class="el-icon-refresh-right"></i>
      </div>
      <!-- <i class="el-icon-caret-left" @click="toggleTree"></i> -->
      <div class="body"></div>
    </div>
    <div class="form box">
      <div class="header"></div>
      <div class="body"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "",
  data() {
    return {
      isCollapsed: false,
    };
  },
  methods: {
    toggleTree() {
      this.isCollapsed = !this.isCollapsed;
    },
  },
};
</script>

<style lang="less" scoped>
.form-base {
  height: calc(100% - 40px);
  display: flex;
  .box {
    background-color: var(--bg-color);
    border-radius: 3px;
    border: 1px solid var(--border-color);
    height: 100%;
  }
  .tree {
    width: 210px;
    margin-right: 10px;
    transition: all 1s;
    .header {
      height: 35px;
      background-color: #2d82bd;
      border-radius: 3px 3px 0 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px;
      position: relative;
      p {
        color: rgb(255, 255, 255);
      }
      i {
        color: rgb(255, 255, 255);
        font-size: 18px;
        cursor: pointer;
      }
    }
  }
  .form {
    flex: 1;
  }
}
</style>
