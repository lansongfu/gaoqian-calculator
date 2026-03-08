/**
 * 搞钱计算器 - 增强功能包
 * 包含：收入动画、海报生成、成功案例轮播
 */

// ========== 1. 收入数字滚动动画 ==========
function animateIncome(element, targetAmount, duration = 2000) {
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // 缓动函数（easeOutExpo）
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(start + (targetAmount - start) * ease);
    
    element.textContent = '¥' + current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      // 动画完成后触发金币特效
      createCoinRain();
    }
  }
  
  requestAnimationFrame(update);
}

// ========== 2. 金币掉落特效 ==========
function createCoinRain() {
  const coins = ['🪙', '💰', '💵', '💎'];
  const container = document.querySelector('.result-card') || document.body;
  
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const coin = document.createElement('div');
      coin.textContent = coins[Math.floor(Math.random() * coins.length)];
      coin.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: -50px;
        font-size: ${20 + Math.random() * 20}px;
        animation: coinFall ${2 + Math.random() * 2}s linear forwards;
        z-index: 9999;
        pointer-events: none;
      `;
      document.body.appendChild(coin);
      
      setTimeout(() => coin.remove(), 4000);
    }, i * 100);
  }
}

// 添加金币掉落动画 CSS
const coinStyle = document.createElement('style');
coinStyle.textContent = `
  @keyframes coinFall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
  
  .poster-modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    z-index: 10000;
    justify-content: center;
    align-items: center;
  }
  
  .poster-modal.show {
    display: flex;
  }
  
  .poster-content {
    background: white;
    padding: 30px;
    border-radius: 20px;
    max-width: 400px;
    text-align: center;
  }
  
  .poster-canvas {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 30px;
    border-radius: 15px;
    color: white;
    margin: 20px 0;
  }
  
  .poster-amount {
    font-size: 3rem;
    font-weight: bold;
    margin: 20px 0;
  }
  
  .poster-qr {
    width: 150px;
    height: 150px;
    background: white;
    margin: 20px auto;
    border-radius: 10px;
  }
`;
document.head.appendChild(coinStyle);

// ========== 3. 海报生成 ==========
function generatePoster(income) {
  const modal = document.createElement('div');
  modal.className = 'poster-modal';
  modal.innerHTML = `
    <div class="poster-content">
      <h3>🎉 我的副业收入报告</h3>
      <div class="poster-canvas" id="posterCanvas">
        <div class="poster-amount">¥${income.toLocaleString()}</div>
        <p>预计月收入</p>
        <p style="margin-top: 10px; opacity: 0.9;">超过 ${Math.floor(Math.random() * 30 + 60)}% 的打工人</p>
        <div class="poster-qr">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=http://82.157.191.32:3001" 
               style="width: 100%; height: 100%; border-radius: 10px;" alt="二维码">
        </div>
        <p style="margin-top: 15px; font-size: 0.9rem;">扫码开始搞钱</p>
      </div>
      <button onclick="downloadPoster()" style="
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 25px;
        font-size: 1rem;
        cursor: pointer;
        margin: 10px;
      ">💾 下载海报</button>
      <button onclick="closePoster()" style="
        background: #f0f0f0;
        color: #333;
        border: none;
        padding: 12px 30px;
        border-radius: 25px;
        font-size: 1rem;
        cursor: pointer;
        margin: 10px;
      ">✕ 关闭</button>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('show'), 10);
}

function closePoster() {
  const modal = document.querySelector('.poster-modal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
  }
}

function downloadPoster() {
  const canvas = document.getElementById('posterCanvas');
  html2canvas(canvas).then(canvas => {
    const link = document.createElement('a');
    link.download = '我的副业收入.png';
    link.href = canvas.toDataURL();
    link.click();
  });
}

// 加载 html2canvas 库
const script = document.createElement('script');
script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
document.head.appendChild(script);

// ========== 4. 成功案例数据 ==========
const successStories = [
  {
    avatar: '👨‍💼',
    name: '小王',
    age: 25,
    jobs: '外卖 + 自媒体写作',
    income: 12000,
    quote: '每天下班后跑 3 小时外卖，周末写稿，现在副业收入比主业还高！'
  },
  {
    avatar: '👩‍🎨',
    name: '小李',
    age: 28,
    jobs: '设计接单 + 直播带货',
    income: 20000,
    quote: '利用设计技能接单，晚上直播卖设计课程，收入翻了好几倍！'
  },
  {
    avatar: '👨‍💻',
    name: '小张',
    age: 30,
    jobs: '编程外包 + 技术博客',
    income: 30000,
    quote: '接外包项目 + 写技术文章赚广告费，实现了财务自由！'
  }
];

// ========== 5. 成功案例轮播 ==========
let currentStoryIndex = 0;

function renderStory(index) {
  const story = successStories[index];
  const container = document.getElementById('successStoryContainer');
  if (!container) return;
  
  container.innerHTML = `
    <div class="story-card" style="
      background: white;
      border-radius: 20px;
      padding: 30px;
      text-align: center;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      max-width: 500px;
      margin: 0 auto;
    ">
      <div style="font-size: 4rem; margin-bottom: 10px;">${story.avatar}</div>
      <h4 style="font-size: 1.5rem; margin-bottom: 5px;">${story.name} <span style="font-size: 1rem; color: #666;">${story.age}岁</span></h4>
      <p style="color: #666; margin-bottom: 15px;">${story.jobs}</p>
      <div style="font-size: 2.5rem; font-weight: bold; color: #ff6b6b; margin: 20px 0;">¥${story.income.toLocaleString()}</div>
      <p style="font-size: 1.1rem; line-height: 1.8; color: #333;">"${story.quote}"</p>
    </div>
  `;
}

function startStoryCarousel() {
  // 创建容器
  const section = document.createElement('section');
  section.style.cssText = 'padding: 60px 20px; text-align: center;';
  section.innerHTML = `
    <h2 style="font-size: 2rem; margin-bottom: 40px; color: white; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);">🌟 他们的副业故事</h2>
    <div id="successStoryContainer"></div>
    <div style="margin-top: 30px; display: flex; justify-content: center; gap: 10px;" id="storyDots"></div>
  `;
  
  document.querySelector('.container').appendChild(section);
  
  // 渲染第一个故事
  renderStory(0);
  updateDots();
  
  // 每 5 秒切换
  setInterval(() => {
    currentStoryIndex = (currentStoryIndex + 1) % successStories.length;
    renderStory(currentStoryIndex);
    updateDots();
  }, 5000);
}

function updateDots() {
  const dotsContainer = document.getElementById('storyDots');
  if (!dotsContainer) return;
  
  dotsContainer.innerHTML = successStories.map((_, i) => `
    <span onclick="currentStoryIndex = ${i}; renderStory(${i}); updateDots();" style="
      display: inline-block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${i === currentStoryIndex ? 'white' : 'rgba(255,255,255,0.5)'};
      cursor: pointer;
      transition: all 0.3s;
    "></span>
  `).join('');
}

// ========== 6. 初始化 ==========
document.addEventListener('DOMContentLoaded', function() {
  // 启动成功案例轮播
  startStoryCarousel();
  
  // 监听计算器表单
  const calcForm = document.getElementById('calcForm');
  if (calcForm) {
    const inputs = calcForm.querySelectorAll('input, select');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        // 延迟触发，等待计算完成
        setTimeout(() => {
          const resultElement = document.querySelector('.result-amount');
          if (resultElement) {
            const incomeText = resultElement.textContent.replace(/[^0-9]/g, '');
            const income = parseInt(incomeText);
            if (income > 0) {
              animateIncome(resultElement, income);
            }
          }
        }, 300);
      });
    });
  }
  
  // 添加"生成海报"按钮
  const resultCard = document.querySelector('.result-card');
  if (resultCard) {
    const posterBtn = document.createElement('button');
    posterBtn.textContent = '📤 生成收入海报';
    posterBtn.style.cssText = `
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      border: none;
      padding: 15px 30px;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      margin-top: 20px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      transition: all 0.3s;
    `;
    posterBtn.onmouseover = () => posterBtn.style.transform = 'translateY(-2px)';
    posterBtn.onmouseout = () => posterBtn.style.transform = 'translateY(0)';
    posterBtn.onclick = () => {
      const resultElement = document.querySelector('.result-amount');
      const incomeText = resultElement ? resultElement.textContent.replace(/[^0-9]/g, '') : '8000';
      generatePoster(parseInt(incomeText) || 8000);
    };
    resultCard.appendChild(posterBtn);
  }
});
