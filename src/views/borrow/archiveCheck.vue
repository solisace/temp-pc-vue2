<!--
 * @Description: 档案协查
 * @Author: fal
 * @Date: 2026-01-21 14:05:50
 * @FilePath: \dams-pc\src\views\borrow\archiveCheck.vue
 * @LastEditTime: 2026-01-22 11:26:47
-->
<template>
  <div class="archive-check">
    <el-card shadow="never">
      <!-- 搜索条件 -->
      <temp-search
        :list="searchList"
        @search="handleSearch"
        @reset="handleReset"
      />
    </el-card>
    <el-card shadow="never">
      <!-- 操作按钮 -->
      <temp-btn :buttons="optButtons" @button-click="handleAdd" />
      <!-- 档案协查列表 -->
      <temp-table
        ref="tempTableRef"
        :table-data="tableData"
        :columns="tableColumns"
        :total="pagination.total"
        @page-change="handleChangeData"
      >
        <template #oper="{ row }">
          <span v-for="(btn, index) in getOperateButtons(row)" :key="index">
            <el-divider v-if="index > 0" direction="vertical"></el-divider>
            <el-button type="text" size="small" @click="btn.handler(row)">
              {{ btn.text }}
            </el-button>
          </span>
        </template>
      </temp-table>
    </el-card>

    <!-- 档案协查弹框 -->
    <archive-check-dialog
      :visible.sync="dialogVisible"
      :mode="dialogMode"
      :row-data="currentRow"
      @save="handleSave"
    />

    <!-- 流程查看弹框 -->
    <process-view-dialog
      :visible.sync="processDialogVisible"
      :row-data="currentRow"
    />
  </div>
</template>

<script>
import { URL } from "@/api";
import ArchiveCheckDialog from "./components/archiveCheck/ArchiveCheckDialog.vue";
import ProcessViewDialog from "./components/archiveCheck/ProcessViewDialog.vue";
import {
  ARCHIVE_CHECK_PURPOSE_MAP,
  ARCHIVE_CHECK_STATUS_MAP,
} from "@/constant/index";
import TempBtn from "../../components/TempBtn.vue";

export default {
  name: "ArchiveCheck",

  components: {
    ArchiveCheckDialog,
    ProcessViewDialog,
    TempBtn,
  },

  data() {
    return {
      // 搜索条件
      searchForm: {},

      // 日期范围
      dateRange: [],

      // 档案协查列表
      tableData: [],

      // 分页信息
      pagination: {
        currentPage: 1,
        pageSize: 20,
        total: 0,
      },

      // 弹框相关
      dialogVisible: false,
      dialogMode: "add", // add-新增, edit-编辑, view-查看
      currentRow: {}, // 当前操作的行数据
      processDialogVisible: false, // 流程查看弹框

      // 搜索配置
      searchList: [
        {
          name: "申请时间",
          prop: "dateRange",
          type: "datetime",
        },
        {
          name: "协查状态",
          prop: "state",
          type: "select",
          options: [
            { label: "未提交", value: "0" },
            { label: "审批中", value: "1" },
            { label: "已通过", value: "2" },
            { label: "未通过", value: "3" },
          ],
        },
      ],

      // 表格列
      tableColumns: [
        {
          prop: "index",
          label: "序号",
          width: 50,
        },
        {
          prop: "applyno",
          label: "编号",
          width: 100,
        },
        {
          prop: "applytime",
          label: "申请时间",
        },
        {
          prop: "phone",
          label: "电话",
          width: 120,
        },
        {
          prop: "email",
          label: "电子邮件",
          width: 150,
        },
        {
          prop: "days",
          label: "借阅天数",
          width: 120,
        },
        {
          prop: "md",
          label: "协查目的",
          width: 120,
          type: "status",
          options: ARCHIVE_CHECK_PURPOSE_MAP,
        },
        {
          prop: "state",
          label: "协查状态",
          width: 120,
          type: "status",
          options: ARCHIVE_CHECK_STATUS_MAP,
        },
        {
          prop: "options",
          label: "操作",
        },
      ],

      optButtons: [
        {
          text: "新增",
          type: "primary",
          id: "add",
          icon: "el-icon-plus",
        },
      ],
    };
  },

  computed: {
    // 操作按钮配置 Map
    operateButtonsMap() {
      return new Map([
        [
          "0",
          [
            { text: "查看", handler: this.handleView },
            { text: "修改", handler: this.handleEdit },
            { text: "删除", handler: this.handleDelete },
            { text: "提交", handler: this.handleSubmit },
          ],
        ],
        [
          "3",
          [
            { text: "查看", handler: this.handleView },
            { text: "流程查看", handler: this.handleViewProcess },
          ],
        ],
      ]);
    },
    // 默认按钮（其他状态）
    defaultButtons() {
      return [{ text: "查看", handler: this.handleView }];
    },
  },

  mounted() {
    this.initList();
  },

  methods: {
    // 获取操作按钮配置
    getOperateButtons(row) {
      return this.operateButtonsMap.get(row.state) || this.defaultButtons;
    },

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

    // 新增
    handleAdd() {
      this.dialogMode = "add";
      this.currentRow = {};
      this.dialogVisible = true;
    },

    // 编辑
    handleEdit(row) {
      this.dialogMode = "edit";
      this.currentRow = { ...row };
      this.dialogVisible = true;
    },

    // 查看详情
    handleView(row) {
      this.dialogMode = "view";
      this.currentRow = { ...row };
      this.dialogVisible = true;
    },

    // 流程查看
    handleViewProcess(row) {
      this.currentRow = { ...row };
      this.processDialogVisible = true;
    },

    // 删除
    handleDelete(row) {
      this.$confirm("确定要删除该档案协查吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$api
            .post(URL.DELETE_ASSIST_APPLY, { id: row.id })
            .then(() => {
              this.$message.success("删除成功");
              this.initList();
            })
            .catch((err) => {
              console.error("删除失败:", err);
              this.$message.error("删除失败");
            });
        })
        .catch(() => {});
    },

    // 提交
    handleSubmit(row) {
      this.$confirm("确定要提交该档案协查吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$api
            .post(URL.SUBMIT_ASSIST_APPLY, { id: row.id })
            .then(() => {
              this.$message.success("提交成功");
              this.initList();
            })
            .catch((err) => {
              console.error("提交失败:", err);
              this.$message.error("提交失败");
            });
        })
        .catch(() => {});
    },

    // 保存
    handleSave(params, mode) {
      const apiUrl =
        mode === "add" ? URL.ADD_ASSIST_APPLY : URL.UPDATE_ASSIST_APPLY;

      this.$api
        .post(apiUrl, params)
        .then(() => {
          this.$message.success(mode === "add" ? "新增成功" : "修改成功");
          this.dialogVisible = false;
          this.initList();
        })
        .catch((err) => {
          console.error("保存失败:", err);
          this.$message.error(mode === "add" ? "新增失败" : "修改失败");
        });
    },

    // 加载档案协查列表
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
          console.error("获取档案协查失败:", err);
        });
    },
  },
};
</script>

<style scoped>
.archive-check {
  margin: 0 auto;
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>
