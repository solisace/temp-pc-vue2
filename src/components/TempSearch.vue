<!--
 * @Description: 搜索栏公用组件
 * @Author: fal
 * @Date: 2026-01-21 10:51:44
 * @FilePath: \dams-pc\src\components\TempSearch.vue
 * @LastEditTime: 2026-01-21 16:55:07
-->
<template>
  <div class="tempSearch" id="search">
    <div class="tempSearch-wrapper">
      <span
        v-for="(item, index) in list.filter((item) => item.name != '')"
        :key="index"
        :style="itemWidthStyle"
        class="tempSearch-item"
      >
        <span v-if="item.type !== 'check'" class="tempSearch-label"
          >{{ item.name }}：</span
        >
        <el-cascader
          v-if="item.type === 'cascader'"
          clearable
          v-model="form[item.prop]"
          :options="item.options"
          filterable
          :props="item.props"
          :size="size"
          class="tempSearch-input"
        ></el-cascader>
        <el-select
          v-model="form[item.prop]"
          v-else-if="item.type === 'select'"
          clearable
          :size="size"
          class="tempSearch-input"
        >
          <el-option
            :value="item.props ? option[item.props[0]] : option.value"
            v-for="(option, index) in item.options"
            :label="item.props ? option[item.props[1]] : option.label"
            :key="index"
          >
          </el-option>
        </el-select>
        <el-checkbox
          label
          v-else-if="item.type === 'check'"
          v-model="form[item.prop]"
          >{{ item.name }}</el-checkbox
        >

        <el-date-picker
          clearable
          :picker-options="getPickerOptions(item)"
          v-model="form[item.prop]"
          v-else-if="item.type == 'datetime'"
          type="daterange"
          value-format="yyyy-MM-dd"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :size="size"
          class="tempSearch-input"
        >
        </el-date-picker>
        <el-date-picker
          clearable
          :picker-options="getPickerOptions(item)"
          v-model="form[item.prop]"
          v-else-if="item.type == 'datetimedetail'"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :format="'yyyy-MM-dd HH:mm'"
          :value-format="'yyyy-MM-dd HH:mm:ss'"
          :size="size"
          class="tempSearch-input"
        >
        </el-date-picker>
        <el-date-picker
          v-model="form[item.prop]"
          v-else-if="item.type == 'date'"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
          placeholder="请选择"
          type="date"
          :size="size"
          class="tempSearch-input"
        ></el-date-picker>
        <el-input
          clearable
          placeholder="请输入"
          v-model="form[item.prop]"
          v-else-if="item.name != ''"
          :size="size"
          class="tempSearch-input"
        />
        <el-input
          type="number"
          clearable
          v-else-if="item.type === 'number'"
          :size="size"
          class="tempSearch-input"
        />
      </span>
      <slot name="slot" :form="form"></slot>
      <span :style="itemWidthStyle" class="tempSearch-buttons">
        <template v-if="computedButtons && computedButtons.length > 0">
          <temp-btn
            :buttons="computedButtons"
            @button-click="handleButtonClick"
          />
        </template>
        <template v-else>
          <el-button
            v-if="showSearch"
            @click="search"
            type="primary"
            :size="size"
            plain
            :icon="searchIcon"
            >{{ searchText }}</el-button
          >
          <el-button
            v-if="showReset"
            @click="handleReset"
            :size="size"
            :icon="resetIcon"
            plain
            >{{ resetText }}</el-button
          >
        </template>
        <slot name="btn" :form="form"></slot>
      </span>
    </div>
  </div>
</template>
<script>
import TempBtn from "./TempBtn.vue";

export default {
  name: "TempSearch",
  components: {
    TempBtn,
  },

  props: {
    list: {
      type: Array,
      default: () => [],
    },
    itemsPerRow: {
      type: Number,
      default: 5, // 每行显示5个搜索项宽度，以input宽度为准，不精确
    },
    size: {
      type: String,
      default: "small",
    },
    showSearch: {
      type: Boolean,
      default: true,
    },
    showReset: {
      type: Boolean,
      default: true,
    },
    // 操作按钮配置
    buttons: {
      type: Array,
      default: null,
    },
  },
  computed: {
    itemWidthStyle() {
      if (!this.itemsPerRow) {
        return {};
      }
      // 计算考虑 gap 的宽度：(100% - gap间距总和) / itemsPerRow
      // gap: 10px 在 itemsPerRow 个 item 之间会产生 (itemsPerRow - 1) 个 10px
      const gapValue = 10;
      const totalGap = gapValue * (this.itemsPerRow - 1);
      return {
        flex: `0 0 calc((100% - ${totalGap}px) / ${this.itemsPerRow})`,
        boxSizing: "border-box",
      };
    },
    // 计算操作按钮配置
    computedButtons() {
      // 如果外部传入了 buttons 配置，则使用
      if (this.buttons && Array.isArray(this.buttons)) {
        return this.buttons;
      }
      // 否则使用默认的查询和重置按钮
      const defaultButtons = [];
      if (this.showSearch) {
        defaultButtons.push({
          id: "search",
          text: "查询",
          type: "primary",
          icon: "el-icon-search",
          onClick: this.search,
        });
      }
      if (this.showReset) {
        defaultButtons.push({
          id: "reset",
          text: "重置",
          type: "default",
          icon: "el-icon-refresh",
          onClick: this.handleReset,
        });
      }
      return defaultButtons.length > 0 ? defaultButtons : null;
    },
  },
  data() {
    return {
      date: [],
      form: {},
    };
  },
  created() {
    this.initializeForm();
  },
  watch: {
    list: {
      handler() {
        this.initializeForm();
      },
      deep: true,
    },
  },
  methods: {
    // 处理按钮点击
    handleButtonClick(btnId) {
      this.$emit("button-click", btnId);
    },
    // 获取日期选择器配置
    getPickerOptions(item) {
      // 如果 item 中定义了 pickerOptions，则使用该配置
      if (item.pickerOptions) {
        return item.pickerOptions;
      }
      // 否则返回空对象
      return {};
    },
    // 初始化表单，设置默认值
    initializeForm() {
      this.form = {};
      this.list.forEach((item) => {
        if (item.prop) {
          this.$set(
            this.form,
            item.prop,
            item.defaultValue !== undefined ? item.defaultValue : null,
          );
        }
      });
    },
    // 根据传入的参数e，将e.addr赋值给this.form[e.name]
    getAddress(e) {
      this.form[e.name] = e.addr;
    },
    // 将this.form深拷贝一份，然后通过$emit方法将拷贝后的对象e传递给父组件
    search() {
      let e = this.$deepClone(this.form);
      this.$emit("search", e);
    },
    // 重置搜索条件
    handleReset() {
      this.initializeForm();
      let e = this.$deepClone(this.form);
      this.$emit("reset", e);
    },
    // 清空绑定数据：遍历this.list，如果item.prop存在，则将this.form[item.prop]设置为null
    clearSearchValues() {
      this.list.forEach((item) => {
        if (item.prop) {
          this.$set(this.form, item.prop, null);
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.tempSearch {
  .tempSearch-wrapper {
    display: -ms-flexbox;
    display: -webkit-flex;
    display: flex;
    -ms-flex-wrap: wrap;
    -webkit-flex-wrap: wrap;
    flex-wrap: wrap;
    gap: 10px;
    -ms-align-items: center;
    -webkit-align-items: center;
    align-items: center;
  }

  .tempSearch-item {
    display: -ms-flexbox;
    display: -webkit-flex;
    display: flex;
    -ms-align-items: center;
    -webkit-align-items: center;
    align-items: center;
    gap: 8px;
  }

  .tempSearch-label {
    -ms-flex-negative: 0;
    -webkit-flex-shrink: 0;
    flex-shrink: 0;
    white-space: nowrap;
  }

  .tempSearch-input {
    -ms-flex: 1;
    -webkit-flex: 1;
    flex: 1;
  }

  .tempSearch-buttons {
    display: -ms-flexbox;
    display: -webkit-flex;
    display: flex;
    gap: 8px;
    -ms-align-items: center;
    -webkit-align-items: center;
    align-items: center;
    -ms-justify-content: flex-end;
    -webkit-justify-content: flex-end;
    justify-content: flex-end;
  }
}
</style>
