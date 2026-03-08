# 🚀 搞钱计算器 - 部署文档

## 项目信息

- **名称：** 搞钱计算器
- **描述：** 副业收入计算工具，帮助用户评估不同副业的收益
- **技术栈：** Node.js + Express + 原生前端
- **端口：** 3001

---

## 本地开发

```bash
# 安装依赖
cd backend
npm install

# 启动服务
npm start

# 访问
http://localhost:3001
```

---

## 生产环境部署

### PM2 部署

```bash
# 启动服务
cd /root/.openclaw/workspace/projects/gaoqian-calculator/backend
pm2 start server.js --name gaoqian-calculator --env production -- PORT=3001

# 查看状态
pm2 status

# 查看日志
pm2 logs gaoqian-calculator

# 重启
pm2 restart gaoqian-calculator

# 停止
pm2 stop gaoqian-calculator
```

### 开机自启

```bash
pm2 startup
pm2 save
```

---

## 访问地址

| 环境 | 地址 |
|------|------|
| 本地 | http://localhost:3001 |
| 公网 | http://82.157.191.32:3001 |

---

## API 接口

### 健康检查
```bash
GET /api/health
```

### 获取副业项目列表
```bash
GET /api/projects
```

### 获取项目详情
```bash
GET /api/projects/:id
```

### 计算收入
```bash
POST /api/calculate
{
  "hourlyRate": 50,
  "hoursPerDay": 2,
  "daysPerWeek": 5
}
```

### 时薪对比
```bash
POST /api/compare
{
  "projects": [1, 2, 3]
}
```

---

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| PORT | 3001 | 服务端口 |

---

## 数据说明

内置 10 个热门副业项目：
1. 外卖骑手 🛵
2. 网约车司机 🚗
3. 自媒体写作 ✍️
4. 短视频剪辑 🎬
5. 线上家教 📚
6. 电商客服 💬
7. 翻译兼职 🌍
8. 设计接单 🎨
9. 编程外包 💻
10. 直播带货 📱

---

## 功能清单

### MVP 版本（已完成）
- ✅ 副业收入计算器
- ✅ 时薪对比工具
- ✅ 热门副业展示
- ✅ 项目详情查看
- ✅ 响应式设计
- ✅ 分享功能

### 后续迭代
- [ ] 用户账号系统
- [ ] 收益追踪图表
- [ ] 个性化推荐
- [ ] 社区功能
- [ ] 付费会员

---

## 监控和维护

### 查看日志
```bash
pm2 logs gaoqian-calculator --lines 50
```

### 性能监控
```bash
pm2 monit
```

### 备份数据
```bash
# 数据库备份（如有）
cp -r data /backup/gaoqian-data-$(date +%Y%m%d)
```

---

## 故障排查

### 服务无法启动
```bash
# 检查端口占用
lsof -i :3001

# 查看错误日志
pm2 logs gaoqian-calculator --err
```

### API 返回错误
```bash
# 测试健康检查
curl http://localhost:3001/api/health

# 重启服务
pm2 restart gaoqian-calculator
```

---

## 更新部署

```bash
# 拉取最新代码
cd /root/.openclaw/workspace/projects/gaoqian-calculator
git pull origin main

# 安装依赖（如有更新）
cd backend && npm install

# 重启服务
pm2 restart gaoqian-calculator
```

---

*最后更新：2026-03-08*
