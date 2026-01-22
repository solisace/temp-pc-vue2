<!--
 * @Description: 列表公用组件
 * @Author: fal
 * @Date: 2026-01-20 17:45:32
 * @FilePath: \dams-pc\src\components\TempTable.vue
 * @LastEditTime: 2026-01-22 11:30:05
-->
<template>
  <div class="tempTable">
    <el-table
      class="table"
      :data="tableData"
      :max-height="maxHeight"
      border
      stripe
      :size="size"
      @selection-change="handleSelectionChange"
    >
      <template v-for="(cl, index) in columns">
        <el-table-column
          type="selection"
          v-if="cl.type === 'selection'"
          :key="index"
        ></el-table-column>
        <el-table-column
          v-if="checkList.includes(cl.label) && cl.type !== 'selection'"
          :header-align="cl.align ?? 'center'"
          :type="cl.type"
          :sortable="cl.hasSort"
          :key="cl.label"
          :prop="cl.prop"
          :label="cl.label"
          :fixed="cl.fixed"
          :align="cl.align ?? 'center'"
          :show-overflow-tooltip="cl.showOverflowTooltip ?? true"
          :width="cl.width"
        >
          <template slot="header">
            <span v-if="cl.prop === 'index'">
              <el-dropdown
                ref="dropdown"
                v-if="columns.length > 0 && !!enableColumnSelect"
                class="right-icon"
                trigger="click"
                @click.stop
              >
                <el-tooltip
                  class="item"
                  effect="dark"
                  content="选择列"
                  placement="top"
                >
                  <div
                    class="el-dropdown-link"
                    style="cursor: pointer"
                    @click="handleShow"
                  >
                    <i
                      class="el-icon-s-grid"
                      style="
                        color: var(--primary-color);
                        font-size: 20px;
                        line-height: 39px;
                      "
                    ></i>
                  </div>
                </el-tooltip>
                <el-dropdown-menu slot="dropdown">
                  <el-scrollbar style="height: 200px">
                    <div
                      style="
                        min-width: 150px;
                        padding-left: 14px;
                        padding-right: 14px;
                      "
                    >
                      <el-checkbox-group
                        v-model="checkList"
                        @change="getChecked"
                      >
                        <el-checkbox
                          style="display: block"
                          class="mb-5"
                          :label="item.label"
                          :value="item.prop"
                          v-for="(item, index) in columns.filter(
                            (item) =>
                              item.type != 'selection' && item.prop != 'index',
                          )"
                          :key="index"
                        >
                        </el-checkbox>
                      </el-checkbox-group>
                    </div>
                  </el-scrollbar>
                </el-dropdown-menu>
              </el-dropdown>
            </span>
            <span v-else>{{ cl.label }}</span>
          </template>
          <template> </template>
          <template slot-scope="scope">
            <template v-if="cl.prop === 'index'">
              <span v-text="getIndex(scope.$index)"></span>
            </template>
            <template v-else-if="cl.render">
              <ex-slot
                :render="cl.render"
                :row="scope.row"
                :index="scope.$index"
                :column="cl"
              />
            </template>
            <template v-else-if="cl.type == 'status'">
              <span
                v-if="cl.options && cl.options[scope.row[cl.prop]]"
                :style="{ color: cl.options[scope.row[cl.prop]].color }"
              >
                {{ cl.options[scope.row[cl.prop]].label }}
              </span>
              <span v-else>-</span>
            </template>
            <template v-else-if="cl.type == 'images'">
              <el-image
                style="width: 100px; height: 100px"
                :src="scope.row[cl.prop][0]"
                fit="cover"
                :preview-src-list="scope.row[cl.prop]"
              ></el-image>
            </template>
            <template v-else-if="cl.label == '操作'">
              <slot name="oper" :row="scope.row" :scope="scope"> </slot>
            </template>
            <template v-else-if="cl.type == 'slot'">
              <slot :name="cl.prop" :row="scope.row"></slot>
            </template>
            <template v-else>{{ scope.row[cl.prop] }}</template>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <div v-if="showPagination" class="pagination">
      <el-pagination
        :page-size="pageSize"
        :page-sizes="pageSizes"
        layout="prev, pager, next, sizes"
        :total="total"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: "TempTable",
  props: {
    tableData: {
      type: Array,
      default: () => [],
    },
    columns: {
      type: Array,
      default: () => [],
    },
    total: {
      type: [Number, String],
      default: 0,
    },
    pageSizes: {
      type: Array,
      default: () => [10, 20, 50, 100], // 默认选项
    },
    maxHeight: {
      type: Number,
      default: 700,
    },
    size: {
      type: String,
      default: "small",
    },
    // 默认展示列
    showColumns: {
      type: Array,
      default: () => [],
    },
    // 是否显示表格展示筛选按钮
    enableColumnSelect: {
      type: Boolean,
      default: true,
    },
    // 是否分页
    showPagination: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      pageSize: 20, // 默认20条/页
      page: 1,
      checkList: [], // 选择展示列
    };
  },
  watch: {
    columns: {
      handler(newVal) {
        this.checkList = this.showColumns.length
          ? this.showColumns
          : newVal.map((item) => item.label);
      },
      immediate: true,
    },
  },
  methods: {
    refresh() {
      this.$emit("page-change", {
        page: this.page,
        pageSize: this.pageSize,
      });
    },
    handleCurrentChange(val) {
      this.page = val;
      this.refresh();
    },
    handleSizeChange(val) {
      this.pageSize = val;
      this.page = 1; // 切换每页条数时重置到第一页
      this.refresh();
    },
    handleSelectionChange(selection) {
      this.$emit("selection-change", selection);
    },
    // 获取序号
    getIndex(index) {
      // 计算当前页的序号
      return (this.page - 1) * this.pageSize + index + 1;
    },
    // 手动触发展示列下拉框
    handleShow() {
      this.$refs.dropdown[0]?.show();
    },
    // 获取选中项
    getChecked() {
      this.$forceUpdate();
    },
  },
};
</script>

<style lang="scss" scoped>
.tempTable {
  width: 100%;
  .table {
    margin: 20px 0 20px;
  }
  .pagination {
    display: flex;
    justify-content: end;
  }
}
</style>
