<!--
 * @Description: 借阅记录
 * @Author: fal
 * @Date: 2026-01-20 17:45:32
 * @FilePath: \dams-pc\src\views\borrow\borrowHistory.vue
 * @LastEditTime: 2026-01-22 12:04:26
-->
<template>
  <div class="borrow-list">
    <el-card shadow="never">
      <!-- 搜索条件 -->
      <temp-search
        :list="searchList"
        @search="handleSearch"
        @reset="handleReset"
      />
    </el-card>
    <el-card shadow="never">
      <!-- 借阅记录列表 -->
      <temp-table
        ref="tempTableRef"
        :table-data="tableData"
        :columns="tableColumns"
        :total="pagination.total"
        @page-change="handleChangeData"
      >
      </temp-table>
    </el-card>
  </div>
</template>

<script>
import { URL } from "@/api";

export default {
  name: "borrowList",

  data() {
    return {
      // 搜索条件
      searchForm: {},

      // 日期范围
      dateRange: [],

      // 借阅记录列表
      tableData: [],

      // 分页信息
      pagination: {
        currentPage: 1,
        pageSize: 20,
        total: 0,
      },

      // 搜索配置
      searchList: [
        {
          name: "借阅单号",
          prop: "applyno",
          type: "input",
        },
        {
          name: "经办人",
          prop: "userName",
          type: "input",
        },
        {
          name: "借阅部门",
          prop: "officeName",
          type: "input",
        },
        {
          name: "档案类型",
          prop: "archiveClass",
          type: "select",
          options: [
            { label: "文书档案", value: "文书档案" },
            { label: "实物档案", value: "实物档案" },
            { label: "基建档案", value: "基建档案" },
            { label: "会计档案", value: "会计档案" },
            { label: "科技档案", value: "科技档案" },
            { label: "设备档案", value: "设备档案" },
            { label: "声像档案", value: "声像档案" },
            { label: "工程档案", value: "工程档案" },
            { label: "照片档案", value: "照片档案" },
            { label: "合同档案", value: "合同档案" },
          ],
        },
        {
          name: "借阅类型",
          prop: "applytype",
          type: "select",
          options: [
            { label: "电子", value: "0" },
            { label: "实体", value: "1" },
          ],
        },
        {
          name: "是否逾期",
          prop: "isOverdue",
          type: "select",
          options: [
            { label: "是", value: "0" },
            { label: "否", value: "1" },
          ],
        },
        {
          name: "删除状态",
          prop: "delFlag",
          type: "select",
          options: [
            { label: "未删除", value: "0" },
            { label: "已删除", value: "1" },
          ],
        },
        // {
        //   name: "借阅日期",
        //   prop: "dateRange",
        //   type: "datetime",
        //   defaultValue: null,
        //   pickerOptions: {
        //     disabledDate: (time) => {
        //       // 禁用今天之后的日期
        //       return time.getTime() > new Date().getTime();
        //     },
        //   },
        // },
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
          label: "借阅单号",
          width: 100,
        },
        {
          prop: "borrower",
          label: "题名",
          width: 220,
        },
        {
          prop: "dept",
          label: "文号",
          width: 100,
        },
        {
          prop: "dept",
          label: "借阅部室",
          width: 80,
        },
        {
          prop: "dept",
          label: "经办人",
          width: 70,
        },
        {
          prop: "phone",
          label: "电话",
          width: 80,
        },
        {
          prop: "utilizeWayName",
          label: "利用方式",
          width: 80,
        },
        {
          prop: "archiveClass",
          label: "档案类型",
          width: 80,
        },
        {
          prop: "approveDate",
          label: "借阅时间",
          width: 150,
        },
        {
          prop: "status",
          label: "借阅状态",
          width: 80,
          type: "slot",
          options: {
            0: { text: "待审批", color: "#333" },
            1: { text: "已批准", color: "#333" },
            2: { text: "已拒绝", color: "#333" },
            3: { text: "借阅中", color: "#333" },
            4: { text: "已归还", color: "#333" },
            5: { text: "已逾期", color: "#333" },
          },
        },
        {
          prop: "returnDate",
          label: "逾期天数",
          width: 80,
        },
        {
          prop: "remarks",
          label: "备注",
          width: 150,
        },
        {
          prop: "dh",
          label: "档号",
        },
      ],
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
        .post(URL.GET_BORROW_RECORD, params)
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
  },
};
</script>

<style scoped>
.borrow-list {
  margin: 0 auto;
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>
