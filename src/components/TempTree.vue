<!--
 * @Description: tree组件
 * @Author: fal
 * @Date: 2024-11-26 17:12:42
 * @FilePath: /dams-pc/src/components/TempTree.vue
 * @LastEditTime: 2026-01-21 22:57:13
-->
<template>
  <div class="my-tree">
    <tree-node
      ref="treeNode"
      v-for="node in data"
      :key="node.id"
      :node="node"
      :edit="edit"
      :select_id="select_id"
      v-bind="$attrs"
      v-on="$listeners"
    ></tree-node>
  </div>
</template>

<script>
import TreeNode from "./tree/treeNode.vue";
export default {
  name: "TempTree",
  components: {
    TreeNode,
  },
  props: {
    data: Array,
    edit: Boolean,
    select_id: String | Number,
  },
  methods: {},
};
</script>
<style scoped>
.my-tree {
  overflow: hidden;
}
</style>
