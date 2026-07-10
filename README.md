# 省途 - 学生极限穷游智能规划网站

面向学生群体的低成本旅行智能规划平台，覆盖全国主要城市，整合景点、美食、交通、住宿等真实票价数据，帮助用户一键生成高性价比行程。

## 技术栈

- **前端**: Vue 3 + Vite + Pinia + Vue Router
- **后端**: Express + JWT 鉴权
- **数据库**: PostgreSQL (Neon Serverless)
- **地图**: 高德地图 API (AMap)
- **数据来源**: 各城市官方票价、携程、本地宝等

## 功能

- 城市攻略浏览（免费/付费景点、美食推荐、交通速查）
- 智能行程规划（基于预算和天数生成行程）
- 往返交通查询（高铁/普速列车票价）
- 住宿推荐（青旅/民宿/经济型酒店）
- 用户系统（注册/登录、行程保存与历史管理）
- 避坑指南（真实旅行经验分享）

## 快速开始

```bash
# 安装依赖
npm install

# 启动后端 (端口 3001)
npm run server

# 启动前端 (端口 3000)
npm run dev
```

访问 `http://localhost:3000`

## 环境变量

复制 `.env` 文件，配置以下变量：

| 变量 | 说明 |
|------|------|
| `VITE_AMAP_KEY` | 高德地图 JS API Key |
| `VITE_AMAP_SECRET` | 高德地图 Secret |
| `DATABASE_URL` | Neon PostgreSQL 连接字符串 |
| `JWT_SECRET` | JWT 签名密钥 |

## 项目结构

```
travel-save/
├── src/                    # 前端源码
│   ├── views/              # 页面组件
│   │   ├── Home.vue        # 首页
│   │   ├── Plan.vue        # 行程规划
│   │   ├── Result.vue      # 行程结果
│   │   ├── Profile.vue     # 个人中心
│   │   ├── History.vue     # 历史行程
│   │   └── Tips.vue        # 避坑指南
│   ├── components/         # 公共组件
│   ├── stores/             # Pinia 状态管理
│   ├── router/             # 路由配置
│   ├── data/               # 城市数据
│   └── utils/              # 工具函数
├── server/                 # 后端源码
│   ├── index.js            # 服务入口
│   ├── routes.js           # 路由
│   ├── auth.js             # JWT 鉴权
│   ├── db.js               # 数据库
│   ├── ctripParser.js      # 携程数据解析
│   └── data/               # 景点/美食/住宿数据
└── vite.config.js          # Vite 配置
```

## 数据覆盖

全国 40+ 城市数据，涵盖景点门票、美食价格、住宿费用、交通票价等真实信息。
