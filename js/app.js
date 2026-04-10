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
    return { primary: { dim: 'jueyuan', score: 1 }, secondary: null, label: 'jueyuan' };
  }
  
  let label = primary.dim;
  if (secondary && secondary.score > 0) {
    label = `${primary.dim}+${secondary.dim}`;
  }
  
  return { primary, secondary, label };
}

// 获取类型名称（带翻译）
function getTypeName(dim) {
  const lang = getLang();
  const workTypes = I18N[lang].workTypes || {};
  const loveTypes = I18N[lang].loveTypes || {};
  
  if (workTypes[dim]) return workTypes[dim];
  if (loveTypes[dim]) return loveTypes[dim];
  return dim;
}

// 获取类型描述（带翻译）
function getTypeDesc(dim) {
  const lang = getLang();
  const workDescs = I18N[lang].workDescs || {};
  const loveDescs = I18N[lang].loveDescs || {};
  
  if (workDescs[dim]) return workDescs[dim];
  if (loveDescs[dim]) return loveDescs[dim];
  return '';
}

// 获取标签（考虑主+副型组合）
function getResultLabel(result) {
  const lang = getLang();
  const primary = getTypeName(result.primary.dim);
  
  if (result.secondary && result.secondary.score > 0) {
    const secondary = getTypeName(result.secondary.dim);
    return `${primary} + ${secondary}`;
  }
  
  return primary;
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

// 切换语言
function toggleLang() {
  const lang = getLang() === 'zh' ? 'en' : 'zh';
  setLang(lang);
  render();
}

// 渲染首页
function renderHome(container) {
  container.innerHTML = `
    <div class="container">
      <div class="header">
        <div class="lang-toggle">
          <button class="lang-btn" onclick="toggleLang()">${getLang() === 'zh' ? 'EN' : '中文'}</button>
        </div>
        <span class="logo-text">${t('logoText')}</span>
        <span class="logo-sub">${t('logoSub')}</span>
      </div>
      
      <div class="intro-card">
        <span class="intro-text">${t('introLine1')}</span>
        <span class="intro-text">${t('introLine2')}</span>
        <span class="intro-text">${t('introLine3')}</span>
      </div>
      
      <div class="entry-card" onclick="startTest('work')">
        <div class="entry-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">💼</div>
        <div class="entry-info">
          <div class="entry-title">${t('workTestTitle')}</div>
          <div class="entry-desc">${t('workTestDesc')}</div>
        </div>
        <span class="arrow">›</span>
      </div>
      
      <div class="entry-card" onclick="startTest('love')">
        <div class="entry-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)">💕</div>
        <div class="entry-info">
          <div class="entry-title">${t('loveTestTitle')}</div>
          <div class="entry-desc">${t('loveTestDesc')}</div>
        </div>
        <span class="arrow">›</span>
      </div>
      
      <div class="footer">
        <span class="footer-text">${t('footer')}</span>
      </div>
    </div>
  `;
}

// 渲染测试页
function renderTest(container) {
  const question = state.currentQuestions[state.currentIndex];
  const progress = ((state.currentIndex + 1) / state.currentQuestions.length) * 100;
  const selectedAnswer = state.answers.find(a => a.questionId === question.id);
  const isSelected = !!selectedAnswer;
  
  // 获取翻译后的题目
  const translatedTitle = getLang() === 'en' ? getEnglishQuestion(question.id) : question.title;
  const translatedOptions = question.options.map((opt, idx) => {
    const text = getLang() === 'en' ? getEnglishOption(question.id, idx) : opt.text;
    return `<span class="option-text">${text}</span>`;
  });
  
  container.innerHTML = `
    <div class="container">
      <div class="progress">
        <div class="progress-bar" style="width: ${progress}%"></div>
      </div>
      
      <div class="question-header">
        <span class="question-num">${t('progress').replace('{current}', state.currentIndex + 1).replace('{total}', state.currentQuestions.length)}</span>
        <span class="question-type">${state.testType === 'work' ? t('workLabel') : t('loveLabel')}</span>
      </div>
      
      <div class="question-card">
        <span class="question-title">${translatedTitle}</span>
      </div>
      
      <div class="options">
        ${question.options.map((opt, idx) => `
          <div class="option ${selectedAnswer?.optionIndex === idx ? 'selected' : ''}" onclick="selectOption(${idx})">
            ${translatedOptions[idx]}
          </div>
        `).join('')}
      </div>
      
      <div class="tip">
        <span class="tip-text">${isSelected ? t('tipSelected') : t('tipUnselected')}</span>
      </div>
    </div>
  `;
}

// 渲染结果页
function renderResult(container) {
  const emoji = TYPE_EMOJI[state.result.primary.dim] || '🤔';
  const label = getResultLabel(state.result);
  const desc = getTypeDesc(state.result.primary.dim);
  const shareText = generateShareText();
  
  container.innerHTML = `
    <div class="container">
      <div class="result-card">
        <span class="result-emoji">${emoji}</span>
        <span class="result-type">${label}</span>
        <span class="result-desc">${desc}</span>
        
        <div class="divider"></div>
        
        <div class="result-tag">
          <span class="tag-text">${state.testType === 'work' ? t('resultTag') : t('loveTag')}</span>
        </div>
        
        <div class="scores">
          <div class="score-item">
            <span class="score-label">${t('primaryType')}</span>
            <span class="score-value">${(state.result.primary.score * 10).toFixed(0)}</span>
          </div>
          ${state.result.secondary ? `
          <div class="score-item">
            <span class="score-label">${t('secondaryType')}</span>
            <span class="score-value">${(state.result.secondary.score * 10).toFixed(0)}</span>
          </div>
          ` : ''}
        </div>
        
        <div class="share-box">
          <span class="share-label">${t('shareLabel')}</span>
          <div class="share-text-box">
            <span class="share-text">${shareText}</span>
          </div>
        </div>
        
        <div class="btn-group">
          <button class="btn-share" onclick="copyShare()">${t('copyBtn')}</button>
          <button class="btn-restart" onclick="restart()">${t('restartBtn')}</button>
        </div>
      </div>
      
      <div class="footer">
        <span class="footer-text" style="color: rgba(255,255,255,0.6)">${t('resultFooter')}</span>
      </div>
    </div>
  `;
}

// 生成分享文案
function generateShareText() {
  const label = getResultLabel(state.result);
  const desc = getTypeDesc(state.result.primary.dim);
  
  if (state.testType === 'work') {
    return `${t('workSharePre')}${label}」${desc}！${t('sharePost')}`;
  } else {
    return `${t('loveSharePre')}${label}」${desc}！${t('sharePost')}`;
  }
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
      const questions = state.testType === 'work' ? WORK_QUESTIONS : LOVE_QUESTIONS;
      const dims = state.testType === 'work' ? WORK_DIMS : LOVE_DIMS;
      const scores = calculate(questions, state.answers, dims);
      const result = getPersonalityType(scores, dims);
      
      state.result = {
        label: result.label,
        primary: result.primary,
        secondary: result.secondary,
        dim: result.primary.dim
      };
      render();
    }
  }, 200);
}

// 复制分享文案
function copyShare() {
  const shareText = generateShareText();
  navigator.clipboard.writeText(shareText).then(() => {
    alert(getLang() === 'zh' ? '已复制到剪贴板！' : 'Copied to clipboard!');
  }).catch(() => {
    alert(getLang() === 'zh' ? '复制失败，请手动复制' : 'Copy failed, please copy manually');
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

// 英文题目数据
const EN_QUESTIONS = {
  work: {
    1: { title: 'What\'s the first thing you do when you arrive at the office?', options: ['Make a to-do list, very organized', 'Make coffee/tea to wake up', 'Check group chats for gossip', 'Just start working, no time to waste'] },
    2: { title: 'Your boss @\'s you in the group chat asking about progress. You...', options: ['Reply immediately with clear details', 'Pretend not to see, reply later', 'DM the boss for a detailed explanation', 'Call directly, most efficient'] },
    3: { title: 'It\'s knock-off time but your work isn\'t done. You...', options: ['Must finish before leaving, it\'s my duty', 'Do it tomorrow morning, life comes first', 'Pack up and leave, work remotely at home', 'Depends, if boss is still here I stay'] },
    4: { title: 'A colleague asks you to help with work that\'s not your responsibility. You...', options: ['Refuse directly, not my job', 'Can\'t say no, reluctantly accept', 'Depends on our relationship', 'Analyze it, do it if I can learn something'] },
    5: { title: 'During a meeting, the boss asks for opinions. You usually...', options: ['Speak up actively, show thinking', 'Look at phone, pretending to think', 'Nod in agreement, don\'t stand out', 'Wait for others to speak first'] },
    6: { title: 'When making a work PPT, you prefer...', options: ['More details is better, data is key', 'Concise and clear, one slide tells all', 'Add animations and memes, audience loves it', 'Find a template online and modify it'] },
    7: { title: 'You receive work messages on the weekend. You...', options: ['Handle it immediately, work comes first', 'Reply on Monday, no work on weekends', 'Check if it\'s important first', 'Ignore it completely, phone is for fun'] },
    8: { title: 'How do you usually write your year-end summary?', options: ['Write it better than reality, show value', 'True record, no exaggeration', 'List data, results must be impressive', 'Write casually, good enough'] },
    9: { title: 'What do you like to chat about in the office?', options: ['Work skills, industry trends', 'Gossip, complaining about the boss', 'Stocks, funds, making money', 'Don\'t chat if I can avoid it'] },
    10: { title: 'When you encounter a technical problem, you...', options: ['Research it yourself, don\'t bother others', 'Quickly ask colleagues for help', 'Work overtime until it\'s solved', 'Leave it for now, maybe it\'ll solve itself tomorrow'] },
    11: { title: 'Your boss assigns a tricky new project. You...', options: ['Accept happily, challenge accepted', 'Make excuses to decline, too tired', 'Accept but need resources', 'Accept on surface, actually slack off'] },
    12: { title: 'A colleague\'s work goes wrong and blames you. You...', options: ['Endure it, being the scapegoat is fine', 'Argue back on the spot, won\'t tolerate', 'Talk it out privately, no撕破脸', 'Quietly collect evidence for later'] },
    13: { title: 'How do you spend lunch break?', options: ['Take a nap at my desk, recharge for afternoon', 'Chat and gossip with colleagues', 'Eat quickly, continue working', 'Find a place to be alone, zone out'] },
    14: { title: 'If you didn\'t have to work anymore, what would you do?', options: ['Find a place to lie flat, completely rest', 'Start my own business, keep fighting', 'Travel everywhere, experience life', 'Write code at home, work on open source'] },
    15: { title: 'When you see a voting link in the work group, you usually...', options: ['Vote immediately, instant response', 'Wait until the last day', 'Don\'t even click it, pretend not to see', 'Decide based on content'] },
    16: { title: 'What does your computer desktop look like?', options: ['Clean and organized, files categorized', 'A mess, never organize it', 'Wallpaper is wife/husband/cat', 'Full of code editors and terminals'] },
    17: { title: 'Before leaving work, you...', options: ['Double-check, make sure everything\'s fine', 'Pack up, leave exactly on time', 'Wait for colleagues to leave first, awkward otherwise', 'Post on social media: off work!'] },
    18: { title: 'The boss keeps talking about KPI in your ear. You\'re thinking...', options: ['How to exceed targets by year end', 'Can I finish early and leave early', 'Is this KPI even reasonable?', 'Here we go again, one ear in one ear out'] },
    19: { title: 'You receive a job interview invitation. You...', options: ['Quietly prepare, keeping options open', 'Forget it, too lazy to move', 'Learn about it, treat as info gathering', 'Go directly, quick job hop'] },
    20: { title: 'For company team building activities, you...', options: ['Participate actively, show yourself', 'Make an excuse to skip', 'Go but slack off the whole time', 'Depends on the activity'] }
  },
  love: {
    1: { title: 'When you like someone, you...', options: ['Confess directly, no hiding', 'Create coincidences, let them notice me', 'Pretend not to care, secretly observe', 'Be friends first, develop slowly'] },
    2: { title: 'During a date, you usually...', options: ['Arrive early, wait for them', 'Arrive exactly on time, can\'t seem too eager', 'Depends on mood, do what I want', 'Doesn\'t matter, just play on phone anyway'] },
    3: { title: 'When your partner doesn\'t reply to messages, you...', options: ['Spam messages asking what\'s wrong', 'Wait忍, don\'t initiate contact', 'Doesn\'t matter, they\'re busy I\'m busy too', 'Send one message asking, give up if no reply'] },
    4: { title: 'How many relationships have you been in?', options: ['0, forever alone', '1-2, seriously dated', '3-5, experienced', 'More than 5, too hard'] },
    5: { title: 'What\'s your view on "confessing" love?', options: ['Say it clearly if you like them, no regrets', 'Die rather than say, wait for them to confess', 'Flash marriage if the feeling is right', 'Confessing doesn\'t guarantee success anyway'] },
    6: { title: 'What matters most in a relationship?', options: ['The feeling is right, everything else is secondary', 'Financial foundation, matching backgrounds', 'Whether they treat me well', 'Whether we can talk to each other'] },
    7: { title: 'What\'s your relationship with your ex?', options: ['Deleted everything, start fresh', 'Can still be friends', 'Still in contact, tangled up', 'Don\'t dare contact, afraid of awkwardness'] },
    8: { title: 'When they say "I like you", you...', options: ['Over the moon, accept immediately', 'Act tsundere first, pretend to consider', 'Test them first', 'Freeze up, brain goes blank'] },
    9: { title: 'What do you think of the term "simp" (舔狗)?', options: ['Don\'t understand, why do that', 'Sometimes love is that卑微', 'Normal to付出 appropriately', 'That word is too harsh, don\'t say that'] },
    10: { title: 'When you fight in a relationship, you...', options: ['Must resolve immediately, can\'t sleep on it', 'Cold war until they apologize first', 'Calm down first then talk', 'Doesn\'t matter, we\'ll make up anyway'] },
    11: { title: 'Do you believe in "destiny"?', options: ['Believe, fate is predetermined', 'Don\'t believe, have to fight for it', 'Half believe half doubt', 'Believe if you do, not if you don\'t'] },
    12: { title: 'What\'s your view on "flash marriage"?', options: ['Should be decisive when you find the right person', 'Too rash, unreliable', 'Can understand, not my style', 'Date for a few years first'] },
    13: { title: 'When chatting with someone you like, you usually...', options: ['Reply instantly, can\'t let them wait', 'Reply when I want, don\'t when I don\'t', 'Wait for them to reply first', 'Can\'t even look at chat history'] },
    14: { title: 'What type of person are you attracted to?', options: ['Mature and stable, provides security', 'Funny and interesting, knows how to play', 'Independent, has ambitions', 'Good-looking is all that matters'] },
    15: { title: 'When they suggest breaking up, you...', options: ['Beg and plead, don\'t go', 'Act潇洒, turn and walk away', 'Accept quietly, heal alone', 'Agree readily, never look back'] },
    16: { title: 'What\'s your view on "flirting" (暧昧)?', options: ['Don\'t like the fuzzy period before确认关系', 'The feeling of flirting is wonderful', 'Don\'t like playing games, need clarity', 'Flirting is irresponsible'] },
    17: { title: 'Do you check your partner\'s phone in a relationship?', options: ['Won\'t, give them trust', 'Will, must know their every move', 'Occasionally peek, won\'t get caught', 'Never check, none of my business'] },
    18: { title: 'How do you like to pursue someone?', options: ['Gifts, care and attention', 'Move them with humor', 'Quietly accompany, no fanfare', 'Create romantic surprises'] },
    19: { title: 'What\'s your view on "cougar/teacher complex" (姐弟恋)?', options: ['Acceptable, age is just a number', 'Still prefer mature partners', 'Little puppy is also nice', 'Depends on situation, not absolute'] },
    20: { title: 'Will you change yourself after being in a relationship?', options: ['Yes, become better for them', 'No, I am who I am', 'Slightly adjust', 'Depends on what changes'] }
  }
};

// 获取英文题目
function getEnglishQuestion(id) {
  const lang = state.testType;
  const q = EN_QUESTIONS[lang]?.[id];
  return q?.title || WORK_QUESTIONS.find(q => q.id === id)?.title || '';
}

// 获取英文选项
function getEnglishOption(questionId, optionIndex) {
  const lang = state.testType;
  const q = EN_QUESTIONS[lang]?.[questionId];
  return q?.options?.[optionIndex] || WORK_QUESTIONS.find(q => q.id === questionId)?.options?.[optionIndex]?.text || '';
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  render();
});
