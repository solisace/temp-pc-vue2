/**
 * @Description: 档案协查相关常量
 * @Author: fal
 * @Date: 2026-01-22
 */

// 协查目的选项
export const ARCHIVE_CHECK_PURPOSE_OPTIONS = [
  { label: "工作考察", value: "0" },
  { label: "内部检查", value: "1" },
  { label: "外部检查", value: "2" },
  { label: "学术研究", value: "3" },
  { label: "编史修志", value: "4" },
  { label: "经济建设", value: "5" },
  { label: "宣传教育", value: "6" },
  { label: "其他", value: "7" },
];

// 协查目的映射（用于表格显示）
export const ARCHIVE_CHECK_PURPOSE_MAP = {
  0: { label: "工作考察", color: "#606266" },
  1: { label: "内部检查", color: "#606266" },
  2: { label: "外部检查", color: "#606266" },
  3: { label: "学术研究", color: "#606266" },
  4: { label: "编史修志", color: "#606266" },
  5: { label: "经济建设", color: "#606266" },
  6: { label: "宣传教育", color: "#606266" },
  7: { label: "其他", color: "#606266" },
};

// 协查状态映射
export const ARCHIVE_CHECK_STATUS_MAP = {
  0: { label: "未提交", color: "#909399" },
  1: { label: "审批中", color: "#409EFF" },
  2: { label: "已通过", color: "#67C23A" },
  3: { label: "未通过", color: "#F56C6C" },
};
