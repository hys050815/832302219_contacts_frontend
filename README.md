# 联系人管理系统 - 前端

基于 Vue 3 + Element Plus 的联系人管理系统前端项目。

## 技术栈

- **框架：** Vue 3.3
- **构建工具：** Vite 4.4
- **UI组件库：** Element Plus 2.3
- **路由：** Vue Router 4.2
- **状态管理：** Pinia 2.1
- **HTTP客户端：** Axios 1.5
- **样式：** SCSS

## 功能特性

### 用户管理
- ✅ 用户登录
- ✅ 用户注册
- ✅ 个人中心
- ✅ 修改密码

### 联系人管理
- ✅ 联系人列表（分页、搜索）
- ✅ 添加联系人
- ✅ 编辑联系人
- ✅ 删除联系人
- ✅ 查看联系人详情
- ✅ 收藏联系人
- ✅ 按分组筛选
- ✅ 按标签筛选

### 分组管理
- ✅ 创建分组
- ✅ 分组列表（显示数量）
- ✅ 按分组筛选联系人

### 标签管理
- ✅ 创建标签
- ✅ 标签列表
- ✅ 为联系人添加多个标签

### 特色功能
- ✅ 生日提醒（本月生日列表）
- ✅ Excel 导入联系人
- ✅ Excel 导出联系人
- ✅ 响应式设计
- ✅ 头像展示

## 快速开始

### 环境要求

- Node.js 16+
- npm 或 yarn

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/hys050815/832302219_contacts_frontend.git
cd 832302219_contacts_frontend
```

2. **安装依赖**
```bash
npm install
# 或
yarn install
```

3. **配置后端地址**

编辑 `vite.config.js`，修改代理配置：

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',  // 后端地址
      changeOrigin: true
    }
  }
}
```

4. **启动开发服务器**
```bash
npm run dev
# 或
yarn dev
```

访问：http://localhost:3000

5. **构建生产版本**
```bash
npm run build
# 或
yarn build
```

## 项目结构

```
832302219_contacts_frontend/
├── public/                  # 静态资源
├── src/
│   ├── api/                # API接口
│   │   ├── auth.js         # 认证接口
│   │   ├── contact.js      # 联系人接口
│   │   ├── group.js        # 分组接口
│   │   ├── tag.js          # 标签接口
│   │   └── file.js         # 文件接口
│   ├── assets/             # 资源文件
│   │   └── styles/         # 样式文件
│   ├── components/         # 公共组件
│   │   ├── ContactForm.vue      # 联系人表单
│   │   ├── ContactDetail.vue    # 联系人详情
│   │   └── ImportDialog.vue     # 导入对话框
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── stores/             # 状态管理
│   │   └── user.js         # 用户状态
│   ├── utils/              # 工具函数
│   │   └── request.js      # Axios封装
│   ├── views/              # 页面组件
│   │   ├── Login.vue       # 登录页
│   │   ├── Register.vue    # 注册页
│   │   ├── Layout.vue      # 主布局
│   │   ├── Contacts.vue    # 联系人列表
│   │   ├── Favorites.vue   # 收藏列表
│   │   ├── Birthdays.vue   # 生日提醒
│   │   └── Profile.vue     # 个人中心
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── index.html              # HTML模板
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
└── README.md              # 项目说明
```

## 页面路由

| 路径 | 组件 | 说明 |
|------|------|------|
| /login | Login | 登录页面 |
| /register | Register | 注册页面 |
| /contacts | Contacts | 联系人列表 |
| /favorites | Favorites | 收藏联系人 |
| /birthdays | Birthdays | 生日提醒 |
| /profile | Profile | 个人中心 |

## 主要组件

### ContactForm.vue
联系人添加/编辑表单组件
- 支持添加和编辑模式
- 表单验证
- 分组和标签选择
- 生日选择

### ContactDetail.vue
联系人详情展示组件
- 详细信息展示
- 收藏切换
- 点击拨打电话/发送邮件

### ImportDialog.vue
Excel导入对话框组件
- 模板下载
- 文件上传
- 导入进度提示

## 状态管理

使用 Pinia 进行状态管理：

```javascript
// 用户状态
const userStore = useUserStore()
userStore.userLogin(loginForm)    // 登录
userStore.getUserDetail()          // 获取用户信息
userStore.logout()                 // 退出登录
```

## API 封装

统一的请求封装在 `src/utils/request.js`：

```javascript
import request from '@/utils/request'

// 使用
request({
  url: '/contacts',
  method: 'get',
  params: { keyword: 'xxx' }
})
```

特性：
- 自动添加 Token
- 统一错误处理
- 401 自动跳转登录
- 响应数据解包

## 样式规范

- 使用 SCSS 预处理器
- BEM 命名规范
- 响应式设计
- Element Plus 主题定制

## 开发建议

1. **组件命名：** 使用 PascalCase
2. **文件命名：** 使用 PascalCase（组件文件）
3. **变量命名：** 使用 camelCase
4. **常量命名：** 使用 UPPER_SNAKE_CASE
5. **组件通信：** Props down, Events up
6. **状态管理：** 全局状态用 Pinia，局部状态用 ref/reactive

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 测试账号

- 用户名：`admin`
- 密码：`123456`

## 常见问题

### 1. 跨域问题
确保 `vite.config.js` 中配置了正确的代理地址。

### 2. Token 失效
Token 过期会自动跳转到登录页，重新登录即可。

### 3. 文件上传失败
检查后端服务是否正常运行，以及文件大小是否超过限制。

## 开发者

**学号：** 832302219  
**项目：** 联系人管理系统 - 前端  
**技术栈：** Vue 3 + Element Plus + Vite

