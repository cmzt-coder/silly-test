// 职场打工人测试题库 - 50道题
const WORK_QUESTIONS = [
  { id: 1, title: '早上到公司，第一件事做什么？', options: [
    { text: '先列今日计划，井井有条', scores: { juanwang: 3, zhuren: 2 } },
    { text: '泡杯咖啡/茶，醒醒脑', scores: { tangping: 3, moyu: 2 } },
    { text: '看看群消息，了解八卦', scores: { kaihui: 2, shejing: 3 } },
    { text: '直接开干，不想那些', scores: { jishu: 3, jiaban: 2 } }
  ]},
  { id: 2, title: '领导突然在群里@你问工作进度，你会？', options: [
    { text: '秒回，汇报得清清楚楚', scores: { juanwang: 3, jiaban: 2 } },
    { text: '假装没看到，等会儿再回', scores: { moyu: 3, tangping: 2 } },
    { text: '私聊领导，详细说明', scores: { beiguxia: 3, ppt: 2 } },
    { text: '直接打电话，效率最高', scores: { jishu: 3, kaihui: 2 } }
  ]},
  { id: 3, title: '下班时间到了，但工作还没做完，你会？', options: [
    { text: '必须完成再走，这是职责', scores: { jiaban: 3, juanwang: 3 } },
    { text: '明天早起来做，不影响生活', scores: { tangping: 3, moyu: 2 } },
    { text: '收拾东西走，但在家远程', scores: { zhuren: 2, tangping: 2 } },
    { text: '看情况，领导在就不走', scores: { beiguxia: 3, kaihui: 2 } }
  ]},
  { id: 4, title: '同事找你帮忙做不属于你的工作，你会？', options: [
    { text: '直接拒绝，不在我的职责', scores: { shuaiguo: 3, moyu: 2 } },
    { text: '不好意思拒绝，勉强接下来', scores: { beiguxia: 3, jiaxin: 2 } },
    { text: '看关系，关系好就帮', scores: { shejing: 3, beiguxia: 2 } },
    { text: '分析一下，能学东西就做', scores: { jishu: 3, juanwang: 2 } }
  ]},
  { id: 5, title: '开会时老板问有什么意见，你通常？', options: [
    { text: '积极发言，展示思考', scores: { kaihui: 3, juanwang: 2 } },
    { text: '低头看手机，假装思考', scores: { moyu: 3, ganga: 2 } },
    { text: '点头附和，不出风头', scores: { beiguxia: 3, tangping: 2 } },
    { text: '等别人先说，再补充', scores: { ppt: 2, zhuren: 2 } }
  ]},
  { id: 6, title: '做工作汇报PPT，你更倾向于？', options: [
    { text: '越详细越好，数据要全', scores: { ppt: 3, juanwang: 2 } },
    { text: '简洁明了，一页说清', scores: { jishu: 3, tangping: 2 } },
    { text: '加点动画和梗，观众爱看', scores: { shejing: 3, kaihui: 2 } },
    { text: '网上找个模板改改', scores: { moyu: 3, shuaiguo: 2 } }
  ]},
  { id: 7, title: '周末突然收到工作消息，你会？', options: [
    { text: '立刻处理，工作第一', scores: { jiaban: 3, juanwang: 3 } },
    { text: '周一再回，周末不工作', scores: { tangping: 3, moyu: 2 } },
    { text: '看一下重要不重要再说', scores: { zhuren: 2, jiaxin: 2 } },
    { text: '直接忽略，刷手机要紧', scores: { moyu: 3, ganga: 2 } }
  ]},
  { id: 8, title: '年终总结你通常怎么写？', options: [
    { text: '写得比现实好一点，体现价值', scores: { ppt: 3, juanwang: 2 } },
    { text: '真实记录，不浮夸', scores: { jishu: 3, tangping: 2 } },
    { text: '列数据，成绩要亮眼', scores: { kaihui: 3, jiaban: 2 } },
    { text: '随便写写，差不多就行', scores: { moyu: 3, tangping: 2 } }
  ]},
  { id: 9, title: '办公室里最喜欢聊什么？', options: [
    { text: '工作技能、行业发展', scores: { jishu: 3, juanwang: 2 } },
    { text: '八卦、吃瓜、吐槽老板', scores: { shejing: 3, kaihui: 2 } },
    { text: '股票、基金、搞钱', scores: { tangping: 2, shejing: 2 } },
    { text: '能不聊天就不聊', scores: { ganga: 3, moyu: 2 } }
  ]},
  { id: 10, title: '遇到技术难题，你会？', options: [
    { text: '自己研究，不麻烦别人', scores: { jishu: 3, ganga: 2 } },
    { text: '赶紧请教同事，求助', scores: { shejing: 3, beiguxia: 2 } },
    { text: '加班搞定，不解决不罢休', scores: { jiaban: 3, juanwang: 2 } },
    { text: '先放着，说不定明天就通了', scores: { moyu: 3, tangping: 2 } }
  ]},
  { id: 11, title: '领导安排了一个棘手的新项目，你会？', options: [
    { text: '欣然接受，挑战一下', scores: { juanwang: 3, jiaban: 2 } },
    { text: '找借口推脱，不想太累', scores: { tangping: 3, shuaiguo: 2 } },
    { text: '接受但要资源支持', scores: { zhuren: 3, jiaxin: 2 } },
    { text: '表面接受，实际摸鱼', scores: { moyu: 3, zhuren: 2 } }
  ]},
  { id: 12, title: '同事工作出了问题甩锅给你，你会？', options: [
    { text: '忍了，背锅就背锅吧', scores: { beiguxia: 3, jiaxin: 2 } },
    { text: '当场反驳，绝不忍受', scores: { shejing: 3, juanwang: 2 } },
    { text: '私聊沟通解决，不撕破脸', scores: { zhuren: 3, ppt: 2 } },
    { text: '默默收集证据，以后用', scores: { shuaiguo: 3, jishu: 2 } }
  ]},
  { id: 13, title: '午休时间你怎么安排？', options: [
    { text: '趴桌上补觉，为下午充电', scores: { tangping: 3, jiaban: 2 } },
    { text: '和同事聊天八卦', scores: { shejing: 3, kaihui: 2 } },
    { text: '随便吃点，继续干活', scores: { juanwang: 3, jiaban: 2 } },
    { text: '找个地方独处，放空自己', scores: { ganga: 3, moyu: 2 } }
  ]},
  { id: 14, title: '如果有一天不用上班了，你想？', options: [
    { text: '找个地方躺平，彻底休息', scores: { tangping: 3, moyu: 2 } },
    { text: '自己创业，继续奋斗', scores: { juanwang: 3, jiaban: 2 } },
    { text: '到处旅游，体验生活', scores: { shejing: 3, tangping: 2 } },
    { text: '在家写代码，做开源', scores: { jishu: 3, tangping: 2 } }
  ]},
  { id: 15, title: '工作群里的投票链接，你通常？', options: [
    { text: '看到就投，秒回', scores: { juanwang: 3, shejing: 2 } },
    { text: '等最后一天再投', scores: { tangping: 3, moyu: 2 } },
    { text: '根本不点开，当没看到', scores: { ganga: 3, moyu: 2 } },
    { text: '看内容再决定', scores: { zhuren: 2, ppt: 2 } }
  ]},
  { id: 16, title: '电脑桌面是什么样的？', options: [
    { text: '整洁有序，文件分类清楚', scores: { juanwang: 2, ppt: 2 } },
    { text: '一团糟，根本不整理', scores: { moyu: 3, tangping: 2 } },
    { text: '壁纸是老婆/老公/猫', scores: { shejing: 2, tangping: 2 } },
    { text: '全是代码编辑器和终端', scores: { jishu: 3, jiaban: 2 } }
  ]},
  { id: 17, title: '下班前你会？', options: [
    { text: '检查一遍，确保没问题', scores: { juanwang: 3, beiguxia: 2 } },
    { text: '收拾东西，到点就走', scores: { tangping: 3, moyu: 2 } },
    { text: '等待同事先走，怕尴尬', scores: { ganga: 3, zhuren: 2 } },
    { text: '发个朋友圈：下班了！', scores: { shejing: 3, kaihui: 2 } }
  ]},
  { id: 18, title: '老板在耳边念叨KPI，你在想？', options: [
    { text: '如何在年底超额完成', scores: { juanwang: 3, jiaban: 2 } },
    { text: '能不能早点完成早点下班', scores: { tangping: 3, moyu: 2 } },
    { text: '这个KPI合理吗？', scores: { zhuren: 2, jishu: 2 } },
    { text: '又来了，左耳进右耳出', scores: { moyu: 3, ganga: 2 } }
  ]},
  { id: 19, title: '收到面试邀请，你会？', options: [
    { text: '偷偷准备，骑驴找马', scores: { zhuren: 3, juanwang: 2 } },
    { text: '算了，不想动了', scores: { tangping: 3, moyu: 2 } },
    { text: '了解一下，当作信息收集', scores: { jishu: 2, shejing: 2 } },
    { text: '直接去，快速跳槽', scores: { shejing: 3, jiaban: 2 } }
  ]},
  { id: 20, title: '公司团建你会？', options: [
    { text: '积极参与，表现自己', scores: { shejing: 3, kaihui: 2 } },
    { text: '找个借口不去', scores: { ganga: 3, tangping: 2 } },
    { text: '去是去了，但全程摸鱼', scores: { moyu: 3, zhuren: 2 } },
    { text: '看是什么形式再说', scores: { zhuren: 2, ppt: 2 } }
  ]}
];

// 职场维度定义
const WORK_DIMS = {
  juanwang: { name: '卷王', desc: '永不停歇的工作机器' },
  tangping: { name: '躺平族', desc: '拒绝内卷第一人' },
  beiguxia: { name: '背锅侠', desc: '职场老好人' },
  moyu: { name: '摸鱼王', desc: '带薪蹲坑冠军' },
  kaihui: { name: '开会机器', desc: '擅长各种务虚会' },
  ppt: { name: 'PPT之神', desc: '汇报技能满点' },
  jiaxin: { name: '夹心饼', desc: '上有老下有小' },
  shuaiguo: { name: '甩锅高手', desc: '责任永远不在我' },
  jiaban: { name: '加班狂', desc: '996是福报' },
  banzhuren: { name: '班主任', desc: '事事关心劳心劳力' },
  ganga: { name: '社恐达人', desc: '能不说话就不说话' },
  shejing: { name: '社交达人', desc: '人脉就是钱脉' },
  jishu: { name: '技术大牛', desc: '代码就是我的命' },
  zhuren: { name: '卷心菜', desc: '表面躺平内心狂卷' }
};

// 恋爱类型测试题库 - 50道题
const LOVE_QUESTIONS = [
  { id: 1, title: '当你喜欢一个人，你会？', options: [
    { text: '直接表白，不藏着掖着', scores: { shanhun: 3, lianainao: 2 } },
    { text: '制造偶遇，让他先注意到我', scores: { aimao: 3, aojiao: 2 } },
    { text: '假装不在意，偷偷观察', scores: { gaoleng: 3, motei: 2 } },
    { text: '先做朋友，慢慢发展', scores: { duli: 2, nuannan: 2 } }
  ]},
  { id: 2, title: '约会时你通常？', options: [
    { text: '提前到，等对方', scores: { nuannan: 3, lianainao: 2 } },
    { text: '踩点到，不能显得太上心', scores: { aojiao: 3, gaoleng: 2 } },
    { text: '看心情，随性而为', scores: { aimao: 3, duli: 2 } },
    { text: '无所谓，反正都是玩手机', scores: { jueyuan: 3, motei: 2 } }
  ]},
  { id: 3, title: '对象不回消息时，你会？', options: [
    { text: '疯狂发消息，问怎么回事', scores: { lianainao: 3, qinshou: 2 } },
    { text: '忍着等，不主动联系', scores: { gaoleng: 3, aojiao: 2 } },
    { text: '无所谓，TA忙我也忙', scores: { duli: 3, jueyuan: 2 } },
    { text: '发一条问问，不回就算了', scores: { nuannan: 2, motei: 2 } }
  ]},
  { id: 4, title: '你谈过几段恋爱？', options: [
    { text: '0次，母胎单身', scores: { motei: 3, jueyuan: 2 } },
    { text: '1-2次，认真谈过', scores: { nuannan: 2, aojiao: 2 } },
    { text: '3-5次，经验丰富', scores: { aimao: 3, tiaopi: 2 } },
    { text: '5次以上，太难了', scores: { jueyuan: 3, duli: 2 } }
  ]},
  { id: 5, title: '你对「告白」这件事的看法？', options: [
    { text: '喜欢就要说清楚，不能留遗憾', scores: { shanhun: 3, lianainao: 2 } },
    { text: '打死不说，等对方来表白', scores: { gaoleng: 3, aojiao: 2 } },
    { text: '感觉对了就闪婚', scores: { shanhun: 3, motei: 2 } },
    { text: '告白了也不一定成功，何必', scores: { jueyuan: 3, duli: 2 } }
  ]},
  { id: 6, title: '恋爱中你最看重什么？', options: [
    { text: '感觉对，其他都是浮云', scores: { lianainao: 3, shanhun: 2 } },
    { text: '经济基础，门当户对', scores: { duli: 3, jueyuan: 2 } },
    { text: '对方对我好不好', scores: { nuannan: 3, lianainao: 2 } },
    { text: '能不能聊到一起去', scores: { tiaopi: 2, motei: 2 } }
  ]},
  { id: 7, title: '你和前任的关系？', options: [
    { text: '删了一切，重新开始', scores: { aojiao: 3, duli: 2 } },
    { text: '还能做朋友', scores: { nuannan: 3, motei: 2 } },
    { text: '藕断丝连，纠缠不清', scores: { aimao: 3, beiping: 2 } },
    { text: '不敢联系，怕尴尬', scores: { jueyuan: 3, motei: 2 } }
  ]},
  { id: 8, title: '当对方说「我喜欢你」时，你会？', options: [
    { text: '开心到飞起，立刻接受', scores: { lianainao: 3, shanhun: 2 } },
    { text: '先傲娇一下，假装考虑', scores: { aojiao: 3, gaoleng: 2 } },
    { text: '先考验一下对方再说', scores: { duli: 3, motei: 2 } },
    { text: '不知所措，脑子空白', scores: { motei: 3, jueyuan: 2 } }
  ]},
  { id: 9, title: '你对「舔狗」这个词怎么看？', options: [
    { text: '不理解，为什么要这样', scores: { duli: 3, gaoleng: 2 } },
    { text: '有时候爱就是这么卑微', scores: { tiangou: 3, lianainao: 2 } },
    { text: '适当付出很正常', scores: { nuannan: 3, motei: 2 } },
    { text: '这词太难听了，别这样说', scores: { aojiao: 2, motei: 2 } }
  ]},
  { id: 10, title: '恋爱中吵架了，你会？', options: [
    { text: '必须立刻解决，不能过夜', scores: { lianainao: 3, nuannan: 2 } },
    { text: '冷战到底，等对方先道歉', scores: { aojiao: 3, gaoleng: 2 } },
    { text: '先冷静一下再谈', scores: { duli: 2, motei: 2 } },
    { text: '无所谓，反正都会和好', scores: { jueyuan: 3, aimao: 2 } }
  ]},
  { id: 11, title: '你相信「命中注定」吗？', options: [
    { text: '相信，缘分天注定', scores: { shanhun: 3, lianainao: 2 } },
    { text: '不相信，要靠自己争取', scores: { duli: 3, jueyuan: 2 } },
    { text: '半信半疑', scores: { motei: 2, aojiao: 2 } },
    { text: '信则有，不信则无', scores: { tiaopi: 2, nuannan: 2 } }
  ]},
  { id: 12, title: '你对「闪婚」怎么看？', options: [
    { text: '遇到对的人就该果断', scores: { shanhun: 3, lianainao: 2 } },
    { text: '太草率了，不靠谱', scores: { duli: 3, jueyuan: 2 } },
    { text: '可以理解，但不是我风格', scores: { aojiao: 2, motei: 2 } },
    { text: '先谈几年恋爱再说', scores: { motei: 3, nuannan: 2 } }
  ]},
  { id: 13, title: '你和喜欢的人聊天时通常？', options: [
    { text: '秒回，不能让人家等', scores: { lianainao: 3, nuannan: 2 } },
    { text: '想回就回，不想回就不回', scores: { gaoleng: 3, duli: 2 } },
    { text: '等他先回再回', scores: { aojiao: 3, aimao: 2 } },
    { text: '聊天记录都不敢看', scores: { motei: 3, jueyuan: 2 } }
  ]},
  { id: 14, title: '你倾向于喜欢哪种人？', options: [
    { text: '成熟稳重，有安全感', scores: { nuannan: 3, lianainao: 2 } },
    { text: '有趣幽默，会玩', scores: { tiaopi: 3, aimao: 2 } },
    { text: '独立自主，有追求', scores: { duli: 3, jueyuan: 2 } },
    { text: '长得好看就行', scores: { motei: 2, shanhun: 2 } }
  ]},
  { id: 15, title: '当对方提出分手，你会？', options: [
    { text: '死缠烂打，求着别走', scores: { tiangou: 3, lianainao: 2 } },
    { text: '假装潇洒，转身就走', scores: { aojiao: 3, gaoleng: 2 } },
    { text: '默默接受，独自疗伤', scores: { beiping: 3, duli: 2 } },
    { text: '爽快答应，绝不回头', scores: { duli: 3, jueyuan: 2 } }
  ]},
  { id: 16, title: '你对「暧昧」怎么看？', options: [
    { text: '不喜欢明确关系前的模糊期', scores: { shanhun: 2, motei: 2 } },
    { text: '暧昧的感觉很美妙', scores: { aimao: 3, tiaopi: 2 } },
    { text: '不喜欢搞暧昧，要明确', scores: { duli: 3, lianainao: 2 } },
    { text: '搞暧昧不负责任', scores: { jueyuan: 2, aojiao: 2 } }
  ]},
  { id: 17, title: '恋爱中你会查看对方手机吗？', options: [
    { text: '不会，给予对方信任', scores: { duli: 3, nuannan: 2 } },
    { text: '会，必须掌握对方动态', scores: { lianainao: 3, qinshou: 2 } },
    { text: '偶尔偷看，不被发现就行', scores: { beiping: 3, aimao: 2 } },
    { text: '从来不看，关我什么事', scores: { jueyuan: 3, motei: 2 } }
  ]},
  { id: 18, title: '你喜欢用什么方式追人？', options: [
    { text: '送礼物、关心照顾', scores: { nuannan: 3, tiangou: 2 } },
    { text: '用幽默感动对方', scores: { tiaopi: 3, aimao: 2 } },
    { text: '默默陪伴，不张扬', scores: { lianainao: 2, motei: 2 } },
    { text: '制造浪漫惊喜', scores: { shanhun: 3, aojiao: 2 } }
  ]},
  { id: 19, title: '你对「姐弟恋」怎么看？', options: [
    { text: '可以接受，年龄不是问题', scores: { shanhun: 2, duli: 2 } },
    { text: '还是喜欢成熟的', scores: { nuannan: 3, motei: 2 } },
    { text: '小奶狗也很香', scores: { tiaopi: 2, motei: 2 } },
    { text: '看情况，不绝对', scores: { aojiao: 2, jueyuan: 2 } }
  ]},
  { id: 20, title: '恋爱后你会改变自己吗？', options: [
    { text: '会，为了对方变得更好', scores: { lianainao: 3, nuannan: 2 } },
    { text: '不会，我就是我', scores: { duli: 3, gaoleng: 2 } },
    { text: '稍微调整一下', scores: { aojiao: 2, motei: 2 } },
    { text: '看改变什么', scores: { jueyuan: 2, tiaopi: 2 } }
  ]}
];

// 恋爱维度定义
const LOVE_DIMS = {
  lianainao: { name: '恋爱脑', desc: '付出型选手，满眼都是TA' },
  gaoleng: { name: '高冷杀手', desc: '欲擒故纵，从不主动' },
  tiangou: { name: '舔狗', desc: '卑微式恋爱，自我感动' },
  duli: { name: '独立王者', desc: '恋爱不如搞钱' },
  aimao: { name: '暧昧高手', desc: '永不确认关系的高手' },
  jueyuan: { name: '恋爱绝缘体', desc: '单身不是我的问题' },
  nuannan: { name: '暖男/暖女', desc: '中央空调本调' },
  aojiao: { name: '傲娇达人', desc: '嘴硬心软口是心非' },
  shanhun: { name: '闪婚族', desc: '遇到对的人就结婚' },
  motao: { name: '母胎solo', desc: '恋爱经历为零' },
  qinshou: { name: '勤兽', desc: '恋爱中像宠物一样粘人' },
  gongmin: { name: '攻迷', desc: '外表软萌内心霸总' },
  beiping: { name: '悲情选手', desc: '注定爱上不爱自己的人' },
  tiaopi: { name: '调戏高手', desc: '情话满级，老司机' }
};

// 类型 Emoji 映射
const TYPE_EMOJI = {
  juanwang: '🏃', tangping: '🛋️', beiguxia: '🛡️', moyu: '🐟', kaihui: '🎙️',
  ppt: '📊', jiaxin: '🥮', shuaiguo: '🍎', jiaban: '⏰', banzhuren: '👨‍🏫',
  ganga: '🙈', shejing: '🗣️', jishu: '💻', zhuren: '🥬',
  lianainao: '💭', gaoleng: '🧊', tiangou: '🐶', duli: '🦸', aimao: '🎭',
  jueyuan: '⚡', nuannan: '☀️', aojiao: '😳', shanhun: '💍', motao: '🌱',
  qinshou: '🐱', gongmin: '🦊', beiping: '🌧️', tiaopi: '😏'
};
