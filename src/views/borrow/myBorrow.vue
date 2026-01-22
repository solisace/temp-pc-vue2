<template>
  <div class="my-borrow">
    <div class="tool box">
      <el-select v-model="value" placeholder="请选择" size="small">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>

      <el-button
        class="btn"
        type="primary"
        icon="el-icon-refresh-right"
        size="small"
        >刷新</el-button
      >
    </div>
    <div class="list box">
      <el-table
        :data="tableData"
        border
        style="width: 100%"
        height="calc(100% - 40px)"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="50"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="number"
          label="借阅单号"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="time"
          label="申请时间"
          header-align="center"
          min-width="155"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="type"
          label="借阅类型"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="purpose"
          label="借阅目的"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="method"
          label="利用方式"
          header-align="center"
          min-width="135"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="deadline"
          label="借阅天数"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="approvalTime"
          label="审批天数"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          prop="status"
          label="审批状态"
          header-align="center"
          min-width="100"
          sortable
        >
        </el-table-column>
        <el-table-column
          label="操作"
          header-align="center"
          align="center"
          min-width="250"
        >
          <template slot-scope="scope">
            <el-button @click="handleClick(scope.row)" type="text"
              >查看</el-button
            >
            <el-divider direction="vertical"></el-divider>
            <el-button @click="handleClick(scope.row)" type="text"
              >打印</el-button
            >
            <el-divider direction="vertical"></el-divider>
            <el-button @click="handleClick(scope.row)" type="text"
              >流程</el-button
            >
            <el-divider
              direction="vertical"
              v-if="scope.row.status == '审批中'"
            ></el-divider>
            <el-button
              @click="handleClick(scope.row)"
              type="text"
              v-if="scope.row.status == '审批中'"
              >撤回</el-button
            >
            <el-divider
              direction="vertical"
              v-if="scope.row.status == '已通过'"
            ></el-divider>
            <el-button
              @click="handleClick(scope.row)"
              type="text"
              v-if="scope.row.status == '已通过'"
              >导出</el-button
            >

            <el-divider
              direction="vertical"
              v-if="scope.row.status == '未提交'"
            ></el-divider>
            <el-button
              @click="handleClick(scope.row)"
              type="text"
              v-if="scope.row.status == '未提交'"
              >提交</el-button
            >
            <el-divider
              direction="vertical"
              v-if="['未提交', '未通过', '已取消'].includes(scope.row.status)"
            ></el-divider>
            <el-button
              @click="handleDelete(scope.row)"
              type="text"
              v-if="['未提交', '未通过', '已取消'].includes(scope.row.status)"
              style="color: #f56c6c"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="foot">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[20, 50, 100]"
          :page-size="pageSize"
          layout=" total, prev, pager, next,sizes, jumper"
          :total="num"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "myBorrow",
  data() {
    return {
      options: [
        {
          value: "全部",
          label: "全部",
        },
        {
          value: "未提交",
          label: "未提交",
        },
        {
          value: "审批中",
          label: "审批中",
        },
        {
          value: "已通过",
          label: "已通过",
        },
        {
          value: "未通过",
          label: "未通过",
        },
        {
          value: "已取消",
          label: "已取消",
        },
      ],
      value: "全部",
      tableData: [
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "未提交",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "已通过",
        },
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "未通过",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "已取消",
        },
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250231",
          time: "2025-06-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250232",
          time: "2025-07-25 10:24:53",
          type: "实体",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
        {
          number: "ST20250233",
          time: "2025-08-25 10:24:53",
          type: "电子",
          purpose: "工作查考",
          method: "浏览，打印，下载",
          deadline: "3天",
          approvalTime: "3天",
          status: "审批中",
        },
      ],
      currentPage: 1,
      num: 200,
      pageSize: 20,
    };
  },
  methods: {
    handleSelectionChange(val) {
      console.log(val);
    },
    handleClick(val) {
      console.log(val);
    },
    handleSizeChange(val) {
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.currentPage = val;
    },
  },
};
</script>

<style lang="less" scoped>
.my-borrow {
  height: calc(100% - 40px);
  .box {
    background-color: var(--bg-color);
    border-radius: 3px;
    border: 1px solid var(--border-color);
  }
  .tool {
    height: 50px;
    line-height: 50px;
    padding: 0 10px;
    margin-bottom: 5px;
    .btn {
      margin-left: 10px;
    }
  }
  .list {
    height: calc(100% - 55px);
    padding: 10px;
    .foot {
      height: 40px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
  }
}
</style>
