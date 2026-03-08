# 搞钱计算器 💰

一个帮助打工人计算副业收入的实用工具。

## 功能特性

- **收入计算器** - 输入工作时间和单价，快速计算月收入
- **时薪对比** - 不同副业时薪横向对比，找到最优选择
- **热门副业** - 10+ 热门副业项目推荐，附带收入参考
- **响应式设计** - 手机优先，完美适配各种屏幕

## 快速开始

### 安装依赖

```bash
cd backend
npm install
```

### 启动服务

```bash
npm start
```

服务将在 http://localhost:3000 启动

### 访问前端

直接用浏览器打开 `frontend/index.html` 即可使用

## 项目结构

```
gaoqian-calculator/
├── backend/
│   ├── server.js       # API 服务
│   └── package.json    # 后端依赖
├── frontend/
│   └── index.html      # 前端页面
├── README.md
└── .gitignore
```

## API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/calculate` | POST | 计算副业收入 |
| `/api/compare` | POST | 时薪对比计算 |
| `/api/projects` | GET | 获取热门副业列表 |
| `/api/stats` | GET | 获取统计数据 |

## 技术栈

- **后端**: Node.js + Express
- **前端**: HTML + CSS + JavaScript (原生)

## License

MIT
