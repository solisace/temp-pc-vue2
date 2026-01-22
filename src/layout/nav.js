/*
 * @Description:
 * @Author: fal
 * @Date: 2026-01-20 17:53:26
 * @FilePath: \dams-pc\src\layout\nav.js
 * @LastEditTime: 2026-01-21 14:10:09
 */
export const menuData = [
  {
    index: "/borrow",
    title: "档案借阅",
    icon: "el-icon-document",
    submenus: [
      { path: "/borrow/myBorrow", title: "我的借阅" },
      { path: "/borrow/borrowForm", title: "借阅申请" },
      { path: "/borrow/borrowRegister", title: "借出登记" },
      { path: "/borrow/borrowHistory", title: "借阅记录" },
      { path: "/borrow/overdueReminder", title: "催还记录" },
      { path: "/borrow/archiveCheck", title: "档案协查" },
    ],
  },
  {
    index: "/use",
    title: "档案利用",
    icon: "el-icon-data-line",
    submenus: [
      { path: "/use/list", title: "利用记录" },
      { path: "/use/statistics", title: "利用统计" },
    ],
  },
  {
    index: "/research",
    title: "档案编研",
    icon: "el-icon-collection",
    submenus: [
      { path: "/research/project", title: "编研项目" },
      { path: "/research/result", title: "编研成果" },
      { path: "/research/approval", title: "编研审批" },
    ],
  },
];
