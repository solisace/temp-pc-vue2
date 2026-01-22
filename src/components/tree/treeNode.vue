<!--
 * @Description: tree节点组件
 * @Author: fal
 * @Date: 2024-11-26 17:12:42
 * @FilePath: /dams-pc/src/components/tree/treeNode.vue
 * @LastEditTime: 2026-01-21 22:31:01
-->
<template>
  <div class="tree-node">
    <div
      :class="{ 'a-selected': select_id == node.id }"
      class="flex node-content"
      ref="text"
      @mouseover="showDropdown = true"
      @mouseleave="showDropdown = false"
      @click="childClicked(node, level)"
    >
      <div class="icon-box" v-if="haveChild">
        <img
          :src="
            require(node.isExpanded
              ? '@/assets/icon-tree-unfold.png'
              : '@/assets/icon-tree-fold.png')
          "
          @click.stop="toggleExpanded"
          class="toggle-icon"
          :class="{ 'is-open': node.isExpanded }"
        />
      </div>
      <div v-else>
        <img
          src="@/assets/icon-tree-circle.png"
          style="width: 10px; height: 10px; margin: 0 5px"
        />
      </div>

      <el-tooltip
        v-if="isTruncated"
        class="item"
        effect="dark"
        :content="node.type_name"
        placement="top"
      >
        <div class="label-ellipsis" ref="labelText">{{ node.type_name }}</div>
      </el-tooltip>
      <div v-else ref="labelText" class="label-ellipsis">
        {{ node.type_name }}
      </div>

      <div class="opt-content" v-if="edit">
        <span
          class="add-node"
          v-if="showDropdown && level == 0"
          @click="addAllNode(node, level)"
          >添加子项</span
        >
        <el-dropdown
          class="edit-tree-dropdown"
          v-show="showDropdown && level > 0"
          trigger="hover"
        >
          <span>
            <img
              class="showEllipsis"
              src="@/assets/icon-ellipsis.png"
              style="width: 20px; height: 20px"
            />
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item v-if="!node.ifdetails && level < 5">
                <div
                  @click="addAllNode(node, level)"
                  style="width: 100%; cursor: pointer"
                >
                  添加子项
                </div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div
                  @click="editAllNode(node, level)"
                  style="width: 100%; cursor: pointer"
                >
                  编辑
                </div>
              </el-dropdown-item>
              <el-dropdown-item>
                <div
                  @click="delAllNode(node, level)"
                  style="width: 100%; cursor: pointer"
                >
                  删除
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <transition name="tree-expand">
      <div v-if="haveChild && node.isExpanded" class="expand-tree">
        <tree-node
          v-for="child in node.children"
          :key="child.id"
          :node="child"
          :edit="edit"
          :level="level + 1"
          :select_id="select_id"
          v-bind="$attrs"
          v-on="$listeners"
        ></tree-node>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "treeNode",
  components: { "tree-node": () => import("./treeNode.vue") },
  data() {
    return {
      showDropdown: false,
      isTruncated: false,
    };
  },
  props: {
    node: Object,
    edit: Boolean,
    select_id: String | Number,
    level: { type: Number, default: 0 },
  },
  computed: {
    // 判断是否可以展开
    haveChild() {
      return this.node.children && this.node.children.length;
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.truncated();
    });
  },
  updated() {
    this.truncated();
  },
  methods: {
    // 切换展开状态
    toggleExpanded() {
      // this.node.isExpanded = !this.node.isExpanded;
      this.$emit("update-node", {
        ...this.node,
        isExpanded: !this.node.isExpanded,
      });
      // console.log({...this.node, isExpanded: !this.node.isExpanded })
    },
    // 点击情况
    childClicked(node, level) {
      this.$emit("node-clicked", { node, level });
    },
    // 添加子项
    addAllNode(node, level) {
      this.$emit("add-node", { node, level });
    },
    // 添加编辑
    editAllNode(node, level) {
      this.$emit("edit-node", { node, level });
    },
    // 删除
    delAllNode(node, level) {
      this.$emit("del-node", { node, level });
    },
    // 动态计算文本宽度，判断是否需要以tooltip的形式显示
    truncated() {
      const targetEl = this.$refs.labelText;
      if (!targetEl) return;
      // 使用 scrollWidth/clientWidth 判断溢出，避免额外 DOM 开销
      this.isTruncated = targetEl.scrollWidth > targetEl.clientWidth;
    },
  },
};
</script>

<style lang="less" scoped>
.tree-node {
  box-sizing: border-box;
  padding-left: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  overflow: hidden;
  .expand-tree {
    margin-left: 10px;
    border-left: 1px dashed rgba(237, 237, 237, 1);
  }
  .icon-box {
    margin: 0 5px;
    width: 10px;
    display: flex;
    cursor: pointer;
  }
  .toggle-icon {
    width: 10px;
    height: 10px;
    transition: transform 0.18s ease;
  }
  .toggle-icon.is-open {
    transform: rotate(90deg);
  }
  .flex {
    display: flex;
    align-items: center;
    height: 35px;
    justify-content: space-between;
  }

  .flex a {
    padding: 0;
  }

  .flex:hover {
    background: var(--el-color-primary-light-9);
  }

  .flex:hover a {
    background: var(--el-color-primary-light-9);
  }

  .a-selected,
  .a-selected a {
    background: var(--el-color-primary-light-9);
  }
  .rotate {
    transform: rotate(0);
  }
  .label-ellipsis {
    padding-right: 30px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-grow: 1;
  }
  .add-node {
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    color: var(--primary-color);
    white-space: nowrap;
  }
  .opt-content {
    display: flex;
    align-items: center;
    margin-left: auto;
    margin-right: 10px;
  }
  .vertical-line {
    border-left: 1px solid #ccc; /* 竖线样式 */
    height: 100%; /* 竖线高度 */
    position: absolute; /* 绝对定位 */
    left: 10px; /* 根据需要调整位置 */
    top: 35px; /* 根据需要调整位置，确保与图标对齐 */
  }
}
.tree-expand-enter-active,
.tree-expand-leave-active {
  transition: all 0.2s ease;
}
.tree-expand-enter-from,
.tree-expand-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-6px);
  overflow: hidden;
}
.tree-expand-enter-to,
.tree-expand-leave-from {
  max-height: 800px;
  opacity: 1;
  transform: translateY(0);
  overflow: hidden;
}
</style>
