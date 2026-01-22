/*
 * @Description:
 * @Author: fal
 * @Date: 2026-01-20 17:45:32
 * @FilePath: \dams-pc\src\api\index.js
 * @LastEditTime: 2026-01-22 11:04:30
 */
// 认证相关URL
export const AUTH = {
  LOGIN: "/login", // 登录
  GET_CURRENT_USER: "/sys/user/getCurrentUserInfo", // 获取当前用户信息
  GET_KEY: "/getRSAKey", // 获取RSA公钥
};

// 档案借阅相关URL
export const BORROW = {
  GET_BORROW_RECORD: "/archivesuse/borrowRecord/load", // 获取借阅记录
  GET_ASSIST_APPLY: "/assistapply/yAssistapply/load", // 获取档案协查记录
  SUBMIT_ASSIST_APPLY: "/assistapply/yAssistapply/save2", // 提交档案协查申请
  ADD_ASSIST_APPLY: "/assistapply/yAssistapply/save2", // 新增档案协查申请
  UPDATE_ASSIST_APPLY: "/assistapply/yAssistapply/save2", // 更新档案协查申请
  DELETE_ASSIST_APPLY: "", // 删除档案协查申请
};

// 用户相关URL
export const USER = {
  GET_CURRENT_USER: "/sys/user/getCurrentUserInfo", // 获取用户信息
};

// 导出所有URL常量作为单一对象
export const URL = {
  ...AUTH,
  ...BORROW,
  ...USER,
};
