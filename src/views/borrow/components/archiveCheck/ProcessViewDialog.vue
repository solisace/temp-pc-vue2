<!--
 * @Description: 流程查看弹框
 * @Author: fal
 * @Date: 2026-01-22
 * @FilePath: \dams-pc\src\views\borrow\components\archiveCheck\ProcessViewDialog.vue
-->
<template>
  <el-dialog
    title="流程跟踪"
    :visible="visible"
    width="900px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-tabs v-model="activeTab">
      <!-- 审批历史 -->
      <el-tab-pane label="审批历史" name="history">
        <temp-table
          :table-data="historyData"
          :columns="historyColumns"
          :show-pagination="false"
        >
          <template #status="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </temp-table>
      </el-tab-pane>

      <!-- 流程图跟踪 -->
      <el-tab-pane label="流程图跟踪" name="flowchart">
        <div class="flowchart-container">
          <el-empty description="流程图功能开发中..." />
        </div>
      </el-tab-pane>
    </el-tabs>

    <div slot="footer" class="dialog-footer">
      <temp-btn
        :buttons="footerButtons"
        aline="center"
        @button-click="handleClose"
      />
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "ProcessViewDialog",

  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    rowData: {
      type: Object,
      default: () => ({}),
    },
  },

  data() {
    return {
      activeTab: "history",
      historyData: [],
      historyColumns: [
        {
          prop: "taskName",
          label: "任务名称",
          minWidth: 150,
        },
        {
          prop: "handleTime",
          label: "处理时间",
          width: 160,
        },
        {
          prop: "handler",
          label: "处理人",
          width: 100,
        },
        {
          prop: "status",
          label: "审核情况",
          width: 100,
        },
        {
          prop: "opinion",
          label: "意见",
          minWidth: 200,
        },
      ],
    };
  },

  computed: {
    footerButtons() {
      return [
        {
          id: "close",
          text: "关 闭",
          type: "default",
        },
      ];
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.loadHistoryData();
      }
    },
  },

  methods: {
    // 加载审批历史数据
    loadHistoryData() {
      // TODO: 调用接口获取审批历史
      // 模拟数据
      this.historyData = [
        {
          taskName: "提交申请",
          handleTime: "2026-01-20 10:30:00",
          handler: "张三",
          status: "1",
          opinion: "提交档案协查申请",
        },
        {
          taskName: "部门审核",
          handleTime: "2026-01-21 14:20:00",
          handler: "李四",
          status: "2",
          opinion: "同意协查申请，资料齐全",
        },
      ];
    },

    // 获取状态类型
    getStatusType(status) {
      const typeMap = {
        0: "info", // 待处理
        1: "warning", // 处理中
        2: "success", // 已通过
        3: "danger", // 未通过
      };
      return typeMap[status] || "info";
    },

    // 获取状态文本
    getStatusText(status) {
      const textMap = {
        0: "待处理",
        1: "处理中",
        2: "已通过",
        3: "未通过",
      };
      return textMap[status] || "未知";
    },

    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
.flowchart-container {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dialog-footer {
  text-align: right;
}
</style>
