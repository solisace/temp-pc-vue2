# 档案管理系统

## 项目介绍

这是一个基于Vue 2.7开发的档案管理系统前端项目，主要包含档案借阅、档案利用、档案编研等模块。

## 技术栈

- Vue 2.7.16
- Vue CLI 5.x
- Element UI 2.15.14
- Vue Router 3.6.5
- Vuex 3.6.2
- Axios 1.6.7
- JSEncrypt 3.3.2

## 项目结构

```
dams-archive-vue3/
├── public/              # 静态资源
├── src/
│   ├── api/            # API接口定义
│   ├── assets/         # 项目资源
│   ├── components/     # 通用组件
│   ├── constant/       # 常量定义
│   ├── directives/     # 自定义指令
│   ├── layout/         # 布局组件
│   │   ├── tagsView/   # 标签页组件
│   │   ├── Header.vue  # 头部组件
│   │   ├── MainLayout.vue # 主布局
│   │   └── Sidebar.vue # 侧边栏组件
│   ├── router/         # 路由配置
│   ├── store/          # 状态管理
│   │   └── modules/    # Vuex模块
│   ├── styles/         # 样式文件
│   ├── utils/          # 工具函数
│   ├── views/          # 页面组件
│   │   ├── borrow/     # 档案借阅模块
│   │   ├── error/      # 错误页面
│   │   └── login/      # 登录页面
│   ├── App.vue         # 根组件
│   └── main.js         # 入口文件
├── package.json        # 项目依赖
└── README.md           # 项目说明
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

应用将在默认端口启动（通常是 `http://localhost:3000`）。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 代码检查

```bash
npm run lint
```

## 配置说明

### API配置

API请求配置位于 `src/utils/request.js`，包含请求拦截器和响应拦截器。

API地址常量定义在 `src/api/urls.js` 中，便于统一管理。

### API调用示例

```javascript
// 在组件中使用API
this.$api.post(URL.AUTH.LOGIN, { username, password })
  .then(response => {
    // 处理响应
  })
  .catch(error => {
    // 处理错误
  })
```

### 主题配置

项目支持主题切换功能，配置文件位于：
- `src/constant/themes.js` - 主题定义
- `src/styles/themes.scss` - 主题样式
- `src/utils/theme.js` - 主题切换工具

### 路由配置

路由配置位于 `src/router/index.js`，包含系统所有路由定义。

### 状态管理

使用Vuex进行状态管理，配置位于 `src/store/index.js`，模块定义在 `src/store/modules/` 目录下。

## 模块说明

### 档案借阅模块

- **借阅申请**：提交档案借阅申请
- **借阅记录**：查看所有借阅记录
- **借阅审批**：审批用户的借阅申请

### 档案利用模块

- **利用记录**：查看所有档案利用记录
- **利用统计**：统计档案利用情况

### 档案编研模块

- **编研项目**：管理编研项目
- **编研成果**：查看编研成果
- **编研审批**：审批编研项目

### 认证模块

- **登录**：用户登录系统
- **权限控制**：基于角色的权限管理

## 开发规范

1. **组件命名**：使用大驼峰命名，如 `BorrowList.vue`
2. **路由命名**：使用小驼峰命名，如 `borrowList`
3. **API命名**：使用小驼峰命名，如 `getBorrowList`
4. **代码风格**：遵循ESLint和Prettier规范
5. **目录结构**：按功能模块组织代码，保持清晰的层级结构

## 注意事项

1. 开发前请确保已正确配置API地址
2. 首次运行需要安装依赖
3. 生产环境需要将构建产物部署到Web服务器
4. 系统支持主题切换功能，可根据需要自定义主题
