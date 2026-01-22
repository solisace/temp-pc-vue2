<!--
 * @Description: 
 * @Author: fal
 * @Date: 2026-01-21 20:40:54
 * @FilePath: /dams-pc/src/views/borrow/overdueReminder.vue
 * @LastEditTime: 2026-01-21 23:11:14
-->
<template>
  <div class="overdue-reminder">
    <el-card shadow="never" class="list-card">
      <temp-tree-panel
        ref="TempTreePanel"
        :edit="false"
        @showTree="changeShowTree"
        @changeId="handleSelectNode"
        height="calc(100vh -300px)"
      />
    </el-card>
  </div>
</template>

<script>
import { URL } from "@/api";

export default {
  name: "overdueReminder",

  data() {
    return {
      showTree: true,
      // 分页信息
      pagination: {
        currentPage: 1,
        pageSize: 20,
        total: 0,
      },
    };
  },

  mounted() {
    this.initList();
  },

  methods: {
    handleChangeData(params) {
      this.pagination.currentPage = params.page;
      this.pagination.pageSize = params.pageSize;
      this.initList();
    },

    handleSearch(formData) {
      console.log("搜索数据:", formData);
      this.pagination.currentPage = 1;
      this.initList();
    },

    handleReset(formData) {
      console.log("重置数据:", formData);
      this.pagination.currentPage = 1;
      this.initList();
    },

    // 加载借阅记录列表
    initList() {
      const params = {
        page: this.pagination.currentPage,
        limit: this.pagination.pageSize,
        ...this.searchForm,
      };

      this.$api
        .post(URL.GET_ASSIST_APPLY, params)
        .then((res) => {
          if (res.list) {
            this.tableData = res.list;
            this.pagination.total = res.records;
          }
        })
        .catch((err) => {
          console.error("获取借阅记录失败:", err);
        });
    },
    changeShowTree(data) {
      this.showTree = data;
    },
    // 处理节点选择事件
    handleSelectNode({ node, level }) {
      console.log("选择的节点:", node, "层级:", level);
      // 在这里可以根据选择的节点执行相应的操作
    },
  },
};
</script>

<style scoped>
.overdue-reminder {
  margin: 0 auto;
}

.list-card {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>
