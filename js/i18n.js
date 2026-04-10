// 中英文翻译
const I18N = {
  zh: {
    // 首页
    logoText: 'Silly Test',
    logoSub: '傻乎乎的性格测试',
    introLine1: '你是否曾在深夜思考："我到底是什么人？"',
    introLine2: '这个测试不科学，不严谨，但可能很准。',
    introLine3: '选择下方测试，开启你的性格探险之旅 🚀',
    workTestTitle: '职场打工人测试',
    workTestDesc: '测测你是哪种打工魂',
    loveTestTitle: '恋爱类型测试',
    loveTestDesc: '你是恋爱中的哪种生物',
    footer: '基于 MBTI 框架 | 纯属娱乐 | 认真你就赢了',

    // 测试页
    progress: '第 {current} / {total} 题',
    workLabel: '💼 职场测试',
    loveLabel: '💕 恋爱测试',
    tipSelected: '已选择，继续下一题',
    tipUnselected: '选择一个答案继续',

    // 结果页
    resultTag: '💼 职场打工人',
    loveTag: '💕 恋爱类型',
    primaryType: '主型',
    secondaryType: '副型',
    shareLabel: '分享文案',
    copyBtn: '复制分享文案',
    restartBtn: '重新测试',
    resultFooter: '本测试纯属娱乐 | 认真你就赢了',

    // 分享文案
    workSharePre: '我在 Silly Test 职场测试中测出了「',
    loveSharePre: '我在 Silly Test 恋爱测试中测出了「',
    sharePost: '」！你也来试试？',

    // 职场类型名称
    workTypes: {
      juanwang: '卷王',
      tangping: '躺平族',
      beiguxia: '背锅侠',
      moyu: '摸鱼王',
      kaihui: '开会机器',
      ppt: 'PPT之神',
      jiaxin: '夹心饼',
      shuaiguo: '甩锅高手',
      jiaban: '加班狂',
      banzhuren: '班主任',
      ganga: '社恐达人',
      shejing: '社交达人',
      jishu: '技术大牛',
      zhuren: '卷心菜'
    },

    // 职场类型描述
    workDescs: {
      juanwang: '永不停歇的工作机器',
      tangping: '拒绝内卷第一人',
      beiguxia: '职场老好人',
      moyu: '带薪蹲坑冠军',
      kaihui: '擅长各种务虚会',
      ppt: '汇报技能满点',
      jiaxin: '上有老下有小',
      shuaiguo: '责任永远不在我',
      jiaban: '996是福报',
      banzhuren: '事事关心劳心劳力',
      ganga: '能不说话就不说话',
      shejing: '人脉就是钱脉',
      jishu: '代码就是我的命',
      zhuren: '表面躺平内心狂卷'
    },

    // 恋爱类型名称
    loveTypes: {
      lianainao: '恋爱脑',
      gaoleng: '高冷杀手',
      tiangou: '舔狗',
      duli: '独立王者',
      aimao: '暧昧高手',
      jueyuan: '恋爱绝缘体',
      nuannan: '暖男/暖女',
      aojiao: '傲娇达人',
      shanhun: '闪婚族',
      motao: '母胎solo',
      qinshou: '勤兽',
      gongmin: '攻迷',
      beiping: '悲情选手',
      tiaopi: '调戏高手'
    },

    // 恋爱类型描述
    loveDescs: {
      lianainao: '付出型选手，满眼都是TA',
      gaoleng: '欲擒故纵，从不主动',
      tiangou: '卑微式恋爱，自我感动',
      duli: '恋爱不如搞钱',
      aimao: '永不确认关系的高手',
      jueyuan: '单身不是我的问题',
      nuannan: '中央空调本调',
      aojiao: '嘴硬心软口是心非',
      shanhun: '遇到对的人就结婚',
      motao: '恋爱经历为零',
      qinshou: '恋爱中像宠物一样粘人',
      gongmin: '外表软萌内心霸总',
      beiping: '注定爱上不爱自己的人',
      tiaopi: '情话满级，老司机'
    }
  },

  en: {
    // 首页
    logoText: 'Silly Test',
    logoSub: 'Silly Big Personality Test',
    introLine1: 'Have you ever wondered late at night: "Who am I really?"',
    introLine2: 'This test is unscientific, unreliable, but might be accurate.',
    introLine3: 'Choose a test below and start your personality adventure 🚀',
    workTestTitle: 'Workaholic Test',
    workTestDesc: 'Find out what kind of worker you are',
    loveTestTitle: 'Love Personality Test',
    loveTestDesc: 'What kind of lover are you?',
    footer: 'Based on MBTI | Just for fun | Take it with a grain of salt',

    // 测试页
    progress: 'Question {current} / {total}',
    workLabel: '💼 Work Test',
    loveLabel: '💕 Love Test',
    tipSelected: 'Selected, continue to next question',
    tipUnselected: 'Choose an answer to continue',

    // 结果页
    resultTag: '💼 Workaholic Type',
    loveTag: '💕 Love Type',
    primaryType: 'Primary',
    secondaryType: 'Secondary',
    shareLabel: 'Share Text',
    copyBtn: 'Copy Share Text',
    restartBtn: 'Retake Test',
    resultFooter: 'Just for fun | Take it seriously and you\'ve already won',

    // 分享文案
    workSharePre: 'I got "',
    loveSharePre: 'I got "',
    sharePost: '" on the Silly Test Work Personality! Try it yourself?',

    // 职场类型名称
    workTypes: {
      juanwang: 'Workaholic',
      tangping: 'Laying Flat',
      beiguxia: 'Scapegoat',
      moyu: 'Slacker',
      kaihui: 'Meeting Machine',
      ppt: 'PPT Master',
      jiaxin: 'Sandwich',
      shuaiguo: 'Blame Shifter',
      jiaban: 'Overtime Freak',
      banzhuren: 'Class Monitor',
      ganga: 'Social Phobic',
      shejing: 'Social Butterfly',
      jishu: 'Tech Guru',
      zhuren: 'Covert Overachiever'
    },

    // 职场类型描述
    workDescs: {
      juanwang: 'Never stops working',
      tangping: 'Refuses to participate in rat race',
      beiguxia: 'Always takes the fall',
      moyu: 'Master of paid bathroom breaks',
      kaihui: 'Expert at pointless meetings',
      ppt: 'Presentation skills maxed out',
      jiaxin: 'Stuck between bosses and subordinates',
      shuaiguo: 'Responsibility is never mine',
      jiaban: '996 is a blessing',
      banzhuren: 'Cares about everything',
      ganga: 'Would rather not speak',
      shejing: 'Networking is everything',
      jishu: 'Code is my life',
      zhuren: 'Looks laid-back but secretly anxious'
    },

    // 恋爱类型名称
    loveTypes: {
      lianainao: 'Love Fool',
      gaoleng: 'Ice Prince/Princess',
      tiangou: ' simp',
      duli: 'Independent Queen/King',
      aimao: 'Flirt Master',
      jueyuan: 'Love绝缘体',
      nuannan: 'Warm Person',
      aojiao: 'Tsundere',
      shanhun: 'Flash Marriage',
      motao: 'Forever Alone',
      qinshou: 'Clingy Pet',
      gongmin: 'Femme/Boye',
      beiping: 'Tragic Hero',
      tiaopi: 'Flirting Pro'
    },

    // 恋爱类型描述
    loveDescs: {
      lianainao: 'Gives everything, eyes only on them',
      gaoleng: 'Plays hard to get, never initiates',
      tiangou: 'Pathetic devotion',
      duli: 'Making money > romance',
      aimao: 'Never commits, always flirts',
      jueyuan: 'Single by choice (not really)',
      nuannan: 'Warms everyone, dates no one',
      aojiao: 'Says no but means yes',
      shanhun: 'Marries at first sight',
      motao: 'Zero dating experience',
      qinshou: 'Clingy like a pet',
      gongmin: 'Soft outside, boss inside',
      beiping: 'Always falls for unavailable people',
      tiaopi: 'Smooth talker, old driver'
    }
  }
};

// 获取当前语言
function getLang() {
  return localStorage.getItem('silly-test-lang') || 'zh';
}

// 设置语言
function setLang(lang) {
  localStorage.setItem('silly-test-lang', lang);
}

// 获取翻译文本
function t(key) {
  const lang = getLang();
  return I18N[lang][key] || key;
}
