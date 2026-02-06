# 后台管理系统 - 登录与注册

基于 React + Vite + TypeScript + Express 的后台管理系统，包含登录、注册与受保护后台页。

## 功能说明

- **注册**：用户名、邮箱、密码（至少 6 位）、确认密码；后端校验并返回 JWT。
- **登录**：邮箱 + 密码，成功后跳转后台首页。
- **受保护路由**：未登录访问 `/dashboard` 会重定向到登录页。
- **退出登录**：清除本地 Token 并跳转登录页。

## 技术栈

- 前端：React 18、React Router 6、TypeScript、Tailwind CSS、Vite
- 后端：Node.js、Express、JWT、bcrypt（密码加密）
- 认证：Bearer Token 存于 `localStorage`，请求头自动携带

## 快速开始

### 1. 安装依赖

```bash
# 根目录（前端依赖）
npm install

# 后端依赖
npm run server:install
```

### 2. 启动开发环境

**方式一：前后端同时启动（推荐）**

```bash
npm start
```

- 前端：<http://localhost:5173>
- 后端 API：<http://localhost:3001>（前端通过 Vite 代理访问 `/api`）

**方式二：分别启动**

```bash
# 终端 1 - 前端
npm run dev

# 终端 2 - 后端
cd server && npm start
```

### 3. 使用流程

1. 打开 <http://localhost:5173>，会跳转到 `/dashboard`，未登录则自动跳到登录页。
2. 点击「立即注册」填写用户名、邮箱、密码并注册。
3. 注册成功后自动登录并进入后台首页。
4. 或直接在登录页使用已注册邮箱和密码登录。

## 目录结构

```
├── index.html          # 前端入口
├── src/
│   ├── main.tsx        # React 入口
│   ├── App.tsx         # 路由与页面
│   ├── api/            # 接口封装
│   ├── components/     # 通用组件（如 ProtectedRoute）
│   ├── contexts/       # Auth 状态
│   ├── pages/          # 登录、注册、Dashboard
│   └── types/          # TS 类型
├── server/
│   ├── index.js        # Express 服务与 /api/auth 接口
│   └── package.json
├── package.json
└── vite.config.ts      # 开发时代理 /api -> 3001
```

## 接口说明

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/register | 注册（body: username, email, password） |
| POST | /api/auth/login | 登录（body: email, password） |
| GET | /api/auth/me | 获取当前用户（需 Header: Authorization: Bearer &lt;token&gt;） |

当前用户数据为内存存储，重启服务后清空；生产环境请接入数据库并设置 `JWT_SECRET` 环境变量。
