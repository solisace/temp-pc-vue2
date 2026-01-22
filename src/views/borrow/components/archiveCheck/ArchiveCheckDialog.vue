<!--
 * @Description: 档案协查弹框
 * @Author: fal
 * @Date: 2026-01-22
 * @FilePath: \dams-pc\src\views\borrow\components\archiveCheck\ArchiveCheckDialog.vue
-->
<template>
  <el-dialog
    :title="dialogTitle"
    :visible="visible"
    width="800px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      :disabled="mode === 'view'"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="所属全宗" prop="fondsname">
            <el-input
              v-model="formData.fondsname"
              placeholder="请输入"
              size="small"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请人" prop="userid">
            <el-input
              v-model="formData.userid"
              placeholder="请输入"
              size="small"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="电话" prop="phone">
            <el-input
              v-model="formData.phone"
              placeholder="请输入电话"
              size="small"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="电子邮件" prop="email">
            <el-input
              v-model="formData.email"
              placeholder="请输入电子邮件"
              size="small"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="功能要求" prop="applyType">
            <el-checkbox label="打印" size="small"></el-checkbox>
            <el-checkbox label="下载" size="small"></el-checkbox>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="协查目的" prop="md">
            <el-select
              v-model="formData.md"
              placeholder="请选择"
              size="small"
              style="width: 100%"
            >
              <el-option
                v-for="option in purposeOptions"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="借阅天数" prop="days">
            <el-input-number
              v-model="formData.days"
              :min="1"
              :max="365"
              placeholder="请输入"
              size="small"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="协查全宗" prop="assistfondsId">
            <el-input
              v-model="formData.assistfondsId"
              placeholder="请选择"
              size="small"
              readonly
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="协查部门" prop="assistOffice">
            <el-select
              v-model="formData.assistOffice"
              placeholder="请选择"
              size="small"
              style="width: 100%"
            >
              <el-option label="" value=""></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="协查内容" prop="content">
            <el-input
              v-model="formData.content"
              type="textarea"
              :rows="3"
              placeholder="请输入"
              size="small"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="描述" prop="remarks">
            <el-input
              v-model="formData.remarks"
              type="textarea"
              :rows="3"
              placeholder="请输入"
              size="small"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <temp-table
      :table-data="tableData"
      :columns="tableColumns"
      :total="pagination.total"
      @page-change="handleChangeData"
    >
    </temp-table>

    <div slot="footer" class="dialog-footer">
      <temp-btn
        :buttons="footerButtons"
        aline="center"
        @button-click="handleButtonClick"
      />
    </div>
  </el-dialog>
</template>

<script>
import { ARCHIVE_CHECK_PURPOSE_OPTIONS } from "@/constant/index";

export default {
  name: "ArchiveCheckDialog",

  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    mode: {
      type: String,
      default: "add", // add-新增, edit-编辑, view-查看
    },
    rowData: {
      type: Object,
      default: () => ({}),
    },
  },

  data() {
    return {
      purposeOptions: ARCHIVE_CHECK_PURPOSE_OPTIONS,
      formData: {
        fondsname: "",
        userid: "",
        phone: "",
        email: "",
        applyType: "",
        md: "",
        days: 10,
        assistfondsId: "",
        assistOffice: "",
        content: "",
        remarks: "",
      },

      formRules: {
        fondsname: [
          { required: true, message: "请输入档案馆名称", trigger: "blur" },
        ],
        phone: [{ required: true, message: "请输入电话", trigger: "blur" }],
        email: [
          { required: true, message: "请输入电子邮件", trigger: "blur" },
          { type: "email", message: "请输入正确的邮箱格式", trigger: "blur" },
        ],
        applyType: [
          { required: true, message: "请选择申请类型", trigger: "change" },
        ],
        md: [{ required: true, message: "请选择协查目的", trigger: "change" }],
        days: [{ required: true, message: "请输入借阅天数", trigger: "blur" }],
      },

      // 分页信息
      pagination: {
        currentPage: 1,
        pageSize: 20,
        total: 0,
      },
      tableData: [],
      tableColumns: [
        {
          label: "序号",
          type: "index",
          width: 50,
        },
        {
          label: "selection",
          prop: "selection",
          width: 50,
          type: "selection",
        },
        {
          label: "档案题名",
          prop: "borrower",
        },
        {
          label: "档号",
          prop: "dh",
        },
        {
          label: "操作",
          prop: "opt",
          width: 80,
        },
      ],
    };
  },

  computed: {
    dialogTitle() {
      const titles = {
        add: "新增档案协查",
        edit: "编辑档案协查",
        view: "档案协查",
      };
      return titles[this.mode] || "档案协查";
    },
    footerButtons() {
      const buttons = [
        {
          id: "cancel",
          text: "返 回",
          type: "default",
        },
      ];
      if (this.mode !== "view") {
        buttons.unshift({
          id: "confirm",
          text: "保 存",
          type: "primary",
        });
      }
      return buttons;
    },
  },

  watch: {
    visible(val) {
      if (val) {
        this.initFormData();
      }
    },
  },

  methods: {
    handleButtonClick(btnId) {
      if (btnId === "cancel") {
        this.handleClose();
      } else if (btnId === "confirm") {
        this.handleSave();
      }
    },
    initFormData() {
      if (this.mode === "add") {
        this.resetForm();
      } else if (this.mode === "edit" || this.mode === "view") {
        this.formData = { ...this.rowData };
      }
    },

    handleChangeData(params) {
      this.pagination.currentPage = params.page;
      this.pagination.pageSize = params.pageSize;
      this.initList();
    },

    initList() {},

    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          this.$emit("save", this.formData, this.mode);
        }
      });
    },

    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },

    resetForm() {
      this.formData = {
        fondsname: "",
        userid: "",
        phone: "",
        email: "",
        applyType: "",
        md: "",
        days: 10,
        assistfondsId: "",
        assistOffice: "",
        content: "",
        remarks: "",
      };
      if (this.$refs.formRef) {
        this.$refs.formRef.clearValidate();
      }
    },
  },
};
</script>

<style scoped>
.dialog-footer {
  text-align: right;
}
</style>
