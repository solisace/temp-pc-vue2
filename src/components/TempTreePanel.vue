<!--
 * @Description: tree组件整体模块
 * @Author: fal
 * @Date: 2024-11-25 17:21:58
 * @FilePath: /dams-pc/src/components/TempTreePanel.vue
 * @LastEditTime: 2026-01-21 22:57:15
-->
<template>
  <div class="new-tree">
    <transition name="panel-slide">
      <div v-show="showTree" class="left bg-white mr-10">
        <div class="left-control" @click="changeShowTree">
          <img
            src="@/assets/icon-to-left.png"
            style="width: 19px; height: 30px; cursor: pointer"
          />
        </div>
        <div class="search-block">
          <el-input
            v-model="searchInput"
            placeholder="请输入"
            suffix-icon="el-icon-search"
            style="width: 100%"
            @input="searchTree"
          ></el-input>
          <el-divider></el-divider>
        </div>

        <div
          style="
            height: calc(100vh - 440px);
            overflow-y: auto;
            margin-top: 10px;
          "
        >
          <temp-tree
            ref="tree"
            :data="treeList"
            :edit="edit"
            :select_id="select_id"
            @node-clicked="handleNodeClicked"
            @add-node="addNode"
            @edit-node="editNode"
            @del-node="delNode"
            @update-node="updateNode"
          />
        </div>
        <div class="bottom">
          <el-button type="text" @click="handleFold">
            <!-- <img
            src="@/assets/icon-unfold.png"
            style="width: 10px; height: 10px"
          /> -->
            全部收起
          </el-button>
          <el-divider direction="vertical"></el-divider>
          <el-button type="text" @click="handleUnfold">
            <!-- <img src="@/assets/icon-fold.png" style="width: 10px; height: 10px" /> -->
            全部展开
          </el-button>
        </div>
      </div>
    </transition>
    <transition name="panel-slide">
      <div v-show="!showTree" class="left2 mr-10">
        <div class="left-control" @click="changeShowTree">
          <img
            src="@/assets/icon-to-right.png"
            style="width: 19px; height: 30px; cursor: pointer"
          />
        </div>
      </div>
    </transition>

    <!-- 添加子项、编辑 -->
    <opt-node
      :visible="showVisible"
      :title="title"
      :node="nodeText"
      @cancel="showVisible = false"
      @submit="handleSubmit"
    />
    <!-- 删除弹框 -->
    <delModal
      v-if="delVisible"
      @confirm="handleDelete"
      @close="delVisible = false"
    />
  </div>
</template>

<script>
import TempTree from "./TempTree.vue";
import optNode from "./tree/optNode.vue";

export default {
  name: "TempTreePanel",
  props: {
    edit: {
      type: Boolean,
      default: false,
    },
    defaultId: {
      type: Number,
      default: 0,
    },
    defaultSelect: {
      type: Boolean,
      default: true,
    },
  },
  components: {
    "temp-tree": TempTree,
    "opt-node": optNode,
  },
  data() {
    return {
      showTree: true,
      searchInput: "",
      select_id: "",
      originalTreeList: [], //总树
      treeList: [], //展示树
      showVisible: false,
      title: "",
      nodeText: "",
      delVisible: false,
      curNode: {},
      curLevel: 0,
      expandedNodeIds: [], // 用于存储展开的节点 ID
      nav_type: 1, // 签证与变更为2
    };
  },

  mounted() {
    this.getUserInfo();
  },

  methods: {
    // 纯函数：映射树节点，返回新树
    mapTree(nodes, mapper) {
      return nodes.map((node) => {
        const mapped = mapper(node);
        if (mapped.children && mapped.children.length) {
          return {
            ...mapped,
            children: this.mapTree(mapped.children, mapper),
          };
        }
        return mapped;
      });
    },

    // 深拷贝树（保持字段）
    cloneTree(nodes) {
      return this.mapTree(nodes, (n) => ({ ...n }));
    },

    // 给树添加 isExpanded 初始字段
    normalizeTree(nodes) {
      return this.mapTree(nodes, (n) => ({ ...n, isExpanded: false }));
    },
    // 改变showTree的值
    changeShowTree() {
      this.showTree = !this.showTree;
      this.$emit("showTree", this.showTree);
    },

    // 获取用户信息
    getUserInfo() {
      // const userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // if (userInfo && userInfo.project) {
      //   this.projectId = userInfo.project.id;
      //   console.log("Project ID:", this.projectId);
      this.getTreeList().then(() => {
        if (this.defaultId != 0) {
          this.setDefaultSelectedNode();
        } else if (this.treeList.length > 0) {
          this.select_id = this.treeList[0].id;
          if (!this.defaultSelect) return;
          this.$emit("changeId", { node: this.treeList[0], level: 0 });

          // 默认展开顶级节点
          this.expandTopLevelNodes();
        }
      });
      // }
    },

    // 查找节点ID和级别
    findNodeById(nodes, id, level = 0) {
      for (const node of nodes) {
        if (node.id === id) {
          return { node, level };
        }
        if (node.children) {
          const found = this.findNodeById(node.children, id, level + 1);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },

    // 查找节点路径
    findNodePath(nodes, targetId, path = []) {
      for (const node of nodes) {
        if (node.id === targetId) {
          return [...path, node.id];
        }
        if (node.children) {
          const foundPath = this.findNodePath(node.children, targetId, [
            ...path,
            node.id,
          ]);
          if (foundPath) {
            return foundPath;
          }
        }
      }
      return null;
    },

    // 设置默认节点
    setDefaultSelectedNode() {
      const result = this.findNodeById(this.treeList, this.defaultId);
      if (result) {
        this.select_id = result.node.id;

        // 查找并展开所有父节点
        const nodePath = this.findNodePath(this.treeList, this.defaultId);
        if (nodePath) {
          nodePath.forEach((nodeId) => {
            this.updateNode({ id: nodeId, isExpanded: true });
          });
        }

        if (!this.defaultSelect) return;
        this.$emit("changeId", { node: result.node, level: result.level });
      } else {
        // 如果默认节点未找到，则选中第一个节点
        this.select_id = this.treeList[0].id;
        if (!this.defaultSelect) return;
        this.$emit("changeId", { node: this.treeList[0], level: 0 });
      }
    },

    handleNodeUpdate() {
      this.getTreeList();
    },

    getTreeList() {
      // 在请求数据之前更新当前展开的节点 ID
      this.updateExpandedNodeIds();

      // 静态数据用于测试
      const staticData = [
        {
          id: 1,
          type_name: "根节点1",
          pid: 0,
          nav_type: 1,
          children: [
            {
              id: 11,
              type_name: "子节点1-1",
              pid: 1,
              nav_type: 1,
              children: [
                {
                  id: 111,
                  type_name: "孙节点1-1-1",
                  pid: 11,
                  nav_type: 1,
                  children: [],
                },
              ],
            },
            {
              id: 12,
              type_name: "子节点1-2",
              pid: 1,
              nav_type: 1,
              children: [],
            },
          ],
        },
        {
          id: 2,
          type_name: "根节点2",
          pid: 0,
          nav_type: 2,
          children: [
            {
              id: 21,
              type_name: "子节点2-1",
              pid: 2,
              nav_type: 2,
              children: [],
            },
          ],
        },
      ];

      // 注释掉接口请求，使用静态数据
      // return this.$api
      //   .post("/project/ProjectCostTypes/ProjectClassList", {
      //     project_id: this.projectId,
      //     type: this.treeType,
      //   })
      //   .then((res) => {
      //     this.originalTreeList = this.addIsExpanded(res);
      //     this.treeList = this.addIsExpanded(res);
      //     this.$forceUpdate();

      //     // 根据存储的 ID 恢复展开状态
      //     this.restoreExpandedState(this.expandedNodeIds);
      //   });

      // 使用静态数据
      const normalized = this.normalizeTree(staticData);
      this.originalTreeList = normalized;
      this.treeList = this.cloneTree(normalized);
      // 根据存储的 ID 恢复展开状态
      this.restoreExpandedState(this.expandedNodeIds);

      return Promise.resolve();
    },

    // 展开顶级节点
    expandTopLevelNodes() {
      this.treeList.forEach((node) => {
        if (!node.pid) {
          this.updateNode({ id: node.id, isExpanded: true });
        }
      });
    },

    // 添加子项节点
    addNode({ node, level }) {
      console.log(node, level);
      this.curLevel = level;
      this.curNode = node;
      this.title = "添加子项";
      this.nodeText = "";
      this.showVisible = true;
      this.nav_type = node.nav_type ? node.nav_type : 1;
    },

    // 编辑节点
    editNode({ node, level }) {
      console.log(node, level);
      this.curLevel = level;
      this.curNode = node;
      this.title = "编辑";
      this.nodeText = node.type_name;
      this.showVisible = true;
      this.nav_type = node.nav_type ? node.nav_type : 1;
    },

    // 添加、编辑请求
    handleSubmit(text) {
      let url, data;
      if (this.title == "编辑") {
        url = "";
        data = {
          project_id: this.projectId,
          id: this.curNode.id,
          type_name: text,
        };
      } else {
        url = "";
        let pid = this.curLevel ? this.curNode.id : 0;
        data = {
          project_id: this.projectId,
          pid: pid,
          type_name: text,
          nav_type: this.nav_type,
        };
      }
      console.log(url, data);
      this.$api.post(url, data).then((res) => {
        this.$message.success("保存成功");
        this.showVisible = false;
        this.getTreeList(); // 刷新树
        this.$emit("changeId", { node: this.curNode, level: this.curLevel });
        this.select_id = this.curNode.id;
        // this.$refs.tree.selectNode(this.curNode, this.curLevel)
        // 展开当前节点
        this.updateNode({ id: this.curNode.id, isExpanded: true });
        // this.$refs.tree.selectNode(this.curNode, this.curLevel)
      });
    },

    // 删除
    delNode({ node, level }) {
      console.log(node, level);
      this.delVisible = true;
      this.curNode = node;
    },

    // 确认删除
    handleDelete() {
      const url = "/project/ProjectCostTypes/ProjectClassListDel";
      const data = { id: this.curNode.id, project_id: this.projectId };
      this.$api.post(url, data).then((res) => {
        this.$message.success("删除成功");
        this.delVisible = false;
        this.getTreeList();
        // 删除后检查父级节点是否还有其他子节点
        const parentNode = this.findParentNode(this.treeList, this.curNode.pid);
        if (parentNode) {
          // 检查父节点是否还有其他子节点
          const hasSiblings =
            parentNode.children && parentNode.children.length > 0;
          if (hasSiblings) {
            this.handleNodeClicked({
              node: parentNode,
              level: this.curLevel - 1,
            });
          } else {
            // 如果没有其他子节点，可以选择父节点
            this.select_id = parentNode.id; // 选中父节点
            this.$emit("changeId", {
              node: parentNode,
              level: this.curLevel - 1,
            });
          }
        } else {
          // 如果没有父节点，选中第一个节点
          if (this.treeList.length > 0) {
            this.select_id = this.treeList[0].id; // 选中第一个节点
            this.$emit("changeId", { node: this.treeList[0], level: 0 }); // 触发选中事件
          }
        }
      });
    },

    // 查找父级节点
    findParentNode(nodes, parentId) {
      for (const node of nodes) {
        if (node.id === parentId) {
          return node;
        }
        if (node.children) {
          const found = this.findParentNode(node.children, parentId);
          if (found) {
            return found;
          }
        }
      }
      return null;
    },

    // 更新节点信息
    updateNode(updatedNode) {
      this.treeList = this.mapTree(this.treeList, (node) =>
        node.id === updatedNode.id
          ? { ...node, isExpanded: updatedNode.isExpanded }
          : node
      );
    },

    // 节点选中后
    handleNodeClicked({ node, level }) {
      this.select_id = node.id;
      this.$emit("changeId", { node, level });
    },

    // 通用递归函数，用于展开或收起节点
    toggleNodeExpansion(nodes, isExpanded) {
      this.treeList = this.mapTree(nodes, (node) => ({
        ...node,
        isExpanded,
      }));
    },

    // 展开所有节点
    handleUnfold() {
      this.toggleNodeExpansion(this.treeList, true);
    },

    // 收起所有节点
    handleFold() {
      this.toggleNodeExpansion(this.treeList, false);
    },

    // 恢复展开状态
    restoreExpandedState(expandedIds) {
      if (!expandedIds || !expandedIds.length) return;
      const expandedSet = new Set(expandedIds);
      this.treeList = this.mapTree(this.treeList, (node) => ({
        ...node,
        isExpanded: expandedSet.has(node.id) || node.isExpanded,
      }));
    },

    // 更新展开节点 ID
    updateExpandedNodeIds() {
      this.expandedNodeIds = this.getAllExpandedNodeIds(this.treeList);
    },

    // 递归获取所有展开节点的 ID
    getAllExpandedNodeIds(nodes) {
      let ids = [];
      nodes.forEach((node) => {
        if (node.isExpanded) {
          ids.push(node.id);
        }
        if (node.children) {
          ids = ids.concat(this.getAllExpandedNodeIds(node.children));
        }
      });
      return ids;
    },

    // 搜索节点
    searchTree() {
      if (this.searchInput.trim() === "") {
        this.treeList = this.originalTreeList;
      } else {
        this.filterTree(this.searchInput);
      }
    },

    // 根据搜索词过滤树节点
    filterTree(searchTerm) {
      const searchNodes = (nodes) => {
        return nodes.reduce((acc, node) => {
          const isMatch = node.type_name.includes(searchTerm);
          const children = node.children ? searchNodes(node.children) : [];

          if (isMatch || children.length > 0) {
            return [
              ...acc,
              {
                ...node,
                isExpanded: true,
                children: children,
              },
            ];
          }
          return acc;
        }, []);
      };

      this.treeList = searchNodes(this.originalTreeList);
    },
  },
};
</script>

<style lang="less">
.new-tree {
  position: relative;
  .left,
  .left2 {
    position: relative;
    vertical-align: top;
    display: inline-block;
    width: 300px;
    height: calc(100vh - 320px);
    box-sizing: border-box;
    position: relative;
    // background: rgba(238, 243, 248);
    background: #ffffff;
    box-shadow: 4px 4px 4px 4px rgba(0, 0, 0, 0.1);
    .search-block {
      padding: 8px 8px 0;
      :deep(.el-input__inner) {
        padding: 0 0 0 8px;
        border: none;
        border-radius: 4px;
        background: #ffffff;
      }
      .el-divider--horizontal {
        display: block;
        height: 1px;
        width: 100%;
        margin: 8px 0 0;
        padding: 0;
      }
    }

    .left-control {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateX(20px);
      z-index: 99;
    }
  }
  .left2 {
    width: 10px;
  }
  .bottom {
    margin: 0 10px;
    box-sizing: border-box;
    border-top: 1px solid rgba(11, 47, 89, 0.1);
    position: absolute;
    bottom: 0;
    left: 0;
    width: 280px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    .el-button {
      color: var(--primary-color);
    }
  }
}
.panel-slide-enter-active,
.panel-slide-leave-active {
  transition: transform 0.1s ease-out, opacity 0.1s ease-out;
  will-change: transform, opacity;
  transform-origin: left center;
  backface-visibility: hidden;
  -webkit-font-smoothing: antialiased;
}
.panel-slide-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 300px;
}
.panel-slide-enter-from,
.panel-slide-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
.panel-slide-enter-to,
.panel-slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>
