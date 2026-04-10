// 全局状态
let state = {
  testType: null, // 'work' | 'love'
  currentQuestions: [],
  answers: [],
  currentIndex: 0,
  result: null
};

// 工具函数
function $(selector) {
  return document.querySelector(selector);
}

function $$(selector) {
  return document.querySelectorAll(selector);
}

// 随机抽题
function randomPick(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, arr.length));
}

// 计算结果
function calculate(questions, answers, dims) {
  const scores = {};
  Object.keys(dims).forEach(key => scores[key] = 0);
  
  answers.forEach(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    if (question) {
      const option = question.options[answer.optionIndex];
      if (option) {
        Object.entries(option.scores).forEach(([dim, score]) => {
          if (scores[dim] !== undefined) scores[dim] += score;
        });
      }
    }
  });
  
  return Object.entries(scores)
    .map(([dim, score]) => ({ dim, score }))
    .sort((a, b) => b.score - a.score);
}

// 获取人格类型
function getPersonalityType(scores, dims) {
  const primary = scores[0];
  const secondary = scores[1];
  
  if (!primary || primary.score === 0) {
    return { primary: { dim: 'jueyuan', score: 1 }, secondary: null, label: '恋爱绝缘体' };
  }
  
  let label = '';
  if (secondary && secondary.score > 0) {
    label = `${dims[primary.dim]?.name || primary.dim} + ${dims[secondary.dim]?.name || secondary.dim}`;
  } else {
    label = dims[primary.dim]?.name || primary.dim;
  }
  
  return { primary, secondary, label };
}

// 渲染页面
function render() {
  const app = $('#app');
  
  if (!state.testType) {
    renderHome(app);
  } else if (!state.result) {
    renderTest(app);
  } else {
    renderResult(app);
  }
}

// 渲染首页
function renderHome(container) {
  container.innerHTML = `
    <div class="container">
      <div class="header">
        <span class="logo-text">Silly Test</span>
        <span class="logo-sub">傻乎乎的性格测试</span>
      </div>
      
      <div class="intro-card">
        <span class="intro-text">你是否曾在深夜思考："我到底是什么人？"</span>
        <span class="intro-text">这个测试不科学，不严谨，但可能很准。</span>
        <span class="intro-text">选择下方测试，开启你的性格探险之旅 🚀</span>
      </div>
      
      <div class="entry-card" onclick="startTest('work')">
        <div class="entry-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">💼</div>
        <div class="entry-info">
          <div class="entry-title">职场打工人测试</div>
          <div class="entry-desc">测测你是哪种打工魂</div>
        </div>
        <span class="arrow">›</span>
      </div>
      
      <div class="entry-card" onclick="startTest('love')">
        <div class="entry-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)">💕</div>
        <div class="entry-info">
          <div class="entry-title">恋爱类型测试</div>
          <div class="entry-desc">你是恋爱中的哪种生物</div>
        </div>
        <span class="arrow">›</span>
      </div>
      
      <div class="footer">
        <span class="footer-text">基于 MBTI 框架 | 纯属娱乐 | 认真你就赢了</span>
      </div>
    </div>
  `;
}

// 渲染测试页
function renderTest(container) {
  const question = state.currentQuestions[state.currentIndex];
  const progress = ((state.currentIndex + 1) / state.currentQuestions.length) * 100;
  const selectedAnswer = state.answers.find(a => a.questionId === question.id);
  
  container.innerHTML = `
    <div class="container">
      <div class="progress">
        <div class="progress-bar" style="width: ${progress}%"></div>
      </div>
      
      <div class="question-header">
        <span class="question-num">${state.currentIndex + 1} / ${state.currentQuestions.length}</span>
        <span class="question-type">${state.testType === 'work' ? '💼 职场测试' : '💕 恋爱测试'}</span>
      </div>
      
      <div class="question-card">
        <span class="question-title">${question.title}</span>
      </div>
      
      <div class="options">
        ${question.options.map((opt, idx) => `
          <div class="option ${selectedAnswer?.optionIndex === idx ? 'selected' : ''}" onclick="selectOption(${idx})">
            <span class="option-text">${opt.text}</span>
          </div>
        `).join('')}
      </div>
      
      <div class="tip">
        <span class="tip-text">${selectedAnswer ? '已选择，继续下一题' : '选择一个答案继续'}</span>
      </div>
    </div>
  `;
}

// 渲染结果页
function renderResult(container) {
  const emoji = TYPE_EMOJI[state.result.primary.dim] || '🤔';
  const shareText = `我在 Silly Test 中测出了「${state.result.label}」！${state.result.desc}\n你也来试试？`;
  
  container.innerHTML = `
    <div class="container">
      <div class="result-card">
        <span class="result-emoji">${emoji}</span>
        <span class="result-type">${state.result.label}</span>
        <span class="result-desc">${state.result.desc}</span>
        
        <div class="divider"></div>
        
        <div class="result-tag">
          <span class="tag-text">${state.testType === 'work' ? '💼 职场打工人' : '💕 恋爱类型'}</span>
        </div>
        
        <div class="scores">
          <div class="score-item">
            <span class="score-label">主型</span>
            <span class="score-value">${(state.result.primary.score * 10).toFixed(0)}分</span>
          </div>
          ${state.result.secondary ? `
          <div class="score-item">
            <span class="score-label">副型</span>
            <span class="score-value">${(state.result.secondary.score * 10).toFixed(0)}分</span>
          </div>
          ` : ''}
        </div>
        
        <div class="share-box">
          <span class="share-label">分享文案</span>
          <div class="share-text-box">
            <span class="share-text">${shareText}</span>
          </div>
        </div>
        
        <div class="btn-group">
          <button class="btn-share" onclick="copyShare()">复制分享文案</button>
          <button class="btn-restart" onclick="restart()">重新测试</button>
        </div>
      </div>
      
      <div class="footer">
        <span class="footer-text" style="color: rgba(255,255,255,0.6)">本测试纯属娱乐 | 认真你就赢了</span>
      </div>
    </div>
  `;
}

// 开始测试
function startTest(type) {
  state.testType = type;
  state.currentQuestions = type === 'work' 
    ? randomPick(WORK_QUESTIONS, 15 + Math.floor(Math.random() * 6))
    : randomPick(LOVE_QUESTIONS, 15 + Math.floor(Math.random() * 6));
  state.answers = [];
  state.currentIndex = 0;
  state.result = null;
  render();
}

// 选择选项
function selectOption(optionIndex) {
  const question = state.currentQuestions[state.currentIndex];
  
  // 如果已答过，先移除旧答案
  const existingIdx = state.answers.findIndex(a => a.questionId === question.id);
  if (existingIdx >= 0) {
    state.answers[existingIdx] = { questionId: question.id, optionIndex };
  } else {
    state.answers.push({ questionId: question.id, optionIndex });
  }
  
  // 延迟跳转
  setTimeout(() => {
    if (state.currentIndex < state.currentQuestions.length - 1) {
      state.currentIndex++;
      render();
    } else {
      // 计算结果
      const dims = state.testType === 'work' ? WORK_DIMS : LOVE_DIMS;
      const questions = state.testType === 'work' ? WORK_QUESTIONS : LOVE_QUESTIONS;
      const scores = calculate(questions, state.answers, dims);
      const result = getPersonalityType(scores, dims);
      const desc = dims[result.primary.dim]?.desc || '';
      
      state.result = { label: result.label, primary: result.primary, secondary: result.secondary, desc };
      render();
    }
  }, 200);
}

// 复制分享文案
function copyShare() {
  const shareText = `我在 Silly Test 中测出了「${state.result.label}」！${state.result.desc}\n你也来试试？`;
  navigator.clipboard.writeText(shareText).then(() => {
    alert('已复制到剪贴板！');
  }).catch(() => {
    alert('复制失败，请手动复制');
  });
}

// 重新测试
function restart() {
  state.testType = null;
  state.currentQuestions = [];
  state.answers = [];
  state.currentIndex = 0;
  state.result = null;
  render();
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  render();
});
