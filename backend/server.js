const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// 热门副业项目数据
const SIDE_PROJECTS = [
  {
    id: 1,
    name: '外卖骑手',
    category: '体力劳动',
    icon: '🛵',
    avgHourlyRate: 25,
    avgMonthlyHours: 80,
    difficulty: '简单',
    requirements: ['电动车', '健康证', '智能手机'],
    pros: ['时间灵活', '门槛低', '多劳多得'],
    cons: ['风吹日晒', '体力消耗大', '交通风险'],
    description: '美团、饿了么等平台送餐，按单计费，高峰期收入更高'
  },
  {
    id: 2,
    name: '网约车司机',
    category: '体力劳动',
    icon: '🚗',
    avgHourlyRate: 35,
    avgMonthlyHours: 60,
    difficulty: '中等',
    requirements: ['驾照(3年以上)', '本地车牌', '无犯罪记录'],
    pros: ['收入稳定', '时间自由', '接触人多'],
    cons: ['油费成本', '车辆损耗', '久坐疲劳'],
    description: '滴滴、高德等平台接单，适合有车一族'
  },
  {
    id: 3,
    name: '自媒体写作',
    category: '内容创作',
    icon: '✍️',
    avgHourlyRate: 50,
    avgMonthlyHours: 40,
    difficulty: '中等',
    requirements: ['写作能力', '领域知识', '持续输出'],
    pros: ['零成本起步', '可积累', '收入上不封顶'],
    cons: ['前期收入低', '需要积累粉丝', '竞争激烈'],
    description: '公众号、知乎、头条等平台写作，可通过广告、付费课程变现'
  },
  {
    id: 4,
    name: '短视频剪辑',
    category: '内容创作',
    icon: '🎬',
    avgHourlyRate: 60,
    avgMonthlyHours: 50,
    difficulty: '中等',
    requirements: ['剪辑软件', '审美能力', '网感'],
    pros: ['需求量大', '可远程', '单价较高'],
    cons: ['学习曲线', '改稿频繁', '设备要求'],
    description: '为博主、企业剪辑短视频，可在猪八戒、闲鱼接单'
  },
  {
    id: 5,
    name: '线上家教',
    category: '知识付费',
    icon: '📚',
    avgHourlyRate: 80,
    avgMonthlyHours: 30,
    difficulty: '较难',
    requirements: ['本科以上学历', '教学能力', '耐心'],
    pros: ['时薪高', '成就感强', '时间灵活'],
    cons: ['备课耗时', '需要口碑积累', '家长沟通'],
    description: '在线辅导学生，可通过腾讯课堂、掌门1对1等平台'
  },
  {
    id: 6,
    name: '电商客服',
    category: '线上服务',
    icon: '💬',
    avgHourlyRate: 20,
    avgMonthlyHours: 80,
    difficulty: '简单',
    requirements: ['打字快', '沟通能力', '耐心'],
    pros: ['可居家', '门槛低', '稳定'],
    cons: ['工作时间固定', '情绪劳动', '重复性高'],
    description: '淘宝、拼多多店铺客服，支持居家办公'
  },
  {
    id: 7,
    name: '翻译兼职',
    category: '专业技能',
    icon: '🌍',
    avgHourlyRate: 70,
    avgMonthlyHours: 40,
    difficulty: '较难',
    requirements: ['外语能力', '专业背景', '翻译工具'],
    pros: ['单价高', '可远程', '专业积累'],
    cons: ['需要资质', '交付压力大', '专业词汇'],
    description: '文档翻译、口译等，可在有道、译客等平台接单'
  },
  {
    id: 8,
    name: '设计接单',
    category: '专业技能',
    icon: '🎨',
    avgHourlyRate: 100,
    avgMonthlyHours: 35,
    difficulty: '较难',
    requirements: ['设计软件', '审美能力', '作品集'],
    pros: ['时薪高', '创意工作', '可远程'],
    cons: ['改稿痛苦', '需求不明确', '竞争大'],
    description: 'Logo、海报、UI设计等，可在站酷、猪八戒接单'
  },
  {
    id: 9,
    name: '编程外包',
    category: '专业技能',
    icon: '💻',
    avgHourlyRate: 150,
    avgMonthlyHours: 30,
    difficulty: '难',
    requirements: ['编程技能', '项目管理', '沟通能力'],
    pros: ['收入最高', '技术积累', '自由度高'],
    cons: ['门槛高', '项目风险', '时间难预估'],
    description: '网站开发、小程序、APP开发，可在码市、开源众包接单'
  },
  {
    id: 10,
    name: '直播带货',
    category: '内容创作',
    icon: '📱',
    avgHourlyRate: 80,
    avgMonthlyHours: 60,
    difficulty: '中等',
    requirements: ['口才', '产品知识', '直播设备'],
    pros: ['收入潜力大', '可积累粉丝', '变现快'],
    cons: ['前期投入', '需要货源', '竞争激烈'],
    description: '抖音、快手、淘宝直播带货，可通过带货佣金变现'
  }
];

// 统计数据存储（内存模拟）
let statsData = {
  totalCalculations: 0,
  totalComparisons: 0,
  projectViews: {},
  lastUpdated: new Date().toISOString()
};

// 初始化项目浏览次数
SIDE_PROJECTS.forEach(p => {
  statsData.projectViews[p.id] = 0;
});

// API: 副业收入计算
app.post('/api/calculate', (req, res) => {
  const { hourlyRate, hoursPerDay, daysPerMonth, projectId } = req.body;

  // 参数验证
  if (!hourlyRate || !hoursPerDay || !daysPerMonth) {
    return res.status(400).json({
      success: false,
      error: '请填写完整的计算参数'
    });
  }

  const monthlyHours = hoursPerDay * daysPerMonth;
  const monthlyIncome = hourlyRate * monthlyHours;
  const yearlyIncome = monthlyIncome * 12;

  // 计算工作效率指标
  const efficiencyLevel = monthlyHours >= 100 ? '高强度' : monthlyHours >= 60 ? '适中' : '轻松';

  // 税后估算（按20%综合税负）
  const afterTaxMonthly = Math.round(monthlyIncome * 0.8);
  const afterTaxYearly = Math.round(yearlyIncome * 0.8);

  // 更新统计
  statsData.totalCalculations++;
  if (projectId && statsData.projectViews[projectId] !== undefined) {
    statsData.projectViews[projectId]++;
  }
  statsData.lastUpdated = new Date().toISOString();

  res.json({
    success: true,
    data: {
      monthlyHours,
      monthlyIncome: Math.round(monthlyIncome * 100) / 100,
      yearlyIncome: Math.round(yearlyIncome * 100) / 100,
      afterTaxMonthly,
      afterTaxYearly,
      efficiencyLevel,
      dailyIncome: Math.round(hourlyRate * hoursPerDay * 100) / 100,
      hourlyRate,
      hoursPerDay,
      daysPerMonth
    }
  });
});

// API: 时薪对比
app.post('/api/compare', (req, res) => {
  const { projects } = req.body;

  if (!projects || !Array.isArray(projects) || projects.length === 0) {
    return res.status(400).json({
      success: false,
      error: '请提供要对比的副业项目'
    });
  }

  const comparisons = projects.map(p => {
    const monthlyIncome = p.hourlyRate * p.hoursPerMonth;
    const dailyAverage = monthlyIncome / 30;

    return {
      ...p,
      monthlyIncome: Math.round(monthlyIncome * 100) / 100,
      dailyAverage: Math.round(dailyAverage * 100) / 100,
      efficiency: Math.round((monthlyIncome / p.hoursPerMonth) * 100) / 100 // 单位时间收益
    };
  });

  // 按月收入排序
  comparisons.sort((a, b) => b.monthlyIncome - a.monthlyIncome);

  // 找出最优选择
  const bestIncome = comparisons[0];
  const bestEfficiency = [...comparisons].sort((a, b) => b.efficiency - a.efficiency)[0];

  statsData.totalComparisons++;
  statsData.lastUpdated = new Date().toISOString();

  res.json({
    success: true,
    data: {
      comparisons,
      bestIncome,
      bestEfficiency,
      analysis: generateComparisonAnalysis(comparisons)
    }
  });
});

// 生成对比分析文案
function generateComparisonAnalysis(comparisons) {
  if (comparisons.length === 0) return '';

  const top = comparisons[0];
  const analysis = [];

  analysis.push(`💰 综合来看，"${top.name}"月收入最高，预计可达 ¥${top.monthlyIncome}。`);

  if (comparisons.length > 1) {
    const diff = top.monthlyIncome - comparisons[1].monthlyIncome;
    if (diff > 500) {
      analysis.push(`比第二名高出 ¥${diff}，优势明显。`);
    } else if (diff > 0) {
      analysis.push(`与第二名差距不大，可根据个人兴趣选择。`);
    }
  }

  return analysis.join('');
}

// API: 获取热门副业列表
app.get('/api/projects', (req, res) => {
  const { category, sortBy = 'avgHourlyRate', order = 'desc' } = req.query;

  let projects = [...SIDE_PROJECTS];

  // 按类别筛选
  if (category) {
    projects = projects.filter(p => p.category === category);
  }

  // 排序
  projects.sort((a, b) => {
    if (order === 'desc') {
      return b[sortBy] - a[sortBy];
    }
    return a[sortBy] - b[sortBy];
  });

  res.json({
    success: true,
    data: {
      projects,
      categories: [...new Set(SIDE_PROJECTS.map(p => p.category))],
      total: projects.length
    }
  });
});

// API: 获取单个项目详情
app.get('/api/projects/:id', (req, res) => {
  const project = SIDE_PROJECTS.find(p => p.id === parseInt(req.params.id));

  if (!project) {
    return res.status(404).json({
      success: false,
      error: '项目不存在'
    });
  }

  // 更新浏览统计
  statsData.projectViews[project.id]++;
  statsData.lastUpdated = new Date().toISOString();

  res.json({
    success: true,
    data: project
  });
});

// API: 获取统计数据
app.get('/api/stats', (req, res) => {
  const topProjects = Object.entries(statsData.projectViews)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, views]) => {
      const project = SIDE_PROJECTS.find(p => p.id === parseInt(id));
      return {
        id: parseInt(id),
        name: project?.name,
        views
      };
    });

  res.json({
    success: true,
    data: {
      ...statsData,
      topProjects,
      totalProjects: SIDE_PROJECTS.length
    }
  });
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '服务运行正常',
    timestamp: new Date().toISOString()
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 搞钱计算器服务已启动: http://localhost:${PORT}`);
  console.log(`📊 API 文档: http://localhost:${PORT}/api/health`);
});

module.exports = app;
